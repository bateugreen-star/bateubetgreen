const HTML = `<!DOCTYPE html>
<html lang="pt-BR">
<head>
<meta charset="UTF-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<meta name="theme-color" content="#07110c">
<title>BateuBet Green | Premium Casino</title>
<style>
:root{
 --bg:#07110c;--surface:#0d1c13;--panel:#11251a;
 --panel2:#173222;--green:#00d477;--green2:#00a65e;
 --gold:#e8c36b;--white:#f5fff8;--muted:#9bb3a3;
 --border:#244733;
}
*{box-sizing:border-box}
body{margin:0;background:var(--bg);color:var(--white);font-family:Arial,Helvetica,sans-serif}
button,input{font:inherit}
button{cursor:pointer}
button:disabled{opacity:.5;cursor:not-allowed}
.topbar{
 background:rgba(7,17,12,.97);border-bottom:1px solid var(--border);
 padding:14px 4%;display:flex;align-items:center;
 justify-content:space-between;gap:15px;flex-wrap:wrap;
 position:sticky;top:0;z-index:20;backdrop-filter:blur(12px)
}
.logo{font-size:23px;font-weight:1000;letter-spacing:-1px}
.logo span{color:var(--green)}
.logo small{display:block;font-size:9px;letter-spacing:4px;color:var(--gold);margin-top:3px}
nav{display:flex;gap:6px;flex-wrap:wrap}
nav button{background:transparent;color:#c6d8cc;border:0;padding:11px 13px;border-radius:8px;font-weight:bold}
nav button:hover,nav button.active{background:var(--green);color:#06130b}
.container{max-width:1320px;margin:auto;padding:25px 18px}
section{display:none}
section.show{display:block}
h1{font-size:clamp(30px,5vw,52px);margin:12px 0}
h2{font-size:25px;margin:10px 0}
h3{margin:10px 0}
p{line-height:1.55}
.muted{color:var(--muted)}
.eyebrow{color:var(--gold);font-size:11px;font-weight:900;letter-spacing:2.5px;text-transform:uppercase}
.primary{background:linear-gradient(120deg,#00e58a,#00a85d);color:#06130b;border:0;padding:13px 20px;border-radius:9px;font-weight:900;box-shadow:0 5px 22px #00d47722}
.secondary{background:#203b2b;color:white;border:1px solid var(--border);padding:12px 17px;border-radius:9px;font-weight:bold}
.gold-button{background:linear-gradient(120deg,#f7d98b,#c28c2e);color:#201707;border:0;padding:13px 20px;border-radius:9px;font-weight:900}
.notice{padding:13px 16px;background:#172d20;border:1px solid var(--border);border-radius:10px;color:#c7ddce;margin:16px 0}
.stats{display:grid;grid-template-columns:repeat(3,1fr);gap:12px;margin:20px 0}
.stat{background:var(--panel);border:1px solid var(--border);border-radius:12px;padding:17px}
.stat strong{display:block;color:var(--green);font-size:21px}
.stat small{color:var(--muted)}
.section-head{display:flex;justify-content:space-between;align-items:center;gap:12px;flex-wrap:wrap;margin:28px 0 15px}
.grid{display:grid;grid-template-columns:repeat(auto-fit,minmax(215px,1fr));gap:15px}
.card{background:var(--panel);border:1px solid var(--border);border-radius:14px;padding:17px;min-width:0}
.card:hover{border-color:var(--green)}
.tag{color:var(--green);font-size:10px;font-weight:900;letter-spacing:1.3px;text-transform:uppercase}
.hero{
 min-height:350px;border-radius:20px;padding:38px;
 display:flex;align-items:center;position:relative;overflow:hidden;
 background:radial-gradient(circle at 78% 35%,#347c4c 0,#153c27 34%,#0a1b11 75%);
 border:1px solid #39744b;margin-bottom:20px
}
.hero:after{content:"♛";position:absolute;right:8%;top:50%;
 transform:translateY(-50%);font-size:clamp(130px,24vw,260px);
 color:#d9b45c22;pointer-events:none}
.hero-content{max-width:650px;position:relative;z-index:1}
.hero p{max-width:570px;color:#d2e5d7}
.hero-actions{display:flex;gap:10px;flex-wrap:wrap;margin-top:20px}
.promo-strip{display:grid;grid-template-columns:1.4fr 1fr;gap:14px;margin:20px 0}
.promo{border:1px solid var(--border);border-radius:14px;padding:22px;background:linear-gradient(120deg,#1c5132,#102319)}
.promo.gold{background:linear-gradient(120deg,#493719,#1d2418)}
.promo strong{font-size:20px}
.search-row{display:flex;gap:10px;flex-wrap:wrap}
.search{width:100%;max-width:480px;background:#102319;border:1px solid var(--border);border-radius:9px;color:white;padding:13px}
.category{display:flex;gap:8px;flex-wrap:wrap;margin:16px 0}
.category button{background:#183324;border:1px solid var(--border);color:white;padding:10px 15px;border-radius:20px}
.category button.active{background:var(--green);color:#06130b}
.game-card{padding:10px;overflow:hidden;transition:transform .2s,border-color .2s}
.game-card:hover{transform:translateY(-4px);border-color:var(--gold)}
.game-art{
 height:155px;border-radius:10px;display:flex;align-items:center;
 justify-content:center;position:relative;overflow:hidden;
 background:radial-gradient(circle at 50% 35%,#3c794c,#102a1b 65%,#09150e);
 border:1px solid #41694b
}
.game-art:after{content:"";position:absolute;inset:0;background:linear-gradient(180deg,transparent 55%,#06110ccc)}
.game-art .emoji{font-size:76px;filter:drop-shadow(0 5px 12px #0009);z-index:1}
.game-art .art-label{position:absolute;bottom:10px;z-index:2;color:#fff;font-weight:900;letter-spacing:2px;text-shadow:0 2px 5px #000}
.game-info{padding:12px 6px 5px}
.game-info h3{font-size:17px}
.game-info p{font-size:12px;margin:6px 0}
.game-info button{width:100%;margin-top:10px}
.game-actions{display:flex;gap:7px}
.game-actions button{flex:1}
.favorite{background:#203b2b;color:var(--gold);border:1px solid var(--border);border-radius:8px;padding:10px}
.favorite.active{background:#493719;border-color:var(--gold)}
.pg-card{background:linear-gradient(145deg,#17251c,#0d1711);border:1px dashed #806b3c}
.pg-card .game-art{background:linear-gradient(135deg,#3d3520,#18251a);border-color:#74613b}
.empty-state{padding:25px;text-align:center;border:1px dashed var(--border);border-radius:12px;color:var(--muted)}
.game-stage{background:radial-gradient(circle at 50% 0,#1c4a2d,#08150d 70%);border:1px solid #527b50;border-radius:18px;padding:20px;margin-top:22px}
.machine{max-width:720px;margin:15px auto;background:linear-gradient(145deg,#17271b,#080f0a);border:3px solid var(--gold);border-radius:20px;padding:20px;text-align:center;box-shadow:0 0 35px #00d47720,inset 0 0 25px #d5a94312}
.machine-title{color:var(--gold);font-weight:1000;letter-spacing:3px;font-size:21px}
.machine-subtitle{font-size:11px;color:var(--muted);letter-spacing:2px}
.reels{display:grid;grid-template-columns:repeat(3,1fr);gap:8px;margin:20px 0;background:#050b07;padding:10px;border:2px solid #9d7939;border-radius:14px}
.reel{height:clamp(78px,15vw,115px);background:linear-gradient(145deg,#f9fff9,#c8d9cc);border:3px solid #c49b48;border-radius:10px;display:flex;align-items:center;justify-content:center;font-size:clamp(38px,8vw,65px);color:#111}
.reel.win{background:linear-gradient(145deg,#fff4bf,#e9bd4d);animation:pulse .55s infinite alternate}
@keyframes pulse{from{transform:scale(1)}to{transform:scale(1.04);box-shadow:0 0 20px #f4ca61}}
.spin-button{width:100%;max-width:320px;font-size:17px;padding:16px}
.score-row{display:flex;justify-content:center;gap:12px;flex-wrap:wrap;margin:17px 0}
.score-box{background:#142d20;padding:12px 18px;border-radius:10px;min-width:120px;border:1px solid var(--border)}
.score-box strong{display:block;color:var(--green);font-size:23px;margin-top:4px}
.game-message{min-height:35px;color:var(--gold);font-weight:bold;margin:13px}
.back-button{margin:5px 0}
.mobile-note{font-size:12px;color:var(--muted)}
.match{background:var(--panel);border:1px solid var(--border);padding:18px;border-radius:13px}
.teams{font-size:17px;font-weight:bold;margin:13px 0}
.odds{display:grid;grid-template-columns:repeat(3,1fr);gap:8px}
.odd{background:#203d2b;padding:11px 5px;text-align:center;border-radius:8px}
.odd b{display:block;color:var(--green);margin-top:5px}
.account-box{max-width:520px}
.account-box input{width:100%;padding:13px;margin:7px 0;background:#07130d;border:1px solid var(--border);border-radius:8px;color:white}
footer{border-top:1px solid var(--border);padding:28px 18px;text-align:center;color:var(--muted);margin-top:35px}
@media(max-width:700px){
 .topbar{position:relative;padding:14px}
 nav{width:100%;display:grid;grid-template-columns:repeat(3,1fr)}
 nav button{padding:10px 4px;font-size:12px}
 .container{padding:18px 12px}
 .hero{padding:25px 19px;min-height:280px}
 .stats{grid-template-columns:1fr}
 .promo-strip{grid-template-columns:1fr}
 .game-art{height:135px}
 .grid{grid-template-columns:repeat(2,minmax(0,1fr));gap:9px}
 .card{padding:12px}
 .game-card{padding:8px}
 .game-art .emoji{font-size:58px}
}
@media(max-width:390px){.grid{grid-template-columns:1fr}}
</style>
</head>
<body>
<header class="topbar">
 <div class="logo">BATEUBET <span>GREEN</span><small>PREMIUM EXPERIENCE</small></div>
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
   <div class="eyebrow">BateuBet Green · Edição Premium</div>
   <h1>Entre no universo <span style="color:#00d477">Green.</span></h1>
   <p>Um espaço demonstrativo de entretenimento, com jogos originais, experiência premium e identidade visual exclusiva.</p>
   <div class="hero-actions">
    <button class="primary" data-page="casino">EXPLORAR CASSINO</button>
    <button class="secondary" data-page="sports">CENTRAL ESPORTIVA</button>
   </div>
  </div>
 </div>
 <div class="notice">AMBIENTE DEMONSTRATIVO — sem apostas, depósitos, saques ou prêmios em dinheiro.</div>
 <div class="stats">
  <div class="stat"><strong>GREEN PREMIUM</strong><small>Identidade visual exclusiva</small></div>
  <div class="stat"><strong>JOGOS ORIGINAIS</strong><small>Entretenimento gratuito</small></div>
  <div class="stat"><strong>PG SOFT</strong><small>Integração oficial ainda pendente</small></div>
 </div>
 <div class="promo-strip">
  <div class="promo">
   <div class="eyebrow">Destaque da casa</div>
   <strong>Green Tiger</strong>
   <p class="muted">Conheça nosso jogo original demonstrativo.</p>
   <button class="primary" data-open="tiger">JOGAR GRÁTIS</button>
  </div>
  <div class="promo gold">
   <div class="eyebrow">Em preparação</div>
   <strong>Universo PG Soft</strong>
   <p class="muted">Área técnica reservada para integração oficial autorizada.</p>
   <button class="secondary" data-page="casino">CONHECER</button>
  </div>
 </div>
 <div class="section-head"><h2>Explore a plataforma</h2></div>
 <div class="grid">
  <div class="card"><div class="tag">01 · Cassino</div><h3>Lobby premium</h3><p class="muted">Jogos próprios e catálogo de integração.</p><button class="secondary" data-page="casino">Entrar no cassino →</button></div>
  <div class="card"><div class="tag">02 · Esportes</div><h3>Central esportiva</h3><p class="muted">Partidas e cotações fictícias.</p><button class="secondary" data-page="sports">Ver esportes →</button></div>
  <div class="card"><div class="tag">03 · Conta</div><h3>Área pessoal</h3><p class="muted">Interface demonstrativa do usuário.</p><button class="secondary" data-page="account">Minha conta →</button></div>
 </div>
</section>

<section id="casino">
 <div class="eyebrow">BateuBet Green Casino</div>
 <h1>Lobby <span style="color:#00d477">Premium</span></h1>
 <p class="muted">Explore jogos originais gratuitos e conheça a estrutura do catálogo.</p>
 <div class="notice">Pontuação exclusivamente demonstrativa. Não existe aposta, prêmio ou conversão em dinheiro.</div>

 <div class="section-head"><h2>Em destaque</h2><span class="tag">BATEUBET ORIGINALS</span></div>
 <div class="grid" id="featuredGames"></div>

 <div class="section-head"><h2>Continue explorando</h2><span class="tag">JOGADOS RECENTEMENTE</span></div>
 <div class="grid" id="recentGames"><div class="empty-state">Seus jogos recentes aparecerão aqui.</div></div>

 <div class="section-head"><h2>Seus favoritos</h2><span class="tag">MINHA LISTA</span></div>
 <div class="grid" id="favoriteGames"><div class="empty-state">Toque na estrela de um jogo para adicioná-lo aos favoritos.</div></div>

 <div class="section-head">
  <div><h2>Todos os jogos</h2><p class="muted">Encontre seu próximo jogo demonstrativo.</p></div>
 </div>
 <div class="search-row">
  <input class="search" id="gameSearch" placeholder="Pesquisar jogos por nome...">
 </div>
 <div class="category">
  <button class="active" data-filter="all">Todos</button>
  <button data-filter="original">Originais</button>
  <button data-filter="pg">PG Soft</button>
 </div>
 <div id="gamesList" class="grid"></div>
 <div id="gameStage" class="game-stage" hidden></div>

 <div class="section-head"><h2>Integração PG Soft</h2></div>
 <div class="card pg-card">
  <div class="tag">ÁREA DE FORNECEDOR</div>
  <h3>Conexão oficial PG Soft</h3>
  <p class="muted">Estrutura reservada para integração de fornecedor ou agregador autorizado, após contrato, credenciais e aprovações aplicáveis.</p>
  <p><strong style="color:var(--gold)">Status: aguardando integração oficial.</strong></p>
  <p class="mobile-note">Nenhum jogo oficial está conectado nesta demonstração.</p>
 </div>
</section>

<section id="sports">
 <div class="eyebrow">BateuBet Green Sports</div><h1>Central de esportes</h1>
 <p class="muted">Partidas e odds fictícias para demonstração visual.</p>
 <div class="notice">As cotações abaixo não são reais e não permitem realizar apostas.</div>
 <div id="sportsList" class="grid"></div>
</section>

<section id="live">
 <div class="eyebrow">Acompanhamento</div><h1>Ao vivo</h1>
 <div class="card"><h2>Central ao vivo</h2><p class="muted">A conexão com fornecedores de dados esportivos ainda não foi contratada ou configurada.</p></div>
</section>

<section id="account">
 <div class="eyebrow">Área do usuário</div><h1>Minha conta</h1>
 <div class="card account-box">
  <h2>Bem-vindo à BateuBet Green</h2>
  <p class="muted">Interface de demonstração. Nenhum cadastro ou login real será realizado.</p>
  <input placeholder="Nome fictício" disabled>
  <input placeholder="E-mail de exemplo" disabled>
  <button class="primary" disabled>Cadastro futuro</button>
 </div>
</section>
</main>

<footer>
 <div class="logo">BATEUBET <span>GREEN</span></div>
 <p>Premium demo · 2026</p>
 <p class="mobile-note">Ambiente demonstrativo sem apostas ou movimentação financeira.</p>
</footer>

<script>
function showPage(id){
 document.querySelectorAll('main section').forEach(function(s){s.classList.remove('show')});
 var page=document.getElementById(id);
 if(page){page.classList.add('show')}
 document.querySelectorAll('nav button').forEach(function(b){
  b.classList.toggle('active',b.getAttribute('data-page')===id)
 });
 window.scrollTo(0,0);
}
document.addEventListener('click',function(e){
 var pageButton=e.target.closest('[data-page]');
 if(pageButton){showPage(pageButton.getAttribute('data-page'))}
 var openButton=e.target.closest('[data-open]');
 if(openButton){showPage('casino');openGame(openButton.getAttribute('data-open'))}
});

var matches=[
 {league:'Brasileirão · Exemplo',home:'Santos',away:'Palmeiras',odds:['2.40','3.20','2.70']},
 {league:'Premier League · Exemplo',home:'Arsenal',away:'Liverpool',odds:['2.10','3.40','3.00']},
 {league:'La Liga · Exemplo',home:'Real Madrid',away:'Barcelona',odds:['2.20','3.50','2.80']},
 {league:'Champions · Exemplo',home:'Bayern',away:'PSG',odds:['2.00','3.60','3.10']}
];
document.getElementById('sportsList').innerHTML=matches.map(function(m){
 return '<article class="match"><div class="tag">'+m.league+'</div><div class="teams">'+m.home+' × '+m.away+'</div><p class="muted">Cotação ilustrativa</p><div class="odds"><div class="odd">1<b>'+m.odds[0]+'</b></div><div class="odd">X<b>'+m.odds[1]+'</b></div><div class="odd">2<b>'+m.odds[2]+'</b></div></div></article>'
}).join('');

var games=[
 {id:'tiger',name:'Green Tiger',category:'original',emoji:'🐯',label:'GREEN TIGER',description:'Aventura original com símbolos da floresta.',symbols:['🐯','🍀','💎','🌿','👑','⭐']},
 {id:'egypt',name:'Tesouros do Egito',category:'original',emoji:'🏺',label:'EGYPT TREASURE',description:'Uma jornada por símbolos e tesouros antigos.',symbols:['🏺','𓂀','💎','🐈','☀️','👑']},
 {id:'oriental',name:'Fortuna Oriental',category:'original',emoji:'🐉',label:'ORIENTAL FORTUNE',description:'Dragões, lanternas e símbolos especiais.',symbols:['🐉','🏮','🧧','💎','🌸','👑']},
 {id:'pg1',name:'Catálogo PG Soft',category:'pg',emoji:'🎮',label:'PG SOFT',description:'Área reservada para integração oficial.'},
 {id:'pg2',name:'Conexão do fornecedor',category:'pg',emoji:'🔌',label:'PROVIDER API',description:'Aguardando contrato e credenciais autorizadas.'}
];

var activeFilter='all';
var currentGame=null;
var demoScore=0;
var totalSpins=0;
var bestScore=0;
var spinning=false;
var favorites=[];
var recent=[];

try{
 demoScore=Number(localStorage.getItem('bbg_demo_score')||0);
 totalSpins=Number(localStorage.getItem('bbg_demo_spins')||0);
 bestScore=Number(localStorage.getItem('bbg_demo_best')||0);
 favorites=JSON.parse(localStorage.getItem('bbg_favorites')||'[]');
 recent=JSON.parse(localStorage.getItem('bbg_recent')||'[]');
 if(!Array.isArray(favorites))favorites=[];
 if(!Array.isArray(recent))recent=[];
}catch(e){
 favorites=[];recent=[];
}

function saveLists(){
 try{
  localStorage.setItem('bbg_favorites',JSON.stringify(favorites));
  localStorage.setItem('bbg_recent',JSON.stringify(recent));
 }catch(e){}
}
function gameCard(g){
 var original=g.category==='original';
 var favorite=favorites.indexOf(g.id)!==-1;
 return '<article class="card game-card '+(original?'':'pg-card')+'">'+
  '<div class="game-art"><span class="emoji">'+g.emoji+'</span><span class="art-label">'+g.label+'</span></div>'+
  '<div class="game-info"><div class="tag">'+(original?'BATEUBET ORIGINAL':'INTEGRAÇÃO PG SOFT')+'</div>'+
  '<h3>'+g.name+'</h3><p class="muted">'+g.description+'</p>'+
  (original?
   '<div class="game-actions"><button class="primary" data-play="'+g.id+'">JOGAR GRÁTIS</button><button class="favorite '+(favorite?'active':'')+'" data-favorite="'+g.id+'" aria-label="Favoritar '+g.name+'">'+(favorite?'★':'☆')+'</button></div>':
   '<button class="secondary" disabled>INTEGRAÇÃO PENDENTE</button>')+
  '</div></article>';
}
function renderGames(){
 var search=document.getElementById('gameSearch').value.toLowerCase().trim();
 var filtered=games.filter(function(g){
  return (activeFilter==='all'||g.category===activeFilter)&&
   (g.name.toLowerCase().includes(search)||g.description.toLowerCase().includes(search));
 });
 document.getElementById('gamesList').innerHTML=filtered.length?filtered.map(gameCard).join():'<div class="empty-state">Nenhum jogo encontrado.</div>';
 document.getElementById('featuredGames').innerHTML=games.filter(function(g){return g.category==='original'}).map(gameCard).join('');
 var favoriteGames=games.filter(function(g){return favorites.indexOf(g.id)!==-1});
 document.getElementById('favoriteGames').innerHTML=favoriteGames.length?favoriteGames.map(gameCard).join():'<div class="empty-state">Toque na estrela de um jogo para adicioná-lo aos favoritos.</div>';
 var recentGames=recent.map(function(id){return games.find(function(g){return g.id===id})}).filter(function(g){return g&&g.category==='original'});
 document.getElementById('recentGames').innerHTML=recentGames.length?recentGames.map(gameCard).join():'<div class="empty-state">Seus jogos recentes aparecerão aqui.</div>';
}
document.getElementById('gameSearch').addEventListener('input',renderGames);
document.querySelectorAll('[data-filter]').forEach(function(button){
 button.addEventListener('click',function(){
  activeFilter=button.getAttribute('data-filter');
  document.querySelectorAll('[data-filter]').forEach(function(b){b.classList.toggle('active',b===button)});
  renderGames();
 });
});
document.addEventListener('click',function(e){
 var play=e.target.closest('[data-play]');
 if(play){openGame(play.getAttribute('data-play'))}
 var favorite=e.target.closest('[data-favorite]');
 if(favorite){
  var id=favorite.getAttribute('data-favorite');
  var index=favorites.indexOf(id);
  if(index===-1){favorites.push(id)}else{favorites.splice(index,1)}
  saveLists();renderGames();
 }
});

function openGame(id){
 var game=games.find(function(g){return g.id===id&&g.category==='original'});
 if(!game)return;
 currentGame=game;
 recent=[id].concat(recent.filter(function(item){return item!==id})).slice(0,5);
 saveLists();renderGames();
 var stage=document.getElementById('gameStage');
 stage.hidden=false;
 stage.innerHTML=
  '<button class="secondary back-button" id="backToGames">← VOLTAR AO LOBBY</button>'+
  '<div class="machine">'+
   '<div class="machine-title">BATEUBET GREEN</div>'+
   '<div class="machine-subtitle">ORIGINAL DEMO GAME</div>'+
   '<h2>'+game.name+'</h2>'+
   '<p class="muted">'+game.description+'</p>'+
   '<div class="reels">'+
    '<div class="reel" id="reel0">'+game.emoji+'</div>'+
    '<div class="reel" id="reel1">🍀</div>'+
    '<div class="reel" id="reel2">💎</div>'+
   '</div>'+
   '<div class="game-message" id="gameMessage">Pronto para jogar? Cada giro é gratuito.</div>'+
   '<button class="primary spin-button" id="spinButton">GIRAR GRÁTIS</button>'+
   '<div class="score-row">'+
    '<div class="score-box">PONTOS<strong id="scoreValue">'+demoScore+'</strong></div>'+
    '<div class="score-box">GIROS<strong id="spinValue">'+totalSpins+'</strong></div>'+
    '<div class="score-box">RECORDE<strong id="bestValue">'+bestScore+'</strong></div>'+
   '</div>'+
   '<p class="mobile-note">Pontuação fictícia, sem valor financeiro ou prêmio resgatável.</p>'+
  '</div>';
 document.getElementById('backToGames').addEventListener('click',function(){
  stage.hidden=true;stage.innerHTML='';
  stage.scrollIntoView({behavior:'smooth',block:'start'});
 });
 document.getElementById('spinButton').addEventListener('click',spin);
 stage.scrollIntoView({behavior:'smooth',block:'start'});
}
function spin(){
 if(!currentGame||spinning)return;
 spinning=true;
 var button=document.getElementById('spinButton');
 var message=document.getElementById('gameMessage');
 var symbols=currentGame.symbols;
 button.disabled=true;
 button.textContent='GIRANDO...';
 message.textContent='Os símbolos estão girando...';
 for(var n=0;n<3;n++){document.getElementById('reel'+n).classList.remove('win')}
 var result=[];
 for(var i=0;i<3;i++){result.push(symbols[Math.floor(Math.random()*symbols.length)])}
 var count=0;
 var timer=setInterval(function(){
  for(var j=0;j<3;j++){
   document.getElementById('reel'+j).textContent=symbols[Math.floor(Math.random()*symbols.length)];
  }
  count++;
  if(count>=12){
   clearInterval(timer);
   for(var k=0;k<3;k++){document.getElementById('reel'+k).textContent=result[k]}
   var points=0;
   if(result[0]===result[1]&&result[1]===result[2]){
    points=100;message.textContent='TRINCA! +100 pontos demonstrativos!';
   }else if(result[0]===result[1]||result[1]===result[2]||result[0]===result[2]){
    points=20;message.textContent='COMBINAÇÃO! +20 pontos demonstrativos.';
   }else{
    message.textContent='Continue experimentando. Este giro foi gratuito!';
   }
   if(points>0){
    for(var x=0;x<3;x++){document.getElementById('reel'+x).classList.add('win')}
   }
   demoScore+=points;
   totalSpins++;
   if(demoScore>bestScore){bestScore=demoScore}
   try{
    localStorage.setItem('bbg_demo_score',String(demoScore));
    localStorage.setItem('bbg_demo_spins',String(totalSpins));
    localStorage.setItem('bbg_demo_best',String(bestScore));
   }catch(e){}
   document.getElementById('scoreValue').textContent=demoScore;
   document.getElementById('spinValue').textContent=totalSpins;
   document.getElementById('bestValue').textContent=bestScore;
   button.disabled=false;
   button.textContent='GIRAR GRÁTIS';
   spinning=false;
  }
 },100);
}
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
    edition:"premium-lobby-2",
    realMoney:false,
    originalGames:true,
    pgSoft:{
     integrationReady:"pending",
     connected:false,
     credentialsConfigured:false,
     authorized:false
    }
   });
  }

  if(url.pathname === "/api/integrations/pgsoft"){
   return Response.json({
    provider:"PG Soft",
    status:"pending",
    connected:false,
    message:"Aguardando contrato, autorização do fornecedor e credenciais oficiais."
   });
  }

  return new Response("BateuBet Green - Página não encontrada",{
   status:404,
   headers:{"content-type":"text/plain;charset=UTF-8"}
  });
 }
};
