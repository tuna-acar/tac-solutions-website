// Setzt Telefon und E-Mail erst im Browser zusammen, damit einfache Sammelprogramme sie nicht finden.
for (const el of document.querySelectorAll('[data-k]')) {
  const wert = atob(el.dataset.k).split('').reverse().join('');
  const link = document.createElement('a');
  link.href = el.dataset.art === 'tel' ? 'tel:' + wert.replaceAll(' ', '') : 'mailto:' + wert;
  link.textContent = wert;
  if (el.dataset.klasse) { link.className = el.dataset.klasse; el.className = ''; }
  el.replaceChildren(link);
}
