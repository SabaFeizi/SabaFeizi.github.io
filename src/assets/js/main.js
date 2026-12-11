'use strict';

/**
 * Site behaviour. Rewritten from the vCard template script:
 * - tabs are keyed on data attributes (not link text / index order)
 * - hash routing so refresh, back/forward and links work
 * - no innerHTML: all content is rendered at build time
 */

(function () {

  /* ---------- clickjacking guard ----------
     GitHub Pages cannot send X-Frame-Options / frame-ancestors, so the site
     refuses to be displayed inside another page's frame. */
  if (window.top !== window.self) {
    document.documentElement.hidden = true;
    return;
  }

  const themeButton = document.querySelector('[data-theme-cycle]');
  const themeStatus = document.querySelector('[data-theme-status]');
  const colorPreference = window.matchMedia('(prefers-color-scheme: dark)');
  const themeKey = 'saba-site-theme';
  const themes = [
    { id: 'dark', label: 'Dark' },
    { id: 'night', label: 'Night' },
    { id: 'system', label: 'System' },
    { id: 'light', label: 'Light' },
  ];
  let themeIndex = 0;

  try {
    const savedTheme = localStorage.getItem(themeKey);
    const savedIndex = themes.findIndex(({ id }) => id === savedTheme);
    if (savedIndex !== -1) themeIndex = savedIndex;
  } catch {
    // The file preview can run without persistent storage.
  }

  const nextThemeIndex = () => (themeIndex + 1) % themes.length;
  const applyTheme = () => {
    const { id, label } = themes[themeIndex];
    document.documentElement.dataset.theme =
      id === 'system' ? (colorPreference.matches ? 'dark' : 'light') : id;
    if (themeButton) {
      const description = `Theme: ${label}. Switch to ${themes[nextThemeIndex()].label}.`;
      themeButton.dataset.themeChoice = id;
      themeButton.setAttribute('aria-label', description);
      themeButton.title = description;
    }
  };
  applyTheme();
  colorPreference.addEventListener('change', applyTheme);

  if (themeButton) {
    themeButton.addEventListener('click', () => {
      themeIndex = nextThemeIndex();
      applyTheme();
      const { id, label } = themes[themeIndex];
      if (themeStatus) themeStatus.textContent = `${label} theme selected.`;
      try {
        localStorage.setItem(themeKey, id);
      } catch {
        // Theme changes still apply to the current page.
      }
    });
  }

  /* ---------- sidebar "Show Contacts" toggle (mobile / tablet) ---------- */

  const sidebar = document.querySelector('[data-sidebar]');
  const sidebarBtn = document.querySelector('[data-sidebar-btn]');

  if (sidebar && sidebarBtn) {
    sidebarBtn.addEventListener('click', function () {
      const open = sidebar.classList.toggle('active');
      // aria-expanded carries the state; the name stays "Show contacts" to match the visible label.
      sidebarBtn.setAttribute('aria-expanded', String(open));
    });
  }


  /* ---------- tab navigation with hash routing ---------- */

  const navLinks = document.querySelectorAll('[data-nav-link]');
  const pages = document.querySelectorAll('article[data-page]');
  const pageIds = Array.from(pages, (p) => p.dataset.page);
  const cvSections = new Set(['experience', 'projects', 'teaching', 'service']);

  const currentPage = () => document.querySelector('article[data-page].active')?.dataset.page;
  const baseTitle = document.title;

  function showPage(id, { focus = false } = {}) {
    if (!pageIds.includes(id)) return;

    // a certificate dialog must not stay open over a hidden tab
    document.querySelectorAll('dialog[open]').forEach((dialog) => dialog.close());

    const changed = id !== currentPage();

    pages.forEach((page) => page.classList.toggle('active', page.dataset.page === id));

    const navId = cvSections.has(id) ? 'resume' : id;
    navLinks.forEach((link) => {
      const active = link.dataset.navLink === navId;
      link.classList.toggle('active', active);
      if (active) link.setAttribute('aria-current', id === navId ? 'page' : 'location');
      else link.removeAttribute('aria-current');
    });

    const heading = document.querySelector(`article[data-page="${id}"] .article-title`);
    document.title = id === pageIds[0] || !heading ? baseTitle : `${heading.textContent.trim()} — ${baseTitle}`;

    if (changed) window.scrollTo(0, 0);

    // Move focus to the new tab's heading so screen readers announce the new content.
    // The heading has tabindex="-1" and no visible focus ring, so nothing changes visually.
    if (focus && heading) heading.focus({ preventScroll: true });
  }

  function navigateTo(id) {
    if (location.hash !== `#${id}`) {
      try {
        history.pushState(null, '', `#${id}`);
      } catch {
        location.hash = id;
      }
    }
    showPage(id, { focus: true });
    window.scrollTo(0, 0);
  }

  if (pages.length) {
    document.querySelectorAll('[data-nav-link], [data-section-link]').forEach((link) => {
      link.addEventListener('click', (event) => {
        if (event.ctrlKey || event.metaKey || event.shiftKey || event.altKey) return;
        event.preventDefault();
        navigateTo(link.dataset.navLink || link.dataset.sectionLink);
      });
    });

    // Only tab hashes switch tabs; other fragments (e.g. the skip link "#content") are left alone.
    const routeFromHash = ({ focus = true } = {}) => {
      const hash = location.hash.slice(1);
      const id = hash === 'cv' ? 'resume' : hash || pageIds[0];
      showPage(id, { focus: focus && id !== currentPage() });
    };

    window.addEventListener('popstate', () => routeFromHash());

    if (location.hash) routeFromHash({ focus: false });
  }

  /* ---------- site search ---------- */

  const search = document.querySelector('#site-search');
  const searchOpen = document.querySelector('[data-search-open]');

  if (search && searchOpen) {
    const query = search.querySelector('input');
    const results = [...search.querySelectorAll('.search-results li')];
    const empty = search.querySelector('.search-empty');

    const filterResults = () => {
      const words = query.value.trim().toLowerCase().split(/\s+/);
      results.forEach((result) => {
        const label = result.textContent.trim().toLowerCase();
        result.hidden = !words.every((word) => label.includes(word));
      });
      empty.hidden = results.some((result) => !result.hidden);
    };

    const openSearch = () => {
      if (!search.open && !document.querySelector('dialog[open]')) {
        query.value = '';
        filterResults();
        search.showModal();
      }
      if (search.open) query.focus();
    };

    searchOpen.addEventListener('click', openSearch);
    search.querySelector('[data-search-close]').addEventListener('click', () => search.close());
    query.addEventListener('input', filterResults);
    query.addEventListener('keydown', (event) => {
      if (event.key === 'Enter') results.find((result) => !result.hidden)?.querySelector('a').click();
    });
    document.addEventListener('keydown', (event) => {
      if ((event.ctrlKey || event.metaKey) && event.key.toLowerCase() === 'k') {
        event.preventDefault();
        openSearch();
      }
    });
    if (pages.length) {
      search.querySelectorAll('[data-search-section]').forEach((link) => {
        link.addEventListener('click', (event) => {
          if (event.ctrlKey || event.metaKey || event.shiftKey || event.altKey) return;
          event.preventDefault();
          search.close();
          navigateTo(link.dataset.searchSection);
        });
      });
    }
  }

  const copyStatus = document.querySelector('[data-copy-status]');

  document.querySelectorAll('[data-copy-contact]').forEach((button) => {
    button.addEventListener('click', async () => {
      const visibleValue = button.closest('.contact-card').querySelector('[data-contact-value]');
      const value = button.dataset.copyValue || visibleValue.textContent.trim();
      try {
        await navigator.clipboard.writeText(value);
        copyStatus.textContent = 'Copied to clipboard.';
      } catch {
        const range = document.createRange();
        range.selectNodeContents(visibleValue);
        const selection = window.getSelection();
        selection.removeAllRanges();
        selection.addRange(range);
        copyStatus.textContent = 'Address selected. Press Ctrl+C or Command+C to copy.';
      }
    });
  });

  /* ---------- certificate filter (buttons on desktop, select on mobile) ---------- */

  const filterRoot = document.querySelector('[data-filter-root]');

  if (filterRoot) {
    const items = filterRoot.querySelectorAll('[data-filter-item]');
    const buttons = filterRoot.querySelectorAll('[data-filter-btn]');
    const select = filterRoot.querySelector('[data-filter-select]');
    const status = filterRoot.querySelector('[data-filter-status]');

    const applyFilter = function (value) {
      items.forEach((item) => {
        item.classList.toggle('active', value === 'all' || item.dataset.category === value);
      });
      buttons.forEach((btn) => {
        const active = btn.dataset.filterBtn === value;
        btn.classList.toggle('active', active);
        btn.setAttribute('aria-pressed', String(active));
      });
      if (select && select.value !== value) select.value = value;
      if (status) {
        const shown = filterRoot.querySelectorAll('[data-filter-item].active').length;
        status.textContent = `${shown} certificate${shown === 1 ? '' : 's'} shown`;
      }
    };

    buttons.forEach((btn) => btn.addEventListener('click', () => applyFilter(btn.dataset.filterBtn)));
    if (select) select.addEventListener('change', () => applyFilter(select.value));
  }


  /* ---------- certificate dialogs ---------- */

  document.querySelectorAll('[data-dialog-open]').forEach((trigger) => {
    const dialog = document.getElementById(trigger.dataset.dialogOpen);
    if (!dialog || typeof dialog.showModal !== 'function') return;

    trigger.addEventListener('click', () => dialog.showModal());

    dialog.querySelectorAll('[data-dialog-close]').forEach((btn) =>
      btn.addEventListener('click', () => dialog.close()),
    );

    // close when clicking the backdrop (outside the dialog box)
    dialog.addEventListener('click', (event) => {
      if (event.target === dialog) dialog.close();
    });

    // Return focus to the card that opened it — unless its tab was hidden meanwhile
    // (e.g. Back was pressed); then focus is already on the new tab's heading.
    dialog.addEventListener('close', () => {
      if (trigger.offsetParent) trigger.focus();
    });
  });

})();
