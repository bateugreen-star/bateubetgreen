var __defProp = Object.defineProperty;
var __name = (target, value) => __defProp(target, "name", { value, configurable: true });

// worker.js
var HTML = `<!DOCTYPE html>
<html lang="pt-BR">
<head>
<meta charset="UTF-8"><meta name="viewport" content="width=device-width,initial-scale=1"><meta name="theme-color" content="#07130d">
<meta name="description" content="BateuBet Green — lobby de jogos demonstrativos."><title>BateuBet Green</title>
<style>
:root{--bg:#07110c;--panel:#0e1d14;--panel2:#14281b;--panel3:#1b3524;--line:#294735;--green:#21e58c;--green2:#0cb96b;--gold:#e8c46f;--text:#f4fff7;--muted:#91aa99;--red:#ff7777;--shadow:0 14px 40px #0005}
*{box-sizing:border-box}html{scroll-behavior:smooth}body{margin:0;background:radial-gradient(ellipse at 70% -20%,#173d27 0,transparent 40%),var(--bg);color:var(--text);font:14px/1.45 Inter,system-ui,Arial,sans-serif}button,input{font:inherit}button{cursor:pointer}button:disabled{opacity:.55;cursor:not-allowed}a{color:inherit;text-decoration:none}
.top{height:72px;position:sticky;top:0;z-index:30;display:flex;align-items:center;gap:20px;padding:0 max(18px,calc((100vw - 1440px)/2));background:#08140ff2;border-bottom:1px solid #294735;backdrop-filter:blur(16px)}.brand{display:flex;align-items:center;gap:10px;min-width:205px;font-weight:1000;font-size:22px;letter-spacing:-1px}.brand-mark{width:38px;height:38px;border-radius:12px;background:linear-gradient(145deg,#37f5a0,#087c4b);display:grid;place-items:center;color:#052012;font-size:23px;box-shadow:0 6px 20px #14df8433}.brand em{font-style:normal;color:var(--green)}.brand small{display:block;font-size:8px;letter-spacing:3px;color:var(--gold);margin-top:-3px}.topnav{display:flex;align-items:center;gap:4px;flex:1}.topnav button,.iconbtn{border:0;background:transparent;color:#b7cbbd;padding:11px 13px;border-radius:10px;font-weight:750}.topnav button:hover,.topnav button.active{background:#183c29;color:var(--green)}.top-actions{display:flex;gap:8px;align-items:center}.btn{border:1px solid transparent;border-radius:10px;padding:11px 16px;font-weight:850}.btn-green{background:linear-gradient(135deg,#31efa0,#0ebd70);color:#052012;box-shadow:0 7px 20px #16d77b25}.btn-dark{background:#1a3022;border-color:#34553d;color:#eaffef}.btn-gold{background:linear-gradient(135deg,#f3d98d,#c7953d);color:#241a08}.mobile-menu{display:none}
.shell{max-width:1440px;margin:auto;padding:22px 22px 90px;display:grid;grid-template-columns:220px minmax(0,1fr);gap:22px}.sidebar{position:sticky;top:92px;align-self:start;background:#0b1911;border:1px solid var(--line);border-radius:16px;padding:13px;height:calc(100vh - 112px);overflow:auto}.side-title{padding:10px 10px 7px;color:#779482;font-size:10px;letter-spacing:1.7px;font-weight:900;text-transform:uppercase}.side-link{width:100%;display:flex;align-items:center;gap:11px;border:0;background:transparent;color:#c4d6c9;padding:11px 12px;text-align:left;border-radius:10px;font-weight:700}.side-link span:first-child{width:22px;text-align:center;font-size:17px}.side-link:hover,.side-link.active{background:#183b28;color:var(--green)}.side-foot{border-top:1px solid var(--line);margin-top:14px;padding:14px 10px;color:var(--muted);font-size:11px}
main{min-width:0}.welcome{display:flex;align-items:center;justify-content:space-between;gap:14px;margin:2px 0 16px}.welcome h1{font-size:25px;margin:0}.welcome p{color:var(--muted);margin:3px 0}.demo-label{display:inline-flex;align-items:center;gap:6px;padding:7px 10px;border:1px solid #52633d;border-radius:30px;color:var(--gold);font-size:10px;font-weight:900;letter-spacing:1px;background:#292715}
.hero{min-height:265px;border:1px solid #3c7951;border-radius:20px;overflow:hidden;position:relative;padding:30px;display:flex;align-items:center;background:radial-gradient(ellipse at 80% 50%,#3c9a60 0,#1c5838 24%,#10301e 57%,#0a1b11 100%);box-shadow:var(--shadow)}.hero:before{content:'♛';position:absolute;right:8%;top:50%;transform:translateY(-52%) rotate(-8deg);font-size:clamp(150px,22vw,250px);line-height:1;color:#b5f2c85c;text-shadow:0 14px 35px #0008}.hero:after{content:'';position:absolute;inset:0;background:linear-gradient(90deg,#08160df2 0%,#08160d9c 48%,transparent 100%)}.hero-copy{position:relative;z-index:2;max-width:570px}.eyebrow{font-size:10px;letter-spacing:2.5px;color:var(--gold);font-weight:950}.hero h2{font-size:clamp(29px,4vw,46px);line-height:1.04;margin:9px 0}.hero p{color:#c5dfce;max-width:480px;margin:0}.hero-actions{display:flex;gap:9px;flex-wrap:wrap;margin-top:19px}
.quick-grid{display:grid;grid-template-columns:repeat(4,1fr);gap:10px;margin:14px 0 24px}.quick{background:linear-gradient(135deg,#142c1d,#0c1a11);border:1px solid var(--line);border-radius:13px;padding:14px;display:flex;gap:11px;align-items:center;cursor:pointer}.quick:hover{border-color:#36b879;transform:translateY(-2px)}.quick-icon{width:40px;height:40px;border-radius:12px;background:#21452e;display:grid;place-items:center;font-size:20px}.quick b{display:block;font-size:12px}.quick small{color:var(--muted);font-size:10px}
.section-head{display:flex;align-items:end;justify-content:space-between;gap:12px;margin:26px 0 13px}.section-head h2{margin:0;font-size:20px}.section-head p{margin:3px 0 0;color:var(--muted);font-size:11px}.see-all{background:none;border:0;color:var(--green);font-weight:800}.game-grid{display:grid;grid-template-columns:repeat(5,minmax(0,1fr));gap:12px}.game-card{min-width:0;background:linear-gradient(160deg,#12271a,#0b1710);border:1px solid var(--line);border-radius:14px;padding:8px;transition:.18s;cursor:pointer}.game-card:hover{transform:translateY(-3px);border-color:#36d58c;box-shadow:0 12px 25px #0004}.game-art{height:128px;border-radius:10px;display:grid;place-items:center;position:relative;overflow:hidden;background:radial-gradient(circle at 50% 25%,#6c9c59,#25452d 57%,#0b1b11)}.game-art:before{content:'';position:absolute;inset:0;background:linear-gradient(140deg,#ffffff1e,transparent 45%,#0008)}.game-art .emoji{font-size:57px;filter:drop-shadow(0 9px 10px #0009);z-index:1}.game-art .game-tag{position:absolute;top:8px;left:8px;z-index:2;background:#06150dcc;border:1px solid #ffffff24;border-radius:6px;padding:4px 6px;font-size:8px;font-weight:950;color:var(--gold)}.game-art .fav{position:absolute;right:7px;top:6px;z-index:3;background:#07140dba;border:0;border-radius:50%;width:27px;height:27px;color:#f6d77d;font-size:15px}.game-art .art-name{position:absolute;bottom:8px;left:8px;right:8px;text-align:center;z-index:2;font-weight:950;font-size:11px;letter-spacing:1px;text-shadow:0 2px 6px #000}.art-fire{background:radial-gradient(circle,#c15c31,#54251c 58%,#170e0c)}.art-sea{background:radial-gradient(circle,#3ca5ad,#164a5a 58%,#081a22)}.art-gold{background:radial-gradient(circle,#c79a42,#5b421f 58%,#17140c)}.art-purple{background:radial-gradient(circle,#9664bc,#45275c 58%,#130d20)}.art-blue{background:radial-gradient(circle,#548fc1,#24476c 58%,#0c1528)}.art-rose{background:radial-gradient(circle,#b95c80,#57273e 58%,#1b0e18)}.game-meta{padding:9px 3px 3px}.game-meta b{display:block;white-space:nowrap;overflow:hidden;text-overflow:ellipsis;font-size:12px}.game-meta small{color:var(--muted);font-size:10px}.game-meta button{width:100%;margin-top:8px;padding:8px;border-radius:8px;background:#1a3826;color:#baf6d1;border:1px solid #31583d;font-size:10px;font-weight:900}
.categorybar{display:flex;gap:7px;overflow:auto;padding:2px 0 9px;scrollbar-width:none}.categorybar button{white-space:nowrap;border:1px solid var(--line);background:#112319;color:#b9cdbf;border-radius:30px;padding:9px 14px;font-size:11px;font-weight:800}.categorybar button.active{background:var(--green);border-color:var(--green);color:#06170d}.searchbox{display:flex;gap:8px;margin:12px 0}.searchbox input{width:100%;max-width:460px;background:#0c1b12;border:1px solid var(--line);border-radius:10px;padding:12px 14px;color:white;outline:none}.searchbox input:focus{border-color:var(--green)}.empty{grid-column:1/-1;text-align:center;padding:35px;border:1px dashed var(--line);border-radius:12px;color:var(--muted)}
.panel{background:#0d1c13;border:1px solid var(--line);border-radius:16px;padding:18px;margin-top:18px}.promo-grid{display:grid;grid-template-columns:1fr 1fr;gap:12px}.promo{border-radius:14px;padding:19px;background:linear-gradient(120deg,#1d5635,#11251a);border:1px solid #396a47;position:relative;overflow:hidden}.promo.gold{background:linear-gradient(120deg,#55421d,#211e12);border-color:#756037}.promo strong{font-size:17px}.promo p{color:#bfd3c5;font-size:11px;margin:6px 0}.promo .promo-icon{float:right;font-size:42px;opacity:.85}
.page{display:none}.page.show{display:block}.account-grid{display:grid;grid-template-columns:300px minmax(0,1fr);gap:14px}.account-card{background:#0d1c13;border:1px solid var(--line);border-radius:15px;padding:18px}.avatar{width:58px;height:58px;border-radius:18px;background:linear-gradient(135deg,#36e99a,#11653e);display:grid;place-items:center;color:#052012;font-size:27px;margin-bottom:12px}.muted{color:var(--muted)}.account-menu{display:grid;gap:7px;margin-top:14px}.account-menu button{background:#14291b;border:1px solid var(--line);color:#d7e8dc;text-align:left;padding:11px;border-radius:9px}.account-menu button:hover{border-color:var(--green)}.stat-grid{display:grid;grid-template-columns:repeat(3,1fr);gap:9px}.stat{background:#14291b;border:1px solid var(--line);border-radius:11px;padding:13px}.stat small{color:var(--muted);font-size:9px;letter-spacing:1px}.stat b{display:block;font-size:18px;margin-top:4px}.account-tabs{display:flex;gap:7px;flex-wrap:wrap;margin:15px 0}.account-tabs button{background:#172d1e;border:1px solid var(--line);color:#d7e8dc;border-radius:8px;padding:9px 12px}.account-tabs button.active{background:#1d4a30;color:var(--green);border-color:#398b5c}.form label{display:block;color:#b9cdbf;font-size:11px;font-weight:800;margin:11px 0 5px}.form input{width:100%;padding:12px;background:#07140d;border:1px solid var(--line);border-radius:9px;color:white}.form input:focus{outline:1px solid var(--green)}.form .btn{width:100%;margin-top:13px}.form-msg{min-height:20px;color:var(--gold);font-size:11px;margin-top:10px}.auth-wrap{max-width:480px;margin:30px auto}.auth-switch{width:100%;margin-top:9px}.notice{padding:12px 14px;border-radius:10px;background:#17291c;border:1px solid #38553b;color:#c4d9ca;font-size:11px;margin:12px 0}.wallet-banner{background:linear-gradient(120deg,#143e27,#102318);border:1px solid #426d4b;border-radius:14px;padding:18px;margin-bottom:13px}.wallet-banner b{display:block;font-size:23px;color:var(--green)}.wallet-actions{display:flex;gap:8px;flex-wrap:wrap;margin-top:12px}.wallet-row{display:flex;justify-content:space-between;gap:10px;padding:12px 0;border-bottom:1px solid var(--line);font-size:12px}.wallet-row:last-child{border:0}
.game-screen{background:radial-gradient(circle at 50% 0,#1d5534,#08140c 70%);border:1px solid #416c49;border-radius:16px;padding:22px;text-align:center;min-height:260px}.game-screen .big-emoji{font-size:80px}.game-screen h2{margin:8px}.game-screen p{color:#bfd2c4}.footer{border-top:1px solid var(--line);padding:25px 15px;text-align:center;color:#789180;font-size:10px;margin-top:35px}.bottom-nav{display:none}
.modal-backdrop{display:none;position:fixed;inset:0;background:#000b;z-index:80;align-items:center;justify-content:center;padding:18px}.modal-backdrop.show{display:flex}.modal{width:min(100%,470px);background:#0d1c13;border:1px solid #416b4a;border-radius:17px;padding:20px;box-shadow:var(--shadow);position:relative}.modal-close{position:absolute;right:14px;top:12px;background:#1a3322;border:0;color:white;border-radius:8px;padding:7px 10px}.toast{position:fixed;bottom:24px;left:50%;transform:translateX(-50%);background:#173d28;border:1px solid #3a8c5b;color:#dffff0;padding:11px 17px;border-radius:10px;z-index:100;display:none}.toast.show{display:block}
@media(max-width:1100px){.game-grid{grid-template-columns:repeat(4,minmax(0,1fr))}.topnav{display:none}.mobile-menu{display:block}.brand{min-width:0}.shell{grid-template-columns:190px 1fr}}
.bottom-nav{
  position:fixed;
  display:flex;
  bottom:0;
  left:0;
  right:0;
  height:66px;
  background:#08140ff5;
  border-top:1px solid var(--line);
  z-index:40;
  justify-content:space-around;
  align-items:center;
  padding:0 4px env(safe-area-inset-bottom);
}

.bottom-nav button{
  flex:1;
  min-width:0;
  height:100%;
  border:0;
  background:transparent;
  color:#91aa99;
  font-size:9px;
  font-weight:800;
  display:flex;
  flex-direction:column;
  gap:4px;
  align-items:center;
  justify-content:center;
  white-space:nowrap;
}

.bottom-nav button span{
  font-size:19px;
  line-height:1;
}

.bottom-nav button.active{
  color:var(--green);
}.footer{margin-bottom:55px}.searchbox input{max-width:none}}
</style></head>
<body>
<header class="top"><button class="iconbtn mobile-menu" id="menuToggle" aria-label="Abrir menu">☰</button><a class="brand" href="#inicio" data-page="home"><span class="brand-mark">♣</span><span>BATEU<em>BET</em><small>GREEN EXPERIENCE</small></span></a>
<nav class="topnav"><button class="active" data-page="home">Início</button><button data-filter="slots">Slots</button><button data-filter="live">Ao vivo</button><button data-filter="sports">Esportes</button><button data-page="promos">Promoções</button></nav>
<div class="top-actions"><button class="btn btn-dark" id="loginTop">Entrar</button><button class="btn btn-green" id="registerTop">Cadastrar</button><button class="btn btn-dark" id="accountTop" style="display:none">Minha conta</button></div></header>
<div class="shell"><aside class="sidebar" id="sidebar"><div class="side-title">Menu principal</div><button class="side-link active" data-page="home"><span>⌂</span> Início</button><button class="side-link" data-filter="all"><span>✦</span> Todos os jogos</button><button class="side-link" data-filter="slots"><span>🎰</span> Slots</button><button class="side-link" data-filter="live"><span>♠</span> Cassino ao vivo</button><button class="side-link" data-filter="sports"><span>⚽</span> Esportes</button><button class="side-link" data-filter="crash"><span>🚀</span> Crash</button><button class="side-link" data-filter="table"><span>🎲</span> Jogos de mesa</button><button class="side-link" data-filter="bingo"><span>🔢</span> Bingo</button><button class="side-link" data-filter="poker"><span>🂡</span> Poker</button><div class="side-title">Sua biblioteca</div><button class="side-link" data-filter="favorites"><span>♡</span> Favoritos</button><button class="side-link" data-filter="recent"><span>◷</span> Recentes</button><div class="side-title">Conta</div><button class="side-link" data-page="account"><span>♙</span> Minha conta</button><button class="side-link" data-page="promos"><span>🎁</span> Promoções</button><div class="side-foot">Ambiente demonstrativo.<br>Jogos e carteira sem valor financeiro.</div></aside>
<main>
<section class="page show" id="page-home"><div class="welcome"><div><h1>Bem-vindo à BateuBet Green</h1><p>Explore o lobby e descubra seus jogos favoritos.</p></div><span class="demo-label">● MODO DEMONSTRAÇÃO</span></div>
<div class="hero"><div class="hero-copy"><div class="eyebrow">SUA EXPERIÊNCIA GREEN</div><h2>Entre no jogo.<br><span style="color:var(--green)">Viva a emoção.</span></h2><p>Um lobby renovado, com categorias organizadas, novidades e uma experiência simples em qualquer tela.</p><div class="hero-actions"><button class="btn btn-green" data-filter="all">Explorar jogos</button><button class="btn btn-dark" data-page="promos">Ver novidades</button></div></div></div>
<div class="quick-grid"><div class="quick" data-filter="slots"><span class="quick-icon">🎰</span><div><b>Slots</b><small>Máquinas e novidades</small></div></div><div class="quick" data-filter="live"><span class="quick-icon">♠</span><div><b>Cassino ao vivo</b><small>Mesas demonstrativas</small></div></div><div class="quick" data-filter="sports"><span class="quick-icon">⚽</span><div><b>Esportes</b><small>Eventos e partidas</small></div></div><div class="quick" data-filter="crash"><span class="quick-icon">🚀</span><div><b>Crash</b><small>Jogos instantâneos</small></div></div></div>
<div class="promo-grid"><div class="promo"><span class="promo-icon">✨</span><div class="eyebrow">NOVIDADES</div><strong>Lobby renovado</strong><p>Encontre categorias, favoritos e jogos em um só lugar.</p></div><div class="promo gold"><span class="promo-icon">🏆</span><div class="eyebrow">EXPERIÊNCIA GREEN</div><strong>Seu espaço, suas escolhas</strong><p>Organize seus jogos e acompanhe os lançamentos demonstrativos.</p></div></div>
<div class="section-head"><div><h2>Jogos em destaque</h2><p>Seleção de demonstração para compor o lobby.</p></div><button class="see-all" data-filter="all">Ver todos →</button></div><div class="game-grid" id="featuredGames"></div>
<div class="section-head"><div><h2>Todos os jogos</h2><p>Pesquise ou escolha uma categoria.</p></div></div><div class="categorybar" id="categoryBar"><button class="active" data-filter="all">Todos</button><button data-filter="slots">Slots</button><button data-filter="live">Ao vivo</button><button data-filter="sports">Esportes</button><button data-filter="crash">Crash</button><button data-filter="table">Mesa</button><button data-filter="bingo">Bingo</button><button data-filter="poker">Poker</button></div><div class="searchbox"><input id="gameSearch" type="search" placeholder="Buscar jogo pelo nome..."></div><div class="game-grid" id="gamesGrid"></div></section>
<section class="page" id="page-games"><div class="section-head"><div><h2 id="catalogTitle">Todos os jogos</h2><p id="catalogSubtitle">Escolha um jogo para ver os detalhes.</p></div></div><div class="categorybar" id="catalogCategories"><button class="active" data-filter="all">Todos</button><button data-filter="slots">Slots</button><button data-filter="live">Ao vivo</button><button data-filter="sports">Esportes</button><button data-filter="crash">Crash</button><button data-filter="table">Mesa</button><button data-filter="bingo">Bingo</button><button data-filter="poker">Poker</button><button data-filter="favorites">Favoritos</button><button data-filter="recent">Recentes</button></div><div class="searchbox"><input id="catalogSearch" type="search" placeholder="Buscar jogo..."></div><div class="game-grid" id="catalogGrid"></div></section>
<section class="page" id="page-deposit">
  <div class="account-card">
    <h2>Depósito</h2>
    <span class="demo-label">MODO DEMONSTRATIVO</span>
    <p class="muted">Área de demonstração de depósitos do BateuBet Green.</p>
    <div class="notice">
      Depósitos estão desativados nesta versão. Nenhum pagamento ou transferência será realizado.
    </div>
    <div class="wallet-row">
      <span>Status</span>
      <b>Indisponível</b>
    </div>
    <div class="wallet-row">
      <span>Meio de pagamento</span>
      <b>Não conectado</b>
    </div>
  </div>
</section>

<section class="page" id="page-withdraw">
  <div class="account-card">
    <h2>Saque</h2>
    <span class="demo-label">MODO DEMONSTRATIVO</span>
    <p class="muted">Área de demonstração de saques do BateuBet Green.</p>
    <div class="notice">
      Saques estão desativados nesta versão. Não existe saldo financeiro disponível para retirada.
    </div>
    <div class="wallet-row">
      <span>Status</span>
      <b>Indisponível</b>
    </div>
    <div class="wallet-row">
      <span>Integração financeira</span>
      <b>Pendente</b>
    </div>
  </div>
</section>
<section class="page" id="page-account"><div class="section-head"><div><h2>Minha conta</h2><p>Perfil, segurança e preferências.</p></div></div><div id="accountContent"></div></section>
<section class="page" id="page-game"><div class="section-head"><div><h2 id="gameTitle">Jogo demonstrativo</h2><p>Prévia visual — integração de jogo ainda não conectada.</p></div><button class="btn btn-dark" data-page="home">← Voltar ao lobby</button></div><div class="game-screen"><div class="big-emoji" id="gameEmoji">🎮</div><div class="eyebrow">BATEUBET GREEN</div><h2 id="gameScreenTitle">Jogo demonstrativo</h2><p>Este espaço já está preparado para receber a integração oficial do fornecedor. Nenhuma aposta ou movimentação financeira é realizada nesta prévia.</p><button class="btn btn-green" id="gamePreviewBtn">Entendi</button></div></section>
<footer class="footer">BATEUBET GREEN · INTERFACE DEMONSTRATIVA<br>Jogos ilustrativos, sem apostas, depósitos, saques ou prêmios em dinheiro.</footer>
</main></div>
<nav class="bottom-nav" id="bottomNav">
  <button class="active" data-page="home">
    <span>⌂</span>Início
  </button>
  <button data-page="promos">
    <span>🎁</span>Promoção
  </button>
  <button data-page="deposit">
    <span>＋</span>Depósito
  </button>
  <button data-page="withdraw">
    <span>↗</span>Saque
  </button>
  <button data-page="account">
    <span>♙</span>Perfil
  </button>
</nav>
<div class="modal-backdrop" id="authModal"><div class="modal"><button class="modal-close" id="authClose">✕</button><div id="authContent"></div></div></div><div class="toast" id="toast"></div>
<script>
const games=[
{name:'Fortune Tiger',emoji:'🐯',cat:'slots',desc:'Slot demonstrativo',style:'art-gold',tag:'POPULAR'},
{name:'Fortune Rabbit',emoji:'🐰',cat:'slots',desc:'Slot demonstrativo',style:'art-rose',tag:'NOVO'},
{name:'Fortune Dragon',emoji:'🐉',cat:'slots',desc:'Slot demonstrativo',style:'art-fire',tag:'DESTAQUE'},
{name:'Fortune Ox',emoji:'🐂',cat:'slots',desc:'Slot demonstrativo',style:'art-gold',tag:'SLOTS'},
{name:'Fortune Mouse',emoji:'🐭',cat:'slots',desc:'Slot demonstrativo',style:'art-purple',tag:'SLOTS'},
{name:'Dragon Treasure',emoji:'🐲',cat:'slots',desc:'Aventura temática',style:'art-fire',tag:'SLOTS'},
{name:'Golden Empire',emoji:'👑',cat:'slots',desc:'Tesouros e impérios',style:'art-gold',tag:'SLOTS'},
{name:'Jungle Quest',emoji:'🌴',cat:'slots',desc:'Aventura na selva',style:'art-sea',tag:'SLOTS'},
{name:'Ocean King',emoji:'🐳',cat:'slots',desc:'Aventura submarina',style:'art-blue',tag:'SLOTS'},
{name:'Candy Bonanza',emoji:'🍬',cat:'slots',desc:'Mundo de doces',style:'art-rose',tag:'SLOTS'},
{name:'Roleta Green',emoji:'🎡',cat:'live',desc:'Mesa de roleta demonstrativa',style:'art-purple',tag:'AO VIVO'},
{name:'Blackjack Gold',emoji:'🂡',cat:'live',desc:'Mesa de cartas demonstrativa',style:'art-gold',tag:'AO VIVO'},
{name:'Baccarat Club',emoji:'♠️',cat:'live',desc:'Mesa de bacará demonstrativa',style:'art-blue',tag:'AO VIVO'},
{name:'Poker Table',emoji:'🃏',cat:'poker',desc:'Mesa de poker demonstrativa',style:'art-purple',tag:'POKER'},
{name:'Texas Hold’em',emoji:'♥️',cat:'poker',desc:'Cartas e estratégia',style:'art-rose',tag:'POKER'},
{name:'Aviator Green',emoji:'✈️',cat:'crash',desc:'Prévia de jogo crash',style:'art-fire',tag:'CRASH'},
{name:'Rocket X',emoji:'🚀',cat:'crash',desc:'Prévia de jogo instantâneo',style:'art-blue',tag:'CRASH'},
{name:'Mines',emoji:'💣',cat:'crash',desc:'Campo minado demonstrativo',style:'art-purple',tag:'CRASH'},
{name:'Penalty Shootout',emoji:'⚽',cat:'sports',desc:'Desafio esportivo visual',style:'art-sea',tag:'ESPORTES'},
{name:'Basketball Stars',emoji:'🏀',cat:'sports',desc:'Desafio de basquete visual',style:'art-fire',tag:'ESPORTES'},
{name:'Bingo Green',emoji:'🔢',cat:'bingo',desc:'Sala de bingo demonstrativa',style:'art-blue',tag:'BINGO'},
{name:'Keno Club',emoji:'🎯',cat:'bingo',desc:'Jogo de números demonstrativo',style:'art-gold',tag:'BINGO'},
{name:'Sic Bo',emoji:'🎲',cat:'table',desc:'Jogo de dados demonstrativo',style:'art-rose',tag:'MESA'},
{name:'Andar Bahar',emoji:'🪄',cat:'table',desc:'Jogo de mesa demonstrativo',style:'art-purple',tag:'MESA'}
];
let activeFilter='all',favorites=new Set(),recent=[],currentUser=null,authMode='login';
const $=id=>document.getElementById(id);
function toast(msg){const t=$('toast');t.textContent=msg;t.classList.add('show');setTimeout(()=>t.classList.remove('show'),2400)}
function safe(s){return String(s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]))}
function card(g){const fav=favorites.has(g.name);return \`<article class="game-card" data-game="\${safe(g.name)}"><div class="game-art \${g.style}"><span class="game-tag">\${g.tag}</span><button class="fav" data-fav="\${safe(g.name)}" aria-label="Favoritar">\${fav?'♥':'♡'}</button><span class="emoji">\${g.emoji}</span><span class="art-name">\${safe(g.name.toUpperCase())}</span></div><div class="game-meta"><b>\${safe(g.name)}</b><small>\${safe(g.desc)}</small><button data-launch="\${safe(g.name)}">VER JOGO</button></div></article>\`}
function filtered(){const q=(($('gameSearch')?.value||$('catalogSearch')?.value)||'').toLowerCase().trim();return games.filter(g=>(activeFilter==='all'||g.cat===activeFilter||(activeFilter==='favorites'&&favorites.has(g.name))||(activeFilter==='recent'&&recent.includes(g.name)))&&(g.name.toLowerCase().includes(q)||g.desc.toLowerCase().includes(q)))}
function renderGrids(){const featured=games.slice(0,5);$('featuredGames').innerHTML=featured.map(card).join('');$('gamesGrid').innerHTML=games.slice(0,12).map(card).join('');$('catalogGrid').innerHTML=filtered().map(card).join('')||'<div class="empty">Nenhum jogo nesta categoria ainda.</div>'}
function setFilter(f){activeFilter=f;showPage('games');$('catalogTitle').textContent=({all:'Todos os jogos',slots:'Slots',live:'Cassino ao vivo',sports:'Esportes',crash:'Crash',table:'Jogos de mesa',bingo:'Bingo',poker:'Poker',favorites:'Favoritos',recent:'Jogos recentes'})[f]||'Jogos';document.querySelectorAll('[data-filter]').forEach(b=>b.classList.toggle('active',b.dataset.filter===f));renderGrids()}
function showPage(p){document.querySelectorAll('.page').forEach(x=>x.classList.remove('show'));const el=$('page-'+p);if(el)el.classList.add('show');document.querySelectorAll('[data-page]').forEach(b=>b.classList.toggle('active',b.dataset.page===p));if(p==='account')renderAccount();window.scrollTo({top:0,behavior:'smooth'})}
function launch(name){const g=games.find(x=>x.name===name);if(!g)return;recent=[name,...recent.filter(x=>x!==name)].slice(0,8);$('gameTitle').textContent=name;$('gameScreenTitle').textContent=name;$('gameEmoji').textContent=g.emoji;showPage('game')}
function openAuth(mode){authMode=mode;$('authModal').classList.add('show');renderAuth()}
function renderAuth(){const login=authMode==='login';$('authContent').innerHTML=\`<div class="eyebrow">BATEUBET GREEN</div><h2>\${login?'Acesse sua conta':'Crie sua conta'}</h2><p class="muted">\${login?'Entre para acessar seu espaço Green.':'Preencha os dados para criar seu perfil.'}</p><form class="form" id="authForm">\${login?'':\`<label>Apelido</label><input id="authNickname" maxlength="18" autocomplete="nickname" placeholder="Seu apelido" required>\`}<label>Telefone com DDD</label><input id="authPhone" type="tel" inputmode="numeric" maxlength="15" autocomplete="tel" placeholder="35999990000" required><label>Senha numérica</label><input id="authPassword" type="password" inputmode="numeric" maxlength="128" autocomplete="\${login?'current-password':'new-password'}" placeholder="Mínimo de 6 números" required><button class="btn btn-green" id="authSubmit" type="submit">\${login?'ENTRAR':'CRIAR CONTA'}</button><div class="form-msg" id="authMessage"></div></form><button class="btn btn-dark auth-switch" id="authSwitch">\${login?'Ainda não tenho conta':'Já tenho conta'}</button><div class="notice">Ambiente demonstrativo. Utilize apenas dados de teste. Não há dinheiro real, depósitos ou saques.</div>\`;$('authForm').addEventListener('submit',submitAuth);$('authSwitch').onclick=()=>{authMode=login?'register':'login';renderAuth()}}
async function submitAuth(e) {
  e.preventDefault();

  const btn = $('authSubmit');
  const msg = $('authMessage');

  let phone = $('authPhone').value.replace(/\\D/g, '');

  // Remove o código do Brasil quando informado.
  if ((phone.length === 12 || phone.length === 13) && phone.startsWith('55')) {
    phone = phone.slice(2);
  }

  const password = $('authPassword').value;
  const body = { phone, password };

  if (authMode === 'register') {
    body.nickname = $('authNickname').value.trim();

    if (body.nickname.length < 3 || body.nickname.length > 18) {
      msg.textContent = 'O apelido deve ter entre 3 e 18 caracteres.';
      return;
    }
  }

  if (!/^\\d{10,11}$/.test(phone)) {
    msg.textContent = 'Informe telefone de teste com DDD e 10 ou 11 dígitos.';
    return;
  }

  if (!/^\\d{6,128}$/.test(password)) {
    msg.textContent = 'A senha deve conter de 6 a 128 números.';
    return;
  }

  btn.disabled = true;
  btn.textContent = 'AGUARDE...';
  msg.textContent = 'Conectando ao servidor...';

  try {
    const r = await fetch(
      authMode === 'login' ? '/api/login' : '/api/register',
      {
        method: 'POST',
        credentials: 'same-origin',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(body)
      }
    );

    const data = await r.json();

    if (!r.ok) {
      msg.textContent = data.error || 'Não foi possível concluir.';
      btn.disabled = false;
      btn.textContent = authMode === 'login' ? 'ENTRAR' : 'CRIAR CONTA';
      return;
    }

    currentUser = data.user || null;
    $('authModal').classList.remove('show');
    updateHeader();
    showPage('account');
    toast(authMode === 'login' ? 'Login realizado.' : 'Conta criada com sucesso.');

  } catch (err) {
    msg.textContent = 'Falha de conexão. Tente novamente.';
    btn.disabled = false;
    btn.textContent = authMode === 'login' ? 'ENTRAR' : 'CRIAR CONTA';
  }
}
function updateHeader(){const on=!!currentUser;$('loginTop').style.display=on?'none':'';$('registerTop').style.display=on?'none':'';$('accountTop').style.display=on?'':'none'}
async function renderAccount(){const root=$('accountContent');if(!root)return;root.innerHTML='<div class="notice">Carregando sua conta...</div>';try{const r=await fetch('/api/me',{credentials:'same-origin'});const d=await r.json();currentUser=d.authenticated?d.user:null;updateHeader();if(!currentUser){root.innerHTML=\`<div class="auth-wrap account-card"><div class="avatar">♙</div><h2>Seu espaço Green</h2><p class="muted">Entre ou cadastre-se para acessar seu perfil.</p><button class="btn btn-green" id="accountLogin">ENTRAR</button> <button class="btn btn-dark" id="accountRegister">CADASTRAR</button><div class="notice">A autenticação é feita pelo nosso servidor e pelo banco D1.</div></div>\`;$('accountLogin').onclick=()=>openAuth('login');$('accountRegister').onclick=()=>openAuth('register');return}root.innerHTML=\`<div class="account-grid"><div class="account-card"><div class="avatar">♙</div><span class="demo-label">PERFIL ATIVO</span><h2>Olá, \${safe(currentUser.nickname)}</h2><p class="muted">\${safe(currentUser.phone)}</p><div class="account-menu"><button data-account-tab="profile">Meu perfil</button><button data-account-tab="wallet">Carteira demonstrativa</button><button data-account-tab="security">Segurança</button><button id="logoutBtn">Sair da conta</button></div></div><div class="account-card" id="accountPanel"><h2>Resumo da conta</h2><p class="muted">Sua sessão está ativa.</p><div class="stat-grid"><div class="stat"><small>STATUS</small><b style="color:var(--green)">ATIVA</b></div><div class="stat"><small>FAVORITOS</small><b>\${favorites.size}</b></div><div class="stat"><small>RECENTES</small><b>\${recent.length}</b></div></div><div class="notice">Esta é uma conta demonstrativa. Não existe saldo financeiro disponível nesta versão.</div></div></div>\`;document.querySelectorAll('[data-account-tab]').forEach(b=>b.onclick=()=>accountTab(b.dataset.accountTab));$('logoutBtn').onclick=logout}catch(e){root.innerHTML='<div class="notice">Não foi possível carregar sua conta. Atualize a página e tente novamente.</div>'}}
function accountTab(tab){const p=$('accountPanel');if(tab==='wallet'){p.innerHTML='<h2>Carteira demonstrativa</h2><div class="wallet-banner"><small>Saldo real</small><b>Indisponível</b><span class="muted">A carteira não está conectada a um meio de pagamento.</span></div><div class="notice">Depósitos e saques estão desativados. Nenhuma transação financeira pode ser iniciada nesta demonstração.</div><div class="wallet-row"><span>Moeda de referência</span><b>BRL</b></div><div class="wallet-row"><span>Integração de pagamento</span><b>Pendente</b></div>'}else if(tab==='security'){p.innerHTML='<h2>Segurança</h2><p class="muted">Sua sessão é protegida por cookie HttpOnly e validação no servidor.</p><div class="notice">Não compartilhe sua senha. A plataforma não solicita códigos de terceiros.</div>'}else{p.innerHTML=\`<h2>Meu perfil</h2><div class="wallet-row"><span>Apelido</span><b>\${safe(currentUser.nickname)}</b></div><div class="wallet-row"><span>Telefone</span><b>\${safe(currentUser.phone)}</b></div><div class="wallet-row"><span>Sessão</span><b>Ativa</b></div>\`}}
async function logout(){try{await fetch('/api/logout',{method:'POST',credentials:'same-origin'});currentUser=null;updateHeader();renderAccount();toast('Você saiu da conta.')}catch(e){toast('Não foi possível sair. Tente novamente.')}}
document.addEventListener('click',e=>{const f=e.target.closest('[data-filter]');if(f){setFilter(f.dataset.filter);return}const p=e.target.closest('[data-page]');if(p){showPage(p.dataset.page);return}const fav=e.target.closest('[data-fav]');if(fav){const n=fav.dataset.fav;favorites.has(n)?favorites.delete(n):favorites.add(n);renderGrids();return}const launchBtn=e.target.closest('[data-launch]');const game=e.target.closest('[data-game]');if(launchBtn){launch(launchBtn.dataset.launch);return}if(game){launch(game.dataset.game);return}});
$('loginTop').onclick=()=>openAuth('login');$('registerTop').onclick=()=>openAuth('register');$('accountTop').onclick=()=>showPage('account');$('authClose').onclick=()=>$('authModal').classList.remove('show');$('authModal').addEventListener('click',e=>{if(e.target===$('authModal'))$('authModal').classList.remove('show')});$('gamePreviewBtn').onclick=()=>showPage('home');$('gameSearch').addEventListener('input',()=>{$('gamesGrid').innerHTML=games.filter(g=>(activeFilter==='all'||g.cat===activeFilter)&&g.name.toLowerCase().includes($('gameSearch').value.toLowerCase())).map(card).join('')||'<div class="empty">Nenhum jogo encontrado.</div>'});$('catalogSearch').addEventListener('input',renderGrids);$('menuToggle').onclick=()=>toast('Use as categorias do menu para navegar.');
async function checkSession(){try{const r=await fetch('/api/me',{credentials:'same-origin'});const d=await r.json();currentUser=d.authenticated?d.user:null;updateHeader()}catch(e){currentUser=null;updateHeader()}}
renderGrids();checkSession();
</script></body></html>\`;`;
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
    iterations: 1e5,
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
function normalizeBrazilPhone(value) {
  var digits = String(value || "").replace(/\D/g, "");
  if ((digits.length === 12 || digits.length === 13) && digits.indexOf("55") === 0) {
    digits = digits.slice(2);
  }
  return digits;
}
__name(normalizeBrazilPhone, "normalizeBrazilPhone");
async function handleApi(request, env, url) {
  if (!env.DB) {
    return jsonResponse({ error: "Banco D1 n\xE3o conectado ao Worker." }, 500);
  }
  if (request.method !== "POST" && url.pathname !== "/api/me" && url.pathname !== "/api/wallet") {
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
    var phone = normalizeBrazilPhone(body.phone);
    var password = String(body.password || "");
    if (nickname.length < 3 || nickname.length > 18) {
      return jsonResponse({ error: "O apelido deve ter entre 3 e 18 caracteres." }, 400);
    }
    if (! /^[0-9]{10,11}$/.test(phone)) {
      return jsonResponse({ error: "Informe um telefone de teste brasileiro com DDD e 10 ou 11 dígitos. O código +55 também é aceito." }, 400);
    }
    if (!/^[0-9]{6,128}$/.test(password)) {
      return jsonResponse({ error: "A senha deve ter pelo menos 6 números e no máximo 128 dígitos." }, 400);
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
    var loginPhone = normalizeBrazilPhone(loginBody.phone);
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
    if (["/api/register", "/api/login", "/api/logout", "/api/me", "/api/wallet"].includes(url.pathname)) {
      try {
        return await handleApi(request, env, url);
      } catch (error) {
        // Diagnostico seguro: registra somente rota e mensagem tecnica, nunca corpo, senha ou telefone.
        console.error("API_HANDLER_ERROR", {
          path: url.pathname,
          name: error && error.name ? String(error.name) : "Error",
          message: error && error.message ? String(error.message) : String(error)
        });
        return jsonResponse({ error: "Erro interno. Tente novamente." }, 500);
      }
    }
    if (url.pathname === "/api/status") {
      return Response.json({
        status: "demo",
        platform: "BateuBet Green",
        edition: "premium-lobby-5-3-demo",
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
