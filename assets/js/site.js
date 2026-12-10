/* Infusion website script: countdown, menus, hero video, footer year.
   ---- YEARLY UPDATE: change these two dates for the next show (keep the -05:00 for Eastern Time) ---- */
var SHOW_START = '2027-02-06T18:00:00-05:00';
var SHOW_END   = '2027-02-06T23:00:00-05:00';

(function () {
  // footer year
  document.querySelectorAll('[data-year]').forEach(function (el) { el.textContent = new Date().getFullYear(); });

  // countdown rings (home page and lineup page)
  var C = 364.4, MAX = [100, 24, 60, 60];
  var timers = document.querySelectorAll('[role="timer"]');
  function pad(n) { return n < 10 ? '0' + n : '' + n; }
  function tick() {
    var now = Date.now(), start = Date.parse(SHOW_START), end = Date.parse(SHOW_END);
    var diff = Math.max(0, start - now), s = Math.floor(diff / 1000);
    var v = [Math.floor(s / 86400), Math.floor((s % 86400) / 3600), Math.floor((s % 3600) / 60), s % 60];
    timers.forEach(function (t) {
      if (now >= start) {
        if (!t.dataset.done) {
          t.dataset.done = '1';
          t.innerHTML = '<p style="margin:0;font-family:\'Cormorant Garamond\',serif;font-style:italic;font-size:clamp(28px,3vw,42px);color:#DFCBA7">' +
            (now < end ? 'Tonight at Eisenhower Auditorium.' : 'Thank you for an unforgettable Infusion. See you next season.') + '</p>';
        }
        return;
      }
      var vals = t.querySelectorAll('[data-cd="val"]'), rings = t.querySelectorAll('[data-cd="ring"]');
      for (var i = 0; i < 4; i++) {
        if (vals[i]) vals[i].textContent = pad(v[i]);
        if (rings[i]) rings[i].setAttribute('stroke-dashoffset', (C * (1 - Math.min(1, v[i] / MAX[i]))).toFixed(1));
      }
    });
  }
  if (timers.length) { tick(); setInterval(function () { if (!document.hidden) tick(); }, 1000); }

  // mobile menu
  var toggle = document.querySelector('.nav-toggle'), menu = document.getElementById('site-menu');
  function setMenu(open) {
    document.documentElement.classList.toggle('nav-open', open);
    document.body.classList.toggle('nav-lock', open);
    if (toggle) { toggle.setAttribute('aria-expanded', open ? 'true' : 'false'); toggle.setAttribute('aria-label', open ? 'Close menu' : 'Open menu'); }
  }
  if (toggle && menu) {
    toggle.addEventListener('click', function () { setMenu(!document.documentElement.classList.contains('nav-open')); });
    menu.querySelectorAll('a').forEach(function (a) { a.addEventListener('click', function () { setMenu(false); }); });
  }

  // dropdowns: click/tap support and Escape to close
  document.querySelectorAll('.dd > button').forEach(function (b) {
    b.setAttribute('aria-expanded', 'false');
    b.addEventListener('click', function (e) {
      e.stopPropagation();
      var dd = b.parentElement, open = !dd.classList.contains('open');
      document.querySelectorAll('.dd.open').forEach(function (o) { o.classList.remove('open'); o.firstElementChild.setAttribute('aria-expanded', 'false'); });
      dd.classList.toggle('open', open); b.setAttribute('aria-expanded', open ? 'true' : 'false');
    });
  });
  document.addEventListener('click', function () { document.querySelectorAll('.dd.open').forEach(function (o) { o.classList.remove('open'); }); });
  document.addEventListener('keydown', function (e) {
    if (e.key !== 'Escape') return;
    document.querySelectorAll('.dd.open').forEach(function (o) { o.classList.remove('open'); });
    setMenu(false);
  });

  // hero video: pause button, and stay still for people who prefer reduced motion
  var video = document.querySelector('[data-hero-video]'), vbtn = document.querySelector('[data-video-toggle]');
  if (video) {
    video.addEventListener('error', function () { video.remove(); }, true);
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) video.pause();
    if (vbtn) vbtn.addEventListener('click', function () {
      if (video.paused) { video.play(); vbtn.setAttribute('aria-label', 'Pause background video'); }
      else { video.pause(); vbtn.setAttribute('aria-label', 'Play background video'); }
    });
  }
})();
