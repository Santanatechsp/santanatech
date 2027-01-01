/* =========================================================
   SANTANA TECH · PAINEL DE DEMONSTRAÇÃO
   Uma empresa de exemplo com números coerentes entre si,
   e os gráficos no padrão de um BI de verdade (Chart.js).
   Fonte Arial, azul Santana. Usado na home e na landing page.
   ========================================================= */
(function () {
  'use strict';
  var AZ = '#0098c8', AZ2 = '#0077a3', AZ3 = '#7fd3ee', VD = '#12a150', VM = '#e5484d', AM = '#f2a516', CZ = '#a9b6c2', TX = '#1b1f24', MU = '#5a6169', LN = '#e9eef2';
  var MESES = ['dez/25', 'jan', 'fev', 'mar', 'abr', 'mai', 'jun', 'jul', 'ago', 'set', 'out', 'nov'];
  var D = {
    empresa: 'Empresa de demonstração',
    meses: MESES,
    fat: [812, 768, 845, 880, 902, 958, 941, 1012, 1046, 1098, 1137, 1189],        /* faturamento, R$ mil */
    meta: [800, 800, 850, 850, 900, 900, 950, 950, 1000, 1050, 1100, 1150],
    margem: [29.6, 29.1, 29.8, 30.2, 30.0, 30.6, 30.4, 30.9, 31.1, 30.7, 30.9, 31.8],
    canais: [['Loja física', 488, AZ], ['Site', 321, AZ3], ['Marketplace', 226, '#33b5dd'], ['WhatsApp', 154, '#0a5f80']],
    canaisMes: { 'Loja física': [402, 380, 401, 410, 409, 425, 410, 432, 441, 452, 468, 488], 'Site': [176, 170, 193, 205, 216, 233, 236, 260, 272, 290, 305, 321], 'Marketplace': [140, 132, 152, 159, 164, 178, 175, 189, 196, 210, 214, 226], 'WhatsApp': [94, 86, 99, 106, 113, 122, 120, 131, 137, 146, 150, 154] },
    categorias: [['Eletroportáteis', 318, 34.1], ['Casa e cozinha', 262, 36.8], ['Informática', 214, 22.5], ['Beleza', 168, 41.2], ['Esporte', 131, 33.0], ['Brinquedos', 96, 38.4]],
    vendedores: [['Ana Paula', 212, 61, 9], ['Ricardo', 188, 54, 12], ['Juliana', 171, 49, 7], ['Marcos', 149, 38, 14], ['Fernanda', 133, 41, 6]],
    ufs: { SP: 1840, RJ: 620, MG: 540, PR: 390, RS: 360, SC: 280, BA: 260, PE: 190, GO: 170, DF: 160, CE: 140, ES: 110, PA: 90, AM: 70, MT: 60, MS: 55, PB: 45, RN: 40, AL: 35, SE: 30, PI: 30, MA: 40, TO: 15, RO: 20, AC: 8, AP: 6, RR: 6 },
    dias: ['seg', 'ter', 'qua', 'qui', 'sex', 'sáb', 'dom'],
    horas: ['8h', '10h', '12h', '14h', '16h', '18h', '20h'],
    calor: [[22, 34, 41, 38, 36, 44, 30], [24, 36, 43, 40, 38, 47, 31], [25, 37, 45, 41, 39, 49, 33], [26, 38, 46, 43, 41, 52, 36], [28, 42, 51, 47, 46, 61, 44], [31, 52, 64, 58, 55, 57, 38], [12, 21, 30, 29, 27, 24, 15]],
    diario: [34, 38, 41, 37, 44, 52, 30, 36, 39, 42, 38, 45, 55, 31, 37, 40, 43, 39, 46, 57, 33, 38, 42, 21, 40, 47, 58, 35, 39, 44]
  };
  D.pedidos = D.fat.map(function (v, i) { return Math.round(v * 1000 / (176 + i * 1.6)); });
  D.ticket = D.fat.map(function (v, i) { return v * 1000 / D.pedidos[i]; });
  window.PAINEL_DEMO = D;

  var fmt = function (v, c) { return Number(v).toLocaleString('pt-BR', { minimumFractionDigits: c || 0, maximumFractionDigits: c || 0 }); };
  var mil = function (v) { return v >= 1000 ? 'R$ ' + fmt(v / 1000, 2) + ' mi' : 'R$ ' + fmt(v) + ' mil'; };
  D.fmt = fmt; D.mil = mil;

  function base() {
    if (!window.Chart || base.ok) return; base.ok = 1;
    var C = Chart.defaults;
    C.font.family = 'Arial, Helvetica, sans-serif'; C.font.size = 12; C.color = MU; C.borderColor = LN;
    C.maintainAspectRatio = false; C.animation.duration = 1100; C.animation.easing = 'easeOutQuart';
    C.plugins.legend.labels.usePointStyle = true; C.plugins.legend.labels.boxWidth = 8; C.plugins.legend.labels.boxHeight = 8; C.plugins.legend.labels.padding = 14;
    var T = C.plugins.tooltip;
    T.backgroundColor = '#0b0d10'; T.titleColor = '#fff'; T.bodyColor = '#dfe6ec'; T.padding = 12; T.cornerRadius = 10; T.boxPadding = 5; T.titleFont = { weight: 'bold' }; T.usePointStyle = true;
    C.elements.bar.borderRadius = 6; C.elements.line.tension = .38; C.elements.point.radius = 0; C.elements.point.hoverRadius = 5;
  }
  var gradV = function (c1, c2) { return function (ctx) { var a = ctx.chart.chartArea; if (!a) return c1; var g = ctx.chart.ctx.createLinearGradient(0, a.bottom, 0, a.top); g.addColorStop(0, c2); g.addColorStop(1, c1); return g; }; };
  var gradH = function (c1, c2) { return function (ctx) { var a = ctx.chart.chartArea; if (!a) return c1; var g = ctx.chart.ctx.createLinearGradient(a.left, 0, a.right, 0); g.addColorStop(0, c2); g.addColorStop(1, c1); return g; }; };
  var area = function (c, op) { return function (ctx) { var a = ctx.chart.chartArea; if (!a) return 'rgba(0,152,200,.15)'; var g = ctx.chart.ctx.createLinearGradient(0, a.top, 0, a.bottom); g.addColorStop(0, hexA(c, op || .32)); g.addColorStop(1, hexA(c, 0)); return g; }; };
  function hexA(h, a) { h = h.replace('#', ''); var n = parseInt(h, 16); return 'rgba(' + (n >> 16 & 255) + ',' + (n >> 8 & 255) + ',' + (n & 255) + ',' + a + ')'; }
  var EX = { grid: { display: false }, border: { display: false }, ticks: { color: MU, maxRotation: 0, autoSkipPadding: 8 } };
  var EY = { grid: { color: LN, drawTicks: false }, border: { display: false }, ticks: { color: MU, padding: 8 } };

  /* rótulos de valor no fim das barras (sem depender de plugin externo) */
  var rotulos = { id: 'rotulos', afterDatasetsDraw: function (c) {
    if (!c.$rot) return; var ctx = c.ctx; ctx.save(); ctx.font = 'bold 11.5px Arial'; ctx.fillStyle = TX;
    c.data.datasets.forEach(function (ds, di) { if (c.$rot.so != null && c.$rot.so !== di) return; if (!c.isDatasetVisible(di)) return;
      c.getDatasetMeta(di).data.forEach(function (b, i) { var v = ds.data[i]; if (v == null) return; var t = c.$rot.f(v, i);
        if (c.options.indexAxis === 'y') { ctx.textAlign = 'left'; ctx.textBaseline = 'middle'; ctx.fillText(t, b.x + 6, b.y); }
        else { ctx.textAlign = 'center'; ctx.textBaseline = 'bottom'; ctx.fillText(t, b.x, b.y - 5); } }); });
    ctx.restore(); } };
  /* número no centro da rosca */
  var centro = { id: 'centro', afterDraw: function (c) { if (!c.$centro) return; var a = c.chartArea, x = (a.left + a.right) / 2, y = (a.top + a.bottom) / 2, ctx = c.ctx;
    var ir = c.getDatasetMeta(0).data[0] ? c.getDatasetMeta(0).data[0].innerRadius : 60, fs = Math.max(13, Math.min(24, ir * .34));
    ctx.save(); ctx.textAlign = 'center'; ctx.fillStyle = '#0b0d10'; ctx.font = 'bold ' + fs + 'px Arial'; ctx.fillText(c.$centro[0], x, y + 2); ctx.fillStyle = MU; ctx.font = Math.max(10, fs * .5) + 'px Arial'; ctx.fillText(c.$centro[1], x, y + 2 + fs * .8); ctx.restore(); } };
  /* linha de meta tracejada com rótulo */
  var linhaMeta = { id: 'linhaMeta', afterDatasetsDraw: function (c) { if (!c.$meta) return; var y = c.scales.y.getPixelForValue(c.$meta[0]), a = c.chartArea, ctx = c.ctx;
    ctx.save(); ctx.strokeStyle = VM; ctx.setLineDash([5, 4]); ctx.lineWidth = 1.5; ctx.beginPath(); ctx.moveTo(a.left, y); ctx.lineTo(a.right, y); ctx.stroke();
    ctx.setLineDash([]); ctx.fillStyle = VM; ctx.font = 'bold 11px Arial'; ctx.textAlign = 'left'; ctx.fillText(c.$meta[1], a.left + 6, y + 15); ctx.restore(); } };

  /* nome em cima de cada barra horizontal, valor e margem à direita */
  var nomesBarras = { id: 'nomesBarras', afterDatasetsDraw: function (c) { if (!c.$nomes) return; var ctx = c.ctx, a = c.chartArea; ctx.save();
    c.getDatasetMeta(0).data.forEach(function (b, i) { var x = c.$nomes[i], y = b.y - b.height / 2 - 5;
      ctx.textBaseline = 'bottom'; ctx.textAlign = 'left'; ctx.fillStyle = TX; ctx.font = 'bold 12px Arial'; ctx.fillText(x[0], a.left, y);
      ctx.textAlign = 'right'; ctx.fillStyle = MU; ctx.font = '12px Arial'; var m = fmt(x[2], 1) + '% margem';
      ctx.fillText(m, a.right, y); var wm = ctx.measureText(m).width; ctx.fillStyle = TX; ctx.font = 'bold 12px Arial'; ctx.fillText(mil(x[1]) + '  ·  ', a.right - wm, y); });
    ctx.restore(); } };
  var CH = [];
  function novo(el, cfg, extra, plugins) { base(); if (!el || !window.Chart) return null; if (plugins) cfg.plugins = plugins; var c = new Chart(el, cfg); if (extra) Object.keys(extra).forEach(function (k) { c[k] = extra[k]; }); CH.push(c); return c; }

  var G = {
    /* faturamento mensal em barras + meta em linha, com média móvel */
    receitaMeta: function (el) {
      return novo(el, { data: { labels: MESES, datasets: [
        { type: 'bar', label: 'Faturamento', data: D.fat, backgroundColor: function (ctx) { return ctx.dataIndex === 11 ? gradV(AZ, AZ2)(ctx) : gradV('#9fdcf0', '#cdeef8')(ctx); }, borderRadius: 7, maxBarThickness: 34, order: 2 },
        { type: 'line', label: 'Meta', data: D.meta, borderColor: '#0b0d10', borderWidth: 2, borderDash: [6, 5], pointRadius: 0, stepped: 'middle', order: 1 }] },
        options: { layout: { padding: { top: 18, right: 14 } }, plugins: { legend: { position: 'bottom' }, tooltip: { mode: 'index', intersect: false, callbacks: { label: function (x) { return ' ' + x.dataset.label + ': ' + mil(x.raw); }, footer: function (it) { var i = it[0].dataIndex; return 'Meta atingida: ' + fmt(D.fat[i] / D.meta[i] * 100, 1) + '%'; } } } },
          scales: { x: Object.assign({}, EX, { ticks: { color: MU, maxRotation: 0, autoSkipPadding: 6 } }), y: Object.assign({}, EY, { beginAtZero: true, ticks: { color: MU, padding: 8, maxTicksLimit: 6, callback: function (v) { return v + ' mil'; } } }) } } }, { $rot: { so: 0, f: function (v, i) { return i === 11 || i === 0 ? mil(v).replace('R$ ', '') : ''; } } }, [rotulos]);
    },
    /* área empilhada por canal */
    canaisArea: function (el) {
      var cs = D.canais;
      return novo(el, { type: 'line', data: { labels: MESES, datasets: cs.map(function (c, i) { return { label: c[0], data: D.canaisMes[c[0]], borderColor: c[2], backgroundColor: hexA(c[2], i === 0 ? .55 : .45), fill: true, borderWidth: 2, pointRadius: 0 }; }) },
        options: { interaction: { mode: 'index', intersect: false }, plugins: { legend: { position: 'bottom' }, tooltip: { callbacks: { label: function (x) { return ' ' + x.dataset.label + ': ' + mil(x.raw); } } } },
          scales: { x: EX, y: Object.assign({}, EY, { stacked: true, ticks: { color: MU, padding: 8, callback: function (v) { return v + ' mil'; } } }) } } });
    },
    /* rosca dos canais com total no centro */
    canaisRosca: function (el) {
      var cs = D.canais, tot = cs.reduce(function (s, c) { return s + c[1]; }, 0);
      return novo(el, { type: 'doughnut', data: { labels: cs.map(function (c) { return c[0]; }), datasets: [{ data: cs.map(function (c) { return c[1]; }), backgroundColor: cs.map(function (c) { return c[2]; }), borderColor: '#fff', borderWidth: 3, hoverOffset: 10 }] },
        options: { cutout: '70%', plugins: { legend: { position: 'bottom' }, tooltip: { callbacks: { label: function (x) { return ' ' + x.label + ': ' + mil(x.raw) + ' (' + fmt(x.raw / tot * 100, 1) + '%)'; } } } } } }, { $centro: [mil(tot).replace('R$ ', 'R$ '), 'em novembro'] }, [centro]);
    },
    /* categorias: faturamento em barras horizontais com margem no rótulo */
    categorias: function (el) {
      var c = D.categorias;
      return novo(el, { type: 'bar', data: { labels: c.map(function (x) { return x[0]; }), datasets: [{ label: 'Faturamento', data: c.map(function (x) { return x[1]; }), backgroundColor: gradH(AZ, '#7fd3ee'), borderRadius: 6, barPercentage: .36, categoryPercentage: 1 }] },
        options: { indexAxis: 'y', layout: { padding: { top: 20 } }, plugins: { legend: { display: false }, tooltip: { callbacks: { label: function (x) { return ' ' + mil(x.raw) + ' · margem ' + fmt(c[x.dataIndex][2], 1) + '%'; } } } },
          scales: { x: { display: false, max: 340 }, y: { display: false } } } }, { $nomes: c }, [nomesBarras]);
    },
    /* vendedores: barras empilhadas (no prazo x com atraso) */
    vendedores: function (el) {
      var v = D.vendedores;
      return novo(el, { type: 'bar', data: { labels: v.map(function (x) { return x[0]; }), datasets: [
        { label: 'Vendas', data: v.map(function (x) { return x[1]; }), backgroundColor: function (ctx) { return ctx.dataIndex === 0 ? gradV(AZ, AZ2)(ctx) : gradV('#9fdcf0', '#cdeef8')(ctx); }, borderRadius: 7, maxBarThickness: 46 }] },
        options: { layout: { padding: { top: 20 } }, plugins: { legend: { display: false }, tooltip: { callbacks: { label: function (x) { var r = v[x.dataIndex]; return [' Vendas: ' + mil(r[1]), ' Clientes novos: ' + r[2], ' Pedidos com atraso: ' + r[3]]; } } } },
          scales: { x: Object.assign({}, EX, { ticks: { color: TX, font: { weight: 'bold' } } }), y: Object.assign({}, EY, { beginAtZero: true, ticks: { color: MU, padding: 8, maxTicksLimit: 5, callback: function (x) { return x + ' mil'; } } }) } } }, { $rot: { f: function (x) { return mil(x).replace('R$ ', ''); } } }, [rotulos]);
    },
    /* margem com faixa de atenção */
    margem: function (el) {
      return novo(el, { type: 'line', data: { labels: MESES, datasets: [{ label: 'Margem', data: D.margem, borderColor: VD, borderWidth: 2.6, backgroundColor: area(VD, .25), fill: true, pointRadius: function (c) { return c.dataIndex === 11 ? 5 : 0; }, pointBackgroundColor: VD }] },
        options: { plugins: { legend: { display: false }, tooltip: { callbacks: { label: function (x) { return ' Margem: ' + fmt(x.raw, 1) + '%'; } } } },
          scales: { x: EX, y: Object.assign({}, EY, { suggestedMin: 27, suggestedMax: 33, ticks: { color: MU, padding: 8, callback: function (v) { return v + '%'; } } }) } } }, { $meta: [30, 'mínimo desejado 30%'] }, [linhaMeta]);
    },
    /* vendas por dia: com média de 7 dias e o dia fora do padrão em vermelho */
    alerta: function (el) {
      var d = D.diario, mm = d.map(function (v, i) { var s = d.slice(Math.max(0, i - 6), i + 1); return s.reduce(function (a, b) { return a + b; }, 0) / s.length; });
      return novo(el, { data: { labels: d.map(function (_, i) { return (i + 1) + '/11'; }), datasets: [
        { type: 'bar', label: 'Vendas do dia (R$ mil)', data: d, backgroundColor: d.map(function (v, i) { return i === 23 ? VM : '#cdeef8'; }), borderRadius: 4, maxBarThickness: 14 },
        { type: 'line', label: 'Média dos últimos 7 dias', data: mm, borderColor: AZ, borderWidth: 2.4, pointRadius: 0 }] },
        options: { plugins: { legend: { position: 'top', align: 'end' }, tooltip: { mode: 'index', intersect: false, callbacks: { afterBody: function (it) { return it[0].dataIndex === 23 ? 'Alerta: quase 50% abaixo da média' : ''; } } } },
          scales: { x: Object.assign({}, EX, { ticks: { color: MU, maxRotation: 0, autoSkip: true, maxTicksLimit: 8 } }), y: EY } } });
    },
    /* calor: vendas por dia da semana e horário */
    calor: function (box) {
      var c = D.calor, mx = 64, h = '<div class="pd-calor"><span></span>' + D.horas.map(function (x) { return '<b>' + x + '</b>'; }).join('');
      D.dias.forEach(function (dia, i) { h += '<b>' + dia + '</b>' + c[i].map(function (v, j) { var a = .08 + v / mx * .92; return '<i title="' + dia + ', ' + D.horas[j] + ': ' + v + ' pedidos" style="background:rgba(0,152,200,' + a.toFixed(2) + ');color:' + (a > .55 ? '#fff' : TX) + '">' + v + '</i>'; }).join(''); });
      box.innerHTML = h + '</div>';
    }
  };
  G.limpar = function () { CH.forEach(function (c) { try { c.destroy(); } catch (e) { } }); CH = []; };
  window.PAINEL_GRAFICOS = G;
})();
