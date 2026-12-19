/* Cloudflare Worker для Førerkort-trener.
   - Регистрация по имени, PIN и коду приглашения, вход, хранение прогресса (KV).
   - Таблица круга друзей.
   - Прокси к Claude API для «Учителя», доступный только владельцу (первому зарегистрированному)
     и именам из списка разрешённых.
   Секреты: INVITE_CODE, ANTHROPIC_API_KEY. Переменная: ALLOWED_ORIGIN (необязательно). KV: USERS. */

const enc = new TextEncoder();

function json(data, status, cors) {
  return new Response(JSON.stringify(data), { status: status || 200, headers: Object.assign({ "content-type": "application/json" }, cors) });
}
function err(msg, status, cors) { return json({ error: msg }, status, cors); }

async function sha256(s) {
  const buf = await crypto.subtle.digest("SHA-256", enc.encode(s));
  return [...new Uint8Array(buf)].map(b => b.toString(16).padStart(2, "0")).join("");
}
function randomHex(n) {
  const a = new Uint8Array(n); crypto.getRandomValues(a);
  return [...a].map(b => b.toString(16).padStart(2, "0")).join("");
}
function normName(name) {
  return String(name || "").trim().replace(/\s+/g, " ").slice(0, 24);
}
function keyOf(name) { return "user:" + name.toLowerCase(); }

async function getUser(env, name) {
  const raw = await env.USERS.get(keyOf(name));
  return raw ? JSON.parse(raw) : null;
}
async function putUser(env, user) {
  await env.USERS.put(keyOf(user.name), JSON.stringify(user));
}
async function auth(request, env) {
  const h = request.headers.get("authorization") || "";
  const tok = h.startsWith("Bearer ") ? h.slice(7) : "";
  if (!tok) return null;
  const { value: name, metadata } = await env.USERS.getWithMetadata("token:" + tok);
  if (!name) return null;
  const user = await getUser(env, name);
  /* после смены PIN все прежние входы этого пользователя перестают действовать */
  if (user && user.pinChangedAt && ((metadata && metadata.at) || 0) <= user.pinChangedAt) return null;
  return user;
}
/* Вход действует 90 дней (потом нужно войти заново); «Выйти» удаляет его и на сервере */
const TOKEN_TTL = 90 * 86400;
function putToken(env, token, name) {
  return env.USERS.put("token:" + token, name, { metadata: { at: Date.now() }, expirationTtl: TOKEN_TTL });
}
/* Защита от подбора PIN. Неверные попытки считаются отдельно для пары «имя + адрес» (10 штук)
   и для имени в целом (60 штук): чужой человек не может заблокировать вход друга со своего адреса,
   а подбор с множества адресов всё равно упирается в общий счётчик. Блокировка на 15 минут. */
const MAX_FAILS = 10, MAX_FAILS_ALL = 60, FAIL_TTL = 900;
function failKey(name) { return "fail:" + name.toLowerCase(); }
function failKeyIp(name, ip) { return failKey(name) + "|" + ip; }
function clientIp(request) { return request.headers.get("cf-connecting-ip") || "?"; }
/* Сбросить все блокировки имени (после новой PIN от владельца) */
async function clearFails(env, name) {
  await env.USERS.delete(failKey(name));
  const list = await env.USERS.list({ prefix: failKey(name) + "|", limit: 100 });
  await Promise.all(list.keys.map(k => env.USERS.delete(k.name)));
}
/* Защита кода приглашения: 10 неверных кодов с одного адреса за 15 минут, потом 429 */
const MAX_INVITE_FAILS = 10;
function inviteFailKey(ip) { return "invfail:" + ip; }
async function isTeacherAllowed(env, user) {
  const owner = await env.USERS.get("meta:owner");
  if (owner && owner.toLowerCase() === user.name.toLowerCase()) return true;
  const list = (await env.USERS.get("meta:teacher_allowed")) || "";
  return list.split(",").map(s => s.trim().toLowerCase()).filter(Boolean).includes(user.name.toLowerCase());
}

/* Дата по норвежскому времени (пользователи в Норвегии): YYYY-MM-DD */
const OSLO_FMT = new Intl.DateTimeFormat("en-CA", { timeZone: "Europe/Oslo", year: "numeric", month: "2-digit", day: "2-digit" });
function osloKey(d) { return OSLO_FMT.format(d); }
function todayKey() { return osloKey(new Date()); }

