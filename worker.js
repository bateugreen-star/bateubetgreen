const HTML = `<!DOCTYPE html>
<html lang="pt-BR">
<head>
<meta charset="UTF-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<meta name="theme-color" content="#06100b">
<title>BateuBet Green | Premium</title>
<style>
:root{--bg:#06100b;--surface:#0c1b12;--panel:#11271a;--panel2:#193724;--green:#00dc80;--green2:#00a960;--gold:#e8c36b;--white:#f4fff7;--muted:#9bb3a3;--border:#254a34}
*{box-sizing:border-box}
body{margin:0;background:var(--bg);color:var(--white);font-family:Arial,Helvetica,sans-serif}
button,input{font:inherit}button{cursor:pointer}button:disabled{opacity:.5;cursor:not-allowed}
.topbar{background:#07130df2;border-bottom:1px solid var(--border);padding:13px 4%;display:flex;align-items:center;justify-content:space-between;gap:14px;flex-wrap:wrap;position:sticky;top:0;z-index:30;backdrop-filter:blur(14px)}
.logo{font-size:23px;font-weight:1000;letter-spacing:-1px}.logo span{color:var(--green)}.logo small{display:block;font-size:9px;letter-spacing:4px;color:var(--gold);margin-top:3px}
nav{display:flex;gap:5px;flex-wrap:wrap}nav button{background:transparent;color:#c6d8cc;border:0;padding:11px 13px;border-radius:8px;font-weight:bold}nav button:hover,nav button.active{background:var(--green);color:#06130b}
.header-actions{display:flex;gap:8px;align-items:center}
.container{max-width:1400px;margin:auto;padding:24px 18px}
section{display:none}section.show{display:block}
h1{font-size:clamp(30px,5vw,54px);margin:12px 0}h2{font-size:25px;margin:10px 0}h3{margin:10px 0}p{line-height:1.5}
.muted{color:var(--muted)}.eyebrow{color:var(--gold);font-size:11px;font-weight:900;letter-spacing:2.5px;text-transform:uppercase}
.primary{background:linear-gradient(120deg,#00e58a,#00a85d);color:#06130b;border:0;padding:13px 20px;border-radius:9px;font-weight:900;box-shadow:0 5px 22px #00d47722}
.secondary{background:#203b2b;color:white;border:1px solid var(--border);padding:12px 17px;border-radius:9px;font-weight:bold}
.gold-button{background:linear-gradient(120deg,#f7d98b,#c28c2e);color:#201707;border:0;padding:13px 20px;border-radius:9px;font-weight:900}
.notice{padding:13px 16px;background:#172d20;border:1px solid var(--border);border-radius:10px;color:#c7ddce;margin:16px 0}
.hero{min-height:370px;border-radius:22px;padding:38px;display:flex;align-items:center;position:relative;overflow:hidden;background:radial-gradient(ellipse at 78% 38%,#42834d 0,#1c512f 27%,#0c2616 63%,#08140d 100%);border:1px solid #39744b;margin-bottom:20px}
.hero:before{content:"🐉";position:absolute;right:8%;top:50%;transform:translateY(-50%) rotate(-8deg);font-size:clamp(130px,25vw,270px);filter:drop-shadow(0 15px 30px #0009);opacity:.9}
.hero:after{content:"";position:absolute;inset:0;background:linear-gradient(90deg,#07140bf0 0%,#07140b99 50%,transparent 100%)}
.hero-content{max-width:660px;position:relative;z-index:2}.hero p{max-width:570px;color:#d2e5d7}.hero-actions{display:flex;gap:10px;flex-wrap:wrap;margin-top:22px}
.promo-strip{display:grid;grid-template-columns:1.5fr 1fr;gap:14px;margin:20px 0}
.promo{border:1px solid var(--border);border-radius:15px;padding:23px;background:linear-gradient(120deg,#1c5132,#102319);position:relative;overflow:hidden}
.promo.gold{background:linear-gradient(120deg,#493719,#1d2418)}.promo strong{font-size:21px}.promo .promo-icon{float:right;font-size:52px}
.section-head{display:flex;justify-content:space-between;align-items:center;gap:12px;flex-wrap:wrap;margin:30px 0 15px}
.grid{display:grid;grid-template-columns:repeat(auto-fit,minmax(205px,1fr));gap:15px}
.card{background:var(--surface);border:1px solid var(--border);border-radius:15px;padding:16px;min-width:0}
.card:hover{border-color:var(--green)}
.tag{color:var(--green);font-size:10px;font-weight:900;letter-spacing:1.3px;text-transform:uppercase}
.game-card{padding:9px;overflow:hidden;transition:transform .2s,border-color .2s}.game-card:hover{transform:translateY(-4px);border-color:var(--gold)}
.game-art{height:165px;border-radius:11px;display:flex;align-items:center;justify-content:center;position:relative;overflow:hidden;border:1px solid #41694b;background:radial-gradient(circle at 50% 30%,#548a4e,#173c25 55%,#09150e)}
.game-art:before{content:"";position:absolute;inset:0;background:linear-gradient(135deg,#ffffff17,transparent 45%,#0005)}
.game-art:after{content:"";position:absolute;inset:0;background:linear-gradient(180deg,transparent 50%,#06110cdd)}
.game-art .emoji{font-size:76px;filter:drop-shadow(0 8px 13px #000a);z-index:1}
.game-art .art-label{position:absolute;bottom:11px;z-index:2;color:white;font-weight:1000;letter-spacing:2px;text-shadow:0 2px 6px #000}
.art-egypt{background:radial-gradient(circle,#9a7133,#4a321b 55%,#15130d)}
.art-fire{background:radial-gradient(circle,#b74c25,#5a211b 55%,#170d0c)}
.art-ocean{background:radial-gradient(circle,#268a91,#16455b 55%,#081925)}
.art-gold{background:radial-gradient(circle,#b78c38,#59411e 55%,#17140c)}
.art-purple{background:radial-gradient(circle,#8153a9,#3a245b 55%,#130d20)}
.art-ice{background:radial-gradient(circle,#6cb9c9,#28566c 55%,#0c1c2b)}
.game-info{padding:12px 6px 5px}.game-info h3{font-size:16px}.game-info p{font-size:12px;margin:6px 0;min-height:34px}
.game-info button{width:100%;margin-top:9px}.game-actions{display:flex;gap:7px}.game-actions button:first-child{flex:1}
.favorite{background:#203b2b;color:var(--gold);border:1px solid var(--border);border-radius:8px;padding:10px 13px}.favorite.active{background:#493719;border-color:var(--gold)}
.pg-card{background:linear-gradient(145deg,#17251c,#0d1711);border:1px dashed #806b3c}.pg-card .game-art{background:linear-gradient(135deg,#3d3520,#18251a);border-color:#74613b}
.search-row{display:flex;gap:10px;flex-wrap:wrap}.search{width:100%;max-width:500px;background:#102319;border:1px solid var(--border);border-radius:9px;color:white;padding:13px}
.category{display:flex;gap:8px;flex-wrap:wrap;margin:15px 0}.category button{background:#183324;border:1px solid var(--border);color:white;padding:10px 15px;border-radius:20px}.category button.active{background:var(--green);color:#06130b}
.empty-state{padding:25px;text-align:center;border:1px dashed var(--border);border-radius:12px;color:var(--muted);grid-column:1/-1}
.game-stage{background:radial-gradient(circle at 50% 0,#1c4a2d,#08150d 70%);border:1px solid #527b50;border-radius:18px;padding:20px;margin-top:22px}
.machine{max-width:720px;margin:15px auto;background:linear-gradient(145deg,#17271b,#080f0a);border:3px solid var(--gold);border-radius:20px;padding:20px;text-align:center;box-shadow:0 0 35px #00d47720,inset 0 0 25px #d5a94312}
.machine-title{color:var(--gold);font-weight:1000;letter-spacing:3px;font-size:21px}.machine-subtitle{font-size:11px;color:var(--muted);letter-spacing:2px}
.reels{display:grid;grid-template-columns:repeat(3,1fr);gap:8px;margin:20px 0;background:#050b07;padding:10px;border:2px solid #9d7939;border-radius:14px}
.reel{height:clamp(78px,15vw,115px);background:linear-gradient(145deg,#f9fff9,#c8d9cc);border:3px solid #c49b48;border-radius:10px;display:flex;align-items:center;justify-content:center;font-size:clamp(38px,8vw,65px);color:#111}
.reel.win{background:linear-gradient(145deg,#fff4bf,#e9bd4d);animation:pulse .55s infinite alternate}
@keyframes pulse{from{transform:scale(1)}to{transform:scale(1.04);box-shadow:0 0 20px #f4ca61}}
.spin-button{width:100%;max-width:320px;font-size:17px;padding:16px}.score-row{display:flex;justify-content:center;gap:12px;flex-wrap:wrap;margin:17px 0}
.score-box{background:#142d20;padding:12px 18px;border-radius:10px;min-width:120px;border:1px solid var(--border)}
.score-box strong{display:block;color:var(--green);font-size:23px;margin-top:4px}.game-message{min-height:35px;color:var(--gold);font-weight:bold;margin:13px}
.back-button{margin:5px 0}.mobile-note{font-size:12px;color:var(--muted)}
.match{background:var(--surface);border:1px solid var(--border);padding:18px;border-radius:13px}.teams{font-size:17px;font-weight:bold;margin:13px 0}
.odds{display:grid;grid-template-columns:repeat(3,1fr);gap:8px}.odd{background:#203d2b;padding:11px 5px;text-align:center;border-radius:8px}.odd b{display:block;color:var(--green);margin-top:5px}
.account-layout{display:grid;grid-template-columns:1fr 1.3fr;gap:16px}.account-box{max-width:600px}
.account-box input,.form-input{width:100%;padding:13px;margin:7px 0;background:#07130d;border:1px solid var(--border);border-radius:8px;color:white}
.profile-avatar{width:72px;height:72px;border-radius:50%;display:grid;place-items:center;background:linear-gradient(135deg,#00d477,#194e31);font-size:35px;margin-bottom:12px}
.account-tabs{display:flex;gap:8px;flex-wrap:wrap;margin:14px 0}.account-tabs button{background:#203b2b;color:white;border:1px solid var(--border);padding:10px 14px;border-radius:8px}
.account-tabs button.active{background:var(--green);color:#06130b}
.status-pill{display:inline-block;padding:6px 10px;border-radius:20px;background:#1b3825;color:var(--green);font-size:11px;font-weight:bold}
footer{border-top:1px solid var(--border);padding:28px 18px;text-align:center;color:var(--muted);margin-top:35px}
@media(max-width:850px){.topbar{position:relative}.account-layout{grid-template-columns:1fr}}
@media(max-width:700px){.topbar{padding:14px}.header-actions{width:100%}nav{width:100%;display:grid;grid-template-columns:repeat(3,1fr)}nav button{padding:10px 4px;font-size:12px}.container{padding:18px 12px}.hero{padding:25px 19px;min-height:300px}.hero:before{right:-7%;opacity:.45}.hero:after{background:linear-gradient(90deg,#07140bf5,#07140bb5)}.promo-strip{grid-template-columns:1fr}.grid{grid-template-columns:repeat(2,minmax(0,1fr));gap:9px}.card{padding:12px}.game-card{padding:8px}.game-art{height:135px}.game-art .emoji{font-size:58px}}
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
 <div class="header-actions"><button class="gold-button" data-page="account">MINHA ÁREA</button></div>
</header>

<main class="container">
<section id="home" class="show">
 <div class="hero">
  <div class="hero-content">
   <div class="eyebrow">BateuBet Green · Experiência Premium</div>
   <h1>O seu universo <span style="color:#00dc80">Green.</span></h1>
   <p>Entre em uma experiência visual exclusiva, explore jogos originais gratuitos e descubra um lobby feito para impressionar.</p>
   <div class="hero-actions">
    <button class="primary" data-page="casino">EXPLORAR JOGOS</button>
    <button class="secondary" data-page="account">ACESSAR MINHA ÁREA</button>
   </div>
  </div>
 </div>
 <div class="notice">DEMO GRATUITA — sem apostas, depósitos, saques, prêmios ou movimentação financeira.</div>

 <div class="section-head"><h2>Escolha sua experiência</h2><span class="tag">BATEUBET GREEN</span></div>
 <div class="promo-strip">
  <div class="promo"><span class="promo-icon">🐯</span><div class="eyebrow">Destaque da casa</div><strong>Green Tiger</strong><p class="muted">Uma aventura original da BateuBet Green.</p><button class="primary" data-open="tiger">JOGAR GRÁTIS</button></div>
  <div class="promo gold"><span class="promo-icon">👑</span><div class="eyebrow">Coleção especial</div><strong>Fortuna Dourada</strong><p class="muted">Explore nossa coleção de jogos demonstrativos.</p><button class="gold-button" data-open="gold">EXPLORAR</button></div>
 </div>

 <div class="section-head"><h2>Jogos em destaque</h2><button class="secondary" data-page="casino">VER TODOS →</button></div>
 <div class="grid" id="homeFeatured"></div>

 <div class="section-head"><h2>Explore por categoria</h2></div>
 <div class="grid">
  <div class="card"><div class="eyebrow">01 · Originals</div><h3>Jogos exclusivos</h3><p class="muted">Experiências originais e gratuitas.</p><button class="secondary" data-category="original">EXPLORAR →</button></div>
  <div class="card"><div class="eyebrow">02 · Provedores</div><h3>Universo PG Soft</h3><p class="muted">Catálogo ilustrativo aguardando integração autorizada.</p><button class="secondary" data-category="pg">CONHECER →</button></div>
  <div class="card"><div class="eyebrow">03 · Esportes</div><h3>Central esportiva</h3><p class="muted">Partidas e cotações fictícias.</p><button class="secondary" data-page="sports">ACESSAR →</button></div>
 </div>
</section>

<section id="casino">
 <div class="eyebrow">BateuBet Green Casino</div><h1>Lobby <span style="color:#00dc80">Premium</span></h1>
 <p class="muted">Uma coleção de jogos originais demonstrativos.</p>
 <div class="notice">Todos os jogos são gratuitos. Os pontos são fictícios e não possuem valor financeiro.</div>
 <div class="section-head"><h2>Em destaque</h2><span class="tag">SELEÇÃO GREEN</span></div>
 <div class="grid" id="featuredGames"></div>
 <div class="section-head"><h2>Continue explorando</h2><span class="tag">RECENTES</span></div>
 <div class="grid" id="recentGames"></div>
 <div class="section-head"><h2>Seus favoritos</h2><span class="tag">MINHA LISTA</span></div>
 <div class="grid" id="favoriteGames"></div>
 <div class="section-head"><div><h2>Todos os jogos</h2><p class="muted">Encontre sua próxima experiência.</p></div></div>
 <div class="search-row"><input class="search" id="gameSearch" placeholder="Pesquisar jogos por nome..."></div>
 <div class="category">
  <button class="active" data-filter="all">Todos</button><button data-filter="original">Originais</button><button data-filter="pg">PG Soft</button>
 </div>
 <div id="gamesList" class="grid"></div>
 <div id="gameStage" class="game-stage" hidden></div>
 <div class="section-head"><h2>Integração PG Soft</h2></div>
 <div class="card pg-card"><div class="tag">ÁREA DE FORNECEDOR</div><h3>Catálogo PG Soft</h3><p class="muted">Espaço reservado para integração de fornecedor ou agregador autorizado, mediante contrato, credenciais e aprovações aplicáveis.</p><span class="status-pill">INTEGRAÇÃO PENDENTE</span><p class="mobile-note">Nenhum jogo oficial está conectado nesta demonstração.</p></div>
</section>

<section id="sports">
 <div class="eyebrow">BateuBet Green Sports</div><h1>Central de esportes</h1>
 <p class="muted">Partidas e cotações fictícias para demonstração visual.</p>
 <div class="notice">As cotações abaixo não são reais e não permitem realizar apostas.</div>
 <div id="sportsList" class="grid"></div>
</section>

<section id="live">
 <div class="eyebrow">Acompanhamento</div><h1>Central ao vivo</h1>
 <div class="card"><span class="status-pill">MODO DEMONSTRATIVO</span><h2>Experiência ao vivo</h2><p class="muted">A conexão com fornecedores de dados esportivos ainda não foi contratada ou configurada.</p></div>
</section>

<section id="account">
 <div class="eyebrow">Área do usuário</div><h1>Minha <span style="color:#00dc80">conta</span></h1>
 <div class="notice">Perfil demonstrativo salvo somente neste navegador. Não informe dados pessoais, senhas ou documentos reais.</div>
 <div id="accountContent"></div>
</section>
</main>
<footer><div class="logo">BATEUBET <span>GREEN</span></div><p>Premium demo · 2026</p><p class="mobile-note">Ambiente demonstrativo sem apostas ou movimentação financeira.</p></footer>

<script>
function showPage(id){
 document.querySelectorAll('main section').forEach(function(s){s.classList.remove('show')});
 var page=document.getElementById(id);if(page)page.classList.add('show');
 document.querySelectorAll('nav button').forEach(function(b){b.classList.toggle('active',b.getAttribute('data-page')===id)});
 if(id==='account')renderAccount();
 window.scrollTo(0,0);
}
document.addEventListener('click',function(e){
 var p=e.target.closest('[data-page]');if(p)showPage(p.getAttribute('data-page'));
 var o=e.target.closest('[data-open]');if(o){showPage('casino');openGame(o.getAttribute('data-open'))}
 var c=e.target.closest('[data-category]');if(c){showPage('casino');setFilter(c.getAttribute('data-category'))}
});

var matches=[
 {league:'Brasileirão · Exemplo',home:'Santos',away:'Palmeiras',odds:['2.40','3.20','2.70']},
 {league:'Premier League · Exemplo',home:'Arsenal',away:'Liverpool',odds:['2.10','3.40','3.00']},
 {league:'La Liga · Exemplo',home:'Real Madrid',away:'Barcelona',odds:['2.20','3.50','2.80']},
 {league:'Champions · Exemplo',home:'Bayern',away:'PSG',odds:['2.00','3.60','3.10']}
];
document.getElementById('sportsList').innerHTML=matches.map(function(m){
 return '<article class="match"><div class="tag">'+m.league+'</div><div class="teams">'+m.home+' × '+m.away+'</div><p class="muted">Cotação ilustrativa</p><div class="odds"><div class="odd">1<b>'+m.odds[0]+'</b></div><div class="odd">X<b>'+m.odds[1]+'</b></div><div class="odd">2<b>'+m.odds[2]+'</b></div></div></article>';
}).join('');

var games=[
 {id:'tiger',name:'Green Tiger',category:'original',emoji:'🐯',label:'GREEN TIGER',art:'',description:'Aventura original com símbolos da floresta.',symbols:['🐯','🍀','💎','🌿','👑','⭐']},
 {id:'egypt',name:'Tesouros do Egito',category:'original',emoji:'𓂀',label:'EGYPT TREASURE',art:'art-egypt',description:'Uma jornada por símbolos e tesouros antigos.',symbols:['🏺','𓂀','💎','🐈','☀️','👑']},
 {id:'oriental',name:'Fortuna Oriental',category:'original',emoji:'🐉',label:'ORIENTAL FORTUNE',art:'art-fire',description:'Dragões, lanternas e símbolos especiais.',symbols:['🐉','🏮','🧧','💎','🌸','👑']},
 {id:'gold',name:'Fortuna Dourada',category:'original',emoji:'👑',label:'GOLDEN FORTUNE',art:'art-gold',description:'Uma coleção de símbolos dourados.',symbols:['👑','💰','💎','🔔','⭐','🍀']},
 {id:'ocean',name:'Mistério do Oceano',category:'original',emoji:'🐬',label:'OCEAN MYSTERY',art:'art-ocean',description:'Descubra os símbolos das profundezas.',symbols:['🐬','🐚','🧜','💎','🐠','⭐']},
 {id:'phoenix',name:'Fênix de Fogo',category:'original',emoji:'🔥',label:'FIRE PHOENIX',art:'art-fire',description:'Uma aventura de fogo e renascimento.',symbols:['🔥','🦅','☀️','💎','👑','⭐']},
 {id:'crystal',name:'Cristais Mágicos',category:'original',emoji:'🔮',label:'MAGIC CRYSTALS',art:'art-purple',description:'Um universo de cristais e magia.',symbols:['🔮','💎','🌙','✨','🦄','⭐']},
 {id:'ice',name:'Reino de Gelo',category:'original',emoji:'❄️',label:'ICE KINGDOM',art:'art-ice',description:'Uma jornada pelo reino congelado.',symbols:['❄️','⛄','💎','🐺','👑','⭐']},
 {id:'lucky',name:'Lucky Clover',category:'original',emoji:'🍀',label:'LUCKY CLOVER',art:'',description:'Uma experiência de sorte e símbolos.',symbols:['🍀','🌈','💰','💎','⭐','👑']},
 {id:'pg1',name:'Catálogo PG Soft',category:'pg',emoji:'🎮',label:'PG SOFT',art:'',description:'Espaço reservado para catálogo autorizado.'},
 {id:'pg2',name:'Integração de provedor',category:'pg',emoji:'🔌',label:'PROVIDER API',art:'',description:'Aguardando contrato e credenciais oficiais.'},
 {id:'pg3',name:'Jogos do fornecedor',category:'pg',emoji:'🎰',label:'GAME CATALOG',art:'',description:'Catálogo ilustrativo sem jogos conectados.'}
];

var activeFilter='all',currentGame=null,demoScore=0,totalSpins=0,bestScore=0,spinning=false,favorites=[],recent=[];
try{
 demoScore=Number(localStorage.getItem('bbg_demo_score')||0);
 totalSpins=Number(localStorage.getItem('bbg_demo_spins')||0);
 bestScore=Number(localStorage.getItem('bbg_demo_best')||0);
 favorites=JSON.parse(localStorage.getItem('bbg_favorites')||'[]');
 recent=JSON.parse(localStorage.getItem('bbg_recent')||'[]');
 if(!Array.isArray(favorites))favorites=[];if(!Array.isArray(recent))recent=[];
}catch(e){favorites=[];recent=[]}

function saveLists(){try{localStorage.setItem('bbg_favorites',JSON.stringify(favorites));localStorage.setItem('bbg_recent',JSON.stringify(recent))}catch(e){}}
function gameCard(g){
 var original=g.category==='original',favorite=favorites.indexOf(g.id)!==-1;
 return '<article class="card game-card '+(original?'':'pg-card')+'"><div class="game-art '+g.art+'"><span class="emoji">'+g.emoji+'</span><span class="art-label">'+g.label+'</span></div><div class="game-info"><div class="tag">'+(original?'BATEUBET ORIGINAL':'INTEGRAÇÃO PG SOFT')+'</div><h3>'+g.name+'</h3><p class="muted">'+g.description+'</p>'+(original?'<div class="game-actions"><button class="primary" data-play="'+g.id+'">JOGAR GRÁTIS</button><button class="favorite '+(favorite?'active':'')+'" data-favorite="'+g.id+'" aria-label="Favoritar">'+(favorite?'★':'☆')+'</button></div>':'<button class="secondary" disabled>INTEGRAÇÃO PENDENTE</button>')+'</div></article>';
}
function renderGames(){
 var search=document.getElementById('gameSearch').value.toLowerCase().trim();
 var filtered=games.filter(function(g){return(activeFilter==='all'||g.category===activeFilter)&&(g.name.toLowerCase().includes(search)||g.description.toLowerCase().includes(search))});
 document.getElementById('gamesList').innerHTML=filtered.length?filtered.map(gameCard).join(''):'<div class="empty-state">Nenhum jogo encontrado.</div>';
 var originals=games.filter(function(g){return g.category==='original'});
 document.getElementById('featuredGames').innerHTML=originals.slice(0,4).map(gameCard).join('');
 document.getElementById('homeFeatured').innerHTML=originals.slice(0,4).map(gameCard).join('');
 var fav=games.filter(function(g){return favorites.indexOf(g.id)!==-1});
 document.getElementById('favoriteGames').innerHTML=fav.length?fav.map(gameCard).join(''):'<div class="empty-state">Toque na estrela de um jogo para adicioná-lo aos favoritos.</div>';
 var rec=recent.map(function(id){return games.find(function(g){return g.id===id})}).filter(function(g){return g&&g.category==='original'});
 document.getElementById('recentGames').innerHTML=rec.length?rec.map(gameCard).join(''):'<div class="empty-state">Seus jogos recentes aparecerão aqui.</div>';
}
document.getElementById('gameSearch').addEventListener('input',renderGames);
function setFilter(filter){
 activeFilter=filter;document.querySelectorAll('[data-filter]').forEach(function(b){b.classList.toggle('active',b.getAttribute('data-filter')===filter)});
 renderGames();
}
document.querySelectorAll('[data-filter]').forEach(function(b){b.addEventListener('click',function(){setFilter(b.getAttribute('data-filter'))})});
document.addEventListener('click',function(e){
 var play=e.target.closest('[data-play]');if(play)openGame(play.getAttribute('data-play'));
 var favorite=e.target.closest('[data-favorite]');
 if(favorite){var id=favorite.getAttribute('data-favorite'),index=favorites.indexOf(id);if(index===-1)favorites.push(id);else favorites.splice(index,1);saveLists();renderGames()}
});

function openGame(id){
 var game=games.find(function(g){return g.id===id&&g.category==='original'});if(!game)return;
 currentGame=game;recent=[id].concat(recent.filter(function(x){return x!==id})).slice(0,5);saveLists();renderGames();
 var stage=document.getElementById('gameStage');stage.hidden=false;
 stage.innerHTML='<button class="secondary back-button" id="backToGames">← VOLTAR AO LOBBY</button><div class="machine"><div class="machine-title">BATEUBET GREEN</div><div class="machine-subtitle">ORIGINAL DEMO GAME</div><h2>'+game.name+'</h2><p class="muted">'+game.description+'</p><div class="reels"><div class="reel" id="reel0">'+game.emoji+'</div><div class="reel" id="reel1">🍀</div><div class="reel" id="reel2">💎</div></div><div class="game-message" id="gameMessage">Pronto para jogar? Cada giro é gratuito.</div><button class="primary spin-button" id="spinButton">GIRAR GRÁTIS</button><div class="score-row"><div class="score-box">PONTOS<strong id="scoreValue">'+demoScore+'</strong></div><div class="score-box">GIROS<strong id="spinValue">'+totalSpins+'</strong></div><div class="score-box">RECORDE<strong id="bestValue">'+bestScore+'</strong></div></div><p class="mobile-note">Pontuação fictícia, sem valor financeiro ou prêmio resgatável.</p></div>';
 document.getElementById('backToGames').addEventListener('click',function(){stage.hidden=true;stage.innerHTML='';stage.scrollIntoView({behavior:'smooth',block:'start'})});
 document.getElementById('spinButton').addEventListener('click',spin);stage.scrollIntoView({behavior:'smooth',block:'start'});
}
function spin(){
 if(!currentGame||spinning)return;spinning=true;
 var button=document.getElementById('spinButton'),message=document.getElementById('gameMessage'),symbols=currentGame.symbols;
 button.disabled=true;button.textContent='GIRANDO...';message.textContent='Os símbolos estão girando...';
 for(var n=0;n<3;n++)document.getElementById('reel'+n).classList.remove('win');
 var result=[];for(var i=0;i<3;i++)result.push(symbols[Math.floor(Math.random()*symbols.length)]);
 var count=0,timer=setInterval(function(){
  for(var j=0;j<3;j++)document.getElementById('reel'+j).textContent=symbols[Math.floor(Math.random()*symbols.length)];
  count++;if(count>=12){clearInterval(timer);for(var k=0;k<3;k++)document.getElementById('reel'+k).textContent=result[k];
   var points=0;if(result[0]===result[1]&&result[1]===result[2]){points=100;message.textContent='TRINCA! +100 pontos demonstrativos!'}else if(result[0]===result[1]||result[1]===result[2]||result[0]===result[2]){points=20;message.textContent='COMBINAÇÃO! +20 pontos demonstrativos.'}else{message.textContent='Este giro foi gratuito. Tente novamente!'}
   if(points>0)for(var x=0;x<3;x++)document.getElementById('reel'+x).classList.add('win');
   demoScore+=points;totalSpins++;if(demoScore>bestScore)bestScore=demoScore;
   try{localStorage.setItem('bbg_demo_score',String(demoScore));localStorage.setItem('bbg_demo_spins',String(totalSpins));localStorage.setItem('bbg_demo_best',String(bestScore))}catch(e){}
   document.getElementById('scoreValue').textContent=demoScore;document.getElementById('spinValue').textContent=totalSpins;document.getElementById('bestValue').textContent=bestScore;
   button.disabled=false;button.textContent='GIRAR GRÁTIS';spinning=false;
  }
 },100);
}

/* PERFIL LOCAL DE DEMONSTRAÇÃO: somente apelido fictício. */
function getDemoUser(){try{return JSON.parse(localStorage.getItem('bbg_demo_user')||'null')}catch(e){return null}}
function renderAccount(){
 var user=getDemoUser(),root=document.getElementById('accountContent');
 if(user){
  root.innerHTML='<div class="account-layout"><div class="card"><div class="profile-avatar">👤</div><span class="status-pill">PERFIL DEMONSTRATIVO</span><h2>Olá, '+escapeText(user.nickname)+'</h2><p class="muted">Sua área de demonstração está ativa neste navegador.</p><button class="secondary" id="demoLogout">SAIR DO PERFIL</button></div><div class="card"><div class="eyebrow">Resumo demonstrativo</div><h2>Seu espaço Green</h2><div class="score-row"><div class="score-box">PONTOS<strong>'+demoScore+'</strong></div><div class="score-box">GIROS<strong>'+totalSpins+'</strong></div><div class="score-box">FAVORITOS<strong>'+favorites.length+'</strong></div></div><p class="mobile-note">Esses dados são locais e fictícios. Não representam saldo ou conta real.</p></div></div>';
  document.getElementById('demoLogout').addEventListener('click',function(){localStorage.removeItem('bbg_demo_user');renderAccount()});
 }else{
  root.innerHTML='<div class="card account-box"><div class="profile-avatar">👤</div><h2>Criar perfil demonstrativo</h2><p class="muted">Escolha um apelido para personalizar sua experiência. Não use seu nome completo ou dados pessoais.</p><label for="demoNickname">Apelido fictício</label><input class="form-input" id="demoNickname" maxlength="18" placeholder="Ex.: GreenPlayer"><button class="primary" id="demoRegister">CRIAR PERFIL DEMO</button><p class="mobile-note" id="accountMessage">Não solicitamos e-mail, senha, CPF ou telefone. O perfil fica somente neste navegador.</p></div>';
  document.getElementById('demoRegister').addEventListener('click',function(){
   var nickname=document.getElementById('demoNickname').value.trim(),msg=document.getElementById('accountMessage');
   if(nickname.length<3){msg.textContent='Escolha um apelido com pelo menos 3 caracteres.';return}
   localStorage.setItem('bbg_demo_user',JSON.stringify({nickname:nickname}));renderAccount();
  });
 }
}
function escapeText(value){return String(value).replace(/[&<>"']/g,function(c){return {'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]})}
renderGames();renderAccount();
</script>
</body>
</html>`;

