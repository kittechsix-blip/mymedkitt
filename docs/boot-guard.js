// myMedKitt — Boot Guard (plain script, loaded before the app; CSP-safe, no inline handlers)
// Startup loads many module files. If any ONE fails (dropped packet, server 429), the module graph
// never runs and the page used to sit on "Loading..." forever. This script notices, reloads by itself up
// to twice (files that did arrive come from cache), then shows a message with Try again.
(function () {
  var KEY = 'medkitt-boot-retries';
  var DELAYS_MS = [1000, 4000]; // one automatic reload per entry
  var SLOW_MS = 20000;          // nothing failed but nothing opened either: offer Try again, never auto-reload
  var booted = false;
  var handling = false;
  var touched = false;

  function readCount() { try { return Number(sessionStorage.getItem(KEY) || 0); } catch (e) { return DELAYS_MS.length; } }
  function writeCount(n) { try { sessionStorage.setItem(KEY, String(n)); return true; } catch (e) { return false; } }
  function clearCount() { try { sessionStorage.removeItem(KEY); } catch (e) { /* nothing stored */ } }
  function legalShowing() {
    var el = document.getElementById('legal-splash');
    return !!el && !el.classList.contains('legal-splash-hidden');
  }

  function showMessage(titleText, bodyText) {
    var main = document.getElementById('main-content');
    if (!main || booted) return;
    var splash = document.querySelector('.splash-overlay');
    if (splash) splash.remove();
    main.innerHTML = '';
    var box = document.createElement('div');
    box.className = 'empty-state boot-failed';
    box.setAttribute('role', 'alert');
    var title = document.createElement('h3');
    title.textContent = titleText;
    var body = document.createElement('p');
    body.textContent = bodyText;
    var btn = document.createElement('button');
    btn.type = 'button';
    btn.className = 'btn-primary';
    btn.textContent = 'Try again';
    btn.style.marginTop = '20px';
    btn.addEventListener('click', function () { clearCount(); window.location.reload(); });
    box.appendChild(title); box.appendChild(body); box.appendChild(btn);
    main.appendChild(box);
  }

  /** Reload, but never wipe the legal checkboxes while someone is ticking them. */
  function reloadWhenSafe() {
    if (booted) return;
    if (touched && legalShowing()) { setTimeout(reloadWhenSafe, 500); return; }
    window.location.reload();
  }

  function onBootFailed() {
    if (booted || handling) return;
    handling = true;
    var n = readCount();
    if (navigator.onLine !== false && n < DELAYS_MS.length && writeCount(n + 1)) {
      setTimeout(reloadWhenSafe, DELAYS_MS[n]);
      return;
    }
    showMessage('myMedKitt did not finish loading', 'Part of the app did not download. Check your connection, then try again.');
  }

  ['pointerdown', 'keydown'].forEach(function (ev) {
    window.addEventListener(ev, function () { touched = true; }, { capture: true, passive: true });
  });
  // bundle/start.js, the app file, or any file it imports, failed to download: the error lands on the script tag and does not bubble.
  window.addEventListener('error', function (ev) {
    var t = ev.target;
    if (t && t.tagName === 'SCRIPT' && (t.type === 'module' || /\/bundle\/start\.js$/.test(t.src))) onBootFailed();
    // A saved older file mixed with a newer one fails at link time: that error lands on window.
    else if (/does not provide an export named/i.test(ev.message || '')) onBootFailed();
  }, true);
  // app.ts: init() rejected (a data file it loads on demand failed).
  window.addEventListener('medkitt-boot-failed', onBootFailed);
  window.addEventListener('medkitt-booted', function () { booted = true; clearCount(); });
  setTimeout(function () {
    if (!booted && !handling) showMessage('Still loading', 'This is taking longer than usual. Keep waiting, or try again.');
  }, SLOW_MS);
})();
