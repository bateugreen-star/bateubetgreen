const HTML = `<!DOCTYPE html>
<html lang="pt-BR">
<head>
<meta charset="UTF-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>BateuBet Green</title>
<style>
:root{--green:#00d477;--bg:#07110d;--panel:#101d17;--muted:#9aada2}
*{box-sizing:border-box}
body{margin:0;background:var(--bg);color:#fff;font-family:Arial,sans-serif}
header{background:#0b1811;border-bottom:1px solid #1b3828;padding:16px 5%;display:flex;justify-content:space-between;align-items:center;gap:12px;flex-wrap:wrap}
.logo{font-size:24px;font-weight:900;color:var(--green)}
nav{display:flex;gap:8px;flex-wrap:wrap}
button{cursor:pointer;border:0;border-radius:8px;padding:11px 15px;font-weight:bold}
nav button{background:#17271e;color:white}
nav button:hover,.active{background:var(--green)!important;color:#06130c!important}
main{max-width:1150px;margin:auto;padding:24px 16px}
section{display:none}
section.show{display:block}
.hero{background:linear-gradient(120deg,#123b27,#07110d);padding:40px 25px;border:1px solid #24543a;border-radius:18px;margin-bottom:22px}
.hero h1{font-size:36px;margin:0 0 12px}
.green{color:var(--green)}
.muted{color:var(--muted)}
.grid{display:grid;grid-template-columns:repeat(auto-fit,minmax(210px,1fr));gap:14px}
.card{background:var(--panel);border:1px solid #203b2b;border-radius:13px;padding:17px}
.card h3{margin:5px 0 10px}
.tag{color:var(--green);font-size:12px;font-weight:bold}
.action{background:var(--green);color:#06130c;margin-top:10px}
.odds{display:flex;gap:8px;margin-top:14px}
.odds span{background:#203b2b;padding:10px;border-radius:7px;flex:1;text-align:center}
input{width:100%;padding:13px;margin:7px 0;background:#09140e;color:white;border:1px solid #345340;border-radius:8px}
footer{text-align:center;color:var(--muted);padding:30px;border-top:1px solid #203b2b;margin-top:35px}
.notice{background:#19291f;padding:13px;border-radius:9px;color:#c5d8cb;margin:15px 0}
</style>
</head>
<body>
<header>
<div class="logo">⚽ BATEUBET <span class="green">GREEN</span></div>
<nav>
<button class="active" onclick="showPage('home',this)">Início</button>
<button onclick="showPage('sports',this)">Esportes</button>
<button onclick="showPage('live',this)">Ao vivo</button>
<button onclick="showPage('casino',this)">Cassino PG</button>
<button onclick="showPage('account',this)">Minha conta</button>
</nav>
</header>
<main>
<section id="home" class="show">
<div class="hero">
<div class="tag">PLATAFORMA DEMONSTRATIVA</div>
<h1>Bem-vindo à <span class="green">BateuBet Green</span></h1>
<p>Esportes, entretenimento e uma experiência moderna em um só lugar.</p>
<button class="action" onclick="showPage('sports')">Explorar esportes</button>
</div>
<div class="notice">DEMO: esta plataforma é apenas uma demonstração. Não recebe apostas nem movimenta dinheiro real.</div>
<h2>Destaques</h2>
<div class="grid">
<div class="card"><div class="tag">ESPORTES</div><h3>Central esportiva</h3><p class="muted">Consulte partidas e exemplos de cotações demonstrativas.</p></div>
<div class="card"><div class="tag">CASSINO</div><h3>Catálogo PG Soft</h3><p class="muted">Explore títulos apresentados em formato de catálogo.</p></div>
<div class="card"><div class="tag">EXPERIÊNCIA</div><h3>Área do usuário</h3><p class="muted">Conheça a interface de demonstração.</p></div>
</div>
</section>
<section id="sports">
<h2>⚽ Central de esportes</h2>
<p class="muted">Exemplos ilustrativos. Não representam odds ou partidas em tempo real.</p>
<div id="sportsList" class="grid"></div>
</section>
<section id="live">
<h2>🔴 Jogos ao vivo</h2>
<div class="notice">Demonstração: a conexão com um fornecedor de dados esportivos ainda não está configurada.</div>
<div class="card"><h3>Central ao vivo</h3><p class="muted">Aqui poderão aparecer partidas e estatísticas após integração autorizada.</p></div>
</section>
<section id="casino">
<h2>🎰 Catálogo PG Soft</h2>
<p class="muted">Catálogo visual demonstrativo. Os jogos originais dependem de integração autorizada com fornecedor.</p>
<div id="gamesList" class="grid"></div>
</section>
<section id="account">
<h2>Minha conta</h2>
<div class="card">
<p class="muted">Área ilustrativa, sem criação de conta real.</p>
<label>Nome demonstrativo</label><input placeholder="Digite um nome fictício">
<label>E-mail de exemplo</label><input type="email" placeholder="exemplo@email.com">
<button class="action" onclick="alert('Demonstração: nenhum cadastro foi realizado.')">Testar interface</button>
</div>
</section>
<section id="admin">
<h2>Painel administrativo demonstrativo</h2>
<div class="notice">Área visual de demonstração. Não possui autenticação nem controles operacionais.</div>
<div class="card"><h3>Status do projeto</h3><p class="green">Interface demonstrativa ativa</p><p class="muted">Sem pagamentos, apostas ou dados financeiros.</p></div>
</section>
</main>
<footer>BateuBet Green · Projeto demonstrativo · 2026</footer>
<script>function showPage(id,btn){
 document.querySelectorAll('main section').forEach(s=>s.classList.remove('show'));
 document.getElementById(id).classList.add('show');
 document.querySelectorAll('nav button').forEach(b=>b.classList.remove('active'));
 if(btn)btn.classList.add('active');
 window.scrollTo(0,0);
}
const matches=[
 {league:'Brasileirão · Exemplo',home:'Santos',away:'Palmeiras',odds:['2.40','3.20','2.70']},
 {league:'Premier League · Exemplo',home:'Arsenal',away:'Liverpool',odds:['2.10','3.40','3.00']},
 {league:'La Liga · Exemplo',home:'Real Madrid',away:'Barcelona',odds:['2.20','3.50','2.80']},
 {league:'Champions · Exemplo',home:'Bayern',away:'PSG',odds:['2.00','3.60','3.10']}
];
document.getElementById('sportsList').innerHTML=matches.map(m=>`
 <div class="card">
  <div class="tag">${m.league}</div>
  <h3>${m.home} × ${m.away}</h3>
  <p class="muted">Cotações fictícias para visualização</p>
  <div class="odds">
   <span>1<br><b>${m.odds[0]}</b></span>
   <span>X<br><b>${m.odds[1]}</b></span>
   <span>2<br><b>${m.odds[2]}</b></span>
  </div>
 </div>
