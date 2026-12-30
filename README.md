# Bollwerk

Lern-App für IT und Cyber Security, vom Laien bis zum Boss.

**Starten:** `index.html` im Browser öffnen. Keine Installation, kein Build.

## Was drin ist

- **Turm** (Startseite): sechs IT-Ebenen in 3D, die von Viren angegriffen werden. Jede richtige Antwort gibt einer Ebene einen Schild.
- **Vom Laien zum Boss** (`#weg`): zwölf echte Cyber-Fälle in vier Stufen, jeder mit Alltagsvergleich, Tipps und Quellen. Am Ende wartet der Endgegner.
- **Themen** (`#aufgaben`): 14 Themen mit je fünf Aufgaben in zehn Spielarten, einfach erklärt und mit einem echten Fall.

## Dateien

- `index.html`, `style.css`: Aufbau und Gestaltung
- `kit.js`: gemeinsame Helfer und Seitenwechsel
- `app.js`: Startseite mit Inhalten der Ebenen (`LAYERS`)
- `tower.js`: 3D-Turm, Viren, Schilde
- `cases.js`: Texte der Fälle (`CASES`) und des Endgegners (`BOSS_ROUNDS`)
- `path.js`: Treppe, Fälle, Endgegner, Bilder der Fälle (`ART`)
- `topics.js`: Themen (`TOPICS`) und Aufgaben (`TASKS`), hier wird ergänzt
- `tasks.js`: Themenseiten und Spielarten
- `vendor/three.min.js`: Auszug aus three.js 0.170.0 (MIT)

Der Fortschritt liegt nur im `localStorage` des Browsers. Ohne WebGL erscheinen die Ebenen als Liste. Schrift: Mona Sans (SIL Open Font License, siehe `assets/fonts/LICENSE.txt`).
