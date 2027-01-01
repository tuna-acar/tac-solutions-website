# TAC Solutions: Logo und Farben

Standard ist **Papier und Schwarz** (`papier-schwarz`) in der dunklen Ansicht. Sieben weitere stehen in der Farbauswahl der Website.

## Einbau

```html
<link rel="stylesheet" href="/brand/themes.css">
<link rel="icon" href="/brand/icons/papier-schwarz/favicon-dark.ico" sizes="32x32">
<link rel="icon" href="/brand/icons/papier-schwarz/favicon-dark.svg" type="image/svg+xml">
<link rel="apple-touch-icon" href="/brand/icons/papier-schwarz/apple-touch-icon-dark.png">
```

Theme und Modus stehen als Attribute am `<html>`-Element oder an jedem anderen Element:

```html
<html lang="de" data-tac-theme="papier-schwarz" data-tac-mode="dark">
```

- `data-tac-theme`: `marine-gelb`, `giftgruen`, `ultraviolett`, `orange-nachtblau`, `magenta-nachtblau`, `rosa-kobalt`, `papier-schwarz`, `rot-weiss`
- `data-tac-mode`: `light` (lauter Grund), `dark` (dunkler Grund), `auto` (folgt dem Betriebssystem). Ultraviolett ist umgekehrt: dunkel hat dort den lauten Grund

Wechsel zur Laufzeit:

```js
document.documentElement.dataset.tacTheme = 'papier-schwarz';
document.documentElement.dataset.tacMode = 'dark';
```

## Farbvariablen

| Variable | Wofür |
|---|---|
| `--tac-ground` | Hintergrund der farbigen Flächen |
| `--tac-mark` | Logo, Überschriften und Text auf `--tac-ground` |
| `--tac-surface` | ruhige Fläche für lange Texte |
| `--tac-on-surface` | Text auf `--tac-surface` |

Text ist nur in den Paaren `mark` auf `ground` (oder umgekehrt) und `on-surface` auf `surface` vorgesehen. Alle diese Paare haben mindestens 6:1 Kontrast, nur Rot und Weiß liegt bei 4,9:1, weil es das Rot der türkischen Flagge ist (#E30A17).

## Logo

| Datei | Einsatz |
|---|---|
| `src/logo.svg` | das Logo: SOLUTIONS steht unter TAC, folgt dem Theme |
| `src/logo-line.svg` | das Logo in einer Zeile, für schmale, breite Flächen |
| `src/a.svg` | nur das A ohne Fläche, folgt dem Theme |
| `src/icon.svg` | das A auf einer Fläche, Vorlage für die Symbole |
| `logo/papier-schwarz/` | feste Farben, transparenter Hintergrund, für `<img>`, E-Mail und Präsentationen |
| `logo/mono/` | Schwarz und Weiß, für Verträge auch als PDF und PNG |
| `icons/<theme>/` | Favicon und Apple Touch Icon, mit `-dark` für die dunkle Ansicht |
| `icons/papier-schwarz/` | dazu das App-Symbol als SVG und mit 512 Pixeln, für Profile und Konten |

Die Dateien aus `src/` folgen dem Theme nur, wenn das SVG **inline** im HTML steht oder als Komponente eingebunden ist. In einem `<img>` gelten CSS-Variablen nicht, dort bitte die festen Dateien aus `logo/` nehmen.

Der Pfeil im A ist immer eine Aussparung. Er zeigt den Hintergrund und bekommt nie eine eigene Farbe.

## Regeln

- Nie Gelb neben Rot und nie Orange neben Rot. Das gilt auch für neue Themes, Buttons, Hinweise und Grafiken.
- Mindestbreite: 80 Pixel. Darunter nur das A.
- Rundum Platz lassen, mindestens so viel, wie der Balken des T hoch ist.
- Druck: Die Farben sind für den Bildschirm gewählt. CMYK- und Sonderfarben bitte mit der Druckerei am Farbfächer festlegen.

## Farben ändern oder Theme ergänzen

1. `themes.json` bearbeiten.
2. `node build.mjs` ausführen. Das Skript schreibt `themes.css`, `logo/` und `icons/` neu.
3. Ein neues Theme auch in `ansicht.js` eintragen, sonst fehlt es in der Farbauswahl.
