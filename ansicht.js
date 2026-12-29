// Farben und helle oder dunkle Ansicht. Ohne Auswahl gelten das Standard-Theme und die Einstellung des Geräts.
// Gemerkt wird nur eine abweichende Auswahl, und nur im Browser des Besuchers. Die Farben selbst stehen in brand/themes.css.
{
  const STANDARD = 'marine-grellgelb';
  // Reihenfolge = zwei Reihen zu fünf. Rot steht nie neben Gelb oder Orange (Markenregel).
  const THEMES = {
    'marine-grellgelb': ['Marine und Grellgelb', 'Navy and neon yellow'],
    'marine-gelb': ['Marine und Gelb', 'Navy and yellow'],
    'textmarker': ['Textmarker', 'Highlighter'],
    'giftgruen': ['Giftgrün', 'Toxic green'],
    'papier-schwarz': ['Papier und Schwarz', 'Paper and black'],
    'orange-nachtblau': ['Orange und Nachtblau', 'Orange and midnight blue'],
    'magenta-nachtblau': ['Magenta und Nachtblau', 'Magenta and midnight blue'],
    'ultraviolett': ['Ultraviolett', 'Ultraviolet'],
    'rosa-kobalt': ['Rosa und Kobalt', 'Pink and cobalt'],
    'rot-weiss': ['Rot und Weiß', 'Red and white'],
  };
  const wurzel = document.documentElement;
  const geraet = matchMedia('(prefers-color-scheme: dark)');
  const deutsch = wurzel.lang === 'de';
  const leisten = [...document.querySelectorAll('meta[name="theme-color"]')].map(m => [m, m.content]);
  const vomGeraet = () => geraet.matches ? 'dark' : 'light';
  const lesen = name => { try { return localStorage.getItem(name); } catch { return null; } };
  const merken = (name, wert) => { try { wert ? localStorage.setItem(name, wert) : localStorage.removeItem(name); } catch {} };

  let wahl = lesen('ansicht');
  if (wahl !== 'light' && wahl !== 'dark') wahl = null;
  let farben = lesen('farben');
  if (!Object.hasOwn(THEMES, farben ?? '')) farben = STANDARD;

  const zeigen = () => {
    wurzel.dataset.tacMode = wahl ?? 'auto';
    wurzel.dataset.tacTheme = farben;
    const grund = getComputedStyle(wurzel).getPropertyValue('--tac-ground').trim();
    for (const [meta, farbe] of leisten) meta.content = wahl || farben !== STANDARD ? grund : farbe;
    for (const link of document.querySelectorAll('link[href^="/brand/icons/"]')) {
      const ziel = link.getAttribute('href').replace(/^\/brand\/icons\/[^/]+/, '/brand/icons/' + farben);
      if (link.getAttribute('href') !== ziel) link.setAttribute('href', ziel);
    }
    const knopf = document.querySelector('.mode');
    if (!knopf) return;
    const zuHell = (wahl ?? vomGeraet()) === 'dark';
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
      k.innerHTML = `<span data-tac-theme="${id}"${id === 'rot-weiss' ? ' data-tac-mode="dark"' : ''}><svg viewBox="454 0 712 700" aria-hidden="true" fill="currentColor"><path d="M454 700L687 0L933 0L1166 700L886 700L886 448L1002 448L810 190L618 448L734 448L734 700Z"/></svg></span>`;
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
  geraet.addEventListener('change', zeigen);
  document.addEventListener('DOMContentLoaded', () => {
    paletteBauen();
    zeigen();
    document.querySelector('.mode')?.addEventListener('click', () => {
      const neu = (wahl ?? vomGeraet()) === 'dark' ? 'light' : 'dark';
      wahl = neu === vomGeraet() ? null : neu;
      merken('ansicht', wahl);
      zeigen();
    });
  });
}
