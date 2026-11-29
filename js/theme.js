/* ==========================================================================
   Material Design 3 Adaptive Light / Dark Theme Controller
   Respects system preference, persists user choice, updates ARIA state.
   ========================================================================== */

(function () {
  'use strict';

  var STORAGE_KEY = 'em-theme-preference';

  function getPreferredTheme() {
    try {
      var stored = window.localStorage.getItem(STORAGE_KEY);
      if (stored === 'light' || stored === 'dark') {
        return stored;
      }
    } catch (_) {
      // Ignore storage access errors in private browsing
    }
    return window.matchMedia && window.matchMedia('(prefers-color-scheme: dark)').matches
      ? 'dark'
      : 'light';
  }

  function applyTheme(theme) {
    document.documentElement.setAttribute('data-theme', theme);
    var metaTheme = document.querySelector('meta[name="theme-color"]');
    if (metaTheme) {
      metaTheme.setAttribute('content', theme === 'dark' ? '#0f131a' : '#f8fafc');
    }
    syncButtons(theme);
  }

  function syncButtons(theme) {
    var buttons = document.querySelectorAll('[data-theme-toggle]');
    var isDark = theme === 'dark';

    buttons.forEach(function (btn) {
      btn.setAttribute('aria-pressed', String(isDark));
      btn.setAttribute(
        'aria-label',
        isDark ? 'Switch to light mode' : 'Switch to dark mode'
      );
      btn.setAttribute(
        'title',
        isDark ? 'Switch to light mode' : 'Switch to dark mode'
      );

      var icon = btn.querySelector('.material-symbols-rounded');
      if (icon) {
        icon.textContent = isDark ? 'light_mode' : 'dark_mode';
      }
    });
  }

  function toggleTheme() {
    var current = document.documentElement.getAttribute('data-theme') || getPreferredTheme();
    var next = current === 'dark' ? 'light' : 'dark';

    applyTheme(next);

    try {
      window.localStorage.setItem(STORAGE_KEY, next);
    } catch (_) {
      // Ignore storage errors
    }

    if (typeof window.emTrack === 'function') {
      window.emTrack('theme_toggle', {
        event_category: 'preferences',
        theme: next
      });
    }
  }

  // Initialize as early as possible
  applyTheme(getPreferredTheme());

  document.addEventListener('DOMContentLoaded', function () {
    syncButtons(document.documentElement.getAttribute('data-theme') || getPreferredTheme());

    document.querySelectorAll('[data-theme-toggle]').forEach(function (btn) {
      btn.addEventListener('click', toggleTheme);
    });

    // Listen for OS theme changes if the user has not explicitly picked a preference
    if (window.matchMedia) {
      var mq = window.matchMedia('(prefers-color-scheme: dark)');
      var onChange = function (e) {
        try {
          if (!window.localStorage.getItem(STORAGE_KEY)) {
            applyTheme(e.matches ? 'dark' : 'light');
          }
        } catch (_) {
          applyTheme(e.matches ? 'dark' : 'light');
        }
      };
      if (typeof mq.addEventListener === 'function') {
        mq.addEventListener('change', onChange);
      }
    }
  });
})();
