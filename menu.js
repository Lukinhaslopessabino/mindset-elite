/* Menu único do Mindset Elite: altere aqui e vale para todas as páginas. */
(function () {
  var itens = [
    ['/', 'Início', 'Início', 'M3 11l9-8 9 8M5 10v10h14V10'],
    ['/membros.html', 'Membros', 'Membros', 'M3 7l4 5 5-7 5 7 4-5-2 12H5z'],
    ['/participantes.html', 'Participantes', 'Inscritos', 'M9 11a3.5 3.5 0 100-7 3.5 3.5 0 000 7zM2 20c0-4 3-6 7-6s7 2 7 6M17 5a3 3 0 010 6M18 14c3 .5 4 3 4 6'],
    ['/videos.html', 'Vídeos', 'Vídeos', 'M8 5l11 7-11 7z'],
    ['/links.html', 'Links', 'Links', 'M10 14a4 4 0 006 0l3-3a4 4 0 00-6-6l-1 1M14 10a4 4 0 00-6 0l-3 3a4 4 0 006 6l1-1'],
    ['/baixar-apk.html', 'Baixar APK', 'APP', 'M12 4v11M7 11l5 5 5-5M5 20h14']
  ];
  function chave(p) { return p.replace(/\.html$/, '').replace(/\/(index)?$/, '') || '/'; }
  var atual = chave(location.pathname);
  function links(curto) {
    return itens.map(function (i) {
      var ativo = chave(i[0]) === atual ? ' aria-current="page"' : '';
      return '<a href="' + i[0] + '"' + ativo + '><svg aria-hidden="true" viewBox="0 0 24 24"><path d="' + i[3] + '"/></svg><span>' + i[curto ? 2 : 1] + '</span></a>';
    }).join('');
  }

  // Remove os menus antigos de cada página
  document.querySelectorAll('nav.navbar, .app-footer, .apk-float').forEach(function (el) { el.remove(); });

  var fonte = document.createElement('link');
  fonte.rel = 'stylesheet';
  fonte.href = 'https://fonts.googleapis.com/css2?family=Jost:wght@500;700&family=Work+Sans:wght@500;600;700&display=swap';
  document.head.appendChild(fonte);

  var pagina = document.createElement('style');
  pagina.textContent = 'body{padding-top:76px!important}@media(max-width:991px){body{padding-top:64px!important;padding-bottom:calc(70px + env(safe-area-inset-bottom))!important}.apk-toast{bottom:84px!important}}';
  document.head.appendChild(pagina);

  var host = document.createElement('div');
  var raiz = host.attachShadow({ mode: 'open' }); // isola o menu do CSS das páginas
  raiz.innerHTML = '<style>' +
    ':host{all:initial}*{box-sizing:border-box;margin:0;padding:0;font-family:"Work Sans",sans-serif}a{text-decoration:none}' +
    'a:focus-visible{outline:3px solid #0b666a;outline-offset:2px}' +
    'svg{width:20px;height:20px;fill:none;stroke:currentColor;stroke-width:1.8;stroke-linecap:round;stroke-linejoin:round}' +
    'header{position:fixed;top:0;left:0;right:0;z-index:2000;height:76px;display:flex;align-items:center;justify-content:space-between;gap:12px;padding:0 max(20px,calc((100% - 1200px)/2));background:#fff;border-bottom:1px solid #dde5ea;box-shadow:0 4px 18px rgba(13,27,46,.06)}' +
    '.marca{display:flex;align-items:center;gap:10px;color:#0d1b2e}.marca img{width:42px;height:42px;border-radius:10px}' +
    '.marca b,.marca small{display:block;font-family:Jost,sans-serif;text-align:center;line-height:1}.marca b{font-size:21px;letter-spacing:.06em}.marca small{font-size:10px;letter-spacing:.35em;color:#0b666a;margin-top:4px}' +
    'nav{display:flex;gap:4px}nav a{display:flex;flex-direction:column;align-items:center;justify-content:center;gap:4px;min-width:84px;height:58px;padding:0 8px;border-radius:14px;font-size:12px;font-weight:600;color:#4a5b70;transition:background .2s}' +
    'nav a:hover{background:#f0f4f6;color:#0d1b2e}nav a[aria-current]{background:#dff3f0;color:#075457}' +
    '.entrar{display:flex;align-items:center;height:44px;padding:0 26px;border-radius:30px;background:#0b666a;color:#fff;font-weight:700;font-size:14px}.entrar:hover{background:#084f52}' +
    '.baixo{display:none}' +
    '@media(max-width:991px){header{height:64px;padding:0 16px}header nav{display:none}.entrar{padding:0 20px}' +
    '.baixo{display:flex;gap:2px;position:fixed;left:0;right:0;bottom:0;z-index:2000;background:#fff;border-top:1px solid #dde5ea;padding:6px 4px calc(6px + env(safe-area-inset-bottom));box-shadow:0 -4px 18px rgba(13,27,46,.08)}' +
    '.baixo a{flex:1;min-width:0;height:54px;padding:0;font-size:10.5px}}' +
    '</style>' +
    '<header><a class="marca" href="/" aria-label="Mindset Elite, início"><img src="/logo.png" alt=""><span><b>MINDSET</b><small>— ELITE —</small></span></a>' +
    '<nav aria-label="Menu principal">' + links(false) + '</nav>' +
    '<a class="entrar" href="/formulario.html">Entrar</a></header>' +
    '<nav class="baixo" aria-label="Menu do celular">' + links(true) + '</nav>';
  document.body.prepend(host);
})();
