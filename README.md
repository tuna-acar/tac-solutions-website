# tac-solutions.tech

Website der TAC Solutions UG, ausgeliefert über GitHub Pages. Reines HTML und CSS, ohne Cookies und fremde Dienste.

- `brand/`: Markenpaket mit Logos, Symbolen und Farben. Farben nur in `brand/themes.json` ändern, dann `node brand/build.mjs`.
- `stil.css`: Layout aller Seiten. Es benutzt nur die Farbvariablen aus `brand/themes.css`.
- `ansicht.js`: Farbauswahl und Umschalter für die helle und dunkle Ansicht. Ohne Auswahl gelten Marine und Grellgelb und die Einstellung des Geräts. Ein neues Theme dort in die Liste eintragen.
- `kontakt.js`: Telefon und E-Mail stehen nirgends im Klartext, sie werden erst im Browser zusammengesetzt.

Markenregeln: Der Pfeil im A ist immer eine Aussparung. Nie Gelb neben Rot, nie Orange neben Rot.