function summarize(user) {
  const st = user.state || {};
  const answers = st.answers || {};
  let correct = 0, wrong = 0;
  Object.values(answers).forEach(a => { if (a) { correct += Number(a.correct) || 0; wrong += Number(a.wrong) || 0; } });
  const exams = Array.isArray(st.exams) ? st.exams.filter(Boolean) : [];
  const last = exams[exams.length - 1] || null;
  const daily = st.daily || {};
  const days = Object.keys(daily).sort();
  let streak = 0;
  /* сегодня ещё не проходил — серия не рвётся, считаем от вчера */
  for (let i = daily[todayKey()] ? 0 : 1; ; i++) {
    const k = osloKey(new Date(Date.now() - i * 86400000));
    if (!daily[k]) break;
    streak += 1;
  }
  return {
    name: user.name,
    answered: correct + wrong,
    accuracy: correct + wrong ? Math.round((correct / (correct + wrong)) * 100) : null,
    today: daily[todayKey()] || null,
    dailyCount: days.length,
    streak,
    exams: exams.length,
    examsPassed: exams.filter(e => e.passed).length,
    lastExam: last ? { correct: last.correct, total: last.total, passed: last.passed } : null,
    lastActive: user.updatedAt || user.createdAt
  };
}

export default {
  async fetch(request, env) {
    const cors = {
      "access-control-allow-origin": env.ALLOWED_ORIGIN || "*",
      "vary": "Origin",
      "access-control-allow-methods": "GET, POST, PUT, OPTIONS",
      "access-control-allow-headers": "content-type, authorization, anthropic-version, anthropic-beta"
    };
    if (request.method === "OPTIONS") return new Response(null, { headers: cors });
    const url = new URL(request.url);
    const path = url.pathname;

    try {
      /* ---------- Регистрация ---------- */
      if (path === "/api/register" && request.method === "POST") {
        const text = await request.text();
        if (text.length > 800000) return err("Слишком большой прогресс", 413, cors);
        const body = JSON.parse(text);
        const name = normName(body.name);
        const pin = String(body.pin || "");
        if (name.length < 2) return err("Имя слишком короткое", 400, cors);
        if (!/^\d{4,6}$/.test(pin)) return err("PIN должен быть из 4–6 цифр", 400, cors);
        const ip = clientIp(request);
        const invFails = Number(await env.USERS.get(inviteFailKey(ip))) || 0;
        if (invFails >= MAX_INVITE_FAILS) return err("Слишком много попыток. Подожди 15 минут.", 429, cors);
        if (!env.INVITE_CODE || String(body.invite || "").trim().toLowerCase() !== env.INVITE_CODE.toLowerCase()) {
          await env.USERS.put(inviteFailKey(ip), String(invFails + 1), { expirationTtl: FAIL_TTL });
          return err("Неверный код приглашения", 403, cors);
        }
        if (await getUser(env, name)) return err("Это имя уже занято", 409, cors);
        const salt = randomHex(8);
        const user = { name, salt, pinHash: await sha256(salt + pin), createdAt: Date.now(), updatedAt: Date.now(), state: body.state || {} };
        await putUser(env, user);
        if (!(await env.USERS.get("meta:owner"))) await env.USERS.put("meta:owner", name);
        const token = randomHex(24);
        await putToken(env, token, name);
        return json({ token, name, teacher: await isTeacherAllowed(env, user) }, 200, cors);
      }

      /* ---------- Вход ---------- */
      if (path === "/api/login" && request.method === "POST") {
        const body = await request.json();
        const name = normName(body.name);
        const ip = clientIp(request);
        const [failsIp, failsAll] = (await Promise.all([env.USERS.get(failKeyIp(name, ip)), env.USERS.get(failKey(name))])).map(v => Number(v) || 0);
        if (failsIp >= MAX_FAILS || failsAll >= MAX_FAILS_ALL) return err("Слишком много попыток. Подожди 15 минут.", 429, cors);
        const user = await getUser(env, name);
        if (!user || user.pinHash !== await sha256(user.salt + String(body.pin || ""))) {
          if (user) await Promise.all([
            env.USERS.put(failKeyIp(name, ip), String(failsIp + 1), { expirationTtl: FAIL_TTL }),
            env.USERS.put(failKey(name), String(failsAll + 1), { expirationTtl: FAIL_TTL })
          ]);
          return err("Неверное имя или PIN", 401, cors);
        }
        if (failsIp) await env.USERS.delete(failKeyIp(name, ip));
        const token = randomHex(24);
        await putToken(env, token, user.name);
        return json({ token, name: user.name, teacher: await isTeacherAllowed(env, user) }, 200, cors);
      }

      const user = await auth(request, env);
      if (!user) return err("Нужно войти", 401, cors);

      /* ---------- Выход: этот вход перестаёт действовать и на сервере ---------- */
      if (path === "/api/logout" && request.method === "POST") {
        const h = request.headers.get("authorization") || "";
        await env.USERS.delete("token:" + h.slice(7));
        return json({ ok: true }, 200, cors);
      }

      /* ---------- Прогресс ---------- */
      if (path === "/api/state" && request.method === "GET") {
        return json({ name: user.name, state: user.state || {}, updatedAt: user.updatedAt, teacher: await isTeacherAllowed(env, user) }, 200, cors);
      }
      if (path === "/api/state" && request.method === "PUT") {
        const text = await request.text();
        if (text.length > 800000) return err("Слишком большой прогресс", 413, cors);
        /* base = updatedAt, который клиент видел последним. Если на сервере уже новее
           (другое устройство), не затираем, а отдаём серверное состояние: клиент сольёт и пришлёт снова.
           Старые клиенты без base работают как раньше; replace=1 — при «сбросить прогресс». */
        const base = url.searchParams.get("base");
        const replace = url.searchParams.get("replace") === "1";
        if (base !== null && !replace && user.updatedAt && Number(base) !== user.updatedAt) {
          return json({ error: "Прогресс изменился с другого устройства", conflict: true, state: user.state || {}, updatedAt: user.updatedAt }, 409, cors);
        }
        user.state = JSON.parse(text);
        user.updatedAt = Date.now();
        await putUser(env, user);
        return json({ ok: true, updatedAt: user.updatedAt }, 200, cors);
      }

      /* ---------- Круг ---------- */
      if (path === "/api/circle" && request.method === "GET") {
        const list = await env.USERS.list({ prefix: "user:", limit: 200 });
        const users = await Promise.all(list.keys.map(k => env.USERS.get(k.name).then(r => r ? JSON.parse(r) : null)));
        const rows = users.filter(Boolean).map(summarize).sort((a, b) => (b.lastActive || 0) - (a.lastActive || 0));
        return json({ me: user.name, owner: await env.USERS.get("meta:owner"), rows }, 200, cors);
      }

      /* ---------- Учитель (только владелец и разрешённые) ---------- */
      if (path === "/api/teacher" && request.method === "POST") {
        if (!(await isTeacherAllowed(env, user))) return err("Учитель доступен только владельцу сайта", 403, cors);
        if (!env.ANTHROPIC_API_KEY) return err("На сервере не задан ключ API", 500, cors);
        const upstream = await fetch("https://api.anthropic.com/v1/messages", {
          method: "POST",
          headers: {
            "content-type": "application/json",
            "x-api-key": env.ANTHROPIC_API_KEY,
            "anthropic-version": request.headers.get("anthropic-version") || "2023-06-01",
            "anthropic-beta": request.headers.get("anthropic-beta") || ""
          },
          body: await request.text()
        });
        const headers = new Headers(cors);
        headers.set("content-type", upstream.headers.get("content-type") || "application/json");
        return new Response(upstream.body, { status: upstream.status, headers });
      }

      /* ---------- Владелец: новый PIN для друга, который забыл свой ----------
         Старый PIN не восстановить (хранится только хэш), поэтому владелец задаёт новый.
         Прогресс и updatedAt не трогаем — синхронизация не сбивается. */
      if (path === "/api/reset-pin" && request.method === "POST") {
        const owner = await env.USERS.get("meta:owner");
        if (!owner || owner.toLowerCase() !== user.name.toLowerCase()) return err("Только владелец", 403, cors);
        const body = await request.json();
        const target = await getUser(env, normName(body.name));
        if (!target) return err("Нет такого пользователя", 404, cors);
        const pin = String(body.pin || "");
        if (!/^\d{4,6}$/.test(pin)) return err("PIN должен быть из 4–6 цифр", 400, cors);
        target.salt = randomHex(8);
        target.pinHash = await sha256(target.salt + pin);
        /* себе владелец PIN меняет без выхода из текущего входа */
        if (target.name.toLowerCase() !== user.name.toLowerCase()) target.pinChangedAt = Date.now();
        await putUser(env, target);
        await clearFails(env, target.name);
        return json({ ok: true, name: target.name }, 200, cors);
      }

      /* ---------- Владелец: список допущенных к учителю ---------- */
      if (path === "/api/teacher-allowed" && request.method === "PUT") {
        const owner = await env.USERS.get("meta:owner");
        if (!owner || owner.toLowerCase() !== user.name.toLowerCase()) return err("Только владелец", 403, cors);
        const body = await request.json();
        await env.USERS.put("meta:teacher_allowed", (body.names || []).map(normName).join(","));
        return json({ ok: true }, 200, cors);
      }

      return err("Not found", 404, cors);
    } catch (e) {
      console.error(e);
      return err(e instanceof SyntaxError ? "Неверный запрос" : "Ошибка сервера. Попробуй ещё раз позже.", e instanceof SyntaxError ? 400 : 500, cors);
    }
  }
};
