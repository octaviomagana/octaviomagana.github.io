/* ==========================================================================
   Structured GA4 Analytics Helper (Measurement ID: G-NBG57VMNVM)
   Safely emits custom events for recruiter journeys, filters, and outbound clicks.
   ========================================================================== */

(function () {
  'use strict';

  function trackEvent(eventName, params) {
    if (typeof window.gtag === 'function') {
      window.gtag('event', eventName, params || {});
    }
  }

  window.emTrack = trackEvent;

  document.addEventListener('DOMContentLoaded', function () {
    // 1. Track clicks on annotated elements ([data-track])
    document.addEventListener('click', function (e) {
      var target = e.target.closest('[data-track]');
      if (!target) return;

      var eventName = target.getAttribute('data-track');
      var label = target.getAttribute('data-track-label') || target.textContent.trim().slice(0, 80);
      var category = target.getAttribute('data-track-category') || 'engagement';
      var href = target.getAttribute('href') || '';

      trackEvent(eventName, {
        event_category: category,
        event_label: label,
        link_url: href
      });
    });

    // 2. Scroll Depth Milestones (25%, 50%, 75%, 100%)
    var milestones = [25, 50, 75, 100];
    var fired = {};
    var ticking = false;

    function checkScrollDepth() {
      var docHeight = document.documentElement.scrollHeight - window.innerHeight;
      if (docHeight <= 0) return;
      var percent = Math.round((window.scrollY / docHeight) * 100);

      for (var i = 0; i < milestones.length; i++) {
        var m = milestones[i];
        if (percent >= m && !fired[m]) {
          fired[m] = true;
          trackEvent('scroll_milestone', {
            event_category: 'engagement',
            percent_scrolled: m,
            page_path: window.location.pathname
          });
        }
      }
      ticking = false;
    }

    window.addEventListener(
      'scroll',
      function () {
        if (!ticking) {
          window.requestAnimationFrame(checkScrollDepth);
          ticking = true;
        }
      },
      { passive: true }
    );
  });
})();
