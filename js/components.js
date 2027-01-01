// ==========================================================
// GOOGLE ANALYTICS 4 — carregado SOMENTE após consentimento (LGPD)
// ==========================================================
(function () {
  'use strict';

  var GA_ID = 'G-P7N78K08HX';
  var KEY = 'st-consent';
  var onProd = /(^|\.)santanatechsp\.com\.br$/i.test(window.location.hostname);

  window.dataLayer = window.dataLayer || [];
  window.gtag = function () { window.dataLayer.push(arguments); };

  function loadGA() {
    if (window.__stGaLoaded || !onProd) { return; }
    window.__stGaLoaded = true;
    gtag('js', new Date());
    gtag('config', GA_ID, { anonymize_ip: true, send_page_view: true });
    var s = document.createElement('script');
    s.async = true;
    s.src = 'https://www.googletagmanager.com/gtag/js?id=' + GA_ID;
    document.head.appendChild(s);
  }

  function injectStyle() {
    if (document.getElementById('st-consent-style')) { return; }
    var st = document.createElement('style');
    st.id = 'st-consent-style';
    st.textContent = '#st-cookie{position:fixed;left:16px;right:16px;bottom:16px;z-index:9999;max-width:720px;margin:0 auto;background:#fff;border:1px solid #e7eef2;border-radius:14px;box-shadow:0 20px 60px rgba(12,27,36,.18);padding:18px 20px;font-family:Arial,Helvetica,sans-serif;color:#2b3840;display:flex;flex-wrap:wrap;gap:12px;align-items:center}#st-cookie p{margin:0;flex:1 1 300px;font-size:14px;line-height:1.55}#st-cookie a{color:#0077a3}#st-cookie .st-ck-acts{display:flex;gap:10px;flex:0 0 auto}#st-cookie button{font-family:inherit;font-weight:700;font-size:14px;border-radius:10px;padding:11px 18px;cursor:pointer;border:1px solid transparent}#st-cookie .ck-ok{background:linear-gradient(120deg,#00b4e6,#0098c8);color:#fff}#st-cookie .ck-no{background:#fff;border-color:#e7eef2;color:#2b3840}#st-cookie button:focus-visible,#st-cookie a:focus-visible{outline:3px solid rgba(0,152,200,.55);outline-offset:2px}@media(max-width:560px){#st-cookie .st-ck-acts{flex:1 1 100%}#st-cookie button{flex:1}}';
    document.head.appendChild(st);
  }

  function hideBanner() { var b = document.getElementById('st-cookie'); if (b) { b.remove(); } }

  function showBanner() {
    if (document.getElementById('st-cookie')) { return; }
    injectStyle();
    var bar = document.createElement('div');
    bar.id = 'st-cookie';
    bar.setAttribute('role', 'dialog');
    bar.setAttribute('aria-label', 'Aviso de cookies');
    bar.innerHTML = '<p>Usamos cookies essenciais e, com a sua autorização, cookies de análise para melhorar o site. Veja a <a href="/politica-de-privacidade/">Política de Privacidade</a>.</p><div class="st-ck-acts"><button type="button" class="ck-no">Recusar</button><button type="button" class="ck-ok">Aceitar</button></div>';
    document.body.appendChild(bar);
    bar.querySelector('.ck-ok').addEventListener('click', function () { try { localStorage.setItem(KEY, 'accepted'); } catch (e) {} loadGA(); hideBanner(); });
    bar.querySelector('.ck-no').addEventListener('click', function () { try { localStorage.setItem(KEY, 'rejected'); } catch (e) {} hideBanner(); });
  }

  // permite reabrir o aviso pelo link "Preferências de cookies" no rodapé
  window.stCookiePrefs = function () { try { localStorage.removeItem(KEY); } catch (e) {} showBanner(); };

  var choice = null;
  try { choice = localStorage.getItem(KEY); } catch (e) {}
  if (choice === 'accepted') {
    loadGA();
  } else if (choice !== 'rejected') {
    if (document.readyState === 'loading') {
      document.addEventListener('DOMContentLoaded', showBanner);
    } else {
      showBanner();
    }
  }
})();


// ==========================================================
// COMPONENTES GLOBAIS
// ==========================================================

