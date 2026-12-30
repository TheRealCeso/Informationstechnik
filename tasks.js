/* Themen-Übersicht, Themenseiten und die Spielarten der Aufgaben. Alle Inhalte stehen in topics.js. */
(() => {
  "use strict";
  const { $, el, shuffle, shake, confetti } = Kit;

  const TOPICS = window.TOPICS;
  const KINDS = {
    choice: ["Quiz", '<path d="M4 8h32M4 20h32M4 32h32" stroke-width="7" opacity=".3"/><path d="M4 20h32" stroke-width="7"/>'],
    sort: ["Entscheiden", '<path d="M13 11L4 20l9 9M27 11l9 9-9 9M5 20h30" stroke-width="5"/>'],
    order: ["Reihenfolge", '<path d="M5 33h30M5 21h20M5 9h10" stroke-width="7"/>'],
    match: ["Zuordnen", '<path d="M8 9l24 22M8 31L32 9" stroke-width="4"/><path d="M8 9h.01M32 31h.01M8 31h.01M32 9h.01" stroke-width="11"/>'],
    pick: ["Finden", '<circle cx="17" cy="17" r="11" stroke-width="5"/><path d="M26 26l9 9" stroke-width="7"/>'],
    bits: ["Bits schalten", '<rect x="5" y="6" width="12" height="28" rx="6" stroke-width="4"/><path d="M11 13h.01" stroke-width="8"/><rect x="23" y="6" width="12" height="28" rx="6" stroke-width="4"/><path d="M29 27h.01" stroke-width="8"/>'],
    caesar: ["Code knacken", '<rect x="7" y="18" width="26" height="17" rx="3" stroke-width="5"/><path d="M13 18v-5a7 7 0 0 1 14 0" stroke-width="5"/>'],
    password: ["Bauen", '<path d="M5 20h.01M15 20h.01M25 20h.01M35 20h.01" stroke-width="8"/>'],
    robot: ["Programmieren", '<path d="M8 35V19a8 8 0 0 1 8-8h15M23 3l8 8-8 8" stroke-width="5"/>'],
    hash: ["Ausprobieren", '<path d="M14 5l-3 30M29 5l-3 30M5 14h31M4 26h31" stroke-width="5"/>'],
  };

  const topicOf = (id) => TOPICS.find((t) => t.id === id);
  TOPICS.forEach((topic) => {
    topic.tasks = window.TASKS.filter((t) => t.area === topic.id);
    topic.tasks.forEach((t, i) => { t.id = `${topic.id}-${i + 1}`; });
  });
  const TASKS = TOPICS.flatMap((t) => t.tasks); // Reihenfolge wie in der Übersicht

  /* ---------- Fortschritt ---------- */

  const KEY = "bollwerk-aufgaben-v1";
  const stored = Kit.load(KEY, []);
  let solved = TASKS.map((t) => t.id).filter((id) => stored.includes(id));
  const save = () => Kit.save(KEY, solved);
  const isSolved = (t) => solved.includes(t.id);
  const doneIn = (topic) => topic.tasks.filter(isSolved).length;
  // Nächste offene Aufgabe: erst im selben Thema, dann im nächsten Thema mit offenen Aufgaben.
  function nextTask(t) {
    const at = t ? TOPICS.indexOf(topicOf(t.area)) : 0;
    if (t) { const list = TOPICS[at].tasks, i = list.indexOf(t); for (let k = 1; k <= list.length; k++) { const n = list[(i + k) % list.length]; if (!isSolved(n)) return n; } }
    for (let k = t ? 1 : 0; k <= TOPICS.length; k++) { const n = TOPICS[(at + k) % TOPICS.length].tasks.find((x) => !isSolved(x)); if (n) return n; }
    return null;
  }

  const showProgress = () => Kit.progress(`${solved.length} von ${TASKS.length} gelöst`);

  /* ---------- Übersicht aller Themen ---------- */

  const svg = (paths) => `<svg viewBox="0 0 40 40" aria-hidden="true">${paths}</svg>`;
  const pips = (topic) => `<i class="pips" aria-hidden="true">${topic.tasks.map((t) => `<i class="${isSolved(t) ? "on" : ""}"></i>`).join("")}</i>`;
  const GROUPS = [["alltag", "Für jeden Tag"], ["technik", "Technik verstehen"]];

  function renderList() {
    const n = solved.length, all = TASKS.length;
    $("t-title").textContent = `${TOPICS.length} Themen, ${all} Aufgaben`;
    $("t-lead").textContent = n === all ? "Stark, du hast alles gelöst. Du kannst jede Aufgabe noch einmal machen." : "Such dir ein Thema aus. Jedes wird einfach erklärt, mit einem echten Fall und fünf Aufgaben.";
    $("t-go").textContent = n === all ? "Noch mal von vorn üben" : n ? "Nächste offene Aufgabe" : "Mit der ersten anfangen";
    $("t-go").href = `#aufgabe-${(nextTask() || TASKS[0]).id}`;
    $("t-groups").innerHTML = GROUPS.map(([id, name]) => `<section class="t-group"><h2>${name}</h2><ul class="topics">${TOPICS.filter((t) => t.group === id).map((t, i) => {
      const done = doneIn(t);
      return `<li${i ? "" : ' class="wide"'}><a class="tile topic${done === t.tasks.length ? " done" : ""}" href="#thema-${t.id}"><span>${svg(t.icon)}<b>${t.name}</b>${i ? "" : `<em>${t.intro}</em>`}<small>${done} von ${t.tasks.length} gelöst</small>${pips(t)}</span></a></li>`;
    }).join("")}</ul></section>`).join("");
  }

  /* ---------- Ein Thema ---------- */

  function openTopic(topic) {
    const i = TOPICS.indexOf(topic), next = TOPICS[(i + 1) % TOPICS.length];
    $("s-icon").innerHTML = svg(topic.icon);
    $("s-name").textContent = topic.name;
    $("s-intro").textContent = topic.intro;
    $("s-count").textContent = `${doneIn(topic)} von ${topic.tasks.length} gelöst`;
    $("s-tasks").innerHTML = topic.tasks.map((t) => {
      const ok = isSolved(t);
      return `<li><a class="tile${ok ? " done" : ""}" href="#aufgabe-${t.id}"><span>${svg(KINDS[t.kind][1])}<b>${t.title}</b><small>${KINDS[t.kind][0]}${ok ? ", gelöst" : ""}</small></span></a></li>`;
    }).join("");
    $("s-real").textContent = topic.real.text;
    $("s-links").replaceChildren(...(topic.real.fall ? [["Den ganzen Fall miterleben", `#fall-${topic.real.fall}`]] : topic.real.src).map(([name, url]) => {
      const li = el("li"), a = el("a", "", name);
      a.href = url;
      if (url[0] !== "#") { a.target = "_blank"; a.rel = "noopener noreferrer"; }
      li.append(a);
      return li;
    }));
    $("s-src").hidden = !!topic.real.fall;
    $("s-next").textContent = `Nächstes Thema: ${next.name}`;
    $("s-next").href = `#thema-${next.id}`;
  }

  /* ---------- Aufgabe spielen ---------- */

  const area = $("t-area"), note = $("t-note"), next = $("t-next");
  const say = (text, cls = "") => { note.textContent = text; note.className = `t-note ${cls}`; };
  let current = null, runs = 0; // runs beendet laufende Roboter beim Verlassen

  function win() {
    const t = current;
    if (!solved.includes(t.id)) { solved.push(t.id); save(); }
    showProgress();
    say(`Richtig. ${t.why}`, "good");
    const n = nextTask(t), topic = topicOf(t.area), topicDone = doneIn(topic) === topic.tasks.length;
    next.textContent = !n ? "Alle Themen ansehen" : n.area === t.area ? `Weiter: ${n.title}` : `Nächstes Thema: ${topicOf(n.area).name}`;
    next.href = !n ? "#aufgaben" : n.area === t.area ? `#aufgabe-${n.id}` : `#thema-${n.area}`;
    next.hidden = false;
    confetti(topicDone ? 110 : 46);
  }

  const PLAY = {
    choice(t) {
      const box = el("div", "answers");
      t.a.forEach((text, i) => {
        const b = el("button", "answer", text);
        b.addEventListener("click", () => {
          if (i !== t.right) { b.classList.add("wrong"); b.disabled = true; return say("Das stimmt nicht. Versuch eine andere Antwort.", "bad"); }
          [...box.children].forEach((x, k) => { x.disabled = true; x.className = `answer ${k === i ? "right" : "off"}`; });
          win();
        });
        box.append(b);
      });
      area.append(box);
    },

    sort(t) {
      let i = 0, good = 0;
      const items = shuffle(t.items), step = el("p", "t-step"), card = el("p", "t-card"), row = el("div", "t-two"), go = el("button", "btn", "Weiter");
      const btns = t.labels.map((label, side) => {
        const b = el("button", "answer", label);
        b.addEventListener("click", () => {
          const ok = side === items[i][1];
          if (ok) good++;
          btns.forEach((x, k) => { x.disabled = true; x.className = `answer ${k === items[i][1] ? "right" : k === side ? "wrong" : "off"}`; });
          say(`${ok ? "Richtig." : "Leider falsch."} ${items[i][2]}`, ok ? "good" : "bad");
          if (i === items.length - 1 && good === items.length) return win();
          go.hidden = false;
          go.textContent = i < items.length - 1 ? "Weiter" : `${good} von ${items.length} richtig, noch mal versuchen`;
          go.focus({ preventScroll: true });
        });
        return b;
      });
      const show = () => {
        step.textContent = `${i + 1} von ${items.length}`;
        card.textContent = items[i][0];
        btns.forEach((b) => { b.disabled = false; b.className = "answer"; });
        go.hidden = true;
        say("");
      };
      go.addEventListener("click", () => {
        if (i < items.length - 1) { i++; show(); btns[0].focus({ preventScroll: true }); } else start(t);
      });
      row.append(...btns);
      area.append(step, card, row, go);
      show();
    },

    order(t) {
      let mixed; do mixed = shuffle(t.items); while (mixed.every((x, i) => x === t.items[i]));
      const chosen = [], box = el("div", "answers"), check = el("button", "btn", "Prüfen");
      const btns = mixed.map((text) => {
        const b = el("button", "answer numbered"), num = el("i");
        b.append(num, el("span", "", text));
        b.addEventListener("click", () => {
          const k = chosen.indexOf(text);
          if (k >= 0) chosen.splice(k, 1); else chosen.push(text);
          draw(); say("");
        });
        return { b, num, text };
      });
      function draw() {
        btns.forEach(({ b, num, text }) => { const k = chosen.indexOf(text); num.textContent = k < 0 ? "" : k + 1; b.className = `answer numbered${k < 0 ? "" : " on"}`; b.setAttribute("aria-label", k < 0 ? text : `${k + 1}. ${text}`); });
        check.disabled = chosen.length < t.items.length;
      }
      check.addEventListener("click", () => {
        const wrong = chosen.findIndex((x, i) => x !== t.items[i]);
        if (wrong < 0) { btns.forEach(({ b }) => { b.disabled = true; b.classList.add("right"); }); check.hidden = true; return win(); }
        say(wrong === 0 ? "Schon der erste Schritt passt nicht. Versuch es noch einmal." : `Die ersten ${wrong === 1 ? "Schritte stimmen: Nummer 1 sitzt" : `${wrong} Schritte stimmen`}. Ab Nummer ${wrong + 1} passt es nicht mehr.`, "bad");
        shake(box);
        chosen.splice(wrong);
        draw();
      });
      box.append(...btns.map((x) => x.b));
      area.append(el("p", "t-help", "Tippe die Schritte in der richtigen Reihenfolge an."), box, check);
      draw();
    },

    match(t) {
      let pick = null, open = t.pairs.length;
      const grid = el("div", "t-match"), left = el("div"), right = el("div");
      const make = (text, pair, side) => {
        const b = el("button", "answer", text);
        b.addEventListener("click", () => {
          if (!pick || pick.side === side) {
            if (pick) pick.b.classList.remove("on");
            if (pick && pick.b === b) { pick = null; return; }
            pick = { b, pair, side }; b.classList.add("on");
            return;
          }
          const other = pick; pick = null; other.b.classList.remove("on");
          if (other.pair !== pair) { shake(b); shake(other.b); return say("Die beiden gehören nicht zusammen.", "bad"); }
          const n = t.pairs.length - --open;
          [b, other.b].forEach((x) => { x.disabled = true; x.classList.add("right"); x.dataset.n = n; });
          say("");
          if (!open) win();
        });
        return b;
      };
      left.append(...shuffle(t.pairs).map((p) => make(p[0], p, 0)));
      right.append(...shuffle(t.pairs).map((p) => make(p[1], p, 1)));
      grid.append(left, right);
      area.append(el("p", "t-help", "Tippe links einen Begriff an und dann rechts, was dazu passt."), grid);
    },

    pick(t) {
      const need = t.items.filter((x) => x[1]).length, box = el("div", `t-pick ${t.look || "answers"}`), check = el("button", "btn", "Prüfen");
      const btns = t.items.map(([text, hit]) => {
        const b = el("button", t.look ? "bit" : "answer", text);
        b.setAttribute("aria-pressed", "false");
        b.addEventListener("click", () => {
          const on = b.getAttribute("aria-pressed") !== "true";
          if (on && need === 1) btns.forEach((x) => x.b.setAttribute("aria-pressed", "false"));
          b.setAttribute("aria-pressed", on);
          check.disabled = !btns.some((x) => x.b.getAttribute("aria-pressed") === "true");
          say("");
        });
        return { b, hit };
      });
      check.disabled = true;
      check.addEventListener("click", () => {
        const on = btns.filter((x) => x.b.getAttribute("aria-pressed") === "true"), good = on.filter((x) => x.hit).length;
        if (good === need && on.length === need) { btns.forEach((x) => { x.b.disabled = true; if (x.hit) x.b.classList.add("right"); }); check.hidden = true; return win(); }
        shake(box);
        say(need === 1 ? "Das ist es nicht. Schau noch einmal genau hin." : on.length !== need ? `Gesucht sind genau ${need} Stellen. Du hast ${on.length} markiert.` : `${good} von ${need} stimmen. Schau noch einmal genau hin.`, "bad");
      });
      box.append(...btns.map((x) => x.b));
      area.append(box, check);
    },

    bits(t) {
      const box = el("div", "t-bits"), sum = el("output", "t-sum", "0");
      const btns = [128, 64, 32, 16, 8, 4, 2, 1].map((v) => {
        const b = el("button", "switch");
        b.append(el("i"), el("b", "", String(v)));
        b.setAttribute("role", "switch"); b.setAttribute("aria-checked", "false"); b.setAttribute("aria-label", `Bit mit Wert ${v}`);
        b.addEventListener("click", () => {
          b.setAttribute("aria-checked", b.getAttribute("aria-checked") !== "true");
          const total = btns.reduce((s, x) => s + (x.b.getAttribute("aria-checked") === "true" ? x.v : 0), 0);
          sum.textContent = total;
          if (total === t.target) { btns.forEach((x) => { x.b.disabled = true; }); sum.classList.add("ok"); win(); }
          else say(total > t.target ? `${total - t.target} zu viel.` : `Es fehlen noch ${t.target - total}.`);
        });
        return { b, v };
      });
      box.append(...btns.map((x) => x.b));
      area.append(box, sum);
    },

    caesar(t) {
      const move = (s, k) => s.replace(/[A-Z]/g, (c) => String.fromCharCode(((c.charCodeAt(0) - 65 + k + 26) % 26) + 65));
      const secret = move(t.plain, t.shift), out = el("output", "t-cipher", secret), row = el("div", "t-shift"), minus = el("button", "round", "−"), plus = el("button", "round", "+"), range = el("input"), check = el("button", "btn", "Das ist der Klartext");
      Object.assign(range, { type: "range", min: 0, max: 25, value: 0, id: "t-range" });
      range.setAttribute("aria-label", "Buchstaben zurückschieben");
      minus.setAttribute("aria-label", "Eins weniger"); plus.setAttribute("aria-label", "Eins mehr");
      const info = el("p", "t-help");
      const draw = () => { out.textContent = move(secret, -range.value); info.textContent = `Um ${range.value} zurückgeschoben`; say(""); };
      range.addEventListener("input", draw);
      minus.addEventListener("click", () => { range.value = +range.value - 1; draw(); });
      plus.addEventListener("click", () => { range.value = +range.value + 1; draw(); });
      check.addEventListener("click", () => {
        if (+range.value !== t.shift) { shake(out); return say("Das ergibt noch keinen Sinn. Schieb weiter.", "bad"); }
        [range, minus, plus].forEach((x) => { x.disabled = true; }); check.hidden = true; out.classList.add("ok"); win();
      });
      row.append(minus, range, plus);
      area.append(out, row, info, check);
      draw();
    },

    password() {
      const input = el("input", "t-input"), rules = el("ul", "t-rules"), check = el("button", "btn", "Fertig");
      Object.assign(input, { type: "text", autocomplete: "off", spellcheck: false, id: "t-password", placeholder: "Hier ausprobieren" });
      input.setAttribute("aria-label", "Übungs-Passwort"); input.setAttribute("autocapitalize", "off");
      const R = [
        ["Mindestens 16 Zeichen", (v) => v.length >= 16],
        ["Mindestens 8 verschiedene Zeichen", (v) => new Set(v.toLowerCase()).size >= 8],
        ["Kein bekanntes Muster wie passwort, 1234, qwertz oder eine Jahreszahl", (v) => v.length > 0 && !/pass?w(?:or|0r)[dt]|p[a@][s$]{2}w[o0]r|1234|4321|abcd|qwert|asdf|hallo|admin|geheim|(?:19|20)\d\d|(?<same>.)\k<same>{2}/i.test(v)],
      ].map(([text, test]) => { const li = el("li", "", text); rules.append(li); return { li, test }; });
      const draw = () => { const ok = R.map((r) => { const y = r.test(input.value); r.li.classList.toggle("ok", y); return y; }); check.disabled = !ok.every(Boolean); };
      input.addEventListener("input", draw);
      input.addEventListener("keydown", (e) => { if (e.key === "Enter" && !check.disabled) check.click(); });
      check.addEventListener("click", () => { input.disabled = true; check.hidden = true; win(); });
      area.append(el("p", "t-help", "Nimm keins, das du wirklich benutzt. Es wird nicht gespeichert."), input, rules, check);
      draw();
    },

    /* Roboter: Befehle sammeln, dann Schritt für Schritt ausführen. */
    robot(t) {
      const CMD = { v: "Vor", l: "Links drehen", r: "Rechts drehen" }, DIR = [[1, 0], [0, 1], [-1, 0], [0, -1]];
      const W = t.map[0].length, H = t.map.length, find = (c) => { const y = t.map.findIndex((r) => r.includes(c)); return [t.map[y].indexOf(c), y]; };
      const [sx, sy] = find("S"), [gx, gy] = find("G"), free = (x, y) => x >= 0 && y >= 0 && x < W && y < H && t.map[y][x] !== "#";
      const grid = el("div", "r-grid"), bot = el("div", "r-bot"), prog = el("ol", "r-prog"), keys = el("div", "r-keys"), row = el("div", "r-run");
      const go = el("button", "btn", "Start"), clear = el("button", "r-clear", "Leeren"), run = ++runs;
      grid.style.setProperty("--w", W); grid.style.setProperty("--ratio", `${W} / ${H}`);
      grid.setAttribute("role", "img");
      grid.setAttribute("aria-label", `Spielfeld, ${W} Felder breit und ${H} hoch. ${t.map.map((r, y) => `Zeile ${y + 1}: ${[...r].map((c) => ({ S: "Roboter", G: "Ziel", "#": "Wand", ".": "frei" })[c]).join(", ")}`).join(". ")}. Der Roboter schaut nach rechts.`);
      t.map.forEach((r) => [...r].forEach((c) => { const cell = el("i", c === "#" ? "wall" : c === "G" ? "goal" : ""); if (c === "G") cell.innerHTML = '<svg viewBox="0 0 40 40" aria-hidden="true"><path d="M12 35V6l19 8-19 8" fill="#d00d29" stroke="#17140c" stroke-width="4" stroke-linejoin="round" stroke-linecap="round"/></svg>'; grid.append(cell); }));
      bot.innerHTML = '<svg viewBox="0 0 40 40" aria-hidden="true"><rect x="5" y="7" width="26" height="26" rx="8" fill="#1238ff"/><path d="M31 14l7 6-7 6z" fill="#17140c"/><circle cx="22" cy="14" r="3.5" fill="#fff"/><circle cx="22" cy="26" r="3.5" fill="#fff"/></svg>';
      grid.append(bot);
      const place = (x, y, d) => { bot.style.transform = `translate(${x * 100}%, ${y * 100}%) rotate(${d * 90}deg)`; };
      let list = [], busy = false;
      const draw = (active = -1) => {
        prog.replaceChildren(...list.map((c, i) => {
          const li = el("li"), b = el("button", i === active ? "on" : "", CMD[c]);
          b.setAttribute("aria-label", `Befehl ${i + 1}, ${CMD[c]}, entfernen`);
          b.disabled = busy;
          b.addEventListener("click", () => { list.splice(i, 1); say(""); draw(); });
          li.append(b);
          return li;
        }), ...Array.from({ length: t.max - list.length }, () => el("li", "free")));
        addKeys.forEach((b) => { b.disabled = busy || list.length >= t.max; });
        go.disabled = clear.disabled = busy || !list.length;
      };
      const addKeys = Object.entries(CMD).map(([c, name]) => { const b = el("button", "answer", name); b.addEventListener("click", () => { list.push(c); say(""); place(sx, sy, 0); draw(); }); return b; });
      const wait = (ms) => new Promise((r) => setTimeout(r, Kit.calm() ? 60 : ms));
      go.addEventListener("click", async () => {
        let [x, y, d] = [sx, sy, 0];
        busy = true;
        say("");
        place(x, y, d);
        const steps = t.loop ? 60 : list.length;
        let crash = 0;
        for (let i = 0; i < steps && !crash; i++) {
          draw(i % list.length);
          await wait(340);
          if (run !== runs) return; // Aufgabe wurde verlassen
          const c = list[i % list.length];
          if (c !== "v") d += c === "r" ? 1 : -1;
          else {
            const [dx, dy] = DIR[((d % 4) + 4) % 4];
            if (free(x + dx, y + dy)) { x += dx; y += dy; } else { crash = (i % list.length) + 1; shake(grid); break; }
          }
          place(x, y, d);
          if (x === gx && y === gy) { await wait(380); if (run !== runs) return; draw(); keys.hidden = row.hidden = true; return win(); }
        }
        busy = false;
        draw(crash - 1);
        say(crash ? `Rumms! Bei Befehl ${crash} läuft er gegen die Wand. Ändere dein Programm und starte neu.` : "Das Programm ist zu Ende, aber der Roboter steht noch nicht am Ziel.", "bad");
      });
      clear.addEventListener("click", () => { list = []; say(""); place(sx, sy, 0); draw(); });
      keys.append(...addKeys);
      row.append(go, clear);
      area.append(grid, el("p", "t-help", t.loop ? `Dein Programm, höchstens ${t.max} Befehle. Es wiederholt sich von allein.` : `Dein Programm, höchstens ${t.max} Befehle. Antippen entfernt einen Befehl.`), prog, keys, row);
      place(sx, sy, 0);
      draw();
    },

    /* Fingerabdruck: echtes SHA-256, als Farbmuster gezeigt. */
    hash(t) {
      const input = el("input", "t-input"), check = el("button", "btn", "Verstanden"), box = el("div", "h-two");
      Object.assign(input, { type: "text", value: t.text, id: "t-hash", autocomplete: "off", spellcheck: false, maxLength: 80 });
      input.setAttribute("aria-label", "Nachricht zum Verfälschen");
      const original = sha256(t.text);
      const print = (hex) => { const p = el("div", "h-print"); p.setAttribute("aria-hidden", "true"); p.append(...[...hex].map((c) => { const i = el("i"), v = parseInt(c, 16); i.style.background = `hsl(224 85% ${95 - v * 5}%)`; return i; })); return p; };
      const side = (name, hex) => { const f = el("figure"); f.append(print(hex), el("figcaption", "", name), el("code", "", `${hex.slice(0, 12)}…`)); return f; };
      const draw = () => {
        const now = sha256(input.value), diff = [...now].filter((c, i) => c !== original[i]).length;
        box.replaceChildren(side("Echte Nachricht", original), side(diff ? "Deine Fälschung" : "Noch unverändert", now));
        check.disabled = !diff;
        say(diff ? `${diff} von 64 Feldern sind jetzt anders. Mach es rückgängig, und das Muster passt wieder genau.` : "Ändere zum Beispiel 100 in 900.");
      };
      input.addEventListener("input", draw);
      check.addEventListener("click", () => { input.disabled = true; check.hidden = true; win(); });
      area.append(input, box, check);
      draw();
    },
  };

  // SHA-256 nach FIPS 180-4, damit es auch ohne Internet und beim Öffnen als Datei läuft.
  function sha256(text) {
    const primes = [];
    for (let n = 2; primes.length < 64; n++) if (primes.every((p) => n % p)) primes.push(n);
    const frac = (x) => ((x - Math.floor(x)) * 2 ** 32) >>> 0;
    const K = primes.map((p) => frac(Math.cbrt(p))), H = primes.slice(0, 8).map((p) => frac(Math.sqrt(p)));
    const bytes = [...new TextEncoder().encode(text)], bits = bytes.length * 8;
    bytes.push(128);
    while (bytes.length % 64 !== 56) bytes.push(0);
    for (let i = 7; i >= 0; i--) bytes.push(Math.floor(bits / 2 ** (8 * i)) & 255);
    const rot = (x, n) => (x >>> n) | (x << (32 - n));
    for (let o = 0; o < bytes.length; o += 64) {
      const w = Array.from({ length: 16 }, (_, i) => (bytes[o + i * 4] << 24) | (bytes[o + i * 4 + 1] << 16) | (bytes[o + i * 4 + 2] << 8) | bytes[o + i * 4 + 3]);
      for (let i = 16; i < 64; i++) {
        const a = w[i - 15], b = w[i - 2];
        w[i] = (w[i - 16] + (rot(a, 7) ^ rot(a, 18) ^ (a >>> 3)) + w[i - 7] + (rot(b, 17) ^ rot(b, 19) ^ (b >>> 10))) | 0;
      }
      let [a, b, c, d, e, f, g, h] = H;
      for (let i = 0; i < 64; i++) {
        const t1 = (h + (rot(e, 6) ^ rot(e, 11) ^ rot(e, 25)) + ((e & f) ^ (~e & g)) + K[i] + w[i]) | 0;
        const t2 = ((rot(a, 2) ^ rot(a, 13) ^ rot(a, 22)) + ((a & b) ^ (a & c) ^ (b & c))) | 0;
        [h, g, f, e, d, c, b, a] = [g, f, e, (d + t1) | 0, c, b, a, (t1 + t2) | 0];
      }
      [a, b, c, d, e, f, g, h].forEach((v, i) => { H[i] = (H[i] + v) | 0; });
    }
    return H.map((v) => (v >>> 0).toString(16).padStart(8, "0")).join("");
  }

  function start(t) {
    runs++;
    current = t;
    area.replaceChildren();
    area.className = `kind-${t.kind}`;
    next.hidden = true;
    say("");
    const topic = topicOf(t.area), list = topic.tasks;
    $("t-where").textContent = `${topic.name}, Aufgabe ${list.indexOf(t) + 1} von ${list.length}`;
    $("t-name").textContent = t.title;
    $("t-q").textContent = t.q;
    $("t-back").textContent = `Zum Thema ${topic.name}`;
    $("t-back").href = `#thema-${topic.id}`;
    $("t-tip").open = false;
    $("t-tip-text").textContent = t.tip;
    PLAY[t.kind](t);
  }

  /* ---------- Anmelden beim Seitenwechsel ---------- */

  let shown = null;
  const leave = () => { current = null; runs++; };
  Kit.addView({ name: "aufgaben", nav: "aufgaben", root: $("tasks"), title: "t-title", match: (h) => (h === "aufgaben" ? h : null), show() { leave(); showProgress(); renderList(); } });
  Kit.addView({ name: "thema", nav: "aufgaben", parent: "aufgaben", root: $("topic"), title: "s-name", match: (h) => TOPICS.find((t) => `thema-${t.id}` === h) || null, show(t) { leave(); shown = t; showProgress(); openTopic(t); } });
  Kit.addView({ name: "aufgabe", nav: "aufgaben", parent: "thema", root: $("task"), title: "t-name", match: (h) => TASKS.find((t) => `aufgabe-${t.id}` === h) || null, show(t) { showProgress(); start(t); } });
  addEventListener("bollwerk:reset", () => { solved = []; save(); renderList(); if (shown) openTopic(shown); if (current) start(current); if (!$("tasks").hidden || !$("topic").hidden || !$("task").hidden) showProgress(); });
  renderList();
})();
