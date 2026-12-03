/* GUIA CRTQ — usuarios, visitas, notas y favoritos (se guardan en este navegador).
   Admin secreto: 5 clics seguidos en el logo de la cabecera ([data-crtq-logo]). */
(function () {
  var KEY = 'crtq-usuarios-v1', SES = 'crtq-sesion-v1';
  var ADMIN = { u: 'JuanCT', h: '9e64a73aaae6bfe0ab7c8789caab5ed2c366a765e74cea13e26f4cf4572c9427' };
  function hash(u, p) {
    return crypto.subtle.digest('SHA-256', new TextEncoder().encode('crtq|' + u + '|' + p)).then(function (b) {
      return Array.prototype.map.call(new Uint8Array(b), function (x) { return x.toString(16).padStart(2, '0'); }).join('');
    });
  }
  function db() { try { var d = JSON.parse(localStorage.getItem(KEY) || '{}'); d.usuarios = d.usuarios || {}; d.favoritos = d.favoritos || {}; return d; } catch (e) { return { usuarios: {}, favoritos: {} }; } }
  function guardar(d) { try { localStorage.setItem(KEY, JSON.stringify(d)); } catch (e) {} avisar(); }
  function avisar() { window.dispatchEvent(new Event('crtq-usuarios')); }
  function sesion() { try { return JSON.parse(localStorage.getItem(SES) || 'null'); } catch (e) { return null; } }
  function setSesion(s) { try { if (s) localStorage.setItem(SES, JSON.stringify(s)); else localStorage.removeItem(SES); } catch (e) {} avisar(); }
  function yo() { var s = sesion(); if (!s || s.admin) return null; var d = db(); return d.usuarios[s.u] ? { d: d, u: d.usuarios[s.u] } : null; }

  var API = {
    sesion: sesion,
    esAdmin: function () { var s = sesion(); return !!(s && s.admin); },
    usuario: function () { var s = sesion(); return s && !s.admin ? s.u : null; },
    login: function (u, p, admin) {
      u = String(u || '').trim();
      return hash(u, p).then(function (h) {
        if (admin) { if (u === ADMIN.u && h === ADMIN.h) { setSesion({ u: u, admin: true }); return true; } return false; }
        var x = db().usuarios[u]; if (x && x.h === h) { setSesion({ u: u }); return true; } return false;
      });
    },
    salir: function () { setSesion(null); },
    usuarios: function () { var d = db(); return Object.keys(d.usuarios).sort().map(function (k) { var x = d.usuarios[k]; return { u: k, visitados: Object.keys(x.visitados || {}).length, notas: Object.keys(x.notas || {}).reduce(function (s, id) { return s + x.notas[id].length; }, 0) }; }); },
    crearUsuario: function (u, p, publico) {
      if (!publico && !API.esAdmin()) return Promise.resolve('Solo el administrador puede crear usuarios.');
      u = String(u || '').trim(); if (!u || !p) return Promise.resolve('Escribe usuario y contraseña.');
      if (u.length < 3) return Promise.resolve('El usuario necesita al menos 3 caracteres.');
      if (String(p).length < 6) return Promise.resolve('La contraseña necesita al menos 6 caracteres.');
      if (u === ADMIN.u) return Promise.resolve('Ese nombre no está disponible.');
      var d = db(); if (d.usuarios[u]) return Promise.resolve('Ese usuario ya existe.');
      return hash(u, p).then(function (h) { d.usuarios[u] = { h: h, visitados: {}, notas: {}, creado: new Date().toISOString() }; guardar(d); return ''; });
    },
    borrarUsuario: function (u) { if (!API.esAdmin()) return; var d = db(); delete d.usuarios[u]; guardar(d); },
    visitado: function (id) { var y = yo(); return !!(y && y.u.visitados && y.u.visitados[id]); },
    totalVisitados: function () { var y = yo(); return y ? Object.keys(y.u.visitados || {}).length : 0; },
    toggleVisitado: function (id) { var y = yo(); if (!y) return; y.u.visitados = y.u.visitados || {}; if (y.u.visitados[id]) delete y.u.visitados[id]; else y.u.visitados[id] = new Date().toISOString().slice(0, 10); guardar(y.d); },
    notas: function (id) { var y = yo(); return y && y.u.notas && y.u.notas[id] ? y.u.notas[id].slice() : []; },
    agregarNota: function (id, t) { t = String(t || '').trim(); var y = yo(); if (!y || !t) return; y.u.notas = y.u.notas || {}; (y.u.notas[id] = y.u.notas[id] || []).push({ t: t, f: new Date().toISOString().slice(0, 10) }); guardar(y.d); },
    borrarNota: function (id, i) { var y = yo(); if (!y || !y.u.notas || !y.u.notas[id]) return; y.u.notas[id].splice(i, 1); if (!y.u.notas[id].length) delete y.u.notas[id]; guardar(y.d); },
    favorito: function (catId) { return db().favoritos[catId] || null; },
    setFavorito: function (catId, id) { if (!API.esAdmin()) return; var d = db(); if (d.favoritos[catId] === id) delete d.favoritos[catId]; else d.favoritos[catId] = id; guardar(d); },
    registrar: function (u, p) { return API.crearUsuario(u, p, true).then(function (m) { if (m) return m; setSesion({ u: String(u).trim() }); return ''; }); },
    abrirLogin: function (admin) { modal(admin); },
    abrirRegistro: function () { registro(); },
    abrirPanel: function () { panel(); }
  };
  window.CRTQ_U = API;

  /* ---------- UI ---------- */
  var INK = '#2A1A06', PAPEL = '#FBF5E5', VER = '#D8501A', SOL = '#F6C90E';
  function el(tag, st, txt) { var e = document.createElement(tag); if (st) e.style.cssText = st; if (txt != null) e.textContent = txt; return e; }
  var BTN = 'font-family:var(--font-banner-brand),sans-serif;font-size:12px;letter-spacing:.14em;text-transform:uppercase;padding:11px 18px;border:2px solid ' + INK + ';border-radius:999px;cursor:pointer;box-shadow:2px 3px 0 ' + INK + ';';
  var INP = 'width:100%;box-sizing:border-box;padding:11px 12px;font-family:var(--font-mono),monospace;font-size:14px;border:2px solid ' + INK + ';border-radius:6px;background:#fff;color:' + INK + ';';
  function capa() {
    cerrar();
    var bg = el('div', 'position:fixed;inset:0;z-index:9000;background:rgba(42,26,6,.55);display:flex;align-items:center;justify-content:center;padding:20px;');
    bg.id = 'crtq-u-capa';
    bg.addEventListener('click', function (e) { if (e.target === bg) cerrar(); });
    var box = el('div', 'width:min(440px,100%);max-height:calc(100vh - 40px);overflow:auto;background:' + PAPEL + ';border:2.5px solid ' + INK + ';box-shadow:6px 8px 0 ' + INK + ';padding:26px 24px;color:' + INK + ';');
    bg.appendChild(box); document.body.appendChild(bg);
    return box;
  }
  function cerrar() { var c = document.getElementById('crtq-u-capa'); if (c) c.remove(); }
  function titulo(box, eyebrow, t) {
    box.appendChild(el('div', 'font-family:var(--font-banner-brand),sans-serif;font-size:11px;letter-spacing:.22em;text-transform:uppercase;color:' + VER, eyebrow));
    box.appendChild(el('div', 'margin-top:6px;font-family:var(--font-display),serif;font-size:30px;line-height:1;text-transform:uppercase', t));
  }
  function modal(admin) {
    var box = capa();
    titulo(box, admin ? 'Acceso restringido' : 'Pasaporte CRTQ', admin ? 'Administración' : 'Entrar');
    var f = el('form', 'margin-top:18px;display:flex;flex-direction:column;gap:10px');
    var u = el('input', INP); u.placeholder = 'Usuario'; u.autocomplete = 'username';
    var p = el('input', INP); p.type = 'password'; p.placeholder = 'Contraseña'; p.autocomplete = 'current-password';
    var err = el('div', 'min-height:16px;font-family:var(--font-mono),monospace;font-size:12px;color:' + VER);
    var go = el('button', BTN + 'background:' + VER + ';color:' + PAPEL, 'Entrar'); go.type = 'submit';
    f.append(u, p, err, go);
    if (!admin) { var r = el('button', 'margin-top:4px;padding:0;border:0;background:none;cursor:pointer;text-align:left;font-family:var(--font-mono),monospace;font-size:12px;color:' + INK + ';text-decoration:underline', '¿No tienes cuenta? Crea tu pasaporte →'); r.type = 'button'; r.onclick = registro; f.appendChild(r); }
    f.addEventListener('submit', function (e) {
      e.preventDefault(); err.textContent = '';
      API.login(u.value, p.value, admin).then(function (ok) { if (!ok) { err.textContent = 'Usuario o contraseña incorrectos.'; return; } if (admin) panel(); else cerrar(); });
    });
    box.appendChild(f); setTimeout(function () { u.focus(); }, 30);
  }
  function registro() {
    var box = capa();
    titulo(box, 'Pasaporte CRTQ', 'Crear cuenta');
    box.appendChild(el('p', 'margin:10px 0 0;font-family:var(--font-serif),serif;font-size:15px;line-height:1.45', 'Marca los lugares que visitas y deja tus notas al margen. Se guardan en este navegador.'));
    var f = el('form', 'margin-top:16px;display:flex;flex-direction:column;gap:10px');
    var u = el('input', INP); u.placeholder = 'Elige un usuario'; u.autocomplete = 'username';
    var p = el('input', INP); p.type = 'password'; p.placeholder = 'Contraseña (mínimo 6)'; p.autocomplete = 'new-password';
    var p2 = el('input', INP); p2.type = 'password'; p2.placeholder = 'Repite la contraseña'; p2.autocomplete = 'new-password';
    var err = el('div', 'min-height:16px;font-family:var(--font-mono),monospace;font-size:12px;color:' + VER);
    var go = el('button', BTN + 'background:' + VER + ';color:' + PAPEL, 'Crear mi cuenta'); go.type = 'submit';
    var v = el('button', 'margin-top:2px;padding:0;border:0;background:none;cursor:pointer;text-align:left;font-family:var(--font-mono),monospace;font-size:12px;color:' + INK + ';text-decoration:underline', 'Ya tengo cuenta → Entrar'); v.type = 'button'; v.onclick = function () { modal(false); };
    f.append(u, p, p2, err, go, v);
    f.addEventListener('submit', function (e) {
      e.preventDefault(); err.textContent = '';
      if (p.value !== p2.value) { err.textContent = 'Las contraseñas no coinciden.'; return; }
      API.registrar(u.value, p.value).then(function (m) { if (m) err.textContent = m; else cerrar(); });
    });
    box.appendChild(f); setTimeout(function () { u.focus(); }, 30);
  }
  function panel() {
    var s = sesion(); if (!s) return modal(false);
    var box = capa();
    if (!s.admin) {
      titulo(box, 'Pasaporte CRTQ', s.u);
      box.appendChild(el('p', 'margin:14px 0 0;font-family:var(--font-serif),serif;font-size:16px;line-height:1.5', 'Llevas ' + API.totalVisitados() + ' lugares visitados. Marca cada visita en su ficha y deja tus notas al margen.'));
      var x = el('button', BTN + 'margin-top:18px;background:#fff;color:' + INK, 'Cerrar sesión'); x.onclick = function () { API.salir(); cerrar(); };
      box.appendChild(x); return;
    }
    titulo(box, 'Administración · ' + s.u, 'Usuarios');
    var lista = el('div', 'margin-top:14px;display:flex;flex-direction:column;border-top:2px solid ' + INK);
    var us = API.usuarios();
    if (!us.length) lista.appendChild(el('div', 'padding:10px 0;font-family:var(--font-mono),monospace;font-size:12px;color:#8F7543', 'Todavía no hay usuarios.'));
    us.forEach(function (x) {
      var row = el('div', 'display:flex;align-items:center;gap:10px;padding:9px 0;border-bottom:1px dashed ' + INK + ';font-family:var(--font-mono),monospace;font-size:13px');
      row.appendChild(el('b', 'flex:1 1 auto', x.u));
      row.appendChild(el('span', 'color:#8F7543;font-size:11px', x.visitados + ' visitas · ' + x.notas + ' notas'));
      var del = el('button', 'border:0;background:none;color:' + VER + ';cursor:pointer;font-family:inherit;font-size:12px', 'Borrar');
      del.onclick = function () { if (confirm('¿Borrar a ' + x.u + ' y todas sus notas?')) { API.borrarUsuario(x.u); panel(); } };
      row.appendChild(del); lista.appendChild(row);
    });
    box.appendChild(lista);
    var f = el('form', 'margin-top:18px;display:flex;flex-direction:column;gap:8px');
    f.appendChild(el('div', 'font-family:var(--font-banner-brand),sans-serif;font-size:11px;letter-spacing:.2em;text-transform:uppercase', 'Nuevo usuario'));
    var u = el('input', INP); u.placeholder = 'Usuario';
    var p = el('input', INP); p.placeholder = 'Contraseña'; p.type = 'text';
    var err = el('div', 'min-height:14px;font-family:var(--font-mono),monospace;font-size:12px;color:' + VER);
    var go = el('button', BTN + 'background:' + SOL + ';color:' + INK, 'Crear usuario'); go.type = 'submit';
    f.append(u, p, err, go);
    f.addEventListener('submit', function (e) { e.preventDefault(); API.crearUsuario(u.value, p.value).then(function (m) { if (m) err.textContent = m; else panel(); }); });
    box.appendChild(f);
    box.appendChild(el('p', 'margin:16px 0 0;font-family:var(--font-mono),monospace;font-size:11px;line-height:1.5;color:#8F7543', 'Para marcar el favorito de cada capítulo, usa «★ Favorito» en la ficha del lugar.'));
    var x = el('button', BTN + 'margin-top:14px;background:#fff;color:' + INK, 'Cerrar sesión'); x.onclick = function () { API.salir(); cerrar(); };
    box.appendChild(x);
  }


  /* ---------- Fotos del admin (IndexedDB, se aplican sobre CRTQ_FOTOS) ---------- */
  var FDB = null;
  function idb() {
    if (FDB) return FDB;
    FDB = new Promise(function (res, rej) { var r = indexedDB.open('crtq-fotos-admin', 1); r.onupgradeneeded = function () { r.result.createObjectStore('f'); }; r.onsuccess = function () { res(r.result); }; r.onerror = function () { rej(r.error); }; });
    return FDB;
  }
  function tx(modo, fn) { return idb().then(function (d) { return new Promise(function (res, rej) { var t = d.transaction('f', modo), st = t.objectStore('f'), out = fn(st); t.oncomplete = function () { res(out && out.result); }; t.onerror = function () { rej(t.error); }; }); }); }
  var ORIG = {};
  function aplicarFoto(id, url) {
    var F = window.CRTQ_FOTOS = window.CRTQ_FOTOS || {};
    if (!(id in ORIG)) ORIG[id] = F[id] || null;
    if (url) F[id] = { src: url, credito: 'Foto: CRTQ', propia: true };
    else if (ORIG[id]) F[id] = ORIG[id]; else delete F[id];
  }
  function reducir(file) {
    return new Promise(function (res, rej) {
      var img = new Image(), u = URL.createObjectURL(file);
      img.onload = function () {
        var M = 2400, k = Math.min(1, M / Math.max(img.naturalWidth, img.naturalHeight));
        var c = document.createElement('canvas'); c.width = Math.round(img.naturalWidth * k); c.height = Math.round(img.naturalHeight * k);
        c.getContext('2d').drawImage(img, 0, 0, c.width, c.height); URL.revokeObjectURL(u); res(c.toDataURL('image/jpeg', 0.9));
      };
      img.onerror = function () { URL.revokeObjectURL(u); rej(new Error('imagen')); };
      img.src = u;
    });
  }
  API.guardarFoto = function (id, file) {
    if (!API.esAdmin() || !file || !/^image\//.test(file.type)) return Promise.resolve();
    return reducir(file).then(function (url) { return tx('readwrite', function (st) { st.put(url, id); }).then(function () { aplicarFoto(id, url); avisar(); }); });
  };
  API.cambiarFoto = function (id) {
    if (!API.esAdmin()) return;
    var inp = document.createElement('input'); inp.type = 'file'; inp.accept = 'image/*';
    inp.onchange = function () { if (inp.files[0]) API.guardarFoto(id, inp.files[0]); };
    inp.click();
  };
  API.quitarFoto = function (id) { if (!API.esAdmin()) return; tx('readwrite', function (st) { st.delete(id); }).then(function () { aplicarFoto(id, null); avisar(); }); };
  API.fotoPropia = function (id) { var f = (window.CRTQ_FOTOS || {})[id]; return !!(f && f.propia); };
  API.fotosListas = idb().then(function (d) {
    return new Promise(function (res) { var t = d.transaction('f', 'readonly'), st = t.objectStore('f'), out = {}; var c = st.openCursor(); c.onsuccess = function () { var k = c.result; if (k) { out[k.key] = k.value; k.continue(); } else res(out); }; c.onerror = function () { res({}); }; });
  }).then(function (all) { Object.keys(all).forEach(function (id) { aplicarFoto(id, all[id]); }); if (Object.keys(all).length) avisar(); }).catch(function () {});
  /* Arrastrar una foto sobre cualquier ranura: solo el admin; el resto no puede cambiarlas. */
  ['dragenter', 'dragover'].forEach(function (ev) {
    document.addEventListener(ev, function (e) { var sl = e.target.closest && e.target.closest('image-slot'); if (!sl) return; if (!API.esAdmin()) { e.stopImmediatePropagation(); } }, true);
  });
  document.addEventListener('drop', function (e) {
    var sl = e.target.closest && e.target.closest('image-slot'); if (!sl) return;
    e.preventDefault(); e.stopImmediatePropagation(); sl.removeAttribute('data-over');
    var f = e.dataTransfer && e.dataTransfer.files && e.dataTransfer.files[0];
    if (API.esAdmin() && f && sl.id) API.guardarFoto(sl.id, f);
  }, true);

  var clics = 0, t0 = 0;
  document.addEventListener('click', function (e) {
    var l = e.target.closest && e.target.closest('[data-crtq-logo]'); if (!l) return;
    var now = Date.now(); clics = now - t0 < 900 ? clics + 1 : 1; t0 = now;
    if (clics >= 5) { clics = 0; e.preventDefault(); if (API.esAdmin()) panel(); else modal(true); }
  }, true);
  window.addEventListener('storage', function (e) { if (e.key === KEY || e.key === SES) avisar(); });
})();
