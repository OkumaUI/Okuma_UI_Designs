/* ════════════════════════════════════════════════════════════════
   Okuma Parts Portal — Buyer roles (prototype helper)
   Used by: shopping-lists.html, shopping-list-detail.html
   Include AFTER components.js.

   Provides
     • "Shopping Lists" entry in the left sidebar, customer role only
       (added here so components.js does not need to change; fold into
        SIDEBAR_ITEMS when this flow is approved)
     • Prototype role switcher: Junior Buyer <-> Senior Buyer / Company Admin
       (localStorage key `okmBuyerRole`: 'junior' | 'senior')
     • Toast (same look as quote-detail .toast) and confirm modal
       (uses the shared csw-* classes injected by components.js)

   Role model — from "BigCommerce B2B Buyer Portal: Shopping List Approval
   and Quote Workflows":
     Junior Buyer : builds lists / quote requests and submits them.
                    Cannot approve or check out.
     Senior Buyer / Company Admin : approves or rejects lists, reviews
                    finalized quotes, completes checkout.
   ════════════════════════════════════════════════════════════════ */
(function () {
  'use strict';

  var KEY = 'okmBuyerRole';
  var USERS = {
    junior: { name: 'James Hartwell', title: 'Junior Buyer' },
    senior: { name: 'Karen Doyle',    title: 'Senior Buyer' }
  };

  /* Role comes from the page path: junior-*.html / senior-*.html (falls back to the last saved role) */
  var pm = /(?:^|\/)(junior|senior)-[^\/]*\.html$/i.exec(window.location.pathname);
  var PATH_ROLE = pm ? pm[1].toLowerCase() : null;
  if (PATH_ROLE) { try { localStorage.setItem(KEY, PATH_ROLE); } catch (e) {} }
  window.okmBuyerRole = function () { return (PATH_ROLE || localStorage.getItem(KEY)) === 'senior' ? 'senior' : 'junior'; };
  window.okmBuyerUser = function () { return USERS[window.okmBuyerRole()]; };
  window.okmSetBuyerRole = function (r) { localStorage.setItem(KEY, r === 'senior' ? 'senior' : 'junior'); };

  /* ---------- shared styles ---------- */
  var css = [
    /* slim role chip */
    '.role-chip{display:flex;align-items:center;gap:10px;flex-wrap:wrap;margin:-8px 0 18px;font-size:12px;color:#717171}',
    '.role-chip strong{color:#1A1A1A}',
    '.role-chip__dot{width:8px;height:8px;border-radius:50%;background:#005EB8;flex-shrink:0}',
    '.role-chip__dot--senior{background:#E08A00}',
    '.role-chip__sw{margin-left:6px;padding-left:12px;border-left:1px solid #DEDEDE;color:#005EB8;font-weight:700;text-decoration:none}',
    '.role-chip__sw:hover{text-decoration:underline}',
    /* toast — identical to quote-detail .toast */
    '@keyframes okm-toast-in{from{opacity:0;transform:translateX(60px)}to{opacity:1;transform:translateX(0)}}',
    '@keyframes okm-toast-out{from{opacity:1;transform:translateX(0)}to{opacity:0;transform:translateX(60px)}}',
    '.okm-toast{position:fixed;top:28px;right:28px;min-width:300px;max-width:360px;background:#fff;border-radius:8px;',
    'box-shadow:0 4px 24px rgba(0,0,0,.14);display:none;flex-direction:row;overflow:hidden;z-index:10000;',
    'animation:okm-toast-in .28s cubic-bezier(.22,1,.36,1)}',
    '.okm-toast.show{display:flex}.okm-toast.hiding{animation:okm-toast-out .22s ease forwards}',
    '.okm-toast__accent{width:5px;flex-shrink:0;background:#2E7D32}',
    '.okm-toast__body{flex:1;padding:14px 12px 14px 14px;display:flex;flex-direction:column;gap:4px}',
    '.okm-toast__hdr{color:#2E7D32;font-size:12px;font-weight:700;text-transform:uppercase;letter-spacing:.4px}',
    '.okm-toast__msg{font-size:14px;color:#4B4B4B;line-height:1.45;font-family:"Helvetica Neue",Helvetica,Arial,sans-serif}',
    '.okm-toast__close{align-self:flex-start;margin:10px 10px 0 0;background:none;border:none;cursor:pointer;font-size:18px;color:#6E6E6E;line-height:1;padding:2px 4px}',
    '.okm-toast__close:hover{color:#111}',
    /* modal extras on top of shared csw-* */
    '.csw-modal__act .csw-btn{white-space:nowrap;padding-left:14px;padding-right:14px}',
    '.csw-btn--danger{background:#C0392B;border:1px solid #C0392B;color:#fff}.csw-btn--danger:hover{background:#A93226;border-color:#A93226}',
    '.csw-note-lbl{display:block;font-size:11px;font-weight:700;text-transform:uppercase;letter-spacing:.4px;color:#717171;margin-bottom:6px}',
    '.csw-note{width:100%;min-height:84px;border:1px solid #DEDEDE;border-radius:4px;padding:10px 12px;',
    'font:13px "Helvetica Neue",Helvetica,Arial,sans-serif;color:#1A1A1A;resize:vertical}',
    '.csw-note:focus{outline:none;border-color:#005EB8}'
  ].join('');
  var st = document.createElement('style');
  st.textContent = css;
  document.head.appendChild(st);

  /* ---------- sidebar: add "Shopping Lists" after My Quotes (customer role only) ---------- */
  (function addSidebarItem() {
    var nav = document.getElementById('okumaSidebar');
    /* components.js now renders this item natively; keep the shim only as a fallback */
    if (!nav || nav.querySelector('[data-okm="lists"]') || nav.querySelector('a[href$="shopping-lists.html"]')) return;
    var u = (typeof okuma_getUser === 'function') ? okuma_getUser() : null;
    if (u && u.role === 'dealer') return;
    /* components.js replaces the #okuma-sidebar placeholder, so key off the URL */
    var active = /shopping-list/i.test(window.location.pathname);
    var a = document.createElement('a');
    a.href = 'shopping-lists.html';
    a.className = 'sidebar-item' + (active ? ' active' : '');
    a.setAttribute('data-okm', 'lists');
    if (active) a.setAttribute('aria-current', 'page');
    a.innerHTML = '<svg viewBox="0 0 20 20" fill="none" aria-hidden="true">' +
      '<path d="M4 4.5h12M4 10h12M4 15.5h7" stroke="currentColor" stroke-width="2" stroke-linecap="round"/>' +
      '<path d="M13.5 15l1.5 1.5 3-3.2" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/></svg>' +
      '<span>Shopping Lists</span>';
    var quotes = nav.querySelector('a[href="my-quotes.html"]');
    if (quotes && quotes.nextSibling) nav.insertBefore(a, quotes.nextSibling);
    else nav.appendChild(a);
  })();

  /* ---------- slim role chip (replaces the toggle bar) ---------- */
  window.okmRenderRoleBar = function (mountId, hints) {
    var el = document.getElementById(mountId);
    if (!el) return;
    var r = window.okmBuyerRole(), o = r === 'senior' ? 'junior' : 'senior', u = USERS[r];
    var file = window.location.pathname.split('/').pop() || '';
    var other = PATH_ROLE ? file.replace(/^(junior|senior)-/i, o + '-') + window.location.search : 'approval-flow.html';
    /* only the Junior Buyer builds lists, so the builder has no Senior counterpart */
    if (/shopping-list-new\.html$/i.test(file)) other = 'senior-shopping-lists.html';
    el.innerHTML = '<div class="role-chip" title="' + (hints[r] || '').replace(/"/g, '&quot;') + '">' +
      '<span class="role-chip__dot role-chip__dot--' + r + '"></span>' +
      '<span><strong>' + u.name + '</strong> · ' + (r === 'senior' ? 'Senior Buyer / Company Admin' : 'Junior Buyer') + '</span>' +
      '<a class="role-chip__sw" href="' + other + '">Switch to ' + (o === 'senior' ? 'Senior Buyer' : 'Junior Buyer') + ' view</a></div>';
  };

  /* ---------- toast ---------- */
  var toastEl, toastTimer;
  function hideToast() {
    if (!toastEl) return;
    toastEl.classList.add('hiding');
    toastEl.addEventListener('animationend', function h() {
      toastEl.classList.remove('show', 'hiding');
      toastEl.removeEventListener('animationend', h);
    });
  }
  window.okmToast = function (header, msg) {
    if (!toastEl) {
      toastEl = document.createElement('div');
      toastEl.className = 'okm-toast';
      toastEl.setAttribute('role', 'status');
      toastEl.setAttribute('aria-live', 'polite');
      toastEl.innerHTML = '<div class="okm-toast__accent"></div><div class="okm-toast__body">' +
        '<div class="okm-toast__hdr"></div><div class="okm-toast__msg"></div></div>' +
        '<button class="okm-toast__close" type="button" aria-label="Dismiss">&times;</button>';
      document.body.appendChild(toastEl);
      toastEl.querySelector('.okm-toast__close').addEventListener('click', function () { clearTimeout(toastTimer); hideToast(); });
    }
    toastEl.querySelector('.okm-toast__hdr').textContent = '✓ ' + header;
    toastEl.querySelector('.okm-toast__msg').textContent = msg || '';
    toastEl.classList.remove('hiding');
    toastEl.classList.add('show');
    clearTimeout(toastTimer);
    toastTimer = setTimeout(hideToast, 4500);
  };

  /* ---------- confirm modal (csw-* classes from components.js) ---------- */
  /* okmConfirm({title, body, confirmLabel, danger, withNote, noteLabel, notePlaceholder}, cb(noteText)) */
  window.okmConfirm = function (o, cb) {
    var m = document.createElement('div');
    m.className = 'csw-overlay open';
    m.innerHTML = '<div class="csw-modal" role="dialog" aria-modal="true" aria-label="' + o.title + '">' +
      '<div class="csw-modal__hdr"><h2 class="csw-modal__ttl">' + o.title + '</h2>' +
        '<button class="csw-modal__cls" type="button" data-x="cancel" aria-label="Close">' +
        '<svg width="18" height="18" viewBox="0 0 18 18" fill="none" stroke="white" stroke-width="2" stroke-linecap="round" aria-hidden="true"><path d="M4 4l10 10M14 4L4 14"/></svg></button></div>' +
      '<div class="csw-modal__bdy"><p>' + o.body + '</p>' +
        (o.withNote ? '<div><label class="csw-note-lbl" for="okmNote">' + (o.noteLabel || 'Comment (optional)') + '</label>' +
          '<textarea class="csw-note" id="okmNote" placeholder="' + (o.notePlaceholder || '') + '"></textarea></div>' : '') +
        '<div class="csw-modal__div"></div>' +
        '<div class="csw-modal__act">' +
          '<button class="csw-btn csw-btn--cancel" type="button" data-x="cancel">Cancel</button>' +
          (o.altLabel ? '<button class="csw-btn csw-btn--cancel" type="button" data-x="alt">' + o.altLabel + '</button>' : '') +
          '<button class="csw-btn ' + (o.danger ? 'csw-btn--danger' : 'csw-btn--confirm') + '" type="button" data-x="ok">' + o.confirmLabel + '</button>' +
        '</div></div></div>';
    document.body.appendChild(m);
    document.body.style.overflow = 'hidden';
    function close() {
      if (m.parentNode) m.parentNode.removeChild(m);
      document.body.style.overflow = '';
      document.removeEventListener('keydown', esc);
    }
    function esc(e) { if (e.key === 'Escape') close(); }
    document.addEventListener('keydown', esc);
    m.addEventListener('click', function (e) { if (e.target === m) close(); });
    Array.prototype.forEach.call(m.querySelectorAll('[data-x="cancel"]'), function (b) { b.addEventListener('click', close); });
    function done(which) {
      var t = m.querySelector('#okmNote');
      var note = t ? t.value.trim() : '';
      close();
      if (cb) cb(note, which);
    }
    m.querySelector('[data-x="ok"]').addEventListener('click', function () { done('ok'); });
    var altBtn = m.querySelector('[data-x="alt"]');
    if (altBtn) altBtn.addEventListener('click', function () { done('alt'); });
    var first = m.querySelector('textarea') || m.querySelector('[data-x="ok"]');
    if (first) first.focus();
  };
})();
