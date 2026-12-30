(() => {
  "use strict";
  const $ = (id) => document.getElementById(id);

  /* ---------- Inhalte ---------- */

  const LAYERS = [
    { id: "mensch", name: "Mensch", like: "Das beste Schloss hilft nicht, wenn du dem Einbrecher selbst die Tür aufmachst.", fall: "twitter", how: "Vertrauen, Gewohnheit, Aufmerksamkeit", attacks: ["Phishing", "Fake-Anrufe", "Deepfakes"],
      q: "Deine Chefin ruft an und braucht sofort Gutscheinkarten für 500 €. Die Stimme passt. Was tust du?",
      a: ["Kaufen, ich erkenne ja ihre Stimme", "Auflegen und unter der bekannten Nummer zurückrufen", "Die Codes schicken, aber um eine Quittung bitten"], right: 1,
      why: "Stimmen lassen sich mit KI nachmachen, angezeigte Nummern auch. Ein Rückruf über eine Nummer, die du schon kennst, deckt den Betrug auf." },
    { id: "web", name: "Web und Apps", like: "Eine Website ist wie ein Laden: Das Schaufenster siehst du, das Lager dahinter nicht.", fall: "rockyou", how: "Browser, Server, HTTPS, Schnittstellen", attacks: ["Fake-Seiten", "SQL-Injection", "XSS"],
      q: "Eine Website wird über HTTPS geladen. Was weißt du damit sicher?",
      a: ["Die Verbindung zur Seite ist verschlüsselt", "Der Anbieter ist seriös", "Die Seite enthält keine Schadsoftware"], right: 0,
      why: "HTTPS schützt den Weg zwischen dir und dem Server. Wer den Server betreibt, sagt es nicht. Auch Betrugsseiten nutzen HTTPS." },
    { id: "konten", name: "Konten und Passwörter", like: "Dein Passwort ist der Schlüssel. Der zweite Faktor ist der Türcode dazu.", fall: "colonial", how: "Hashes, Passkeys, zweiter Faktor", attacks: ["Datenlecks", "SIM-Swapping", "Passwort-Raten"],
      q: "Welches Passwort ist am schwersten zu knacken?",
      a: ["P@ssw0rt!", "Sommer2026!", "kran-lupe-ofen-wolke-tiger"], right: 2,
      why: "Länge schlägt Sonderzeichen. Fünf zufällig gewählte Wörter sind schwer zu erraten und leicht zu merken. Bekannte Muster wie @ statt a testen Angreifer zuerst." },
    { id: "netzwerk", name: "Netzwerk", like: "Ein Netzwerk ist wie die Post: mit Adressen, Wegen und Verteilzentren.", fall: "target", how: "IP-Adressen, DNS, Router, WLAN", attacks: ["Mitlesen", "DNS-Spoofing", "DDoS"],
      q: "Du tippst eine Webadresse ein. Was macht DNS?",
      a: ["Es verschlüsselt deine Eingaben", "Es findet die IP-Adresse zum Namen", "Es blockiert gefährliche Seiten"], right: 1,
      why: "DNS ist das Telefonbuch des Internets. Fälscht jemand den Eintrag, landest du trotz richtiger Adresse auf dem falschen Server. Das nennt man DNS-Spoofing." },
    { id: "system", name: "Betriebssystem", like: "Das Betriebssystem ist der Hausmeister: Es verteilt Räume, Schlüssel und Strom.", fall: "wannacry", how: "Prozesse, Benutzerrechte, Updates", attacks: ["Ransomware", "Trojaner", "Rechteausweitung"],
      q: "Ransomware hat deine Dateien verschlüsselt. Was hilft dir am zuverlässigsten?",
      a: ["Ein Backup, das nicht angeschlossen war", "Das Lösegeld zahlen", "Den Rechner neu starten"], right: 0,
      why: "Ransomware verschlüsselt auch angeschlossene Laufwerke. Nur ein getrenntes Backup bleibt heil. Nach einer Zahlung gibt es keine Garantie, dass du deine Daten zurückbekommst." },
    { id: "hardware", name: "Hardware", like: "Die Hardware ist das Haus selbst: Wände, Leitungen und Türen.", fall: "mirai", how: "Prozessor, Arbeitsspeicher, Firmware", attacks: ["USB-Fallen", "Diebstahl", "Manipulation"],
      q: "Auf dem Parkplatz liegt ein USB-Stick. Wohin damit?",
      a: ["Kurz einstecken, um den Besitzer zu finden", "Nur am privaten Rechner öffnen", "Ungeöffnet bei der IT oder im Fundbüro abgeben"], right: 2,
      why: "Ein präparierter Stick kann sich als Tastatur ausgeben und in Sekunden Befehle eintippen. Dafür musst du keine Datei öffnen, Einstecken reicht." },
  ];

  /* ---------- Fortschritt ---------- */

  const KEY = "bollwerk-v1";
  let done = [], current = -1;
  try {
    const saved = JSON.parse(localStorage.getItem(KEY)) || [];
    done = LAYERS.map((l) => l.id).filter((id) => saved.includes(id));
  } catch { /* Speicher gesperrt oder beschädigt: ohne Fortschritt starten */ }
  const isDone = (i) => done.includes(LAYERS[i].id);
  const nextOpen = (from) => {
    for (let k = 1; k <= LAYERS.length; k++) { const i = (from + k) % LAYERS.length; if (!isDone(i)) return i; }
    return -1;
  };

  /* ---------- Beschriftungen ---------- */

  $("labels").innerHTML = LAYERS.map((l) => `<button type="button" class="label"><b>${l.name}</b><span></span></button>`).join("");
  const labels = [...document.querySelectorAll(".label")];
  labels.forEach((el, i) => el.addEventListener("click", () => open(i)));

  /* ---------- Turm ---------- */

  let tower = null, blocked = 0, through = 0;
  try {
    tower = window.createTower({
      stage: $("stage"), canvas: $("canvas"), tag: $("tag"), labels,
      attacks: LAYERS.map((l) => l.attacks),
      onPick: open,
      onResult(kind) {
        if (kind === "blocked") blocked++; else through++;
        $("score").textContent = `${blocked} abgewehrt, ${through} durchgekommen`;
      },
    });
    LAYERS.forEach((_, i) => tower.setSafe(i, isDone(i)));
  } catch {
    document.body.classList.add("no-3d"); // ohne WebGL bleibt die Seite als Liste bedienbar
  }

  /* ---------- Anzeige ---------- */

  function render() {
    const n = done.length, all = n === LAYERS.length;
    $("progress-text").textContent = `${n} von ${LAYERS.length} gesichert`;
    $("progress-bar").innerHTML = LAYERS.map((_, i) => `<i class="${isDone(i) ? "on" : ""}"></i>`).join("");
    labels.forEach((el, i) => { el.classList.toggle("safe", isDone(i)); el.lastChild.textContent = isDone(i) ? "Gesichert" : "Ungeschützt"; });
    $("title").textContent = all ? "Dein Turm hält." : "Dein Turm wird angegriffen.";
    $("lead").textContent = all
      ? "Alle sechs Ebenen sind gesichert. Lehn dich zurück und schau zu, wie die Angriffe abprallen."
      : "IT besteht aus sechs Ebenen, vom Menschen bis zur Hardware. Beantworte zu jeder eine Frage, dann schützt sie ein Schild.";
    $("start-btn").textContent = all ? "Von vorn beginnen" : n ? "Nächste Ebene sichern" : "Erste Ebene sichern";
  }

  function open(i) {
    current = i;
    const l = LAYERS[i], ok = isDone(i);
    $("intro").hidden = true;
    $("panel").hidden = false;
    $("hero").classList.add("focus");
    $("p-name").textContent = l.name;
    $("p-like").textContent = l.like;
    $("p-how").textContent = l.how;
    $("p-attack").textContent = l.attacks.join(", ");
    $("p-q").textContent = l.q;
    $("p-answers").innerHTML = l.a.map((a) => `<button type="button" class="answer">${a}</button>`).join("");
    [...$("p-answers").children].forEach((b, n) => b.addEventListener("click", () => answer(n, b)));
    $("p-feedback").textContent = "";
    $("p-next").hidden = $("p-case").hidden = $("p-topic").hidden = true;
    $("p-topic").href = `#thema-${l.id}`;
    $("p-case").href = `#fall-${l.fall}`;
    if (ok) showSolved();
    if (tower) tower.select(i);
    scrollTo({ top: 0 });
    $("p-name").focus({ preventScroll: true });
  }

  function close(focus = true) {
    const i = current;
    current = -1;
    $("panel").hidden = true;
    $("intro").hidden = false;
    $("hero").classList.remove("focus");
    if (tower) tower.select(-1);
    if (focus && i >= 0) labels[i].focus({ preventScroll: true });
  }

  function answer(n, btn) {
    const l = LAYERS[current];
    if (n !== l.right) {
      btn.classList.add("wrong");
      btn.disabled = true;
      $("p-feedback").textContent = "Das stimmt nicht, der Angriff kommt durch. Versuch eine andere Antwort.";
      if (tower) tower.strike(current);
      return;
    }
    if (!isDone(current)) done.push(l.id);
    save();
    if (tower) { tower.setSafe(current, true); tower.strike(current); }
    showSolved();
    render();
  }

  function showSolved() {
    const l = LAYERS[current], next = nextOpen(current);
    [...$("p-answers").children].forEach((b, n) => { b.disabled = true; b.className = `answer ${n === l.right ? "right" : "off"}`; });
    $("p-feedback").textContent = `Richtig. ${l.why}`;
    $("p-next").hidden = $("p-case").hidden = $("p-topic").hidden = false;
    $("p-next").textContent = next < 0 ? "Turm ansehen" : `Weiter: ${LAYERS[next].name}`;
  }

  function save() { try { localStorage.setItem(KEY, JSON.stringify(done)); } catch { /* läuft auch ohne Speicher */ } }
  function clearAll() {
    done = [];
    save();
    if (tower) LAYERS.forEach((_, i) => tower.setSafe(i, false));
    if (current >= 0) close(false);
    render();
  }

  $("start-btn").addEventListener("click", () => (done.length === LAYERS.length ? clearAll() : open(nextOpen(-1))));
  $("p-back").addEventListener("click", () => close());
  $("p-next").addEventListener("click", () => {
    const next = nextOpen(current);
    if (next >= 0) return open(next);
    close(false);
    $("title").focus({ preventScroll: true });
    if (tower) setTimeout(() => tower.celebrate(), 350);
  });
  addEventListener("keydown", (e) => { if (e.key === "Escape" && current >= 0) close(); });
  document.querySelectorAll('a[href="#start"]').forEach((a) => a.addEventListener("click", () => { if (current >= 0) close(false); }));

  const pause = $("pause");
  const showPause = () => { pause.textContent = tower && tower.paused ? "Angriffe starten" : "Angriffe pausieren"; };
  pause.addEventListener("click", () => { tower.pause(!tower.paused); showPause(); });
  showPause();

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
    clearAll();
    dispatchEvent(new Event("bollwerk:reset"));
  });

  render();
})();
