/* ==========================================================================
   Main Page Interactivity — Audience-Driven "AI-Native TPM" Explorer
   Provides accessible ARIA tab/chip filtering, curated focus spotlights,
   and active section navigation scroll-spy.
   ========================================================================== */

(function () {
  'use strict';

  var AUDIENCE_VIEWS = {
    hiring: {
      announcement: 'Showing highlights for Hiring Managers and Recruiters.',
      cards: [
        {
          tag: 'Google · Cloud Supply Chain & Ops',
          title: '2x+ Delivery Pace on Fleet-Wide Refresh',
          desc: 'Leading global network hardware refresh across multiple data center metros—introducing agile sprints, governance, and executive risk models to double prior-year throughput.',
          linkText: 'Read Google Case Study',
          href: 'portfolio.html#case-google-refresh'
        },
        {
          tag: 'AI-Driven Operations',
          title: 'Multi-Day Ops Cut to Under 20 Minutes',
          desc: 'Built an AI-assisted automation platform (40 reusable agent skills, self-updating dashboards, daily unattended workflow) and published it for whole-team adoption.',
          linkText: 'Explore AI & Automation Lab',
          href: '#ai-lab'
        },
        {
          tag: 'Enterprise Track Record',
          title: '16+ Years Across Google, WSJ, Oracle & IBM',
          desc: 'Google AI Professional Certificate (2026), PMP®, PMI-ACP®, SAFe® 6 RTE—proven from $100M IT financials ($20M savings) to 80-person global mobile programs.',
          linkText: 'Review Career Timeline',
          href: '#experience'
        }
      ],
      emphasizeSection: '#experience'
    },
    ai: {
      announcement: 'Showing highlights for AI Automation and App Building.',
      cards: [
        {
          tag: 'Daily Workflow · AI Antigravity',
          title: 'Daily Automation with Agents & Skills',
          desc: 'Using AI Antigravity every day to build custom Agents and reusable Skills that automate reporting, research synthesis, operational triage, and rapid prototyping.',
          linkText: 'See Daily AI Workflow',
          href: '#ai-antigravity'
        },
        {
          tag: 'Google · Internal AI Platform',
          title: '40 Agent Skills & Unattended Daily Runs',
          desc: 'Engineered self-updating operational dashboards and an agent-assisted workflow that compresses multi-day infrastructure coordination into under 20 minutes.',
          linkText: 'View Platform Details',
          href: '#ai-google-platform'
        },
        {
          tag: 'Personal Android Apps · Kotlin + AI',
          title: 'PulseHIIT & Zazen Bell Mobile Apps',
          desc: 'Shipped two offline Kotlin Android apps using AI-assisted app creation, paired with the full 8-course Google AI Professional Certificate (2026).',
          linkText: 'Inspect Personal Apps',
          href: '#ai-personal-apps'
        }
      ],
      emphasizeSection: '#ai-lab'
    },
    delivery: {
      announcement: 'Showing highlights for Enterprise Delivery and Cloud Infrastructure.',
      cards: [
        {
          tag: 'Global Infrastructure · Google',
          title: 'Multi-Metro Data Center Hardware Refresh',
          desc: 'Coordinating thousands of server migrations across engineering, SRE, capacity planning, and data center operations teams worldwide.',
          linkText: 'Read Case Study',
          href: 'portfolio.html#case-google-refresh'
        },
        {
          tag: 'Cloud & Architecture · WSJ & Oracle',
          title: 'Platform Re-Architecture & ERP Cloud Migration',
          desc: 'Delivered CloudFront/GraphQL web rendering (+5% page views, -10 ppt bounce rate, 30s deploys) and Oracle Supply Chain ERP migration to Public Cloud.',
          linkText: 'Explore Cloud Case Studies',
          href: 'portfolio.html?filter=ai-cloud'
        },
        {
          tag: 'Financial Governance · IBM',
          title: '$100M Portfolio & $20M Cost Reduction',
          desc: 'Directed global CapEx/OpEx budgets across 120 IBM internal applications, automating monthly financial reporting and mitigating $10M in YoY risk.',
          linkText: 'View Financials Case Study',
          href: 'portfolio.html#case-ibm-budget'
        }
      ],
      emphasizeSection: '#experience'
    },
    agile: {
      announcement: 'Showing highlights for Agile Coaching and Organizational Scale.',
      cards: [
        {
          tag: 'Scaled Agile · SAFe® 6 RTE',
          title: 'SAFe Pilot Rollout for Major US Newspaper',
          desc: 'Secured executive sponsorship, trained cross-functional web teams, facilitated PI Planning and ART syncs, and scaled predictable quarterly delivery.',
          linkText: 'Read SAFe Case Study',
          href: 'portfolio.html#case-safe-pilot'
        },
        {
          tag: 'Global Reorg · Dow Jones Mobile',
          title: '80-Person Program Reorg & >50% Fewer Blockers',
          desc: 'Restructured a 5-country mobile organization into business-aligned domains and established release standards across 15+ Wall Street Journal Android releases.',
          linkText: 'Read Mobile Case Study',
          href: 'portfolio.html#case-wsj-mobile'
        },
        {
          tag: 'Community & Mentorship',
          title: 'Office Hours, Playbooks & Substack Writing',
          desc: 'Co-leads weekly cross-team office hours resolving hundreds of operational issues, authored troubleshooting playbooks, and writes Practical Project Management.',
          linkText: 'Read Top Substack Articles',
          href: '#writing'
        }
      ],
      emphasizeSection: '#writing'
    }
  };

  function createSpotlightCard(item) {
    var article = document.createElement('article');
    article.className = 'spotlight-card';

    var tag = document.createElement('span');
    tag.className = 'spotlight-card__tag';
    tag.textContent = item.tag;

    var title = document.createElement('h3');
    title.className = 'spotlight-card__title';
    title.textContent = item.title;

    var desc = document.createElement('p');
    desc.className = 'spotlight-card__desc';
    desc.textContent = item.desc;

    var link = document.createElement('a');
    link.className = 'spotlight-card__link';
    link.href = item.href;
    link.setAttribute('data-track', 'spotlight_click');
    link.setAttribute('data-track-category', 'audience_explorer');
    link.setAttribute('data-track-label', item.title);
    link.innerHTML =
      item.linkText +
      ' <span class="material-symbols-rounded" aria-hidden="true">arrow_forward</span>';

    article.appendChild(tag);
    article.appendChild(title);
    article.appendChild(desc);
    article.appendChild(link);
    return article;
  }

  function initAudienceExplorer() {
    var chips = Array.prototype.slice.call(
      document.querySelectorAll('[data-audience-chip]')
    );
    var panel = document.getElementById('spotlight-panel');
    var liveRegion = document.getElementById('audience-live-status');

    if (!chips.length || !panel) return;

    function selectAudience(key, announce) {
      var data = AUDIENCE_VIEWS[key];
      if (!data) return;

      chips.forEach(function (chip) {
        var isSelected = chip.getAttribute('data-audience-chip') === key;
        chip.setAttribute('aria-selected', String(isSelected));
        chip.setAttribute('tabindex', isSelected ? '0' : '-1');
        chip.classList.toggle('is-selected', isSelected);
      });

      // Re-render panel cleanly with M3 transition
      panel.innerHTML = '';
      panel.style.animation = 'none';
      // Trigger reflow so animation replays subtly
      void panel.offsetWidth;
      panel.style.animation = '';

      data.cards.forEach(function (card) {
        panel.appendChild(createSpotlightCard(card));
      });

      if (announce && liveRegion) {
        liveRegion.textContent = data.announcement;
      }

      if (announce && typeof window.emTrack === 'function') {
        window.emTrack('audience_filter', {
          event_category: 'audience_explorer',
          audience_segment: key
        });
      }
    }

    chips.forEach(function (chip, index) {
      chip.addEventListener('click', function () {
        selectAudience(chip.getAttribute('data-audience-chip'), true);
      });

      chip.addEventListener('keydown', function (e) {
        var nextIndex = null;
        if (e.key === 'ArrowRight') nextIndex = (index + 1) % chips.length;
        if (e.key === 'ArrowLeft') nextIndex = (index - 1 + chips.length) % chips.length;
        if (e.key === 'Home') nextIndex = 0;
        if (e.key === 'End') nextIndex = chips.length - 1;

        if (nextIndex !== null) {
          e.preventDefault();
          var targetChip = chips[nextIndex];
          targetChip.focus();
          selectAudience(targetChip.getAttribute('data-audience-chip'), true);
        }
      });
    });

    // Initial render
    selectAudience('hiring', false);
  }

  function initNavScrollSpy() {
    var sections = Array.prototype.slice.call(
      document.querySelectorAll('section[data-nav-section]')
    );
    if (!sections.length || !('IntersectionObserver' in window)) return;

    var navLinks = document.querySelectorAll('[data-nav-target]');

    function setActive(id) {
      navLinks.forEach(function (link) {
        var isMatch = link.getAttribute('data-nav-target') === id;
        link.classList.toggle('is-active', isMatch);
      });
    }

    var observer = new IntersectionObserver(
      function (entries) {
        entries.forEach(function (entry) {
          if (entry.isIntersecting) {
            setActive(entry.target.getAttribute('data-nav-section'));
          }
        });
      },
      { rootMargin: '-25% 0px -60% 0px', threshold: 0 }
    );

    sections.forEach(function (sec) {
      observer.observe(sec);
    });
  }

  document.addEventListener('DOMContentLoaded', function () {
    initAudienceExplorer();
    initNavScrollSpy();
  });
})();
