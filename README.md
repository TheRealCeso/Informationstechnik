# Bollwerk

Lern-App für IT und Cyber Security. Bisher gibt es die Startseite: ein 3D-Turm aus sechs Ebenen, der angegriffen wird. Jede richtig beantwortete Frage gibt einer Ebene einen Schild.

**Starten:** `index.html` im Browser öffnen. Keine Installation, kein Build.

- `index.html`: Aufbau der Seite
- `style.css`: Gestaltung
- `app.js`: Inhalte (`LAYERS`), Fragen, Fortschritt
- `tower.js`: 3D-Turm, Viren, Schilde
- `vendor/three.min.js`: Auszug aus three.js 0.170.0 (MIT)

Der Fortschritt liegt nur im `localStorage` des Browsers. Ohne WebGL erscheinen die Ebenen als Liste. Schrift: Mona Sans (SIL Open Font License, siehe `assets/fonts/LICENSE.txt`).
