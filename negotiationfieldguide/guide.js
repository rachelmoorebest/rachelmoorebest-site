// Marks the contents link for the section being read, and closes the
// contents block after a jump on narrow screens.
(function () {
  var links = Array.prototype.slice.call(document.querySelectorAll('.guide-toc a'));
  var byId = {};
  links.forEach(function (a) { byId[a.getAttribute('href').slice(1)] = a; });
  var heads = Array.prototype.slice.call(document.querySelectorAll('.guide h2[id], .guide h3[id], .guide h4[id]'))
    .filter(function (h) { return byId[h.id]; });
  var details = document.querySelector('.guide-toc details');
  var wide = window.matchMedia('(min-width: 1000px)');

  function sync() { details.open = wide.matches; }
  sync();
  wide.addEventListener ? wide.addEventListener('change', sync) : wide.addListener(sync);

  links.forEach(function (a) {
    a.addEventListener('click', function () { if (!wide.matches) details.open = false; });
  });

  var current;
  function update() {
    var y = window.innerHeight * 0.25, found = heads[0];
    for (var i = 0; i < heads.length; i++) {
      if (heads[i].getBoundingClientRect().top <= y) found = heads[i]; else break;
    }
    var a = found && byId[found.id];
    if (a === current) return;
    if (current) current.classList.remove('is-current');
    if (a) {
      a.classList.add('is-current');
      if (wide.matches) {
        var box = details.getBoundingClientRect(), r = a.getBoundingClientRect();
        if (r.top < box.top || r.bottom > box.bottom) a.scrollIntoView({ block: 'nearest' });
      }
    }
    current = a;
  }
  var ticking = false;
  window.addEventListener('scroll', function () {
    if (!ticking) { ticking = true; requestAnimationFrame(function () { ticking = false; update(); }); }
  }, { passive: true });
  update();
})();
