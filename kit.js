/* Gemeinsame Helfer: Elemente bauen, mischen, speichern, Konfetti, Antwortknöpfe, Seitenwechsel über #hash. */
window.Kit = (() => {
  "use strict";
  const $ = (id) => document.getElementById(id);
  const calm = () => matchMedia("(prefers-reduced-motion: reduce)").matches;

  const el = (tag, cls, text) => {
    const e = document.createElement(tag);
    if (cls) e.className = cls;
    if (text !== undefined) e.textContent = text;
    if (tag === "button") e.type = "button";
    return e;
  };

  const shuffle = (list) => {
    const r = [...list];
    for (let i = r.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [r[i], r[j]] = [r[j], r[i]]; }
    return r;
  };

  const shake = (e) => { e.classList.remove("shake"); void e.offsetWidth; e.classList.add("shake"); };

  // Läuft auch, wenn der Browser den Speicher sperrt; dann ohne Fortschritt.
  const load = (key, fallback) => { try { return JSON.parse(localStorage.getItem(key)) || fallback; } catch { return fallback; } };
  const save = (key, value) => { try { localStorage.setItem(key, JSON.stringify(value)); } catch { /* ohne Speicher weiter */ } };

  function confetti(n = 46) {
    if (calm()) return;
    const box = el("div", "confetti");
    document.body.append(box);
    for (let i = 0; i < n; i++) {
      const c = el("i"), a = Math.random() * Math.PI * 2, d = 120 + Math.random() * 380, s = 8 + Math.random() * 16;
      c.style.cssText = `width:${s}px;height:${s}px;background:${["#1238ff", "#ffffff", "#17140c", "#d00d29"][i % 4]}`;
      box.append(c);
      c.animate([{ transform: "translate(0,0) rotate(0)" }, { transform: `translate(${Math.cos(a) * d}px,${Math.sin(a) * d - 160}px) rotate(${a * 200}deg)`, offset: 0.45 }, { transform: `translate(${Math.cos(a) * d * 1.2}px,${innerHeight * 0.8}px) rotate(${a * 400}deg)` }], { duration: 1300 + Math.random() * 700, easing: "cubic-bezier(.15,.7,.5,1)", fill: "forwards" });
    }
    setTimeout(() => box.remove(), 2100);
  }

  /* Antwortknöpfe. options: [{ t: Text, ok: richtig?, r: Rückmeldung }] */
  function choice(box, note, options, { onRight, onWrong } = {}) {
    note.textContent = "";
    note.className = "t-note";
    box.className = "answers";
    const list = shuffle(options);
    box.replaceChildren(...list.map((o) => {
      const b = el("button", "answer", o.t);
      b.addEventListener("click", () => {
        note.textContent = o.r;
        note.className = `t-note ${o.ok ? "good" : "bad"}`;
        if (!o.ok) { b.disabled = true; b.classList.add("wrong"); if (onWrong) onWrong(o, b); return; }
        [...box.children].forEach((x, i) => { x.disabled = true; x.className = `answer ${list[i].ok ? "right" : "off"}`; });
        if (onRight) onRight(o);
      });
      return b;
    }));
  }

  /* ---------- Seitenwechsel ----------
     view: { name, root, match(hash) → Wert oder null, show(Wert), title, parent?, nav? } */
  const views = [], scrolls = {};
  let view = null;
  function route() {
    const hash = location.hash.slice(1), from = view;
    let arg = null;
    view = views.find((v) => (arg = v.match(hash)) !== null) || null;
    document.body.classList.toggle("in-app", !!view);
    $("home").hidden = !!view;
    views.forEach((v) => { v.root.hidden = v !== view; });
    document.querySelectorAll(".top nav a").forEach((a) => {
      if (view && a.getAttribute("href") === `#${view.nav}`) a.setAttribute("aria-current", "page"); else a.removeAttribute("aria-current");
    });
    if (!view) {
      const target = from && $(hash || "start");
      if (target) target.scrollIntoView({ behavior: "instant" });
      return;
    }
    view.show(arg);
    scrollTo({ top: from && from.parent === view.name ? scrolls[view.name] || 0 : 0, behavior: "instant" });
    if (from) $(view.title).focus({ preventScroll: true });
  }
  addEventListener("scroll", () => { if (view) scrolls[view.name] = scrollY; }, { passive: true });
  addEventListener("hashchange", route);

  return { $, el, shuffle, shake, load, save, confetti, choice, calm, addView: (v) => views.push(v), start: route, progress: (text) => { $("view-progress").textContent = text; } };
})();
