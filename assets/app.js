/* Solder marketing site: the interactive demo, the contact form, small page niceties.
   No dependencies, no build step. */

(function () {
  'use strict';

  var root = document.documentElement;
  root.classList.add('js');
  var reduceMotion = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  function $(sel, el) { return (el || document).querySelector(sel); }
  function $$(sel, el) { return Array.prototype.slice.call((el || document).querySelectorAll(sel)); }
  function esc(s) {
    return String(s).replace(/[&<>"]/g, function (c) {
      return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c];
    });
  }

  /* ───────────── Demo data ─────────────
     Item IDs here are invented for the demo. Each row's `k` points at the piece
     of the source (data-k) it was read from; two rows may share one `k`. */

  function s(k, text) { return '<span class="s" data-k="' + k + '">' + esc(text) + '</span>'; }

  var SAMPLES = {
    email: {
      source: function () {
        return '' +
          '<div class="mail">' +
            '<div class="mail__head">' +
              '<div class="mail__av">M</div>' +
              '<div><div class="mail__from">Mike <span>· ABC Mechanical</span></div>' +
              '<div class="mail__subj">need pricing, Grand St job</div></div>' +
            '</div>' +
            '<div class="mail__body">' +
              '<p>Hey, need a price on the below. Delivery Thursday if you can.</p>' +
              '<div class="mail__list">' +
                '<div>' + s(0, '(12) 4" no hub couplings') + '</div>' +
                '<div>' + s(1, '6 - 2" ball valve LF sweat') + '</div>' +
                '<div>' + s(2, "200' 3/4 L cooper") + '</div>' +
                '<div>' + s(3, '4" CI plug x 3') + '</div>' +
                '<div>' + s(4, '10 ea 1-1/2 propress 90') + '</div>' +
                '<div>' + s(5, '2 x 6 blk nipple, 8 pcs') + '</div>' +
                '<div>' + s(6, 'couple of those red gaskets') + '</div>' +
              '</div>' +
              '<p>Thanks,<br>Mike</p>' +
            '</div>' +
          '</div>';
      },
      rows: [
        { k: 0, qty: '12', id: 'NHC-4', desc: '4" No-Hub Coupling' },
        { k: 1, qty: '6', id: 'BVS-2-LF', desc: '2" Ball Valve, Sweat, Lead-Free' },
        { k: 2, qty: '200', unit: 'ft', id: 'CUL-34', desc: '3/4" Type L Copper Tube', note: 'Typo read as copper. 10 lengths of 20′.' },
        { k: 3, qty: '3', kind: 'pick', desc: '4" Cast Iron Plug', note: 'Solid or cored? The email doesn’t say.',
          options: [{ label: 'Solid', id: 'CIP-4-S' }, { label: 'Cored', id: 'CIP-4-C' }] },
        { k: 4, qty: '10', id: 'PP90-112', desc: '1-1/2" ProPress 90° Elbow' },
        { k: 5, qty: '8', id: 'BN-2X6', desc: '2" × 6" Black Steel Nipple' },
        { k: 6, qty: '2?', kind: 'flag', desc: 'Red rubber gasket', note: 'No size given. Left for your salesman.' }
      ]
    },

    note: {
      source: function () {
        return '' +
          '<div class="photo"><div class="note">' +
            '<div class="note__job">Grand St, 2nd fl</div>' +
            '<div>' + s(0, '3" PVC 90s  –  8') + '</div>' +
            '<div>' + s(1, '3" san tee  –  4') + '</div>' +
            '<div>' + s(2, 'purple primer 2 cans') + '</div>' +
            '<div>' + s(3, '1/2 cu 90  x 25') + '</div>' +
            '<div>' + s(4, '3/4 x 1/2 cu red cplg (10)') + '</div>' +
            '<div>' + s(5, '4 – 3/4 ball vlv thrd') + '</div>' +
          '</div></div>';
      },
      rows: [
        { k: 0, qty: '8', id: 'PVC90-3', desc: '3" PVC DWV 90° Elbow' },
        { k: 1, qty: '4', id: 'PVCST-3', desc: '3" PVC DWV Sanitary Tee', note: 'PVC carried down from the line above.' },
        { k: 2, qty: '2', kind: 'pick', desc: 'Purple Primer', note: 'Can size isn’t written.',
          options: [{ label: 'Pint', id: 'PRM-P-PT' }, { label: 'Quart', id: 'PRM-P-QT' }] },
        { k: 3, qty: '25', id: 'CU90-12', desc: '1/2" Copper 90° Elbow, Sweat' },
        { k: 4, qty: '10', id: 'CURC-34X12', desc: '3/4" × 1/2" Copper Reducing Coupling' },
        { k: 5, qty: '4', id: 'BVT-34-LF', desc: '3/4" Ball Valve, Threaded, Lead-Free', note: 'Lead-free by default.' }
      ]
    },

    pdf: {
      source: function () {
        function tr(n, qty, k, text) {
          return '<tr><td>' + n + '</td><td>' + qty + '</td><td>' + s(k, text) + '</td></tr>';
        }
        return '' +
          '<div class="sheetwrap"><div class="sheet">' +
            '<div class="sheet__top">' +
              '<div class="sheet__co">ABC Mechanical<small>Plumbing &amp; Heating Contractors</small></div>' +
              '<div class="sheet__po">PURCHASE ORDER<small>PO# 48213</small></div>' +
            '</div>' +
            '<div class="sheet__meta">' +
              '<div><b>Ship to</b>Grand St job site, boiler room</div>' +
              '<div><b>Needed by</b>Thursday AM</div>' +
            '</div>' +
            '<table><thead><tr><th>Ln</th><th>Qty</th><th>Description</th></tr></thead><tbody>' +
              tr(1, '20', 0, '2" GALV 90 ELL') +
              tr(2, '40', 1, '2" GALV NIPPLE CLOSE') +
              tr(3, '6', 2, '2" GATE VLV BRZ THD') +
              tr(4, '210 FT', 3, '2" SCH40 GALV PIPE T&C') +
              tr(5, '12', 4, '2" UNION GALV') +
              tr(6, '4', 5, '2" FLG BOLT & GSKT KIT 150#') +
            '</tbody></table>' +
          '</div></div>';
      },
      rows: [
        { k: 0, qty: '20', id: 'G90-2', desc: '2" Galvanized 90° Elbow' },
        { k: 1, qty: '40', id: 'GN-2XCL', desc: '2" × Close Galvanized Nipple' },
        { k: 2, qty: '6', id: 'GV-2-T', desc: '2" Bronze Gate Valve, Threaded' },
        { k: 3, qty: '210', unit: 'ft', id: 'GP-2-TC', desc: '2" Sch 40 Galvanized Pipe, T&C', note: '10 lengths of 21′.' },
        { k: 4, qty: '12', id: 'GU-2', desc: '2" Galvanized Union' },
        { k: 5, qty: '4', id: 'FG-2-150', desc: '2" 150# Flange Gasket', note: 'One PO line, two items.' },
        { k: 5, qty: '16', id: 'BLT-58X234', desc: '5/8" × 2-3/4" Bolt & Nut', note: '4 bolts for each 2″ flange.' }
      ]
    }
  };

  /* ───────────── Demo ───────────── */

  (function demo() {
    var el = $('[data-demo]');
    if (!el) return;

    var stage = $('[data-stage]', el);
    var srcEl = $('[data-source]', el);
    var linesEl = $('[data-lines]', el);
    var statusEl = $('[data-status]', el);
    var tallyEl = $('[data-tally]', el);
    var createBtn = $('[data-create]', el);
    var doneEl = $('[data-done]', el);
    var doneText = $('[data-done-text]', el);
    var traceEl = $('[data-trace]', el);
    var tracePath = $('[data-trace-path]', el);
    var tabs = $$('[data-sample]', el);

    var current = 'email';
    var runId = 0;
    var rowEls = [];      // one element per revealed row, same order as sample.rows
    var picks = {};       // row index -> chosen option index
    var finished = false;
    var hot = null;       // { k, rowIndex } currently highlighted
    var started = false;

    function wait(ms, id) {
      return new Promise(function (res) {
        setTimeout(function () { res(id === runId); }, reduceMotion ? 0 : ms);
      });
    }

    function setStatus(text, cls) {
      statusEl.textContent = text || '';
      statusEl.className = 'status' + (cls ? ' ' + cls : '');
    }

    function srcSpan(k) { return $('.s[data-k="' + k + '"]', srcEl); }

    /* Highlight one source piece and the row(s) read from it, and draw the arrow. */
    function setHot(k, rowIndex) {
      clearHot();
      var span = srcSpan(k);
      if (!span || !span.classList.contains('is-read')) return;
      var rows = SAMPLES[current].rows;
      var target = null;
      rowEls.forEach(function (r, i) {
        if (r && !r.classList.contains('is-pending') && rows[i].k === k) {
          r.classList.add('is-hot');
          if (target === null || i === rowIndex) target = r;
        }
      });
      span.classList.add('is-hot');
      hot = { k: k, rowIndex: rowIndex };
      drawTrace(span, target);
    }

    function clearHot() {
      $$('.is-hot', stage).forEach(function (n) { n.classList.remove('is-hot'); });
      traceEl.classList.remove('is-on');
      hot = null;
    }

    function drawTrace(span, row) {
      if (!span || !row || getComputedStyle(traceEl).display === 'none') return;
      var st = stage.getBoundingClientRect();
      var a = span.getBoundingClientRect();
      var b = row.getBoundingClientRect();
      var sx = a.right - st.left + 3;
      var sy = a.top + a.height / 2 - st.top;
      var ex = b.left - st.left - 5;
      var ey = b.top + b.height / 2 - st.top;
      if (ex - sx < 24) { traceEl.classList.remove('is-on'); return; }
      var dx = Math.max(30, (ex - sx) * 0.5);
      tracePath.setAttribute('d',
        'M' + sx.toFixed(1) + ' ' + sy.toFixed(1) +
        ' C' + (sx + dx).toFixed(1) + ' ' + sy.toFixed(1) + ', ' +
        (ex - dx).toFixed(1) + ' ' + ey.toFixed(1) + ', ' +
        ex.toFixed(1) + ' ' + ey.toFixed(1));
      traceEl.classList.add('is-on');
    }

    function rowHtml(row, i) {
      var kind = row.kind || 'ok';
      var qty = '<div class="ln__qty">' + esc(row.qty) + (row.unit ? ' <small>' + esc(row.unit) + '</small>' : '') + '</div>';
      var mid, chip;
      if (kind === 'pick') {
        mid = '<div class="pick" role="group" aria-label="Pick one for ' + esc(row.desc) + '">' +
          row.options.map(function (o, j) {
            return '<button type="button" aria-pressed="false" data-pick="' + i + ':' + j + '">' + esc(o.label) + '</button>';
          }).join('') + '</div>';
        chip = '<span class="chip chip--pick">Pick one</span>';
      } else if (kind === 'flag') {
        mid = '<span class="ln__id is-none">No match</span>';
        chip = '<span class="chip chip--flag">Needs review</span>';
      } else {
        mid = '<span class="ln__id">' + esc(row.id) + '</span>';
        chip = '<span class="chip chip--ok">Matched</span>';
      }
      var desc = '<div class="ln__desc">' + esc(row.desc) +
        (row.note ? '<span class="ln__note">' + esc(row.note) + '</span>' : '') + '</div>';
      return qty + mid + desc + chip;
    }

    function addRow(row, i) {
      var div = document.createElement('div');
      div.className = 'ln' + (row.kind === 'flag' ? ' ln--flag' : '');
      div.setAttribute('data-row', i);
      div.innerHTML = rowHtml(row, i);
      linesEl.appendChild(div);
      rowEls[i] = div;
      return div;
    }

    function tally() {
      var rows = SAMPLES[current].rows;
      var ok = 0, pick = 0, flag = 0;
      rowEls.forEach(function (r, i) {
        if (!r || r.classList.contains('is-pending')) return;
        var kind = rows[i].kind || 'ok';
        if (kind === 'flag') flag++;
        else if (kind === 'pick' && picks[i] === undefined) pick++;
        else ok++;
      });
      var html = '<span><b>' + ok + '</b> matched</span>';
      if (pick) html += '<span class="t-pick"><b>' + pick + '</b> to pick</span>';
      if (flag) html += '<span class="t-flag"><b>' + flag + '</b> needs review</span>';
      tallyEl.innerHTML = (ok + pick + flag) ? html : '';
      return { ok: ok, pick: pick, flag: flag };
    }

    function reset(key) {
      runId++;
      current = key;
      rowEls = [];
      picks = {};
      finished = false;
      hot = null;
      doneEl.hidden = true;
      createBtn.disabled = true;
      traceEl.classList.remove('is-on');
      srcEl.classList.remove('is-scanning');
      srcEl.innerHTML = SAMPLES[key].source() + '<div class="src__scan"></div>';
      // Every row is laid out up front, hidden, so nothing moves while the lines appear.
      linesEl.innerHTML = '<div class="lines__empty">Order lines will show up here</div>';
      SAMPLES[key].rows.forEach(function (row, i) { addRow(row, i).classList.add('is-pending'); });
      tallyEl.innerHTML = '';
      setStatus('');
      tabs.forEach(function (t) {
        var on = t.getAttribute('data-sample') === key;
        t.classList.toggle('is-on', on);
        t.setAttribute('aria-pressed', on ? 'true' : 'false');
      });
      return runId;
    }

    function run(key) {
      var id = reset(key);
      var rows = SAMPLES[key].rows;
      started = true;

      setStatus('Reading the order…', 'is-busy');
      srcEl.style.setProperty('--scan-y', Math.max(120, srcEl.clientHeight - 90) + 'px');
      void srcEl.offsetWidth; // restart the scan animation
      srcEl.classList.add('is-scanning');

      wait(1050, id).then(function (live) {
        if (!live) return;
        srcEl.classList.remove('is-scanning');
        var empty = $('.lines__empty', linesEl);
        if (empty) empty.parentNode.removeChild(empty);
        setStatus('Matching lines…', 'is-busy');
        var i = 0;
        (function next() {
          if (id !== runId) return;
          if (i >= rows.length) {
            finished = true;
            createBtn.disabled = false;
            var t = tally();
            setStatus(t.pick || t.flag ? 'Ready for review' : 'All lines matched', 'is-ok');
            wait(700, id).then(function (ok) { if (ok && !userHover) clearHot(); });
            return;
          }
          var row = rows[i];
          var span = srcSpan(row.k);
          if (span) {
            span.classList.add('is-read');
            if (row.kind === 'flag') span.classList.add('is-flag');
          }
          rowEls[i].classList.remove('is-pending');
          rowEls[i].classList.add('is-new');
          tally();
          if (!userHover) setHot(row.k, i);
          i++;
          wait(480, id).then(function (ok) { if (ok) next(); });
        })();
      });
    }

    /* Hover / tap tracing, both directions. */
    var userHover = false;

    function rowFromEvent(e) { return e.target.closest ? e.target.closest('.ln') : null; }
    function spanFromEvent(e) { return e.target.closest ? e.target.closest('.s.is-read') : null; }

    linesEl.addEventListener('mouseover', function (e) {
      var r = rowFromEvent(e);
      if (!r) return;
      var i = +r.getAttribute('data-row');
      userHover = true;
      setHot(SAMPLES[current].rows[i].k, i);
    });
    linesEl.addEventListener('mouseleave', function () { userHover = false; clearHot(); });

    srcEl.addEventListener('mouseover', function (e) {
      var sp = spanFromEvent(e);
      if (!sp) { if (userHover) { userHover = false; clearHot(); } return; }
      userHover = true;
      setHot(+sp.getAttribute('data-k'), -1);
    });
    srcEl.addEventListener('mouseleave', function () { userHover = false; clearHot(); });

    // Touch: a tap on a source piece highlights its row (rows get mouseover from the tap).
    srcEl.addEventListener('click', function (e) {
      var sp = spanFromEvent(e);
      if (sp) setHot(+sp.getAttribute('data-k'), -1);
    });

    /* Two-choice lines. */
    linesEl.addEventListener('click', function (e) {
      var b = e.target.closest ? e.target.closest('[data-pick]') : null;
      if (!b) return;
      var parts = b.getAttribute('data-pick').split(':');
      var i = +parts[0], j = +parts[1];
      var row = SAMPLES[current].rows[i];
      var r = rowEls[i];
      picks[i] = j;
      $$('[data-pick]', r).forEach(function (x) { x.setAttribute('aria-pressed', x === b ? 'true' : 'false'); });
      $('.pick', r).classList.add('is-done');
      var chip = $('.chip', r);
      chip.className = 'chip chip--ok';
      chip.textContent = 'Matched';
      $('.ln__note', r).textContent = row.options[j].id + ' · picked by your salesman';
      var t = tally();
      if (finished) setStatus(t.pick || t.flag ? 'Ready for review' : 'All lines matched', 'is-ok');
    });

    createBtn.addEventListener('click', function () {
      if (!finished) return;
      var rows = SAMPLES[current].rows;
      var open = -1;
      rows.forEach(function (row, i) { if (open < 0 && row.kind === 'pick' && picks[i] === undefined) open = i; });
      if (open >= 0) {
        var r = rowEls[open];
        r.classList.remove('is-nudge');
        void r.offsetWidth;
        r.classList.add('is-nudge');
        setStatus('Pick one option on the highlighted line', '');
        setHot(rows[open].k, open);
        return;
      }
      var t = tally();
      clearHot();
      doneText.textContent = t.ok + ' lines went in as a quote' +
        (t.flag ? ', and ' + t.flag + ' was left for your salesman to finish' : '') +
        '. This is a demo, so nothing was really sent.';
      doneEl.hidden = false;
    });

    $('[data-again]', el).addEventListener('click', function () { run(current); });
    $('[data-replay]', el).addEventListener('click', function () { run(current); });
    tabs.forEach(function (t) {
      t.addEventListener('click', function () { run(t.getAttribute('data-sample')); });
    });

    /* Side by side, the demo keeps one height for all three samples, so switching
       samples never moves the page. Measured on a hidden copy, so a run is never disturbed. */
    function fitStage() {
      stage.style.minHeight = '';
      if (getComputedStyle(traceEl).display === 'none') return; // stacked layout: let it flow
      var copy = stage.cloneNode(true);
      copy.style.cssText = 'position:absolute;left:0;right:0;top:0;visibility:hidden;pointer-events:none;min-height:0';
      el.appendChild(copy);
      var cs = $('[data-source]', copy), cl = $('[data-lines]', copy), max = 0;
      Object.keys(SAMPLES).forEach(function (k) {
        cs.innerHTML = SAMPLES[k].source();
        cl.innerHTML = SAMPLES[k].rows.map(function (row, i) { return '<div class="ln">' + rowHtml(row, i) + '</div>'; }).join('');
        max = Math.max(max, copy.offsetHeight);
      });
      el.removeChild(copy);
      if (max) stage.style.minHeight = max + 'px';
    }

    var resizeTimer;
    window.addEventListener('resize', function () {
      if (hot) setHot(hot.k, hot.rowIndex);
      clearTimeout(resizeTimer);
      resizeTimer = setTimeout(fitStage, 150);
    });

    /* Show the source right away; start the first run when the demo scrolls into view. */
    reset('email');
    fitStage();
    // Fetch the handwriting font now, so the handwritten sample doesn't flash a fallback.
    if (document.fonts && document.fonts.load) document.fonts.load('500 25px Caveat');
    if ('IntersectionObserver' in window) {
      var io = new IntersectionObserver(function (entries) {
        entries.forEach(function (en) {
          if (en.isIntersecting && !started) { io.disconnect(); run('email'); }
        });
      }, { threshold: 0.3 });
      io.observe(el);
    } else {
      run('email');
    }
  })();

  /* ───────────── Contact form ───────────── */

  (function contact() {
    var form = $('#contact-form');
    if (!form) return;
    var err = $('[data-form-err]', form);
    var btn = $('[data-submit]', form);
    var thanks = $('[data-thanks]');
    var label = btn.textContent;

    function showErr(html) { err.innerHTML = html; err.hidden = false; }

    form.addEventListener('input', function (e) {
      var f = e.target.closest ? e.target.closest('.field') : null;
      if (f) { f.classList.remove('is-bad'); e.target.removeAttribute('aria-invalid'); }
    });

    form.addEventListener('submit', function (e) {
      e.preventDefault();
      err.hidden = true;

      var bad = [];
      $$('input[required], textarea[required]', form).forEach(function (inp) {
        var v = inp.value.trim();
        var ok = v.length > 0 && (inp.type !== 'email' || /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v));
        inp.closest('.field').classList.toggle('is-bad', !ok);
        inp.setAttribute('aria-invalid', ok ? 'false' : 'true');
        if (!ok) bad.push(inp);
      });
      if (bad.length) {
        showErr('Please fill in the highlighted ' + (bad.length === 1 ? 'field' : 'fields') + '.');
        bad[0].focus();
        return;
      }

      var data = {};
      new FormData(form).forEach(function (v, k) { if (String(v).trim() !== '') data[k] = String(v).trim(); });

      // A filled honeypot means a bot. Act as if it worked and send nothing.
      if (data._honey) { done(); return; }
      data._subject = 'New Solder inquiry: ' + data.company;

      var mail = form.action.split('/').pop();
      var mailLink = '<a href="mailto:' + esc(mail) + '">' + esc(mail) + '</a>';

      btn.classList.add('is-loading');
      btn.textContent = 'Sending…';
      btn.disabled = true;

      fetch(form.action.replace('formsubmit.co/', 'formsubmit.co/ajax/'), {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', 'Accept': 'application/json' },
        body: JSON.stringify(data)
      })
        .then(function (r) { return r.json().catch(function () { return {}; }).then(function (j) { return { ok: r.ok, j: j }; }); })
        .then(function (res) {
          var success = res.ok && String(res.j.success) === 'true';
          if (success) { done(); return; }
          if (/activat/i.test(String(res.j.message || ''))) {
            // One-time step for the site owner the first time the form is used.
            showErr('Almost there. This form needs a one-time activation: open the email FormSubmit just sent to the owner and click “Activate Form”, then send again.');
          } else {
            showErr('That didn’t go through. Please try again, or email us at ' + mailLink + '.');
          }
          restore();
        })
        .catch(function () {
          showErr('That didn’t go through. Check your connection and try again, or email us at ' + mailLink + '.');
          restore();
        });
    });

    function restore() {
      btn.classList.remove('is-loading');
      btn.textContent = label;
      btn.disabled = false;
    }

    function done() {
      form.hidden = true;
      thanks.hidden = false;
      thanks.focus();
    }
  })();

  /* ───────────── Page niceties ───────────── */

  var nav = $('.nav');
  function onScroll() { nav.classList.toggle('is-stuck', window.scrollY > 8); }
  window.addEventListener('scroll', onScroll, { passive: true });
  onScroll();

  /* Phone menu */
  var toggle = $('.nav__toggle');
  var navLinks = $$('.nav__links a');
  function setMenu(open) {
    nav.classList.toggle('is-open', open);
    toggle.setAttribute('aria-expanded', open ? 'true' : 'false');
    toggle.setAttribute('aria-label', open ? 'Close menu' : 'Open menu');
  }
  toggle.addEventListener('click', function () { setMenu(!nav.classList.contains('is-open')); });
  navLinks.forEach(function (a) { a.addEventListener('click', function () { setMenu(false); }); });
  document.addEventListener('keydown', function (e) { if (e.key === 'Escape') setMenu(false); });
  document.addEventListener('click', function (e) { if (!nav.contains(e.target)) setMenu(false); });

  /* Mark the section being read in the nav */
  if ('IntersectionObserver' in window) {
    var byId = {};
    navLinks.forEach(function (a) { byId[a.getAttribute('href').slice(1)] = a; });
    var spy = new IntersectionObserver(function (entries) {
      entries.forEach(function (en) {
        if (!en.isIntersecting) return;
        navLinks.forEach(function (a) { a.classList.remove('is-active'); a.removeAttribute('aria-current'); });
        var a = byId[en.target.id];
        if (a) { a.classList.add('is-active'); a.setAttribute('aria-current', 'true'); }
      });
    }, { rootMargin: '-40% 0px -55% 0px' });
    $$('main > section').forEach(function (sec) { spy.observe(sec); });
  }

  var reveal = $$('[data-reveal]');
  if ('IntersectionObserver' in window && !reduceMotion) {
    var rio = new IntersectionObserver(function (entries) {
      entries.forEach(function (en) {
        if (!en.isIntersecting) return;
        var n = en.target;
        n.classList.add('is-in');
        rio.unobserve(n);
        setTimeout(function () { n.removeAttribute('data-reveal'); n.classList.remove('is-in'); n.style.transitionDelay = ''; }, 900);
      });
    }, { threshold: 0.15, rootMargin: '0px 0px -40px 0px' });
    reveal.forEach(function (n, i) {
      n.style.transitionDelay = (i % 3) * 70 + 'ms';
      rio.observe(n);
    });
  } else {
    reveal.forEach(function (n) { n.classList.add('is-in'); });
  }

  var y = $('[data-year]');
  if (y) y.textContent = new Date().getFullYear();
})();
