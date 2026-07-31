/* Borehole log rail: scrolling the page drills the hole.
   - drill bit position  = document scroll progress
   - depth readout       = progress mapped onto 0.0 – 48.0 m (12 m per stratum)
   - active stratum      = whichever domain band is on screen           */

(function () {
  'use strict';

  var bit    = document.getElementById('logBit');
  var depth  = document.getElementById('logDepth');
  var strata = Array.prototype.slice.call(document.querySelectorAll('.stratum'));
  var bands  = ['geo', 'opt', 'plat', 'ai'].map(function (id) { return document.getElementById(id); });

  var TOTAL_DEPTH = 48;
  var ticking = false;

  function progress() {
    var max = document.documentElement.scrollHeight - window.innerHeight;
    if (max <= 0) return 0;
    return Math.min(1, Math.max(0, window.scrollY / max));
  }

  function render() {
    ticking = false;
    var p = progress();

    if (bit) {
      var track = bit.parentElement.clientHeight;
      bit.style.transform = 'translateY(' + (p * (track - 2)).toFixed(1) + 'px)';
    }
    if (depth) {
      depth.firstChild.nodeValue = (p * TOTAL_DEPTH).toFixed(1);
    }
  }

  function onScroll() {
    if (!ticking) { ticking = true; requestAnimationFrame(render); }
  }

  window.addEventListener('scroll', onScroll, { passive: true });
  window.addEventListener('resize', render);
  render();

  /* light up the stratum for the band currently in view */
  if ('IntersectionObserver' in window) {
    var seen = new Map();
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (e) { seen.set(e.target, e.intersectionRatio); });

      var best = null, bestRatio = 0;
      seen.forEach(function (ratio, el) {
        if (ratio > bestRatio) { bestRatio = ratio; best = el; }
      });

      strata.forEach(function (s, i) {
        s.classList.toggle('on', best !== null && bands[i] === best);
      });
    }, { threshold: [0, 0.15, 0.35, 0.6, 0.9], rootMargin: '-15% 0px -25% 0px' });

    bands.forEach(function (b) { if (b) io.observe(b); });
  }

  /* reveal cards on first approach — one pass, no loop */
  var reveal = document.querySelectorAll('.card, .legend li');
  if ('IntersectionObserver' in window &&
      !window.matchMedia('(prefers-reduced-motion: reduce)').matches) {

    /* class-only, so the hover transitions declared in CSS stay intact */
    Array.prototype.forEach.call(reveal, function (el) { el.classList.add('pre'); });

    var ro = new IntersectionObserver(function (entries) {
      entries.forEach(function (e) {
        if (!e.isIntersecting) return;
        e.target.classList.remove('pre');
        ro.unobserve(e.target);
      });
    }, { threshold: 0.12, rootMargin: '0px 0px -8% 0px' });

    Array.prototype.forEach.call(reveal, function (el) { ro.observe(el); });
  }
})();
