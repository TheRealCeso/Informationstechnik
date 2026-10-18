# 🛡️ IT-Learning Hub

Eine moderne, gamifizierte Startseite & E-Learning Plattform für IT-Security und Künstliche Intelligenz – mit interaktiven Schritt-für-Schritt Modulfenstern.

---

## 🌟 Highlights & Features

1. **Die zwei Original-Banner als Modul-Cover & Flaggschiff-Showcase**:
   - **Banner 1 (`assets/banner-ai.jpg`)**: `MEIN ERSTES AI LEARNING MODUL` (ChatGPT, Gemini, Claude & Co.)
   - **Banner 2 (`assets/banner-phishing.jpg`)**: `BETRUG IM INTERNET ERKENNEN: PHISHING-MAILS` (Phishing-Mails, Fake URLs, Falsche Websites)
   - Symmetrisches 2-Säulen-Design auf der Startseite mit geführten Lernpfaden!

2. **📬 Interaktiver Phishing-Posteingang (E-Mail-Radar)**:
   - Simulierter E-Mail-Client mit 4 praxisnahen Nachrichten (DHL Zoll-Betrug, echte Microsoft Teams Nachricht, CEO Fraud Gutscheinkarten-Trick, bösartiger IT-Patch `.pdf.exe`).
   - Mit Link-Inspektor und Live-Entscheidung: `🚨 Phishing melden` vs. `✅ Als sicher einstufen`.
   - Sofortiges Feedback mit Alarm-Erklärungen und XP-Belohnung.

3. **🧪 Interaktives KI-Prompt-Labor (Live CLEAR-Prüfer)**:
   - Textarea zum Testen eigener Prompts oder Laden von Vorlagen (Schwach, Mittel, Perfekt).
   - Echtzeit-Analyse der 5 CLEAR-Säulen: **C**ontext, **L**imits, **E**xamples, **A**ction, **R**ole.
   - Dynamischer Score (0–100%) und simuliertes KI-Antwortfenster, das zeigt, wie die Qualität mit besseren Prompts steigt.

4. **🎓 Echtes Zertifikat zum Drucken & als PDF speichern**:
   - Offizielles Zertifikat mit Name („Alex A.“), aktuellem Ausstellungsdatum, Verifizierungs-Code und goldenem Prüfsiegel.
   - Druckfertig formatiert für A4-Querformat über den `Drucken / Als PDF speichern`-Button.

5. **🔊 Sound-Effekte (Web Audio API)**:
   - Null externe Audio-Dateien (reine Synthese über die Web Audio API).
   - Mechanische Klicks, angenehmer Erfolgs-Gong, Fehler-Ton und Sieges-Fanfare bei Modulabschluss.
   - Stummschalter oben rechts (`🔊 Ton An` / `🔇 Stumm`).

2. **Erstes Modul: KI Learning (Grundlagen & Prompts)**:
   - **Schritt 1:** Was ist Künstliche Intelligenz? (Unterschied Software vs. Machine Learning vs. LLMs wie GPT-4).
   - **Schritt 2:** Die Kunst des Promptings (Das interaktive **CLEAR-Prinzip** mit Live-Vergleich von schwachen vs. professionellen Prompts).
   - **Schritt 3:** IT-Sicherheit & Schatten-IT (Keine Passwörter/Kundendaten in Consumer-Tools, Halluzinationen kritisch prüfen).
   - **Schritt 4:** Interaktives Wissensquiz mit **Sofort-Feedback** (Grün/Rot mit ausführlicher Erklärung).
   - **Schritt 5:** Modulabschluss mit **Konfetti-Animation**, XP-Gutschrift und Abzeichen!

3. **Weitere IT-Lernfenster**:
   - Phishing & Social Engineering 2.0 (Fake-Mails & Link-Checks)
   - Passwort-Hygiene & 2-Faktor-Authentifizierung (2FA)
   - Datenschutz, DSGVO & Schatten-IT
   - Deepfakes & KI-Betrugsmaschen (CEO Fraud)

4. **Gamification & Persistenz**:
   - XP-System, Streak-Counter und Fortschrittsanzeige.
   - Gespeichert im lokalen Speicher des Browsers (`localStorage`).

---

## 🚀 Starten

### Option A: Direkt im Browser öffnen (Keine Installation nötig!)
Mache einfach einen Doppelklick auf die Datei:
`index.html`
oder öffne sie mit Google Chrome, Edge, Firefox oder Safari.

### Option B: Mit lokalem Node.js Webserver
Führe im Terminal im Ordner `c:\Users\alexa\Downloads\AILearning` folgenden Befehl aus:

```bash
npm start
# oder: node server.js
```
Anschließend im Browser aufrufen:  
👉 **[http://localhost:3000](http://localhost:3000)**
