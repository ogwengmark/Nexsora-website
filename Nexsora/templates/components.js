/**
 * Nexsora – Shared UI Components
 * Renders the header (with navigation), footer, and mobile menu toggle
 * for the five main pages: index, explore, join-us, resources, collaboration.
 *
 * Usage:
 *   <div id="nexsora-header"></div>
 *   ...page content...
 *   <div id="nexsora-footer"></div>
 *   <script src="components.js"></script>
 *   <script>NexsoraComponents.init('index.html');</script>
 */

var NexsoraComponents = (function () {
  var NAV_ITEMS = [
    { label: 'Get Started', href: 'index.html' },
    { label: 'Explore', href: 'explore.html' },
    { label: 'Join Us', href: 'join-us.html' },
    { label: 'Resources', href: 'resources.html' },
    { label: 'Collaboration', href: 'collaboration.html' }
  ];

  var EXTRA_LINKS = [
    { label: 'Learn More About Us', href: 'about.html' },
    { label: 'Explore Our Services', href: 'services.html' }
  ];

  function buildHeader(activePage) {
    var navItems = NAV_ITEMS.map(function (item) {
      var cls = item.href === activePage ? ' class="active"' : '';
      return '<li' + cls + '><a href="' + item.href + '">' + item.label + '</a></li>';
    }).join('\n        ');

    var extraLinks = EXTRA_LINKS.map(function (link) {
      return '<a href="' + link.href + '" class="btn">' + link.label + '</a>';
    }).join('\n        ');

    return '<header>\n' +
      '    <a href="index.html" class="logo" aria-label="Nexsora Logo">\n' +
      '      <img src="assets/logo/nexsora-logo.png" alt="Nexsora Logo" />\n' +
      '    </a>\n' +
      '    <nav>\n' +
      '      <ul id="nav-links">\n' +
      '        ' + navItems + '\n' +
      '        ' + extraLinks + '\n' +
      '      </ul>\n' +
      '    </nav>\n' +
      '    <div class="menu-toggle" aria-label="Toggle Menu" role="button" tabindex="0">&#9776;</div>\n' +
      '  </header>';
  }

  function buildFooter() {
    var year = new Date().getFullYear();
    return '<footer>\n' +
      '    &copy; ' + year + ' Nexsora. All rights reserved. | Designed with \u2764\uFE0F by Nexsora Team\n' +
      '  </footer>';
  }

  function initMobileMenu() {
    var menuToggle = document.querySelector('.menu-toggle');
    var navLinks = document.getElementById('nav-links');
    if (!menuToggle || !navLinks) return;

    menuToggle.addEventListener('click', function () {
      navLinks.classList.toggle('open');
    });

    navLinks.querySelectorAll('a').forEach(function (link) {
      link.addEventListener('click', function () {
        navLinks.classList.remove('open');
      });
    });

    menuToggle.addEventListener('keydown', function (e) {
      if (e.key === 'Enter' || e.key === ' ') {
        e.preventDefault();
        navLinks.classList.toggle('open');
      }
    });
  }

  function init(activePage) {
    var headerEl = document.getElementById('nexsora-header');
    var footerEl = document.getElementById('nexsora-footer');

    if (headerEl) {
      headerEl.outerHTML = buildHeader(activePage);
    }
    if (footerEl) {
      footerEl.outerHTML = buildFooter();
    }

    initMobileMenu();
  }

  return { init: init, buildHeader: buildHeader, buildFooter: buildFooter, initMobileMenu: initMobileMenu };
})();
