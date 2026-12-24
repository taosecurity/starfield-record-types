/* Record Types: search, the "not sure" filter, folds. The menu highlight and menu button are in the shared
   spy.js and menu-toggle.js. */
(function () {
  var q = document.getElementById('q'), unsure = document.getElementById('unsure');
  var rows = [].slice.call(document.querySelectorAll('tr[data-hay]'));
  var cells = rows.map(function (r) { return [].slice.call(r.querySelectorAll('[data-t]')); });
  cells.forEach(function (cs) { cs.forEach(function (c) { c._t = c.textContent; }); });
  function hl(el, terms) {
    var text = el._t; el.textContent = '';
    if (!terms.length) { el.textContent = text; return; }
    var low = text.toLowerCase(), i = 0;
    // lowercasing can change a string's length (e.g. U+0130): then match positions don't fit, so skip highlighting
    if (low.length !== text.length) { el.textContent = text; return; }
    while (i < text.length) {
      var best = -1, len = 0;
      terms.forEach(function (t) { var j = low.indexOf(t, i); if (j >= 0 && (best < 0 || j < best || (j === best && t.length > len))) { best = j; len = t.length; } });
      if (best < 0) { el.appendChild(document.createTextNode(text.slice(i))); break; }
      if (best > i) el.appendChild(document.createTextNode(text.slice(i, best)));
      var m = document.createElement('mark'); m.textContent = text.slice(best, best + len); el.appendChild(m);
      i = best + len;
    }
  }
  function render() {
    var terms = q.value.toLowerCase().split(/\s+/).filter(Boolean), total = 0;
    rows.forEach(function (r, k) {
      var ok = (!unsure.checked || r.dataset.unsure === '1') &&
               terms.every(function (t) { return r.dataset.hay.indexOf(t) >= 0; });
      r.hidden = !ok;
      if (ok) { if (!r.dataset.dup) total++; cells[k].forEach(function (c) { hl(c, terms); }); }
    });
    document.querySelectorAll('section.dat').forEach(function (sec) {
      var all = sec.querySelectorAll('tr[data-hay]').length, n = sec.querySelectorAll('tr[data-hay]:not([hidden])').length;
      sec.hidden = n === 0;
      sec.querySelector('h2 small').textContent = n === all ? n + ' types' : n + ' of ' + all + ' types';
      var link = document.querySelector('.toc a[href="#' + sec.id + '"]');
      link.querySelector('span').textContent = n;
      link.classList.toggle('none', n === 0);
    });
    document.getElementById('count').textContent = total + (total === 1 ? ' type' : ' types');
    document.getElementById('nomatch').hidden = total > 0;
  }
  // a link (or Back) to a row or section the search or the filter hides: show every row first, so it can be reached
  function reveal(hash) {
    var goal = document.getElementById(hash.slice(1));
    if (!goal || !goal.matches('tr[data-hay], section.dat') || !goal.hidden) return null;
    q.value = ''; unsure.checked = false; render();
    return goal;
  }
  document.addEventListener('click', function (e) {
    if (e.ctrlKey || e.metaKey || e.shiftKey || e.altKey) return;   // opens elsewhere, so this page keeps its search
    var a = e.target.closest('a[href^="#"]');
    if (a) reveal(a.getAttribute('href'));
  });
  window.addEventListener('hashchange', function () {
    var goal = reveal(location.hash);
    if (goal) goal.scrollIntoView();
  });
  q.addEventListener('input', render);
  unsure.addEventListener('change', render);
  document.getElementById('qclear').addEventListener('click', function () {
    q.value = ''; q.dispatchEvent(new Event('input')); q.focus();
  });
  document.addEventListener('keydown', function (e) {
    var a = document.activeElement;
    if (e.key !== '/' || e.ctrlKey || e.metaKey || e.altKey || e.isComposing) return;
    if (a && (a === q || /^(INPUT|TEXTAREA|SELECT)$/.test(a.tagName) || a.isContentEditable)) return;
    e.preventDefault(); q.focus();
  });
  // Plugin basics / At a glance: fold away, and remember the choice in this browser
  document.querySelectorAll('details.fold').forEach(function (d) {
    var hint = d.querySelector('.ovhint');
    function setHint() { hint.textContent = d.open ? 'click to hide' : 'click to show ' + d.dataset.what; }
    try { if (localStorage.getItem(d.dataset.key) === 'closed') d.open = false; } catch (e) {}
    setHint();
    d.addEventListener('toggle', function () {
      setHint();
      try { localStorage.setItem(d.dataset.key, d.open ? 'open' : 'closed'); } catch (e) {}
    });
    var link = document.querySelector('.toc a[href="#' + d.parentNode.id + '"]');
    if (link) link.addEventListener('click', function () { d.open = true; });
  });
  render();
})();
