/* ==========================================================================
   Portfolio Deep-Dive Reader Interactivity
   Category filter chips, URL query support, and sticky TOC rail scroll-spy.
   ========================================================================== */

(function () {
  'use strict';

  function initPortfolioReader() {
    var filterChips = Array.prototype.slice.call(
      document.querySelectorAll('[data-filter-chip]')
    );
    var caseCards = Array.prototype.slice.call(
      document.querySelectorAll('[data-case-card]')
    );
    var tocItems = Array.prototype.slice.call(
      document.querySelectorAll('[data-toc-item]')
    );
    var countEl = document.getElementById('portfolio-count');

    if (!filterChips.length || !caseCards.length) return;

    function applyFilter(filterKey, track) {
      var visibleCount = 0;

      filterChips.forEach(function (chip) {
        var active = chip.getAttribute('data-filter-chip') === filterKey;
        chip.setAttribute('aria-pressed', String(active));
        chip.classList.toggle('is-selected', active);
      });

      caseCards.forEach(function (card) {
        var categories = (card.getAttribute('data-categories') || '').split(/\s+/);
        var show = filterKey === 'all' || categories.indexOf(filterKey) !== -1;
        card.classList.toggle('is-hidden', !show);
        if (show) visibleCount++;
      });

      tocItems.forEach(function (item) {
        var categories = (item.getAttribute('data-categories') || '').split(/\s+/);
        var show = filterKey === 'all' || categories.indexOf(filterKey) !== -1;
        item.classList.toggle('is-hidden', !show);
      });

      if (countEl) {
        countEl.textContent =
          'Showing ' +
          visibleCount +
          ' of ' +
          caseCards.length +
          ' case studies';
      }

      if (track && typeof window.emTrack === 'function') {
        window.emTrack('case_study_filter', {
          event_category: 'portfolio',
          filter_key: filterKey,
          visible_count: visibleCount
        });
      }
    }

    filterChips.forEach(function (chip) {
      chip.addEventListener('click', function () {
        applyFilter(chip.getAttribute('data-filter-chip'), true);
      });
    });

    // Support URL query ?filter=ai-cloud
    var params = new URLSearchParams(window.location.search);
    var initialFilter = params.get('filter') || 'all';
    var validKeys = filterChips.map(function (c) {
      return c.getAttribute('data-filter-chip');
    });
    if (validKeys.indexOf(initialFilter) === -1) {
      initialFilter = 'all';
    }
    applyFilter(initialFilter, false);

    // Sticky TOC scroll-spy
    if ('IntersectionObserver' in window) {
      var tocLinks = document.querySelectorAll('.toc-rail__link');

      function setActiveToc(id) {
        tocLinks.forEach(function (link) {
          var isMatch = link.getAttribute('href') === '#' + id;
          link.classList.toggle('is-active', isMatch);
          if (isMatch) {
            link.setAttribute('aria-current', 'true');
          } else {
            link.removeAttribute('aria-current');
          }
        });
      }

      var observer = new IntersectionObserver(
        function (entries) {
          entries.forEach(function (entry) {
            if (entry.isIntersecting && !entry.target.classList.contains('is-hidden')) {
              setActiveToc(entry.target.id);
            }
          });
        },
        { rootMargin: '-20% 0px -65% 0px', threshold: 0 }
      );

      caseCards.forEach(function (card) {
        observer.observe(card);
      });
    }
  }

  document.addEventListener('DOMContentLoaded', initPortfolioReader);
})();
