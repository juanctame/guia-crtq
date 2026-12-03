/* GUIA CRTQ — puerta con clave. Se guarda en este navegador una vez aceptada.
   Ojo: es una puerta del lado del navegador, no protege los archivos en el servidor. */
(function () {
  var KEY = 'crtq-clave-ok', H = 'b3c0f4a1';
  function h(s) { var x = 2166136261; for (var i = 0; i < s.length; i++) { x ^= s.charCodeAt(i); x = Math.imul(x, 16777619) >>> 0; } return x.toString(16).padStart(8, '0'); }
  var OK = h('SOLOELBUENCOMER');
  try { if (window.top !== window && window.top.document) return; } catch (e) {}
  try { if (localStorage.getItem(KEY) === OK) return; } catch (e) {}
  var st = document.createElement('style');
  st.id = 'crtq-clave-css';
  st.textContent = 'html.crtq-cerrado body > *:not(#crtq-clave){visibility:hidden!important}html.crtq-cerrado,html.crtq-cerrado body{overflow:hidden!important}';
  document.head.appendChild(st);
  document.documentElement.classList.add('crtq-cerrado');
  function res(id, u) { var r = window.__resources; return (r && r[id]) || u; }
  function montar() {
    if (document.getElementById('crtq-clave')) return;
    var LOGO = res('crtqLogo', 'assets/logo-sticker.png'), PAPEL = res('crtqPapel', 'assets/pattern-paper.svg');
    var d = document.createElement('div');
    d.id = 'crtq-clave';
    d.setAttribute('role', 'dialog'); d.setAttribute('aria-modal', 'true'); d.setAttribute('aria-labelledby', 'crtq-clave-t');
    d.style.cssText = 'position:fixed;inset:0;z-index:2147483000;display:flex;align-items:center;justify-content:center;padding:24px;background:var(--sun-400,#F6C90E) url(' + PAPEL + ');font-family:var(--font-sans,system-ui)';
    d.innerHTML =
      '<form style="width:100%;max-width:440px;background:var(--paper-50,#FBF5E5);border:3px solid var(--ink-black,#2A1A06);box-shadow:6px 8px 0 var(--ink-black,#2A1A06);padding:36px 32px 32px;display:flex;flex-direction:column;align-items:center;gap:18px;text-align:center">' +
        '<div style="width:112px;height:112px;border-radius:50%;overflow:hidden;border:3px solid var(--ink-black,#2A1A06);box-shadow:3px 4px 0 var(--ink-black,#2A1A06);transform:rotate(-6deg);background:var(--sun-400,#F6C90E)"><img src="' + LOGO + '" alt="NO MAD CORNER" style="width:100%;height:100%;display:block;transform:scale(1.14)"></div>' +
        '<div style="font-family:var(--font-banner-brand,Oswald,sans-serif);font-size:12px;letter-spacing:.22em;text-transform:uppercase;color:var(--ink-400,#D8501A)">Guía CRTQ · 26–27</div>' +
        '<h1 id="crtq-clave-t" style="margin:0;font-family:var(--font-display,serif);font-weight:400;font-size:34px;line-height:1;text-transform:uppercase;color:var(--ink-deep,#2A1A06)">¿Cuál es la clave secreta?</h1>' +
        '<label style="width:100%;display:flex;flex-direction:column;gap:8px;text-align:left"><span style="font-family:var(--font-banner-brand,Oswald,sans-serif);font-size:12px;letter-spacing:.18em;text-transform:uppercase;color:var(--ink-deep,#2A1A06)">Contraseña</span>' +
        '<input name="clave" type="password" autocomplete="current-password" autocapitalize="characters" spellcheck="false" required style="width:100%;box-sizing:border-box;padding:14px 16px;font-family:var(--font-mono,monospace);font-size:18px;letter-spacing:.08em;color:var(--ink-black,#2A1A06);background:#fff;border:2.5px solid var(--ink-black,#2A1A06);border-radius:6px;outline:none"></label>' +
        '<p id="crtq-clave-e" role="alert" style="margin:0;min-height:20px;font-family:var(--font-mono,monospace);font-size:13px;color:var(--ink-400,#D8501A)"></p>' +
        '<button type="submit" style="width:100%;cursor:pointer;padding:14px 20px;font-family:var(--font-banner-brand,Oswald,sans-serif);font-size:14px;letter-spacing:.16em;text-transform:uppercase;background:var(--ink-400,#D8501A);color:var(--paper-0,#FFFDF5);border:2.5px solid var(--ink-black,#2A1A06);border-radius:999px;box-shadow:3px 4px 0 var(--ink-black,#2A1A06)">Entrar →</button>' +
      '</form>';
    document.body.appendChild(d);
    var f = d.querySelector('form'), inp = d.querySelector('input'), err = d.querySelector('#crtq-clave-e');
    setTimeout(function () { inp.focus(); }, 50);
    f.addEventListener('submit', function (e) {
      e.preventDefault();
      var v = String(inp.value || '').trim().toUpperCase().replace(/\s+/g, '');
      if (h(v) === OK) {
        try { localStorage.setItem(KEY, OK); } catch (x) {}
        d.remove(); st.remove(); document.documentElement.classList.remove('crtq-cerrado');
      } else {
        err.textContent = 'Esa no es. Intenta otra vez.';
        inp.value = ''; inp.focus();
        inp.style.borderColor = 'var(--ink-400,#D8501A)';
      }
    });
  }
  if (document.body) montar(); else document.addEventListener('DOMContentLoaded', montar);
})();
