// ==========================================================
// GOOGLE ANALYTICS 4
// ==========================================================

window.dataLayer = window.dataLayer || [];

function gtag() {
  window.dataLayer.push(arguments);
}

if (/(^|\.)santanatechsp\.com\.br$/i.test(window.location.hostname)) {
  gtag('js', new Date());

gtag('config', 'G-P7N78K08HX', {
  send_page_view: true
});

const googleAnalyticsScript = document.createElement('script');

googleAnalyticsScript.async = true;

googleAnalyticsScript.src =
  'https://www.googletagmanager.com/gtag/js?id=G-P7N78K08HX';

document.head.appendChild(googleAnalyticsScript);
}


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
