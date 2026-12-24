/* Aufgabenseite: 30 Aufgaben in acht Spielarten. Neue Aufgaben einfach in TASKS ergänzen. */
(() => {
  "use strict";
  const $ = (id) => document.getElementById(id);

  const AREAS = { mensch: "Mensch", web: "Web und Apps", konten: "Konten und Passwörter", netzwerk: "Netzwerk", system: "Betriebssystem", hardware: "Hardware" };
  const KINDS = {
    choice: ["Quiz", '<path d="M4 8h32M4 20h32M4 32h32" stroke-width="7" opacity=".3"/><path d="M4 20h32" stroke-width="7"/>'],
    sort: ["Entscheiden", '<path d="M17 8L6 20l11 12M23 8l11 12-11 12" stroke-width="5"/>'],
    order: ["Reihenfolge", '<path d="M5 33h30M5 21h20M5 9h10" stroke-width="7"/>'],
    match: ["Zuordnen", '<path d="M8 9l24 22M8 31L32 9" stroke-width="4"/><path d="M8 9h.01M32 31h.01M8 31h.01M32 9h.01" stroke-width="11"/>'],
    pick: ["Finden", '<circle cx="17" cy="17" r="11" stroke-width="5"/><path d="M26 26l9 9" stroke-width="7"/>'],
    bits: ["Bits schalten", '<rect x="5" y="6" width="12" height="28" rx="6" stroke-width="4"/><path d="M11 13h.01" stroke-width="8"/><rect x="23" y="6" width="12" height="28" rx="6" stroke-width="4"/><path d="M29 27h.01" stroke-width="8"/>'],
    caesar: ["Code knacken", '<rect x="7" y="18" width="26" height="17" rx="3" stroke-width="5"/><path d="M13 18v-5a7 7 0 0 1 14 0" stroke-width="5"/>'],
    password: ["Bauen", '<path d="M5 20h.01M15 20h.01M25 20h.01M35 20h.01" stroke-width="8"/>'],
  };

  /* ---------- Aufgaben ----------
     choice:   a (Antworten), right (Index)
     sort:     labels [links, rechts], items [Text, 0|1, Begründung]
     order:    items in richtiger Reihenfolge
     match:    pairs [Begriff, Bedeutung]
     pick:     items [Text, gesucht?], look: "log" | "url"
     bits:     target 0–255
     caesar:   plain, shift                                            */

  const TASKS = [
    { area: "mensch", kind: "sort", title: "Betrug oder nicht?", q: "Diese Nachrichten landen auf deinem Handy. Was ist Betrug?", labels: ["Unverdächtig", "Betrug"], items: [
      ["Ihr Konto wird in 24 Stunden gesperrt. Jetzt bestätigen: konto-pruefung.example", 1, "Drohung, Zeitdruck und ein fremder Link. Banken fragen so nicht nach deinen Daten."],
      ["Erinnerung: Ihr Zahnarzttermin ist morgen um 10 Uhr. Absagen bitte telefonisch.", 0, "Kein Link, keine Datenabfrage, kein Druck."],
      ["Hallo Mama, mein Handy ist kaputt. Das ist meine neue Nummer, schreib mir da.", 1, "Ein bekannter Trick. Ruf die alte Nummer an, bevor du irgendetwas tust."],
      ["Du meldest dich gerade selbst an und bekommst: Dein Code ist 482 913. Gib ihn nicht weiter.", 0, "Du hast den Code selbst angefordert. Kommt so ein Code ohne dein Zutun, versucht jemand, in dein Konto zu kommen."],
      ["Glückwunsch, du hast ein neues Handy gewonnen! Zahle nur 2 € Versand.", 1, "Es geht um deine Kartendaten, nicht um die 2 €."]],
      why: "Druck, Drohungen, Gewinne und fremde Links sind die häufigsten Warnzeichen." },
    { area: "mensch", kind: "pick", title: "Drei Fehler in der Mail", q: "Drei Stellen in dieser Mail sind verdächtig. Markiere sie.", items: [
      ["Von: IT-Support <hilfe@it-support-team.example>, obwohl eure Firma eine andere Adresse nutzt", 1], ["Datum: Dienstag, 10:24 Uhr", 0], ["Betreff: Wartung am Wochenende", 0],
      ["Bitte antworte mit deinem Passwort, damit wir dein Konto umziehen können.", 1], ["Die Wartung dauert etwa zwei Stunden.", 0], ["Ohne Antwort bis 12 Uhr wird dein Konto gelöscht.", 1]],
      why: "Fremde Absenderadresse, Frage nach dem Passwort und Zeitdruck. Eine echte IT-Abteilung braucht dein Passwort nie." },
    { area: "mensch", kind: "order", title: "Verdächtige Mail melden", q: "Du bekommst im Betrieb eine verdächtige Mail. Was machst du der Reihe nach?", items: ["Nichts anklicken und nicht antworten", "Absender und Linkziel genau ansehen", "Der IT melden", "Mail löschen, wenn die IT sie nicht mehr braucht"],
      why: "Gelöscht wird erst am Schluss. Die IT kann mit der Mail andere warnen und den Absender sperren." },
    { area: "mensch", kind: "match", title: "Phishing hat Geschwister", q: "Welcher Betrug läuft über welchen Weg?", pairs: [["Phishing", "Gefälschte E-Mail"], ["Smishing", "Gefälschte SMS"], ["Vishing", "Betrug am Telefon"], ["Quishing", "Manipulierter QR-Code"]],
      why: "Der Trick ist immer derselbe: Jemand gibt sich als vertrauenswürdig aus, damit du Daten verrätst." },
    { area: "mensch", kind: "choice", title: "Die Tür aufhalten", q: "Jemand mit vollen Händen bittet dich, die Firmentür aufzuhalten. Du kennst die Person nicht. Wie heißt dieser Trick?", a: ["Spoofing", "Tailgating", "Shoulder Surfing"], right: 1,
      why: "Beim Tailgating schlüpft jemand hinter Berechtigten durch die Tür. Freundlich zum Empfang begleiten ist besser als aufhalten." },

    { area: "web", kind: "pick", look: "url", title: "Wem gehört die Seite?", q: "Welcher Teil dieser Adresse verrät, wem die Seite wirklich gehört?", items: [["https://", 0], ["meinebank.", 0], ["sicher-login.example", 1], ["/meinebank/anmelden", 0]],
      why: "Entscheidend ist der Teil direkt vor dem ersten einzelnen Schrägstrich. Alles davor und dahinter kann der Betreiber frei wählen." },
    { area: "web", kind: "sort", title: "Echter Link oder Kopie?", q: "Du kaufst bei shop.example ein. Welche Links gehören wirklich dazu?", labels: ["Gehört dazu", "Fälschung"], items: [
      ["https://shop.example/angebote", 0, "Genau die richtige Domain."],
      ["https://shop.example.gewinn.example/", 1, "Die Seite gehört gewinn.example. Der vordere Teil ist nur Tarnung."],
      ["https://hilfe.shop.example/kontakt", 0, "hilfe ist eine Unterseite, die nur shop.example anlegen kann."],
      ["https://sh0p.example/login", 1, "Hier steht eine Null statt des Buchstabens o."],
      ["https://shop-kundenservice.example/", 1, "Der Bindestrich macht daraus eine ganz andere Domain."]],
      why: "Lies die Domain von rechts nach links. Dort steht, wem die Seite gehört." },
    { area: "web", kind: "match", title: "Was sagt der Server?", q: "Ordne die Antworten eines Webservers zu.", pairs: [["200", "Alles in Ordnung"], ["403", "Zugriff verboten"], ["404", "Seite nicht gefunden"], ["500", "Fehler im Server"]],
      why: "Codes mit 2 bedeuten Erfolg, mit 4 liegt der Fehler bei der Anfrage, mit 5 beim Server." },
    { area: "web", kind: "order", title: "Eine Seite wird geladen", q: "Du tippst eine Adresse ein. Was passiert der Reihe nach?", items: ["DNS findet die IP-Adresse", "Der Browser baut eine verschlüsselte Verbindung auf", "Der Browser fordert die Seite an", "Der Server schickt die Seite", "Der Browser zeigt sie an"],
      why: "Das alles dauert meist weniger als eine Sekunde." },
    { area: "web", kind: "choice", title: "SQL-Injection stoppen", q: "Ein Angreifer tippt Datenbankbefehle in ein Suchfeld. Was schützt am besten?", a: ["Das Eingabefeld kürzer machen", "HTTPS einschalten", "Prepared Statements verwenden"], right: 2,
      why: "Prepared Statements trennen Befehl und Eingabe. So bleibt Text immer nur Text und wird nie ausgeführt." },

    { area: "konten", kind: "password", title: "Bau ein starkes Passwort", q: "Denk dir ein Passwort aus, das alle drei Regeln erfüllt.",
      why: "Lange Passwörter aus zufälligen Wörtern sind stark und gut zu merken. Noch besser: Ein Passwort-Manager denkt sie sich für dich aus." },
    { area: "konten", kind: "match", title: "Drei Arten von Beweisen", q: "Womit beweist du beim Anmelden, dass du es bist?", pairs: [["Etwas, das du weißt", "PIN"], ["Etwas, das du hast", "Sicherheitsschlüssel"], ["Etwas, das du bist", "Fingerabdruck"]],
      why: "Zwei-Faktor-Anmeldung kombiniert zwei verschiedene Arten. Zwei Passwörter sind also kein zweiter Faktor." },
    { area: "konten", kind: "order", title: "Konto gekapert", q: "Jemand ist in deinem Konto. Was machst du der Reihe nach?", items: ["Passwort über die echte Website ändern", "Alle anderen Geräte abmelden", "Zweiten Faktor einschalten", "Deine Kontakte warnen"],
      why: "Erst sperrst du den Angreifer aus, dann sicherst du das Konto ab, dann hilfst du den anderen." },
    { area: "konten", kind: "choice", title: "Wozu Salz im Hash?", q: "Websites mischen vor dem Hashen einen Zufallswert ins Passwort, das „Salt“. Wozu?", a: ["Damit gleiche Passwörter verschiedene Hashes ergeben", "Damit man das Passwort später wieder auslesen kann", "Damit das Anmelden schneller geht"], right: 0,
      why: "Ohne Salt erkennt man gleiche Passwörter sofort am gleichen Hash und kann fertige Tabellen zum Knacken nutzen." },
    { area: "konten", kind: "caesar", title: "Knack den Geheimtext", q: "Caesar hat jeden Buchstaben gleich weit im Alphabet verschoben. Schieb zurück, bis du den Satz lesen kannst.", plain: "EIN PASSWORT PRO KONTO", shift: 7,
      why: "Es gibt nur 25 Möglichkeiten, deshalb ist diese Verschlüsselung in Sekunden geknackt. Moderne Verfahren haben unvorstellbar viele." },

    { area: "netzwerk", kind: "sort", title: "Du bist die Firewall", q: "Du schützt einen Webserver. Was darf durch?", labels: ["Durchlassen", "Blockieren"], items: [
      ["Aus dem Internet an Port 443 (HTTPS)", 0, "Darüber werden Websites aufgerufen. Das muss offen sein."],
      ["Aus dem Internet an Port 3306 (Datenbank)", 1, "Eine Datenbank gehört nie direkt ins Internet."],
      ["Aus dem Internet an Port 22 (SSH, Fernwartung)", 1, "Hier probieren Bots rund um die Uhr Passwörter durch."],
      ["Aus dem Netz der Admins an Port 22 (SSH)", 0, "Die Admins müssen den Server warten können."],
      ["Aus dem Internet an Port 23 (Telnet)", 1, "Telnet überträgt alles unverschlüsselt und ist veraltet."]],
      why: "Gute Regel: Alles ist verboten, was nicht ausdrücklich gebraucht wird." },
    { area: "netzwerk", kind: "bits", title: "Bau eine IP-Zahl", q: "Jede Zahl einer IP-Adresse besteht aus 8 Bits. Schalte sie so, dass 168 herauskommt.", target: 168,
      why: "128 + 32 + 8 = 168. Deshalb geht jede Zahl in einer IPv4-Adresse nur von 0 bis 255." },
    { area: "netzwerk", kind: "match", title: "Wer macht was im Netz?", q: "Ordne jedem Baustein seine Aufgabe zu.", pairs: [["Router", "Verbindet verschiedene Netze"], ["Switch", "Verbindet Geräte in einem Netz"], ["DNS", "Übersetzt Namen in IP-Adressen"], ["DHCP", "Verteilt IP-Adressen"]],
      why: "Die Box bei dir zu Hause übernimmt meist gleich mehrere dieser Aufgaben." },
    { area: "netzwerk", kind: "pick", look: "log", title: "Angreifer im Protokoll", q: "Jemand hat Passwörter durchprobiert. In welcher Zeile kommt er rein?", items: [
      ["02:13:58  198.51.100.4  lena   Anmeldung erfolgreich", 0], ["02:14:01  203.0.113.7   admin  Passwort falsch", 0], ["02:14:02  203.0.113.7   admin  Passwort falsch", 0], ["02:14:03  203.0.113.7   admin  Passwort falsch", 0], ["02:14:04  203.0.113.7   admin  Anmeldung erfolgreich", 1], ["02:15:20  198.51.100.9  tarik  Anmeldung erfolgreich", 0]],
      why: "Viele Fehlversuche im Sekundentakt von derselben Adresse und dann ein Treffer: Das ist ein Brute-Force-Angriff. Eine Sperre nach wenigen Versuchen hätte ihn gestoppt." },
    { area: "netzwerk", kind: "choice", title: "Zwei WLANs im Café", q: "Du siehst „Cafe-Gast“ und „Cafe-Gast-Free“. Welches nimmst du?", a: ["Das mit dem stärksten Signal", "Ich frage das Personal, welches echt ist", "Das ohne Passwort, das geht schneller"], right: 1,
      why: "Jeder kann ein WLAN mit beliebigem Namen aufmachen und mitlesen. So eine Falle heißt „Evil Twin“, böser Zwilling." },

    { area: "system", kind: "order", title: "Ransomware schlägt zu", q: "Auf einem Firmenrechner erscheint eine Lösegeldforderung. Was passiert der Reihe nach?", items: ["Rechner vom Netzwerk trennen", "IT informieren", "System neu aufsetzen", "Daten aus dem Backup zurückholen"],
      why: "Trennen verhindert, dass sich die Schadsoftware ausbreitet. Das Backup kommt erst auf ein sauberes System." },
    { area: "system", kind: "pick", look: "log", title: "Der falsche Prozess", q: "Ein Programm tarnt sich als Teil von Windows. Welches?", items: [
      ["explorer.exe   C:\\Windows\\", 0], ["svchost.exe    C:\\Windows\\System32\\", 0], ["svch0st.exe    C:\\Users\\Max\\AppData\\Local\\Temp\\", 1], ["lsass.exe      C:\\Windows\\System32\\", 0], ["winlogon.exe   C:\\Windows\\System32\\", 0]],
      why: "Der Name enthält eine Null statt o, und das Programm liegt im Ordner für temporäre Dateien statt bei Windows." },
    { area: "system", kind: "match", title: "Welcher Schädling ist das?", q: "Ordne jeder Schadsoftware ihr Verhalten zu.", pairs: [["Virus", "Hängt sich an andere Dateien"], ["Wurm", "Verbreitet sich selbst übers Netz"], ["Trojaner", "Tarnt sich als nützliches Programm"], ["Ransomware", "Verschlüsselt Daten für Lösegeld"]],
      why: "In echten Angriffen kommen oft mehrere zusammen, zum Beispiel ein Trojaner, der Ransomware nachlädt." },
    { area: "system", kind: "pick", title: "Neugierige Taschenlampe", q: "Eine Taschenlampen-App will vier Berechtigungen. Welche drei lehnst du ab?", items: [["Kamera, um das Blitzlicht einzuschalten", 0], ["Kontakte lesen", 1], ["Standort abfragen", 1], ["Mikrofon benutzen", 1]],
      why: "Gib einer App nur, was sie für ihre Aufgabe braucht. Das Prinzip heißt „minimale Rechte“." },
    { area: "system", kind: "choice", title: "Die 3-2-1-Regel", q: "Was bedeutet die 3-2-1-Regel für Backups?", a: ["3 Kopien, 2 verschiedene Speicherarten, 1 davon außer Haus", "3 Passwörter, 2 Geräte, 1 Cloud", "Alle 3 Wochen 2 Backups auf 1 Festplatte"], right: 0,
      why: "So überleben deine Daten auch einen Defekt, einen Brand oder Ransomware." },

    { area: "hardware", kind: "match", title: "Teile und ihre Aufgaben", q: "Wer macht was im Computer?", pairs: [["CPU", "Führt Befehle aus"], ["RAM", "Merkt sich, was gerade läuft"], ["SSD", "Speichert dauerhaft"], ["Grafikkarte", "Berechnet das Bild"]],
      why: "Wie in einer Küche: Die CPU kocht, der RAM ist die Arbeitsfläche, die SSD der Vorratsschrank." },
    { area: "hardware", kind: "order", title: "Der Computer startet", q: "Du drückst den Einschaltknopf. Was passiert der Reihe nach?", items: ["Die Firmware (UEFI) prüft die Hardware", "Der Bootloader wird geladen", "Das Betriebssystem startet", "Der Anmeldebildschirm erscheint"],
      why: "Secure Boot prüft dabei, ob der Bootloader unverändert ist. So kann sich Schadsoftware nicht vor das System schieben." },
    { area: "hardware", kind: "bits", title: "Schalte die 75", q: "Computer kennen nur an und aus. Schalte die Bits so, dass 75 herauskommt.", target: 75,
      why: "64 + 8 + 2 + 1 = 75. In der ASCII-Tabelle steht diese Zahl für den Buchstaben K." },
    { area: "hardware", kind: "sort", title: "Strom weg, Daten weg?", q: "Der Strom fällt aus. Bleiben die Daten erhalten?", labels: ["Bleiben", "Sind weg"], items: [
      ["Arbeitsspeicher (RAM)", 1, "RAM braucht ständig Strom. Deshalb: regelmäßig speichern."],
      ["SSD", 0, "Flash-Speicher hält die Daten auch ohne Strom."],
      ["Cache im Prozessor", 1, "Er ist extrem schnell, aber genauso flüchtig wie RAM."],
      ["USB-Stick", 0, "Auch er nutzt Flash-Speicher."],
      ["Festplatte (HDD)", 0, "Sie speichert magnetisch und braucht dafür keinen Dauerstrom."]],
      why: "Flüchtiger Speicher ist schnell, dauerhafter Speicher merkt sich alles auch ohne Strom." },
    { area: "hardware", kind: "choice", title: "Laptop verkaufen", q: "Du verkaufst deinen alten Laptop. Wie schützt du deine Daten?", a: ["Alle Dateien in den Papierkorb und leeren", "Alle Programme deinstallieren", "Laufwerk verschlüsseln und das Gerät sicher zurücksetzen"], right: 2,
      why: "Gelöschte Dateien lassen sich oft wiederherstellen. Auf einem verschlüsselten Laufwerk ohne Schlüssel bleibt nur Datensalat." },
  ];
  const counter = {};
  TASKS.forEach((t) => { counter[t.area] = (counter[t.area] || 0) + 1; t.id = `${t.area}-${counter[t.area]}`; });

  /* ---------- Fortschritt ---------- */

  const KEY = "bollwerk-aufgaben-v1";
  let solved = [];
  try { const s = JSON.parse(localStorage.getItem(KEY)) || []; solved = TASKS.map((t) => t.id).filter((id) => s.includes(id)); } catch { /* ohne Fortschritt starten */ }
  const save = () => { try { localStorage.setItem(KEY, JSON.stringify(solved)); } catch { /* läuft auch ohne Speicher */ } };
  const nextTask = (from) => { for (let k = 1; k <= TASKS.length; k++) { const t = TASKS[(from + k) % TASKS.length]; if (!solved.includes(t.id)) return t; } return null; };

  /* ---------- Übersicht ---------- */

  let filter = "alle";
  $("t-filter").innerHTML = [["alle", "Alle"], ...Object.entries(AREAS)].map(([id, name]) => `<button type="button" data-f="${id}">${name}</button>`).join("");
  $("t-filter").addEventListener("click", (e) => { const b = e.target.closest("button"); if (b) { filter = b.dataset.f; renderList(); } });

  const icon = (kind) => `<svg viewBox="0 0 40 40" aria-hidden="true">${KINDS[kind][1]}</svg>`;
  function renderList() {
    const n = solved.length, all = TASKS.length;
    $("t-progress").textContent = `${n} von ${all} gelöst`;
    $("t-lead").textContent = n === all ? "Stark, du hast alle gelöst. Du kannst jede Aufgabe noch einmal machen." : "Such dir aus, was dich interessiert. Gelöste Aufgaben werden blau.";
    $("t-go").textContent = n === all ? "Noch mal von vorn üben" : n ? "Nächste offene Aufgabe" : "Mit der ersten anfangen";
    $("t-go").href = `#aufgabe-${(nextTask(-1) || TASKS[0]).id}`;
    $("t-filter").querySelectorAll("button").forEach((b) => b.setAttribute("aria-pressed", b.dataset.f === filter));
    $("t-groups").innerHTML = Object.entries(AREAS).filter(([id]) => filter === "alle" || filter === id).map(([id, name]) => {
      const list = TASKS.filter((t) => t.area === id), done = list.filter((t) => solved.includes(t.id)).length;
      return `<section class="t-group"><h2>${name}</h2><p>${done} von ${list.length} gelöst</p><ul>${list.map((t) => {
        const ok = solved.includes(t.id);
        return `<li><a class="tile${ok ? " done" : ""}" href="#aufgabe-${t.id}"><span>${icon(t.kind)}<b>${t.title}</b><small>${KINDS[t.kind][0]}${ok ? ", gelöst" : ""}</small></span></a></li>`;
      }).join("")}</ul></section>`;
    }).join("");
  }

  /* ---------- Aufgabe spielen ---------- */

  const area = $("t-area"), note = $("t-note"), next = $("t-next");
  const el = (tag, cls, text) => { const e = document.createElement(tag); if (cls) e.className = cls; if (text !== undefined) e.textContent = text; if (tag === "button") e.type = "button"; return e; };
  const shuffle = (a) => { const r = [...a]; for (let i = r.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [r[i], r[j]] = [r[j], r[i]]; } return r; };
  const say = (text, cls = "") => { note.textContent = text; note.className = `t-note ${cls}`; };
  const shake = (e) => { e.classList.remove("shake"); void e.offsetWidth; e.classList.add("shake"); };
  let current = null;

  function confetti() {
    if (matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const box = el("div", "confetti");
    document.body.append(box);
    for (let i = 0; i < 46; i++) {
      const c = el("i"), a = Math.random() * Math.PI * 2, d = 120 + Math.random() * 380, s = 8 + Math.random() * 16;
      c.style.cssText = `width:${s}px;height:${s}px;background:${["#1238ff", "#ffffff", "#17140c", "#d00d29"][i % 4]}`;
      box.append(c);
      c.animate([{ transform: "translate(0,0) rotate(0)" }, { transform: `translate(${Math.cos(a) * d}px,${Math.sin(a) * d - 160}px) rotate(${a * 200}deg)`, offset: 0.45 }, { transform: `translate(${Math.cos(a) * d * 1.2}px,${innerHeight * 0.8}px) rotate(${a * 400}deg)` }], { duration: 1300 + Math.random() * 700, easing: "cubic-bezier(.15,.7,.5,1)", fill: "forwards" });
    }
    setTimeout(() => box.remove(), 2100);
  }

  function win() {
    const t = current;
    if (!solved.includes(t.id)) { solved.push(t.id); save(); }
    $("t-progress").textContent = `${solved.length} von ${TASKS.length} gelöst`;
    say(`Richtig. ${t.why}`, "good");
    const n = nextTask(TASKS.indexOf(t));
    next.textContent = n ? `Weiter: ${n.title}` : "Alle Aufgaben ansehen";
    next.href = n ? `#aufgabe-${n.id}` : "#aufgaben";
    next.hidden = false;
    confetti();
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
  };

  function start(t) {
    current = t;
    area.replaceChildren();
    area.className = `kind-${t.kind}`;
    next.hidden = true;
    say("");
    const list = TASKS.filter((x) => x.area === t.area);
    $("t-where").textContent = `${AREAS[t.area]}, Aufgabe ${list.indexOf(t) + 1} von ${list.length}`;
    $("t-name").textContent = t.title;
    $("t-q").textContent = t.q;
    PLAY[t.kind](t);
  }

  /* ---------- Wechsel zwischen Startseite, Übersicht und Aufgabe ---------- */

  let view = "home", listScroll = 0;
  function route() {
    const hash = location.hash.slice(1), t = TASKS.find((x) => `aufgabe-${x.id}` === hash);
    const to = t ? "task" : hash === "aufgaben" ? "list" : "home", from = view;
    if (from === "list" && to !== "list") listScroll = lastY;
    view = to;
    document.body.classList.toggle("in-tasks", to !== "home");
    $("home").hidden = to !== "home";
    $("tasks").hidden = to !== "list";
    $("task").hidden = to !== "task";
    if (to === "home") {
      current = null;
      if (from !== "home") { const s = $(hash || "start"); if (s) s.scrollIntoView({ behavior: "instant" }); }
      return;
    }
    if (to === "list") {
      renderList();
      scrollTo({ top: from === "task" ? listScroll : 0, behavior: "instant" });
      $("t-title").focus({ preventScroll: true });
    } else {
      start(t);
      scrollTo({ top: 0, behavior: "instant" });
      $("t-name").focus({ preventScroll: true });
    }
  }
  let lastY = 0;
  addEventListener("scroll", () => { if (view === "list" && !$("tasks").hidden && location.hash === "#aufgaben") lastY = scrollY; }, { passive: true });
  addEventListener("hashchange", route);
  addEventListener("bollwerk:reset", () => { solved = []; save(); renderList(); if (current) start(current); });
  renderList();
  route();
})();