(function () {
  'use strict';

  async function loadComponent(selector, url) {
    const element = document.querySelector(selector);

    if (!element) {
      return;
    }

    try {
      const response = await fetch(url, {
        cache: 'no-cache'
      });

      if (!response.ok) {
        throw new Error(
          'Erro HTTP ' + response.status + ' ao carregar ' + url
        );
      }

      element.innerHTML = await response.text();
    } catch (error) {
      console.error(
        'Não foi possível carregar o componente:',
        error
      );

      element.innerHTML = `
        <div class="component-load-error">
          Não foi possível carregar esta parte da página.
        </div>
      `;
    }
  }

  function initializeMobileMenu() {
    const toggle = document.getElementById(
      'globalMenuToggle'
    );

    const menu = document.getElementById(
      'globalMobileMenu'
    );

    if (!toggle || !menu) {
      return;
    }

    function closeMenu() {
      toggle.setAttribute(
        'aria-expanded',
        'false'
      );

      menu.hidden = true;

      document.body.classList.remove(
        'menu-open'
      );
    }

    toggle.addEventListener(
      'click',
      function () {
        const isOpen =
          toggle.getAttribute(
            'aria-expanded'
          ) === 'true';

        toggle.setAttribute(
          'aria-expanded',
          String(!isOpen)
        );

        menu.hidden = isOpen;

        document.body.classList.toggle(
          'menu-open',
          !isOpen
        );
      }
    );

    menu
      .querySelectorAll('a')
      .forEach(function (link) {
        link.addEventListener(
          'click',
          closeMenu
        );
      });
  }

  function initializeServicesMenu() {
    const wrap = document.getElementById('stServicos');
    const btn = document.getElementById('stServicosBtn');

    if (!wrap || !btn) {
      return;
    }

    function setOpen(open) {
      wrap.classList.toggle('aberto', open);
      btn.setAttribute('aria-expanded', String(open));
    }

    btn.addEventListener('click', function (event) {
      event.stopPropagation();
      setOpen(!wrap.classList.contains('aberto'));
    });

    document.addEventListener('click', function (event) {
      if (!wrap.contains(event.target)) {
        setOpen(false);
      }
    });

    document.addEventListener('keydown', function (event) {
      if (event.key === 'Escape') {
        setOpen(false);
      }
    });
  }

  function markCurrentPage() {
    let currentPath =
      window.location.pathname;

    if (!currentPath.endsWith('/')) {
      currentPath += '/';
    }

    document
      .querySelectorAll('[data-nav]')
      .forEach(function (link) {
        const linkPath =
          link.getAttribute('data-nav');

        if (linkPath === currentPath) {
          link.classList.add('active');

          link.setAttribute(
            'aria-current',
            'page'
          );
        }
      });
  }

  function updateCurrentYear() {
    document
      .querySelectorAll(
        '[data-current-year]'
      )
      .forEach(function (element) {
        element.textContent =
          String(
            new Date().getFullYear()
          );
      });
  }

  async function initializeComponents() {
    await Promise.all([
      loadComponent(
        '#site-header',
        '/components/header.html'
      ),

      loadComponent(
        '#site-footer',
        '/components/footer.html'
      )
    ]);

    initializeMobileMenu();
    initializeServicesMenu();
    markCurrentPage();
    updateCurrentYear();
  }

  if (
    document.readyState === 'loading'
  ) {
    document.addEventListener(
      'DOMContentLoaded',
      initializeComponents
    );
  } else {
    initializeComponents();
  }
})();

// ==========================================================
// ACESSIBILIDADE — contorno de foco visível para teclado (todas as páginas)
// ==========================================================
(function () {
  'use strict';
  if (document.getElementById('st-a11y-style')) { return; }
  var st = document.createElement('style');
  st.id = 'st-a11y-style';
  st.textContent = 'a:focus-visible,button:focus-visible,input:focus-visible,select:focus-visible,textarea:focus-visible,summary:focus-visible,[tabindex]:focus-visible{outline:3px solid rgba(0,152,200,.6)!important;outline-offset:2px;border-radius:4px}';
  (document.head || document.documentElement).appendChild(st);
})();
