/* ════════════════════════════════════════════════════════════════
   Okuma Parts Portal — Quote workflow store (prototype only)
   Shared by quote-basket, my-quotes (all roles), quote detail (junior/senior),
   dealer-quote-response (merchant) and cart.

   Flow:  Junior Buyer submits  ->  quote 'open'
          Merchant (dealer login) responds with prices / discount / shipping -> 'responded'
          Senior Buyer / Admin accepts (adds lines to cart) -> 'closed'

   Persistence: localStorage 'okmQuoteStore'
     { seq, created:{num:quote}, responses:{num:{raw,detail}}, status:{num:'closed'} }
   ⚠ GAP: statuses, expiry period (30 days assumed), notifications and the merchant screen
   must be validated against the client's B2B Edition configuration.
   ════════════════════════════════════════════════════════════════ */
(function () {
  'use strict';
  var KEY = 'okmQuoteStore';
  var SUBMIT_LABEL = 'Jul 02, 2026', SUBMIT_SORT = 20260702;   /* new requests sort above the sample quotes */
  var RESP_LABEL = 'Jul 03, 2026';
  var EXPIRY_LABEL = 'Aug 02, 2026', EXPIRY_SORT = 20260802;   /* ⚠ GAP: assumes a 30-day validity */

  function load() {
    try { var s = JSON.parse(localStorage.getItem(KEY)); if (s && s.created) return s; } catch (e) {}
    return { seq: 96, created: {}, responses: {}, status: {} };
  }
  function save(s) { try { localStorage.setItem(KEY, JSON.stringify(s)); } catch (e) {} }
  function pad(n, w) { n = String(n); while (n.length < w) n = '0' + n; return n; }
  function num2(n) { return Math.round(n * 100) / 100; }

  /* ── create (Junior Buyer submits the request) ── */
  window.okmQuoteCreate = function (q) {
    var s = load();
    var num = 'QUO-2026-' + pad(s.seq++, 5);
    s.created[num] = {
      num: num, submitted: SUBMIT_LABEL, submittedSort: SUBMIT_SORT,
      requestedBy: q.requestedBy, company: q.company, machine: q.machine, serial: q.serial,
      customerNote: q.customerNote || null, items: q.items
    };
    save(s);
    return num;
  };

  window.okmQuoteStatus = function (num) {
    var s = load();
    if (s.status[num]) return s.status[num];
    if (s.responses[num]) return 'responded';
    return null;
  };
  window.okmQuoteClose = function (num) { var s = load(); s.status[num] = 'closed'; save(s); };
  window.okmQuoteRawResponse = function (num) { var s = load(); return s.responses[num] ? s.responses[num].raw : null; };

  /* ── merchant responds ──
     rows: [{action:'none'|'price'|'partno'|'invalid'|'other', priceVal, partnVal, reasonVal, otherVal, listPrice, qty}] */
  window.okmQuoteRespond = function (num, rows, replyText, discountPct, shipping) {
    var s = load();
    var disc = parseFloat(discountPct) || 0, ship = parseFloat(shipping) || 0;
    var detailItems = rows.map(function (r) {
      var o = { qty: r.qty, listPrice: r.listPrice };
      if (r.action === 'none')       { o.action = 'price';  o.priceVal = String(r.listPrice); }
      else if (r.action === 'price') { o.action = 'price';  o.priceVal = String(r.priceVal); }
      else if (r.action === 'partno'){ o.action = 'partno'; o.partnVal = r.partnVal; }
      else                           { o.action = 'other';  o.otherVal = r.reasonVal || r.otherVal || ''; }
      return o;
    });
    s.responses[num] = {
      raw:    { items: rows, replyText: replyText || '', submittedAt: RESP_LABEL, discountPct: disc, shipping: ship },
      detail: { items: detailItems, replyText: replyText || '', submittedAt: RESP_LABEL, discountPct: disc, shipping: ship }
    };
    delete s.status[num];
    save(s);
  };

  /* ── helpers to compute the quoted subtotal ── */
  function quotedSubtotal(d) {
    var f = 1 - (d.discountPct || 0) / 100, t = 0;
    d.items.forEach(function (i) { if (i.action === 'price') t += i.qty * num2(parseFloat(i.priceVal) * f); });
    return num2(t);
  }

  /* ── overlay for customer detail pages (DATA map: junior/senior quote detail) ── */
  window.okmQuoteOverlayDetail = function (DATA) {
    var s = load();
    Object.keys(s.created).forEach(function (num) {
      var c = s.created[num];
      DATA[num] = {
        num: num, submitted: c.submitted, status: 'open', expiry: EXPIRY_LABEL, expirySort: EXPIRY_SORT,
        requestedBy: c.requestedBy, company: c.company, poRef: null, linkedOrderId: null,
        customerNote: c.customerNote, note: null,
        steps: [ { label: 'Open', date: c.submitted, s: 'active' }, { label: 'Responded', date: '—', s: 'pending' }, { label: 'Closed', date: '—', s: 'pending' } ],
        items: c.items.map(function (i) { return { name: i.name, pn: i.pn, desc: i.desc || '', mach: i.mach, ser: i.ser, qty: i.qty, unit: null, listPrice: i.listPrice }; }),
        sum: null
      };
    });
    Object.keys(s.responses).forEach(function (num) {
      var q = DATA[num]; if (!q) return;
      var d = s.responses[num].detail;
      q.status = 'responded';
      q.expiry = EXPIRY_LABEL; q.expirySort = EXPIRY_SORT;
      q.note = 'The merchant has reviewed and priced your quote request. Review the quoted prices below and add the items to your cart to proceed.';
      q.steps = [ { label: 'Open', date: q.submitted, s: 'done' }, { label: 'Responded', date: d.submittedAt, s: 'active' }, { label: 'Closed', date: '—', s: 'pending' } ];
      q.items.forEach(function (it, idx) { if (d.items[idx] && d.items[idx].listPrice) it.listPrice = d.items[idx].listPrice; });
      var sub = quotedSubtotal(d);
      q.sum = { subtotal: sub, total: sub };
      q.dealerResponse = d;
    });
    return DATA;
  };

  /* ── overlay for the merchant page (dealer-quote-response DATA map) ── */
  window.okmQuoteOverlayDealer = function (DATA) {
    var s = load();
    Object.keys(s.created).forEach(function (num) {
      var c = s.created[num];
      DATA[num] = {
        num: num, submitted: c.submitted, customer: c.requestedBy, company: c.company,
        machine: c.machine, serial: c.serial, customerNote: c.customerNote,
        items: c.items.map(function (i) { return { name: i.name, pn: i.pn, desc: i.desc || '', mach: i.mach, ser: i.ser, qty: i.qty, listPrice: i.listPrice }; })
      };
    });
    return DATA;
  };

  /* ── rows for My Quotes lists (junior / senior / dealer) ── */
  window.okmQuoteListRows = function () {
    var s = load();
    return Object.keys(s.created).map(function (num) {
      var c = s.created[num];
      return { num: num, submitted: c.submitted, submittedSort: c.submittedSort, expiry: null, expirySort: 0,
               items: c.items.length, total: null, status: 'open', orderedFor: c.company };
    });
  };

  /* expiry/total for rows that have a stored response */
  window.okmQuoteRowPatch = function (row) {
    var s = load(); var r = s.responses[row.num];
    if (r) { row.expiry = EXPIRY_LABEL; row.expirySort = EXPIRY_SORT; row.total = quotedSubtotal(r.detail); }
    return row;
  };

  /* ── cart hand-off (Senior Buyer / Admin accepts) ── */
  window.okmQuoteAddToCart = function (q, dr, idx, itm) {
    var d = (load().responses[q.num] || {}).detail || { discountPct: 0 };
    var price = dr.action === 'price' ? parseFloat(dr.priceVal) : (itm.listPrice || dr.listPrice);
    var net = num2(price * (1 - (d.discountPct || 0) / 100));
    var cart = [];
    try { cart = JSON.parse(localStorage.getItem('okmCartFromQuote') || '[]'); } catch (e) {}
    cart = cart.filter(function (c) { return !(c.quoteId === q.num && c.idx === idx); });
    cart.push({ quoteId: q.num, idx: idx, name: itm.name, pn: itm.pn, mach: itm.mach, qty: dr.qty || itm.qty, unit: net, listPrice: price, discountPct: d.discountPct || 0 });
    try { localStorage.setItem('okmCartFromQuote', JSON.stringify(cart)); } catch (e) {}
    return net;
  };

  window.okmQuoteReset = function () { try { localStorage.removeItem(KEY); localStorage.removeItem('okmCartFromQuote'); } catch (e) {} };
})();
