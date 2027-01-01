// Santana Tech — efeitos 3D e animações de entrada
(function () {
  'use strict';

  var reduz = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  var mouseFino = window.matchMedia && window.matchMedia('(hover: hover) and (pointer: fine)').matches;

  // Cena 3D do topo acompanha o mouse
  var cena = document.querySelector('.cena-inner');
  var topo = document.querySelector('.topo');
  if (cena && topo && !reduz && mouseFino) {
    topo.addEventListener('mousemove', function (e) {
      var r = topo.getBoundingClientRect();
      var x = (e.clientX - r.left) / r.width - 0.5;
      var y = (e.clientY - r.top) / r.height - 0.5;
      cena.style.transform = 'rotateX(' + (8 - y * 10).toFixed(2) + 'deg) rotateY(' + (-14 + x * 16).toFixed(2) + 'deg)';
    });
    topo.addEventListener('mouseleave', function () {
      cena.style.transform = '';
    });
  }

  // Cartões inclinam levemente com o mouse
  if (!reduz && mouseFino) {
    document.querySelectorAll('[data-tilt]').forEach(function (el) {
      var forca = parseFloat(el.getAttribute('data-tilt')) || 4;
      el.addEventListener('mousemove', function (e) {
        var r = el.getBoundingClientRect();
        var x = (e.clientX - r.left) / r.width - 0.5;
        var y = (e.clientY - r.top) / r.height - 0.5;
        el.style.transform = 'translateY(-4px) rotateX(' + (-y * forca).toFixed(2) + 'deg) rotateY(' + (x * forca).toFixed(2) + 'deg)';
      });
      el.addEventListener('mouseleave', function () {
        el.style.transform = '';
      });
    });
  }

  // Elementos aparecem ao rolar a página
  var itens = document.querySelectorAll('.revela');
  if (!('IntersectionObserver' in window) || reduz) {
    return;
  }
  // só esconde o que ainda está abaixo da tela; o resto aparece normalmente
  var alturaTela = window.innerHeight;
  itens.forEach(function (el) {
    if (el.getBoundingClientRect().top < alturaTela) { el.classList.add('visivel'); }
  });
  document.documentElement.classList.add('js-anima');
  // garantia: tudo visível em no máximo 4 segundos
  setTimeout(function () { itens.forEach(function (el) { el.classList.add('visivel'); }); }, 4000);
  var obs = new IntersectionObserver(function (entradas) {
    entradas.forEach(function (en) {
      if (en.isIntersecting) {
        en.target.classList.add('visivel');
        obs.unobserve(en.target);
      }
    });
  }, { threshold: 0.12, rootMargin: '0px 0px -40px 0px' });
  itens.forEach(function (el, i) {
    el.style.transitionDelay = (Math.min(i % 6, 5) * 70) + 'ms';
    obs.observe(el);
  });
})();
