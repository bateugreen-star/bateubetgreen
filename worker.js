const HTML = `<!DOCTYPE html>
<html lang="pt-BR">
<head>
<meta charset="UTF-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<meta name="theme-color" content="#07130d">
<title>BateuBet Green | Esportes e Cassino</title>
<style>
:root{
 --bg:#07130d;
 --panel:#102319;
 --panel2:#142d20;
 --green:#00d477;
 --green2:#00a85d;
 --white:#f5fff8;
 --muted:#9bb3a3;
 --border:#244733;
}
*{box-sizing:border-box}
body{
 margin:0;background:var(--bg);color:var(--white);
 font-family:Arial,Helvetica,sans-serif;
}
button,input{font:inherit}
button{cursor:pointer}
.topbar{
 background:#0b1b12;border-bottom:1px solid var(--border);
 padding:15px 4%;display:flex;align-items:center;
 justify-content:space-between;gap:15px;flex-wrap:wrap;
 position:sticky;top:0;z-index:10;
}
.logo{font-size:24px;font-weight:900;letter-spacing:-1px}
.logo span{color:var(--green)}
nav{display:flex;gap:7px;flex-wrap:wrap}
nav button{
 background:transparent;color:#c6d8cc;border:0;
 padding:11px 13px;border-radius:8px;font-weight:bold;
}
nav button:hover,nav button.active{
 background:var(--green);color:#06130b;
}
.container{max-width:1250px;margin:auto;padding:25px 18px}
section{display:none}
section.show{display:block}
.hero{
 min-height:300px;border-radius:19px;padding:35px;
 display:flex;align-items:center;
 background:linear-gradient(110deg,#174d31,#10291b 60%,#07130d);
 border:1px solid #28613e;margin-bottom:22px;
}
.hero-content{max-width:620px}
.eyebrow{
 color:var(--green);font-size:12px;font-weight:900;
 letter-spacing:2px;text-transform:uppercase;
}
h1{font-size:clamp(32px,5vw,53px);margin:15px 0}
h2{font-size:26px;margin:12px 0}
h3{margin:10px 0}
p{line-height:1.55}
.muted{color:var(--muted)}
.primary{
 background:var(--green);color:#06130b;border:0;
 padding:13px 20px;border-radius:9px;font-weight:900;
}
.secondary{
 background:#203b2b;color:white;border:1px solid var(--border);
 padding:12px 17px;border-radius:9px;font-weight:bold;
}
.notice{
 padding:13px 16px;background:#172d20;
 border:1px solid var(--border);border-radius:10px;
 color:#c7ddce;margin:16px 0;
}
.stats{
 display:grid;grid-template-columns:repeat(3,1fr);
 gap:12px;margin:20px 0;
}
.stat{
 background:var(--panel);border:1px solid var(--border);
 border-radius:12px;padding:17px;
}
.stat strong{display:block;color:var(--green);font-size:22px}
.stat small{color:var(--muted)}
.section-head{
 display:flex;justify-content:space-between;
 align-items:center;gap:12px;flex-wrap:wrap;margin:25px 0 14px;
}
.grid{
 display:grid;grid-template-columns:repeat(auto-fit,minmax(220px,1fr));
 gap:14px;
}
.card{
 background:var(--panel);border:1px solid var(--border);
 border-radius:13px;padding:18px;min-width:0;
}
.card:hover{border-color:var(--green)}
.tag{
 color:var(--green);font-size:11px;font-weight:900;
 letter-spacing:1px;text-transform:uppercase;
}
.match{
 background:var(--panel);border:1px solid var(--border);
 padding:18px;border-radius:13px;
}
.teams{font-size:17px;font-weight:bold;margin:13px 0}
.odds{display:grid;grid-template-columns:repeat(3,1fr);gap:8px}
.odd{
 background:#203d2b;padding:11px 5px;
 text-align:center;border-radius:8px;
}
.odd b{display:block;color:var(--green);margin-top:5px}
.game-icon{
 height:105px;border-radius:10px;
 background:linear-gradient(135deg,#174c30,#0b1b12);
 display:flex;align-items:center;justify-content:center;
 font-size:43px;margin-bottom:13px;
}
.game-card button{width:100%;margin-top:12px}
.search{
 width:100%;max-width:420px;background:#102319;
 border:1px solid var(--border);border-radius:9px;
 color:white;padding:13px;
}
.category{
 display:flex;gap:8px;flex-wrap:wrap;margin:16px 0;
}
.category button{
 background:#183324;border:1px solid var(--border);
 color:white;padding:10px 15px;border-radius:20px;
}
.category button.active{
 background:var(--green);color:#06130b;
}
.account-box{max-width:520px}
.account-box input{
 width:100%;padding:13px;margin:7px 0;
 background:#07130d;border:1px solid var(--border);
 border-radius:8px;color:white;
}
footer{
 border-top:1px solid var(--border);padding:28px 18px;
 text-align:center;color:var(--muted);margin-top:35px;
}
.mobile-note{font-size:12px;color:var(--muted)}
@media(max-width:650px){
 .topbar{position:relative;padding:14px}
 nav{width:100%;display:grid;grid-template-columns:repeat(3,1fr)}
 nav button{padding:10px 4px;font-size:12px}
 .container{padding:18px 12px}
 .hero{padding:25px 19px;min-height:260px}
 .stats{grid-template-columns:1fr}
}
</style>
</head>
<body>

<header class="topbar">
 <div class="logo">BATEUBET <span>GREEN</span></div>
 <nav>
  <button class="active" data-page="home">Início</button>
  <button data-page="sports">Esportes</button>
  <button data-page="live">Ao vivo</button>
  <button data-page="casino">Cassino</button>
  <button data-page="account">Minha conta</button>
 </nav>
</header>

<main class="container">

<section id="home" class="show">
 <div class="hero">
  <div class="hero-content">
   <div class="eyebrow">Sua experiência de entretenimento</div>
   <h1>O jogo é viver a <span style="color:#00d477">emoção.</span></h1>
   <p>Esportes e entretenimento em um ambiente moderno, com a identidade BateuBet Green.</p>
   <button class="primary" data-page="sports">EXPLORAR ESPORTES</button>
   <button class="secondary" data-page="casino">CONHECER CASSINO</button>
  </div>
 </div>

 <div class="notice">
  AMBIENTE DEMONSTRATIVO — não aceita apostas, depósitos ou saques.
 </div>

 <div class="stats">
  <div class="stat"><strong>ESPORTES</strong><small>Central esportiva demonstrativa</small></div>
  <div class="stat"><strong>CASSINO</strong><small>Catálogo ilustrativo de jogos</small></div>
  <div class="stat"><strong>GREEN</strong><small>Nossa identidade, nossa marca</small></div>
 </div>

 <div class="section-head">
  <h2>Explore a plataforma</h2>
 </div>
 <div class="grid">
  <div class="card">
   <div class="tag">01 · Esportes</div>
   <h3>Central esportiva</h3>
   <p class="muted">Confira partidas e cotações fictícias de demonstração.</p>
   <button class="secondary" data-page="sports">Ver esportes →</button>
  </div>
  <div class="card">
   <div class="tag">02 · Cassino</div>
   <h3>Universo de jogos</h3>
   <p class="muted">Conheça o catálogo visual de títulos.</p>
   <button class="secondary" data-page="casino">Ver catálogo →</button>
  </div>
  <div class="card">
   <div class="tag">03 · Usuário</div>
   <h3>Área pessoal</h3>
   <p class="muted">Conheça a interface demonstrativa do usuário.</p>
   <button class="secondary" data-page="account">Minha conta →</button>
  </div>
 </div>
</section>

<section id="sports">
 <div class="eyebrow">BateuBet Green Sports</div>
 <h1>Central de esportes</h1>
 <p class="muted">Partidas e odds fictícias para demonstração visual.</p>
 <div class="notice">As cotações abaixo não são reais e não permitem realizar apostas.</div>
 <div class="category">
  <button class="active">Todos</button>
  <button>Futebol</button>
  <button>Campeonatos</button>
 </div>
 <div id="sportsList" class="grid"></div>
</section>

<section id="live">
 <div class="eyebrow">Acompanhamento</div>
 <h1>Ao vivo</h1>
 <div class="card">
  <h2>🔴 Central ao vivo</h2>
  <p class="muted">A conexão com fornecedores de dados esportivos ainda não foi contratada ou configurada.</p>
  <p>Esta área está preparada visualmente para receber informações autorizadas no futuro.</p>
 </div>
</section>

<section id="casino">
 <div class="eyebrow">BateuBet Green Casino</div>
 <h1>Universo de jogos</h1>
 <p class="muted">Catálogo visual demonstrativo. Jogos originais dependem de integração autorizada.</p>
 <input class="search" id="gameSearch" placeholder="Pesquisar jogo...">
 <div class="category">
  <button class="active" data-filter="all">Todos</button>
  <button data-filter="fortune">Fortune</button>
  <button data-filter="adventure">Aventura</button>
  <button data-filter="other">Outros</button>
 </div>
 <div id="gamesList" class="grid"></div>
 <p class="mobile-note">Os cartões representam títulos de catálogo. Nenhum jogo está conectado ou disponível para jogar.</p>
</section>

<section id="account">
 <div class="eyebrow">Área do usuário</div>
 <h1>Minha conta</h1>
 <div class="card account-box">
  <h2>Bem-vindo à BateuBet Green</h2>
  <p class="muted">Esta é uma interface de demonstração. Nenhum cadastro ou login real será realizado.</p>
  <input placeholder="Nome fictício" disabled>
  <input placeholder="E-mail de exemplo" disabled>
  <button class="primary" disabled>Cadastro futuro</button>
  <p class="mobile-note">A funcionalidade de cadastro será desenvolvida posteriormente com banco de dados, autenticação e controles de segurança.</p>
 </div>
</section>

</main>

<footer>
 <div class="logo">BATEUBET <span>GREEN</span></div>
 <p>Projeto demonstrativo · 2026</p>
 <p class="mobile-note">Sem apostas, pagamentos ou movimentação de dinheiro real.</p>
</footer>

<script>
function showPage(id){
 document.querySelectorAll('main section').forEach(function(s){
  s.classList.remove('show');
 });
 var page=document.getElementById(id);
 if(page){page.classList.add('show');}
 document.querySelectorAll('nav button').forEach(function(b){
  b.classList.toggle('active',b.getAttribute('data-page')===id);
 });
 window.scrollTo(0,0);
}

document.addEventListener('click',function(e){
 var button=e.target.closest('[data-page]');
 if(button){showPage(button.getAttribute('data-page'));}
});

var matches=[
 {league:'Brasileirão · Exemplo',home:'Santos',away:'Palmeiras',odds:['2.40','3.20','2.70']},
 {league:'Premier League · Exemplo',home:'Arsenal',away:'Liverpool',odds:['2.10','3.40','3.00']},
 {league:'La Liga · Exemplo',home:'Real Madrid',away:'Barcelona',odds:['2.20','3.50','2.80']},
 {league:'Champions · Exemplo',home:'Bayern',away:'PSG',odds:['2.00','3.60','3.10']}
];

document.getElementById('sportsList').innerHTML=matches.map(function(m){
 return '<article class="match">'+
 '<div class="tag">'+m.league+'</div>'+
 '<div class="teams">'+m.home+' × '+m.away+'</div>'+
 '<p class="muted">Cotação ilustrativa</p>'+
 '<div class="odds">'+
 '<div class="odd">1<b>'+m.odds[0]+'</b></div>'+
 '<div class="odd">X<b>'+m.odds[1]+'</b></div>'+
 '<div class="odd">2<b>'+m.odds[2]+'</b></div>'+
 '</div></article>';
}).join('');

var games=[
 {name:'Fortune Tiger',category:'fortune',emoji:'🐯'},
 {name:'Fortune Ox',category:'fortune',emoji:'🐂'},
 {name:'Fortune Rabbit',category:'fortune',emoji:'🐰'},
 {name:'Fortune Mouse',category:'fortune',emoji:'🐭'},
 {name:'Fortune Dragon',category:'fortune',emoji:'🐉'},
 {name:'Fortune Snake',category:'fortune',emoji:'🐍'},
 {name:'Fortune Horse',category:'fortune',emoji:'🐎'},
 {name:'Fortune Panda',category:'fortune',emoji:'🐼'},
 {name:'Wild Bandito',category:'adventure',emoji:'🤠'},
 {name:'Treasures of Aztec',category:'adventure',emoji:'🏺'},
 {name:'Dragon Hatch',category:'adventure',emoji:'🐲'},
 {name:'The Great Icescape',category:'adventure',emoji:'❄️'},
 {name:'Mahjong Ways',category:'other',emoji:'🀄'},
 {name:'Lucky Neko',category:'other',emoji:'🐱'},
 {name:'Ganesha Gold',category:'other',emoji:'✨'},
 {name:'Queen of Bounty',category:'adventure',emoji:'👑'}
];

var activeFilter='all';

function renderGames(){
 var search=document.getElementById('gameSearch').value.toLowerCase();
 var filtered=games.filter(function(g){
  var categoryOk=activeFilter==='all'||g.category===activeFilter;
  return categoryOk&&g.name.toLowerCase().includes(search);
 });
 document.getElementById('gamesList').innerHTML=filtered.map(function(g){
  return '<article class="card game-card">'+
   '<div class="game-icon">'+g.emoji+'</div>'+
   '<div class="tag">CATÁLOGO DEMONSTRATIVO</div>'+
   '<h3>'+g.name+'</h3>'+
   '<p class="muted">Título ilustrativo · Integração futura</p>'+
   '<button class="secondary" type="button" disabled>Em breve</button>'+
   '</article>';
 }).join('');
}

document.getElementById('gameSearch').addEventListener('input',renderGames);

document.querySelectorAll('[data-filter]').forEach(function(button){
 button.addEventListener('click',function(){
  activeFilter=button.getAttribute('data-filter');
  document.querySelectorAll('[data-filter]').forEach(function(b){
   b.classList.toggle('active',b===button);
  });
  renderGames();
 });
});

renderGames();
</script>
</body>
</html>`;

export default {
 async fetch(request) {
  const url = new URL(request.url);

  if(url.pathname === "/" || url.pathname === "/index.html"){
   return new Response(HTML,{
    headers:{
     "content-type":"text/html;charset=UTF-8",
     "cache-control":"no-store"
    }
   });
  }

  if(url.pathname === "/api/status"){
   return Response.json({
    status:"demo",
    platform:"BateuBet Green",
    realMoney:false
   });
  }

  return new Response("BateuBet Green - Página não encontrada",{
   status:404,
   headers:{"content-type":"text/plain;charset=UTF-8"}
  });
 }
};