`).join('');
const games=[
'Fortune Tiger','Fortune Ox','Fortune Rabbit','Fortune Mouse',
'Fortune Dragon','Fortune Snake','Fortune Horse','Fortune Panda',
'Fortune Gods','Dragon Hatch','Dragon Tiger Luck','Double Fortune',
'Lucky Neko','Ways of the Qilin','Wild Bandito','Treasures of Aztec',
'Ganesha Gold','Mahjong Ways','Mahjong Ways 2','Candy Burst',
'Caishen Wins','Prosperity Fortune Tree','Gem Saviour','Gem Saviour Sword',
'Medusa','The Great Icescape','Bikini Paradise','Dreams of Macau',
'Rise of Apollo','Queen of Bounty','Cocktail Nights'
];
document.getElementById('gamesList').innerHTML=games.map((g,i)=>`
 <div class="card">
  <div class="tag">PG SOFT · CATÁLOGO</div>
  <h3>🎮 ${g}</h3>
  <p class="muted">Título apresentado para fins demonstrativos.</p>
  <button class="action" onclick="alert('Este título é apenas uma referência de catálogo. Jogo não integrado.')">Ver demonstração</button>
 </div>
`).join('');</script>
</body>
</html>`;

export default {
 async fetch(request) {
  const url = new URL(request.url);

  if (url.pathname === "/" || url.pathname === "/index.html") {
   return new Response(HTML, {
    headers: {
     "content-type": "text/html;charset=UTF-8",
     "cache-control": "no-store"
    }
   });
  }

  if (url.pathname === "/api/status") {
   return Response.json({
    status: "demo",
    platform: "BateuBet Green",
    realMoney: false
   });
  }

  return new Response("BateuBet Green - Página não encontrada", {
   status: 404,
   headers: {"content-type":"text/plain;charset=UTF-8"}
  });
 }
};