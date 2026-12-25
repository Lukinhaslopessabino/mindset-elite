(function () {
  // Meia-noite no fuso de quem acessa. Para fixar Porto Velho: new Date('2028-10-29T00:00:00-04:00')
  var TARGET = new Date(2028, 9, 29);

  var CSS = `
:host{display:block;padding:28px 16px;color:#0a352f;font-family:Inter,system-ui,-apple-system,"Segoe UI",sans-serif;
--emerald-deep:#03332c;--gold:#c9a45c;--gold-light:#e6cf9a;--gold-dark:#8a6a34;--ivory:#fbf6ea;--ink:#0a352f;--radius:28px}
*{box-sizing:border-box}
.mindset-timer{position:relative;width:min(880px,100%);margin:0 auto;padding:clamp(30px,4.8vw,48px) clamp(22px,4.4vw,48px) clamp(26px,4vw,40px);border-radius:var(--radius);border:1px solid rgba(201,164,92,.85);background:radial-gradient(560px 280px at 50% -16%,rgba(230,207,154,.35),transparent 65%),linear-gradient(165deg,#fffdf6 0%,var(--ivory) 55%,#f6eeda 100%);box-shadow:inset 0 1px 0 rgba(255,255,255,.9),0 28px 64px rgba(4,70,60,.18);text-align:center}
.mindset-timer::before{content:"";position:absolute;inset:7px;border-radius:calc(var(--radius) - 7px);border:1px solid rgba(201,164,92,.45);pointer-events:none}
.mindset-timer>*{position:relative;z-index:1}
.mindset-timer>.corner{position:absolute;width:46px;height:46px;z-index:0;pointer-events:none;opacity:.85}
.mindset-timer>.tl{top:9px;left:9px}.mindset-timer>.tr{top:9px;right:9px;transform:scaleX(-1)}.mindset-timer>.bl{bottom:9px;left:9px;transform:scaleY(-1)}.mindset-timer>.br{bottom:9px;right:9px;transform:scale(-1)}
.eyebrow{display:flex;align-items:center;gap:16px;margin:0 auto;max-width:560px;font-size:clamp(13.5px,2.3vw,16px);font-weight:500;letter-spacing:.04em;color:var(--gold-dark);white-space:nowrap}
.eyebrow::before,.eyebrow::after{content:"";flex:1;height:1px;background:linear-gradient(90deg,transparent,rgba(201,164,92,.65))}
.eyebrow::after{background:linear-gradient(90deg,rgba(201,164,92,.65),transparent)}
.date{margin:10px 0 0;font-family:Fraunces,Georgia,"Times New Roman",serif;font-size:clamp(27px,5.2vw,44px);font-weight:600;line-height:1.12;text-wrap:balance}
.date .gold{color:var(--gold)}
.rule{width:190px;height:1px;margin:18px auto 0;background:linear-gradient(90deg,transparent,var(--gold),transparent)}
.mindset-timer>.rule{position:relative}
.rule::after{content:"";position:absolute;left:50%;top:50%;width:7px;height:7px;transform:translate(-50%,-50%) rotate(45deg);background:var(--ivory);border:1px solid var(--gold)}
.calendar-row{display:grid;grid-template-columns:repeat(3,1fr);gap:clamp(12px,2.6vw,26px);margin-top:clamp(26px,4.2vw,38px)}
.calendar-card{position:relative;filter:drop-shadow(0 14px 20px rgba(4,70,60,.16))}
.calendar-card::before,.calendar-card::after{content:"";position:absolute;top:-13px;z-index:3;width:9px;height:30px;border-radius:999px;background:linear-gradient(90deg,#9a7a3e,var(--gold-light) 45%,var(--gold) 70%,#9a7a3e);box-shadow:0 3px 6px rgba(4,70,60,.28),inset 0 0 2px rgba(255,255,255,.7)}
.calendar-card::before{left:27%}.calendar-card::after{right:27%}
.calendar-head{padding:clamp(13px,2.4vw,19px) 6px clamp(10px,2vw,15px);border-radius:18px 18px 0 0;background:linear-gradient(180deg,#06584c,var(--emerald-deep));color:var(--gold-light);font-size:clamp(14px,2.6vw,19px);font-weight:600;letter-spacing:.02em}
.calendar-body{position:relative;overflow:hidden;padding:clamp(18px,3.6vw,30px) 4px clamp(20px,4vw,34px);border-radius:0 0 18px 18px;background:linear-gradient(180deg,#e3efe6 0%,#f2f3e6 45%,var(--ivory) 100%);box-shadow:inset 0 0 0 1px rgba(201,164,92,.28),0 5px 0 -1px #ead9ae,0 10px 0 -3px #dcc794}
.calendar-body::after{content:"";position:absolute;left:0;right:0;top:52%;height:1px;background:linear-gradient(90deg,transparent,rgba(10,53,47,.14) 12%,rgba(10,53,47,.14) 88%,transparent);box-shadow:0 1px 0 rgba(255,255,255,.8)}
.calendar-number,.time-number{font-family:Fraunces,Georgia,"Times New Roman",serif;font-weight:600;font-variant-numeric:tabular-nums}
.calendar-number{font-size:clamp(52px,10vw,92px);line-height:1}
.time-strip{display:grid;grid-template-columns:repeat(3,1fr);margin-top:clamp(24px,3.8vw,34px);border:1px solid rgba(4,70,60,.18);border-radius:20px;background:linear-gradient(180deg,#f4f6ea,#eef2e2);box-shadow:inset 0 0 0 1px rgba(201,164,92,.38),inset 0 1px 0 rgba(255,255,255,.85);overflow:hidden}
.time-cell{padding:clamp(14px,2.6vw,20px) 6px clamp(12px,2.2vw,17px)}
.time-cell+.time-cell{border-left:1px solid rgba(201,164,92,.45)}
.time-number{font-size:clamp(30px,5.6vw,44px);line-height:1.05;display:inline-block;transform-origin:50% 60%}
.time-label{margin-top:5px;font-size:clamp(12.5px,2.3vw,15px);font-weight:500;color:var(--gold-dark);letter-spacing:.02em}
.tick{animation:tick .45s ease}
@keyframes tick{0%{transform:translateY(-3px);opacity:.55}100%{transform:translateY(0);opacity:1}}
.sr-only{position:absolute!important;width:1px;height:1px;padding:0;margin:-1px;overflow:hidden;clip:rect(0,0,0,0);white-space:nowrap;border:0}
@media (max-width:480px){.mindset-timer{border-radius:24px}.mindset-timer>.corner{width:34px;height:34px}.calendar-head{border-radius:14px 14px 0 0}.calendar-body{border-radius:0 0 14px 14px}.calendar-card::before{left:24%}.calendar-card::after{right:24%}.eyebrow{gap:10px}}
@media (prefers-reduced-motion:reduce){.tick{animation:none}}
.mini{padding:12px;border-radius:18px}.mini>.corner,.mini>.rule,.mini .time-strip,.mini::before{display:none}.mini .date{font-size:18px;margin-top:4px}.mini .eyebrow{font-size:12px}.mini .calendar-row{margin-top:10px;gap:8px}.mini .calendar-card::before,.mini .calendar-card::after{display:none}.mini .calendar-head{padding:4px;font-size:12px;border-radius:10px 10px 0 0}.mini .calendar-body{padding:6px 4px;border-radius:0 0 10px 10px;box-shadow:inset 0 0 0 1px rgba(201,164,92,.4)}.mini .calendar-body::after{display:none}.mini .calendar-number{font-size:30px}`;

  var UNIDADES = [['years','Ano','Anos'],['months','Mês','Meses'],['days','Dia','Dias'],['hours','Hora','Horas'],['minutes','Minuto','Minutos'],['seconds','Segundo','Segundos']];
  var canto = c => `<svg class="corner ${c}" viewBox="0 0 48 48" fill="none" stroke="#c9a45c" stroke-width="1.4" aria-hidden="true"><path d="M2 46V15Q2 2 15 2h31"/><path d="M8 40V17Q8 8 17 8h23" opacity=".55"/><path d="M15 27q-7-1-7-8 7 0 8 7M27 15q-1-7-8-7 0 7 7 8"/><circle cx="15" cy="15" r="1.6" fill="#c9a45c" stroke="none"/></svg>`;
  var folha = u => `<div class="calendar-card"><div class="calendar-head" id="label-${u[0]}">${u[2]}</div><div class="calendar-body"><span class="calendar-number" id="value-${u[0]}">0</span></div></div>`;
  var celula = u => `<div class="time-cell"><span class="time-number" id="value-${u[0]}">00</span><div class="time-label" id="label-${u[0]}">${u[2]}</div></div>`;

  function addMonths(date, months) {
    var first = new Date(date.getFullYear(), date.getMonth() + months, 1, date.getHours(), date.getMinutes(), date.getSeconds(), date.getMilliseconds());
    var last = new Date(first.getFullYear(), first.getMonth() + 1, 0).getDate();
    first.setDate(Math.min(date.getDate(), last));
    return first;
  }
  function addDays(date, days) { var n = new Date(date); n.setDate(n.getDate() + days); return n; }
  function remaining(now) {
    var r = { years:0, months:0, days:0, hours:0, minutes:0, seconds:0, done: now >= TARGET };
    if (r.done) return r;
    var c = new Date(now);
    while (addMonths(c, 12) <= TARGET) { c = addMonths(c, 12); r.years++; }
    while (addMonths(c, 1) <= TARGET) { c = addMonths(c, 1); r.months++; }
    while (addDays(c, 1) <= TARGET) { c = addDays(c, 1); r.days++; }
    var s = Math.floor((TARGET - c) / 1000);
    r.hours = Math.floor(s / 3600); r.minutes = Math.floor(s % 3600 / 60); r.seconds = s % 60;
    return r;
  }

  function iniciar() {
    if (document.getElementById('me-timer')) return;
    var fonte = document.createElement('link');
    fonte.rel = 'stylesheet';
    fonte.href = 'https://fonts.googleapis.com/css2?family=Fraunces:opsz,wght@9..144,500;9..144,600&family=Inter:wght@400;500;600;700&display=swap';
    document.head.appendChild(fonte);

    var host = document.createElement('div');
    host.id = 'me-timer';
    var inicio = /^\/(index(\.html)?)?$/.test(location.pathname);
    // !important impede que o CSS do site mexa no espaço do banner
    host.style.cssText = 'display:block!important;position:static!important;height:auto!important;margin:0!important;clear:both;padding:' + (inicio ? '28px 16px' : '12px') + '!important';
    var main = document.querySelector('main');
    var header = document.querySelector('body > header');
    var bloco = document.querySelector('main > .wrap');
    if (bloco) { bloco.prepend(host); if (!inicio) host.style.setProperty('padding', '0', 'important'); }
    else if (main) main.prepend(host);
    else if (header) header.after(host);
    else document.body.prepend(host);
    var root = host.attachShadow({ mode: 'open' });
    root.innerHTML = `<style>${CSS}</style><section class="mindset-timer" aria-label="Contagem regressiva para o Mindset">
${['tl','tr','bl','br'].map(canto).join('')}
<p class="eyebrow" id="timer-eyebrow">O Mindset começa em</p>
<h2 class="date">domingo, <span class="gold">29</span> de outubro de 2028</h2>
<div class="rule" aria-hidden="true"></div>
<div class="calendar-row" aria-hidden="true">${UNIDADES.slice(0, 3).map(folha).join('')}</div>
<div class="time-strip" aria-hidden="true">${UNIDADES.slice(3).map(celula).join('')}</div>
<p class="sr-only" role="timer" id="timer-summary"></p></section>`;

    if (!inicio) root.querySelector('section').classList.add('mini');
    var $ = id => root.getElementById(id), ultimoMinuto = null;
    function render() {
      var now = new Date(), left = remaining(now);
      UNIDADES.forEach(function (u, i) {
        var n = left[u[0]], el = $('value-' + u[0]);
        var texto = i > 2 ? String(n).padStart(2, '0') : String(n);
        if (el.textContent !== texto) {
          el.textContent = texto;
          if (u[0] === 'seconds') { el.classList.remove('tick'); void el.offsetWidth; el.classList.add('tick'); }
        }
        $('label-' + u[0]).textContent = n === 1 ? u[1] : u[2];
      });
      if (left.done) {
        $('timer-eyebrow').textContent = 'O Mindset começou';
        $('timer-summary').textContent = 'O Mindset começou em domingo, 29 de outubro de 2028.';
      } else if (now.getMinutes() !== ultimoMinuto) {
        ultimoMinuto = now.getMinutes();
        $('timer-summary').textContent = 'Faltam ' + UNIDADES.slice(0, 5).map(u => left[u[0]] + ' ' + (left[u[0]] === 1 ? u[1] : u[2]).toLowerCase()).join(', ') + ' para o Mindset.';
      }
    }
    // abre espaço quando o conteúdo seguinte "sobe" por cima do banner
    function ajustar() {
      var prox = host.nextElementSibling;
      host.style.setProperty('margin-bottom', '0px', 'important');
      if (!prox) return;
      var fim = host.getBoundingClientRect().bottom, topo = Infinity;
      [prox].concat(Array.from(prox.querySelectorAll('*'))).forEach(function (el) {
        var r = el.getBoundingClientRect();
        if (r.height > 0 && r.width > 0 && getComputedStyle(el).position !== 'fixed') topo = Math.min(topo, r.top);
      });
      var sobra = fim - topo;
      if (sobra > 0) host.style.setProperty('margin-bottom', Math.min(sobra, 300) + 12 + 'px', 'important');
    }
    ajustar();
    window.addEventListener('load', ajustar);
    window.addEventListener('resize', ajustar);
    [500, 1500, 4000].forEach(function (t) { setTimeout(ajustar, t); });
    render();
    setInterval(render, 250);
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', iniciar);
  else iniciar();
})();
