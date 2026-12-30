/* Weg vom Laien zum Boss: Treppe, zwölf echte Fälle, Endgegner. Inhalte in cases.js. */
(() => {
  "use strict";
  const { $, el, shake, choice, confetti } = Kit;
  const CASES = window.CASES, ROUNDS = window.BOSS_ROUNDS;
  const RANKS = ["Laie", "Einsteiger", "Kenner", "Profi", "Boss"];
  const STAGES = [
    { name: "Einsteiger", lead: "Klicks, Passwörter, Anrufe. Damit fängt fast jeder Angriff an." },
    { name: "Kenner", lead: "Updates, gefälschte Videos und Geräte, die gegen dich arbeiten." },
    { name: "Profi", lead: "So denken Leute, die ganze Firmen schützen." },
    { name: "Boss", lead: "Vertrauen prüfen, Kleinigkeiten bemerken, Verantwortung tragen." },
  ];

  /* ---------- Fortschritt und Rang ---------- */

  const KEY = "bollwerk-weg-v1";
  const stored = Kit.load(KEY, {});
  const state = { done: CASES.map((c) => c.id).filter((id) => (stored.done || []).includes(id)), won: !!stored.won };
  const isDone = (c) => state.done.includes(c.id);
  const inStage = (s) => CASES.filter((c) => c.stage === s);
  function rank() {
    let r = 0;
    while (r < STAGES.length && inStage(r).every(isDone)) r++;
    return r === STAGES.length && !state.won ? STAGES.length - 1 : r; // letzte Stufe erst nach dem Endgegner
  }
  const allDone = () => CASES.every(isDone);
  const nextCase = (from = -1) => { for (let k = 1; k <= CASES.length; k++) { const c = CASES[(from + k + CASES.length) % CASES.length]; if (!isDone(c)) return c; } return null; };
  const save = () => Kit.save(KEY, state);
  const showRank = () => Kit.progress(`Rang: ${RANKS[rank()]}`);

  /* ---------- Bilder ---------- */

  const I = "#17140c", W = "#fff", B = "#1238ff", R = "#d00d29", L = "#8fcdf5", Y = "#ffc91f";
  const pawn = (x, y, s, c, extra = "") => `<g transform="translate(${x} ${y}) scale(${s})" fill="${c}" ${extra}><circle cy="-46" r="12"/><path d="M-6-37H6L16-6h-32z"/><rect x="-19" y="-8" width="38" height="9" rx="4"/></g>`;
  const bug = (x, y, s) => `<g transform="translate(${x} ${y}) scale(${s})">${[0, 45, 90, 135, 180, 225, 270, 315].map((a) => `<g transform="rotate(${a})"><path d="M0-12V-22" stroke="${R}" stroke-width="4"/><circle cy="-23" r="4" fill="${R}"/></g>`).join("")}<circle r="14" fill="${R}"/></g>`;
  const lock = (x, y, s, c, hole) => `<g transform="translate(${x} ${y}) scale(${s})"><path d="M-10-4v-9a10 10 0 0 1 20 0v9" fill="none" stroke="${c}" stroke-width="6"/><rect x="-17" y="-5" width="34" height="27" rx="5" fill="${c}"/><circle cy="7" r="4" fill="${hole}"/></g>`;
  const text = (x, y, size, c, t, extra = "") => `<text x="${x}" y="${y}" font-size="${size}" fill="${c}" text-anchor="middle" font-weight="800" ${extra}>${t}</text>`;
  const ART = {
    liebesbrief: `${bug(188, 40, 1)}${bug(50, 118, .8)}<rect x="46" y="34" width="148" height="92" rx="9" fill="${W}"/><path d="M50 40l70 50 70-50" fill="none" stroke="${I}" stroke-width="6" stroke-linejoin="round"/><path d="M120 116c-30-18-30-44-13-44 8 0 13 8 13 11 0-3 5-11 13-11 17 0 17 26-13 44z" fill="${R}"/>`,
    rockyou: [1, 2, 3, 4, 5, 6].map((n, i) => `<rect x="${17 + i * 35}" y="58" width="31" height="44" rx="8" fill="${I}" opacity=".35"/><rect x="${17 + i * 35}" y="${i % 2 ? 48 : 52}" width="31" height="44" rx="8" fill="${I}"/>${text(32.5 + i * 35, i % 2 ? 78 : 82, 23, W, n)}`).join(""),
    twitter: `<path d="M66 48a44 44 0 0 0 0 56M50 36a64 64 0 0 0 0 80M174 48a44 44 0 0 1 0 56M190 36a64 64 0 0 1 0 80" fill="none" stroke="${R}" stroke-width="7" stroke-linecap="round"/><rect x="82" y="12" width="76" height="128" rx="14" fill="${I}"/><rect x="89" y="24" width="62" height="104" rx="4" fill="${W}"/>${text(120, 66, 30, I, "IT?")}<circle cx="106" cy="104" r="11" fill="${R}"/><circle cx="134" cy="104" r="11" fill="${B}"/>`,
    wannacry: `<path d="M64 8v24M176 8v24" stroke="${I}" stroke-width="7"/><rect x="20" y="28" width="200" height="98" rx="8" fill="${I}"/>${["12:04  ICE", "12:11  RE", "12:26  S1"].map((t, i) => `<text x="34" y="${56 + i * 27}" font-size="17" fill="${Y}" font-weight="700" xml:space="preserve">${t}</text>`).join("")}<rect x="132" y="42" width="78" height="70" rx="5" fill="${R}"/>${lock(171, 73, 1.05, W, R)}`,
    deepfake: `<rect x="18" y="8" width="204" height="134" rx="10" fill="${I}"/>${[[28, 18], [124, 18], [28, 79], [124, 79]].map(([x, y], i) => `<rect x="${x}" y="${y}" width="88" height="53" rx="4" fill="${i === 3 ? Y : L}"/>${pawn(x + 44, y + 53, .8, i === 3 ? I : W, i === 3 ? "" : `stroke="${R}" stroke-width="3" stroke-dasharray="5 4"`)}`).join("")}`,
    mirai: `${[[54, 46, .5], [48, 108, .5]].map(([x, y, s]) => `<g transform="translate(${x} ${y}) scale(${s})"><rect x="-46" y="-25" width="92" height="50" rx="12" fill="${W}"/><circle cx="34" r="24" fill="${I}"/><circle cx="34" r="9" fill="${R}"/></g>`).join("")}<path d="M112 78v44h34" fill="none" stroke="${I}" stroke-width="9"/><rect x="74" y="38" width="102" height="56" rx="13" fill="${W}"/><circle cx="164" cy="66" r="28" fill="${I}"/><circle cx="164" cy="66" r="11" fill="${R}"/><path d="M204 42a34 34 0 0 1 0 48M218 30a54 54 0 0 1 0 72" fill="none" stroke="${R}" stroke-width="6" stroke-linecap="round"/>`,
    colonial: `<path d="M146 92h20a8 8 0 0 0 8-8V52l-14-14" fill="none" stroke="${I}" stroke-width="8" stroke-linecap="round" stroke-linejoin="round"/><rect x="72" y="16" width="78" height="118" rx="9" fill="${I}"/><rect x="60" y="126" width="102" height="13" rx="4" fill="${I}"/><rect x="83" y="28" width="56" height="34" rx="4" fill="${W}"/>${text(111, 53, 22, R, "0,00")}${[0, 1, 2, 3].map((i) => `<circle cx="${88 + i * 15}" cy="86" r="5" fill="${Y}"/>`).join("")}`,
    target: `<rect x="26" y="14" width="122" height="122" rx="14" fill="${W}"/><circle cx="87" cy="75" r="51" fill="${I}"/>${[0, 72, 144, 216, 288].map((a) => `<path transform="rotate(${a} 87 75)" d="M87 75c-16-10-18-34-6-42 14 0 16 26 6 42z" fill="${L}"/>`).join("")}<circle cx="87" cy="75" r="9" fill="${W}"/><g transform="rotate(-12 176 92)"><rect x="128" y="62" width="94" height="60" rx="8" fill="${B}"/><rect x="128" y="74" width="94" height="11" fill="${I}"/><rect x="138" y="98" width="34" height="9" rx="3" fill="${W}"/></g>`,
    landkreis: `<path d="M120 6v18" stroke="${I}" stroke-width="5"/><path d="M120 6h24v12h-24z" fill="${R}"/><path d="M42 62l78-40 78 40z" fill="${I}"/><rect x="52" y="62" width="136" height="68" fill="${W}"/>${[64, 88, 142, 166].map((x) => `<rect x="${x}" y="68" width="11" height="58" fill="${L}"/>`).join("")}<rect x="38" y="126" width="164" height="13" rx="3" fill="${I}"/>${lock(120, 96, 1.35, R, W)}`,
    solarwinds: `<rect x="52" y="40" width="136" height="94" rx="7" fill="${B}"/><path d="M52 47a7 7 0 0 1 7-7h122a7 7 0 0 1 7 7v17H52z" fill="${L}"/><rect x="110" y="40" width="20" height="24" fill="${W}"/>${text(91, 104, 15.5, W, "UPDATE")}<path d="M146 134V84h30v50z" fill="${I}"/><path d="M146 134V84l-17 9v41z" fill="${R}"/>${bug(162, 111, .5)}`,
    bluescreen: [0, 1, 2, 3, 4, 5].map((i) => { const x = 20 + (i % 3) * 70, y = 14 + Math.floor(i / 3) * 66; return `<rect x="${x}" y="${y}" width="60" height="42" rx="5" fill="${I}"/><rect x="${x + 4}" y="${y + 4}" width="52" height="34" rx="2" fill="${B}"/>${text(x + 30, y + 29, 20, W, ":(")}<path d="M${x + 22} ${y + 52}h16M${x + 30} ${y + 42}v10" stroke="${I}" stroke-width="5"/>`; }).join(""),
    halbesekunde: `<rect x="108" y="4" width="24" height="16" rx="4" fill="${I}"/><circle cx="120" cy="80" r="60" fill="${I}"/><circle cx="120" cy="80" r="49" fill="${W}"/><path d="M120 80V31a49 49 0 0 1 28 9z" fill="${R}"/><path d="M120 80l23-35" stroke="${I}" stroke-width="6" stroke-linecap="round"/><circle cx="120" cy="80" r="7" fill="${I}"/>${text(120, 114, 20, I, "0,5 s")}`,
  };
  const art = (id) => `<svg viewBox="0 0 240 150" aria-hidden="true">${ART[id]}</svg>`;

  /* ---------- Treppe ---------- */

  const climber = (boss) => `<svg class="climber" viewBox="-24 -84 48 86" aria-hidden="true">${pawn(0, 0, 1, I)}${boss ? `<path d="M-13-57v-17l7 7 6-10 6 10 7-7v17z" fill="${Y}" stroke="${I}" stroke-width="2.5"/>` : ""}</svg>`;
  const guard = `<svg class="climber" viewBox="-32 -60 64 62" aria-hidden="true">${bug(0, -30, 1)}<circle cx="-5" cy="-32" r="3" fill="#fff"/><circle cx="5" cy="-32" r="3" fill="#fff"/></svg>`;
  function stairs(box) {
    const r = rank();
    box.className = "stairs";
    box.setAttribute("role", "img");
    box.setAttribute("aria-label", `Treppe mit fünf Stufen. Dein Rang: ${RANKS[r]}.`);
    box.innerHTML = RANKS.map((name, i) => `<div class="step s${i}${i === r ? " here" : ""}">${i === r ? climber(r === 4) : i === 4 ? guard : ""}<b>${name}</b></div>`).join("");
  }

  /* ---------- Übersicht ---------- */

  function renderHome() {
    stairs($("home-stairs"));
    const n = state.done.length, next = nextCase();
    $("way-go").textContent = state.won && allDone() ? "Alle Fälle ansehen" : n ? "Weg fortsetzen" : "Weg starten";
    $("way-go").href = "#weg";
    return next;
  }

  function renderPath() {
    const next = nextCase(), r = rank();
    stairs($("w-stairs"));
    $("w-lead").textContent = r === 4
      ? "Du hast alle Fälle gelöst und den Endgegner besiegt. Mehr geht nicht."
      : "Zwölf echte Fälle, so erzählt, dass sie jeder versteht. Du entscheidest, was du getan hättest. Mit jeder Stufe steigt dein Rang.";
    $("w-go").textContent = next ? (state.done.length ? `Weiter: ${next.title}` : "Mit dem ersten Fall anfangen") : state.won ? "Noch mal gegen den Endgegner" : "Zum Endgegner";
    $("w-go").href = next ? `#fall-${next.id}` : "#endgegner";
    $("w-stages").innerHTML = STAGES.map((s, i) => {
      const list = inStage(i), done = list.filter(isDone).length;
      return `<section class="band b${i}"><div class="band-head"><h2>Stufe ${i + 1}: ${s.name}</h2><p>${s.lead}</p><p class="band-count">${done} von ${list.length} gelöst</p></div>
        <ul>${list.map((c) => `<li><a class="case-card${isDone(c) ? " done" : ""}" href="#fall-${c.id}"><span>${art(c.id)}<b>${c.title}</b><small>${c.when}${isDone(c) ? ", gelöst" : ""}</small></span></a></li>`).join("")}</ul></section>`;
    }).join("");
    $("w-boss-text").textContent = state.won ? "Einmal hast du ihn schon geschlagen. Er will eine Revanche." : allDone() ? "Du bist bereit. Acht Entscheidungen, drei Schilde." : `Acht Entscheidungen, drei Schilde. Du kannst ihn jederzeit herausfordern. Zum Boss wirst du, wenn du auch alle zwölf Fälle gelöst hast.`;
  }

  /* ---------- Ein Fall ---------- */

  let current = null;
  function openCase(c) {
    current = c;
    const i = CASES.indexOf(c), known = isDone(c), before = rank();
    $("c-top").className = `c-top b${c.stage}`;
    $("c-art").innerHTML = art(c.id);
    $("c-meta").textContent = `Stufe ${c.stage + 1}, ${c.when}`;
    $("c-title").textContent = c.title;
    $("c-story").replaceChildren(...c.story.map((t) => el("p", "", t)));
    $("c-q").textContent = c.q;
    $("c-after").textContent = c.after;
    $("c-like").textContent = c.like;
    $("c-word").textContent = c.word[0];
    $("c-word-text").textContent = c.word[1];
    $("c-check-q").textContent = c.check.q;
    $("c-tips").replaceChildren(...c.tips.map((t) => el("li", "", t)));
    $("c-src").replaceChildren(...c.src.map(([name, url]) => { const li = el("li"), a = el("a", "", name); a.href = url; a.target = "_blank"; a.rel = "noopener noreferrer"; li.append(a); return li; }));
    $("c-more").hidden = $("c-end").hidden = !known;
    $("c-rank").hidden = true;

    const finish = () => {
      const n = nextCase(i);
      $("c-next").textContent = n ? `Weiter: ${n.title}` : "Zum Endgegner";
      $("c-next").href = n ? `#fall-${n.id}` : "#endgegner";
      $("c-end").hidden = false;
    };
    choice($("c-a"), $("c-note"), c.a, { onRight: () => { $("c-more").hidden = false; } });
    choice($("c-check-a"), $("c-check-note"), c.check.a, { onRight() {
      if (!isDone(c)) { state.done.push(c.id); save(); }
      const now = rank();
      showRank();
      finish();
      if (now > before) { $("c-rank").hidden = false; $("c-rank-text").textContent = `Neuer Rang: ${RANKS[now]}`; confetti(90); } else confetti();
      if (allDone() && !state.won) { $("c-rank").hidden = false; $("c-rank-text").textContent = "Alle zwölf Fälle gelöst. Jetzt wartet der Endgegner."; }
    } });
    if (known) finish();
  }

  /* ---------- Endgegner ---------- */

  const spikes = Array.from({ length: ROUNDS.length }, (_, i) => `<g transform="rotate(${i * 45})"><g class="spike"><path d="M-9-62L-5-104H5L9-62z" fill="${R}"/><circle cy="-108" r="14" fill="${R}"/></g></g>`).join("");
  const face = `<circle r="72" fill="${R}"/><circle cx="-34" cy="-38" r="9" fill="#f0445c"/><g class="angry"><path d="M-42-26l28 12M42-26l-28 12" stroke="${I}" stroke-width="8" stroke-linecap="round"/><path d="M-26 30q26-22 52 0" fill="none" stroke="${I}" stroke-width="8" stroke-linecap="round"/></g><g class="scared"><path d="M-42-16l24-12M42-16l-24-12" stroke="${I}" stroke-width="8" stroke-linecap="round"/><ellipse cy="28" rx="13" ry="17" fill="${I}"/></g><circle cx="-24" cy="-2" r="13" fill="#fff"/><circle cx="24" cy="-2" r="13" fill="#fff"/><circle cx="-22" cy="0" r="6" fill="${I}"/><circle cx="26" cy="0" r="6" fill="${I}"/>`;
  let round = 0, shields = 3;
  function drawBoss() {
    const left = ROUNDS.length - round;
    [...$("b-virus").querySelectorAll(".spike")].forEach((s, i) => s.classList.toggle("off", i < round));
    $("b-virus").classList.toggle("weak", left <= 3);
    $("b-status").textContent = left === 1 ? "Noch 1 Stachel" : `Noch ${left} Stacheln`;
    $("b-shields").innerHTML = [0, 1, 2].map((i) => `<svg class="${i < shields ? "" : "lost"}" viewBox="0 0 32 36" aria-hidden="true"><path d="M16 2l13 5v10c0 8-5 14-13 17C8 31 3 25 3 17V7z"/></svg>`).join("");
    $("b-shields").setAttribute("aria-label", `${shields} von 3 Schilden übrig`);
  }
  function bossScene(name) {
    ["b-intro", "b-play", "b-over"].forEach((id) => { $(id).hidden = id !== name; });
    $("b-hud").hidden = name !== "b-play";
  }
  function bossIntro() { round = 0; shields = 3; $("b-virus").classList.remove("dead"); drawBoss(); bossScene("b-intro"); }
  function bossRound() {
    const r = ROUNDS[round];
    bossScene("b-play");
    drawBoss();
    $("b-time").textContent = r.time;
    $("b-q").textContent = r.q;
    $("b-next").hidden = true;
    choice($("b-a"), $("b-note"), r.a, {
      onRight() {
        round++;
        drawBoss();
        shake($("b-virus"));
        if (round === ROUNDS.length) return bossEnd(true);
        $("b-next").hidden = false;
        $("b-next").focus({ preventScroll: true });
      },
      onWrong() {
        shields--;
        drawBoss();
        shake($("b-a"));
        if (!shields) { [...$("b-a").children].forEach((b) => { b.disabled = true; }); $("b-next").hidden = false; $("b-next").textContent = "Weiter"; }
      },
    });
    $("b-next").textContent = "Nächste Entscheidung";
  }
  function bossEnd(win) {
    if (win) {
      state.won = true;
      save();
      $("b-virus").classList.add("dead");
      confetti(140);
    }
    const missing = CASES.length - state.done.length, boss = win && !missing;
    $("b-over-title").textContent = boss ? "Du bist der Boss." : win ? "Endgegner besiegt!" : "Diesmal hat er gewonnen.";
    $("b-over-text").textContent = boss
      ? "Vom Laien bis ganz nach oben: zwölf echte Fälle und ein schlimmer Freitag. Erzähl es weiter, denn am besten schützt man sich zusammen."
      : win ? `Stark. Dir ${missing === 1 ? "fehlt noch 1 Fall" : `fehlen noch ${missing} Fälle`} bis zum Rang Boss.`
        : `Alle drei Schilde sind weg, er hat noch ${ROUNDS.length - round} Stacheln. In echt hättest du jetzt einen langen Abend. Hier darfst du es gleich noch mal versuchen.`;
    $("b-again").textContent = win ? "Noch mal spielen" : "Noch mal antreten";
    showRank();
    bossScene("b-over");
    scrollTo({ top: 0 });
    $("b-over-title").focus({ preventScroll: true });
  }
  $("b-virus").innerHTML = `<svg viewBox="-130 -130 260 260" aria-hidden="true">${spikes}${face}</svg><svg class="king" viewBox="-60 -96 120 104" aria-hidden="true">${pawn(0, 0, 1, W)}<path d="M-14-58v-19l7.5 7.5L0-81l6.5 11.5L14-77v19z" fill="${Y}"/></svg>`;
  $("b-start").addEventListener("click", () => { bossRound(); $("b-q").focus({ preventScroll: true }); });
  $("b-next").addEventListener("click", () => { if (!shields) return bossEnd(false); bossRound(); scrollTo({ top: 0 }); $("b-q").focus({ preventScroll: true }); });
  $("b-again").addEventListener("click", () => { bossIntro(); bossRound(); });

  /* ---------- Anmelden beim Seitenwechsel ---------- */

  Kit.addView({ name: "weg", nav: "weg", root: $("path"), title: "w-title", match: (h) => (h === "weg" ? h : null), show() { showRank(); renderPath(); } });
  Kit.addView({ name: "fall", nav: "weg", parent: "weg", root: $("case"), title: "c-title", match: (h) => CASES.find((c) => `fall-${c.id}` === h) || null, show(c) { showRank(); openCase(c); } });
  Kit.addView({ name: "endgegner", nav: "weg", parent: "weg", root: $("boss"), title: "b-title", match: (h) => (h === "endgegner" ? h : null), show() { showRank(); bossIntro(); } });
  addEventListener("hashchange", renderHome);
  addEventListener("bollwerk:reset", () => {
    state.done = []; state.won = false;
    save(); renderHome(); renderPath();
    if (!$("case").hidden) openCase(current);
    if (!$("path").hidden || !$("case").hidden || !$("boss").hidden) showRank();
  });
  renderHome();
  Kit.start();
})();
