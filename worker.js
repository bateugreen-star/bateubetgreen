var __defProp = Object.defineProperty;
var __name = (target, value) => __defProp(target, "name", { value, configurable: true });

// worker.js
var HTML = `<!DOCTYPE html>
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
.hero:before{content:"\u{1F409}";position:absolute;right:8%;top:50%;transform:translateY(-50%) rotate(-8deg);font-size:clamp(130px,25vw,270px);filter:drop-shadow(0 15px 30px #0009);opacity:.9}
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

.wallet-hero{background:linear-gradient(125deg,#123b25,#0b1b11 65%,#302512);border:1px solid #547447;border-radius:18px;padding:24px;margin:18px 0}
.wallet-balance{font-size:clamp(30px,6vw,46px);font-weight:1000;color:var(--green);margin:8px 0}
.wallet-actions{display:flex;gap:10px;flex-wrap:wrap;margin-top:16px}
.wallet-row{display:flex;justify-content:space-between;gap:12px;align-items:center;padding:13px 0;border-bottom:1px solid var(--border)}
.wallet-row:last-child{border-bottom:0}
.wallet-status{font-size:11px;color:var(--gold);font-weight:900}
@media(max-width:850px){.topbar{position:relative}.account-layout{grid-template-columns:1fr}}
.mobile-nav{display:none}
@media(max-width:700px){
 body{padding-bottom:calc(76px + env(safe-area-inset-bottom))}
 .topbar{position:sticky;top:0;padding:10px 14px;min-height:62px;flex-wrap:nowrap;z-index:40}
 .logo{font-size:19px}.logo small{font-size:8px;letter-spacing:3px}
 .header-actions{width:auto;margin-left:auto}.header-actions .gold-button{padding:10px 12px;font-size:10px}
 header.topbar nav{display:none}
 .container{padding:15px 11px}
 .hero{padding:23px 17px;min-height:275px;border-radius:16px}.hero h1{font-size:34px;max-width:290px}.hero p{font-size:14px;max-width:300px}.hero:before{right:-12%;opacity:.35;font-size:150px}.hero:after{background:linear-gradient(90deg,#07140bf7,#07140bc9 68%,#07140b55)}
 .hero-actions{display:grid;grid-template-columns:1fr;gap:9px}.hero-actions button{width:100%;min-height:46px}
 .promo-strip{grid-template-columns:1fr;gap:10px}.promo{padding:17px;border-radius:13px}.promo strong{font-size:19px}.promo .promo-icon{font-size:42px}
 .section-head{margin:22px 0 12px;align-items:center}.section-head h2{font-size:19px}
 .grid{grid-template-columns:repeat(2,minmax(0,1fr));gap:9px}
 .card{padding:11px;border-radius:12px}.game-card{padding:7px}.game-art{height:clamp(105px,31vw,145px);border-radius:9px}.game-art .emoji{font-size:52px}.game-info{padding:9px 4px 4px}.game-info h3{font-size:14px}.game-info p{font-size:11px;min-height:30px}.game-actions{gap:5px}.game-actions button{font-size:10px;padding:9px 5px;min-height:40px}
 button,.primary,.secondary,.gold-button{min-height:44px;touch-action:manipulation}
 .category{flex-wrap:nowrap;overflow-x:auto;padding:2px 0 8px;scrollbar-width:none}.category::-webkit-scrollbar{display:none}.category button{white-space:nowrap;flex:0 0 auto;padding:10px 14px}
 .search{max-width:none;min-height:46px}
 .account-layout{grid-template-columns:1fr}.account-box{max-width:none;width:100%}
 .wallet-hero{padding:17px;border-radius:14px}.wallet-actions{display:grid;grid-template-columns:1fr}.wallet-actions button{width:100%}.wallet-row{align-items:flex-start;flex-direction:column;gap:5px}
 .odds{gap:5px}.odd{padding:10px 3px;font-size:12px}.match{padding:12px}.teams{font-size:14px}
 .game-stage{padding:12px;border-radius:14px}.machine{padding:12px}.reels{gap:5px;padding:6px}.reel{height:78px}
 .mobile-nav{display:grid;grid-template-columns:repeat(5,minmax(0,1fr));position:fixed;left:0;right:0;bottom:0;z-index:100;padding:7px 5px calc(7px + env(safe-area-inset-bottom));background:#07130df5;border-top:1px solid var(--border);backdrop-filter:blur(16px);box-shadow:0 -8px 24px #0006}
 .mobile-nav button{background:transparent;border:0;color:#a9c0b0;border-radius:9px;min-width:0;min-height:50px;padding:5px 2px;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:3px;font-size:10px;font-weight:800}
 .mobile-nav button span{font-size:18px;line-height:20px}.mobile-nav button.active{color:var(--green);background:#123522}
 footer{padding:20px 14px;margin-top:25px}
}
@media(max-width:360px){.grid{grid-template-columns:repeat(2,minmax(0,1fr));gap:7px}.game-art{height:100px}.game-info h3{font-size:12px}.game-info button{font-size:9px;padding:8px 3px}}
</style>
</head>
<body>
<header class="topbar">
 <div class="logo">BATEUBET <span>GREEN</span><small>PREMIUM EXPERIENCE</small></div>
 <nav>
  <button class="active" data-page="home">In\xEDcio</button>
  <button data-page="sports">Esportes</button>
  <button data-page="live">Ao vivo</button>
  <button data-page="casino">Cassino</button>
  <button data-page="account">Minha conta</button>
  <button data-page="wallet">Carteira</button>
 </nav>
 <div class="header-actions"><button class="gold-button" data-page="account">MINHA \xC1REA</button></div>
</header>

<nav class="mobile-nav" aria-label="Navegação principal para celular">
 <button class="active" data-page="home"><span>⌂</span>Início</button>
 <button data-page="casino"><span>🎮</span>Jogos</button>
 <button data-page="sports"><span>⚽</span>Esportes</button>
 <button data-page="wallet"><span>▣</span>Carteira</button>
 <button data-page="account"><span>♙</span>Perfil</button>
</nav>

<main class="container">
<section id="home" class="show">
 <div class="hero">
  <div class="hero-content">
   <div class="eyebrow">BateuBet Green \xB7 Experi\xEAncia Premium</div>
   <h1>O seu universo <span style="color:#00dc80">Green.</span></h1>
   <p>Entre em uma experi\xEAncia visual exclusiva, explore jogos originais gratuitos e descubra um lobby feito para impressionar.</p>
   <div class="hero-actions">
    <button class="primary" data-page="casino">EXPLORAR JOGOS</button>
    <button class="secondary" data-page="account">ACESSAR MINHA \xC1REA</button>
   </div>
  </div>
 </div>
 <div class="notice">DEMO GRATUITA \u2014 sem apostas, dep\xF3sitos, saques, pr\xEAmios ou movimenta\xE7\xE3o financeira.</div>

 <div class="section-head"><h2>Escolha sua experi\xEAncia</h2><span class="tag">BATEUBET GREEN</span></div>
 <div class="promo-strip">
  <div class="promo"><span class="promo-icon">\u{1F42F}</span><div class="eyebrow">Destaque da casa</div><strong>Green Tiger</strong><p class="muted">Uma aventura original da BateuBet Green.</p><button class="primary" data-open="tiger">JOGAR GR\xC1TIS</button></div>
  <div class="promo gold"><span class="promo-icon">\u{1F451}</span><div class="eyebrow">Cole\xE7\xE3o especial</div><strong>Fortuna Dourada</strong><p class="muted">Explore nossa cole\xE7\xE3o de jogos demonstrativos.</p><button class="gold-button" data-open="gold">EXPLORAR</button></div>
 </div>

 <div class="section-head"><h2>Jogos em destaque</h2><button class="secondary" data-page="casino">VER TODOS \u2192</button></div>
 <div class="grid" id="homeFeatured"></div>

 <div class="section-head"><h2>Explore por categoria</h2></div>
 <div class="grid">
  <div class="card"><div class="eyebrow">01 \xB7 Originals</div><h3>Jogos exclusivos</h3><p class="muted">Experi\xEAncias originais e gratuitas.</p><button class="secondary" data-category="original">EXPLORAR \u2192</button></div>
  <div class="card"><div class="eyebrow">02 \xB7 Provedores</div><h3>Universo PG Soft</h3><p class="muted">Cat\xE1logo ilustrativo aguardando integra\xE7\xE3o autorizada.</p><button class="secondary" data-category="pg">CONHECER \u2192</button></div>
  <div class="card"><div class="eyebrow">03 \xB7 Esportes</div><h3>Central esportiva</h3><p class="muted">Partidas e cota\xE7\xF5es fict\xEDcias.</p><button class="secondary" data-page="sports">ACESSAR \u2192</button></div>
 </div>
</section>

<section id="casino">
 <div class="eyebrow">BateuBet Green Casino</div><h1>Lobby <span style="color:#00dc80">Premium</span></h1>
 <p class="muted">Uma cole\xE7\xE3o de jogos originais demonstrativos.</p>
 <div class="notice">Todos os jogos s\xE3o gratuitos. Os pontos s\xE3o fict\xEDcios e n\xE3o possuem valor financeiro.</div>
 <div class="section-head"><h2>Em destaque</h2><span class="tag">SELE\xC7\xC3O GREEN</span></div>
 <div class="grid" id="featuredGames"></div>
 <div class="section-head"><h2>Continue explorando</h2><span class="tag">RECENTES</span></div>
 <div class="grid" id="recentGames"></div>
 <div class="section-head"><h2>Seus favoritos</h2><span class="tag">MINHA LISTA</span></div>
 <div class="grid" id="favoriteGames"></div>
 <div class="section-head"><div><h2>Todos os jogos</h2><p class="muted">Encontre sua pr\xF3xima experi\xEAncia.</p></div></div>
 <div class="search-row"><input class="search" id="gameSearch" placeholder="Pesquisar jogos por nome..."></div>
 <div class="category">
  <button class="active" data-filter="all">Todos</button><button data-filter="original">Originais</button><button data-filter="pg">PG Soft</button>
 </div>
 <div id="gamesList" class="grid"></div>
 <div id="gameStage" class="game-stage" hidden></div>
 <div class="section-head"><h2>Integra\xE7\xE3o PG Soft</h2></div>
 <div class="card pg-card"><div class="tag">\xC1REA DE FORNECEDOR</div><h3>Cat\xE1logo PG Soft</h3><p class="muted">Espa\xE7o reservado para integra\xE7\xE3o de fornecedor ou agregador autorizado, mediante contrato, credenciais e aprova\xE7\xF5es aplic\xE1veis.</p><span class="status-pill">INTEGRA\xC7\xC3O PENDENTE</span><p class="mobile-note">Nenhum jogo oficial est\xE1 conectado nesta demonstra\xE7\xE3o.</p></div>
</section>

<section id="sports">
 <div class="eyebrow">BateuBet Green Sports</div><h1>Central de esportes</h1>
 <p class="muted">Partidas e cota\xE7\xF5es fict\xEDcias para demonstra\xE7\xE3o visual.</p>
 <div class="notice">As cota\xE7\xF5es abaixo n\xE3o s\xE3o reais e n\xE3o permitem realizar apostas.</div>
 <div id="sportsList" class="grid"></div>
</section>

<section id="live">
 <div class="eyebrow">Acompanhamento</div><h1>Central ao vivo</h1>
 <div class="card"><span class="status-pill">MODO DEMONSTRATIVO</span><h2>Experi\xEAncia ao vivo</h2><p class="muted">A conex\xE3o com fornecedores de dados esportivos ainda n\xE3o foi contratada ou configurada.</p></div>
</section>


<section id="wallet">
 <div class="eyebrow">Área financeira</div><h1>Carteira <span style="color:#00dc80">Green</span></h1>
 <p class="muted">Central de solicitações financeiras em reais (BRL).</p>
 <div class="notice">País: Brasil · Moeda: BRL (R$). Esta etapa apenas registra solicitações pendentes. Nenhum pagamento, depósito, saque ou crédito é processado automaticamente. O saldo real permanece indisponível até a integração e validação da intermediadora.</div>
 <div class="wallet-hero">
  <div class="tag">CARTEIRA REAL</div>
  <div class="wallet-balance">R$ —</div>
  <div class="mobile-note">Saldo real indisponível nesta etapa. Créditos demonstrativos antigos não são convertidos em reais.</div>
  <p class="mobile-note" id="walletMessage">Entre na sua conta para solicitar uma operação.</p>
 </div>
 <div class="grid">
  <div class="card"><div class="tag">DEPÓSITO · BRL</div><h3>Solicitar depósito</h3><label for="depositAmount">Valor em reais (R$)</label><input class="form-input" id="depositAmount" type="number" min="1" max="5000" step="0.01" placeholder="Ex.: 50,00"><label for="depositMethod">Método pretendido</label><select class="form-input" id="depositMethod"><option value="pix">PIX</option></select><button class="primary" id="requestDeposit">REGISTRAR SOLICITAÇÃO</button></div>
  <div class="card"><div class="tag">SAQUE · BRL</div><h3>Solicitar saque</h3><label for="withdrawAmount">Valor em reais (R$)</label><input class="form-input" id="withdrawAmount" type="number" min="1" max="5000" step="0.01" placeholder="Ex.: 50,00"><label for="withdrawMethod">Método pretendido</label><select class="form-input" id="withdrawMethod"><option value="pix">PIX</option></select><button class="secondary" id="requestWithdrawal">REGISTRAR SOLICITAÇÃO</button></div>
 </div>
 <p class="mobile-note">O registro não confirma pagamento, não gera QR Code PIX e não inicia transferência. Não informe chave PIX ou dados bancários nesta versão.</p>
 <div class="section-head"><h2>Solicitações recentes</h2><span class="tag">HISTÓRICO BRL</span></div>
 <div class="card" id="walletHistory"><p class="muted">Entre na conta para consultar o histórico.</p></div>
</section>

<section id="account">
 <div class="eyebrow">\xC1rea do usu\xE1rio</div><h1>Minha <span style="color:#00dc80">conta</span></h1>
 <div class="notice">Perfil demonstrativo salvo somente neste navegador. N\xE3o informe dados pessoais, senhas ou documentos reais.</div>
 <div id="accountContent"></div>
</section>
</main>
<footer><div class="logo">BATEUBET <span>GREEN</span></div><p>Premium Experience \xB7 2026</p><p class="mobile-note">Ambiente demonstrativo sem apostas ou movimenta\xE7\xE3o financeira.</p></footer>

<script>
function showPage(id){
 document.querySelectorAll('main section').forEach(function(s){s.classList.remove('show')});
 var page=document.getElementById(id);if(page)page.classList.add('show');
 document.querySelectorAll('nav button, .mobile-nav button').forEach(function(b){b.classList.toggle('active',b.getAttribute('data-page')===id)});
 if(id==='account')renderAccount();
 if(id==='wallet')renderWallet();
 window.scrollTo(0,0);
}
document.addEventListener('click',function(e){
 var p=e.target.closest('[data-page]');if(p)showPage(p.getAttribute('data-page'));
 var o=e.target.closest('[data-open]');if(o){showPage('casino');openGame(o.getAttribute('data-open'))}
 var c=e.target.closest('[data-category]');if(c){showPage('casino');setFilter(c.getAttribute('data-category'))}
});

var matches=[
 {league:'Brasileir\xE3o \xB7 Exemplo',home:'Santos',away:'Palmeiras',odds:['2.40','3.20','2.70']},
 {league:'Premier League \xB7 Exemplo',home:'Arsenal',away:'Liverpool',odds:['2.10','3.40','3.00']},
 {league:'La Liga \xB7 Exemplo',home:'Real Madrid',away:'Barcelona',odds:['2.20','3.50','2.80']},
 {league:'Champions \xB7 Exemplo',home:'Bayern',away:'PSG',odds:['2.00','3.60','3.10']}
];
document.getElementById('sportsList').innerHTML=matches.map(function(m){
 return '<article class="match"><div class="tag">'+m.league+'</div><div class="teams">'+m.home+' \xD7 '+m.away+'</div><p class="muted">Cota\xE7\xE3o ilustrativa</p><div class="odds"><div class="odd">1<b>'+m.odds[0]+'</b></div><div class="odd">X<b>'+m.odds[1]+'</b></div><div class="odd">2<b>'+m.odds[2]+'</b></div></div></article>';
}).join('');

var games=[
 {id:'tiger',name:'Green Tiger',category:'original',emoji:'\u{1F42F}',label:'GREEN TIGER',art:'',description:'Aventura original com s\xEDmbolos da floresta.',symbols:['\u{1F42F}','\u{1F340}','\u{1F48E}','\u{1F33F}','\u{1F451}','\u2B50']},
 {id:'egypt',name:'Tesouros do Egito',category:'original',emoji:'\u{13080}',label:'EGYPT TREASURE',art:'art-egypt',description:'Uma jornada por s\xEDmbolos e tesouros antigos.',symbols:['\u{1F3FA}','\u{13080}','\u{1F48E}','\u{1F408}','\u2600\uFE0F','\u{1F451}']},
 {id:'oriental',name:'Fortuna Oriental',category:'original',emoji:'\u{1F409}',label:'ORIENTAL FORTUNE',art:'art-fire',description:'Drag\xF5es, lanternas e s\xEDmbolos especiais.',symbols:['\u{1F409}','\u{1F3EE}','\u{1F9E7}','\u{1F48E}','\u{1F338}','\u{1F451}']},
 {id:'gold',name:'Fortuna Dourada',category:'original',emoji:'\u{1F451}',label:'GOLDEN FORTUNE',art:'art-gold',description:'Uma cole\xE7\xE3o de s\xEDmbolos dourados.',symbols:['\u{1F451}','\u{1F4B0}','\u{1F48E}','\u{1F514}','\u2B50','\u{1F340}']},
 {id:'ocean',name:'Mist\xE9rio do Oceano',category:'original',emoji:'\u{1F42C}',label:'OCEAN MYSTERY',art:'art-ocean',description:'Descubra os s\xEDmbolos das profundezas.',symbols:['\u{1F42C}','\u{1F41A}','\u{1F9DC}','\u{1F48E}','\u{1F420}','\u2B50']},
 {id:'phoenix',name:'F\xEAnix de Fogo',category:'original',emoji:'\u{1F525}',label:'FIRE PHOENIX',art:'art-fire',description:'Uma aventura de fogo e renascimento.',symbols:['\u{1F525}','\u{1F985}','\u2600\uFE0F','\u{1F48E}','\u{1F451}','\u2B50']},
 {id:'crystal',name:'Cristais M\xE1gicos',category:'original',emoji:'\u{1F52E}',label:'MAGIC CRYSTALS',art:'art-purple',description:'Um universo de cristais e magia.',symbols:['\u{1F52E}','\u{1F48E}','\u{1F319}','\u2728','\u{1F984}','\u2B50']},
 {id:'ice',name:'Reino de Gelo',category:'original',emoji:'\u2744\uFE0F',label:'ICE KINGDOM',art:'art-ice',description:'Uma jornada pelo reino congelado.',symbols:['\u2744\uFE0F','\u26C4','\u{1F48E}','\u{1F43A}','\u{1F451}','\u2B50']},
 {id:'lucky',name:'Lucky Clover',category:'original',emoji:'\u{1F340}',label:'LUCKY CLOVER',art:'',description:'Uma experi\xEAncia de sorte e s\xEDmbolos.',symbols:['\u{1F340}','\u{1F308}','\u{1F4B0}','\u{1F48E}','\u2B50','\u{1F451}']},
 {id:'pg1',name:'Cat\xE1logo PG Soft',category:'pg',emoji:'\u{1F3AE}',label:'PG SOFT',art:'',description:'Espa\xE7o reservado para cat\xE1logo autorizado.'},
 {id:'pg2',name:'Integra\xE7\xE3o de provedor',category:'pg',emoji:'\u{1F50C}',label:'PROVIDER API',art:'',description:'Aguardando contrato e credenciais oficiais.'},
 {id:'pg3',name:'Jogos do fornecedor',category:'pg',emoji:'\u{1F3B0}',label:'GAME CATALOG',art:'',description:'Cat\xE1logo ilustrativo sem jogos conectados.'}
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
 return '<article class="card game-card '+(original?'':'pg-card')+'"><div class="game-art '+g.art+'"><span class="emoji">'+g.emoji+'</span><span class="art-label">'+g.label+'</span></div><div class="game-info"><div class="tag">'+(original?'BATEUBET ORIGINAL':'INTEGRA\xC7\xC3O PG SOFT')+'</div><h3>'+g.name+'</h3><p class="muted">'+g.description+'</p>'+(original?'<div class="game-actions"><button class="primary" data-play="'+g.id+'">JOGAR GR\xC1TIS</button><button class="favorite '+(favorite?'active':'')+'" data-favorite="'+g.id+'" aria-label="Favoritar">'+(favorite?'\u2605':'\u2606')+'</button></div>':'<button class="secondary" disabled>INTEGRA\xC7\xC3O PENDENTE</button>')+'</div></article>';
}
function renderGames(){
 var search=document.getElementById('gameSearch').value.toLowerCase().trim();
 var filtered=games.filter(function(g){return(activeFilter==='all'||g.category===activeFilter)&&(g.name.toLowerCase().includes(search)||g.description.toLowerCase().includes(search))});
 document.getElementById('gamesList').innerHTML=filtered.length?filtered.map(gameCard).join(''):'<div class="empty-state">Nenhum jogo encontrado.</div>';
 var originals=games.filter(function(g){return g.category==='original'});
 document.getElementById('featuredGames').innerHTML=originals.slice(0,4).map(gameCard).join('');
 document.getElementById('homeFeatured').innerHTML=originals.slice(0,4).map(gameCard).join('');
 var fav=games.filter(function(g){return favorites.indexOf(g.id)!==-1});
 document.getElementById('favoriteGames').innerHTML=fav.length?fav.map(gameCard).join(''):'<div class="empty-state">Toque na estrela de um jogo para adicion\xE1-lo aos favoritos.</div>';
 var rec=recent.map(function(id){return games.find(function(g){return g.id===id})}).filter(function(g){return g&&g.category==='original'});
 document.getElementById('recentGames').innerHTML=rec.length?rec.map(gameCard).join(''):'<div class="empty-state">Seus jogos recentes aparecer\xE3o aqui.</div>';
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
 stage.innerHTML='<button class="secondary back-button" id="backToGames">\u2190 VOLTAR AO LOBBY</button><div class="machine"><div class="machine-title">BATEUBET GREEN</div><div class="machine-subtitle">ORIGINAL DEMO GAME</div><h2>'+game.name+'</h2><p class="muted">'+game.description+'</p><div class="reels"><div class="reel" id="reel0">'+game.emoji+'</div><div class="reel" id="reel1">\u{1F340}</div><div class="reel" id="reel2">\u{1F48E}</div></div><div class="game-message" id="gameMessage">Pronto para jogar? Cada giro \xE9 gratuito.</div><button class="primary spin-button" id="spinButton">GIRAR GR\xC1TIS</button><div class="score-row"><div class="score-box">PONTOS<strong id="scoreValue">'+demoScore+'</strong></div><div class="score-box">GIROS<strong id="spinValue">'+totalSpins+'</strong></div><div class="score-box">RECORDE<strong id="bestValue">'+bestScore+'</strong></div></div><p class="mobile-note">Pontua\xE7\xE3o fict\xEDcia, sem valor financeiro ou pr\xEAmio resgat\xE1vel.</p></div>';
 document.getElementById('backToGames').addEventListener('click',function(){stage.hidden=true;stage.innerHTML='';stage.scrollIntoView({behavior:'smooth',block:'start'})});
 document.getElementById('spinButton').addEventListener('click',spin);stage.scrollIntoView({behavior:'smooth',block:'start'});
}
function spin(){
 if(!currentGame||spinning)return;spinning=true;
 var button=document.getElementById('spinButton'),message=document.getElementById('gameMessage'),symbols=currentGame.symbols;
 button.disabled=true;button.textContent='GIRANDO...';message.textContent='Os s\xEDmbolos est\xE3o girando...';
 for(var n=0;n<3;n++)document.getElementById('reel'+n).classList.remove('win');
 var result=[];for(var i=0;i<3;i++)result.push(symbols[Math.floor(Math.random()*symbols.length)]);
 var count=0,timer=setInterval(function(){
  for(var j=0;j<3;j++)document.getElementById('reel'+j).textContent=symbols[Math.floor(Math.random()*symbols.length)];
  count++;if(count>=12){clearInterval(timer);for(var k=0;k<3;k++)document.getElementById('reel'+k).textContent=result[k];
   var points=0;if(result[0]===result[1]&&result[1]===result[2]){points=100;message.textContent='TRINCA! +100 pontos demonstrativos!'}else if(result[0]===result[1]||result[1]===result[2]||result[0]===result[2]){points=20;message.textContent='COMBINA\xC7\xC3O! +20 pontos demonstrativos.'}else{message.textContent='Este giro foi gratuito. Tente novamente!'}
   if(points>0)for(var x=0;x<3;x++)document.getElementById('reel'+x).classList.add('win');
   demoScore+=points;totalSpins++;if(demoScore>bestScore)bestScore=demoScore;
   try{localStorage.setItem('bbg_demo_score',String(demoScore));localStorage.setItem('bbg_demo_spins',String(totalSpins));localStorage.setItem('bbg_demo_best',String(bestScore))}catch(e){}
   document.getElementById('scoreValue').textContent=demoScore;document.getElementById('spinValue').textContent=totalSpins;document.getElementById('bestValue').textContent=bestScore;
   button.disabled=false;button.textContent='GIRAR GR\xC1TIS';spinning=false;
  }
 },100);
}


/* CARTEIRA BRL: apenas registro de solicitações pendentes; sem movimentação financeira. */
async function renderWallet() {
 var history = document.getElementById('walletHistory');
 var message = document.getElementById('walletMessage');
 if (!history) return;
 history.innerHTML = '<p class="muted">Carregando solicitações...</p>';
 try {
  var response = await fetch('/api/payments/requests', {method:'GET', credentials:'same-origin'});
  var data = await response.json();
  if (response.status === 401 || !data.authenticated) {
   history.innerHTML = '<p class="muted">Faça login para consultar suas solicitações.</p>';
   if (message) message.textContent = 'Entre na sua conta para continuar.';
   return;
  }
  if (!response.ok) throw new Error(data.error || 'Falha ao consultar histórico.');
  var items = Array.isArray(data.requests) ? data.requests : [];
  history.innerHTML = items.length ? items.map(function(item) {
   var amount = (Number(item.amount_minor || 0) / 100).toLocaleString('pt-BR',{style:'currency',currency:'BRL'});
   var label = item.type === 'deposit' ? 'Depósito solicitado' : 'Saque solicitado';
   return '<div class="wallet-row"><div><strong>' + label + '</strong><div class="mobile-note">' + escapeText(item.created_at || '') + ' · ' + escapeText(item.payment_method || 'Não informado') + '</div></div><div class="wallet-status">' + amount + '<br><span class="mobile-note">' + escapeText(item.status || 'pending') + '</span></div></div>';
  }).join('') : '<p class="muted">Nenhuma solicitação registrada.</p>';
  if (message) message.textContent = 'Solicitações em BRL. Todas permanecem pendentes até a integração com a intermediadora.';
 } catch(error) {
  history.innerHTML = '<p class="muted">Não foi possível carregar o histórico. Atualize a página e tente novamente.</p>';
  if (message) message.textContent = 'Falha ao consultar o banco de dados.';
 }
}
async function submitPaymentRequest(type) {
 var field = document.getElementById(type === 'deposit' ? 'depositAmount' : 'withdrawAmount');
 var method = document.getElementById(type === 'deposit' ? 'depositMethod' : 'withdrawMethod');
 var message = document.getElementById('walletMessage');
 var button = document.getElementById(type === 'deposit' ? 'requestDeposit' : 'requestWithdrawal');
 var amount = Number(field && field.value);
 if (!Number.isFinite(amount) || amount < 1 || amount > 5000) {
  if (message) message.textContent = 'Informe um valor entre R$ 1,00 e R$ 5.000,00.';
  return;
 }
 button.disabled = true;
 if (message) message.textContent = 'Registrando solicitação...';
 try {
  var response = await fetch('/api/payments/' + type, {method:'POST',credentials:'same-origin',headers:{'Content-Type':'application/json'},body:JSON.stringify({amount_minor:Math.round(amount * 100),payment_method:method.value})});
  var data = await response.json();
  if (!response.ok) throw new Error(data.error || 'Não foi possível registrar.');
  field.value = '';
  if (message) message.textContent = 'Solicitação registrada como pendente. Nenhum dinheiro foi movimentado ou confirmado.';
  await renderWallet();
 } catch(error) {
  if (message) message.textContent = error.message || 'Entre na sua conta para continuar.';
 } finally { button.disabled = false; }
}
document.addEventListener('click', function(e) {
 if (e.target && e.target.closest && e.target.closest('#requestDeposit')) submitPaymentRequest('deposit');
 if (e.target && e.target.closest && e.target.closest('#requestWithdrawal')) submitPaymentRequest('withdrawal');
});

/* PERFIL LOCAL DE DEMONSTRA\xC7\xC3O: somente apelido fict\xEDcio. */
async function renderAccount(mode) {
 var root = document.getElementById('accountContent');
 if (!root) return;

 root.innerHTML = '<div class="card account-box"><p>Carregando sua área...</p></div>';

 try {
  var response = await fetch('/api/me', {
   method: 'GET',
   credentials: 'same-origin'
  });
  var data = await response.json();

  if (data.authenticated && data.user) {
   var user = data.user;

   root.innerHTML =
    '<div class="account-layout">' +
     '<div class="card">' +
      '<div class="profile-avatar">\u{1F464}</div>' +
      '<span class="status-pill">PERFIL DEMONSTRATIVO</span>' +
      '<h2>Olá, ' + escapeText(user.nickname) + '</h2>' +
      '<p class="muted">Sua conta demonstrativa está ativa.</p>' +
      '<button class="secondary" id="demoLogout">SAIR DA CONTA</button>' +
     '</div>' +
     '<div class="card">' +
      '<div class="eyebrow">Resumo demonstrativo</div>' +
      '<h2>Seu espaço Green</h2>' +
      '<div class="score-row">' +
       '<div class="score-box">PONTOS<strong>' + demoScore + '</strong></div>' +
       '<div class="score-box">GIROS<strong>' + totalSpins + '</strong></div>' +
       '<div class="score-box">FAVORITOS<strong>' + favorites.length + '</strong></div>' +
      '</div>' +
      '<p class="mobile-note">Pontos fictícios, sem valor financeiro ou possibilidade de saque.</p>' +
     '</div>' +
    '</div>';

   document.getElementById('demoLogout').addEventListener('click', async function () {
    try {
     await fetch('/api/logout', {
      method: 'POST',
      credentials: 'same-origin'
     });
     renderAccount('login');
    } catch (e) {
     alert('Não foi possível sair. Tente novamente.');
    }
   });

   return;
  }
 } catch (e) {
  root.innerHTML = '<div class="card account-box"><p>Não foi possível conectar ao servidor. Atualize a página e tente novamente.</p></div>';
  return;
 }

 var loginMode = mode === 'login';

 root.innerHTML =
  '<div class="card account-box">' +
   '<div class="profile-avatar">\u{1F464}</div>' +
   '<h2>' + (loginMode ? 'Entrar na sua conta' : 'Criar conta demonstrativa') + '</h2>' +
   '<p class="muted">Acesse sua experiência BateuBet Green Demo.</p>' +
   (loginMode ? '' :
    '<label for="demoNickname">Apelido fictício</label>' +
    '<input class="form-input" id="demoNickname" maxlength="18" placeholder="Ex.: GreenPlayer">') +
   '<label for="demoPhone">Telefone de teste com DDD</label>' +
   '<input class="form-input" id="demoPhone" type="tel" maxlength="15" placeholder="Ex.: 35999990000">' +
   '<label for="demoPassword">Senha de teste</label>' +
   '<input class="form-input" id="demoPassword" type="password" maxlength="128" placeholder="Mínimo de 10 caracteres">' +
   '<button class="primary" id="demoSubmit">' +
    (loginMode ? 'ENTRAR' : 'CRIAR CONTA DEMO') +
   '</button>' +
   '<button class="secondary" id="demoSwitch">' +
    (loginMode ? 'AINDA NÃO TENHO CONTA' : 'JÁ TENHO CONTA') +
   '</button>' +
   '<p class="mobile-note" id="accountMessage">Use somente dados fictícios. Esta plataforma é uma demonstração, sem dinheiro real, depósitos ou saques.</p>' +
  '</div>';

 document.getElementById('demoSwitch').addEventListener('click', function () {
  renderAccount(loginMode ? 'register' : 'login');
 });

 document.getElementById('demoSubmit').addEventListener('click', async function () {
  var msg = document.getElementById('accountMessage');
  var button = document.getElementById('demoSubmit');
  var phone = document.getElementById('demoPhone').value.replace(/\D/g, '');
  var password = document.getElementById('demoPassword').value;

  var body = {
   phone: phone,
   password: password
  };

  if (!loginMode) {
   body.nickname = document.getElementById('demoNickname').value.trim();

   if (body.nickname.length < 3 || body.nickname.length > 18) {
    msg.textContent = 'O apelido deve ter entre 3 e 18 caracteres.';
    return;
   }
  }

  if (!/^(\d{10}|\d{11})$/.test(phone)) {
   msg.textContent = 'Informe um telefone fictício de teste com DDD e 10 ou 11 números.';
   return;
  }

  if (password.length < 10) {
   msg.textContent = 'A senha de teste precisa ter pelo menos 10 caracteres.';
   return;
  }

  button.disabled = true;
  button.textContent = 'AGUARDE...';
  msg.textContent = 'Conectando ao servidor...';

  try {
   var result = await fetch(loginMode ? '/api/login' : '/api/register', {
    method: 'POST',
    credentials: 'same-origin',
    headers: {
     'Content-Type': 'application/json'
    },
    body: JSON.stringify(body)
   });

   var responseData = await result.json();

   if (!result.ok) {
    msg.textContent = responseData.error || 'Não foi possível concluir. Tente novamente.';
    button.disabled = false;
    button.textContent = loginMode ? 'ENTRAR' : 'CRIAR CONTA DEMO';
    return;
   }

   renderAccount();
  } catch (e) {
   msg.textContent = 'Falha de conexão. Verifique sua internet e tente novamente.';
   button.disabled = false;
   button.textContent = loginMode ? 'ENTRAR' : 'CRIAR CONTA DEMO';
  }
 });
}

function escapeText(value) {
 return String(value).replace(/[&<>"']/g, function (c) {
  return {
   '&': '&amp;',
   '<': '&lt;',
   '>': '&gt;',
   '"': '&quot;',
   "'": '&#39;'
  }[c];
 });
}

renderGames();
renderAccount();
<\/script>
</body>
</html>`;
function jsonResponse(data, status, extraHeaders) {
  return new Response(JSON.stringify(data), {
    status: status || 200,
    headers: Object.assign({
      "content-type": "application/json;charset=UTF-8",
      "cache-control": "no-store"
    }, extraHeaders || {})
  });
}
__name(jsonResponse, "jsonResponse");
function randomToken(bytes) {
  var data = crypto.getRandomValues(new Uint8Array(bytes || 32));
  var binary = "";
  for (var i = 0; i < data.length; i++) {
    binary += String.fromCharCode(data[i]);
  }
  return btoa(binary).replace(/\+/g, "-").replace(/\//g, "_").replace(/=+$/g, "");
}
__name(randomToken, "randomToken");
async function sha256(value) {
  var data = new TextEncoder().encode(value);
  var digest = await crypto.subtle.digest("SHA-256", data);
  return Array.from(new Uint8Array(digest)).map(function(b) {
    return b.toString(16).padStart(2, "0");
  }).join("");
}
__name(sha256, "sha256");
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
    iterations: 21e4,
    hash: "SHA-256"
  }, key, 256);
  return Array.from(new Uint8Array(bits)).map(function(b) {
    return b.toString(16).padStart(2, "0");
  }).join("");
}
__name(passwordHash, "passwordHash");
function getCookie(request, name) {
  var header = request.headers.get("Cookie") || "";
  var parts = header.split(";");
  for (var i = 0; i < parts.length; i++) {
    var pair = parts[i].trim().split("=");
    if (pair[0] === name) return pair.slice(1).join("=");
  }
  return "";
}
__name(getCookie, "getCookie");
function sessionCookie(token, maxAge) {
  return "bbg_session=" + token + "; HttpOnly; Secure; SameSite=Strict; Path=/; Max-Age=" + maxAge;
}
__name(sessionCookie, "sessionCookie");
function clearSessionCookie() {
  return "bbg_session=; HttpOnly; Secure; SameSite=Strict; Path=/; Max-Age=0";
}
__name(clearSessionCookie, "clearSessionCookie");
async function readSession(request, db) {
  var token = getCookie(request, "bbg_session");
  if (!token) return null;
  var tokenHash = await sha256(token);
  var result = await db.prepare(
    "SELECT users.id, users.nickname, users.phone, sessions.expires_at FROM sessions JOIN users ON users.id = sessions.user_id WHERE sessions.id = ? AND sessions.expires_at > ?"
  ).bind(tokenHash, (/* @__PURE__ */ new Date()).toISOString()).first();
  return result || null;
}
__name(readSession, "readSession");
async function handleApi(request, env, url) {
  if (!env.DB) {
    return jsonResponse({ error: "Banco D1 n\xE3o conectado ao Worker." }, 500);
  }
  if (request.method !== "POST" && url.pathname !== "/api/me" && url.pathname !== "/api/wallet" && url.pathname !== "/api/payments/requests") {
    return jsonResponse({ error: "M\xE9todo n\xE3o permitido." }, 405, {
      "allow": "GET, POST"
    });
  }
  var origin = request.headers.get("Origin");
  if (origin && origin !== url.origin) {
    return jsonResponse({ error: "Origem n\xE3o autorizada." }, 403);
  }
  var db = env.DB;
  if (url.pathname === "/api/register") {
    if (request.method !== "POST") {
      return jsonResponse({ error: "M\xE9todo n\xE3o permitido." }, 405);
    }
    var body;
    try {
      body = await request.json();
    } catch (e) {
      return jsonResponse({ error: "Dados inv\xE1lidos." }, 400);
    }
    var nickname = String(body.nickname || "").trim();
    var phone = String(body.phone || "").replace(/\D/g, "");
    var password = String(body.password || "");
    if (nickname.length < 3 || nickname.length > 18) {
      return jsonResponse({ error: "O apelido deve ter entre 3 e 18 caracteres." }, 400);
    }
    if (!/^[a-zA-Z0-9 _-]+$/.test(nickname)) {
      return jsonResponse({ error: "Use apenas letras, n\xFAmeros, espa\xE7os, h\xEDfen ou underline no apelido." }, 400);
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
      return jsonResponse({ error: "N\xE3o foi poss\xEDvel criar a conta. Verifique se o telefone j\xE1 est\xE1 cadastrado." }, 409);
    }
    var sessionToken = randomToken(32);
    var sessionId = await sha256(sessionToken);
    var expires = new Date(Date.now() + 7 * 24 * 60 * 60 * 1e3).toISOString();
    await db.prepare(
      "INSERT INTO sessions (id, user_id, expires_at) VALUES (?, ?, ?)"
    ).bind(sessionId, userId, expires).run();
    return jsonResponse({
      ok: true,
      user: { id: userId, nickname, phone }
    }, 201, {
      "set-cookie": sessionCookie(sessionToken, 7 * 24 * 60 * 60)
    });
  }
  if (url.pathname === "/api/login") {
    if (request.method !== "POST") {
      return jsonResponse({ error: "M\xE9todo n\xE3o permitido." }, 405);
    }
    var loginBody;
    try {
      loginBody = await request.json();
    } catch (e) {
      return jsonResponse({ error: "Dados inv\xE1lidos." }, 400);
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
    var loginExpires = new Date(Date.now() + 7 * 24 * 60 * 60 * 1e3).toISOString();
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
      return jsonResponse({ error: "M\xE9todo n\xE3o permitido." }, 405);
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
  if (url.pathname === "/api/wallet") {
    if (request.method !== "GET") return jsonResponse({ error: "Método não permitido." }, 405, { "allow": "GET" });
    var walletUser = await readSession(request, db);
    if (!walletUser) return jsonResponse({ authenticated: false, error: "Entre na sua conta." }, 401, { "set-cookie": clearSessionCookie() });
    return jsonResponse({ authenticated: true, currency: "BRL", balanceAvailable: false, realMoney: false, message: "Saldo real indisponível até a integração com a intermediadora." });
  }
  if (url.pathname === "/api/payments/requests" || url.pathname === "/api/payments/deposit" || url.pathname === "/api/payments/withdrawal") {
    var paymentUser = await readSession(request, db);
    if (!paymentUser) return jsonResponse({ authenticated: false, error: "Entre na sua conta para acessar as solicitações." }, 401, { "set-cookie": clearSessionCookie() });
    if (url.pathname === "/api/payments/requests") {
      if (request.method !== "GET") return jsonResponse({ error: "Método não permitido." }, 405, { "allow": "GET" });
      var requestRows = await db.prepare("SELECT id, type, amount_minor, currency, status, payment_method, created_at FROM payment_requests WHERE user_id = ? ORDER BY created_at DESC LIMIT 50").bind(paymentUser.id).all();
      return jsonResponse({ authenticated: true, currency: "BRL", requests: requestRows.results || [], realMoney: false });
    }
    if (request.method !== "POST") return jsonResponse({ error: "Método não permitido." }, 405, { "allow": "POST" });
    var paymentBody;
    try { paymentBody = await request.json(); } catch (e) { return jsonResponse({ error: "Dados inválidos." }, 400); }
    var amountMinor = Number(paymentBody.amount_minor);
    var paymentMethod = String(paymentBody.payment_method || "").toLowerCase();
    if (!Number.isSafeInteger(amountMinor) || amountMinor < 100 || amountMinor > 500000) return jsonResponse({ error: "O valor deve estar entre R$ 1,00 e R$ 5.000,00." }, 400);
    if (paymentMethod !== "pix") return jsonResponse({ error: "Método de pagamento não disponível." }, 400);
    var paymentType = url.pathname.endsWith("/deposit") ? "deposit" : "withdrawal";
    var paymentId = randomToken(18);
    var idempotencyKey = randomToken(24);
    await db.prepare("INSERT INTO payment_requests (id, user_id, type, amount_minor, currency, status, payment_method, provider, idempotency_key) VALUES (?, ?, ?, ?, 'BRL', 'pending', ?, 'pending', ?)").bind(paymentId, paymentUser.id, paymentType, amountMinor, paymentMethod, idempotencyKey).run();
    return jsonResponse({ ok: true, id: paymentId, type: paymentType, amount_minor: amountMinor, currency: "BRL", status: "pending", realMoney: false, message: "Solicitação registrada. Nenhum pagamento ou transferência foi processado." }, 201);
  }
  if (url.pathname === "/api/logout") {
    if (request.method !== "POST") {
      return jsonResponse({ error: "M\xE9todo n\xE3o permitido." }, 405);
    }
    var logoutToken = getCookie(request, "bbg_session");
    if (logoutToken) {
      await db.prepare("DELETE FROM sessions WHERE id = ?").bind(await sha256(logoutToken)).run();
    }
    return jsonResponse({ ok: true }, 200, {
      "set-cookie": clearSessionCookie()
    });
  }
  return jsonResponse({ error: "Rota n\xE3o encontrada." }, 404);
}
__name(handleApi, "handleApi");
var worker_default = {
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
    if (["/api/register", "/api/login", "/api/logout", "/api/me", "/api/wallet", "/api/payments/requests", "/api/payments/deposit", "/api/payments/withdrawal"].includes(url.pathname)) {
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
        message: "Aguardando contrato, autoriza\xE7\xE3o do fornecedor e credenciais oficiais."
      });
    }
    return new Response("BateuBet Green - P\xE1gina n\xE3o encontrada", {
      status: 404,
      headers: { "content-type": "text/plain;charset=UTF-8" }
    });
  }
};
export {
  worker_default as default
};
//# sourceMappingURL=worker.js.map
