/* Bandeau rouge défilant en haut du site : offre de Noël, code NOEL30, jusqu'au 25 décembre 2026. */
(function () {
  if (document.getElementById('bandeau-noel')) return;
  if (new Date() >= new Date('2026-12-26T00:00:00+01:00')) return;
  var st = document.createElement('style');
  st.textContent =
    '#bandeau-noel{position:relative;z-index:9998;background:#b3122b;color:#fff;overflow:hidden;white-space:nowrap;' +
    'font:500 13px/1 Raleway,Arial,sans-serif;letter-spacing:.6px;height:34px;display:flex;align-items:center}' +
    '#bandeau-noel a{color:#fff;text-decoration:none;display:block;width:100%}' +
    '#bandeau-noel .piste{display:inline-block;padding-left:100%;animation:defile-noel 28s linear infinite}' +
    '#bandeau-noel:hover .piste{animation-play-state:paused}' +
    '@keyframes defile-noel{from{transform:translateX(0)}to{transform:translateX(-100%)}}' +
    '@media (prefers-reduced-motion:reduce){#bandeau-noel .piste{animation:none;padding-left:0;display:block;text-align:center;' +
    'overflow:hidden;text-overflow:ellipsis}}' +
    '#lien-panier-flottant{top:48px!important}';
  document.head.appendChild(st);
  var d = document.createElement('div');
  d.id = 'bandeau-noel';
  d.setAttribute('role', 'region');
  d.setAttribute('aria-label', 'Offre de Noël');
  var msg = '✦ Offre de Noël : -30 % sur les oracles, les manifestes, les livres et le guide avec le code NOEL30, ' +
    'jusqu’au 25 décembre ✦ Code à saisir sur la page de paiement ✦ ';
  d.innerHTML = '<a href="/panier.html"><span class="piste">' + msg + msg + '</span></a>';
  document.body.insertBefore(d, document.body.firstChild);
})();
