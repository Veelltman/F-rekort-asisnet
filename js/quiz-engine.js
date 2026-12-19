/* Квиз-движок.
   Тренировка: выбрал ответ → «Sjekk» → объяснение → стрелками вперёд/назад.
   Экзамен (cfg.exam): без подсказок по ходу, свободная навигация, «Lever» в конце, таймер.
   Вопрос может иметь fresh() — варианты подбираются при первом показе и запоминаются на сессию. */

(function () {
  "use strict";

  const t = window.I18N.t;
  /* Двуязычная подпись: в режиме NO — только норвежская часть */
  const bi = (no, ru) => window.I18N.lang === "no" ? no : no + " — " + t(ru);
  /* Кнопка перевода: в uk/en перевод пока русский — помечаем */
  const ruBtn = show => t(show ? "Показать перевод" : "Скрыть перевод") + (window.I18N.fallbackRu() ? " (RU)" : "");

  function shuffle(arr) {
    const a = arr.slice();
    for (let i = a.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [a[i], a[j]] = [a[j], a[i]];
    }
    return a;
  }

  function esc(s) {
    return String(s == null ? "" : s)
      .replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;");
  }

  const icon = (name) => window.UI.icon(name);
  /* подписи можно передать функцией — тогда они меняются вместе с языком */
  const val = v => (typeof v === "function" ? v() : v);

  function fmtTime(sec) {
    const m = Math.floor(sec / 60), s = sec % 60;
    return `${m}:${String(s).padStart(2, "0")}`;
  }

  /* Остановка активной сессии при уходе с экрана (нижнее меню, «Назад»):
     иначе таймер экзамена продолжал идти и через 90 минут рисовал результат поверх другого экрана. */
  let activeStop = null;
  let activeRerender = null;
  function stopActive() { if (activeStop) { activeStop(); activeStop = null; } activeRerender = null; }
  /* перерисовать идущий тест (смена языка), не начиная его заново */
  function rerender() { if (!activeRerender) return false; activeRerender(); return true; }

  /* 1 ошибка, 2 ошибки, 5 ошибок, 21 ошибка; в en/no — только ед./мн. число */
  function mistakesWord(n) {
    const lang = window.I18N.lang;
    if (lang === "en" || lang === "no") return t(n === 1 ? "ошибка" : "ошибок");
    const m10 = n % 10, m100 = n % 100;
    return t(m10 === 1 && m100 !== 11 ? "ошибка" : m10 >= 2 && m10 <= 4 && (m100 < 12 || m100 > 14) ? "ошибки" : "ошибок");
  }

  function start(container, questions, cfg) {
    stopActive();
    cfg = cfg || {};
    const exam = !!cfg.exam;
    const session = {
      items: (cfg.keepOrder ? questions.slice() : shuffle(questions)).map(base => ({ base, inst: null, options: null, selected: null, checked: false })),
      index: 0,
      showRu: false,
      finished: false,
      timer: null,
      secondsLeft: cfg.timeLimit || 0
    };
    activeStop = () => { stopTimer(); session.finished = true; document.onkeydown = null; };

    /* Вопрос с несколькими правильными ответами: it.selected — массив индексов.
       Засчитывается только точное совпадение набора, как на экзамене. */
    function isMulti(it) { return !!(it.inst && it.inst.multi); }
    function hasSel(it) { return isMulti(it) ? !!(it.selected && it.selected.length) : it.selected != null; }
    function isSel(it, i) { return isMulti(it) ? !!(it.selected && it.selected.includes(i)) : it.selected === i; }
    function chosenList(it) { return isMulti(it) ? (it.selected || []).map(i => it.options[i]) : (it.selected != null ? [it.options[it.selected]] : []); }
    function isOk(it) {
      if (!hasSel(it)) return false;
      if (!isMulti(it)) return !!it.options[it.selected].correct;
      return it.options.every((o, i) => !!o.correct === it.selected.includes(i));
    }

    function item(i) {
      const it = session.items[i];
      if (!it.inst) {
        const make = () => {
          it.inst = it.base.fresh ? it.base.fresh() : it.base;
          it.options = shuffle(it.inst.options);
        };
        /* «Задание дня»: генераторы получают одинаковые случайные числа у всех */
        if (cfg.rngFor) {
          const orig = Math.random;
          Math.random = cfg.rngFor(it.base);
          try { make(); } finally { Math.random = orig; }
        } else make();
      }
      return it;
    }

    function stopTimer() { if (session.timer) { clearInterval(session.timer); session.timer = null; } }

    function startTimer() {
      if (!session.secondsLeft || session.timer) return;
      /* считаем по часам: на заблокированном телефоне интервалы замирают, а время идёт */
      const deadline = Date.now() + session.secondsLeft * 1000;
      session.timer = setInterval(() => {
        if (session.finished) { stopTimer(); return; }
        session.secondsLeft = Math.max(0, Math.ceil((deadline - Date.now()) / 1000));
        const el = container.querySelector(".quiz-timer");
        if (el) {
          el.textContent = fmtTime(session.secondsLeft);
          el.classList.toggle("warn", session.secondsLeft < 300);
        }
        if (session.secondsLeft <= 0) { stopTimer(); finish(); }
      }, 1000);
    }

    let lastTap = { idx: -1, at: 0 };
    let checkedAt = 0;
    let shownIndex = -1;   /* анимация карточки — только при смене вопроса, не при проверке */
    function renderQuestion() {
      const it = item(session.index);
      const q = it.inst;
      const total = session.items.length;
      const answered = session.items.filter(x => exam ? hasSel(x) : x.checked).length;
      const pct = Math.round((answered / total) * 100);
      const revealed = !exam && it.checked;
      const fresh = shownIndex !== session.index;
      shownIndex = session.index;
      const exitLabel = val(cfg.exitLabel) || t("Выйти");

      container.innerHTML = `
        <div class="quiz">
          <div class="quiz-head">
            <button class="quiz-exit" data-action="exit" aria-label="${esc(exitLabel)}">${icon("close")}<span>${esc(exitLabel)}</span></button>
            <div class="quiz-meta">
              <span class="quiz-title">${esc(val(cfg.title) || "")}</span>
              ${session.secondsLeft ? `<span class="quiz-timer ${session.secondsLeft < 300 ? "warn" : ""}">${fmtTime(session.secondsLeft)}</span>` : ""}
              <span class="quiz-counter">${session.index + 1} / ${total}</span>
            </div>
          </div>
          <div class="progress"><div class="progress-bar" style="width:${pct}%"></div></div>

          <div class="card question-card ${fresh ? "q-enter" : ""}">
            ${q.image ? `<div class="question-image">${q.image}</div>` : ""}
            <div class="question-text">
              <p class="lang-no">${esc(q.prompt_no)}</p>
              <p class="lang-ru ${session.showRu ? "" : "hidden"}">${esc(q.prompt_ru)}</p>
            </div>
            <button class="btn btn-small btn-translate" data-action="toggle-ru">
              ${ruBtn(!session.showRu)}
            </button>
            ${exam ? "" : `<button class="btn btn-small btn-bookmark ${window.Storage.isBookmarked(it.base.id) ? "is-on" : ""}" data-action="bookmark" aria-pressed="${window.Storage.isBookmarked(it.base.id) ? "true" : "false"}">${icon("star")}<span>${window.Storage.isBookmarked(it.base.id) ? t("В закладках") : t("В закладки")}</span></button>`}
            ${q.multi ? `<div class="multi-hint">Velg alle riktige svar <span class="lang-ru ${session.showRu ? "" : "hidden"}">· ${t("выбери все верные")}</span></div>` : ""}

            <div class="options ${q.imageOptions ? "options-images" : ""} ${revealed ? "revealed" : ""}">
              ${it.options.map((o, i) => {
                const cls = ["option", o.image ? "option-image" : "", q.multi ? "option-multi" : "", isSel(it, i) ? "is-selected" : ""];
                if (revealed) { if (o.correct) cls.push("is-correct"); else if (isSel(it, i)) cls.push("is-wrong"); }
                return `
                <button class="${cls.join(" ")}" data-action="select" data-index="${i}" aria-pressed="${isSel(it, i) ? "true" : "false"}" ${revealed ? "disabled" : ""}>
                  <span class="option-letter">${"ABCD"[i]}</span>
                  ${o.image ? `<span class="option-pic">${o.image}</span>` : ""}
                  <span class="option-body ${o.image && !revealed ? "option-body-hidden" : ""}">
                    <span class="lang-no">${esc(o.text_no)}</span>
                    <span class="lang-ru ${session.showRu ? "" : "hidden"}">${esc(o.text_ru)}</span>
                  </span>
                </button>`;
              }).join("")}
            </div>

            ${revealed ? feedbackHtml(it) : ""}
          </div>

          <div class="quiz-nav">
            <button class="btn nav-btn" data-action="prev" ${session.index === 0 ? "disabled" : ""} aria-label="${t("Предыдущий вопрос")}">${icon("chevron-left")}</button>
            ${!exam && !it.checked
              ? `<button class="btn btn-primary btn-check" data-action="check" ${hasSel(it) ? "" : "disabled"}>Sjekk${window.I18N.lang === "no" ? "" : ` <small>${t("проверить")}</small>`}</button>`
              : `<span class="nav-status">${exam ? `${t("отвечено")} ${answered} ${t("из")} ${total}` : `${answered} ${t("из")} ${total} ${t("проверено")}`}</span>`}
            ${exam && session.index === total - 1
              ? `<button class="btn btn-primary" data-action="finish">Lever${window.I18N.lang === "no" ? "" : ` <small>${t("сдать")}</small>`}</button>`
              : !exam && session.index === total - 1
                ? `<button class="btn btn-primary" data-action="finish" ${it.checked ? "" : "disabled"}>Resultat</button>`
                : `<button class="btn nav-btn ${!exam && it.checked ? "btn-primary" : ""}" data-action="next" ${(!exam && !it.checked) ? "disabled" : ""} aria-label="${t("Следующий вопрос")}">${icon("chevron-right")}</button>`}
          </div>
          ${exam ? `<p class="exam-hint muted">${t("Ответы можно менять до сдачи. Кнопка «Lever» на последнем вопросе.")}</p>` : ""}
          <p class="key-hint muted">${t("Двойное нажатие по варианту — проверить. Клавиатура: 1–4 или A–D — выбрать, Enter — проверить / дальше, ← → — переход, T — перевод, S — озвучить")}</p>
        </div>`;

      if (window.Speech && Speech.available()) {
        const qt = container.querySelector(".question-text");
        qt.appendChild(Speech.button(() => q.prompt_no, "q-speak"));
      }
      container.querySelector("[data-action=exit]").onclick = () => {
        if (window.ROUTE_GUARD && !window.ROUTE_GUARD()) return;
        if (cfg.confirmExit && !confirm(cfg.confirmExit)) return;
        stopTimer(); cfg.onExit && cfg.onExit();
      };
      const toggleRu = () => {
        session.showRu = !session.showRu;
        container.querySelectorAll(".lang-ru").forEach(el => el.classList.toggle("hidden", !session.showRu));
        container.querySelectorAll("[data-action=toggle-ru], [data-action=toggle-ru-fb]").forEach(b => { b.textContent = ruBtn(!session.showRu); });
      };
      container.querySelector("[data-action=toggle-ru]").onclick = toggleRu;
      const bm = container.querySelector("[data-action=bookmark]");
      if (bm) bm.onclick = () => {
        const on = window.Storage.toggleBookmark(it.base.id);
        bm.classList.toggle("is-on", on);
        bm.setAttribute("aria-pressed", on ? "true" : "false");
        bm.querySelector("span").textContent = on ? t("В закладках") : t("В закладки");
      };
      const fbT = container.querySelector("[data-action=toggle-ru-fb]");
      /* защита от «призрачного» тапа: сразу после Sjekk кнопка перевода может оказаться под пальцем */
      if (fbT) fbT.onclick = () => { if (Date.now() - checkedAt < 600) return; toggleRu(); };
      container.querySelectorAll("[data-action=select]").forEach(btn => {
        btn.onclick = () => {
          const idx = Number(btn.dataset.index);
          /* Двойное нажатие по тому же варианту = «Sjekk» (свой детектор: dblclick на iPhone ненадёжен) */
          const now = Date.now();
          const isDouble = lastTap.idx === idx && now - lastTap.at < 450;
          lastTap = { idx, at: now };
          if (isDouble && !exam) {
            if (isMulti(it)) { if (!(it.selected || []).includes(idx)) it.selected = (it.selected || []).concat(idx); }
            else it.selected = idx;
            container.querySelectorAll("[data-action=select]").forEach((b, i) => { b.classList.toggle("is-selected", isSel(it, i)); b.setAttribute("aria-pressed", isSel(it, i) ? "true" : "false"); });
            const chk = container.querySelector("[data-action=check]");
            if (chk) { chk.disabled = false; chk.click(); }
            return;
          }
          if (isMulti(it)) {
            const set = it.selected || [];
            it.selected = set.includes(idx) ? set.filter(x => x !== idx) : set.concat(idx);
          } else {
            it.selected = idx;
          }
          container.querySelectorAll("[data-action=select]").forEach((b, i) => { b.classList.toggle("is-selected", isSel(it, i)); b.setAttribute("aria-pressed", isSel(it, i) ? "true" : "false"); });
          const check = container.querySelector("[data-action=check]");
          if (check) check.disabled = !hasSel(it);
          if (exam) {
            const st = container.querySelector(".nav-status");
            const n = session.items.filter(x => hasSel(x)).length;
            if (st) st.textContent = `${t("отвечено")} ${n} ${t("из")} ${total}`;
            container.querySelector(".progress-bar").style.width = Math.round((n / total) * 100) + "%";
          }
        };
      });
      const check = container.querySelector("[data-action=check]");
      if (check) check.onclick = () => {
        if (!hasSel(it)) return;
        it.checked = true;
        checkedAt = Date.now();
        session.showRu = false;
        window.Storage.recordAnswer(it.base, isOk(it));
        renderQuestion();
        /* для скринридера: результат проверки зачитывается */
        const live = document.getElementById("sr-live");
        if (live) { live.textContent = ""; setTimeout(() => { live.textContent = isOk(it) ? "Riktig! " + t("Верно!") : "Feil. " + t("Неверно"); }, 50); }
        const fb = container.querySelector(".feedback");
        if (fb) fb.scrollIntoView({ behavior: "smooth", block: "nearest" });
      };
      const prev = container.querySelector("[data-action=prev]");
      if (prev) prev.onclick = () => { if (session.index > 0) { session.index -= 1; session.showRu = false; renderQuestion(); } };
      const next = container.querySelector("[data-action=next]");
      if (next) next.onclick = () => { if (session.index < total - 1) { session.index += 1; session.showRu = false; renderQuestion(); } };
      const fin = container.querySelector("[data-action=finish]");
      if (fin) fin.onclick = () => {
        if (exam) {
          const un = session.items.filter(x => !hasSel(x)).length;
          if (un && !confirm(`${t("Без ответа:")} ${un}. ${t("Они будут засчитаны как ошибки. Сдать?")}`)) return;
        }
        finish();
      };
      window.scrollTo({ top: 0 });
      startTimer();

      document.onkeydown = ev => {
        if (ev.ctrlKey || ev.metaKey || ev.altKey) return;   /* Ctrl+C и т.п. — не выбор ответа */
        if (ev.target && /INPUT|TEXTAREA|SELECT/.test(ev.target.tagName)) return;
        const k = ev.key;
        if (/^[1-4]$/.test(k) || /^[a-dA-D]$/.test(k)) {
          const idx = /^[1-4]$/.test(k) ? Number(k) - 1 : "abcd".indexOf(k.toLowerCase());
          const btn = container.querySelectorAll("[data-action=select]")[idx];
          if (btn && !btn.disabled) { ev.preventDefault(); btn.click(); }
        } else if (k === "Enter" || k === " ") {
          const chk = container.querySelector("[data-action=check]");
          const nxt = container.querySelector("[data-action=next]");
          const fin = container.querySelector("[data-action=finish]");
          ev.preventDefault();
          if (chk && !chk.disabled) chk.click();
          else if (nxt && !nxt.disabled) nxt.click();
          else if (fin && !fin.disabled && exam === false) fin.click();
        } else if (k === "ArrowRight") {
          const nxt = container.querySelector("[data-action=next]");
          if (nxt && !nxt.disabled) { ev.preventDefault(); nxt.click(); }
        } else if (k === "ArrowLeft") {
          const prv = container.querySelector("[data-action=prev]");
          if (prv && !prv.disabled) { ev.preventDefault(); prv.click(); }
        } else if (k.toLowerCase() === "t" || k.toLowerCase() === "е") {
          container.querySelector("[data-action=toggle-ru]").click();
        } else if (k.toLowerCase() === "s" || k.toLowerCase() === "ы") {
          const b = container.querySelector(".q-speak"); if (b) b.click();
        }
      };
    }

    function feedbackHtml(it) {
      const q = it.inst;
      const ru = session.showRu ? "" : "hidden";
      if (isMulti(it)) return feedbackMultiHtml(it, ru);
      const chosen = it.options[it.selected];
      const right = it.options.find(o => o.correct);
      const ok = !!chosen.correct;
      if (ok) {
        return `
        <div class="feedback feedback-ok">
          <div class="feedback-title">${bi("Riktig!", "Верно!")}</div>
          <p class="lang-no">${esc(q.explanation_no)}</p>
          <p class="lang-ru ${ru}">${esc(q.explanation_ru)}</p>
          <button class="btn btn-small btn-translate fb-translate" data-action="toggle-ru-fb">${ruBtn(!session.showRu)}</button>
        </div>`;
      }
      const whyNo = chosen.why_no || "Dette alternativet stemmer ikke med trafikkreglene.";
      const whyRu = chosen.why_ru || t("Этот вариант не соответствует правилам.");
      return `
        <div class="feedback feedback-fail">
          <div class="feedback-title">${bi("Feil", "Неверно")}</div>
          <div class="fb-block fb-wrong">
            <div class="fb-label">Du svarte <span class="lang-ru ${ru}">· ${t("ты ответил")}</span></div>
            <p class="fb-answer lang-no">${esc(chosen.text_no)}</p>
            <p class="fb-answer lang-ru ${ru}">${esc(chosen.text_ru)}</p>
            <p class="lang-no">${esc(whyNo)}</p>
            <p class="lang-ru ${ru}">${esc(whyRu)}</p>
          </div>
          <div class="fb-block fb-right">
            <div class="fb-label">Riktig svar <span class="lang-ru ${ru}">· ${t("правильный ответ")}</span></div>
            <p class="fb-answer lang-no">${esc(right.text_no)}</p>
            <p class="fb-answer lang-ru ${ru}">${esc(right.text_ru)}</p>
            <p class="lang-no">${esc(q.explanation_no)}</p>
            <p class="lang-ru ${ru}">${esc(q.explanation_ru)}</p>
          </div>
          ${q.tip_ru ? `<div class="tip lang-ru ${ru}"><strong>${t("Как исправить:")}</strong> ${esc(q.tip_ru)}</div>` : ""}
          <button class="btn btn-small btn-translate fb-translate" data-action="toggle-ru-fb">${ruBtn(!session.showRu)}</button>
        </div>`;
    }

    function feedbackMultiHtml(it, ru) {
      const q = it.inst;
      const ok = isOk(it);
      const rightOnes = it.options.filter(o => o.correct);
      const wrongChosen = chosenList(it).filter(o => !o.correct);
      const missed = it.options.filter((o, i) => o.correct && !isSel(it, i));
      const line = (o, mark) => `<p class="fb-answer lang-no">${mark} ${esc(o.text_no)}</p><p class="fb-answer lang-ru ${ru}">${esc(o.text_ru)}</p>`;
      const rightBlock = `
          <div class="fb-block fb-right">
            <div class="fb-label">Riktige svar <span class="lang-ru ${ru}">· ${t("правильные ответы")}</span></div>
            ${rightOnes.map(o => line(o, "✓")).join("")}
            <p class="lang-no">${esc(q.explanation_no)}</p>
            <p class="lang-ru ${ru}">${esc(q.explanation_ru)}</p>
          </div>`;
      if (ok) {
        return `
        <div class="feedback feedback-ok">
          <div class="feedback-title">${bi("Riktig!", "Верно!")}</div>
          ${rightBlock}
          <button class="btn btn-small btn-translate fb-translate" data-action="toggle-ru-fb">${ruBtn(!session.showRu)}</button>
        </div>`;
      }
      const wrongPart = wrongChosen.map(o => `
            ${line(o, "✗")}
            <p class="lang-no">${esc(o.why_no || "Dette alternativet er ikke riktig.")}</p>
            <p class="lang-ru ${ru}">${esc(o.why_ru || t("Этот вариант неверный."))}</p>`).join("");
      const missedPart = missed.length ? `
            <p class="lang-no"><strong>Du manglet:</strong> ${missed.map(o => esc(o.text_no)).join("; ")}</p>
            <p class="lang-ru ${ru}"><strong>${t("Ты не отметил:")}</strong> ${missed.map(o => esc(o.text_ru)).join("; ")}</p>` : "";
      return `
        <div class="feedback feedback-fail">
          <div class="feedback-title">${bi("Feil", "Неверно")}</div>
          <div class="fb-block fb-wrong">
            <div class="fb-label">Du svarte <span class="lang-ru ${ru}">· ${t("ты ответил")}</span></div>
            ${wrongPart}${missedPart}
            <p class="lang-no muted">På prøven må alle riktige svar være valgt, og ingen feil.</p>
            <p class="lang-ru ${ru} muted">${t("На экзамене нужно отметить все верные варианты и ни одного неверного.")}</p>
          </div>
          ${rightBlock}
          ${q.tip_ru ? `<div class="tip lang-ru ${ru}"><strong>${t("Как исправить:")}</strong> ${esc(q.tip_ru)}</div>` : ""}
          <button class="btn btn-small btn-translate fb-translate" data-action="toggle-ru-fb">${ruBtn(!session.showRu)}</button>
        </div>`;
    }

    function finish() {
      if (session.finished) return;
      session.finished = true;
      stopTimer();
      session.items.forEach((it, i) => { item(i); });
      if (exam) {
        session.items.forEach(it => {
          window.Storage.recordAnswer(it.base, isOk(it));
        });
      }
      renderResult(true);
    }

    function renderResult(first) {
      const total = session.items.length;
      const results = session.items.map(it => {
        const chosenAll = chosenList(it);
        const chosen = chosenAll[0] || null;
        const right = it.options.find(o => o.correct);
        const rightAll = it.options.filter(o => o.correct);
        return { it, chosen, chosenAll, right, rightAll, ok: isOk(it) };
      });
      const correct = results.filter(r => r.ok).length;
      const wrong = total - correct;
      const pct = Math.round((correct / total) * 100);
      const maxWrong = cfg.maxWrong != null ? cfg.maxWrong : null;
      const passed = maxWrong != null ? wrong <= maxWrong : pct >= 85;
      const grade = exam
        ? (passed ? `Bestått! ${t("Ошибок")} ${wrong}, ${t("допускается")} ${maxWrong}.` : `Ikke bestått. ${t("Ошибок")} ${wrong}, ${t("допускается не больше")} ${maxWrong}.`)
        : pct >= 85 ? t("Отлично. На экзамене нужно не меньше 85% верных.")
        : pct >= 70 ? t("Неплохо, но до экзаменационного порога (85%) ещё есть запас.")
        : t("Тема пока слабая. Пройди ошибки ниже и повтори.");

      document.onkeydown = null;
      if (first && cfg.onFinish) cfg.onFinish({ correct, total, passed });
      const no = window.I18N.lang === "no";
      const ru = s => `<span class="lang-ru-always">(${esc(s)})</span>`;

      const mistakes = results.filter(r => !r.ok);

      /* Итог по темам (как в письменном результате настоящей teoriprøven): показываем, если вопросы из 2+ тем */
      const TOPIC_NAMES = { signs: ["Skilt og oppmerking", "Знаки и разметка"], situational: ["Trafikksituasjoner", "Ситуационные задачи"], rules: ["Regler og sanksjoner", "Правила и штрафы"], sikkerhet: ["Sikkerhetskontroll", "Проверка машины"] };
      const byTopic = {};
      results.forEach(r => {
        const k = (r.it.base && r.it.base.topic) || "";
        if (!TOPIC_NAMES[k]) return;
        const g = byTopic[k] || (byTopic[k] = { total: 0, ok: 0 });
        g.total += 1; if (r.ok) g.ok += 1;
      });
      const topicKeys = Object.keys(byTopic);
      const topicsHtml = topicKeys.length >= 2 ? `
            <div class="result-topics" role="list">
              <div class="result-topics-title">${t("По темам")}</div>
              ${topicKeys.map(k => {
                const g = byTopic[k], bad = g.total - g.ok, cls = bad === 0 ? "good" : (g.ok / g.total >= 0.7 ? "mid" : "bad");
                return `<div class="topic-row ${cls}" role="listitem">
                  <span class="topic-row-name">${esc(window.I18N.lang === "no" ? TOPIC_NAMES[k][0] : t(TOPIC_NAMES[k][1]))}</span>
                  <span class="topic-row-bar"><i style="width:${Math.round(100 * g.ok / g.total)}%"></i></span>
                  <span class="topic-row-num">${g.ok}/${g.total}</span>
                </div>`;
              }).join("")}
            </div>` : "";
      container.innerHTML = `
        <div class="quiz">
          <div class="card result-card">
            <h2>${exam ? (passed ? "Bestått" : "Ikke bestått") : bi("Resultat", "Результат")}</h2>
            <div class="result-score ${passed ? "good" : pct >= 70 ? "mid" : "bad"}">
              ${exam ? `<span class="result-pct">${correct}/${total}</span>` : window.UI.ring(pct, 132, passed ? "good" : pct >= 70 ? "mid" : "bad")}
              <span class="result-sub">${correct} ${t("верно,")} ${wrong} ${mistakesWord(wrong)}</span>
            </div>
            <p class="result-grade">${grade}</p>
            ${topicsHtml}
            <div class="result-actions">
              ${mistakes.length ? `<button class="btn btn-primary" data-action="retry-mistakes">${t("Повторить ошибки (")}${mistakes.length})</button>` : ""}
              ${cfg.noRestart ? "" : `<button class="btn" data-action="restart">${exam ? t("Новый экзамен") : t("Пройти ещё раз")}</button>`}
              <button class="btn btn-ghost" data-action="exit">${esc(val(cfg.resultExitLabel || cfg.exitLabel) || t("Выйти"))}</button>
            </div>
          </div>

          <div class="review-head">
            <h3 class="section-title">${t("Обзор всех вопросов")}</h3>
            <label class="review-filter"><input type="checkbox" id="only-wrong" ${mistakes.length ? "" : "disabled"}> ${t("только ошибки")}</label>
          </div>
          <div class="review-list">
          ${results.map((r, i) => `
            <div class="card review-card ${r.ok ? "review-ok" : "review-fail"}" data-ok="${r.ok}">
              <div class="review-mark">${icon(r.ok ? "check" : "x")}<span>${i + 1}</span></div>
              ${r.it.inst.image ? `<div class="mistake-image">${r.it.inst.image}</div>` : r.right.image ? `<div class="mistake-image">${r.right.image}</div>` : ""}
              <div class="mistake-body">
                <p class="lang-no"><strong>${esc(r.it.inst.prompt_no)}</strong></p>
                <p class="lang-ru-always muted">${esc(r.it.inst.prompt_ru)}</p>
                ${no ? `<p class="muted">${esc(r.it.inst.explanation_no)}</p>` : ""}
                ${r.it.inst.multi
                  ? `<p class="mistake-line ${r.ok ? "right" : "wrong"}">${t("Твой ответ:")} ${r.chosenAll.length ? r.chosenAll.map(o => `${esc(o.text_no)} ${ru(o.text_ru)}`).join("; ") : t("без ответа")}</p>
                     ${r.ok ? "" : `<p class="mistake-line right">${t("Правильно:")} ${r.rightAll.map(o => `${esc(o.text_no)} ${ru(o.text_ru)}`).join("; ")}</p>`}`
                  : r.ok
                  ? `<p class="mistake-line right">${t("Твой ответ:")} ${esc(r.right.text_no)} ${ru(r.right.text_ru)}</p>`
                  : `<p class="mistake-line wrong">${t("Твой ответ:")} ${r.chosen ? `${esc(r.chosen.text_no)} ${ru(r.chosen.text_ru)}` : t("без ответа")}</p>
                     ${r.chosen && r.chosen.why_ru ? `<p class="mistake-why lang-ru-always">${esc(r.chosen.why_ru)}</p>` : ""}
                     <p class="mistake-line right">${t("Правильно:")} ${esc(r.right.text_no)} ${ru(r.right.text_ru)}</p>`}
                <p class="lang-ru-always">${esc(r.it.inst.explanation_ru)}</p>
                ${!r.ok && r.it.inst.tip_ru ? `<div class="tip"><strong>${t("Как исправить:")}</strong> ${esc(r.it.inst.tip_ru)}</div>` : ""}
              </div>
            </div>`).join("")}
          </div>
        </div>`;

      const only = container.querySelector("#only-wrong");
      if (only) only.onchange = () => {
        container.querySelectorAll(".review-card").forEach(c => c.classList.toggle("hidden", only.checked && c.dataset.ok === "true"));
      };
      const retry = container.querySelector("[data-action=retry-mistakes]");
      if (retry) retry.onclick = () => start(container, mistakes.map(r => r.it.base), Object.assign({}, cfg, { exam: false, timeLimit: 0, maxWrong: null, onFinish: null, onRestart: null, noRestart: false, title: () => t("Повторение ошибок"), exitLabel: cfg.resultExitLabel || cfg.exitLabel }));
      const restart = container.querySelector("[data-action=restart]");
      if (restart) restart.onclick = () => (cfg.onRestart ? cfg.onRestart() : start(container, questions, cfg));
      container.querySelector("[data-action=exit]").onclick = () => cfg.onExit && cfg.onExit();
      window.scrollTo({ top: 0, behavior: "smooth" });
    }

    renderQuestion();
    activeRerender = () => (session.finished ? renderResult(false) : renderQuestion());
  }

  window.QuizEngine = { start, stopActive, rerender, shuffle, esc };
})();
