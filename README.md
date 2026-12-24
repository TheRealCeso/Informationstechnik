# Bollwerk

Lern-App für IT und Cyber Security. Startseite ist ein 3D-Turm aus sechs Ebenen, der angegriffen wird: Jede richtig beantwortete Frage gibt einer Ebene einen Schild. Dazu kommen 30 Aufgaben in acht Spielarten (`#aufgaben`).

**Starten:** `index.html` im Browser öffnen. Keine Installation, kein Build.

- `index.html`: Aufbau der Seite
- `style.css`: Gestaltung
- `app.js`: Startseite mit Inhalten (`LAYERS`), Fragen, Fortschritt
- `tasks.js`: Aufgabenseite, neue Aufgaben kommen in `TASKS`
- `tower.js`: 3D-Turm, Viren, Schilde
- `vendor/three.min.js`: Auszug aus three.js 0.170.0 (MIT)

Der Fortschritt liegt nur im `localStorage` des Browsers. Ohne WebGL erscheinen die Ebenen als Liste. Schrift: Mona Sans (SIL Open Font License, siehe `assets/fonts/LICENSE.txt`).
