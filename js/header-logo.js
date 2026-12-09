/* header-logo.js
   Reveals the small navbar logo after the visitor scrolls past the hero.
   Works with the CSS rule: body.header-docked .nav-brand { opacity: 1; } */
(function () {
  function update() {
    var hero = document.querySelector('.hero-area');
    var threshold = hero ? hero.offsetHeight * 0.5 : 150;
    var y = window.pageYOffset || document.documentElement.scrollTop || 0;
    if (y > threshold) {
      document.body.classList.add('header-docked');
    } else {
      document.body.classList.remove('header-docked');
    }
  }

  window.addEventListener('scroll', update, { passive: true });
  window.addEventListener('resize', update);
  document.addEventListener('DOMContentLoaded', update);
  update();
})();

/* Mobile parallax without fixed backgrounds (avoids browser toolbar jumps). */
(function () {
  var mobile = window.matchMedia('(max-width: 991px)');
  var reduced = window.matchMedia('(prefers-reduced-motion: reduce)');
  var selector = '.egos-internal-hero-bg, .hero-area .single-hero-slide .slide-img, .bg-fixed, .latest-albums-area[style*="background-image"], #featured[style*="background-image"]';
  var pending = false;
  function render() {
    pending = false;
    var height = document.documentElement.clientHeight;
    document.querySelectorAll(selector).forEach(function (el) {
      if (!mobile.matches || reduced.matches) { el.style.removeProperty('--egos-scroll-position'); return; }
      var rect = el.getBoundingClientRect();
      var progress = Math.max(0, Math.min(1, (height - rect.top) / (height + rect.height)));
      el.style.setProperty('--egos-scroll-position', (15 + 70 * progress).toFixed(2) + '%');
    });
  }
  function schedule() { if (!pending) { pending = true; requestAnimationFrame(render); } }
  window.addEventListener('scroll', schedule, {passive:true});
  window.addEventListener('resize', schedule);
  window.addEventListener('load', schedule);
  schedule();
})();
