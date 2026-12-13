var __defProp = Object.defineProperty;
var __name = (target, value) => __defProp(target, "name", { value, configurable: true });

// worker.js
var HTML = `<!DOCTYPE html>
<html lang="pt-BR">
<head>
<meta charset="UTF-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<meta name="theme-color" content="#06100b">
<meta name="description" content="BateuBet Green — experiência premium demonstrativa.">
<title>BateuBet Green | Premium</title>
<style>
:root{--bg:#06100b;--surface:#0c1b12;--panel:#11271a;--panel2:#193724;--green:#00dc80;--green2:#00a960;--gold:#e8c36b;--white:#f4fff7;--muted:#9bb3a3;--border:#254a34}
*{box-sizing:border-box}
body{margin:0;background:var(--bg);color:var(--white);font-family:Arial,Helvetica,sans-serif}
button,input{font:inherit}button{cursor:pointer}button:disabled{opacity:.5;cursor:not-allowed}
.topbar{background:#07130df2;border-bottom:1px solid var(--border);padding:13px 4%;display:flex;align-items:center;justify-content:space-between;gap:14px;flex-wrap:wrap;position:sticky;top:0;z-index:30;backdrop-filter:blur(14px)}
.logo{font-size:23px;font-weight:1000;letter-spacing:-1px}.logo span{color:var(--green)}.logo small{display:block;font-size:9px;letter-spacing:4px;color:var(--gold);margin-top:3px}
nav{display:flex;gap:5px;flex-wrap:wrap}nav button{background:transparent;color:#c6d8cc;border:0;padding:11px 13px;border-radius:8px;font-weight:bold}nav button:hover,nav button.active{background:var(--green);color:#06130b}
.header-actions{display:flex;gap:8px;align-items:center;flex-wrap:wrap}
.guest-shortcuts{display:flex;align-items:center;gap:7px}
.guest-shortcuts[hidden]{display:none}
.guest-shortcut{border:1px solid #39764e;background:#123522;color:#e5f5e9;padding:11px 13px;border-radius:9px;font-size:11px;font-weight:900;letter-spacing:.3px;white-space:nowrap}
.guest-shortcut.register{background:linear-gradient(120deg,#00e58a,#00a85d);border:0;color:#06130b}
.header-balance{display:none;align-items:center;gap:6px;padding:9px 11px;border:1px solid #39764e;background:#10291b;border-radius:9px;color:#dfffea;font-size:11px;font-weight:900;white-space:nowrap}
.header-balance.visible{display:flex}
.header-balance strong{color:var(--green);font-size:14px}
.finance-shortcuts{display:none;align-items:center;gap:7px}
.finance-shortcuts.visible{display:flex}
.finance-shortcut{border:1px solid #39764e;background:#123522;color:#dfffea;padding:11px 13px;border-radius:9px;font-size:11px;font-weight:900;letter-spacing:.4px;white-space:nowrap}
.finance-shortcut.deposit{background:linear-gradient(120deg,#00e58a,#00a85d);border:0;color:#06130b}
.finance-shortcut:hover{filter:brightness(1.12)}
.finance-action-message{margin-top:14px;padding:15px;border:1px solid #3b6d49;background:#10291b;border-radius:11px;color:#d5e9da}
.finance-action-message strong{display:block;color:var(--green);margin-bottom:5px}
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
@media(max-width:700px){.topbar{padding:14px}.header-actions{width:100%}nav{width:100%;display:grid;grid-template-columns:repeat(3,1fr)}nav button{padding:10px 4px;font-size:12px}.container{padding:18px 12px}.hero{padding:25px 19px;min-height:300px}.hero:before{right:-7%;opacity:.45}.hero:after{background:linear-gradient(90deg,#07140bf5,#07140bb5)}.promo-strip{grid-template-columns:1fr}.grid{grid-template-columns:repeat(2,minmax(0,1fr));gap:9px}.card{padding:12px}.game-card{padding:8px}.game-art{height:135px}.game-art .emoji{font-size:58px}}
@media(max-width:390px){.grid{grid-template-columns:1fr}}

/* PREMIUM LOBBY REFRESH — versão demo */
.demo-pill{display:inline-flex;align-items:center;gap:7px;padding:8px 11px;border:1px solid #326b49;border-radius:999px;background:#10291b;color:#b9f5ce;font-size:10px;font-weight:900;letter-spacing:1px;white-space:nowrap}
.demo-pill i{width:7px;height:7px;border-radius:50%;background:#00dc80;box-shadow:0 0 10px #00dc80;display:inline-block}
.topbar{box-shadow:0 12px 35px #0005}
.hero{min-height:405px;box-shadow:inset 0 0 70px #00dc8010,0 18px 45px #0004}
.hero-content .eyebrow{display:inline-flex;padding:8px 11px;border:1px solid #e8c36b55;border-radius:999px;background:#08180dbb}
.hero h1{max-width:650px;line-height:1.02;letter-spacing:-1.8px;text-shadow:0 5px 25px #0008}
.promo,.card,.match{box-shadow:0 12px 30px #0002}
.promo{min-height:160px}
.game-card{border-radius:17px;background:linear-gradient(160deg,#11271a,#09140d);}
.game-art{height:180px;box-shadow:inset 0 -35px 40px #0005}
.game-info h3{letter-spacing:-.2px}
.game-info .tag{font-size:9px}
.status-pill{letter-spacing:.5px}
.wallet-hero{box-shadow:0 18px 42px #0004}
.wallet-balance small{font-size:15px;color:#c4e7ce;letter-spacing:2px}
.wallet-stats h3{font-size:30px;color:var(--green);margin:12px 0 4px}
.finance-disabled{border-style:dashed;background:#0b1710}
.mobile-dock{display:none}
@media(max-width:700px){
 body{padding-bottom:76px}
 .topbar{position:sticky;top:0;padding:10px 12px;gap:9px}
 .logo{font-size:19px}.logo small{font-size:8px;letter-spacing:3px}
 .topbar nav{display:none}
 .header-actions{width:100%;margin-left:0;gap:6px;justify-content:flex-end;flex-wrap:wrap}
 .demo-pill{font-size:8px;padding:7px 8px}
 .header-actions .gold-button{padding:10px 11px;font-size:10px}
 .hero{min-height:335px;padding:24px 18px;border-radius:17px}
 .hero h1{font-size:38px;max-width:340px}
 .hero:before{font-size:145px;right:-10%;top:60%;opacity:.35}
 .hero:after{background:linear-gradient(90deg,#07140bf7,#07140bc9 65%,#07140b55)}
 .game-art{height:145px}
 .mobile-dock{position:fixed;display:grid;grid-template-columns:repeat(5,1fr);left:10px;right:10px;bottom:9px;z-index:100;background:#0b1c12f2;border:1px solid #315a3d;border-radius:17px;padding:7px 5px calc(7px + env(safe-area-inset-bottom));box-shadow:0 12px 35px #000a;backdrop-filter:blur(18px)}
 .mobile-dock button{border:0;background:transparent;color:#a8c2b0;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:2px;border-radius:11px;padding:5px 2px}
 .mobile-dock button span{font-size:20px;line-height:22px}
 .mobile-dock button small{font-size:9px;font-weight:800}
 .mobile-dock button.active{background:#00dc8020;color:#00e58a}
 .wallet-stats{grid-template-columns:repeat(3,minmax(0,1fr));gap:8px}
 .wallet-stats .card{padding:10px 8px}
 .wallet-stats h3{font-size:23px}
 .wallet-stats p{font-size:10px}
}
@media(max-width:380px){.demo-pill{display:none}.header-actions{width:100%;justify-content:flex-end}.guest-shortcuts,.finance-shortcuts{flex-wrap:wrap;justify-content:flex-end}.header-balance{padding:8px}.wallet-stats{grid-template-columns:1fr 1fr}.hero h1{font-size:34px}}

/* AJUSTES DE NAVEGAÇÃO E RESPONSIVIDADE */
button:focus-visible,input:focus-visible{outline:2px solid var(--green);outline-offset:3px}
main section,.grid>*{min-width:0}
.game-info h3,.game-info p{overflow-wrap:anywhere}
@media(min-width:701px){.mobile-dock{display:none!important}body{padding-bottom:0}}
@media(max-width:700px){
 main.container{padding-bottom:26px}
 .topbar nav{display:none!important}
 .mobile-dock{display:grid!important}
 .mobile-dock button{min-width:0}
 .mobile-dock button small{white-space:nowrap}
 .account-layout{grid-template-columns:minmax(0,1fr)}
 .account-box{max-width:none}
 .wallet-hero{padding:18px}
 .wallet-actions button{flex:1 1 145px}
 .search{max-width:none}
 .game-stage{padding:12px}
 footer{padding-bottom:30px}
}
@media(max-width:420px){
 .mobile-dock{left:6px;right:6px;bottom:6px;border-radius:14px}
 .mobile-dock button span{font-size:18px}
 .mobile-dock button small{font-size:8px}
 .header-actions .gold-button{font-size:9px;padding:9px 8px}
 .finance-shortcut{font-size:8px;padding:8px 7px}
 .hero h1{font-size:clamp(30px,9vw,36px)}
 .game-art{height:125px}
 .game-info{padding-left:3px;padding-right:3px}
 .game-info h3{font-size:14px}
 .game-info p{font-size:11px}
 .game-actions{gap:5px}
 .game-actions button{padding:9px 7px;font-size:10px}
}
@media(max-width:340px){.grid{grid-template-columns:1fr}.mobile-dock{padding-left:2px;padding-right:2px}.mobile-dock button small{font-size:7px}}


/* EXPERIÊNCIA MOBILE — perfil, promoções e carteira demo */
:root{--mint:#8af5bd;--deep:#07140d}
.mobile-page-head{display:flex;align-items:flex-start;justify-content:space-between;gap:12px;margin:8px 0 20px}
.mobile-page-head h1{font-size:clamp(27px,6vw,40px);margin:5px 0;letter-spacing:-1px}
.page-kicker{font-size:10px;letter-spacing:2px;color:var(--gold);font-weight:900;text-transform:uppercase}
.panel-glow{background:radial-gradient(circle at 90% 0,#1b623b 0,#102c1b 42%,#0c1b12 100%);border:1px solid #39764e;border-radius:20px;padding:20px;box-shadow:0 15px 40px #0004}
.balance-label{color:#c1ddca;font-size:12px;font-weight:700}.balance-number{font-size:clamp(32px,8vw,46px);font-weight:1000;color:var(--mint);letter-spacing:-1px;margin:7px 0}
.quick-actions{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:10px;margin-top:17px}
.quick-actions button{min-height:48px}
.info-grid{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:10px;margin:14px 0}
.info-tile{background:#102319;border:1px solid var(--border);border-radius:14px;padding:14px;min-width:0}
.info-tile strong{display:block;color:var(--mint);font-size:21px;margin-top:7px}
.progress-track{height:9px;border-radius:20px;background:#263b2d;overflow:hidden;margin:12px 0 7px}.progress-track span{display:block;height:100%;width:25%;background:linear-gradient(90deg,#00a960,#8af5bd);border-radius:20px}
.feature-row{display:flex;align-items:center;gap:13px;padding:14px 0;border-bottom:1px solid var(--border)}.feature-row:last-child{border:0}.feature-icon{width:44px;height:44px;flex:0 0 44px;border-radius:13px;background:#1a3d28;display:grid;place-items:center;font-size:21px}
.feature-row>div:nth-child(2){flex:1;min-width:0}.feature-row p{margin:4px 0 0;font-size:12px;color:var(--muted)}
.form-card{background:var(--surface);border:1px solid var(--border);border-radius:17px;padding:17px;margin:14px 0}.form-card label{display:block;font-size:12px;font-weight:800;margin:13px 0 6px;color:#d8e9dd}.form-card input,.form-card select{width:100%;padding:14px;background:#07130d;color:#fff;border:1px solid #31583d;border-radius:10px;min-height:48px}.amount-grid{display:grid;grid-template-columns:repeat(4,minmax(0,1fr));gap:8px;margin:12px 0}.amount-chip{background:#183324;color:#e7f5eb;border:1px solid #31583d;border-radius:10px;padding:12px 4px;font-weight:900}.amount-chip.active{background:var(--green);color:#06130b;border-color:var(--green)}
.action-wide{width:100%;min-height:49px;margin-top:14px}.helper-note{font-size:11px;color:var(--muted);line-height:1.5;margin-top:12px}.warning-note{border:1px solid #806b3c;background:#2b2415;color:#f0dca9;border-radius:12px;padding:13px;font-size:12px;line-height:1.5;margin:13px 0}
.promo-tabs{display:grid;grid-template-columns:repeat(4,minmax(0,1fr));gap:7px;margin:16px 0}.promo-tabs button{background:#13291b;border:1px solid var(--border);color:#cfe2d4;border-radius:10px;padding:12px 3px;font-size:11px;font-weight:900}.promo-tabs button.active{background:var(--green);color:#06130b}
.level-card{background:linear-gradient(140deg,#3a321d,#17251a);border:1px solid #8a713d;border-radius:16px;padding:17px}.level-badge{display:inline-flex;padding:7px 11px;border-radius:20px;background:#584521;color:#ffe3a1;font-size:11px;font-weight:900}
.dock-spacer{height:12px}
@media(max-width:700px){.container{padding-top:16px}.mobile-page-head{margin-top:4px}.panel-glow{padding:17px}.promo-tabs{gap:5px}.promo-tabs button{font-size:10px;padding:11px 1px}.amount-grid{grid-template-columns:repeat(4,minmax(0,1fr))}.form-card{padding:14px}}
@media(max-width:360px){.amount-grid{grid-template-columns:repeat(2,minmax(0,1fr))}.quick-actions{grid-template-columns:1fr}.info-grid{grid-template-columns:1fr 1fr}}

/* V4 — redesign visual real, mobile-first */
:root{--bg:#07130d;--surface:#0d2116;--panel:#122d1d;--panel2:#1b3d29;--green:#16e58b;--green2:#08b96d;--gold:#edc66f;--white:#f4fff8;--muted:#a2b9aa;--border:#294d36}
body{background:radial-gradient(ellipse at 50% -15%,#17452a 0,transparent 42%),var(--bg);font-family:Inter,system-ui,-apple-system,BlinkMacSystemFont,"Segoe UI",sans-serif;letter-spacing:.05px}
.topbar{padding:12px clamp(12px,3vw,42px);background:rgba(5,17,10,.94);border-bottom:1px solid #284b34;box-shadow:0 8px 28px #0003}
.logo{font-size:clamp(19px,2vw,25px);letter-spacing:-1.2px}.logo small{font-size:8px;letter-spacing:3px}
nav button{border-radius:12px;padding:10px 13px;font-size:12px}
.container{max-width:1240px;padding:24px clamp(12px,2.5vw,30px) 38px}
.hero{min-height:340px;padding:clamp(22px,4vw,48px);border-radius:26px;background:radial-gradient(ellipse at 80% 40%,#3d9254 0,#1c5a34 25%,#10351f 58%,#09180f 100%);box-shadow:0 22px 55px #0005;border:1px solid #3b8051}
.hero:before{font-size:clamp(120px,23vw,245px);right:5%;opacity:.82}
.hero:after{background:linear-gradient(90deg,#07140bf5 0%,#07140bd9 42%,#07140b35 100%)}
.hero-content{max-width:610px}.hero h1{font-size:clamp(34px,5.2vw,62px);line-height:1.02;letter-spacing:-2px}.hero p{font-size:clamp(14px,1.5vw,17px);color:#d9eadf}
.hero-actions{gap:9px}.primary,.secondary,.gold-button{border-radius:13px;min-height:46px}.primary{background:linear-gradient(135deg,#32f2a0,#0cbd70);box-shadow:0 8px 24px #00d47726}
.notice{border-radius:14px;background:#10291b;border-color:#315c3e;font-size:12px}
.section-head{margin:28px 0 13px}.section-head h2{font-size:clamp(19px,2.2vw,25px);letter-spacing:-.5px}
.promo-strip{gap:12px}.promo{border-radius:20px;padding:22px;background:linear-gradient(130deg,#1c5936,#102b1c);box-shadow:inset 0 1px #ffffff12}.promo.gold{background:linear-gradient(130deg,#574321,#292415)}.promo strong{font-size:23px}.promo .promo-icon{font-size:48px}
.card,.form-card,.panel-glow,.level-card{border-radius:18px;box-shadow:0 10px 28px #0002}
.card{background:linear-gradient(150deg,#102519,#0b1b12);border-color:#284a34}.card:hover{transform:translateY(-2px);border-color:#35d88a}
.game-art{border-radius:14px}.game-card{border-radius:17px}.game-info button{border-radius:11px}
.mobile-page-head h1{letter-spacing:-1.4px}.panel-glow{border-radius:20px}
.mobile-dock{background:rgba(8,26,16,.96)!important;border:1px solid #315b3e!important;box-shadow:0 12px 40px #0009!important;backdrop-filter:blur(20px)}
.mobile-dock button{min-height:48px}.mobile-dock button.active{background:#16e58b1c!important;color:#31ee9b!important}
footer{border-top:1px solid #294d36;padding:28px 14px 110px;text-align:center;color:var(--muted)}
@media(max-width:700px){
 body{background:radial-gradient(ellipse at 50% -10%,#17452a 0,transparent 35%),var(--bg)}
 .topbar{position:sticky;top:0;padding:10px 12px;gap:8px;flex-wrap:nowrap;min-height:64px}
 .topbar>nav{display:none}
 .topbar .logo{font-size:18px;white-space:nowrap}.topbar .logo small{font-size:7px;letter-spacing:2px}
 .header-actions{margin-left:auto;gap:5px;flex-wrap:nowrap}.guest-shortcuts{gap:5px}.guest-shortcut{padding:9px 10px;font-size:10px;border-radius:10px}.demo-pill{display:none}
 .finance-shortcuts{gap:5px}.finance-shortcut{padding:9px 10px;font-size:9px;border-radius:10px}.header-balance{padding:7px 8px;font-size:9px}.header-balance strong{font-size:11px}
 .container{padding:13px 12px 28px}.hero{min-height:330px;padding:23px 19px;border-radius:22px;align-items:flex-end}.hero:before{font-size:155px;right:-5px;top:27%;opacity:.42}.hero:after{background:linear-gradient(0deg,#07140bf7 0%,#07140bd9 48%,#07140b20 100%)}.hero-content{max-width:100%;padding-top:95px}.hero h1{font-size:37px;line-height:1.02;letter-spacing:-1.5px;margin:10px 0}.hero p{font-size:13px;line-height:1.55}.eyebrow{font-size:9px;letter-spacing:1.8px}.hero-actions{display:grid;grid-template-columns:1fr 1fr;gap:8px;margin-top:17px}.hero-actions button{padding:12px 8px;font-size:10px;min-height:46px}
 .notice{margin:12px 0;padding:12px;font-size:11px;line-height:1.5}
 .section-head{margin:23px 2px 11px;align-items:center}.section-head h2{font-size:19px;margin:0}.promo-strip{grid-template-columns:1fr;gap:10px;margin:12px 0}.promo{padding:17px;border-radius:17px;min-height:145px}.promo strong{font-size:20px}.promo p{font-size:12px;max-width:75%}.promo .promo-icon{font-size:42px}.promo button{font-size:10px;padding:10px 14px}
 #homeFeatured{grid-template-columns:repeat(2,minmax(0,1fr));gap:9px}.game-art{height:125px}.game-art .emoji{font-size:58px}.game-info{padding:9px 4px 4px}.game-info h3{font-size:13px}.game-info p{font-size:10px;min-height:30px}.game-info button{font-size:9px;padding:10px 5px}
 #home>.grid:not(#homeFeatured){grid-template-columns:1fr;gap:9px}#home>.grid:not(#homeFeatured) .card{display:flex;align-items:center;gap:10px;flex-wrap:wrap;padding:14px}#home>.grid:not(#homeFeatured) .card h3{font-size:14px;margin:0}#home>.grid:not(#homeFeatured) .card p{font-size:11px;margin:3px 0;flex:1 1 100%}#home>.grid:not(#homeFeatured) .card button{margin-left:auto;padding:9px 11px;font-size:10px}
 .mobile-page-head{margin:5px 2px 16px}.mobile-page-head h1{font-size:32px}.mobile-page-head p{font-size:12px;margin:5px 0}.form-card{padding:15px}.info-grid{gap:8px}.info-tile{border-radius:13px;padding:12px}.quick-actions{gap:8px}.quick-actions button{min-height:47px}
 .mobile-dock{left:8px!important;right:8px!important;bottom:7px!important;border-radius:17px!important;padding:7px 5px calc(7px + env(safe-area-inset-bottom))!important}.mobile-dock button small{font-size:9px!important}.mobile-dock button span{font-size:20px!important}
 footer{padding-bottom:120px}
}
@media(max-width:380px){.topbar .logo{font-size:16px}.guest-shortcut{padding:8px 8px;font-size:9px}.finance-shortcut{padding:8px 7px;font-size:8px}.header-balance{display:none!important}.hero h1{font-size:33px}.hero-actions{grid-template-columns:1fr}.hero{min-height:350px}}

/* V5 — identidade mais vibrante e saldo sempre visível */
:root{--bg:#07110b;--surface:#102018;--panel:#162d20;--panel2:#21452e;--green:#b6ff35;--green2:#54d62b;--gold:#ffd447;--white:#f7fff1;--muted:#b4c9b5;--border:#416b36}
body{background:radial-gradient(ellipse at 12% 0%,#183d1d 0%,transparent 35%),#07110b}
.topbar{background:rgba(5,18,9,.97);border-bottom:1px solid #75bd35;box-shadow:0 10px 34px #0008}
.logo span{color:#b6ff35}
.logo small{color:#ffd447}
.primary,.guest-shortcut.register,.finance-shortcut.deposit{background:linear-gradient(120deg,#d5ff4f 0%,#7df02d 48%,#20c66a 100%);color:#10200a;box-shadow:0 6px 22px #8ce52d38}
.secondary{background:linear-gradient(135deg,#203f2a,#142b1d);border-color:#527b3b}
.gold-button{background:linear-gradient(120deg,#fff07a,#ffc52e);color:#302000}
.hero{background:radial-gradient(ellipse at 78% 35%,#a2e83d 0%,#4b9d36 20%,#1c6338 43%,#0d2c1a 72%,#09170e 100%);border:1px solid #8bdc3b;box-shadow:inset 0 0 85px #c4ff5420,0 20px 48px #0007}
.hero:after{background:linear-gradient(90deg,#07150df2 0%,#0b2115d9 52%,#0b211544 100%)}
.hero h1 span{color:#b6ff35!important}
.hero-content .eyebrow{border-color:#d5ff4f88;background:#10250dcc;color:#e5ff9b}
.promo,.card,.form-card,.panel-glow,.level-card{border-color:#355d37}
.promo{background:linear-gradient(145deg,#173b25,#102419);box-shadow:0 12px 30px #0004}
.promo.gold{background:linear-gradient(145deg,#51401b,#241f12);border-color:#a98732}
.tag,.eyebrow{color:#d1ff65}
.header-balance{display:flex!important;align-items:center;background:linear-gradient(135deg,#173d23,#102b19);border:1px solid #9be34c;color:#efffe1;box-shadow:0 0 18px #9be34c20}
.header-balance.visible{display:flex!important}
.header-balance strong{color:#c6ff54;font-size:15px}
.finance-shortcuts.visible{display:flex!important}
@media(max-width:700px){
 .topbar{min-height:unset;flex-wrap:wrap;gap:8px}
 .topbar>.logo{flex:1 0 auto}
 .header-actions{width:100%;margin:0;justify-content:flex-end;flex-wrap:nowrap}
 .finance-shortcuts.visible{display:flex!important;flex:1 1 auto;justify-content:flex-end;min-width:0;gap:5px}
 .header-balance{display:flex!important;padding:8px 9px;font-size:9px;gap:4px}
 .header-balance strong{font-size:12px}
 .finance-shortcut{padding:9px 10px;font-size:9px}
 .hero{background:radial-gradient(ellipse at 80% 25%,#8bdc38 0%,#397f34 28%,#174b2c 56%,#08180e 100%)}
}
@media(max-width:380px){
 .header-balance{display:flex!important;padding:7px 6px;font-size:8px;gap:3px}
 .header-balance strong{font-size:11px}
 .finance-shortcut{padding:8px 7px;font-size:8px}
 .finance-shortcuts.visible{gap:4px}
}

</style>
</head>
<body>
<header class="topbar">
 <div class="logo">BATEUBET <span>GREEN</span><small>PREMIUM EXPERIENCE</small></div>
 <nav>
  <button class="active" data-page="home">In\xEDcio</button>
  <button data-page="casino">Jogos</button>
  <button data-page="promotions">Promoções</button>
  <button data-page="deposit">Depósito</button>
  <button data-page="withdraw">Saque</button>
  <button data-page="account">Perfil</button>
 </nav>
 <div class="header-actions">
  <div class="guest-shortcuts" id="guestShortcuts" aria-label="Acesso à conta">
   <button class="guest-shortcut register" type="button" data-header-auth="register">Registre-se</button>
   <button class="guest-shortcut" type="button" data-header-auth="login">Login</button>
  </div>
  <div class="finance-shortcuts" id="financeShortcuts" aria-label="Atalhos da carteira" hidden>
   <div class="header-balance" id="headerBalance" aria-live="polite"><span>SALDO BRL</span><strong id="headerBalanceText">R$ 0,00</strong></div>
   <button class="finance-shortcut deposit" type="button" data-page="deposit">DEPOSITAR</button>
   <button class="finance-shortcut" type="button" data-page="withdraw">SACAR</button>
  </div>
  <span class="demo-pill"><i></i> AMBIENTE DEMO</span>
 </div>
</header>

<main class="container">
<section id="home" class="show">
 <div class="hero">
  <div class="hero-content">
   <div class="eyebrow">BateuBet Green \xB7 Experi\xEAncia Premium</div>
   <h1>A diversão ganha uma nova <span style="color:#b6ff35">energia.</span></h1>
   <p>Explore jogos gratuitos, descubra experiências originais e aproveite um ambiente vibrante feito para você curtir cada momento.</p>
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
 <div class="eyebrow">Área do usuário</div><h1>Carteira <span style="color:#00dc80">Demo</span></h1>
 <p class="muted">Painel de pontos fictícios da experiência BateuBet Green.</p>
 <div class="notice">MODO DEMONSTRATIVO — o saldo BRL mostrado no cabeçalho é um registro interno armazenado no D1, sem lastro em dinheiro, depósito confirmado ou possibilidade de saque. Nenhuma movimentação financeira real ocorre nesta versão.</div>
 <div class="wallet-hero">
  <div class="tag">SEUS PONTOS DEMONSTRATIVOS</div>
  <div class="wallet-balance"><span id="demoWalletPoints">0</span> <small>PTS</small></div>
  <p class="mobile-note">Saldo interno em BRL: <strong id="walletBalanceBRL">R$ 0,00</strong> · valor demonstrativo armazenado no D1.</p>
  <div class="mobile-note">Pontos de entretenimento sem valor financeiro e sem possibilidade de resgate.</div>
  <div class="wallet-actions"><button class="primary" data-page="casino">EXPLORAR JOGOS</button><button class="secondary" data-page="account">MINHA CONTA</button></div>
 </div>
 <div class="grid wallet-stats">
  <div class="card"><div class="tag">ATIVIDADE</div><h3 id="walletSpins">0</h3><p class="muted">Giros gratuitos realizados</p></div>
  <div class="card"><div class="tag">RECORDE</div><h3 id="walletBest">0</h3><p class="muted">Maior pontuação demonstrativa</p></div>
  <div class="card"><div class="tag">FAVORITOS</div><h3 id="walletFavorites">0</h3><p class="muted">Jogos salvos na sua lista</p></div>
 </div>
 <div class="section-head"><h2>Recursos financeiros</h2><span class="status-pill">DESATIVADOS NA DEMO</span></div>
 <div class="card finance-disabled">
  <h3>Central de depósitos e saques</h3>
  <p class="muted">Esta área está preparada visualmente para uma futura integração com uma intermediadora de pagamentos autorizada. Nesta versão demonstrativa, nenhuma operação financeira é iniciada.</p>
  <div class="finance-action-message" id="financeActionMessage" aria-live="polite">
   <strong>Área financeira em modo de demonstração</strong>
   Os atalhos DEPOSITAR e SACAR apenas apresentam esta central. Não informe dados bancários, não há cobrança PIX e nenhum valor é recebido ou transferido.
  </div>
  <p class="mobile-note">Status: integração de pagamentos não configurada. O saldo interno é apenas um registro demonstrativo; depósitos e saques reais ainda não estão disponíveis.</p>
 </div>
</section>
<section id="account">
 <div class="eyebrow">\xC1rea do usu\xE1rio</div><h1>Minha <span style="color:#00dc80">conta</span></h1>
 <div class="notice">Perfil demonstrativo salvo somente neste navegador. N\xE3o informe dados pessoais, senhas ou documentos reais.</div>
 <div id="accountContent"></div>
</section>

<section id="deposit">
 <div class="mobile-page-head"><div><div class="page-kicker">Carteira Green · demonstração</div><h1>Depositar</h1><p class="muted">Conheça o fluxo visual de depósito por PIX.</p></div><span class="status-pill">DEMO</span></div>
 <div class="panel-glow"><div class="balance-label">SALDO DEMONSTRATIVO</div><div class="balance-number" id="depositDemoBalance">R$ 0,00</div><div class="helper-note">Este valor é apenas um registro interno de demonstração, sem lastro financeiro.</div></div>
 <div class="form-card"><h2>Adicionar saldo (teste visual)</h2><p class="muted">Selecione um valor ilustrativo:</p>
  <div class="amount-grid"><button class="amount-chip" data-demo-amount="20">R$ 20</button><button class="amount-chip" data-demo-amount="50">R$ 50</button><button class="amount-chip" data-demo-amount="100">R$ 100</button><button class="amount-chip" data-demo-amount="200">R$ 200</button></div>
  <label for="demoDepositAmount">Outro valor (apenas visual)</label><input id="demoDepositAmount" type="number" min="1" max="10000" step="1" placeholder="Digite um valor de teste">
  <button class="primary action-wide" id="demoDepositSubmit">SIMULAR TELA DE DEPÓSITO</button><p class="helper-note" id="demoDepositMessage" aria-live="polite">Nenhum PIX será gerado. Nenhum pagamento será solicitado ou confirmado.</p>
 </div>
 <div class="warning-note">Atenção: esta versão não gera QR Code, copia e cola PIX, cobrança ou comprovante. Não informe chave PIX, dados bancários ou dados pessoais reais.</div>
 <div class="form-card"><h3>Histórico demonstrativo</h3><div class="empty-state">Nenhuma operação de depósito foi registrada. O botão acima apenas demonstra a interface.</div></div>
</section>
<section id="withdraw">
 <div class="mobile-page-head"><div><div class="page-kicker">Carteira Green · demonstração</div><h1>Solicitar saque</h1><p class="muted">Visualização do fluxo de retirada.</p></div><span class="status-pill">DEMO</span></div>
 <div class="panel-glow"><div class="balance-label">SALDO DEMONSTRATIVO</div><div class="balance-number" id="withdrawDemoBalance">R$ 0,00</div><div class="helper-note">Não representa dinheiro disponível nem valor sacável.</div></div>
 <div class="form-card"><h2>Dados ilustrativos</h2>
  <label for="demoPixType">Tipo de chave PIX</label><select id="demoPixType"><option value="cpf">CPF (exemplo)</option><option value="phone">Telefone (exemplo)</option><option value="email">E-mail (exemplo)</option><option value="random">Chave aleatória (exemplo)</option></select>
  <label for="demoPixKey">Chave fictícia para visualização</label><input id="demoPixKey" type="text" maxlength="40" placeholder="Use somente: chave-teste">
  <label for="demoWithdrawAmount">Valor de teste (R$)</label><input id="demoWithdrawAmount" type="number" min="1" max="10000" step="1" placeholder="Ex.: 50">
  <button class="primary action-wide" id="demoWithdrawSubmit">VISUALIZAR SOLICITAÇÃO</button><p class="helper-note" id="demoWithdrawMessage" aria-live="polite">Os campos não são enviados ao servidor nem usados para transferência.</p>
 </div>
 <div class="warning-note">Não digite seu CPF, telefone, e-mail ou chave PIX verdadeira. Nenhum saque, transferência ou solicitação financeira será criada nesta demonstração.</div>
 <div class="form-card"><h3>Histórico de saques</h3><div class="empty-state">Nenhuma solicitação demonstrativa registrada.</div></div>
</section>
<section id="promotions">
 <div class="mobile-page-head"><div><div class="page-kicker">Vantagens Green</div><h1>Promoções</h1><p class="muted">Área de benefícios demonstrativos.</p></div><span class="status-pill">EM TESTE</span></div>
 <div class="promo-tabs"><button class="active" data-promo-tab="rebate">Rebate</button><button data-promo-tab="vip">VIP</button><button data-promo-tab="history">Histórico</button><button data-promo-tab="events">Eventos</button></div>
 <div id="promoPanel">
  <div class="panel-glow"><div class="page-kicker">Cashback demonstrativo</div><h2>Rebate</h2><p>Espaço visual para apresentar cashback conforme regras futuras e elegibilidade verificável.</p><div class="info-grid"><div class="info-tile"><span class="muted">Disponível</span><strong>R$ 0,00</strong></div><div class="info-tile"><span class="muted">Status</span><strong style="font-size:15px">Não ativo</strong></div></div><p class="helper-note">Não há cálculo de perdas, crédito de bônus ou resgate nesta versão.</p></div>
 </div>
</section>
<section id="referral">
 <div class="mobile-page-head"><div><div class="page-kicker">Eventos · comunidade</div><h1>Indicação</h1><p class="muted">Compartilhe o endereço da experiência demonstrativa.</p></div></div>
 <div class="form-card"><div class="feature-icon">↗</div><h2>Convide seus amigos</h2><p class="muted">O compartilhamento abaixo não possui rastreamento de indicação nem gera bônus.</p><label for="referralUrl">Endereço desta página</label><input id="referralUrl" readonly><button class="primary action-wide" id="copyReferral">COPIAR LINK</button><button class="secondary action-wide" id="shareReferral">COMPARTILHAR</button><p class="helper-note" id="referralMessage" aria-live="polite">Programa de indicação ainda não ativado.</p></div>
</section>
<section id="agents">
 <div class="mobile-page-head"><div><div class="page-kicker">Eventos · parceiros</div><h1>Programa de agente</h1><p class="muted">Estrutura visual dos níveis de indicação.</p></div></div>
 <div class="grid"><div class="level-card"><span class="level-badge">AGENTE 1</span><h2>Primeiro nível</h2><p class="muted">Requisitos e recompensas a configurar.</p><div class="progress-track"><span style="width:0%"></span></div><strong>Critérios: a definir</strong></div><div class="level-card"><span class="level-badge">AGENTE 2</span><h2>Segundo nível</h2><p class="muted">Requisitos e recompensas a configurar.</p><div class="progress-track"><span style="width:0%"></span></div><strong>Critérios: a definir</strong></div><div class="level-card"><span class="level-badge">AGENTE 3</span><h2>Terceiro nível</h2><p class="muted">Requisitos e recompensas a configurar.</p><div class="progress-track"><span style="width:0%"></span></div><strong>Critérios: a definir</strong></div></div>
 <div class="warning-note">As metas, quantidades de indicações e valores de recompensa não foram informados e, por isso, não foram inventados. Nenhum bônus de agente está ativo.</div>
</section>
<section id="support">
 <div class="mobile-page-head"><div><div class="page-kicker">Central de ajuda</div><h1>Suporte</h1><p class="muted">Informações de atendimento.</p></div></div>
 <div class="form-card"><div class="feature-icon">?</div><h2>Como podemos ajudar?</h2><p class="muted">O canal oficial de atendimento ainda não foi configurado.</p><div class="warning-note">Não há WhatsApp, e-mail ou chat de suporte cadastrado nesta versão. Não compartilhe senhas, documentos ou dados financeiros.</div></div>
</section>

</main>
<nav class="mobile-dock" aria-label="Navegação rápida">
 <button class="active" data-page="home"><span>⌂</span><small>Início</small></button>
 <button data-page="promotions"><span>✦</span><small>Promoções</small></button>
 <button data-page="deposit"><span>＋</span><small>Depositar</small></button>
 <button data-page="withdraw"><span>↗</span><small>Sacar</small></button>
 <button data-page="account"><span>●</span><small>Perfil</small></button>
</nav>
<footer><div class="logo">BATEUBET <span>GREEN</span></div><p>Premium Experience \xB7 2026</p><p><button class="secondary" data-page="support">SUPORTE</button></p><p class="mobile-note">Ambiente demonstrativo sem apostas ou movimenta\xE7\xE3o financeira.</p></footer>

<script>
function normalizeBrazilPhone(value){
 var digits=String(value||'').replace(/[^0-9]/g,'');
 if((digits.length===12||digits.length===13)&&digits.indexOf('55')===0)digits=digits.slice(2);
 return digits;
}
function showPage(id, accountMode){
 var page=document.getElementById(id);
 if(!page || !page.matches('main section'))return;
 document.querySelectorAll('main section').forEach(function(s){s.classList.remove('show')});
 page.classList.add('show');
 document.querySelectorAll('[data-page]').forEach(function(b){
  var active=b.getAttribute('data-page')===id;
  b.classList.toggle('active',active);
  if(b.hasAttribute('aria-current'))b.removeAttribute('aria-current');
  if(active)b.setAttribute('aria-current','page');
 });
 if(id==='account')renderAccount(accountMode);
 if(id==='wallet')renderWallet();
 if(id==='deposit'||id==='withdraw')refreshDemoBalances();
 if(id==='referral')setupReferral();
 window.scrollTo({top:0,behavior:'auto'});
}
document.addEventListener('click',function(e){
 var target=e.target;
 if(!target || !target.closest)return;
 var headerAuth=target.closest('[data-header-auth]');
 if(headerAuth){
  var authMode=headerAuth.getAttribute('data-header-auth');
  showPage('account',authMode);
  return;
 }
 var promoTab=target.closest('[data-promo-tab]');
 if(promoTab){renderPromoTab(promoTab.getAttribute('data-promo-tab'));return;}
 var eventLink=target.closest('[data-event-page]');
 if(eventLink){showPage(eventLink.getAttribute('data-event-page'));return;}
 var o=target.closest('[data-open]');
 if(o){showPage('casino');openGame(o.getAttribute('data-open'));return;}
 var c=target.closest('[data-category]');
 if(c){showPage('casino');setFilter(c.getAttribute('data-category'));return;}
 var p=target.closest('[data-page]');
 if(p)showPage(p.getAttribute('data-page'));
});


function refreshDemoBalances(){
 fetch('/api/wallet',{credentials:'same-origin'}).then(function(r){return r.ok?r.json():null}).then(function(d){var v=d&&d.authenticated?formatBRLFromCents(d.balanceCents):'R$ 0,00';['depositDemoBalance','withdrawDemoBalance'].forEach(function(id){var n=document.getElementById(id);if(n)n.textContent=v;});}).catch(function(){});
}
function renderPromoTab(tab){
 document.querySelectorAll('[data-promo-tab]').forEach(function(b){b.classList.toggle('active',b.getAttribute('data-promo-tab')===tab)});
 var panel=document.getElementById('promoPanel');if(!panel)return;
 var views={
  rebate:'<div class="panel-glow"><div class="page-kicker">Cashback demonstrativo</div><h2>Rebate</h2><p>Espaço visual para apresentar cashback conforme regras futuras e elegibilidade verificável.</p><div class="info-grid"><div class="info-tile"><span class="muted">Disponível</span><strong>R$ 0,00</strong></div><div class="info-tile"><span class="muted">Status</span><strong style="font-size:15px">Não ativo</strong></div></div><p class="helper-note">Não há cálculo de perdas, crédito de bônus ou resgate nesta versão.</p></div>',
  vip:'<div class="level-card"><span class="level-badge">NÍVEL VIP · DEMO</span><h2>Green Bronze</h2><p class="muted">Exibição ilustrativa do progresso VIP.</p><div class="progress-track"><span style="width:25%"></span></div><strong>Próximo nível: critérios a configurar</strong><p class="helper-note">A barra é ilustrativa. Pontuação, metas e benefícios oficiais ainda não foram definidos.</p></div>',
  history:'<div class="form-card"><h2>Histórico de bônus</h2><div class="empty-state">Nenhum bônus demonstrativo foi coletado.</div><p class="helper-note">Esta lista será conectada às regras de bônus quando forem definidas.</p></div>',
  events:'<div class="form-card"><h2>Eventos e oportunidades</h2><div class="feature-row"><div class="feature-icon">↗</div><div><strong>Indicação</strong><p>Compartilhamento sem rastreamento ou recompensa ativa.</p></div><button class="secondary" data-event-page="referral">ABRIR</button></div><div class="feature-row"><div class="feature-icon">♛</div><div><strong>Programa de agente</strong><p>Níveis 1, 2 e 3 com regras a configurar.</p></div><button class="secondary" data-event-page="agents">ABRIR</button></div></div>'
 };
 panel.innerHTML=views[tab]||views.rebate;
}
function setupReferral(){var field=document.getElementById('referralUrl');if(field)field.value=location.origin+location.pathname;}
document.addEventListener('click',function(e){
 var amount=e.target.closest('[data-demo-amount]');if(amount){document.querySelectorAll('[data-demo-amount]').forEach(function(b){b.classList.remove('active')});amount.classList.add('active');var input=document.getElementById('demoDepositAmount');if(input)input.value=amount.getAttribute('data-demo-amount');}
 if(e.target.closest('#demoDepositSubmit')){var amountValue=Number(document.getElementById('demoDepositAmount').value);var msg=document.getElementById('demoDepositMessage');msg.textContent=amountValue>0&&amountValue<=10000?'Demonstração visual concluída. Nenhum PIX foi criado, nenhum pagamento foi iniciado e o saldo não foi alterado.':'Informe um valor de teste entre R$ 1 e R$ 10.000.';}
 if(e.target.closest('#demoWithdrawSubmit')){var key=document.getElementById('demoPixKey').value.trim(),val=Number(document.getElementById('demoWithdrawAmount').value),m=document.getElementById('demoWithdrawMessage');m.textContent=key==='chave-teste'&&val>0&&val<=10000?'Visualização concluída. Nenhum dado foi enviado, nenhuma solicitação foi criada e nenhum saque foi realizado.':'Para testar a tela, use somente a chave fictícia "chave-teste" e um valor entre R$ 1 e R$ 10.000.';}
 if(e.target.closest('#copyReferral')){var f=document.getElementById('referralUrl'),m=document.getElementById('referralMessage');if(f){f.select();try{document.execCommand('copy');m.textContent='Endereço copiado. O programa de indicação ainda não rastreia convites.';}catch(err){m.textContent='Selecione e copie o endereço manualmente.';}}}
 if(e.target.closest('#shareReferral')){var u=encodeURIComponent((document.getElementById('referralUrl')||{}).value||location.href);window.open('https://wa.me/?text='+u,'_blank','noopener');}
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


/* Carteira: saldo BRL interno de demonstração consultado no D1. */
async function renderWallet() {
 var points = document.getElementById('demoWalletPoints');
 var spins = document.getElementById('walletSpins');
 var best = document.getElementById('walletBest');
 var fav = document.getElementById('walletFavorites');
 var balanceNode = document.getElementById('walletBalanceBRL');
 if (points) points.textContent = Number(demoScore || 0).toLocaleString('pt-BR');
 if (spins) spins.textContent = Number(totalSpins || 0).toLocaleString('pt-BR');
 if (best) best.textContent = Number(bestScore || 0).toLocaleString('pt-BR');
 if (fav) fav.textContent = Number(favorites.length || 0).toLocaleString('pt-BR');
 try {
  var response = await fetch('/api/wallet', {method:'GET',credentials:'same-origin'});
  if (!response.ok) throw new Error('Saldo indisponível');
  var data = await response.json();
  if (!data.authenticated) throw new Error('Entre na sua conta');
  if (balanceNode) balanceNode.textContent = formatBRLFromCents(data.balanceCents);
  setHeaderAuthState(true, Number(data.balanceCents));
 } catch (e) {
  if (balanceNode) balanceNode.textContent = 'Indisponível';
 }
}

/* Visitantes veem cadastro/login; contas autenticadas veem carteira e saldo D1. */
function setHeaderAuthState(authenticated, balanceCents) {
 var shortcuts = document.getElementById('financeShortcuts');
 var guests = document.getElementById('guestShortcuts');
 var balance = document.getElementById('headerBalance');
 if (shortcuts) {
  shortcuts.hidden = !authenticated;
  shortcuts.classList.toggle('visible', Boolean(authenticated));
 }
 if (guests) guests.hidden = Boolean(authenticated);
 if (balance) balance.classList.toggle('visible', Boolean(authenticated));
 if (authenticated && Number.isInteger(Number(balanceCents))) {
  var balanceText = document.getElementById('headerBalanceText');
  if (balanceText) balanceText.textContent = formatBRLFromCents(balanceCents);
 }
}
function formatBRLFromCents(cents) {
 return (Number(cents || 0) / 100).toLocaleString('pt-BR', {style:'currency',currency:'BRL'});
}
async function refreshHeaderBalance() {
 try {
  var response = await fetch('/api/wallet', {method:'GET',credentials:'same-origin'});
  if (!response.ok) throw new Error('Saldo indisponível');
  var data = await response.json();
  if (data.authenticated && Number.isInteger(Number(data.balanceCents))) {
   setHeaderAuthState(true, Number(data.balanceCents));
  } else {
   setHeaderAuthState(false);
  }
 } catch (e) {
  var balanceText = document.getElementById('headerBalanceText');
  if (balanceText) balanceText.textContent = 'Indisponível';
 }
}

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
  setHeaderAuthState(Boolean(data.authenticated && data.user));

  if (data.authenticated && data.user) {
   await refreshHeaderBalance();
   var user = data.user;

   root.innerHTML =
    '<div class="panel-glow"><div class="profile-avatar">\u{1F464}</div><span class="status-pill">PERFIL DEMONSTRATIVO</span><h2>Olá, ' + escapeText(user.nickname) + '</h2><p class="muted">ID da conta: ' + escapeText(String(user.id||'').slice(-8)) + ' · Sua área pessoal BateuBet Green.</p><div class="info-grid"><div class="info-tile"><span class="muted">Saldo demo</span><strong id="profileBalanceBRL">R$ 0,00</strong></div><div class="info-tile"><span class="muted">Pontos demo</span><strong>' + Number(demoScore).toLocaleString('pt-BR') + '</strong></div><div class="info-tile"><span class="muted">Bônus hoje</span><strong>R$ 0,00</strong></div></div><div class="quick-actions"><button class="primary" data-page="deposit">＋ DEPOSITAR</button><button class="secondary" data-page="withdraw">↗ SACAR</button></div></div>' +
    '<div class="section-head"><h2>Seu programa VIP</h2><span class="status-pill">BRONZE · DEMO</span></div><div class="form-card"><div class="progress-track"><span style="width:25%"></span></div><p class="muted">Progresso ilustrativo. Regras e metas de promoção ainda serão configuradas.</p><button class="secondary" data-page="promotions">VER BENEFÍCIOS</button></div>' +
    '<div class="form-card"><h3>Atalhos da sua conta</h3><div class="feature-row"><div class="feature-icon">◈</div><div><strong>Carteira</strong><p>Saldo e pontos demonstrativos.</p></div><button class="secondary" data-page="wallet">ABRIR</button></div><div class="feature-row"><div class="feature-icon">✦</div><div><strong>Promoções</strong><p>Rebate, VIP e histórico de bônus.</p></div><button class="secondary" data-page="promotions">ABRIR</button></div><div class="feature-row"><div class="feature-icon">↗</div><div><strong>Indicação e agentes</strong><p>Compartilhamento e níveis em configuração.</p></div><button class="secondary" data-page="promotions">ABRIR</button></div><div class="feature-row"><div class="feature-icon">?</div><div><strong>Suporte</strong><p>Canal oficial ainda não configurado.</p></div><button class="secondary" data-page="support">ABRIR</button></div><button class="secondary action-wide" id="demoLogout">SAIR DA CONTA</button></div>';

   fetch('/api/wallet',{credentials:'same-origin'}).then(function(r){return r.ok?r.json():null}).then(function(w){var n=document.getElementById('profileBalanceBRL');if(n&&w&&w.authenticated)n.textContent=formatBRLFromCents(w.balanceCents);}).catch(function(){});

   document.getElementById('demoLogout').addEventListener('click', async function () {
    try {
     await fetch('/api/logout', {
      method: 'POST',
      credentials: 'same-origin'
     });
     setHeaderAuthState(false);
     renderAccount('login');
    } catch (e) {
     alert('Não foi possível sair. Tente novamente.');
    }
   });

   return;
  }
 } catch (e) {
  setHeaderAuthState(false);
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
   '<input class="form-input" id="demoPhone" type="tel" maxlength="20" placeholder="Ex.: (35) 99999-0000 ou +55 35 99999-0000">' +
   '<label for="demoPassword">Senha de teste</label>' +
   '<input class="form-input" id="demoPassword" type="password" maxlength="128" inputmode="numeric" pattern="[0-9]*" placeholder="Mínimo de 6 números">' +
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
  var phone = normalizeBrazilPhone(document.getElementById('demoPhone').value);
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
   if (/[\\u0000-\\u001F\\u007F]/.test(body.nickname)) {
    msg.textContent = 'Remova caracteres de controle do apelido.';
    return;
   }
  }

  if (! /^[0-9]{10,11}$/.test(phone)) {
   msg.textContent = 'Informe um telefone de teste brasileiro com DDD e 10 ou 11 dígitos. O código +55 também é aceito.';
   return;
  }

  if (!/^[0-9]{6,128}$/.test(password)) {
   msg.textContent = 'A senha de teste precisa ter pelo menos 6 números.';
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

setHeaderAuthState(false);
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
    iterations: 100000,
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
    if (/[\u0000-\u001F\u007F]/.test(nickname)) {
      return jsonResponse({ error: "Remova caracteres de controle do apelido." }, 400);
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
    var sessionToken = randomToken(32);
    var sessionId = await sha256(sessionToken);
    var expires = new Date(Date.now() + 7 * 24 * 60 * 60 * 1e3).toISOString();
    try {
      // D1 batch executa as duas inserções em uma única transação.
      // Assim, não fica usuário criado sem a respectiva sessão.
      await db.batch([
        db.prepare(
          "INSERT INTO users (id, nickname, phone, password_hash, password_salt) VALUES (?, ?, ?, ?, ?)"
        ).bind(userId, nickname, phone, hash, salt),
        db.prepare(
          "INSERT INTO sessions (id, user_id, expires_at) VALUES (?, ?, ?)"
        ).bind(sessionId, userId, expires)
      ]);
    } catch (e) {
      var errorMessage = String(e && e.message ? e.message : e).toLowerCase();
      if (errorMessage.includes("unique constraint") || errorMessage.includes("constraint failed")) {
        return jsonResponse({ error: "Não foi possível criar a conta. Verifique se o telefone já está cadastrado." }, 409);
      }
      throw e;
    }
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
    if (!/^[0-9]{10,11}$/.test(loginPhone) || !/^[0-9]{6,128}$/.test(loginPassword)) {
      return jsonResponse({ error: "Telefone ou senha incorretos." }, 401);
    }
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
    await db.prepare(
      "CREATE TABLE IF NOT EXISTS wallet_balances (user_id TEXT PRIMARY KEY, balance_cents INTEGER NOT NULL DEFAULT 0 CHECK (balance_cents >= 0), updated_at TEXT NOT NULL DEFAULT CURRENT_TIMESTAMP, FOREIGN KEY (user_id) REFERENCES users(id) ON DELETE CASCADE)"
    ).run();
    await db.prepare(
      "INSERT OR IGNORE INTO wallet_balances (user_id, balance_cents) VALUES (?, 0)"
    ).bind(walletUser.id).run();
    var walletBalance = await db.prepare(
      "SELECT balance_cents, updated_at FROM wallet_balances WHERE user_id = ?"
    ).bind(walletUser.id).first();
    return jsonResponse({
      authenticated: true,
      currency: "BRL",
      balanceCents: Number(walletBalance && walletBalance.balance_cents || 0),
      updatedAt: walletBalance && walletBalance.updated_at || null,
      ledgerType: "demo_internal",
      realMoney: false,
      depositsEnabled: false,
      withdrawalsEnabled: false,
      message: "Saldo interno demonstrativo armazenado no D1; não representa dinheiro depositado ou disponível para saque."
    });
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
        edition: "premium-lobby-5-4-demo",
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
