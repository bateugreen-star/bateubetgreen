const HTML = `<!DOCTYPE html>
<html lang="pt-BR">
<head>
<meta charset="UTF-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>BateuBet Green</title>
<style>
*{box-sizing:border-box}
body{margin:0;background:#07110d;color:white;font-family:Arial,sans-serif}
header{padding:20px;background:#0d1d14;border-bottom:1px solid #24543a;display:flex;justify-content:space-between;align-items:center;flex-wrap:wrap}
.logo{font-size:24px;font-weight:bold;color:#00d477}
nav{display:flex;gap:7px;flex-wrap:wrap}
button{border:0;border-radius:8px;padding:12px;cursor:pointer;font-weight:bold}
nav button{background:#20372a;color:white}
.active,.action{background:#00d477;color:#07110d}
main{max-width:1100px;margin:auto;padding:22px 15px}
section{display:none}
section.show{display:block}
.hero,.card{background:#102219;border:1px solid #254a34;border-radius:14px;padding:22px;margin-bottom:15px}
.hero{background:linear-gradient(120deg,#17452d,#07110d);padding:38px}
h1{font-size:36px}
.green{color:#00d477}
.muted{color:#a9bdb0}
.grid{display:grid;grid-template-columns:repeat(auto-fit,minmax(220px,1fr));gap:14px}
.tag{color:#00d477;font-size:12px;font-weight:bold}
.odds{display:flex;gap:8px}
.odds span{background:#243e2d;padding:12px;border-radius:7px;flex:1;text-align:center}
input{width:100%;padding:12px;margin:8px 0;background:#07110d;border:1px solid #42614c;color:white;border-radius:7px}
.notice{background:#1b3022;padding:14px;border-radius:9px;color:#c7d9cc}
footer{text-align:center;color:#9aada2;padding:30px}
</style>
</head>
<body>
<header>
<div class="logo">BATEUBET <span class="green">GREEN</span></div>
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
<p>Esportes e entretenimento em uma experiência moderna.</p>
<button class="action" onclick="showPage('sports')">Explorar esportes</button>
</div>
<div class="notice">Esta é uma demonstração. Não aceita apostas nem movimenta dinheiro real.</div>
<div class="grid">
<div class="card"><h3>⚽ Esportes</h3><p class="muted">Central esportiva demonstrativa.</p></div>
<div class="card"><h3>🎰 Cassino PG</h3><p class="muted">Catálogo visual de jogos.</p></div>
<div class="card"><h3>👤 Minha conta</h3><p class="muted">Interface de demonstração.</p></div>
</div>
</section>
<section id="sports">
<h2>⚽ Central de esportes</h2>
<p class="muted">Partidas e cotações fictícias, apenas para demonstração.</p>
<div id="sportsList" class="grid"></div>
</section>
<section id="live">
<h2>🔴 Ao vivo</h2>
<div class="notice">A conexão com um fornecedor de dados esportivos ainda não foi configurada.</div>
</section>
<section id="casino">
<h2>🎰 Catálogo PG Soft</h2>
<p class="muted">Catálogo demonstrativo. Jogos originais dependem de integração autorizada.</p>
<div id="gamesList" class="grid"></div>
</section>
<section id="account">
<h2>Minha conta</h2>
<div class="card">
<p class="muted">Interface ilustrativa, sem cadastro real.</p>
<input placeholder="Nome fictício">
<input type="email" placeholder="E-mail de exemplo">
<button class="action" onclick="alert('Demonstração: nenhum cadastro foi realizado.')">Testar interface</button>
</div>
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

document.getElementById('sportsList').innerHTML = matches.map(m =>
  '<div class="card">' +
  '<div class="tag">' + m.league + '</div>' +
  '<h3>' + m.home + ' × ' + m.away + '</h3>' +
  '<p class="muted">Cotações fictícias</p>' +
  '<div class="odds">' +
  '<span>1<br><b>' + m.odds[0] + '</b></span>' +
  '<span>X<br><b>' + m.odds[1] + '</b></span>' +
  '<span>2<br><b>' + m.odds[2] + '</b></span>' +
  '</div>' +
  '</div>'
).join('');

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

document.getElementById('gamesList').innerHTML = games.map(g =>
  '<div class="card">' +
  '<div class="tag">CATÁLOGO PG SOFT</div>' +
  '<h3>🎮 ' + g + '</h3>' +
  '<p class="muted">Título apresentado para fins demonstrativos.</p>' +
  '<button class="action" onclick="alert(&quot;Jogo não integrado. Catálogo demonstrativo.&quot;)">Ver demonstração</button>' +
  '</div>'
).join('');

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
