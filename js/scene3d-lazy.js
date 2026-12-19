/* Ленивая загрузка объёмных схем: three.js (~690 КБ) подключается только тогда, когда на экране
   появилась схема <svg class="scene-icon" data-3d>. На главной, в словах и статистике он не нужен. */
(function () {
  "use strict";
  if (window.SCENES_3D === false) return;
  try { const c = document.createElement("canvas"); if (!(c.getContext("webgl2") || c.getContext("webgl"))) return; } catch (e) { return; }

  const me = document.currentScript;
  const ver = me && me.src ? (me.src.match(/\?v=[a-z0-9]+/) || [""])[0] : "";
  const target = me && me.src ? new URL("scene3d.js" + ver, me.src).href : "js/scene3d.js" + ver;
  const SEL = "svg.scene-icon[data-3d]:not([data-3d-done])";
  let started = false, obs = null;

  function start() {
    if (started) return;
    started = true;
    if (obs) obs.disconnect();
    /* Плоские схемы скрыты, пока строится объёмная (как раньше). Если модуль не загрузился — вернуть их на место. */
    document.documentElement.classList.add("has-3d");
    import(target).catch(err => {
      console.warn("Объёмные схемы не загрузились, остаются плоские", err);
      document.documentElement.classList.remove("has-3d");
    });
  }
  function has(node) { return node.nodeType === 1 && ((node.matches && node.matches(SEL)) || (node.querySelector && node.querySelector(SEL))); }

  if (document.querySelector(SEL)) { start(); return; }
  obs = new MutationObserver(muts => { for (const m of muts) for (const n of m.addedNodes) if (has(n)) { start(); return; } });
  obs.observe(document.documentElement, { childList: true, subtree: true });
})();
