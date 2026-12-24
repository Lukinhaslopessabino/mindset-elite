/* Menu único do Mindset Elite: altere aqui e vale para todas as páginas. */
(function () {
  var itens = [
    ['/', 'Início', 'Início', 'M3 10l9-7 9 7v9a2 2 0 01-2 2H5a2 2 0 01-2-2zM9 21v-7h6v7', '#2563EB'],
    ['/membros.html', 'Membros', 'Membros', 'M3 6l4.5 4L12 4l4.5 6L21 6l-2.5 11h-13zM5 21h14', '#B45309'],
    ['/participantes.html', 'Participantes', 'Inscritos', 'M9 11a4 4 0 100-8 4 4 0 000 8zM2 21v-2a4 4 0 014-4h6a4 4 0 014 4v2M16 3.1a4 4 0 010 7.8M22 21v-2a4 4 0 00-3-3.9', '#15803D'],
    ['/videos.html', 'Vídeos', 'Vídeos', 'M12 22a10 10 0 100-20 10 10 0 000 20zM10 8l6 4-6 4z', '#E11D48'],
    ['/links.html', 'Links', 'Links', 'M10 13a5 5 0 007.5.5l3-3a5 5 0 00-7-7L11.8 5.2M14 11a5 5 0 00-7.5-.5l-3 3a5 5 0 007 7l1.7-1.7', '#7C3AED'],
    ['/baixar-apk.html', 'Baixar APK', 'APP', 'M21 15v4a2 2 0 01-2 2H5a2 2 0 01-2-2v-4M7 10l5 5 5-5M12 15V3', '#0F766E']
  ];
  function chave(p) { return p.replace(/\.html$/, '').replace(/\/(index)?$/, '') || '/'; }
  var atual = chave(location.pathname);
  function links(curto) {
    return itens.map(function (i) {
      var ativo = chave(i[0]) === atual ? ' aria-current="page"' : '';
      return '<a href="' + i[0] + '"' + ativo + '><span class="ico" style="--c:' + i[4] + '"><svg aria-hidden="true" viewBox="0 0 24 24"><path d="' + i[3] + '"/></svg></span><span>' + i[curto ? 2 : 1] + '</span></a>';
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
    'nav{display:flex;gap:4px}' +
    'header nav{padding:6px;background:#f2f9f9;border:1px solid #d5ecee;border-radius:999px}' +
    'nav a{display:flex;align-items:center;justify-content:center;gap:8px;height:48px;padding:0 14px 0 8px;border-radius:999px;font-size:13.5px;font-weight:600;color:#12333a;white-space:nowrap;transition:background .2s,color .2s,box-shadow .2s}' +
    '.ico{display:flex;align-items:center;justify-content:center;width:32px;height:32px;flex:none;border-radius:50%;background:var(--c);color:#fff}' +
    'nav a:hover{background:#fff;box-shadow:0 4px 12px rgba(11,102,104,.16)}' +
    'nav a[aria-current]{background:#0b666a;color:#fff;box-shadow:0 8px 18px rgba(11,102,106,.32)}' +
    'nav a[aria-current] .ico{background:#fff;color:#0b666a}' +
    '.entrar{position:relative;overflow:hidden;display:flex;align-items:center;justify-content:center;gap:8px;height:48px;padding:0 20px;border-radius:16px;background:#0b666a;color:#fff;font-weight:700;font-size:14px;animation:pulsar 2s ease-in-out infinite;transition:transform .2s}' +
    '.entrar:after{content:"";position:absolute;top:0;bottom:0;left:-60%;width:40%;background:rgba(255,255,255,.35);transform:skewX(-20deg);animation:reflexo 3s ease-in-out infinite}' +
    '.entrar:hover{transform:scale(1.07)}.entrar:active{transform:scale(.95)}.seta{animation:seta 1.2s ease-in-out infinite}' +
    '.baixo{display:none}' +
    '@keyframes pulsar{0%,100%{box-shadow:0 0 0 0 rgba(20,184,166,.6)}60%{box-shadow:0 0 0 8px rgba(20,184,166,0)}}' +
    '@keyframes reflexo{0%,40%{left:-60%}80%,100%{left:130%}}' +
    '@keyframes seta{50%{transform:translateX(4px)}}' +
    '@keyframes entrar{from{opacity:0;transform:translateY(-16px)}}' +
    '@media(min-width:992px) and (max-width:1219px){header{padding:0 10px}header nav{border-radius:24px;padding:4px}nav a{flex-direction:column;gap:3px;height:60px;padding:0 7px;font-size:11px;border-radius:18px}.ico{width:28px;height:28px}.entrar{padding:0 14px}}' +
    '@media(max-width:991px){header{top:0;left:0;right:0;height:64px;padding:0 16px;border-radius:0 0 20px 20px}header nav,header .entrar{display:none}' +
    '.baixo{display:flex;align-items:center;gap:3px;position:fixed;left:6px;right:6px;bottom:calc(8px + env(safe-area-inset-bottom));z-index:2000;background:#fff;border-radius:24px;padding:6px 4px;box-shadow:0 10px 30px rgba(6,40,43,.25)}' +
    '.baixo a:not(.entrar){flex:1;min-width:0;flex-direction:column;gap:3px;height:56px;padding:0;font-size:9.5px;border-radius:16px}.baixo .ico{width:30px;height:30px}' +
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
