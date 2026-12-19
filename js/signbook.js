/* Справочник знаков: поиск по названию и значению, фильтр по категории, подробное объяснение по нажатию.
   Данные — window.SIGN_CATALOG (те же, что в заданиях). */

(function () {
  "use strict";

  const t = window.I18N.t;
  const { esc, icon } = window.UI;
  const { CATS, LIST } = window.SIGN_CATALOG;

  /* Одинаковые таблички с разными картинками (822, 817…) показываем одной карточкой, остальные картинки — внутри */
  const GROUPS = [];
  const byName = {};
  LIST.forEach(e => {
    const k = e.no + "|" + e.ru;
    if (byName[k]) byName[k].variants.push(e);
    else { byName[k] = { main: e, variants: [e] }; GROUPS.push(byName[k]); }
  });

  function norm(s) { return String(s || "").toLowerCase().replace(/ё/g, "е"); }

  window.ROUTES.signbook = function () {
    const view = document.getElementById("view");
    const catKeys = Object.keys(CATS).filter(c => LIST.some(e => e.cat === c));
    let cat = "";
    let query = "";

    view.innerHTML = `
      ${window.UI.pageHead({ back: { label: t("К теме"), action: "go('topic',{key:'signs'})" }, title: t("Справочник знаков"), sub: "Skilt – " + t("все знаки с объяснением") })}
      <div class="sb-tools">
        <label class="sb-search">
          ${icon("search")}
          <input id="sb-q" type="search" inputmode="search" autocomplete="off" placeholder="${esc(t("Поиск по названию или значению"))}" aria-label="${esc(t("Поиск по названию или значению"))}">
        </label>
        <div class="sb-chips" role="group" aria-label="${esc(t("Категория знака"))}">
          <button type="button" class="chip is-on" data-cat="">${t("Все")}</button>
          ${catKeys.map(c => `<button type="button" class="chip" data-cat="${c}">${esc(window.I18N.lang === "no" ? CATS[c].no : t(CATS[c].ru))}</button>`).join("")}
        </div>
        <p class="sb-count muted small" id="sb-count" role="status" aria-live="polite"></p>
      </div>
      <div class="sb-list" id="sb-list"></div>
      <p class="sb-train" id="sb-train"></p>`;

    const listEl = document.getElementById("sb-list");
    const countEl = document.getElementById("sb-count");
    const trainEl = document.getElementById("sb-train");
    const no = window.I18N.lang === "no";

    function matches(g) {
      const e = g.main;
      if (cat && e.cat !== cat) return false;
      if (!query) return true;
      const hay = norm(e.no + " " + e.ru + " " + e.expl_no + " " + e.expl_ru);
      return query.split(/\s+/).every(w => hay.includes(w));
    }

    function render() {
      let items = GROUPS.filter(matches);
      /* совпадения в названии — выше, чем совпадения только в тексте объяснения */
      if (query) { const inName = g => query.split(/\s+/).every(w => norm(g.main.no + " " + g.main.ru).includes(w)) ? 0 : 1; items = items.slice().sort((x, y) => inName(x) - inName(y)); }
      countEl.textContent = items.length ? `${t("Найдено знаков:")} ${items.length}` : t("Ничего не найдено. Попробуй другое слово.");
      listEl.innerHTML = items.map((g, i) => { const e = g.main; return `
        <div class="sb-item" data-i="${i}">
          <button type="button" class="sb-head" aria-expanded="false">
            <img class="sb-img" src="img/signs/${esc(e.file)}" alt="" loading="lazy" width="56" height="56">
            <span class="sb-names">
              <span class="sb-no lang-no">${esc(e.no)}</span>
              <span class="sb-ru lang-ru-always">${esc(e.ru)}</span>
              <span class="sb-cat">${esc(no ? CATS[e.cat].no : t(CATS[e.cat].ru))}</span>
            </span>
            ${icon("chevron-right", "sb-chev")}
          </button>
          <div class="sb-more" hidden>
            <p class="lang-no">${esc(e.expl_no)}</p>
            <p class="lang-ru-always muted">${esc(e.expl_ru)}</p>
            ${e.tip_ru ? `<div class="tip lang-ru-always">${esc(e.tip_ru)}</div>` : ""}
            ${g.variants.length > 1 ? `<div class="sb-variants">${g.variants.map(v => `<img src="img/signs/${esc(v.file)}" alt="" loading="lazy" width="64" height="64">`).join("")}</div>` : ""}
          </div>
        </div>`; }).join("");
      listEl.querySelectorAll(".sb-head").forEach(b => {
        b.onclick = () => {
          const more = b.parentNode.querySelector(".sb-more");
          const open = more.hidden;
          more.hidden = !open;
          b.setAttribute("aria-expanded", open ? "true" : "false");
          b.parentNode.classList.toggle("is-open", open);
        };
      });
      trainEl.innerHTML = cat
        ? `<button class="btn btn-cta" onclick="go('quiz',{key:'signs',mode:'all',cat:'${cat}'})">${t("Тренировать эту категорию")}</button>`
        : "";
    }

    const input = document.getElementById("sb-q");
    input.oninput = () => { query = norm(input.value).trim(); render(); };
    view.querySelectorAll(".chip").forEach(c => {
      c.onclick = () => {
        cat = c.dataset.cat;
        view.querySelectorAll(".chip").forEach(x => x.classList.toggle("is-on", x === c));
        render();
      };
    });
    render();
    window.UI.enter && window.UI.enter(view);
  };
})();
