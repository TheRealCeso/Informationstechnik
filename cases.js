/* Zwölf echte Fälle für den Weg vom Laien zum Boss, dazu die Runden des Endgegners.
   Neuer Fall: hier ergänzen, Bild in path.js unter ART, Reihenfolge = Reihenfolge auf der Seite.
   Zahlen und Abläufe stammen aus den unter src genannten Quellen (Stand: Dezember 2026). */
window.CASES = [
  /* ---------- Stufe 1: Einsteiger ---------- */
  {
    id: "liebesbrief", stage: 0, title: "Der Liebesbrief mit Virus", when: "Mai 2000, weltweit",
    story: [
      "Im Mai 2000 bekommen Menschen auf der ganzen Welt eine Mail mit dem Betreff „ILOVEYOU“. Im Anhang liegt scheinbar ein Liebesbrief: LOVE-LETTER-FOR-YOU.TXT.vbs.",
      "Die Mail kommt nicht von Fremden. Sie kommt von Kollegen und Freunden, denn deren Computer sind schon befallen.",
    ],
    q: "Die Mail kommt von einer Kollegin, die du gut kennst. Was tust du?",
    a: [
      { t: "Anhang öffnen, ich kenne sie ja", r: "Genau so hat er sich verbreitet. Der Absender war echt, die Kollegin wusste aber nichts davon." },
      { t: "Kurz anrufen und fragen, ob die Mail von ihr ist", ok: 1, r: "Richtig. Ein Anruf dauert eine Minute und hätte den Liebesbrief gestoppt." },
      { t: "Weiterleiten und andere fragen, was sie davon halten", r: "Damit schickst du den Virus selbst weiter." },
    ],
    after: "Wer den Anhang öffnete, startete ein kleines Programm. Es überschrieb Dateien wie Fotos und schickte sich selbst an alle Kontakte im Adressbuch. Millionen Computer waren betroffen. Pentagon, CIA und das britische Parlament schalteten ihre Mail zeitweise ab.",
    like: "Vor deiner Tür liegt ein Paket, Absender: deine beste Freundin. Drin steckt aber eine Maschine, die sofort hundert gleiche Pakete an alle deine Bekannten schickt, mit deinem Namen drauf.",
    word: ["Wurm", "Ein Schadprogramm, das sich von allein weiterverbreitet."],
    check: { q: "Eine Datei heißt Rechnung.pdf.exe. Was ist das?", a: [
      { t: "Ein PDF-Dokument", r: "Das soll man glauben. Entscheidend ist nur das letzte Stück." },
      { t: "Ein Programm", ok: 1, r: "Richtig. Das letzte Stück zählt, und .exe heißt Programm. Beim Liebesbrief stand am Ende .vbs, das war auch eins." },
      { t: "Eine gesicherte Rechnung", r: "Nein. Dateinamen sagen nichts über Sicherheit." }] },
    tips: ["Unerwarteter Anhang? Auf einem anderen Weg kurz nachfragen.", "Lass dir in Windows die Dateiendungen anzeigen, dann siehst du solche Tricks sofort."],
    src: [["History: ILOVEYOU", "https://www.history.com/articles/i-love-you-computer-worm"], ["TechTarget: ILOVEYOU virus", "https://www.techtarget.com/searchsecurity/definition/ILOVEYOU-virus"]],
  },
  {
    id: "rockyou", stage: 0, title: "32 Millionen Passwörter liegen offen", when: "Dezember 2009, USA",
    story: [
      "RockYou macht kleine Spiele und Programme für soziale Netzwerke. Angreifer brechen in die Datenbank ein und finden rund 32 Millionen Passwörter.",
      "Das Schlimmste daran: Die Firma hat sie im Klartext gespeichert. Also genau so, wie die Leute sie eingetippt haben. Fachleute schauen danach nach, welches am häufigsten vorkommt.",
    ],
    q: "Was glaubst du: Welches Passwort stand auf Platz 1?",
    a: [
      { t: "iloveyou", r: "Gar nicht schlecht, das war auch in den Top 10. Aber nicht auf Platz 1." },
      { t: "123456", ok: 1, r: "Leider ja. Auf Platz 2 stand 12345." },
      { t: "rockyou", r: "Auch das war in den Top 10. Viele nehmen einfach den Namen der Website." },
    ],
    after: "Fast jedes dritte Passwort hatte höchstens sechs Zeichen. Etwa die Hälfte bestand aus Namen, normalen Wörtern oder einfachen Reihen. Angreifer probieren genau solche Listen automatisch durch, in Sekunden.",
    like: "Ein einfaches Passwort ist der Schlüssel unter der Fußmatte: Jeder Einbrecher schaut dort zuerst nach. Und wer überall dasselbe Passwort nimmt, hat einen einzigen Schlüssel für Haus, Auto, Büro und Tresor.",
    word: ["Klartext", "Lesbar gespeichert, ohne jeden Schutz."],
    check: { q: "Du nutzt überall dasselbe starke Passwort. Dann wird eine Seite gehackt. Was passiert?", a: [
      { t: "Nichts, es ist ja stark", r: "Wenn die Seite es im Klartext gespeichert hat, hilft Stärke nicht mehr." },
      { t: "Nur diese eine Seite ist betroffen", r: "Leider nein. Angreifer probieren es auch woanders." },
      { t: "Angreifer probieren es bei meinen anderen Konten aus", ok: 1, r: "Richtig. Das läuft automatisch. Deshalb: für jedes Konto ein eigenes Passwort." }] },
    tips: ["Ein eigenes Passwort pro Konto. Ein Passwort-Manager merkt sie sich für dich.", "Fang mit dem Mail-Konto an. Damit lassen sich alle anderen Passwörter zurücksetzen."],
    src: [["The Register: Lame passwords exposed", "https://www.theregister.com/2010/01/21/lame_passwords_exposed_by_rockyou_hack/"], ["SC Media: RockYou hack", "https://www.scworld.com/news/rockyou-hack-reveals-most-common-password-123456"]],
  },
  {
    id: "twitter", stage: 0, title: "Ein Anruf, und die Promi-Konten sind weg", when: "Juli 2020, Twitter",
    story: [
      "Es ist Corona-Zeit, bei Twitter arbeiten viele von zu Hause. Der Zugang zum Firmennetz macht oft Ärger.",
      "Da ruft jemand Mitarbeiter an: „Hallo, hier ist die IT. Ihr Zugang spinnt, oder? Ich helfe Ihnen.“ Dann nennt er eine Anmeldeseite, die genauso aussieht wie die echte.",
    ],
    q: "Die Stimme ist freundlich und kennt dein Problem. Was tust du?",
    a: [
      { t: "Schnell anmelden, damit es wieder läuft", r: "Die Seite war gefälscht. Wer sich dort anmeldete, gab den Angreifern sein Passwort." },
      { t: "Fragen, ob er wirklich von der IT ist", r: "Ein Betrüger sagt natürlich Ja." },
      { t: "Auflegen und die IT über die bekannte Nummer zurückrufen", ok: 1, r: "Richtig. Dieser eine Rückruf hätte den ganzen Angriff beendet." },
    ],
    after: "Mit den Zugängen übernahmen die Täter Dutzende bekannte Konten, darunter die von Barack Obama, Bill Gates und Elon Musk. Darüber lockten sie Leute dazu, ihnen Bitcoin zu schicken. Beute: über 118.000 Dollar. Ganz ohne Virus, nur mit Telefonaten.",
    like: "Jemand klingelt in Arbeitskleidung: „Ich komme wegen der Heizung.“ Deine Heizung ist wirklich kaputt, also lässt du ihn rein. Sicher bist du aber erst, wenn du selbst bei der Hausverwaltung anrufst.",
    word: ["Social Engineering", "Menschen austricksen, statt Technik zu knacken."],
    check: { q: "Woran erkennst du am Telefon sicher die echte IT?", a: [
      { t: "Er kennt meinen Namen und meine Abteilung", r: "Das steht oft im Internet." },
      { t: "Die angezeigte Nummer stimmt", r: "Angezeigte Nummern lassen sich fälschen." },
      { t: "Gar nicht. Ich lege auf und rufe selbst an", ok: 1, r: "Richtig. Nur der Rückruf über eine Nummer, die du schon kennst, ist sicher." }] },
    tips: ["Passwörter und Codes gibst du niemandem am Telefon, auch nicht der IT.", "Macht jemand Druck? Dann erst recht langsam: auflegen, zurückrufen."],
    src: [["Finanzaufsicht New York: Twitter-Bericht", "https://www.dfs.ny.gov/Twitter_Report"]],
  },

  /* ---------- Stufe 2: Kenner ---------- */
  {
    id: "wannacry", stage: 1, title: "WannaCry: Lösegeld auf der Anzeigetafel", when: "Mai 2017, rund 150 Länder",
    story: [
      "Freitag, 12. Mai 2017. Auf Anzeigetafeln der Deutschen Bahn erscheint eine Lösegeldforderung. In England müssen fünf Krankenhäuser Rettungswagen umleiten.",
      "Die Software WannaCry verschlüsselt Daten und springt von allein von Computer zu Computer. Niemand muss etwas anklicken. Das Loch, durch das sie schlüpft, hat Microsoft schon zwei Monate vorher mit einem Update geschlossen.",
    ],
    q: "Zwei Monate vorher auf deinem Rechner: „Update verfügbar“. Du hast gerade viel zu tun. Was tust du?",
    a: [
      { t: "Immer wieder auf „Später erinnern“ klicken", r: "So ging es vielen. Zwei Monate später war es zu spät." },
      { t: "Spätestens heute Abend installieren", ok: 1, r: "Richtig. Wer das Update hatte, war vor WannaCry geschützt." },
      { t: "Updates abschalten, die nerven nur", r: "Dann bleiben alle bekannten Löcher offen." },
    ],
    after: "Rund 200.000 Computer in etwa 150 Ländern wurden befallen. In England fielen nach Schätzung über 19.000 Arzttermine aus. Ein Sicherheitsforscher fand noch am selben Tag einen eingebauten Notausschalter und bremste die Welle.",
    like: "Der Hersteller deiner Haustür schreibt: „Das Schloss hat einen Fehler, hier ist kostenlos ein neues.“ Ab diesem Moment wissen das auch die Einbrecher. Wer das neue Schloss im Karton liegen lässt, wohnt hinter einer offenen Tür.",
    word: ["Ransomware", "Software, die deine Daten verschlüsselt und Lösegeld verlangt."],
    check: { q: "Warum wird es gerade nach einem Update gefährlich für alle, die es nicht installieren?", a: [
      { t: "Updates machen alte Versionen kaputt", r: "Nein, die alte Version läuft weiter. Genau das ist das Problem." },
      { t: "Jetzt wissen auch Angreifer, wo das Loch ist", ok: 1, r: "Richtig. Das Update verrät, was vorher kaputt war." },
      { t: "Der Computer wird sonst langsam", r: "Mit Geschwindigkeit hat es nichts zu tun." }] },
    tips: ["Schalte automatische Updates ein: Handy, Computer, Browser, Router.", "Bekommt ein Gerät keine Updates mehr, ersetze es oder nimm es vom Internet."],
    src: [["Britischer Rechnungshof: WannaCry und das Gesundheitswesen", "https://www.nao.org.uk/reports/investigation-wannacry-cyber-attack-and-the-nhs/"], ["GameStar: WannaCry und die Deutsche Bahn", "https://www.gamestar.de/artikel/verschluesselungstrojaner-wannacry-legt-weltweit-wichtige-infrastruktur-lahm,3313988.html"], ["EU: 200.000 Computer in 150 Ländern", "https://cordis.europa.eu/article/id/122286-trending-science-cyber-attack-locks-up-more-than-200-000-computers-across-150-countries/de"]],
  },
  {
    id: "deepfake", stage: 1, title: "Alle im Videocall sind gefälscht", when: "Anfang 2024, Hongkong",
    story: [
      "Jemand im Büro der Ingenieurfirma Arup bekommt eine Mail vom Finanzchef. Es geht um eine geheime Überweisung. Das riecht nach Betrug.",
      "Dann folgt ein Videocall. Da sitzen der Finanzchef und weitere Kollegen. Gesichter und Stimmen passen. Der Verdacht ist weg.",
    ],
    q: "Der Finanzchef bittet dich im Call um die Überweisung. Was tust du?",
    a: [
      { t: "Überweisen, ich sehe ihn ja", r: "Genau das ist passiert. Das Gesicht war echt gut gemacht, aber nicht echt." },
      { t: "Ihn bitten, kurz in die Kamera zu winken", r: "Das entlarvt manche Fälschung, aber nicht jede. Darauf kannst du dich nicht verlassen." },
      { t: "Call beenden und ihn unter der bekannten Nummer anrufen", ok: 1, r: "Richtig. Ein zweiter Weg, den du selbst wählst, schlägt jede Fälschung." },
    ],
    after: "Laut Polizei war außer dem Opfer niemand im Call echt. In 15 Überweisungen gingen 200 Millionen Hongkong-Dollar weg, rund 25 Millionen US-Dollar. Aufgeflogen ist es erst, als das Opfer in der Zentrale nachfragte.",
    like: "Ein Video ist heute wie ein Nikolauskostüm: Es sieht echt aus, aber drin kann jeder stecken. Wer es wirklich ist, erfährst du nur, wenn du auf einem anderen Weg nachfragst.",
    word: ["Deepfake", "Ein mit KI gefälschtes Bild, Video oder eine gefälschte Stimme."],
    check: { q: "Welche Regel hätte der Firma am meisten geholfen?", a: [
      { t: "Hohe Beträge geben immer zwei Personen frei, nach einem Rückruf", ok: 1, r: "Richtig. Dann reicht es nicht, eine einzige Person zu täuschen." },
      { t: "Videocalls nur mit guter Kamera", r: "Bessere Bilder machen die Fälschung nicht falscher." },
      { t: "Geheime Aufträge besonders schnell erledigen", r: "Im Gegenteil. „Geheim“ und „schnell“ sind Warnzeichen." }] },
    tips: ["Macht in der Familie ein Codewort aus, das nur ihr kennt.", "Überweise nie nur wegen eines Anrufs oder Videos. Erst selbst zurückrufen."],
    src: [["Dezeen: Arup und der Deepfake-Betrug", "https://www.dezeen.com/2024/05/17/arup-victim-deepfake-video-scam/"], ["CFO Dive: 25 Millionen Dollar Schaden", "https://www.cfodive.com/news/scammers-siphon-25m-engineering-firm-arup-via-ai-deepfake-cfo/716501/"]],
  },
  {
    id: "mirai", stage: 1, title: "Überwachungs\u00adkameras legen Twitter lahm", when: "Oktober 2016, USA",
    story: [
      "Am 21. Oktober 2016 sind Twitter, Netflix, Reddit und viele andere Seiten kaum erreichbar.",
      "Schuld sind keine Supercomputer, sondern Kameras, Router und Digitalrekorder, die irgendwo bei ganz normalen Leuten stehen. Das Programm Mirai hat sie übernommen. Knacken musste es nichts: Es probierte einfach gut 60 Standard-Passwörter ab Werk aus.",
    ],
    q: "Du packst eine neue WLAN-Kamera aus. Was machst du zuerst?",
    a: [
      { t: "Aufhängen, sie läuft ja sofort", r: "So machen es die meisten. Das Standard-Passwort kennt aber das ganze Internet." },
      { t: "Das Standard-Passwort ändern", ok: 1, r: "Richtig. Mirai hätte bei dir vor verschlossener Tür gestanden." },
      { t: "Nichts, bei mir gibt es nichts zu holen", r: "Die Angreifer wollten gar nicht dein Bild. Sie wollten deine Kamera als Helfer." },
    ],
    after: "Alle gekaperten Geräte schickten gleichzeitig Anfragen an die Firma Dyn. Die übersetzt im Internet Namen in Adressen. Unter der Last brach sie ein, und mit ihr der Weg zu vielen Websites. Die drei Entwickler von Mirai bekannten sich 2017 schuldig.",
    like: "Eine Pizzeria hat ein Telefon. Plötzlich rufen hunderttausend Leute gleichzeitig an und legen wieder auf. Kein hungriger Kunde kommt mehr durch. Und die Anrufer wissen gar nicht, dass ihr Telefon das gerade tut.",
    word: ["Botnetz", "Viele gekaperte Geräte, die auf Befehl gemeinsam angreifen."],
    check: { q: "Warum merkt man oft nicht, dass die eigene Kamera mitmacht?", a: [
      { t: "Sie filmt ganz normal weiter", ok: 1, r: "Richtig. Nach außen sieht alles aus wie immer." },
      { t: "Das Bild wird schwarz", r: "Dann würde man es ja merken." },
      { t: "Kameras können gar nicht angreifen", r: "Doch. In jeder WLAN-Kamera steckt ein kleiner Computer." }] },
    tips: ["Ändere bei Router, Kamera und Smart-TV das Passwort ab Werk.", "Häng smarte Geräte ins Gäste-WLAN, getrennt von deinem Computer."],
    src: [["Krebs on Security: Hacked Cameras", "https://krebsonsecurity.com/2016/10/hacked-cameras-dvrs-powered-todays-massive-internet-outage/"], ["US-Justizministerium: Geständnisse", "https://www.justice.gov/archives/opa/pr/justice-department-announces-charges-and-guilty-pleas-three-computer-crime-cases-involving"]],
  },

  /* ---------- Stufe 3: Profi ---------- */
  {
    id: "colonial", stage: 2, title: "Ein Passwort stoppt das Benzin", when: "Mai 2021, USA",
    story: [
      "Durch die Rohre von Colonial Pipeline fließt fast die Hälfte des Kraftstoffs für die US-Ostküste. Im Mai 2021 dringen Erpresser ein, und die Firma schaltet die ganze Pipeline ab. Tausende Tankstellen haben kein Benzin mehr.",
      "Der Weg hinein: ein alter Fernzugang, der gar nicht mehr benutzt werden sollte. Er war nur mit einem Passwort gesichert.",
    ],
    q: "Du bist für alle Zugänge zuständig. Was hätte am meisten geholfen?",
    a: [
      { t: "Ein noch komplizierteres Passwort", r: "Laut Firmenchef war es sogar kompliziert. Es war trotzdem in falsche Hände geraten." },
      { t: "Alte Zugänge löschen und einen zweiten Faktor verlangen", ok: 1, r: "Richtig. Ein gelöschter Zugang ist unknackbar, und ein Passwort allein reicht dann nicht mehr." },
      { t: "Eine teurere Firewall kaufen", r: "Der Zugang war ja erlaubt. Wer den richtigen Schlüssel hat, darf an der Firewall vorbei." },
    ],
    after: "Die Firma zahlte rund 4,4 Millionen Dollar. Das FBI holte später etwa 2,3 Millionen zurück. Das Entschlüsselungsprogramm der Erpresser war so langsam, dass die Firma lieber ihre eigenen Backups nutzte.",
    like: "Dein früherer Mitbewohner hat noch einen Schlüssel und verliert ihn. Dann hilft dir das beste Schloss der Welt nichts. Ein zweiter Faktor ist wie ein zusätzlicher Türcode, der nur auf deinem Handy steht.",
    word: ["Zwei-Faktor-Anmeldung", "Passwort plus ein zweiter Beweis, zum Beispiel ein Code aus einer App."],
    check: { q: "Jemand hat dein Passwort, du hast aber einen zweiten Faktor. Was kann er tun?", a: [
      { t: "Sich ganz normal anmelden", r: "Nein, ihm fehlt der zweite Beweis." },
      { t: "Mit dem Passwort allein kommt er nicht rein", ok: 1, r: "Richtig. Ändere das Passwort trotzdem sofort. Und bestätige nie eine Anmeldung, die du nicht selbst gestartet hast." },
      { t: "Meinen zweiten Faktor einfach abschalten", r: "Dafür müsste er erst drin sein." }] },
    tips: ["Schalte den zweiten Faktor ein: Mail, Bank, soziale Netzwerke.", "Lösche Konten und Zugänge, die niemand mehr braucht."],
    src: [["Insurance Journal: Aussage des Firmenchefs", "https://www.insurancejournal.com/news/national/2021/06/09/617870.htm"], ["US-Justizministerium: Lösegeld zurückgeholt", "https://www.justice.gov/archives/opa/pr/department-justice-seizes-23-million-cryptocurrency-paid-ransomware-extortionists-darkside"]],
  },
  {
    id: "target", stage: 2, title: "Der Einbruch über die Klimaanlage", when: "Ende 2013, USA",
    story: [
      "Angreifer wollen an die Kassen der Handelskette Target. Sie gehen aber nicht direkt zu Target, sondern zu einem Handwerksbetrieb, der dort Kälte- und Klimatechnik betreut.",
      "Laut einem Bericht für den US-Senat stehlen sie mit Phishing-Mails dessen Zugangsdaten und arbeiten sich damit bis zu den Kassen vor. Das Alarmsystem von Target meldet sich mehrmals.",
    ],
    q: "Du sitzt in der Sicherheitsabteilung. Das System meldet Schadsoftware, wie so oft. Was tust du?",
    a: [
      { t: "Wegklicken, bestimmt wieder ein Fehlalarm", r: "Laut Bericht wurde auf mehrere Warnungen offenbar nicht reagiert." },
      { t: "Nachsehen und den Bereich im Zweifel abtrennen", ok: 1, r: "Richtig. Lieber einmal umsonst nachsehen als einmal zu spät." },
      { t: "Notieren und nächste Woche besprechen", r: "Bis dahin sind die Daten längst weg." },
    ],
    after: "Die Täter erbeuteten Daten von rund 40 Millionen Bankkarten und persönliche Daten von bis zu 70 Millionen Kunden.",
    like: "Du hast eine Panzertür. Aber dein Klempner hat auch einen Schlüssel, und der hängt bei ihm am Haken neben der Tür. Der Einbrecher geht also zum Klempner. Und warum passt der Klempnerschlüssel eigentlich auch in deinen Tresor?",
    word: ["Netz aufteilen", "Ein Netzwerk in Bereiche trennen, damit man von einem nicht in alle anderen kommt."],
    check: { q: "Was sollte der Zugang des Handwerkers öffnen?", a: [
      { t: "Alles, falls mal etwas ist", r: "Dann öffnet er im Ernstfall auch dem Angreifer alles." },
      { t: "Nur das, was er für seine Arbeit braucht", ok: 1, r: "Richtig. Das heißt „minimale Rechte“ und ist eine der wichtigsten Regeln überhaupt." },
      { t: "Gar nichts, Handwerker sind gefährlich", r: "Er muss ja arbeiten können. Es geht um das richtige Maß." }] },
    tips: ["Gib Apps und Dienstleistern nur die Rechte, die sie wirklich brauchen.", "Nimm eine Warnung ernst, auch wenn die letzten zehn harmlos waren."],
    src: [["CBS News: Bericht des US-Senats zu Target", "https://www.cbsnews.com/amp/news/senate-report-details-targets-missed-chances-to-stop-data-breach"], ["US-Senat: Analyse des Datendiebstahls", "https://www.commerce.senate.gov/services/files/24d3c229-4f2f-405d-b8db-a3a67f183883"]],
  },
  {
    id: "landkreis", stage: 2, title: "Ein Landkreis im Katastrophen\u00adfall", when: "Juli 2021, Sachsen-Anhalt",
    story: [
      "Am 6. Juli 2021 sind die Daten der Kreisverwaltung Anhalt-Bitterfeld verschlüsselt. Mindestens eine Woche lang kann sie keine Sozialleistungen und keinen Unterhalt auszahlen.",
      "Drei Tage später ruft der Landkreis den Katastrophenfall aus. Laut BSI ist das der erste in Deutschland wegen eines Cyberangriffs. Die Erpresser verlangen Lösegeld.",
    ],
    q: "Du leitest den Landkreis. Zahlst du?",
    a: [
      { t: "Ja, dann ist schnell alles wieder gut", r: "Dafür gibt es keine Garantie. Und das Geld bezahlt den nächsten Angriff." },
      { t: "Nein. Netz trennen, Hilfe holen, neu aufbauen", ok: 1, r: "So hat sich der Landkreis entschieden. Der richtige Weg, aber kein leichter." },
      { t: "Erst einmal abwarten", r: "Währenddessen warten Familien auf ihr Geld." },
    ],
    after: "Der Landkreis zahlte nicht. Die Täter veröffentlichten persönliche Daten von 92 Menschen. Erst im Februar 2022 endete der Katastrophenfall. Kosten: rund 2,5 Millionen Euro.",
    like: "Dein Haus brennt, und alle Fotos und Verträge waren nur darin. Ein Backup ist die zweite Kopie bei deinen Eltern. Liegt die Kopie aber im selben Haus, brennt sie einfach mit.",
    word: ["Backup", "Eine Kopie deiner Daten an einem anderen Ort."],
    check: { q: "Wann kannst du dich auf ein Backup verlassen?", a: [
      { t: "Sobald es einmal angelegt ist", r: "Ob es funktioniert, weißt du erst, wenn du es ausprobiert hast." },
      { t: "Wenn es immer am Computer hängt", r: "Dann verschlüsselt die Schadsoftware es gleich mit." },
      { t: "Wenn es getrennt liegt und du das Zurückholen geübt hast", ok: 1, r: "Richtig. Ein Backup, das du nie getestet hast, ist nur eine Hoffnung." }] },
    tips: ["Sichere Wichtiges auf eine Festplatte und zieh sie danach ab.", "Hol einmal probeweise eine Datei aus deinem Backup zurück."],
    src: [["KommunalWiki: Cyberangriff auf Anhalt-Bitterfeld", "https://kommunalwiki.boell.de/index.php/Cyberangriff_auf_Landkreis_Anhalt-Bitterfeld_2021"], ["it-daily: Kosten von 2,5 Millionen Euro", "https://www.it-daily.net/shortnews/schaden-cyberangriff-kostete-anhalt-bitterfeld-rund-25-millionen-euro"]],
  },

  /* ---------- Stufe 4: Boss ---------- */
  {
    id: "solarwinds", stage: 3, title: "Das Update mit der Hintertür", when: "2020, weltweit",
    story: [
      "Mit Software von SolarWinds überwachen Firmen und Behörden ihre Netze. Angreifer verstecken ihren Code direkt im offiziellen Update. Es trägt sogar die echte digitale Unterschrift des Herstellers. Monatelang merkt es niemand.",
      "Ende November 2020 sieht die Sicherheitsfirma FireEye eine kleine Meldung: Für ein Mitarbeiterkonto wurde ein zweites Handy für Login-Codes angemeldet.",
    ],
    q: "Die Meldung ist als unwichtig eingestuft. Was machst du?",
    a: [
      { t: "Nichts, Leute kaufen sich eben neue Handys", r: "Meistens stimmt das. Diesmal wären die Angreifer weiter unbemerkt geblieben." },
      { t: "Die Person anrufen: Ist das dein Handy?", ok: 1, r: "Genau das hat FireEye getan. Die Antwort war Nein. So flog einer der größten Spionagefälle auf." },
      { t: "Das zweite Handy löschen und weiterarbeiten", r: "Dann ist der Angreifer gewarnt, und du weißt nicht, wie er hineinkam." },
    ],
    after: "SolarWinds ging zuerst von bis zu 18.000 Kunden mit dem manipulierten Update aus. Tatsächlich angegriffen wurden nach späterer Schätzung der Firma weniger als 100, darunter mehrere US-Ministerien.",
    like: "Du trinkst Leitungswasser, weil du dem Wasserwerk vertraust. Schüttet jemand direkt im Wasserwerk etwas hinein, hilft dir dein sauberes Glas nicht. Dann ist es gut, wenn einer merkt: Das schmeckt heute anders.",
    word: ["Lieferketten-Angriff", "Nicht dich angreifen, sondern jemanden, dem du vertraust."],
    check: { q: "Soll man nach diesem Fall keine Updates mehr installieren?", a: [
      { t: "Genau, Updates sind gefährlich", r: "Denk an WannaCry: Fehlende Updates sind das viel häufigere Problem." },
      { t: "Doch, weiter installieren und zusätzlich auf Auffälliges achten", ok: 1, r: "Richtig. Ein Boss nutzt Schutz und rechnet trotzdem damit, dass er mal versagt." },
      { t: "Nur noch einmal im Jahr", r: "Dann bleiben bekannte Löcher monatelang offen." }] },
    tips: ["Sieh bei deinen wichtigsten Konten nach, welche Geräte angemeldet sind.", "Geh kleinen Auffälligkeiten nach. Oft reicht ein Anruf."],
    src: [["FireEye-Chef vor dem US-Senat", "https://www.intelligence.senate.gov/wp-content/uploads/2024/08/sites-default-files-documents-os-kmandia-022321.pdf"], ["SolarWinds: Meldung an die Börsenaufsicht", "https://www.sec.gov/Archives/edgar/data/1739942/000173994221000076/swi-20210507.htm"]],
  },
  {
    id: "bluescreen", stage: 3, title: "8,5 Millionen blaue Bildschirme", when: "19. Juli 2024, weltweit",
    story: [
      "Flüge fallen aus, Krankenhäuser verschieben Termine. Überall steht derselbe blaue Bildschirm. Viele denken sofort an einen Angriff.",
      "Es ist keiner. Die Sicherheitsfirma CrowdStrike hat eine fehlerhafte Datei an ihre Kunden verteilt. Ausgerechnet das Schutzprogramm legt die Computer lahm.",
    ],
    q: "Du verteilst ein Update an Millionen Geräte. Wie machst du es?",
    a: [
      { t: "An alle sofort, Sicherheit geht vor", r: "Dann trifft jeder Fehler auch alle sofort." },
      { t: "Erst an wenige Testgeräte, dann in Wellen an alle", ok: 1, r: "Richtig. So kippen im schlimmsten Fall zehn Geräte und nicht Millionen." },
      { t: "Gar nicht, das ist zu riskant", r: "Dann bleiben alle ohne neuen Schutz." },
    ],
    after: "Laut Microsoft waren 8,5 Millionen Windows-Geräte betroffen, weniger als ein Prozent aller Windows-Rechner. Viele standen aber an wichtigen Stellen. CrowdStrike kündigte danach an, solche Dateien künftig in Stufen zu verteilen.",
    like: "Eine Bäckerei hat ein neues Rezept. Klug: erst ein Blech backen und probieren. Unklug: am selben Morgen alle Filialen im Land damit beliefern.",
    word: ["In Wellen verteilen", "Neues zuerst an wenige geben, prüfen, dann an alle."],
    check: { q: "Was zeigt dieser Fall?", a: [
      { t: "Schutzprogramme braucht man nicht", r: "Doch. Aber auch sie können Fehler haben." },
      { t: "Auch ohne Angreifer kann ein Fehler vieles lahmlegen", ok: 1, r: "Richtig. Sicherheit heißt auch: Es läuft weiter, wenn etwas kaputtgeht." },
      { t: "Blaue Bildschirme sind immer Viren", r: "Nein, meistens steckt ein Fehler in Software oder Hardware dahinter." }] },
    tips: ["Hab für Wichtiges einen Plan B: etwas Bargeld, ein Ausdruck, ein zweites Gerät.", "Probier große Änderungen erst im Kleinen aus."],
    src: [["Microsoft: Hilfe nach dem CrowdStrike-Ausfall", "https://blogs.microsoft.com/blog/2024/07/20/helping-our-customers-through-the-crowdstrike-outage/"], ["CrowdStrike: Bericht zum Vorfall", "https://www.crowdstrike.com/en-us/blog/falcon-content-update-preliminary-post-incident-report/"]],
  },
  {
    id: "halbesekunde", stage: 3, title: "Eine halbe Sekunde zu langsam", when: "März 2024, weltweit",
    story: [
      "XZ ist ein kostenloses Programm zum Packen von Dateien. Kaum jemand kennt es, aber es steckt in fast jedem Linux-System und damit in unzähligen Servern.",
      "Jemand arbeitet jahrelang daran mit, bis er Vertrauen genießt. Dann baut er heimlich eine Hintertür ein. Kurz darauf fällt einem Entwickler beim Testen auf: Seine Anmeldung dauert plötzlich eine halbe Sekunde länger.",
    ],
    q: "Eine halbe Sekunde. Was machst du?",
    a: [
      { t: "Ignorieren, das ist doch egal", r: "Das hätten fast alle getan. Und die Hintertür wäre geblieben." },
      { t: "Nachforschen, bis ich den Grund kenne", ok: 1, r: "Richtig. Genau diese Neugier hat Schlimmeres verhindert." },
      { t: "Einen schnelleren Computer kaufen", r: "Dann ist die Hintertür nur schneller offen." },
    ],
    after: "Er fand die Hintertür und warnte am 29. März 2024 öffentlich. Das BSI stufte die Lage als geschäftskritisch ein. Zum Glück steckten die manipulierten Versionen fast nur in Test- und Vorabversionen von Linux.",
    like: "Deine Haustür klemmt seit heute ein ganz kleines bisschen. Die meisten drücken einfach fester. Einer schaut genauer hin und findet ein fremdes Kabel im Schloss.",
    word: ["Hintertür", "Ein versteckter Zugang, von dem nur der Täter weiß."],
    check: { q: "Der Täter hat jahrelang gut mitgearbeitet. Was lernst du daraus?", a: [
      { t: "Man darf niemandem vertrauen", r: "Ohne Vertrauen kann niemand zusammenarbeiten. Aber man kann prüfen." },
      { t: "Wichtige Änderungen schaut sich immer eine zweite Person an", ok: 1, r: "Richtig. Das schützt vor Absicht und vor ganz normalen Fehlern." },
      { t: "Kostenlose Software ist schlecht", r: "Gerade weil der Code offen war, konnte jemand nachsehen und die Hintertür finden." }] },
    tips: ["Verhält sich dein Gerät plötzlich anders, such den Grund.", "Vier Augen sehen mehr. Lass Wichtiges gegenlesen."],
    src: [["Originalwarnung des Entwicklers", "https://www.openwall.com/lists/oss-security/2024/03/29/4"], ["ChannelPartner: BSI warnt vor XZ", "https://www.channelpartner.de/article/3905604/bsi-warnt-vor-sicherheitsluecke-in-open-source-tool-xz-utils.html"], ["Kaspersky: Betroffene Linux-Versionen", "https://www.kaspersky.com/blog/cve-2024-3094-vulnerability-backdoor/50873/"]],
  },
];

