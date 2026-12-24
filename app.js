(() => {
  "use strict";
  const $ = (id) => document.getElementById(id);

  /* ---------- Inhalte ---------- */

  const PARTS = {
    sender: { trap: true, title: "Falscher Absender", text: "Der Anzeigename ist frei wählbar. Entscheidend ist die Adresse dahinter, und die gehört nicht zum Paketdienst." },
    greeting: { trap: true, title: "Unpersönliche Anrede", text: "Wer dir wirklich ein Paket schickt, kennt deinen Namen. Massenmails kennen ihn meistens nicht." },
    deadline: { trap: true, title: "Künstlicher Zeitdruck", text: "Die Frist soll verhindern, dass du nachdenkst. Prüf die Sendung in Ruhe in der App oder auf der Website, die du selbst aufrufst." },
    link: { trap: true, title: "Link führt woanders hin", text: "Der Knopf öffnet eine fremde Seite, die deine Kartendaten abgreift. Fahr am PC über einen Link oder halte ihn am Handy gedrückt, um das Ziel zu sehen." },
    file: { trap: true, title: "Getarntes Programm", text: "Die Datei heißt in Wahrheit Rechnung.pdf.exe. Sie ist kein Dokument, sondern ein Programm, das Schadsoftware installieren kann." },
    date: { title: "Das ist keine Falle", text: "Uhrzeit und Datum sind hier unauffällig. Such weiter bei Absender, Sprache, Links und Anhängen." },
    number: { title: "Das ist keine Falle", text: "Die Nummer allein ist harmlos, beweist aber auch nichts. Gib sie direkt auf der echten Website ein, nie über den Link in der Mail." },
  };

  const LAYERS = [
    { id: "mensch", name: "Mensch", how: "Vertrauen, Gewohnheit, Aufmerksamkeit", attack: "Phishing, falsche Anrufe, Deepfakes",
      q: "Deine Chefin ruft an und braucht sofort Gutscheinkarten für 500 €. Die Stimme passt. Was tust du?",
      a: ["Kaufen, ich erkenne ja ihre Stimme", "Auflegen und unter der bekannten Nummer zurückrufen", "Die Codes schicken, aber um eine Quittung bitten"], right: 1,
      why: "Stimmen lassen sich mit KI nachmachen, angezeigte Nummern auch. Ein Rückruf über eine Nummer, die du schon kennst, deckt den Betrug auf." },
    { id: "web", name: "Web und Apps", how: "Browser, Server, HTTPS, Schnittstellen", attack: "Gefälschte Seiten, SQL-Injection, XSS",
      q: "Eine Website wird über HTTPS geladen. Was weißt du damit sicher?",
      a: ["Die Verbindung zur Seite ist verschlüsselt", "Der Anbieter ist seriös", "Die Seite enthält keine Schadsoftware"], right: 0,
      why: "HTTPS schützt den Weg zwischen dir und dem Server. Wer den Server betreibt, sagt es nicht. Auch Betrugsseiten nutzen HTTPS." },
    { id: "konten", name: "Konten und Passwörter", how: "Hashes, Passkeys, zweiter Faktor", attack: "Datenlecks, SIM-Swapping, Erraten",
      q: "Welches Passwort ist am schwersten zu knacken?",
      a: ["P@ssw0rt!", "Sommer2026!", "kran-lupe-ofen-wolke-tiger"], right: 2,
      why: "Länge schlägt Sonderzeichen. Fünf zufällig gewählte Wörter sind schwer zu erraten und leicht zu merken. Bekannte Muster wie @ statt a testen Angreifer zuerst." },
    { id: "netzwerk", name: "Netzwerk", how: "IP-Adressen, DNS, Router, WLAN", attack: "Mitlesen, DNS-Spoofing, DDoS",
      q: "Du tippst eine Webadresse ein. Was macht DNS?",
      a: ["Es verschlüsselt deine Eingaben", "Es findet die IP-Adresse zum Namen", "Es blockiert gefährliche Seiten"], right: 1,
      why: "DNS ist das Telefonbuch des Internets. Fälscht jemand den Eintrag, landest du trotz richtiger Adresse auf dem falschen Server. Das nennt man DNS-Spoofing." },
    { id: "system", name: "Betriebssystem", how: "Prozesse, Benutzerrechte, Updates", attack: "Ransomware, Trojaner, Rechteausweitung",
      q: "Ransomware hat deine Dateien verschlüsselt. Was hilft dir am zuverlässigsten?",
      a: ["Ein Backup, das nicht angeschlossen war", "Das Lösegeld zahlen", "Den Rechner neu starten"], right: 0,
      why: "Ransomware verschlüsselt auch angeschlossene Laufwerke. Nur ein getrenntes Backup bleibt heil. Nach einer Zahlung gibt es keine Garantie, dass du deine Daten zurückbekommst." },
    { id: "hardware", name: "Hardware", how: "Prozessor, Arbeitsspeicher, Firmware", attack: "Fremde USB-Sticks, Diebstahl, Manipulation",
      q: "Auf dem Parkplatz liegt ein USB-Stick. Wohin damit?",
      a: ["Kurz einstecken, um den Besitzer zu finden", "Nur am privaten Rechner öffnen", "Ungeöffnet bei der IT oder im Fundbüro abgeben"], right: 2,
      why: "Ein präparierter Stick kann sich als Tastatur ausgeben und in Sekunden Befehle eintippen. Dafür musst du keine Datei öffnen, Einstecken reicht." },
  ];

  /* ---------- Fortschritt ---------- */

  const KEY = "gegenlicht-v1";
  const TRAPS = Object.keys(PARTS).filter((id) => PARTS[id].trap);
  const state = { found: [], done: [] };
  try {
    const saved = JSON.parse(localStorage.getItem(KEY)) || {};
    state.found = TRAPS.filter((id) => (saved.found || []).includes(id));
    state.done = LAYERS.map((l) => l.id).filter((id) => (saved.done || []).includes(id));
  } catch { /* Speicher gesperrt oder beschädigt: ohne Fortschritt starten */ }

  function save() {
    try { localStorage.setItem(KEY, JSON.stringify(state)); } catch { /* läuft auch ohne Speicher */ }
    renderProgress();
  }

  function renderProgress() {
    const total = LAYERS.length + 1;
    const mailDone = state.found.length === TRAPS.length;
    const n = state.done.length + (mailDone ? 1 : 0);
    $("progress-text").textContent = `${n} von ${total} geprüft`;
    $("progress-bar").style.width = `${(n / total) * 100}%`;
    $("finds-text").textContent = mailDone ? "Alle 5 Fallen gefunden" : `${state.found.length} von ${TRAPS.length} Fallen gefunden`;
    [...$("pips").children].forEach((pip, i) => pip.classList.toggle("on", i < state.found.length));
    $("hero-next").hidden = !mailDone;
  }

  /* ---------- Guillochen (Sicherheitsmuster wie auf Geldscheinen) ---------- */

  function guilloche(R, petals, depth, phase, wobble = 0) {
    const steps = petals * 28;
    let d = "";
    for (let i = 0; i <= steps; i++) {
      const t = (i / steps) * Math.PI * 2;
      const r = R * (1 - depth + depth * Math.cos(petals * t + phase) + wobble * Math.cos(3 * t - phase));
      d += `${i ? "L" : "M"}${(r * Math.cos(t)).toFixed(1)} ${(r * Math.sin(t)).toFixed(1)}`;
    }
    return d + "Z";
  }

  function rosette(i) {
    const petals = [5, 8, 6, 12, 9, 4][i], depth = [.36, .24, .42, .2, .32, .3][i];
    let out = "";
    for (let k = 0; k < 9; k++) out += `<path d="${guilloche(47, petals, depth, (k / 9) * Math.PI * 2)}"/>`;
    return `<svg class="rosette" viewBox="-50 -50 100 100" aria-hidden="true">${out}</svg>`;
  }

  function drawHero() {
    const ring = (R, petals, depth, n, color, wobble) => {
      let out = "";
      for (let k = 0; k < n; k++) out += `<path stroke="${color}" d="${guilloche(R, petals, depth, (k / n) * Math.PI * 2, wobble)}"/>`;
      return out;
    };
    $("hero-art").innerHTML = ring(480, 24, .07, 12, "#8fbf9f", .02) + ring(405, 16, .1, 12, "#e3a3bb", .03) + ring(300, 10, .3, 14, "#8fbf9f", 0);
  }

  /* ---------- Mail und Lampe ---------- */

  const stage = $("mail-stage"), mail = $("mail");
  const uv = mail.cloneNode(true);
  uv.removeAttribute("id"); uv.removeAttribute("role"); uv.removeAttribute("aria-label");
  uv.className = "mail uv";
  uv.setAttribute("aria-hidden", "true");
  uv.querySelectorAll("button").forEach((b) => {
    const div = document.createElement("div");
    div.className = b.className;
    div.dataset.id = b.dataset.id;
    div.innerHTML = `${b.innerHTML}<b></b>`;
    div.lastChild.textContent = b.dataset.uv;
    b.replaceWith(div);
  });
  mail.after(uv);

  let sweep = 0;
  function moveLamp(x, y) {
    stage.style.setProperty("--x", `${x}px`);
    stage.style.setProperty("--y", `${y}px`);
  }
  const stopSweep = () => { cancelAnimationFrame(sweep); sweep = 0; };
  // Mitte des versteckten Hinweises, damit er ganz im Lichtkegel liegt.
  function hintCenter(id) {
    const s = stage.getBoundingClientRect(), r = uv.querySelector(`[data-id="${id}"] > b`).getBoundingClientRect();
    return [r.left - s.left + r.width / 2, r.top - s.top + r.height / 2];
  }
  const lampTo = (id) => moveLamp(...hintCenter(id));
  function follow(e, dx = 0, dy = 0) {
    const s = stage.getBoundingClientRect();
    stopSweep();
    moveLamp(Math.max(0, Math.min(s.width, e.clientX - s.left - dx)), Math.max(0, Math.min(s.height, e.clientY - s.top - dy)));
  }

  stage.addEventListener("pointermove", (e) => { if (e.pointerType !== "touch") follow(e); });

  // Auf Touchgeräten wird die Lampe am Griff gezogen, damit Scrollen frei bleibt.
  const handle = $("lamp-handle");
  let grab = null;
  handle.addEventListener("pointerdown", (e) => {
    const l = $("lamp").getBoundingClientRect();
    grab = [e.clientX - (l.left + l.width / 2), e.clientY - (l.top + l.height / 2)];
    handle.setPointerCapture(e.pointerId);
  });
  handle.addEventListener("pointermove", (e) => { if (grab) follow(e, ...grab); });
  const release = () => { grab = null; };
  handle.addEventListener("pointerup", release);
  handle.addEventListener("pointercancel", release);

  function introSweep() {
    const target = innerWidth > 960 ? "sender" : "greeting";
    if (matchMedia("(prefers-reduced-motion: reduce)").matches) return lampTo(target);
    const s = stage.getBoundingClientRect(), end = hintCenter(target), start = [s.width * .8, s.height * .92];
    let t0;
    const step = (now) => {
      t0 ??= now;
      const p = Math.min(1, (now - t0) / 1700), e = 1 - Math.pow(1 - p, 3);
      moveLamp(start[0] + (end[0] - start[0]) * e - Math.sin(p * Math.PI) * 60, start[1] + (end[1] - start[1]) * e);
      sweep = p < 1 ? requestAnimationFrame(step) : 0;
    };
    sweep = requestAnimationFrame(step);
  }

  function setVerdict(kind, title, text) {
    const box = $("verdict");
    box.className = `verdict ${kind}`;
    box.innerHTML = "<strong></strong><p></p>";
    box.firstChild.textContent = title;
    box.lastChild.textContent = text;
  }

  mail.querySelectorAll("button.part").forEach((btn) => {
    const { id } = btn.dataset, part = PARTS[id];
    btn.addEventListener("focus", () => { if (btn.matches(":focus-visible")) { stopSweep(); lampTo(id); } });
    btn.addEventListener("click", (e) => {
      if (e.pointerType === "touch") { stopSweep(); lampTo(id); }
      btn.classList.add(part.trap ? "found" : "clean");
      if (part.trap && !state.found.includes(id)) { state.found.push(id); save(); }
      setVerdict(part.trap ? "trap" : "clean", part.title, part.text);
    });
  });

  function renderMail() {
    mail.querySelectorAll("button.part").forEach((b) => {
      b.classList.remove("clean");
      b.classList.toggle("found", state.found.includes(b.dataset.id));
    });
    if (state.found.length === TRAPS.length) setVerdict("trap", "Mail entlarvt", "Klick eine markierte Stelle an, um die Erklärung noch einmal zu lesen.");
    else setVerdict("idle", "Noch nichts markiert", "Unter der Lampe siehst du, was die Mail versteckt.");
    if (state.found.length && state.found.length < TRAPS.length) setVerdict("idle", "Weiter geht’s", "Deine bisherigen Funde sind noch markiert.");
  }

  /* ---------- Ebenen ---------- */

  function renderLayers() {
    $("layer-list").innerHTML = LAYERS.map((l, i) => `
      <div class="layer" data-id="${l.id}">
        <h3><button class="layer-btn" type="button" aria-expanded="false" aria-controls="quiz-${l.id}">
          ${rosette(i)}
          <span class="layer-name">${l.name}</span>
          <span data-label="Funktion">${l.how}</span>
          <span data-label="Angriffe">${l.attack}</span>
          <span class="layer-state"></span>
        </button></h3>
        <div class="quiz" id="quiz-${l.id}" hidden>
          <p class="quiz-q">${l.q}</p>
          <div class="answers">${l.a.map((a) => `<button class="answer" type="button">${a}</button>`).join("")}</div>
          <p class="quiz-feedback" role="status"></p>
        </div>
      </div>`).join("");

    LAYERS.forEach((l) => {
      const row = document.querySelector(`.layer[data-id="${l.id}"]`);
      row.querySelector(".layer-btn").addEventListener("click", () => toggle(row));
      row.querySelectorAll(".answer").forEach((btn, i) => btn.addEventListener("click", () => {
        if (i !== l.right) {
          btn.classList.add("wrong");
          btn.disabled = true;
          row.querySelector(".quiz-feedback").textContent = "Das stimmt nicht. Versuch eine andere Antwort.";
          return;
        }
        if (!state.done.includes(l.id)) { state.done.push(l.id); save(); }
        solve(row, l);
      }));
      if (state.done.includes(l.id)) solve(row, l);
      else label(row);
    });
  }

  function label(row) {
    const open = row.classList.contains("open"), done = row.classList.contains("done");
    row.querySelector(".layer-state").textContent = done ? "Geprüft" : open ? "Schließen" : "Frage öffnen";
  }

  function solve(row, l) {
    row.classList.add("done");
    row.querySelectorAll(".answer").forEach((b, i) => {
      b.disabled = true;
      b.classList.remove("wrong");
      b.classList.add(i === l.right ? "right" : "off");
    });
    row.querySelector(".quiz-feedback").textContent = `Richtig. ${l.why}`;
    label(row);
  }

  function toggle(row) {
    const btn = row.querySelector(".layer-btn"), before = btn.getBoundingClientRect().top;
    const open = !row.classList.contains("open");
    document.querySelectorAll(".layer").forEach((r) => {
      const on = r === row && open;
      r.classList.toggle("open", on);
      r.querySelector(".quiz").hidden = !on;
      r.querySelector(".layer-btn").setAttribute("aria-expanded", on);
      label(r);
    });
    // Zeile bleibt unter dem Finger, auch wenn darüber eine andere zugeht.
    scrollBy({ top: btn.getBoundingClientRect().top - before, behavior: "instant" });
  }

  /* ---------- Start ---------- */

  // Erster Klick fragt nach, zweiter Klick löscht.
  const reset = $("reset");
  const askReset = (on) => {
    reset.classList.toggle("ask", on);
    reset.textContent = on ? "Wirklich löschen? Noch einmal klicken" : "Fortschritt löschen";
  };
  reset.addEventListener("blur", () => askReset(false));
  reset.addEventListener("click", () => {
    if (!reset.classList.contains("ask")) return askReset(true);
    askReset(false);
    state.found = []; state.done = [];
    save(); renderMail(); renderLayers();
  });

  drawHero();
  renderLayers();
  renderMail();
  renderProgress();
  introSweep();
})();
