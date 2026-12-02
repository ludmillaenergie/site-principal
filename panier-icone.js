/* Petit panier en haut à droite du site : renvoie vers panier.html et affiche le nombre d'articles. */
(function () {
  if (document.getElementById('lien-panier-flottant')) return;
  var n = 0;
  try {
    var v = JSON.parse(localStorage.getItem('panierNoel') || '[]');
    if (Array.isArray(v)) n = v.length;
  } catch (e) {}
  var a = document.createElement('a');
  a.id = 'lien-panier-flottant';
  a.href = '/panier.html';
  a.setAttribute('aria-label', n > 0 ? 'Mon panier, ' + n + (n > 1 ? ' articles' : ' article') : 'Mon panier');
  a.style.cssText = 'position:fixed;top:14px;right:14px;z-index:9999;display:flex;align-items:center;gap:7px;' +
    'padding:8px 13px;border-radius:999px;background:rgba(9,7,10,.78);border:1px solid rgba(200,169,110,.5);' +
    'color:#e2caa0;font:500 12px/1 Raleway,Arial,sans-serif;letter-spacing:1px;text-transform:uppercase;' +
    'text-decoration:none;backdrop-filter:blur(6px);-webkit-backdrop-filter:blur(6px)';
  a.innerHTML = '<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" ' +
    'stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M6 7h12l-1 12H7L6 7z"/>' +
    '<path d="M9 7a3 3 0 0 1 6 0"/></svg><span>Panier</span>';
  if (n > 0) {
    var b = document.createElement('span');
    b.textContent = String(n);
    b.style.cssText = 'min-width:18px;height:18px;padding:0 5px;border-radius:9px;background:#c8a96e;color:#09070a;' +
      'font-size:11px;font-weight:600;display:inline-flex;align-items:center;justify-content:center;letter-spacing:0';
    a.appendChild(b);
  }
  document.body.appendChild(a);
})();
