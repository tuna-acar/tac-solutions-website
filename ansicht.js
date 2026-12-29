// Helle oder dunkle Ansicht. Ohne Auswahl gilt die Einstellung des Geräts.
// Gemerkt wird nur eine abweichende Auswahl, und nur im Browser des Besuchers.
{
  const wurzel = document.documentElement;
  const geraet = matchMedia('(prefers-color-scheme: dark)');
  const deutsch = wurzel.lang === 'de';
  const leisten = [...document.querySelectorAll('meta[name="theme-color"]')].map(m => [m, m.content]);
  const vomGeraet = () => geraet.matches ? 'dark' : 'light';
  let wahl = null;
  try { wahl = localStorage.getItem('ansicht'); } catch {}
  if (wahl !== 'light' && wahl !== 'dark') wahl = null;

  const zeigen = () => {
    wurzel.dataset.tacMode = wahl ?? 'auto';
    const grund = getComputedStyle(wurzel).getPropertyValue('--tac-ground').trim();
    for (const [meta, farbe] of leisten) meta.content = wahl ? grund : farbe;
    const knopf = document.querySelector('.mode');
    if (!knopf) return;
    const zuHell = (wahl ?? vomGeraet()) === 'dark';
    knopf.hidden = false;
    knopf.title = deutsch ? (zuHell ? 'Helle Ansicht' : 'Dunkle Ansicht') : (zuHell ? 'Light mode' : 'Dark mode');
    knopf.setAttribute('aria-label', knopf.title);
  };

  zeigen();
  geraet.addEventListener('change', zeigen);
  document.addEventListener('DOMContentLoaded', () => {
    zeigen();
    document.querySelector('.mode')?.addEventListener('click', () => {
      const neu = (wahl ?? vomGeraet()) === 'dark' ? 'light' : 'dark';
      wahl = neu === vomGeraet() ? null : neu;
      try { wahl ? localStorage.setItem('ansicht', wahl) : localStorage.removeItem('ansicht'); } catch {}
      zeigen();
    });
  });
}
