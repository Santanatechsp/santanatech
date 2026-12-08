/* Santana Tech · home institucional: vitrine 3D do topo */
(function () {
  'use strict';
  var reduz = window.matchMedia && matchMedia('(prefers-reduced-motion: reduce)').matches;

  /* gráfico pequeno do painel */
  var el = document.getElementById('vit-grafico'), D = window.PAINEL_DEMO;
  if (el && window.Chart && D) {
    var m = D.meses.slice(4), f = D.fat.slice(4), meta = D.meta.slice(4);
    new Chart(el, {
      data: { labels: m, datasets: [
        { type: 'bar', data: f, borderRadius: 5, maxBarThickness: 22, backgroundColor: function (c) {
            var a = c.chart.chartArea; if (!a) return '#7fd3ee';
            var g = c.chart.ctx.createLinearGradient(0, a.bottom, 0, a.top);
            if (c.dataIndex === f.length - 1) { g.addColorStop(0, '#0077a3'); g.addColorStop(1, '#00b4e6'); } else { g.addColorStop(0, '#d6f1f9'); g.addColorStop(1, '#8fd8ef'); }
            return g; } },
        { type: 'line', data: meta, borderColor: '#0b0d10', borderWidth: 1.6, borderDash: [5, 4], pointRadius: 0, stepped: 'middle' }] },
      options: { maintainAspectRatio: false, animation: { duration: reduz ? 0 : 1200 }, plugins: { legend: { display: false }, tooltip: { enabled: false } },
        scales: { x: { grid: { display: false }, border: { display: false }, ticks: { font: { family: 'Arial', size: 10 }, color: '#5a6169' } }, y: { display: false, beginAtZero: true } } }
    });
  }

  /* conversa aparecendo aos poucos */
  var baloes = [].slice.call(document.querySelectorAll('#chat .balao'));
  if (reduz) baloes.forEach(function (b) { b.classList.add('on'); });
  else baloes.forEach(function (b, i) { setTimeout(function () { b.classList.add('on'); }, 600 + i * 1100); });

  /* leve movimento 3D acompanhando o mouse */
  var v = document.getElementById('vitrine'), g = document.getElementById('vitrine-giro');
  if (v && g && !reduz && matchMedia('(hover: hover) and (min-width: 1101px)').matches) {
    v.addEventListener('mousemove', function (e) {
      var r = v.getBoundingClientRect(), x = (e.clientX - r.left) / r.width - .5, y = (e.clientY - r.top) / r.height - .5;
      g.style.transform = 'rotateX(' + (8 - y * 8).toFixed(2) + 'deg) rotateY(' + (-16 + x * 14).toFixed(2) + 'deg)';
    });
    v.addEventListener('mouseleave', function () { g.style.transform = ''; });
  }
})();