/* Endgegner: acht Entscheidungen an einem schlimmen Freitag. Die Firma ist erfunden, die Tricks stammen aus den Fällen. */
window.BOSS_ROUNDS = [
  { time: "16:40 Uhr", q: "Drei Leute melden dieselbe Mail: „Gehaltserhöhung, siehe Anhang“. Was machst du zuerst?", a: [
    { t: "Alle warnen und die Mail aus den Postfächern entfernen lassen", ok: 1, r: "Treffer! Schnell warnen schlägt lange grübeln. So wäre auch der Liebesbrief kleiner geblieben." },
    { t: "Den Anhang selbst öffnen und nachsehen", r: "Autsch. Jetzt ist auch dein Rechner befallen." },
    { t: "Bis Montag warten, es ist ja Freitag", r: "Autsch. Angreifer lieben das Wochenende." }] },
  { time: "16:52 Uhr", q: "Zu spät: In der Buchhaltung zeigt ein Rechner eine Lösegeldforderung. Was zuerst?", a: [
    { t: "Den Rechner vom Netz trennen", ok: 1, r: "Treffer! Netzwerkkabel raus, WLAN aus. WannaCry sprang von allein von Gerät zu Gerät." },
    { t: "Neu starten, das hilft doch meistens", r: "Autsch. In der Zeit springt die Software auf andere Rechner über." },
    { t: "Schnell zahlen, bevor es teurer wird", r: "Autsch. Eine Garantie bekommst du nicht, und die anderen Rechner sind immer noch in Gefahr." }] },
  { time: "17:05 Uhr", q: "Dein Telefon klingelt: „Kripo, Abteilung Cybercrime. Wir brauchen sofort Ihr Admin-Passwort.“", a: [
    { t: "Durchgeben, es ist schließlich die Polizei", r: "Autsch. Die echte Polizei fragt nie nach deinem Passwort." },
    { t: "Auflegen und selbst bei der Polizei anrufen", ok: 1, r: "Treffer! Der Trick mit dem Anruf hat schon bei Twitter funktioniert. Bei dir nicht." },
    { t: "Nur die Hälfte des Passworts verraten", r: "Autsch. Den Rest probiert ein Computer durch." }] },
  { time: "17:30 Uhr", q: "Im Protokoll siehst du: Der Angreifer kam über das Konto einer Kollegin, die seit einem Jahr weg ist. Was jetzt?", a: [
    { t: "Konto sperren und alle alten Zugänge prüfen", ok: 1, r: "Treffer! Genau so ein vergessener Zugang legte Colonial Pipeline lahm." },
    { t: "Nur das Passwort ändern", r: "Autsch. Der Zugang bleibt offen, und es gibt sicher noch mehr davon." },
    { t: "Die Kollegin anrufen und schimpfen", r: "Autsch. Sie kann nichts dafür, und der Angreifer ist immer noch drin." }] },
  { time: "18:10 Uhr", q: "Videoanruf der Geschäftsführerin: „Überweis 80.000 Euro an diese Rettungsfirma. Sofort, und sag es keinem!“", a: [
    { t: "Überweisen, sie steht ja vor der Kamera", r: "Autsch. Das war ein Deepfake, wie bei Arup." },
    { t: "Auflegen und sie unter der bekannten Nummer anrufen", ok: 1, r: "Treffer! Die echte Geschäftsführerin sitzt im Zug und weiß von nichts." },
    { t: "Erst mal nur 10.000 Euro überweisen", r: "Autsch. Weg ist weg." }] },
  { time: "19:00 Uhr", q: "Du hast zwei Backups. A hing die ganze Zeit am Netz. B liegt getrennt im Schrank und ist von gestern. Was machst du?", a: [
    { t: "A nehmen, das ist neuer", r: "Autsch. A ist mitverschlüsselt." },
    { t: "B direkt auf die befallenen Rechner spielen", r: "Autsch. Die Schadsoftware ist noch da und verschlüsselt alles noch einmal." },
    { t: "Rechner neu aufsetzen, dann B einspielen", ok: 1, r: "Treffer! Erst sauber machen, dann einräumen. Der Landkreis Anhalt-Bitterfeld brauchte für den Neuaufbau Monate." }] },
  { time: "20:15 Uhr", q: "Der Hersteller schickt ein Notfall-Update. 400 Rechner warten. Wie verteilst du es?", a: [
    { t: "Sofort an alle 400", r: "Autsch. Das Update hat einen Fehler, und jetzt sind alle Bildschirme blau." },
    { t: "Erst zehn Rechner testen, dann in Wellen", ok: 1, r: "Treffer! Zehn Minuten Test ersparen dir einen CrowdStrike-Freitag." },
    { t: "Gar nicht, heute ist genug passiert", r: "Autsch. Dann bleibt das Loch offen." }] },
  { time: "21:00 Uhr", q: "Fast geschafft. Es könnten aber Kundendaten gestohlen worden sein. Was tust du?", a: [
    { t: "Geheim halten, sonst leidet der Ruf", r: "Autsch. Das kommt fast immer heraus, und dann wird es teuer." },
    { t: "Abwarten, ob sich jemand beschwert", r: "Autsch. Die Frist läuft schon, seit du davon weißt." },
    { t: "Möglichst binnen 72 Stunden der Datenschutzaufsicht melden und Betroffene warnen", ok: 1, r: "Treffer! So verlangt es die DSGVO: melden, wenn ein Risiko besteht, und bei hohem Risiko auch die Betroffenen informieren." }] },
];