/* AUTENTICAÇÃO BATEUBET GREEN — CLOUDFLARE D1 */

function jsonResponse(data, status, extraHeaders) {
  return new Response(JSON.stringify(data), {
    status: status || 200,
    headers: Object.assign({
      "content-type": "application/json;charset=UTF-8",
      "cache-control": "no-store"
    }, extraHeaders || {})
  });
}

function randomToken(bytes) {
  var data = crypto.getRandomValues(new Uint8Array(bytes || 32));
  var binary = "";
  for (var i = 0; i < data.length; i++) {
    binary += String.fromCharCode(data[i]);
  }
  return btoa(binary).replace(/\+/g, "-").replace(/\//g, "_").replace(/=+$/g, "");
}

async function sha256(value) {
  var data = new TextEncoder().encode(value);
  var digest = await crypto.subtle.digest("SHA-256", data);
  return Array.from(new Uint8Array(digest))
    .map(function (b) { return b.toString(16).padStart(2, "0"); })
    .join("");
}

async function passwordHash(password, salt) {
  var encoder = new TextEncoder();
  var key = await crypto.subtle.importKey(
    "raw",
    encoder.encode(password),
    "PBKDF2",
    false,
    ["deriveBits"]
  );

  var bits = await crypto.subtle.deriveBits({
    name: "PBKDF2",
    salt: encoder.encode(salt),
    iterations: 210000,
    hash: "SHA-256"
  }, key, 256);

  return Array.from(new Uint8Array(bits))
    .map(function (b) { return b.toString(16).padStart(2, "0"); })
    .join("");
}

function getCookie(request, name) {
  var header = request.headers.get("Cookie") || "";
  var parts = header.split(";");
  for (var i = 0; i < parts.length; i++) {
    var pair = parts[i].trim().split("=");
    if (pair[0] === name) return pair.slice(1).join("=");
  }
  return "";
}

function sessionCookie(token, maxAge) {
  return "bbg_session=" + token +
    "; HttpOnly; Secure; SameSite=Strict; Path=/; Max-Age=" + maxAge;
}

function clearSessionCookie() {
  return "bbg_session=; HttpOnly; Secure; SameSite=Strict; Path=/; Max-Age=0";
}

async function readSession(request, db) {
  var token = getCookie(request, "bbg_session");
  if (!token) return null;

  var tokenHash = await sha256(token);
  var result = await db.prepare(
    "SELECT users.id, users.nickname, users.phone, sessions.expires_at " +
    "FROM sessions JOIN users ON users.id = sessions.user_id " +
    "WHERE sessions.id = ? AND sessions.expires_at > ?"
  ).bind(tokenHash, new Date().toISOString()).first();

  return result || null;
}

async function handleApi(request, env, url) {
  if (!env.DB) {
    return jsonResponse({ error: "Banco D1 não conectado ao Worker." }, 500);
  }

  if (request.method !== "POST" && url.pathname !== "/api/me") {
    return jsonResponse({ error: "Método não permitido." }, 405, {
      "allow": "GET, POST"
    });
  }

  var origin = request.headers.get("Origin");
  if (origin && origin !== url.origin) {
    return jsonResponse({ error: "Origem não autorizada." }, 403);
  }

  var db = env.DB;

  if (url.pathname === "/api/register") {
    if (request.method !== "POST") {
      return jsonResponse({ error: "Método não permitido." }, 405);
    }

    var body;
    try {
      body = await request.json();
    } catch (e) {
      return jsonResponse({ error: "Dados inválidos." }, 400);
    }

    var nickname = String(body.nickname || "").trim();
    var phone = String(body.phone || "").replace(/\D/g, "");
    var password = String(body.password || "");

    if (nickname.length < 3 || nickname.length > 18) {
      return jsonResponse({ error: "O apelido deve ter entre 3 e 18 caracteres." }, 400);
    }

    if (!/^[a-zA-Z0-9 _-]+$/.test(nickname)) {
      return jsonResponse({ error: "Use apenas letras, números, espaços, hífen ou underline no apelido." }, 400);
    }

    if (!/^(\d{10}|\d{11})$/.test(phone)) {
      return jsonResponse({ error: "Informe um telefone brasileiro com DDD." }, 400);
    }

    if (password.length < 10 || password.length > 128) {
      return jsonResponse({ error: "A senha deve ter entre 10 e 128 caracteres." }, 400);
    }

    var userId = randomToken(18);
    var salt = randomToken(16);
    var hash = await passwordHash(password, salt);

    try {
      await db.prepare(
        "INSERT INTO users (id, nickname, phone, password_hash, password_salt) VALUES (?, ?, ?, ?, ?)"
      ).bind(userId, nickname, phone, hash, salt).run();
    } catch (e) {
      return jsonResponse({ error: "Não foi possível criar a conta. Verifique se o telefone já está cadastrado." }, 409);
    }

    var sessionToken = randomToken(32);
    var sessionId = await sha256(sessionToken);
    var expires = new Date(Date.now() + 7 * 24 * 60 * 60 * 1000).toISOString();

    await db.prepare(
      "INSERT INTO sessions (id, user_id, expires_at) VALUES (?, ?, ?)"
    ).bind(sessionId, userId, expires).run();

    return jsonResponse({
      ok: true,
      user: { id: userId, nickname: nickname, phone: phone }
    }, 201, {
      "set-cookie": sessionCookie(sessionToken, 7 * 24 * 60 * 60)
    });
  }

  if (url.pathname === "/api/login") {
    if (request.method !== "POST") {
      return jsonResponse({ error: "Método não permitido." }, 405);
    }

    var loginBody;
    try {
      loginBody = await request.json();
    } catch (e) {
      return jsonResponse({ error: "Dados inválidos." }, 400);
    }

    var loginPhone = String(loginBody.phone || "").replace(/\D/g, "");
    var loginPassword = String(loginBody.password || "");

    var account = await db.prepare(
      "SELECT id, nickname, phone, password_hash, password_salt FROM users WHERE phone = ?"
    ).bind(loginPhone).first();

    if (!account || loginPassword.length > 128) {
      return jsonResponse({ error: "Telefone ou senha incorretos." }, 401);
    }

    var candidateHash = await passwordHash(loginPassword, account.password_salt);
    if (candidateHash !== account.password_hash) {
      return jsonResponse({ error: "Telefone ou senha incorretos." }, 401);
    }

    var loginToken = randomToken(32);
    var loginSessionId = await sha256(loginToken);
    var loginExpires = new Date(Date.now() + 7 * 24 * 60 * 60 * 1000).toISOString();

    await db.prepare(
      "INSERT INTO sessions (id, user_id, expires_at) VALUES (?, ?, ?)"
    ).bind(loginSessionId, account.id, loginExpires).run();

    return jsonResponse({
      ok: true,
      user: { id: account.id, nickname: account.nickname, phone: account.phone }
    }, 200, {
      "set-cookie": sessionCookie(loginToken, 7 * 24 * 60 * 60)
    });
  }

  if (url.pathname === "/api/me") {
    if (request.method !== "GET") {
      return jsonResponse({ error: "Método não permitido." }, 405);
    }

    var user = await readSession(request, db);
    if (!user) {
      return jsonResponse({ authenticated: false }, 200, {
        "set-cookie": clearSessionCookie()
      });
    }

    return jsonResponse({
      authenticated: true,
      user: {
        id: user.id,
        nickname: user.nickname,
        phone: user.phone
      }
    });
  }

  if (url.pathname === "/api/logout") {
    if (request.method !== "POST") {
      return jsonResponse({ error: "Método não permitido." }, 405);
    }

    var logoutToken = getCookie(request, "bbg_session");
    if (logoutToken) {
      await db.prepare("DELETE FROM sessions WHERE id = ?")
        .bind(await sha256(logoutToken)).run();
    }

    return jsonResponse({ ok: true }, 200, {
      "set-cookie": clearSessionCookie()
    });
  }

  return jsonResponse({ error: "Rota não encontrada." }, 404);
}

export default {
  async fetch(request, env) {
    var url = new URL(request.url);

    if (url.pathname === "/" || url.pathname === "/index.html") {
      return new Response(HTML, {
        headers: {
          "content-type": "text/html;charset=UTF-8",
          "cache-control": "no-store"
        }
      });
    }

    if (url.pathname === "/api/register" ||
        url.pathname === "/api/login" ||
        url.pathname === "/api/logout" ||
        url.pathname === "/api/me") {
      try {
        return await handleApi(request, env, url);
      } catch (error) {
        return jsonResponse({ error: "Erro interno. Tente novamente." }, 500);
      }
    }

    if (url.pathname === "/api/status") {
      return Response.json({
        status: "demo",
        platform: "BateuBet Green",
        edition: "premium-lobby-4",
        realMoney: false,
        originalGames: true,
        d1Connected: !!env.DB,
        authentication: "enabled",
        pgSoft: {
          integrationReady: "pending",
          connected: false,
          credentialsConfigured: false,
          authorized: false
        }
      });
    }

    if (url.pathname === "/api/integrations/pgsoft") {
      return Response.json({
        provider: "PG Soft",
        status: "pending",
        connected: false,
        message: "Aguardando contrato, autorização do fornecedor e credenciais oficiais."
      });
    }

    return new Response("BateuBet Green - Página não encontrada", {
      status: 404,
      headers: { "content-type": "text/plain;charset=UTF-8" }
    });
  }
};
