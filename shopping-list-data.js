/* ════════════════════════════════════════════════════════════════
   Okuma Parts Portal — Shopping List sample data (prototype only)
   Shared by shopping-lists.html and shopping-list-detail.html.
   "Today" in the prototype = Jun 26, 2026 (same as my-quotes / quote-detail).

   Statuses (labels to be validated against the client's B2B Edition config):
     draft | ready | approved | rejected | ordered
       ready = "Ready for Approval"
   Pricing = standard B2B price list / assigned contract pricing (no negotiation).
   ════════════════════════════════════════════════════════════════ */
(function () {
  'use strict';

  var P = {
    spindle: { name: 'Spindle Bearing Unit',  pn: 'SK-2291-001',     unit: 705.00 },
    coolant: { name: 'Coolant Pump Assembly', pn: 'E4809-045-017-A', unit: 560.00 },
    plate:   { name: 'Plate Bearing',         pn: '525-0100-11',     unit: 415.00 },
    chuck:   { name: 'Chuck Jaw Set (3-pc)',  pn: 'A1B-0092-330',    unit: 690.00 },
    belt:    { name: 'Servo Drive Belt',      pn: 'B0612-045-H8',    unit: 98.00  },
    oring:   { name: 'O-Ring Seal Kit',       pn: 'OR-0045-SLK',     unit: 64.00  },
    pin:     { name: 'Turret Index Pin',      pn: 'TIP-4421-K',      unit: 285.00 }
  };
  var M = {
    lu:  { mach: 'LU300-M',       ser: 'M5-2891-K' },
    mu:  { mach: 'MULTUS U3000',  ser: 'MU-9102-L' },
    lb:  { mach: 'LB2000 EX III', ser: 'LB-4431-M' }
  };
  function it(p, m, qty) {
    return { name: P[p].name, pn: P[p].pn, mach: M[m].mach, ser: M[m].ser, qty: qty, unit: P[p].unit };
  }

  var JR = 'James Hartwell', JR2 = 'Maria Lopez', SR = 'Karen Doyle';

  window.OKM_PARTS_CATALOG = P;

  window.OKM_LISTS = [
    { id: 'SL-2026-00031', name: 'Q3 Spindle Maintenance Parts', createdBy: JR,  created: 'Jun 23, 2026', createdSort: 20260623,
      submitted: 'Jun 24, 2026', submittedSort: 20260624, status: 'ready', approver: null, decided: null, decisionNote: null, orderId: null,
      items: [ it('spindle','lu',2), it('oring','lu',6), it('pin','lu',1) ] },

    { id: 'SL-2026-00029', name: 'LB2000 Coolant & Seals', createdBy: JR, created: 'Jun 24, 2026', createdSort: 20260624,
      submitted: 'Jun 25, 2026', submittedSort: 20260625, status: 'ready', approver: null, decided: null, decisionNote: null, orderId: null,
      items: [ it('coolant','lb',1), it('oring','lb',10) ] },

    { id: 'SL-2026-00027', name: 'Turret Spares Restock', createdBy: JR2, created: 'Jun 22, 2026', createdSort: 20260622,
      submitted: 'Jun 23, 2026', submittedSort: 20260623, status: 'ready', approver: null, decided: null, decisionNote: null, orderId: null,
      items: [ it('pin','mu',3), it('plate','mu',2), it('belt','mu',4) ] },

    { id: 'SL-2026-00026', name: 'LB2000 Bearing & Plate Spares', createdBy: JR2, created: 'Jun 25, 2026', createdSort: 20260625,
      submitted: 'Jun 26, 2026', submittedSort: 20260626, status: 'ready', approver: null, decided: null, decisionNote: null, orderId: null,
      items: [ it('plate','lb',3), it('spindle','lb',1), it('oring','lb',5) ] },

    { id: 'SL-2026-00025', name: 'LU300-M Chuck & Belt Refresh', createdBy: JR, created: 'Jun 24, 2026', createdSort: 20260624,
      submitted: 'Jun 25, 2026', submittedSort: 20260625, status: 'ready', approver: null, decided: null, decisionNote: null, orderId: null,
      items: [ it('chuck','lu',1), it('belt','lu',2) ] },

    { id: 'SL-2026-00024', name: 'MULTUS Belt Replacement', createdBy: JR, created: 'Jun 19, 2026', createdSort: 20260619,
      submitted: 'Jun 20, 2026', submittedSort: 20260620, status: 'ready', approver: null, decided: null, decisionNote: null, orderId: null,
      items: [ it('belt','mu',8), it('oring','mu',4) ] },

    { id: 'SL-2026-00021', name: 'Chuck Jaw Replacement', createdBy: JR, created: 'Jun 17, 2026', createdSort: 20260617,
      submitted: 'Jun 18, 2026', submittedSort: 20260618, status: 'ready', approver: null, decided: null,
      decisionNote: null, orderId: null,
      items: [ it('chuck','lu',3), it('plate','lu',1) ] },

    { id: 'SL-2026-00018', name: 'Bearing Kit – LU300-M', createdBy: JR, created: 'Jun 08, 2026', createdSort: 20260608,
      submitted: 'Jun 09, 2026', submittedSort: 20260609, status: 'ordered', approver: SR, decided: 'Jun 10, 2026', decisionNote: 'Approved.', orderId: 'OKU-2026-00412',
      orderedOn: 'Jun 11, 2026',
      items: [ it('spindle','lu',1), it('plate','lu',2) ] },

    { id: 'SL-2026-00016', name: 'Shop Floor Consumables', createdBy: JR, created: 'Jun 05, 2026', createdSort: 20260605,
      submitted: 'Jun 26, 2026', submittedSort: 20260626, status: 'ready', approver: null, decided: null, decisionNote: null, orderId: null,
      items: [ it('oring','lb',12), it('belt','lb',6) ] },

    { id: 'SL-2026-00012', name: 'Preventive Maintenance Kit', createdBy: JR2, created: 'May 28, 2026', createdSort: 20260528,
      submitted: 'May 29, 2026', submittedSort: 20260529, status: 'ordered', approver: SR, decided: 'Jun 01, 2026', decisionNote: 'Approved.', orderId: 'OKU-2026-00389',
      orderedOn: 'Jun 02, 2026',
      items: [ it('coolant','lu',1), it('belt','lu',4), it('oring','lu',8), it('pin','lu',1) ] },

    { id: 'SL-2026-00009', name: 'Servo Belts Q2', createdBy: JR2, created: 'May 14, 2026', createdSort: 20260514,
      submitted: 'May 15, 2026', submittedSort: 20260515, status: 'ready', approver: null, decided: null,
      decisionNote: null, orderId: null,
      items: [ it('belt','mu',12) ] }
  ];

  /* ── Prototype persistence (localStorage `okmListStore`) ─────────────
     Lets a status change made on one page / role show up on the others, so the
     Junior -> Senior -> checkout hand-offs can be walked end to end.
       { saved: { id: list }, deleted: [ids], seq: n }                        */
  var STORE_KEY = 'okmListStore', TODAY = 'Jun 26, 2026', TODAY_SORT = 20260626;
  function readStore() {
    try { var s = JSON.parse(localStorage.getItem(STORE_KEY) || '{}'); s.saved = s.saved || {}; s.deleted = s.deleted || []; s.seq = s.seq || 33; return s; }
    catch (e) { return { saved: {}, deleted: [], seq: 33 }; }
  }
  function writeStore(s) { try { localStorage.setItem(STORE_KEY, JSON.stringify(s)); } catch (e) {} }
  window.OKM_TODAY = TODAY; window.OKM_TODAY_SORT = TODAY_SORT;

  var SEED = window.OKM_LISTS;
  window.okmLoadLists = function () {
    var s = readStore(), seen = {};
    var out = SEED.filter(function (l) { return s.deleted.indexOf(l.id) < 0; }).map(function (l) {
      seen[l.id] = 1; return s.saved[l.id] ? s.saved[l.id] : l;
    });
    Object.keys(s.saved).forEach(function (id) { if (!seen[id] && s.deleted.indexOf(id) < 0) out.push(s.saved[id]); });
    out.sort(function (a, b) { return (b.createdSort - a.createdSort) || (a.id < b.id ? 1 : -1); });
    return out;
  };
  window.okmGetList = function (id) {
    return window.okmLoadLists().filter(function (l) { return l.id === id; })[0] || null;
  };
  window.okmSaveList = function (l) { var s = readStore(); s.saved[l.id] = JSON.parse(JSON.stringify(l)); writeStore(s); };
  window.okmDeleteList = function (id) { var s = readStore(); delete s.saved[id]; if (s.deleted.indexOf(id) < 0) s.deleted.push(id); writeStore(s); };
  window.okmNextListId = function () { var s = readStore(); s.seq += 1; writeStore(s); return 'SL-2026-' + ('00000' + s.seq).slice(-5); };
  window.okmResetDemo = function () { try { localStorage.removeItem(STORE_KEY); localStorage.removeItem('okmQuoteStore'); localStorage.removeItem('okmCartFromList'); localStorage.removeItem('okmCartFromQuote'); } catch (e) {} };
  window.OKM_LISTS = window.okmLoadLists();

  window.okmListTotal = function (l) {
    return l.items.reduce(function (s, i) { return s + i.qty * i.unit; }, 0);
  };
  window.okmFmt = function (n) {
    return '$' + n.toFixed(2).replace(/\B(?=(\d{3})+(?!\d))/g, ',');
  };
  window.OKM_LIST_STATUS = {
    draft:    { label: 'Draft',              cls: 'status-badge--draft'    },
    ready:    { label: 'Ready for Approval', cls: 'status-badge--ready'    },
    approved: { label: 'Approved',           cls: 'status-badge--approved' },
    rejected: { label: 'Rejected',           cls: 'status-badge--rejected' },
    ordered:  { label: 'Ordered',            cls: 'status-badge--ordered'  }
  };
})();
