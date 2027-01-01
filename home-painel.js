/* Santana Tech · home: painel do topo + apresentação 3D dos gráficos */
(function () {
  'use strict';
  var D = window.PAINEL_DEMO, G = window.PAINEL_GRAFICOS;
  if (!D || !G || !window.Chart) return;
  var fmt = D.fmt, mil = D.mil, $ = function (id) { return document.getElementById(id); };
  var reduz = window.matchMedia && matchMedia('(prefers-reduced-motion: reduce)').matches;

  /* ---------- linha pequena de tendência ---------- */
  function spark(v, cor) {
    var w = 84, h = 30, mn = Math.min.apply(0, v), mx = Math.max.apply(0, v), r = mx - mn || 1;
    var p = v.map(function (x, i) { return [(i / (v.length - 1) * w).toFixed(1), (h - 3 - (x - mn) / r * (h - 6)).toFixed(1)]; });
    var d = 'M' + p.map(function (q) { return q.join(','); }).join(' L');
    var id = 'sp' + Math.random().toString(36).slice(2, 7);
    return '<svg viewBox="0 0 ' + w + ' ' + h + '" preserveAspectRatio="none" aria-hidden="true"><defs><linearGradient id="' + id + '" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="' + cor + '" stop-opacity=".25"/><stop offset="1" stop-color="' + cor + '" stop-opacity="0"/></linearGradient></defs>' +
      '<path d="' + d + ' L' + w + ',' + h + ' L0,' + h + ' Z" fill="url(#' + id + ')"/><path d="' + d + '" fill="none" stroke="' + cor + '" stroke-width="2" stroke-linecap="round"/>' +
      '<circle cx="' + p[p.length - 1][0] + '" cy="' + p[p.length - 1][1] + '" r="2.8" fill="' + cor + '"/></svg>';
  }
  var n = 11, ant = 10;
  var clientes = [4210, 4150, 4280, 4330, 4390, 4460, 4500, 4610, 4700, 4790, 4855, 4985];
  function varia(a, b, pp) { var d = pp ? a - b : (a / b - 1) * 100; return { v: d, t: (d >= 0 ? '+' : '') + fmt(d, 1).replace('-', '−') + (pp ? ' p.p.' : '%') }; }
  var KPI = [
    { n: 'Faturamento', v: mil(D.fat[n]), s: D.fat, d: varia(D.fat[n], D.fat[ant]) },
    { n: 'Pedidos', v: fmt(D.pedidos[n]), s: D.pedidos, d: varia(D.pedidos[n], D.pedidos[ant]) },
    { n: 'Ticket médio', v: 'R$ ' + fmt(D.ticket[n]), s: D.ticket, d: varia(D.ticket[n], D.ticket[ant]) },
    { n: 'Margem de lucro', v: fmt(D.margem[n], 1) + '%', s: D.margem, d: varia(D.margem[n], D.margem[ant], 1) },
    { n: 'Clientes ativos', v: fmt(clientes[n]), s: clientes, d: varia(clientes[n], clientes[ant]) }
  ];
  var pctMeta = D.fat[n] / D.meta[n] * 100;
  function kpiHtml(k) {
    var sobe = k.d.v >= 0;
    return '<div class="kpi-card"><span>' + k.n + '</span><strong>' + k.v + '</strong><em class="' + (sobe ? 'sobe' : 'desce') + '">' + (sobe ? '▲ ' : '▼ ') + k.d.t + '</em><small>vs. outubro</small>' + spark(k.s, sobe ? '#0098c8' : '#e5484d') + '</div>';
  }
  function metaHtml() {
    return '<div class="kpi-card kpi-meta"><span>Meta de novembro</span><strong>' + fmt(pctMeta, 1) + '%</strong><em class="sobe">Meta batida</em><small>' + mil(D.meta[n]) + '</small><div class="barra-meta"><i data-w="' + Math.min(100, pctMeta) + '"></i></div></div>';
  }

  /* ---------- painel do topo ---------- */
  $('kpis').innerHTML = KPI.slice(0, 4).map(kpiHtml).join('') + metaHtml();
  G.receitaMeta($('g-receita'));
  G.canaisRosca($('g-rosca'));
  G.categorias($('g-categorias'));
  setTimeout(function () {
    $('painel').classList.add('reto');
    document.querySelectorAll('.barra-meta i').forEach(function (i) { i.style.width = i.getAttribute('data-w') + '%'; });
  }, reduz ? 0 : 250);

  /* ---------- apresentação 3D ---------- */
  var UF_POS = { RR: [1, 0], AP: [3, 0], AM: [1, 1], PA: [2, 1], MA: [3, 1], CE: [4, 1], RN: [5, 1], AC: [0, 2], RO: [1, 2], TO: [2, 2], PI: [3, 2], PE: [4, 2], PB: [5, 2], MT: [1, 3], GO: [2, 3], BA: [3, 3], SE: [4, 3], AL: [5, 3], MS: [1, 4], DF: [2, 4], MG: [3, 4], ES: [4, 4], PR: [2, 5], SP: [3, 5], RJ: [4, 5], SC: [2, 6], RS: [2, 7] };
  function mapaUF() {
    var mx = 1840, h = '<div class="uf-bloco"><div class="uf-mapa">';
    Object.keys(UF_POS).forEach(function (uf) {
      var v = D.ufs[uf] || 0, a = .1 + Math.pow(v / mx, .55) * .9;
      h += '<i title="' + uf + ': ' + fmt(v) + ' clientes" style="grid-column:' + (UF_POS[uf][0] + 1) + ';grid-row:' + (UF_POS[uf][1] + 1) + ';background:rgba(0,152,200,' + a.toFixed(2) + ');color:' + (a > .5 ? '#fff' : '#1b1f24') + '">' + uf + '</i>';
    });
    h += '</div><div class="uf-ranking">';
    var tot = Object.keys(D.ufs).reduce(function (s, k) { return s + D.ufs[k]; }, 0);
    Object.keys(D.ufs).sort(function (a, b) { return D.ufs[b] - D.ufs[a]; }).slice(0, 7).forEach(function (uf) {
      h += '<div><b>' + uf + '</b><span style="width:' + (D.ufs[uf] / 1840 * 100) + '%"></span><small>' + fmt(D.ufs[uf] / tot * 100, 0) + '%</small></div>';
    });
    return h + '</div></div>';
  }
  function pdfHtml() {
    return '<div class="pdf"><div class="pdf-folha atras"><div class="faixa"></div><h4>Vendas por canal</h4><p>Novembro de 2026</p><div class="g-area"><canvas id="f-pdf2"></canvas></div><div class="pdf-leg">' + D.canais.map(function (c) { return '<div><i style="background:' + c[2] + '"></i><span>' + c[0] + '</span><b>' + mil(c[1]) + '</b></div>'; }).join('') + '</div><span class="selo">Página 2</span></div>' +
      '<div class="pdf-folha"><div class="faixa"></div><h4>Relatório mensal · novembro</h4><p>Empresa de demonstração</p>' +
      '<div class="mini"><div>Faturamento<b>' + mil(D.fat[n]) + '</b></div><div>Meta<b>' + fmt(pctMeta, 1) + '%</b></div><div>Margem<b>' + fmt(D.margem[n], 1) + '%</b></div></div>' +
      '<b>Resumo do mês</b><ol><li>Faturamento ' + KPI[0].d.t + ' sobre outubro, o melhor mês do ano.</li><li>O site já responde por 27% das vendas.</li><li>Atenção: queda forte no dia 24, já explicada.</li></ol><span class="selo">Página 1</span></div></div>';
  }
  var CENAS = [
    { t: 'Os números que importam, logo na primeira tela', h: 'Indicadores do mês', s: 'comparado com outubro',
      p: 'Faturamento, pedidos, ticket médio, margem, clientes e meta. Cada número mostra se subiu ou caiu em relação ao mês anterior, e a linha pequena ao lado mostra como ele andou no ano.',
      l: ['Verde quando melhora, vermelho quando piora', 'Comparação feita automaticamente', 'Você escolhe quais números acompanhar'],
      c: function (f) { f.innerHTML = '<div class="kpis-mini">' + KPI.map(kpiHtml).join('') + metaHtml().replace('kpi-card kpi-meta', 'kpi-card kpi-meta') + '</div>'; f.querySelectorAll('.barra-meta i').forEach(function (i) { i.style.width = i.getAttribute('data-w') + '%'; }); } },
    { t: 'O ano inteiro em um só gráfico', h: 'Faturamento x meta', s: 'R$ mil por mês',
      p: 'As barras mostram quanto a empresa vendeu em cada mês. A linha tracejada é a meta. Em poucos segundos você vê em quais meses a meta foi batida e em quais ficou para trás.',
      l: ['Passe o mouse para ver o valor e o % da meta', 'Meses abaixo da meta ficam evidentes', 'Base segura para planejar o próximo trimestre'], g: 'receitaMeta' },
    { t: 'Quanto cada canal vende, mês a mês', h: 'Vendas por canal', s: 'R$ mil por mês',
      p: 'As faixas empilhadas mostram o total vendido e quanto veio da loja física, do site, do marketplace e do WhatsApp. Fica claro qual canal está crescendo mais rápido.',
      l: ['Mostra onde vale investir em divulgação', 'Revela canais que estão perdendo força', 'Junta dados de sistemas diferentes em um lugar'], g: 'canaisArea' },
    { t: 'Vender muito nem sempre é lucrar muito', h: 'Categorias e margem', s: 'novembro',
      p: 'Cada categoria aparece com o quanto vendeu e com a margem de lucro ao lado. Assim você enxerga, por exemplo, que Beleza vende menos que Informática, mas deixa quase o dobro de lucro por real vendido.',
      l: ['Ajuda a definir promoções sem perder lucro', 'Mostra onde negociar melhor com fornecedores', 'Ordenado do maior para o menor'], g: 'categorias' },
    { t: 'Os dias e horários em que mais se vende', h: 'Pedidos por dia e horário', s: 'média de novembro',
      p: 'Quanto mais escuro o quadrado, mais pedidos naquele dia e horário. Nesta empresa, sexta e sábado à tarde concentram o maior movimento.',
      l: ['Escala da equipe nos horários de pico', 'Melhor hora para anúncios e promoções', 'Atendimento reforçado quando é preciso'], calor: 1 },
    { t: 'Onde estão os seus clientes', h: 'Clientes por estado', s: 'clientes ativos',
      p: 'O mapa mostra a concentração de clientes em cada estado: quanto mais forte o azul, mais clientes. Ao lado, os estados que mais pesam no resultado.',
      l: ['Planeja entregas, frete e estoque por região', 'Aponta regiões com espaço para crescer', 'Atualiza sozinho a cada nova venda'], uf: 1 },
    { t: 'O painel avisa quando algo sai do normal', h: 'Vendas por dia', s: 'novembro',
      p: 'A linha azul é a média dos últimos 7 dias. Quando um dia fica muito abaixo do esperado, a barra fica vermelha e você recebe um aviso, antes que o problema cresça.',
      l: ['Aviso por e-mail ou WhatsApp', 'Você define o que é “fora do normal”', 'Menos tempo procurando, mais tempo resolvendo'], g: 'alerta' },
    { t: 'Todo mês, um relatório pronto para enviar', h: 'Relatório em PDF', s: 'gerado automaticamente',
      p: 'O mesmo painel vira um PDF com os principais números e um resumo escrito em linguagem simples. Pronto para a reunião, para os sócios ou para a diretoria.',
      l: ['Enviado sozinho no dia que você escolher', 'Com a identidade visual da sua empresa', 'Histórico guardado mês a mês'], pdf: 1 }
  ];
  var N = CENAS.length, PASSO = 360 / N, R = Math.round(300 / Math.tan(Math.PI / N)) + 40;
  var giro = $('anel-giro'), faces = [], graficos = [], atual = -1;
  CENAS.forEach(function (c, i) {
    var f = document.createElement('div'); f.className = 'face';
    f.style.transform = 'rotateY(' + (i * PASSO) + 'deg) translateZ(' + R + 'px)';
    f.innerHTML = '<header><h3>' + c.h + '</h3><small>' + c.s + '</small></header><div class="conteudo"></div>';
    giro.appendChild(f); faces.push(f);
    var box = f.querySelector('.conteudo');
    if (c.g) { box.innerHTML = '<div class="g-area"><canvas></canvas></div>'; graficos[i] = G[c.g](box.querySelector('canvas')); }
    else if (c.calor) { box.style.paddingTop = '8px'; G.calor(box); box.querySelectorAll('.pd-calor i').forEach(function (x) { x.style.height = '36px'; }); }
    else if (c.uf) { box.innerHTML = mapaUF(); }
    else if (c.pdf) { box.innerHTML = pdfHtml(); graficos[i] = G.canaisRosca($('f-pdf2')); if (graficos[i]) { graficos[i].options.plugins.legend.display = false; graficos[i].$centro = null; graficos[i].update('none'); } }
    else c.c(box);
  });
  var pontos = $('apres-pontos');
  CENAS.forEach(function (c, i) { var b = document.createElement('button'); b.type = 'button'; b.setAttribute('aria-label', c.h); b.onclick = function () { irPara(i); }; pontos.appendChild(b); });

  function mostra(i) {
    if (i === atual) return;
    var primeira = atual < 0; atual = i;
    giro.style.transform = 'translateZ(' + (-R) + 'px) rotateY(' + (-i * PASSO) + 'deg)';
    faces.forEach(function (f, k) {
      var dist = Math.min(Math.abs(k - i), N - Math.abs(k - i));
      var prox = (k - i + N) % N === 1;
      f.style.opacity = dist === 0 ? 1 : prox ? .3 : 0;
      f.style.filter = dist === 0 ? 'none' : 'blur(1px)';
      f.style.pointerEvents = dist === 0 ? 'auto' : 'none';
    });
    [].forEach.call(pontos.children, function (b, k) { b.classList.toggle('on', k === i); });
    var troca = $('apres-troca'), c = CENAS[i];
    function escreve() {
      $('apres-passo').textContent = (i + 1) + ' de ' + N + ' · ' + c.h;
      $('apres-titulo').textContent = c.t; $('apres-texto').textContent = c.p;
      $('apres-lista').innerHTML = c.l.map(function (x) { return '<li>' + x + '</li>'; }).join('');
      troca.classList.remove('sai');
    }
    if (primeira || reduz) escreve(); else { troca.classList.add('sai'); setTimeout(escreve, 260); }
    if (graficos[i] && !primeira) { graficos[i].reset(); graficos[i].update(); }
  }

  var sec = $('graficos'), trilho = sec.querySelector('.apres-trilho'), hh = 76;
  function medidas() {
    var h = document.querySelector('.st-header'); hh = h ? h.offsetHeight : 76;
    sec.style.setProperty('--hh', hh + 'px');
    trilho.style.height = 'calc(' + (N * 65) + 'vh + 100vh)';
    var cena = sec.querySelector('.apres-cena'), w = cena.clientWidth, alt = cena.clientHeight;
    var esc = innerWidth <= 860 ? Math.min(1, (Math.min(w, innerWidth - 32)) / 600, Math.max(.4, (alt - 10) / 410)) : Math.min(1.12, (w - 20) / 640, (alt - 60) / 430);
    $('anel').style.setProperty('--esc', esc.toFixed(3));
    if (innerWidth > 860) $('anel').style.transform = 'scale3d(' + esc.toFixed(3) + ',' + esc.toFixed(3) + ',' + esc.toFixed(3) + ')';
    else $('anel').style.transform = '';
  }
  function rola() {
    var r = trilho.getBoundingClientRect(), total = trilho.offsetHeight - (innerHeight - hh);
    var p = Math.min(.9999, Math.max(0, (hh - r.top) / Math.max(1, total)));
    mostra(Math.floor(p * N));
  }
  function irPara(i) {
    var total = trilho.offsetHeight - (innerHeight - hh), topo = trilho.getBoundingClientRect().top + scrollY - hh;
    scrollTo({ top: topo + (i + .5) / N * total, behavior: reduz ? 'auto' : 'smooth' });
  }
  medidas(); mostra(0); rola();
  addEventListener('scroll', rola, { passive: true });
  addEventListener('resize', function () { medidas(); rola(); });
  /* o cabeçalho chega depois (componente); remede quando aparecer */
  var tentativas = 0, t = setInterval(function () { medidas(); if (document.querySelector('.st-header') || ++tentativas > 20) clearInterval(t); }, 250);
})();
