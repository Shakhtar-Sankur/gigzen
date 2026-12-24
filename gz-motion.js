/* Gigzen motion (GSAP + ScrollTrigger). Off for reduced motion; content works without it. */
(function () {
  if (matchMedia('(prefers-reduced-motion: reduce)').matches || !window.gsap) return;
  var g = window.gsap; if (window.ScrollTrigger) g.registerPlugin(window.ScrollTrigger);
  var hl = document.querySelectorAll('.hero h1 .ln>span');
  if (hl.length) {
    g.from(hl, { yPercent: 115, duration: 1.15, ease: 'power4.out', stagger: .12, delay: .15 });
    g.fromTo('.hero-media video', { scale: 1.14 }, { scale: 1, duration: 2.8, ease: 'power2.out' });
    if (window.ScrollTrigger) g.to('.hero .wrap', { yPercent: -14, opacity: .25, ease: 'none', scrollTrigger: { trigger: '.hero', start: 'top top', end: 'bottom top', scrub: true } });
  }
  if (!window.ScrollTrigger) return;
  g.utils.toArray('.gz-lede, .gz-proof h2, .gz-proof .pgrid>div, .gz-close').forEach(function (el) {
    g.fromTo(el, { y: 50, opacity: 0 }, { y: 0, opacity: 1, duration: 1, ease: 'power3.out', clearProps: 'transform', scrollTrigger: { trigger: el, start: 'top 88%' } });
  });
  g.utils.toArray('.gz-proof .bg video, #contact .bgvid video').forEach(function (v) {
    g.fromTo(v, { yPercent: -8 }, { yPercent: 8, ease: 'none', scrollTrigger: { trigger: v.closest('section'), start: 'top bottom', end: 'bottom top', scrub: true } });
  });
  if (matchMedia('(pointer:fine)').matches) document.querySelectorAll('.hero .btn, #contact .btn, .gz-proof .btn').forEach(function (b) {
    b.addEventListener('mousemove', function (e) { var r = b.getBoundingClientRect(); g.to(b, { x: (e.clientX - r.left - r.width / 2) * .22, y: (e.clientY - r.top - r.height / 2) * .32, duration: .4, ease: 'power3.out' }); });
    b.addEventListener('mouseleave', function () { g.to(b, { x: 0, y: 0, duration: .6, ease: 'elastic.out(1,.4)' }); });
  });
  var veil = document.createElement('div'); veil.className = 'veil'; document.body.appendChild(veil);
  document.addEventListener('click', function (e) {
    var a = e.target.closest('a'); if (!a || a.target || e.metaKey || e.ctrlKey || e.shiftKey) return;
    var h = a.getAttribute('href') || ''; if (!/\.html($|#)/.test(h) || h.indexOf('://') > -1) return;
    e.preventDefault(); veil.classList.add('on'); setTimeout(function () { location.href = h; }, 320);
  });
  addEventListener('pageshow', function () { veil.classList.remove('on'); });
})();
