/* GUIA CRTQ — tamaño de foto según dónde se muestra (la fuente queda igual en crtq-fotos.js). */
(function () {
  function tam(src, w) {
    if (!src) return '';
    try {
      var u = new URL(src);
      if (/upload\.wikimedia\.org\/wikipedia\/commons\/thumb\//.test(src) || /thumb\.wikimedia\.org/.test(src)) {
        var cur = +((src.match(/\/(\d+)px-/) || [])[1] || 0), steps = [250, 330, 500, 960, 1280, 1920, 3840];
        var pick = steps.filter(function (x) { return x >= w; })[0] || 3840;
        return cur && pick < cur ? src.replace(/\/\d+px-/, '/' + pick + 'px-') : src;
      }
      if (/\/_next\/image/.test(u.pathname) && u.searchParams.get('url')) { u.searchParams.set('w', w <= 640 ? '640' : w <= 1200 ? '1200' : '1920'); u.searchParams.set('q', '80'); return u.href; }
      if (/i\d\.wp\.com/.test(u.hostname)) { u.searchParams.set('w', String(w)); return u.href; }
      if (/cdn\.shopify\.com|\/cdn\/shop\//.test(src) || /cloudimg\.io/.test(u.hostname)) { u.searchParams.set('width', String(w)); return u.href; }
      if (/squarespace-cdn\.com/.test(u.hostname)) { u.searchParams.set('format', (w <= 500 ? 500 : w <= 1000 ? 1000 : 1500) + 'w'); return u.href; }
      if (/res\.cloudinary\.com/.test(u.hostname)) return src.replace('/upload/', '/upload/w_' + w + ',c_limit/');
      if (/googleusercontent\.com/.test(u.hostname)) return src.replace(/=w\d+[^/?#]*$/, '=w' + w);
      if (/resizer\.otstatic\.com/.test(u.hostname)) return src;
      if (u.searchParams.has('width')) { u.searchParams.set('width', String(w)); return u.href; }
      if (u.searchParams.has('w')) { u.searchParams.set('w', String(w)); return u.href; }
    } catch (e) {}
    return src;
  }
  window.CRTQ_FOTO = function (id, w) {
    var f = (window.CRTQ_FOTOS || {})[id];
    return f && f.src ? tam(f.src, w) : '';
  };
  window.CRTQ_FOTO_TAM = tam;
})();
