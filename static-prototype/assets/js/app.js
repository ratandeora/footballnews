/* Pitchside prototype interactions. No framework, no build step. */
(function () {
  var root = document.documentElement;

  /* Theme toggle (dark / light), remembered in localStorage */
  document.querySelectorAll('[data-theme-toggle]').forEach(function (btn) {
    btn.addEventListener('click', function () {
      var next = root.dataset.theme === 'dark' ? 'light' : 'dark';
      root.dataset.theme = next;
      try { localStorage.setItem('theme', next); } catch (e) {}
    });
  });

  /* Tabs: <button data-tab="group:name"> controls <div data-panel="group:name"> */
  function activate(group, name) {
    document.querySelectorAll('[data-tab^="' + group + ':"]').forEach(function (t) {
      t.classList.toggle('on', t.dataset.tab === group + ':' + name);
    });
    document.querySelectorAll('[data-panel^="' + group + ':"]').forEach(function (p) {
      p.classList.toggle('on', p.dataset.panel === group + ':' + name);
    });
  }
  document.querySelectorAll('[data-tab]').forEach(function (t) {
    t.addEventListener('click', function (e) {
      e.preventDefault();
      var parts = t.dataset.tab.split(':');
      activate(parts[0], parts[1]);
      if (parts[0] === 'main') history.replaceState(null, '', '#' + parts[1]);
    });
  });
  function fromHash() {
    var h = location.hash.slice(1);
    if (h && document.querySelector('[data-tab="main:' + h + '"]')) activate('main', h);
  }
  window.addEventListener('hashchange', fromHash);
  fromHash();

  /* Match filter chips: All / Live / Finished / Upcoming */
  document.querySelectorAll('[data-filter-bar]').forEach(function (bar) {
    var scope = document.querySelector(bar.dataset.filterBar) || document;
    bar.querySelectorAll('[data-filter]').forEach(function (chip) {
      chip.addEventListener('click', function () {
        var f = chip.dataset.filter;
        bar.querySelectorAll('[data-filter]').forEach(function (c) { c.classList.toggle('on', c === chip); });
        scope.querySelectorAll('.mrow[data-status]').forEach(function (r) {
          r.hidden = f !== 'all' && r.dataset.status !== f;
        });
        scope.querySelectorAll('.lg-group').forEach(function (g) {
          g.hidden = !g.querySelector('.mrow:not([hidden])');
        });
      });
    });
  });

  /* Date strip (visual only in the prototype) */
  document.querySelectorAll('.dates .date').forEach(function (d) {
    d.addEventListener('click', function () {
      d.parentNode.querySelectorAll('.date').forEach(function (x) { x.classList.toggle('on', x === d); });
    });
  });

  /* Sortable tables: <table class="sortable"> with <th data-sort="num|text"> */
  document.querySelectorAll('table.sortable').forEach(function (tbl) {
    tbl.querySelectorAll('th[data-sort]').forEach(function (th) {
      th.addEventListener('click', function () {
        var idx = Array.prototype.indexOf.call(th.parentNode.children, th);
        var dir = th.classList.contains('desc') ? 'asc' : 'desc';
        tbl.querySelectorAll('th').forEach(function (h) { h.classList.remove('asc', 'desc'); });
        th.classList.add(dir);
        var body = tbl.tBodies[0];
        var rows = Array.prototype.slice.call(body.rows);
        var num = th.dataset.sort === 'num';
        function val(row) {
          var c = row.cells[idx];
          var v = c.dataset.v !== undefined ? c.dataset.v : c.textContent.trim();
          return num ? parseFloat(String(v).replace(/[^0-9.\-]/g, '')) || 0 : v.toLowerCase();
        }
        rows.sort(function (a, b) {
          var x = val(a), y = val(b);
          var r = x > y ? 1 : x < y ? -1 : 0;
          return dir === 'asc' ? r : -r;
        });
        rows.forEach(function (r) { body.appendChild(r); });
      });
    });
  });

  /* Follow buttons */
  document.querySelectorAll('[data-follow]').forEach(function (b) {
    b.addEventListener('click', function () {
      var on = b.classList.toggle('ghost');
      b.textContent = on ? 'Following \u2713' : 'Follow';
    });
  });

  /* Flow page: scale the iframe previews to the width of their frame */
  function fit() {
    document.querySelectorAll('.shot-wrap').forEach(function (w) {
      var f = w.querySelector('iframe');
      if (f) f.style.transform = 'scale(' + (w.clientWidth / 1280) + ')';
    });
  }
  fit();
  window.addEventListener('resize', fit);
  window.addEventListener('load', fit);
})();
