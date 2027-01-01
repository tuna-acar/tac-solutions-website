// Farben und helle oder dunkle Ansicht. Ohne Auswahl gelten das Standard-Theme und die dunkle Ansicht.
// Gemerkt wird nur eine abweichende Auswahl, und nur im Browser des Besuchers. Die Farben selbst stehen in brand/themes.css.
{
  const STANDARD = 'papier-schwarz';
  const ANSICHT = 'dark';
  // Reihenfolge = zwei Reihen zu vier. Rot steht nie neben Gelb oder Orange (Markenregel).
  const THEMES = {
    'papier-schwarz': ['Papier und Schwarz', 'Paper and black'],
    'marine-gelb': ['Marine und Gelb', 'Navy and yellow'],
    'orange-nachtblau': ['Orange und Nachtblau', 'Orange and midnight blue'],
    'giftgruen': ['Giftgrün', 'Toxic green'],
    'magenta-nachtblau': ['Magenta und Nachtblau', 'Magenta and midnight blue'],
    'ultraviolett': ['Ultraviolett', 'Ultraviolet'],
    'rosa-kobalt': ['Rosa und Kobalt', 'Pink and cobalt'],
    'rot-weiss': ['Rot und Weiß', 'Red and white'],
  };
  const wurzel = document.documentElement;
  const deutsch = wurzel.lang === 'de';
  const leisten = [...document.querySelectorAll('meta[name="theme-color"]')].map(m => [m, m.content]);
  const lesen = name => { try { return localStorage.getItem(name); } catch { return null; } };
  const merken = (name, wert) => { try { wert ? localStorage.setItem(name, wert) : localStorage.removeItem(name); } catch {} };

  let wahl = lesen('ansicht');
  if (wahl !== 'light' && wahl !== 'dark') wahl = null;
  let farben = lesen('farben');
  if (!Object.hasOwn(THEMES, farben ?? '')) farben = STANDARD;

  const zeigen = () => {
    wurzel.dataset.tacMode = wahl ?? ANSICHT;
    wurzel.dataset.tacTheme = farben;
    const grund = getComputedStyle(wurzel).getPropertyValue('--tac-ground').trim();
    for (const [meta, farbe] of leisten) meta.content = wahl || farben !== STANDARD ? grund : farbe;
    // Symbol im Tab: Farben und hell oder dunkel wie die Seite
    const endung = (wahl ?? ANSICHT) === 'dark' ? '-dark' : '';
    for (const link of document.querySelectorAll('link[href^="/brand/icons/"]')) {
      const ziel = link.getAttribute('href').replace(/^\/brand\/icons\/[^/]+/, '/brand/icons/' + farben).replace(/(-dark)?(\.\w+)$/, endung + '$2');
      if (link.getAttribute('href') !== ziel) link.setAttribute('href', ziel);
    }
    const knopf = document.querySelector('.mode');
    if (!knopf) return;
    const zuHell = (wahl ?? ANSICHT) === 'dark';
    knopf.hidden = false;
    knopf.title = deutsch ? (zuHell ? 'Helle Ansicht' : 'Dunkle Ansicht') : (zuHell ? 'Light mode' : 'Dark mode');
    knopf.setAttribute('aria-label', knopf.title);
    for (const k of document.querySelectorAll('.palette button')) k.setAttribute('aria-pressed', k.dataset.farben === farben);
  };

  const paletteBauen = () => {
    const knopf = document.querySelector('.colors');
    if (!knopf) return;
    const leiste = document.createElement('div');
    leiste.className = 'palette';
    leiste.id = 'palette';
    leiste.hidden = true;
    leiste.setAttribute('role', 'group');
    knopf.title = deutsch ? 'Farben wählen' : 'Choose colors';
    knopf.setAttribute('aria-label', knopf.title);
    leiste.setAttribute('aria-label', knopf.title);
    knopf.setAttribute('aria-controls', leiste.id);
    for (const [id, [name, english]] of Object.entries(THEMES)) {
      const k = document.createElement('button');
      k.type = 'button';
      k.dataset.farben = id;
      k.title = deutsch ? name : english;
      k.setAttribute('aria-label', k.title);
      k.innerHTML = `<span data-tac-theme="${id}"${id === 'rot-weiss' ? ' data-tac-mode="dark"' : ''}><svg viewBox="0 0 783.2 700" aria-hidden="true" fill="currentColor"><path d="M0 700L256.3 0L526.9 0L783.2 700L475.2 700L475.2 448L602.8 448L391.6 190L180.4 448L308 448L308 700Z"/></svg></span>`;
      k.addEventListener('click', () => { farben = id; merken('farben', id === STANDARD ? null : id); zeigen(); });
      leiste.append(k);
    }
    knopf.parentElement.append(leiste);
    const oeffnen = offen => { leiste.hidden = !offen; knopf.setAttribute('aria-expanded', offen); };
    oeffnen(false);
    knopf.hidden = false;
    knopf.addEventListener('click', () => oeffnen(leiste.hidden));
    document.addEventListener('click', e => { if (!knopf.parentElement.contains(e.target)) oeffnen(false); });
    document.addEventListener('keydown', e => { if (e.key === 'Escape' && !leiste.hidden) { oeffnen(false); knopf.focus(); } });
  };

  zeigen();
  document.addEventListener('DOMContentLoaded', () => {
    paletteBauen();
    zeigen();
    document.querySelector('.mode')?.addEventListener('click', () => {
      const neu = (wahl ?? ANSICHT) === 'dark' ? 'light' : 'dark';
      wahl = neu === ANSICHT ? null : neu;
      merken('ansicht', wahl);
      zeigen();
    });
  });
}
