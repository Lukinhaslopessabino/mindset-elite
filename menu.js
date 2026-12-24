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
  pagina.textContent = 'body{padding-top:96px!important}@media(max-width:991px){body{padding-top:68px!important;padding-bottom:calc(92px + env(safe-area-inset-bottom))!important}.apk-toast{bottom:104px!important}}';
  document.head.appendChild(pagina);

  var host = document.createElement('div');
  var raiz = host.attachShadow({ mode: 'open' }); // isola o menu do CSS das páginas
  raiz.innerHTML = '<style>' +
    ':host{all:initial}*{box-sizing:border-box;margin:0;padding:0;font-family:"Work Sans",sans-serif}a{text-decoration:none}' +
    'a:focus-visible{outline:3px solid #0b666a;outline-offset:2px}' +
    'svg{width:18px;height:18px;flex:none;fill:none;stroke:currentColor;stroke-width:1.8;stroke-linecap:round;stroke-linejoin:round;transition:transform .25s}' +
    'header{position:fixed;top:10px;left:max(10px,calc((100% - 1220px)/2));right:max(10px,calc((100% - 1220px)/2));z-index:2000;height:76px;display:flex;align-items:center;justify-content:space-between;gap:8px;padding:0 14px;background:#fff;border-radius:24px;box-shadow:0 14px 34px rgba(6,40,43,.18);animation:entrar .6s ease-out}' +
    '.marca{display:flex;align-items:center;gap:10px;color:#1c2f40}.marca img{width:44px;height:44px;border-radius:14px}' +
    '.marca b,.marca small{display:block;font-family:Jost,sans-serif;line-height:1}.marca b{font-size:20px;letter-spacing:.08em}.marca small{font-size:10px;letter-spacing:.62em;color:#0b666a;margin-top:5px}' +
    'nav{display:flex;gap:5px}' +
    /* borda brilhante só nos botões do menu */
    'nav a{--f:#fff;display:flex;align-items:center;justify-content:center;gap:7px;height:44px;padding:0 11px;border-radius:14px;font-size:13px;font-weight:600;color:#1c2f40;border:2px solid transparent;background:linear-gradient(var(--f),var(--f)) padding-box,linear-gradient(90deg,#14b8a6,#a5fff0,#38bdf8,#14b8a6) border-box;background-size:100% 100%,300% 100%;animation:correr 4s linear infinite,brilhar 2.6s ease-in-out infinite;transition:transform .2s,color .2s}' +
    'nav a:hover{--f:#e0f6f3;transform:translateY(-3px)}nav a:hover svg{transform:scale(1.25) rotate(-6deg)}nav a:active{transform:scale(.94)}' +
    'nav a[aria-current]{--f:#0b666a;color:#fff}' +
    '.entrar{position:relative;overflow:hidden;display:flex;align-items:center;justify-content:center;gap:8px;height:48px;padding:0 20px;border-radius:16px;background:#0b666a;color:#fff;font-weight:700;font-size:14px;animation:pulsar 2s ease-in-out infinite;transition:transform .2s}' +
    '.entrar:after{content:"";position:absolute;top:0;bottom:0;left:-60%;width:40%;background:rgba(255,255,255,.35);transform:skewX(-20deg);animation:reflexo 3s ease-in-out infinite}' +
    '.entrar:hover{transform:scale(1.07)}.entrar:active{transform:scale(.95)}.seta{animation:seta 1.2s ease-in-out infinite}' +
    '.baixo{display:none}' +
    '@keyframes correr{to{background-position:0 0,300% 0}}' +
    '@keyframes brilhar{0%,100%{box-shadow:0 0 4px rgba(45,212,191,.35)}50%{box-shadow:0 0 14px rgba(45,212,191,.85)}}' +
    '@keyframes pulsar{0%,100%{box-shadow:0 0 0 0 rgba(20,184,166,.6)}60%{box-shadow:0 0 0 8px rgba(20,184,166,0)}}' +
    '@keyframes reflexo{0%,40%{left:-60%}80%,100%{left:130%}}' +
    '@keyframes seta{50%{transform:translateX(4px)}}' +
    '@keyframes entrar{from{opacity:0;transform:translateY(-16px)}}' +
    '@media(min-width:992px) and (max-width:1219px){header{padding:0 10px}nav a{flex-direction:column;gap:2px;height:52px;padding:0 7px;font-size:11px}.entrar{padding:0 14px}}' +
    '@media(max-width:991px){header{top:0;left:0;right:0;height:64px;padding:0 16px;border-radius:0 0 20px 20px}header nav,header .entrar{display:none}' +
    '.baixo{display:flex;align-items:center;gap:3px;position:fixed;left:6px;right:6px;bottom:calc(8px + env(safe-area-inset-bottom));z-index:2000;background:#fff;border-radius:24px;padding:6px 4px;box-shadow:0 10px 30px rgba(6,40,43,.25)}' +
    '.baixo a:not(.entrar){flex:1;min-width:0;flex-direction:column;gap:3px;height:54px;padding:0;font-size:9.5px;border-radius:15px}' +
    '.baixo .entrar{display:flex;flex:none;width:54px;height:58px;margin-top:-34px;padding:0;border-radius:20px;border:4px solid #fff;font-size:11px}}' +
    '@media(prefers-reduced-motion:reduce){*,*:after{animation:none!important;transition:none!important}}' +
    '</style>' +
    '<header><a class="marca" href="/" aria-label="Mindset Elite, início"><img src="/logo.png" alt=""><span><b>MINDSET</b><small>ELITE</small></span></a>' +
    '<nav aria-label="Menu principal">' + links(false) + '</nav>' +
    '<a class="entrar" href="/formulario.html">Entrar <span class="seta" aria-hidden="true">›</span></a></header>' +
    '<nav class="baixo" aria-label="Menu do celular">' + links(true) + '</nav>';
  var mobile = raiz.querySelector('.baixo');
  mobile.children[3].insertAdjacentHTML('beforebegin', '<a class="entrar" href="/formulario.html">Entrar</a>');
  document.body.prepend(host);
})();
