// Hover readouts for the charts. Each chart reads without this file (its aria-label carries the numbers,
// and the spectrum has files/duplexer-spectrum.csv); this adds the tooltip a pointer expects.

// marks with data-tip (score bars, the board's misread digits, the ladder's dots): one tooltip per chart
for (const box of document.querySelectorAll('[data-tips]')) {
  const tip = Object.assign(document.createElement('div'), { className: 'tip', hidden: true });
  box.append(tip);
  const place = e => {
    const r = box.getBoundingClientRect();
    const x = e.clientX - r.left, y = e.clientY - r.top;
    tip.style.left = `${Math.min(Math.max(x + 12, 0), r.width - tip.offsetWidth)}px`;
    tip.style.top = `${Math.max(y - tip.offsetHeight - 12, -tip.offsetHeight)}px`;
  };
  box.addEventListener('pointerover', e => {
    const t = e.target.closest('[data-tip]');
    if (!t) { tip.hidden = true; return; }
    tip.textContent = t.dataset.tip;
    tip.hidden = false;
    place(e);
  });
  box.addEventListener('pointermove', e => { if (!tip.hidden) place(e); });
  box.addEventListener('pointerleave', () => { tip.hidden = true; });
}

// line charts: a crosshair at the nearest x, every series read out
for (const chart of document.querySelectorAll('[data-chart="line"]')) {
  const data = JSON.parse(chart.querySelector('.chart__data').textContent);
  const plot = chart.querySelector('.chart__plot');
  const hair = plot.querySelector('.chart__hair');
  const tip = plot.querySelector('.tip');
  const x0 = Number(chart.dataset.x0), span = Number(chart.dataset.x1) - x0;
  const show = clientX => {
    const r = plot.getBoundingClientRect();
    const want = x0 + Math.min(Math.max((clientX - r.left) / r.width, 0), 1) * span;
    let i = 0;
    for (let k = 1; k < data.x.length; k++) if (Math.abs(data.x[k] - want) < Math.abs(data.x[i] - want)) i = k;
    const at = (data.x[i] - x0) / span;
    hair.style.left = `${at * 100}%`;
    tip.innerHTML = `<b>${data.x[i]}${data.xs}</b>` + data.s.map(s => `<br>${s.n} ${s.v[i]}${s.u}`).join('');
    hair.hidden = tip.hidden = false;
    const left = at * r.width;
    tip.style.top = '8px';
    tip.style.left = at > 0.6 ? `${left - tip.offsetWidth - 12}px` : `${left + 12}px`;
  };
  plot.addEventListener('pointermove', e => show(e.clientX));
  plot.addEventListener('pointerdown', e => show(e.clientX));
  plot.addEventListener('pointerleave', () => { hair.hidden = tip.hidden = true; });
}
