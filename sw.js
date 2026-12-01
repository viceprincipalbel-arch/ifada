<!DOCTYPE html>
<html lang="ar" dir="rtl">
<head>
<meta charset="UTF-8">
<meta name="viewport" content="width=device-width, initial-scale=1, viewport-fit=cover">
<title>إفادة</title>
<meta name="theme-color" content="#1f6b4f">
<meta name="mobile-web-app-capable" content="yes">
<meta name="apple-mobile-web-app-capable" content="yes">
<meta name="apple-mobile-web-app-title" content="إفادة">
<link rel="manifest" href="manifest.webmanifest">
<link rel="icon" type="image/png" href="icon-192.png">
<link rel="apple-touch-icon" href="icon-512.png">
<link href="https://fonts.googleapis.com/css2?family=Aref+Ruqaa:wght@700&family=Tajawal:wght@400;700;800&display=swap" rel="stylesheet">
<style>
:root{--or:#a06c10;--txt:#1f2a24;--bord:#cfc7b0;--vert:#1f6b4f;--mut:#5b6760;--carte:#ffffff;--ligne:#e2dbc6}
*{box-sizing:border-box;margin:0;padding:0;-webkit-tap-highlight-color:transparent}
html,body{height:100%}
body{font-family:Tajawal,Tahoma,Arial,sans-serif;background:#f6f3ea;color:var(--txt);display:flex;flex-direction:column}
svg{width:1em;height:1em;fill:none;stroke:currentColor;stroke-width:1.8;stroke-linecap:round;stroke-linejoin:round;flex:none}
button{font-family:inherit;color:inherit;cursor:pointer}
button:focus-visible,input:focus-visible{outline:2px solid var(--or);outline-offset:2px}
header{text-align:center;padding:16px 14px 12px;background:linear-gradient(#1f6b4f,#15533d);border-bottom:1px solid #0f4130;box-shadow:0 2px 8px rgba(31,107,79,.25)}
.titre{display:flex;align-items:center;justify-content:center;gap:10px}
h1{font-family:'Aref Ruqaa',serif;font-size:34px;color:#fff6dc;font-weight:700}
.logo{width:36px;height:36px;border:1.5px solid #f3d98b;border-radius:50%;display:flex;align-items:center;justify-content:center;color:#fff6dc;font-size:20px}
.sub{font-size:13px;font-weight:700;margin-top:6px;color:#e6f4ea}
.school{font-size:11px;color:#f3d98b;margin-top:3px}
main{flex:1;overflow-y:auto;width:100%;padding:16px;scrollbar-width:thin;scrollbar-color:#cfc7b0 transparent}
footer{text-align:center;font-size:12px;font-weight:700;padding:12px;border-top:1px solid var(--ligne);background:#ffffff}
.screen{display:none;max-width:480px;margin:0 auto}
.screen.on{display:block}

/* code secret */
.cadenas{width:52px;height:52px;margin:4px auto 12px;border-radius:16px;background:#1f6b4f;color:#fff;display:flex;align-items:center;justify-content:center;font-size:26px}
h2{font-family:'Aref Ruqaa',serif;font-size:28px;text-align:center}
.aide{text-align:center;font-size:13px;margin-top:6px}
.cases{display:flex;gap:12px;justify-content:center;direction:ltr;margin:18px 0 6px}
.cases i{background:#fff;width:clamp(38px,7vh,48px);height:clamp(40px,7.6vh,56px);border:1.5px solid var(--bord);border-radius:14px;display:flex;align-items:center;justify-content:center}
.cases i.plein::after{content:'';width:12px;height:12px;border-radius:50%;background:var(--txt)}
.pm{text-align:center;min-height:22px;color:#c0392b;font-size:14px;margin-top:4px}
.clavier{display:grid;grid-template-columns:repeat(3,1fr);gap:10px;direction:ltr;max-width:320px;margin:10px auto 0}
.clavier button{height:clamp(36px,7.4vh,58px);border-radius:16px;border:1.5px solid var(--bord);background:#ffffff;box-shadow:0 1px 2px rgba(0,0,0,.06);font-size:22px;font-weight:800;display:flex;align-items:center;justify-content:center}
.clavier button:active{background:#e3f1ea}

/* accueil */
.carte{display:flex;align-items:center;gap:14px;width:100%;padding:22px 18px;border-radius:24px;margin-bottom:16px;text-align:right}
.c-ecole{border:1px solid #b9dcc7;background:linear-gradient(135deg,#e3f4ea,#ffffff);box-shadow:0 2px 8px rgba(31,107,79,.10)}
.c-travail{border:1px solid #ecd9a6;background:linear-gradient(135deg,#fbefcf,#ffffff);box-shadow:0 2px 8px rgba(160,108,16,.10)}
.ic{width:46px;height:46px;border-radius:14px;display:flex;align-items:center;justify-content:center;font-size:26px;flex:none}
.ic.or{border:1.5px solid #d9b968;color:var(--or)}
.c-ecole .ic{border:1.5px solid #8fc4a8;color:#1f6b4f}
.tx{display:flex;flex-direction:column;align-items:flex-start;gap:8px}
.tx b{font-family:'Aref Ruqaa',serif;font-size:27px;line-height:1.2;font-weight:700}
.tx small{font-size:13px;color:var(--mut);line-height:1.6}
.badge{display:inline-flex;align-items:center;gap:5px;border:1px solid var(--or);color:var(--or);border-radius:20px;padding:2px 10px;font-size:12px}
.fl{margin-inline-start:auto;font-size:22px}
.c-listes{border:1px solid #bcd3e6;background:linear-gradient(135deg,#e2eef9,#ffffff);box-shadow:0 2px 8px rgba(43,79,168,.10)}
.outils{display:flex;gap:10px;margin:0 0 12px}
.petit{flex:1;height:42px;border-radius:14px;border:1.5px solid var(--bord);background:transparent;font-size:14px;font-weight:700}
.rangee{display:flex;align-items:center;gap:12px;width:100%;padding:16px 14px;margin-bottom:10px;border:1.5px solid #d9d2bf;border-radius:18px;background:#ffffff;font-size:16px;text-align:right}
.rangee .case{width:26px;height:26px;border-radius:8px;border:2px solid var(--bord);display:flex;align-items:center;justify-content:center;flex:none;font-size:18px;color:transparent}
.rangee.on{border-color:var(--vert);background:#e3f4ea}
.rangee.on .case{background:var(--vert);border-color:var(--vert);color:#fff}
.rangee .nom{flex:1;font-weight:800}
.rangee .eff{font-size:12px;color:var(--mut);font-weight:400}
.info{border:1px solid #ecd9a6;background:#fdf6e0;border-radius:16px;padding:12px 14px;margin-bottom:12px;font-size:13px;line-height:1.7}
.info .i1{color:var(--mut)}
.info .i2{font-weight:700;margin-top:4px}
.info .tg{background:none;border:0;color:var(--or);font-size:13px;padding:4px 0}
.info .det{margin-top:6px;border-top:1px solid #ecd9a6;padding-top:6px}
.info .det div{padding:2px 0}
.actionbar{position:sticky;bottom:-16px;margin:14px -16px -16px;padding:12px 16px 16px;background:#f6f3ea;border-top:1px solid var(--ligne)}
.titreliste{font-family:'Aref Ruqaa',serif;font-size:24px;color:var(--vert);margin:0 4px 12px}
.note{text-align:center;font-size:12px;margin-top:20px;font-style:italic}
.inst{display:none;width:100%;margin-top:18px;height:50px;border-radius:16px;border:1.5px solid var(--or);background:transparent;color:var(--or);font-size:17px;font-weight:800}

/* liste des élèves */
.retour,.lien{background:none;border:0;display:inline-flex;align-items:center;gap:6px;color:var(--or);font-size:14px;margin-bottom:12px}
.champ{display:flex;align-items:center;gap:10px;border:2px solid #cfc7b0;border-radius:22px;padding:0 16px;height:58px;background:#ffffff;font-size:20px}
.champ input{flex:1;min-width:0;background:none;border:0;color:var(--txt);font-family:inherit;font-size:16px;outline:0}
.barre{display:flex;justify-content:space-between;align-items:center;font-size:12px;margin:12px 4px}
.barre span,.barre button{display:inline-flex;align-items:center;gap:6px}
.barre button{background:none;border:0;font-size:12px}
.ligne{display:flex;align-items:center;gap:12px;width:100%;padding:16px 14px;margin-bottom:10px;border:1.5px solid #d9d2bf;border-radius:18px;background:#ffffff;font-size:15px;text-align:right}
.ligne:active{background:#eef4ee}
.num{font-size:12px;font-weight:800;min-width:20px}
.nom{flex:1;overflow:hidden;text-overflow:ellipsis;white-space:nowrap;font-weight:800}
.vide{text-align:center;color:#7a6a3a;padding:16px;grid-column:1/-1}

/* choix des copies */
.fiche{display:flex;flex-direction:column;gap:6px;border:1.5px solid var(--or);border-radius:18px;padding:16px;margin-bottom:8px;background:#fdf6e0}
.fiche small{color:var(--or);font-size:12px}
.fiche b{font-size:17px}
.lab{font-size:14px;margin:14px 0 8px}
.copies{display:flex;gap:10px;margin-bottom:18px;direction:ltr}
.copies button{flex:1;height:58px;border-radius:16px;border:1.5px solid var(--bord);background:#ffffff;font-size:22px;font-weight:800}
.copies button.on{background:var(--vert);border-color:var(--vert);color:#fff}
.go{width:100%;height:58px;border-radius:18px;border:0;background:var(--vert);color:#fff;font-size:20px;font-weight:800}
.deuxgo{display:flex;gap:10px}
.deuxgo .go{flex:1;height:auto;min-height:58px;padding:8px 6px;font-size:15px;line-height:1.35}
.deuxgo .go.cach{background:#2b4fa8}
.deuxgo .go:disabled{opacity:.5}
.go:disabled{opacity:.5}
.msg{display:none;margin-bottom:14px;padding:12px;border-radius:14px;text-align:center;font-size:14px;font-weight:700}
.msg.ok{display:block;background:#e3f4e3;color:#1d6b2b}
.msg.err{display:block;background:#fbe3e3;color:#a42222}


/* tableau récapitulatif des mouvements (accueil) */
.recap{margin-top:6px}
.rtitre{display:flex;align-items:center;justify-content:space-between;margin:0 4px 10px}
.rtitre b{font-family:'Aref Ruqaa',serif;font-size:22px;color:var(--vert);font-weight:700}
.rtitre button{background:none;border:0;color:var(--or);font-size:12px;display:inline-flex;align-items:center;gap:5px}
.rgrille{display:grid;grid-template-columns:1fr 1fr;gap:10px;align-items:start}
.rcol{border:1px solid var(--ligne);border-radius:18px;overflow:hidden;background:#ffffff;min-width:0}
.rcol h3{font-size:13px;font-weight:800;padding:10px 8px;text-align:center;line-height:1.4}
.rcol.va h3{background:#e3f4e8;color:#1d6b3a;border-bottom:1px solid #b9dcc7}
.rcol.dp h3{background:#fbe6e6;color:#a42222;border-bottom:1px solid #efc1c1}
.rcol h3 span{display:inline-block;margin-inline-start:6px;padding:0 8px;border-radius:10px;background:rgba(0,0,0,.08);font-size:12px}
.mv{padding:9px 10px;border-bottom:1px solid #eee8d6;font-size:12px;line-height:1.55;color:var(--mut)}
.mv:last-child{border-bottom:0}
.mv b{display:block;font-size:13.5px;color:var(--txt);font-weight:800;overflow-wrap:anywhere}
.mv .dt{color:var(--or);font-weight:700}
.rvide{padding:14px 8px;text-align:center;font-size:12px;color:#7a8279}
.rmsg{text-align:center;font-size:12px;color:var(--mut);padding:10px}


/* ===== espace profs (code 2027) ===== */
#notes{max-width:760px}
.bloc{border:1.5px solid var(--ligne);border-radius:20px;padding:16px;margin-bottom:16px;background:#fff}
.bloc h3{font-family:'Aref Ruqaa',serif;font-size:22px;margin-bottom:12px;color:var(--vert)}
select{width:100%;height:54px;border-radius:16px;border:1.5px solid var(--bord);background:#fff;color:var(--txt);font-family:inherit;font-size:16px;padding:0 12px;margin-bottom:12px}
.resume{display:flex;justify-content:space-between;align-items:baseline;font-weight:800;margin-bottom:8px}
.resume b{font-size:26px;color:#1d6b3a}
.pg{height:12px;border-radius:8px;background:#e7e1cf;overflow:hidden;margin-bottom:6px}
.pg i{display:block;height:100%;width:0;background:var(--vert);transition:width .3s}
.pg2{font-size:12px;color:var(--mut);margin-bottom:14px}
.pr{display:flex;justify-content:space-between;align-items:center;gap:10px;padding:11px 14px;border-radius:14px;margin-bottom:8px;font-weight:700;font-size:14px}
.pr span:last-child{font-weight:800;direction:ltr}
.pr.vert{background:#e3f4e3;border:1px solid #9bd09b;color:#1d6b2b}
.pr.rouge{background:#fbe3e3;border:1px solid #e5b0b0;color:#a42222}
.pr.gris{background:#efece3;border:1px solid #d9d2bf;color:#6f6b5d}
.ppin{text-align:center;font-weight:800;font-size:18px;margin-bottom:4px}
.avis{border:1.5px solid #d9b968;border-radius:18px;padding:14px 16px;margin-bottom:16px;background:#fdf6e0;font-size:13.5px;line-height:1.9}
.avis b{display:block;font-family:'Aref Ruqaa',serif;font-size:20px;color:var(--or);margin-bottom:4px}
.avis p{margin-top:4px}
.nbar{display:flex;justify-content:space-between;align-items:center;gap:10px;margin-bottom:8px}
.nbar .retour{margin:0}
.sv{font-size:12px;font-weight:800;border-radius:20px;padding:5px 12px;border:1px solid var(--ligne);background:#fff}
.sv.ok{color:#1d6b2b;border-color:#9bd09b}
.sv.save{color:var(--or);border-color:#d9b968}
.sv.err{color:#a42222;border-color:#e5b0b0;cursor:pointer}
.nprof{font-weight:800;font-size:17px}
.nclasse{font-size:12px;color:var(--or);margin-bottom:10px}
.tabs{display:flex;gap:8px;overflow-x:auto;padding:4px 0 10px;position:sticky;top:-16px;background:#f6f3ea;z-index:3}
.tabs button{flex:none;border:1.5px solid var(--bord);background:#fff;border-radius:14px;padding:9px 13px;font-size:13px;font-weight:800;white-space:nowrap}
.tabs button.on{background:var(--vert);border-color:var(--vert);color:#fff}
.tabs button small{display:block;font-size:10px;font-weight:700;opacity:.85;direction:ltr}
.tabs button.fini{border-color:#5aa56a}
.nc{border:1.5px solid var(--ligne);border-radius:16px;padding:12px;margin-bottom:10px;background:#fff}
.nt{display:flex;gap:10px;align-items:center;margin-bottom:10px;font-weight:800;font-size:15px}
.nt .num{color:var(--or)}
.ng{display:grid;gap:8px}
.ng.g1{grid-template-columns:96px 1fr}
.ng.gn .io{grid-column:1/-1}
.nf{display:flex;flex-direction:column;gap:4px;min-width:0}
.nl{font-size:10.5px;color:var(--mut);line-height:1.3;min-height:27px}
.in,.io{height:46px;border-radius:12px;border:1.5px solid var(--bord);background:#fff;color:var(--txt);font-family:inherit;font-size:17px;font-weight:800;padding:0 8px;outline:0;width:100%}
.in{direction:ltr;text-align:center}
.io{font-size:14px;font-weight:700}
.ng.g1 .nf .nl{min-height:0}
.ng.g1 .io{align-self:end}
.in:focus,.io:focus{border-color:var(--or)}
.in.bad{border-color:#e05555;background:#fdeaea}
.in.rempli{border-color:#5aa56a}
.toast{position:fixed;left:50%;bottom:70px;transform:translateX(-50%);background:#fbe3e3;color:#a42222;border:1px solid #e5b0b0;border-radius:14px;padding:10px 16px;font-size:13px;font-weight:700;display:none;z-index:9}

/* PC et tablette : liste sur deux colonnes */
@media (min-width:900px){
  #classes{max-width:860px}
  #listeclasses{display:grid;grid-template-columns:1fr 1fr;column-gap:12px}
  .actionbar .copies,.actionbar .go,.actionbar .lab{max-width:480px;margin-left:auto;margin-right:auto}
  #ecole{max-width:860px}
  #liste{display:grid;grid-template-columns:1fr 1fr;column-gap:12px}
  #envoi{max-width:480px;margin:0 auto}
}

/* fenêtre basse (PC, téléphone couché) : tout reste visible sans défiler */
@media (max-height:700px){
  header{padding:8px 10px}
  h1{font-size:26px}
  .logo{width:28px;height:28px;font-size:16px}
  .sub{font-size:12px;margin-top:3px}
  .school{font-size:10px;margin-top:2px}
  main{padding:10px 16px}
  .cadenas{display:none}
  h2{font-size:22px}
  .aide{font-size:12px;margin-top:2px}
  .cases{margin:10px 0 2px}
  .pm{min-height:18px;font-size:13px}
  .clavier{gap:8px;margin-top:2px}
  .clavier button{font-size:19px}
  footer{padding:8px}
}

/* ===== espace prof / directeur ===== */
.greet{background:linear-gradient(135deg,#1f6b4f,#15533d);color:#fff6dc;border-radius:24px;padding:24px 18px;margin-bottom:16px;box-shadow:0 4px 14px rgba(31,107,79,.25)}
.gh{font-family:'Aref Ruqaa',serif;font-size:32px;line-height:1.5}
.gs{font-size:17px;margin-top:8px;color:#e6f4ea;font-weight:700;line-height:1.8}
.bdesc{font-size:16px;line-height:1.9;color:var(--mut);margin:4px 0 14px}
.bloc h3{font-size:20px}
.chips{display:flex;flex-wrap:wrap;gap:8px;margin-bottom:14px}
.chip{padding:10px 16px;border-radius:20px;border:1.5px solid var(--bord);background:#fff;font-size:16px;font-weight:700}
.chip.on{background:#1f6b4f;border-color:#1f6b4f;color:#fff}
.chd{font-weight:800;font-size:17px;margin:14px 0 6px;color:var(--vert)}
.dc{background:#fff;border:1px solid var(--ligne);border-radius:16px;margin-bottom:10px;padding:2px 12px}
.dc summary{font-weight:800;font-size:19px;padding:13px 0;cursor:pointer}
.dl{border:1.5px solid var(--vert);color:var(--vert);background:#fff;border-radius:12px;padding:6px 12px;font-size:14px;font-weight:700;margin-inline-start:8px}
.rowm{display:flex;gap:8px;margin-bottom:10px}.rowm .go{margin:0}
.rub{display:flex;align-items:center;gap:14px;width:100%;padding:18px 16px;border-radius:22px;margin-bottom:14px;background:#fff;border:1px solid var(--ligne);text-align:right;box-shadow:0 2px 8px rgba(0,0,0,.06)}
.ei{width:62px;height:62px;border-radius:18px;display:flex;align-items:center;justify-content:center;font-size:34px;flex:none}
.e-vert{background:#d9f1e3}.e-bleu{background:#d6e6fa}.e-or{background:#fbe6b0}
.rub b{display:block;font-size:21px;line-height:1.4}.rub small{display:block;font-size:14px;color:var(--mut);line-height:1.7;margin-top:4px}
.avis p{font-size:15px;line-height:1.9;margin-top:8px}.avis b{font-size:19px}
.note{font-size:15px;line-height:1.8}
</style>
</head>
<body>

<svg style="display:none" xmlns="http://www.w3.org/2000/svg">
  <symbol id="i-lock" viewBox="0 0 24 24"><rect x="5" y="11" width="14" height="9" rx="2"/><path d="M8 11V8a4 4 0 0 1 8 0v3"/></symbol>
  <symbol id="i-cap" viewBox="0 0 24 24"><path d="M2 9l10-5 10 5-10 5z"/><path d="M6 11v5c0 1.5 3 3 6 3s6-1.5 6-3v-5"/></symbol>
  <symbol id="i-bag" viewBox="0 0 24 24"><rect x="3" y="7" width="18" height="13" rx="2"/><path d="M9 7V5a1 1 0 0 1 1-1h4a1 1 0 0 1 1 1v2M3 13h18"/></symbol>
  <symbol id="i-search" viewBox="0 0 24 24"><circle cx="11" cy="11" r="7"/><path d="M20 20l-4-4"/></symbol>
  <symbol id="i-users" viewBox="0 0 24 24"><circle cx="9" cy="8" r="3.5"/><path d="M2.5 20c0-3.5 3-6 6.5-6s6.5 2.5 6.5 6M16 5a3.5 3.5 0 0 1 0 7M18 14c2 .7 3.5 2.5 3.5 5"/></symbol>
  <symbol id="i-refresh" viewBox="0 0 24 24"><path d="M20 11a8 8 0 1 0-2.3 5.7"/><path d="M20 4v7h-7"/></symbol>
  <symbol id="i-left" viewBox="0 0 24 24"><path d="M15 5l-7 7 7 7"/></symbol>
  <symbol id="i-back" viewBox="0 0 24 24"><path d="M9 5l7 7-7 7"/></symbol>
  <symbol id="i-clock" viewBox="0 0 24 24"><circle cx="12" cy="12" r="9"/><path d="M12 7v5l3 2"/></symbol>
  <symbol id="i-list" viewBox="0 0 24 24"><rect x="5" y="3" width="14" height="18" rx="2"/><path d="M9 8h6M9 12h6M9 16h4"/></symbol>
  <symbol id="i-check" viewBox="0 0 24 24"><path d="M5 12.5l4.5 4.5L19 7.5"/></symbol>
  <symbol id="i-del" viewBox="0 0 24 24"><path d="M21 5H9l-6 7 6 7h12z"/><path d="M13 9l4 6M17 9l-4 6"/></symbol>
</svg>

<header>
  <div class="titre">
    <h1>إفادة</h1>
    <div class="logo"><svg><use href="#i-cap"/></svg></div>
  </div>
  <div class="sub" id="sub">شهادات العمل، الشهادات المدرسية</div>
  <div class="school">خاص بمدرسة الزاوي الجيلالي</div>
</header>

<main id="main">
  <!-- Écran 1 : code secret -->
  <div id="pin" class="screen on">
    <div class="cadenas"><svg><use href="#i-lock"/></svg></div>
    <h2>الرمز السري</h2>
    <p class="aide">أدخل رمزًا من أربعة أرقام للمتابعة</p>
    <div class="cases" id="cases"><i></i><i></i><i></i><i></i></div>
    <div class="pm" id="pinmsg"></div>
    <div class="clavier" id="clavier"></div>
  </div>

  <!-- Écran 2 : accueil -->
  <div id="home" class="screen">
    <button class="carte c-ecole" onclick="ouvrir('eleve')">
      <span class="ic"><svg><use href="#i-cap"/></svg></span>
      <span class="tx"><b>الشهادات المدرسية</b><small>اختر التلميذ وعدد النسخ ثم أرسل الطلب إلى الطابعة</small></span>
      <span class="fl"><svg><use href="#i-left"/></svg></span>
    </button>
    <button class="carte c-travail" onclick="ouvrir('prof')">
      <span class="ic or"><svg><use href="#i-bag"/></svg></span>
      <span class="tx"><b>شهادات العمل</b><small>اختر الأستاذ(ة) وعدد النسخ ثم أرسل الطلب إلى الطابعة</small></span>
      <span class="fl"><svg><use href="#i-left"/></svg></span>
    </button>
    <button class="carte c-listes" onclick="ouvrirClasses()">
      <span class="ic or"><svg><use href="#i-list"/></svg></span>
      <span class="tx"><b>طباعة قوائم التلاميذ</b><small>اختر قسمًا أو عدة أقسام ثم أرسل الطلب إلى الطابعة</small></span>
      <span class="fl"><svg><use href="#i-left"/></svg></span>
    </button>
    <div class="recap" id="recap" style="display:none">
      <div class="rtitre"><b>حركة التلاميذ</b><button type="button" onclick="chargerMouvements()"><svg><use href="#i-refresh"/></svg> تحديث</button></div>
      <div class="rmsg" id="rmsg"></div>
      <div class="rgrille" id="rgrille" style="display:none">
        <div class="rcol va"><h3><span id="nA">0</span><em id="titreA" style="font-style:normal"></em></h3><div id="mvA"></div></div>
        <div class="rcol dp"><h3><span id="nP">0</span>المغادرون</h3><div id="mvP"></div></div>
      </div>
    </div>
    <p class="note">تُطبع الشهادات مباشرة في المدرسة بعد إرسال الطلب</p>
    <button class="inst" id="install" onclick="installer()">تثبيت التطبيق</button>
  </div>

  <!-- Écran 3 : certificats scolaires -->
  <div id="ecole" class="screen">
    <button class="retour" onclick="montrer('home')"><svg><use href="#i-back"/></svg> رجوع</button>
    <div class="titreliste" id="titreliste"></div>
    <div class="msg" id="msg"></div>

    <div id="recherche">
      <label class="champ"><svg><use href="#i-search"/></svg><input type="text" id="q" placeholder="ابحث عن اسم التلميذ..." oninput="filtrer()" autocomplete="off"></label>
      <div class="barre">
        <span><svg><use href="#i-users"/></svg><b id="n">0</b> <span id="unite">تلميذ</span></span>
        <button onclick="rafraichir()"><svg><use href="#i-refresh"/></svg> تحديث القائمة</button>
      </div>
      <div id="liste"></div>
    </div>

    <div id="envoi" style="display:none">
      <div class="fiche"><small id="lbl">التلميذ</small><b id="choix"></b></div>
      <button class="lien" onclick="changer()">تغيير التلميذ</button>
      <p class="lab">عدد النسخ</p>
      <div class="copies">
        <button class="on" onclick="nb(1,this)">1</button>
        <button onclick="nb(2,this)">2</button>
        <button onclick="nb(3,this)">3</button>
        <button onclick="nb(4,this)">4</button>
      </div>
      <button class="go" id="btnimp" onclick="imprimer()">طباعة</button>
    </div>
  </div>

  <!-- Écran 4 : listes de classes -->
  <div id="classes" class="screen">
    <button class="retour" onclick="montrer('home')"><svg><use href="#i-back"/></svg> رجوع</button>
    <div class="titreliste">طباعة قوائم التلاميذ</div>
    <div class="msg" id="msgc"></div>
    <div class="info" id="infoliste" style="display:none"></div>
    <div class="barre">
      <span><svg><use href="#i-users"/></svg><b id="nc">0</b> قسم · <b id="nt">0</b> تلميذ</span>
      <button onclick="chargerClasses()"><svg><use href="#i-refresh"/></svg> تحديث القائمة</button>
    </div>
    <div class="outils">
      <button class="petit" onclick="toutCocher(true)">تحديد الكل</button>
      <button class="petit" onclick="toutCocher(false)">إلغاء التحديد</button>
    </div>
    <div id="listeclasses"></div>
    <div class="actionbar">
      <p class="lab" style="margin-top:0">عدد النسخ</p>
      <div class="copies" id="copiesc" style="margin-bottom:12px">
        <button class="on" onclick="nbc(1,this)">1</button>
        <button onclick="nbc(2,this)">2</button>
        <button onclick="nbc(3,this)">3</button>
        <button onclick="nbc(4,this)">4</button>
      </div>
      <div class="deuxgo">
        <button class="go" id="btnc" onclick="imprimerClasses(false)" disabled>طباعة بدون ختم</button>
        <button class="go cach" id="btnc2" onclick="imprimerClasses(true)" disabled>طباعة مع إضافة ختم الناظر</button>
      </div>
    </div>
  </div>

  <div id="prof" class="screen"></div>
  <div id="rnotes" class="screen"></div>
  <div id="rlistes" class="screen"></div>
  <div id="rattest" class="screen"></div>
  <div id="dir" class="screen"></div>

  <!-- Écran 5 : espace profs (code 2027) : choix du nom + avancement -->
  <div id="profs" class="screen">
    <button class="retour" onclick="sortir()"><svg><use href="#i-back"/></svg> رجوع</button>
    <h2 style="margin-bottom:14px">حجز النقاط</h2>
    <div class="avis">
      <b>كلمة من الناظر</b>
      <p>هذا التطبيق ثمرة اجتهاد شخصي، استغرق إنجازه وتطويره أكثر من ثلاثة أشهر من العمل والجهد، وقد أُنجز بمبادرة تطوعية لتسهيل عمل الأساتذة وتوفير وقتهم وجهدهم، دون أي مقابل مادي، وخارج نطاق المهام الوظيفية.</p>
      <p>ويظل توفيره وصيانته مبادرة تطوعية لا التزامًا دائمًا، لذا يُرجى الاستفادة منه ما دام متاحًا، وفي حال تعذّر استمراره، عدنا إلى الطريقة القديمة..</p>
      <p>نسأل الله أن يجعل فيه النفع والفائدة للجميع.</p>
    </div>
    <div class="bloc">
      <h3>دخول الأستاذ(ة) لإدخال النقاط</h3>
      <select id="selprof"></select>
      <button class="go" onclick="choisirProf()">متابعة</button>
    </div>
    <div class="bloc">
      <h3>متابعة التقدم <small id="tri" style="font-size:13px;color:var(--mut)"></small></h3>
      <div id="etat"></div>
      <button class="lien" style="margin:10px 0 0" onclick="majEtat()"><svg><use href="#i-refresh"/></svg> تحديث</button>
    </div>
  </div>

  <!-- Écran 6 : code personnel du prof -->
  <div id="profpin" class="screen">
    <button class="retour" onclick="montrer('profs')"><svg><use href="#i-back"/></svg> رجوع</button>
    <div class="cadenas"><svg><use href="#i-lock"/></svg></div>
    <p class="ppin" id="ppnom"></p>
    <p class="aide">أدخل رمزك الشخصي (4 أرقام)</p>
    <div class="cases" id="cases2"><i></i><i></i><i></i><i></i></div>
    <div class="pm" id="pinmsg2"></div>
    <div class="clavier" id="clavier2"></div>
  </div>

  <!-- Écran 7 : saisie des notes -->
  <div id="notes" class="screen">
    <div class="nbar">
      <button class="retour" onclick="quitterNotes()"><svg><use href="#i-back"/></svg> رجوع</button>
      <span class="nprof" id="nprof"></span>
      <span class="sv ok" id="sv" onclick="envoyer()">✓</span>
    </div>
    <div class="nclasse" id="nclasse"></div>
    <div class="resume" style="margin-bottom:6px"><span>تقدّمك</span><b id="nprogtxt" style="font-size:20px">0%</b></div>
    <div class="pg"><i id="nprogbar"></i></div>
    <div class="tabs" id="tabs"></div>
    <div id="nliste"></div>
  </div>
</main>
<div class="toast" id="toast"></div>

<footer>برمجة و تطوير الناظر دهــــان زكـــريا <span style="opacity:.55;font-weight:400">· V28 · <span id="env"></span></span><div style="margin-top:5px;font-weight:400;opacity:.85">جميع الحقوق محفوظة © 2027</div></footer>

<script>
/* Adresse du moteur Google Apps Script (utilisée quand la page est sur GitHub) */
var API = 'https://script.google.com/macros/s/AKfycbwdhQmakKqS_m9VC9SO3h7KwynRsCR9HnZu9Vl4e09tLdKRb7sZB_zQzzImGKJjVx88/exec';

var CLASSES = [], SEL = {}, COPIES_C = 1;
var CODE = '', SAISIE = '', ELEVES = [], PROFS = [], MODE = 'eleve', CHOIX = '', COPIES = 1, OCCUPE = false, DEFERRED = null;
function $(id){ return document.getElementById(id); }
function el(tag, cls){ var e = document.createElement(tag); if(cls) e.className = cls; return e; }

/* La même page marche à 2 endroits :
   - ouverte depuis Apps Script  -> google.script.run
   - hébergée sur GitHub         -> appels fetch vers le lien /exec */
var HAS_GAS = (typeof google !== 'undefined' && google.script && google.script.run);
var GAS_FN = {
  entree:           ['entree',        ['code']],
  liste:            ['listeEleves',   ['code']],
  imprimer:         ['imprimer',      ['code','eleve','copies']],
  liste_profs:      ['listeProfs',    ['code']],
  imprimer_prof:    ['imprimerProf',  ['code','prof','copies']],
  liste_classes:    ['listeClasses',  ['code']],
  info_listes:      ['infoListes',    ['code']],
  imprimer_classes: ['imprimerClasses',['code','classes','copies','cachet']],
  mouvements:       ['mouvements',    ['code']],
  etat_profs:       ['etatProfsApp',  ['code']],
  ouvrir_notes:     ['ouvrirNotes',   ['code','prof','pin']],
  classe_prof:      ['classeProf',    ['code','classe']],
  imprimer_prof_classes: ['imprimerClassesProf', ['code','classes','copies','cachet']],
  fichier_dir:      ['fichierDir',    ['code','prof']],
  imprimer_attestation: ['imprimerAttestation', ['code','copies']]
};

/* appel du moteur Google : renvoie la valeur "r" de la réponse */
function appel(params){
  if(HAS_GAS){
    return new Promise(function(ok, ko){
      var f = GAS_FN[params.action];
      if(!f){ ko(new Error('action')); return; }
      var r = google.script.run.withSuccessHandler(ok).withFailureHandler(ko);
      r[f[0]].apply(r, f[1].map(function(k){ return params[k] === undefined ? '' : String(params[k]); }));
    });
  }
  var q = Object.keys(params).map(function(k){
    return encodeURIComponent(k) + '=' + encodeURIComponent(params[k]);
  }).join('&');
  var ctl = new AbortController();
  var t = setTimeout(function(){ ctl.abort(); }, 60000);
  return fetch(API + '?' + q, { signal: ctl.signal })
    .then(function(r){ clearTimeout(t); if(!r.ok) throw new Error('http'); return r.json(); })
    .then(function(j){ return j.r; });
}
/* enregistrement des notes (beaucoup de données : envoi en POST) */
function appelPost(d){
  if(HAS_GAS){
    return new Promise(function(ok, ko){
      google.script.run.withSuccessHandler(ok).withFailureHandler(ko)
        .sauverNotes(d.code, d.prof, d.pin, d.feuille, d.lignes);
    });
  }
  return fetch(API, { method:'POST', headers:{ 'Content-Type':'text/plain;charset=utf-8' }, body: JSON.stringify(d) })
    .then(function(r){ if(!r.ok) throw new Error('http'); return r.json(); })
    .then(function(j){ return j.r; });
}

function montrer(nom){
  ['pin','home','ecole','classes','profs','profpin','notes','prof','dir','rnotes','rlistes','rattest'].forEach(function(s){ $(s).classList.toggle('on', s === nom); });
  $('main').scrollTop = 0;
  if(nom === 'pin') KP.a.reset();
  if(nom === 'profpin') KP.b.reset();
}

/* ---------- claviers (code d'entrée + code personnel du prof) ---------- */
var KP = {};
function creerClavier(id, idClavier, idCases, idMsg, cb){
  var k = KP[id] = { saisie:'', occupe:false, cb:cb };
  var c = $(idClavier);
  ['1','2','3','4','5','6','7','8','9','مسح','0','eff'].forEach(function(t){
    var b = document.createElement('button');
    b.type = 'button';
    if(t === 'eff'){ b.innerHTML = '<svg><use href="#i-del"/></svg>'; b.setAttribute('aria-label','حذف'); } else { b.textContent = t; }
    if(t === 'مسح') b.style.fontSize = '15px';
    b.onclick = function(){ k.touche(t); };
    c.appendChild(b);
  });
  k.maj = function(){
    var is = $(idCases).children;
    for(var i = 0; i < 4; i++) is[i].className = (i < k.saisie.length) ? 'plein' : '';
  };
  k.msg = function(t, couleur){
    var m = $(idMsg); m.style.color = couleur || '#c0392b'; m.textContent = t || '';
  };
  k.reset = function(){ k.saisie = ''; k.occupe = false; k.maj(); k.msg(''); };
  k.touche = function(t){
    if(k.occupe) return;
    if(t === 'مسح') k.saisie = '';
    else if(t === 'eff') k.saisie = k.saisie.slice(0, -1);
    else if(k.saisie.length < 4) k.saisie += t;
    k.msg('');
    k.maj();
    if(k.saisie.length === 4){ var s = k.saisie; k.occupe = true; k.cb(s); }
  };
}
document.addEventListener('keydown', function(e){
  var k = $('pin').classList.contains('on') ? KP.a : ($('profpin').classList.contains('on') ? KP.b : null);
  if(!k) return;
  if(/^[0-9]$/.test(e.key)) k.touche(e.key);
  else if(e.key === 'Backspace') k.touche('eff');
});

/* ---------- code d'entrée : le serveur décide (menu normal OU espace profs) ---------- */
function verifierEntree(c){
  var k = KP.a;
  k.msg('...جارٍ التحقق', '#5b6760');
  appel({ action: 'entree', code: c })
    .then(function(r){
      if(r && r.mode) return r;
      if(HAS_GAS) return r;
      /* sécurité : si le serveur ne connaît pas encore "entree", on utilise l'ancien chemin (menu normal) */
      return appel({ action: 'liste', code: c }).then(function(l){
        return Object.prototype.toString.call(l) === '[object Array]' ? { mode: 'admin', liste: l } : null;
      });
    })
    .then(function(r){
      k.saisie = ''; k.occupe = false; k.maj();
      if(!r){ k.msg('الرمز غير صحيح، أو التطبيق مقفل مؤقتًا'); return; }
      k.msg('');
      CODE = c;
      try {
        if(r.mode === 'prof'){ if(r.d && r.d.err){ k.msg(messageErreur(r.d.err)); return; } PIN = c; afficherProf(r.d); montrer('prof'); }
        else if(r.mode === 'dir'){ afficherDir(r.d); montrer('dir'); }
        else { setSub(SUB0); ELEVES = r.liste || []; montrer('home'); chargerMouvements(); }
      } catch(err){
        k.msg('خطأ في العرض: ' + (err && err.message ? err.message : err));
      }
    }, function(err){
      k.saisie = ''; k.occupe = false; k.maj();
      k.msg('تعذّر الاتصال، حاول مرة أخرى' + (err && err.message ? ' (' + err.message + ')' : ''));
    });
}
function sortir(){
  CODE = ''; PIN = ''; ELEVES = []; PROFS = []; PROF = ''; setSub(SUB0);
  montrer('pin');
}

/* ---------- liste des élèves ---------- */
function normaliser(s){
  return s.replace(/[\u064B-\u065F\u0670]/g,'')
          .replace(/[أإآ]/g,'ا')
          .replace(/ى/g,'ي')
          .replace(/ة/g,'ه');
}
function courante(){ return MODE === 'prof' ? PROFS : ELEVES; }

function ouvrir(mode){
  MODE = mode;
  var prof = (mode === 'prof');
  $('msg').className = 'msg';
  $('titreliste').textContent = prof ? 'شهادات العمل' : 'الشهادات المدرسية';
  $('q').placeholder = prof ? 'ابحث عن اسم الأستاذ(ة)...' : 'ابحث عن اسم التلميذ...';
  $('unite').textContent = prof ? 'أستاذ' : 'تلميذ';
  $('lbl').textContent = prof ? 'الأستاذ(ة)' : 'التلميذ';
  changer();
  montrer('ecole');
  if(prof && !PROFS.length) chargerProfs();
}

function messageListe(texte){
  var box = $('liste'); box.innerHTML = '';
  var v = document.createElement('div');
  v.className = 'vide'; v.textContent = texte;
  box.appendChild(v);
}

function chargerProfs(){
  $('n').textContent = '0';
  messageListe('...جارٍ التحميل');
  appel({ action: 'liste_profs', code: CODE })
    .then(function(liste){
      if(liste){ PROFS = liste; filtrer(); }
      else { messageListe('تعذّر تحميل القائمة'); }
    })
    .catch(function(){ messageListe('تعذّر الاتصال، حاول مرة أخرى'); });
}
function filtrer(){
  var q = normaliser($('q').value.trim());
  var box = $('liste'); box.innerHTML = '';
  var L = courante();
  $('n').textContent = L.length;
  var k = 0;
  for(var i = 0; i < L.length; i++){
    if(!q || normaliser(L[i]).indexOf(q) > -1){
      k++;
      var b = document.createElement('button');
      b.type = 'button'; b.className = 'ligne';
      var num = document.createElement('span'); num.className = 'num'; num.textContent = (k < 10 ? '0' : '') + k;
      var nom = document.createElement('span'); nom.className = 'nom'; nom.textContent = L[i];
      var fl = document.createElement('span'); fl.innerHTML = '<svg><use href="#i-left"/></svg>';
      b.appendChild(num); b.appendChild(nom); b.appendChild(fl);
      b.onclick = (function(x){ return function(){ choisir(x); }; })(L[i]);
      box.appendChild(b);
    }
  }
  if(!k){
    var v = document.createElement('div');
    v.className = 'vide'; v.textContent = 'لا توجد نتائج';
    box.appendChild(v);
  }
}
function rafraichir(){
  var prof = (MODE === 'prof');
  appel({ action: prof ? 'liste_profs' : 'liste', code: CODE })
    .then(function(liste){
      if(liste){ if(prof) PROFS = liste; else ELEVES = liste; filtrer(); }
    })
    .catch(function(){});
}

/* ---------- choix et impression ---------- */
function choisir(nom){
  CHOIX = nom;
  $('choix').textContent = nom;
  $('recherche').style.display = 'none';
  $('envoi').style.display = 'block';
  $('msg').className = 'msg';
  document.querySelector('main').scrollTop = 0;
}
function changer(){
  CHOIX = '';
  $('q').value = '';
  $('envoi').style.display = 'none';
  $('recherche').style.display = 'block';
  filtrer();
}
function nb(n, bouton){
  COPIES = n;
  var bs = bouton.parentNode.getElementsByTagName('button');
  for(var i = 0; i < bs.length; i++) bs[i].classList.remove('on');
  bouton.classList.add('on');
}
function imprimer(){
  if(!CHOIX) return;
  var b = $('btnimp');
  b.disabled = true;
  $('msg').className = 'msg ok';
  $('msg').textContent = '...جارٍ الإرسال';
  var demande = (MODE === 'prof')
    ? { action: 'imprimer_prof', code: CODE, prof: CHOIX, copies: COPIES }
    : { action: 'imprimer', code: CODE, eleve: CHOIX, copies: COPIES };
  appel(demande)
    .then(function(r){
      b.disabled = false;
      if(r === 'ok'){
        $('msg').className = 'msg ok';
        $('msg').textContent = 'تم الإرسال ✓ ستبدأ الطباعة خلال دقيقة تقريبًا';
        changer();
        document.querySelector('main').scrollTop = 0;
      } else {
        $('msg').className = 'msg err';
        $('msg').textContent = 'حدث خطأ، لم يتم الإرسال';
      }
    })
    .catch(function(){
      b.disabled = false;
      $('msg').className = 'msg err';
      $('msg').textContent = 'تعذّر الاتصال، حاول مرة أخرى';
    });
}

/* ---------- listes de classes ---------- */
function messageClasses(texte){
  var box = $('listeclasses'); box.innerHTML = '';
  var v = document.createElement('div');
  v.className = 'vide'; v.textContent = texte;
  box.appendChild(v);
}
function ouvrirClasses(){
  $('msgc').className = 'msg';
  SEL = {};
  montrer('classes');
  chargerClasses();
}
function chargerClasses(){
  $('nc').textContent = '0'; $('nt').textContent = '0';
  messageClasses('...جارٍ التحميل');
  appel({ action: 'liste_classes', code: CODE })
    .then(function(r){
      if(Object.prototype.toString.call(r) !== '[object Array]'){
        $('infoliste').style.display = 'none';
        if(r === 'aucun_fichier') messageClasses('لا يوجد ملف في مجلد ListesEleves بالدرايف');
        else if(r === 'erreur_format') messageClasses('صيغة الملف غير مدعومة');
        else messageClasses('تعذّر تحميل القوائم');
        return;
      }
      CLASSES = r;
      var garde = {};
      for(var i = 0; i < r.length; i++){ if(SEL[r[i].c]) garde[r[i].c] = true; }
      SEL = garde;
      afficherClasses();
      chargerInfo();
    })
    .catch(function(){ messageClasses('تعذّر الاتصال، حاول مرة أخرى'); });
}
function ligneTexte(parent, classe, texte){
  var d = document.createElement('div');
  if(classe) d.className = classe;
  d.textContent = texte;
  parent.appendChild(d);
  return d;
}
function chargerInfo(){
  appel({ action: 'info_listes', code: CODE })
    .then(function(inf){ afficherInfo(inf); })
    .catch(function(){ $('infoliste').style.display = 'none'; });
}
function afficherInfo(inf){
  var box = $('infoliste');
  box.innerHTML = '';
  if(!inf || typeof inf !== 'object'){ box.style.display = 'none'; return; }
  box.style.display = 'block';
  ligneTexte(box, 'i1', 'الملف المستعمل: ' + inf.f + ' — ' + inf.maj);
  var r = inf.r;
  if(!r) return;
  var na = r.arrives.length, np = r.partis.length, nd = r.deplaces.length;
  if(!na && !np && !nd){
    ligneTexte(box, 'i2', 'آخر ملف (' + r.date + '): لا تغييرات');
    return;
  }
  ligneTexte(box, 'i2', 'آخر تحديث (' + r.date + '): وصل ' + na + ' · غادر ' + np + ' · انتقل ' + nd);
  var tg = document.createElement('button');
  tg.type = 'button'; tg.className = 'tg'; tg.textContent = 'عرض التفاصيل';
  var det = document.createElement('div');
  det.className = 'det'; det.style.display = 'none';
  var i;
  for(i = 0; i < na; i++) ligneTexte(det, '', 'وصل: ' + r.arrives[i].n + ' — ' + r.arrives[i].c);
  for(i = 0; i < np; i++) ligneTexte(det, '', 'غادر: ' + r.partis[i].n + ' — ' + r.partis[i].c);
  for(i = 0; i < nd; i++) ligneTexte(det, '', 'انتقل: ' + r.deplaces[i].n + ' — من ' + r.deplaces[i].de + ' إلى ' + r.deplaces[i].vers);
  tg.onclick = function(){
    var ouvert = det.style.display !== 'none';
    det.style.display = ouvert ? 'none' : 'block';
    tg.textContent = ouvert ? 'عرض التفاصيل' : 'إخفاء التفاصيل';
  };
  box.appendChild(tg);
  box.appendChild(det);
}
function nombreChoisies(){
  var k = 0;
  for(var i = 0; i < CLASSES.length; i++){ if(SEL[CLASSES[i].c]) k++; }
  return k;
}
function majBarreClasses(){
  var k = nombreChoisies(), total = 0;
  for(var i = 0; i < CLASSES.length; i++) total += Number(CLASSES[i].n) || 0;
  $('nc').textContent = CLASSES.length;
  $('nt').textContent = total;
  var n = k ? ' (' + k + ')' : '';
  $('btnc').disabled = (k === 0);
  $('btnc2').disabled = (k === 0);
  $('btnc').textContent = 'طباعة بدون ختم' + n;
  $('btnc2').textContent = 'طباعة مع إضافة ختم الناظر' + n;
}
function afficherClasses(){
  var box = $('listeclasses'); box.innerHTML = '';
  if(!CLASSES.length){ messageClasses('لا توجد أقسام في الجدول'); majBarreClasses(); return; }
  for(var i = 0; i < CLASSES.length; i++){
    var c = CLASSES[i];
    var b = document.createElement('button');
    b.type = 'button';
    b.className = 'rangee' + (SEL[c.c] ? ' on' : '');
    var cs = document.createElement('span'); cs.className = 'case'; cs.innerHTML = '<svg><use href="#i-check"/></svg>';
    var nm = document.createElement('span'); nm.className = 'nom'; nm.textContent = c.c;
    var ef = document.createElement('span'); ef.className = 'eff'; ef.textContent = c.n + ' تلميذ';
    b.appendChild(cs); b.appendChild(nm); b.appendChild(ef);
    b.onclick = (function(nom, el){ return function(){
      if(SEL[nom]) delete SEL[nom]; else SEL[nom] = true;
      el.classList.toggle('on', !!SEL[nom]);
      majBarreClasses();
    }; })(c.c, b);
    box.appendChild(b);
  }
  majBarreClasses();
}
function toutCocher(oui){
  SEL = {};
  if(oui){ for(var i = 0; i < CLASSES.length; i++) SEL[CLASSES[i].c] = true; }
  afficherClasses();
}
function nbc(n, bouton){
  COPIES_C = n;
  var bs = bouton.parentNode.getElementsByTagName('button');
  for(var i = 0; i < bs.length; i++) bs[i].classList.remove('on');
  bouton.classList.add('on');
}
function imprimerClasses(avecCachet){
  var choisies = [];
  for(var i = 0; i < CLASSES.length; i++){ if(SEL[CLASSES[i].c]) choisies.push(CLASSES[i].c); }
  if(!choisies.length) return;
  $('btnc').disabled = true;
  $('btnc2').disabled = true;
  $('msgc').className = 'msg ok';
  $('msgc').textContent = '...جارٍ الإرسال';
  appel({ action: 'imprimer_classes', code: CODE, classes: choisies.join('|'), copies: COPIES_C, cachet: avecCachet ? 1 : 0 })
    .then(function(r){
      if(r === 'ok'){
        $('msgc').className = 'msg ok';
        $('msgc').textContent = 'تم الإرسال ✓ (' + choisies.length + ') ستبدأ الطباعة خلال دقيقة تقريبًا';
        SEL = {};
        afficherClasses();
      } else if(r === 'partiel'){
        $('msgc').className = 'msg err';
        $('msgc').textContent = 'تم إرسال بعض القوائم فقط، تحقق من الجدول';
        majBarreClasses();
      } else {
        $('msgc').className = 'msg err';
        $('msgc').textContent = 'حدث خطأ، لم يتم الإرسال';
        majBarreClasses();
      }
      document.querySelector('main').scrollTop = 0;
    })
    .catch(function(){
      $('msgc').className = 'msg err';
      $('msgc').textContent = 'تعذّر الاتصال، حاول مرة أخرى';
      majBarreClasses();
    });
}


/* ---------- tableau des mouvements (وافدون / مغادرون) ---------- */
function chargerMouvements(){
  $('recap').style.display = 'block';
  $('rgrille').style.display = 'none';
  $('rmsg').style.display = 'block';
  $('rmsg').textContent = '...جارٍ التحميل';
  appel({ action: 'mouvements', code: CODE })
    .then(function(r){ afficherMouvements(r); })
    .catch(function(){ $('rmsg').textContent = 'تعذّر الاتصال، اضغط تحديث'; });
}
function remplirMouvements(box, liste, vide, libelleDate){
  box.innerHTML = '';
  if(!liste.length){ ligneTexte(box, 'rvide', vide); return; }
  for(var i = 0; i < liste.length; i++){
    var x = liste[i];
    var d = document.createElement('div'); d.className = 'mv';
    var b = document.createElement('b'); b.textContent = x.n; d.appendChild(b);
    ligneTexte(d, '', 'السنة: ' + (x.v || '—') + ' · رقم القيد: ' + (x.r || '—'));
    ligneTexte(d, '', 'تاريخ الازدياد: ' + (x.b ? String(x.b).replace(/-/g, '/') : '—'));
    ligneTexte(d, 'dt', libelleDate + ': ' + (x.d || '—'));
    box.appendChild(d);
  }
}
function afficherMouvements(r){
  if(!r || typeof r !== 'object'){
    $('rmsg').style.display = 'block';
    $('rmsg').textContent = (r === 'aucun_fichier') ? 'لا يوجد ملف في مجلد ListesEleves' : 'تعذّر تحميل الحركة';
    return;
  }
  $('rmsg').style.display = 'none';
  $('rgrille').style.display = 'grid';
  $('titreA').textContent = 'التلاميذ الوافدون في شهر ' + r.mois;
  $('nA').textContent = r.a.length;
  $('nP').textContent = r.p.length;
  remplirMouvements($('mvA'), r.a, 'لا أحد', 'تاريخ الوفود');
  remplirMouvements($('mvP'), r.p, 'لا أحد', 'تاريخ المغادرة');
}

/* ---------- installation de l'application ---------- */
window.addEventListener('beforeinstallprompt', function(e){
  e.preventDefault(); DEFERRED = e; $('install').style.display = 'block';
});
window.addEventListener('appinstalled', function(){ $('install').style.display = 'none'; });
function installer(){
  if(!DEFERRED) return;
  DEFERRED.prompt();
  DEFERRED.userChoice.then(function(){ DEFERRED = null; $('install').style.display = 'none'; });
}
if(!HAS_GAS && 'serviceWorker' in navigator){
  window.addEventListener('load', function(){ navigator.serviceWorker.register('sw.js').catch(function(){}); });
}

/* ===== ESPACE PROFS (code 2027) ===== */
var PROF = '', PIN = '';

function messageErreur(e){
  if(e === 'faux') return 'الرمز غير صحيح';
  if(e === 'bloque') return 'تم حظر المحاولات لمدة 15 دقيقة';
  if(e === 'aucun_fichier') return 'لم يُعثر على ملف النقاط الخاص بك';
  if(e === 'aucun_dossier') return 'مجلد الملفات غير موجود في Google Drive';
  return 'حدث خطأ، حاول مرة أخرى';
}

/* ---- avancement ---- */
function afficherEtat(d){
  var box = $('etat'), sel = $('selprof');
  box.innerHTML = ''; sel.innerHTML = '';
  var o0 = el('option'); o0.value = ''; o0.textContent = '— اختر اسمك —'; sel.appendChild(o0);
  if(!d || d.err){
    var v = el('div', 'vide'); v.textContent = messageErreur(d && d.err); box.appendChild(v);
    return;
  }
  $('tri').textContent = d.tri ? '(' + d.tri + ')' : '';
  (d.choix || []).forEach(function(n){ var o = el('option'); o.value = n; o.textContent = n; sel.appendChild(o); });

  var r = el('div', 'resume');
  var a = el('span'); a.textContent = 'أنهى ' + d.fait + ' من ' + d.total + ' أستاذ(ة)';
  var b = el('b'); b.textContent = d.pct + '%';
  r.appendChild(a); r.appendChild(b); box.appendChild(r);
  var pg = el('div', 'pg'), i = el('i'); i.style.width = d.pct + '%'; pg.appendChild(i); box.appendChild(pg);
  var m = el('div', 'pg2'); m.textContent = 'متوسط الإنجاز: ' + d.moy + '%'; box.appendChild(m);

  var ordre = { rouge:0, nofile:1, vert:2 };
  d.profs.slice().sort(function(x, y){
    if(ordre[x.s] !== ordre[y.s]) return ordre[x.s] - ordre[y.s];
    return x.p - y.p;
  }).forEach(function(p){
    var row = el('div', 'pr ' + (p.s === 'nofile' ? 'gris' : p.s));
    var n = el('span'); n.textContent = p.n;
    var t = el('span'); t.textContent = p.s === 'nofile' ? 'لا يوجد ملف' : (p.s === 'vert' ? '✓ 100%' : p.p + '%');
    row.appendChild(n); row.appendChild(t); box.appendChild(row);
  });
}
function majEtat(){
  appel({ action: 'etat_profs', code: CODE })
    .then(function(r){ if(!r || !r.d || r.d.err) return; if(r.mode === 'dir') afficherDir(r.d); else if(MODEUI === 'prof') afficherProf(r.d); }, function(){});
}

/* ---- choix du nom puis code personnel ---- */
function choisirProf(){
  var n = $('selprof').value;
  if(!n){ toast('اختر اسمك أولاً'); return; }
  PROF = n;
  $('ppnom').textContent = n;
  montrer('profpin');
}
function verifierProf(c){
  var k = KP.b;
  k.msg('...جارٍ فتح الملف', '#5b6760');
  appel({ action: 'ouvrir_notes', code: CODE, prof: PROF, pin: c })
    .then(function(r){
      k.saisie = ''; k.occupe = false; k.maj();
      if(!r || r.err){ k.msg(messageErreur(r && r.err)); return; }
      k.msg('');
      PIN = c;
      ouvrirFichier(r);
    }, function(){
      k.saisie = ''; k.occupe = false; k.maj();
      k.msg('تعذّر الاتصال، حاول مرة أخرى');
    });
}

/* ---- saisie des notes ---- */
var NT = null, FI = 0, DIRTY = {}, ENVOI = false, TMR = null, IDLE = null;

// observation automatique selon la note (sur 10). Modifie les paliers ici si besoin.
var PALIERS = [
  [10, 'عمل ممتاز'],
  [9,  'ممتاز'],
  [8,  'جيد جدا'],
  [7,  'جيد'],
  [6,  'عمل حسن'],
  [5,  'عمل متوسط'],
  [4,  'عمل دون المتوسط'],
  [2,  'ضعيف، يجب بذل مجهود أكبر'],
  [0,  'ضعيف جدا، يحتاج إلى دعم ومتابعة']
];
function obsAuto(n, max){
  var s = n * 10 / (max || 10);
  for(var i = 0; i < PALIERS.length; i++){ if(s >= PALIERS[i][0]) return PALIERS[i][1]; }
  return '';
}
function derniere(fe){ return fe.cols.length - 1; }
function autoDe(fe, lg){
  var j = derniere(fe), v = lg.v[j];
  return v === '' ? '' : obsAuto(Number(v), fe.cols[j].max);
}

function ouvrirFichier(r){
  NT = r; FI = 0; DIRTY = {}; ENVOI = false;
  NT.feuilles.forEach(function(fe){
    fe.lignes.forEach(function(lg){
      lg.v = lg.v.map(function(x){ return x === '' ? '' : String(Number(x)); });
      lg.auto = (lg.o === '' || lg.o === autoDe(fe, lg));
    });
  });
  $('nprof').textContent = r.nom;
  $('nclasse').textContent = r.classe ? ('القسم: ' + r.classe) : '';
  statut('ok');
  montrer('notes');
  dessinerTabs(); dessinerFeuille(); majProg();
  activite();
}

function cpt(fe){
  var f = 0, t = 0;
  fe.lignes.forEach(function(lg){ lg.v.forEach(function(x){ t++; if(x !== '') f++; }); });
  return { f:f, t:t };
}
function majProg(){
  var F = 0, T = 0;
  NT.feuilles.forEach(function(fe, i){
    var c = cpt(fe); F += c.f; T += c.t;
    var b = $('tabs').children[i];
    if(b){
      b.lastChild.textContent = c.f + '/' + c.t;
      b.classList.toggle('fini', c.f === c.t);
    }
  });
  var p = T ? Math.floor(F * 100 / T) : 0;
  $('nprogtxt').textContent = p + '%';
  $('nprogbar').style.width = p + '%';
}

function dessinerTabs(){
  var box = $('tabs'); box.innerHTML = '';
  NT.feuilles.forEach(function(fe, i){
    var b = el('button'); b.type = 'button';
    b.appendChild(document.createTextNode(fe.nom));
    var s = el('small'); b.appendChild(s);
    if(i === FI) b.classList.add('on');
    b.onclick = function(){
      FI = i;
      for(var k = 0; k < box.children.length; k++) box.children[k].classList.toggle('on', k === i);
      dessinerFeuille();
      $('main').scrollTop = 0;
    };
    box.appendChild(b);
  });
}

function dessinerFeuille(){
  var fe = NT.feuilles[FI], box = $('nliste'), refs = [];
  box.innerHTML = '';
  fe.lignes.forEach(function(lg, i){
    var card = el('div', 'nc'), top = el('div', 'nt');
    var num = el('span', 'num'); num.textContent = (i + 1 < 10 ? '0' : '') + (i + 1);
    var nom = el('span'); nom.textContent = lg.n;
    top.appendChild(num); top.appendChild(nom); card.appendChild(top);

    var g = el('div', 'ng ' + (fe.cols.length === 1 ? 'g1' : 'gn')), ins = [];
    fe.cols.forEach(function(c, j){
      var w = el('label', 'nf'), l = el('span', 'nl'), inp = el('input', 'in');
      l.textContent = c.l;
      inp.type = 'text'; inp.setAttribute('inputmode', 'decimal'); inp.setAttribute('autocomplete', 'off');
      inp.value = lg.v[j];
      if(lg.v[j] !== '') inp.classList.add('rempli');
      w.appendChild(l); w.appendChild(inp); g.appendChild(w);
      ins.push(inp);
    });
    var obs = el('input', 'io');
    obs.type = 'text'; obs.placeholder = 'الملاحظة'; obs.setAttribute('autocomplete', 'off'); obs.maxLength = 150;
    obs.value = lg.o;
    g.appendChild(obs);
    card.appendChild(g); box.appendChild(card);
    refs.push({ ins: ins, obs: obs });

    ins.forEach(function(inp, j){
      inp.addEventListener('input', function(){ surNote(fe, lg, j, inp, obs); });
      inp.addEventListener('blur', function(){
        if(inp.classList.contains('bad')){ inp.value = lg.v[j]; inp.classList.remove('bad'); }
      });
      inp.addEventListener('keydown', function(e){
        if(e.key === 'Enter'){
          e.preventDefault();
          var nx = refs[i + 1];
          if(nx) nx.ins[j].focus(); else inp.blur();
        }
      });
    });
    obs.addEventListener('input', function(){
      lg.o = obs.value;
      lg.auto = (lg.o === '' || lg.o === autoDe(fe, lg));
      marquer(fe, lg);
    });
    obs.addEventListener('keydown', function(e){
      if(e.key === 'Enter'){ e.preventDefault(); var nx = refs[i + 1]; if(nx) nx.obs.focus(); else obs.blur(); }
    });
  });
}

function chiffres(s){
  return s.replace(/[\u0660-\u0669]/g, function(d){ return String(d.charCodeAt(0) - 0x0660); })
          .replace(/[\u06F0-\u06F9]/g, function(d){ return String(d.charCodeAt(0) - 0x06F0); })
          .replace(/[,،٫]/g, '.').replace(/\s+/g, '');
}
function surNote(fe, lg, j, inp, obs){
  var raw = chiffres(inp.value), max = fe.cols[j].max;
  if(inp.value !== raw) inp.value = raw;
  var ok = raw === '' || (/^\d{1,2}(\.\d{0,2})?$/.test(raw) && Number(raw) <= max);
  if(!ok){
    inp.classList.add('bad');
    toast('الرجاء إدخال نقطة بين 0 و ' + max);
    return;
  }
  inp.classList.remove('bad');
  lg.v[j] = raw === '' ? '' : String(Number(raw));
  inp.classList.toggle('rempli', raw !== '');
  if(j === derniere(fe) && lg.auto){
    lg.o = autoDe(fe, lg);
    obs.value = lg.o;
  }
  marquer(fe, lg);
  majProg();
}

function marquer(fe, lg){
  DIRTY[FI + '|' + lg.r] = { fi: FI, fe: fe, lg: lg };
  statut('save');
  clearTimeout(TMR);
  TMR = setTimeout(envoyer, 1500);
  activite();
}

function statut(s){
  var e = $('sv');
  e.className = 'sv ' + s;
  e.textContent = s === 'ok' ? '✓ تم الحفظ' : (s === 'save' ? '...جارٍ الحفظ' : '⚠ لم يُحفظ — اضغط للمحاولة');
}
function enAttente(){ return ENVOI || Object.keys(DIRTY).length > 0; }

function envoyer(){
  clearTimeout(TMR);
  if(ENVOI || !NT) return;
  var cles = Object.keys(DIRTY);
  if(!cles.length){ statut('ok'); return; }
  var fi = cles[0].split('|')[0], lot = [], pris = {};
  cles.forEach(function(k){
    if(k.split('|')[0] !== fi) return;
    var e = DIRTY[k], v = {};
    e.fe.cols.forEach(function(c, j){ v[c.c] = e.lg.v[j]; });
    lot.push({ r: e.lg.r, id: e.lg.id, v: v, o: e.lg.o });
    pris[k] = e; delete DIRTY[k];
  });
  var feuille = NT.feuilles[Number(fi)].nom;
  ENVOI = true; statut('save');
  function echec(){
    ENVOI = false;
    Object.keys(pris).forEach(function(k){ if(!DIRTY[k]) DIRTY[k] = pris[k]; });
    statut('err');
    clearTimeout(TMR); TMR = setTimeout(envoyer, 6000);
  }
  appelPost({ action: 'sauver_notes', code: CODE, prof: PROF, pin: PIN, feuille: feuille, lignes: lot })
    .then(function(r){
      if(r && r.ok){
        ENVOI = false;
        if(Object.keys(DIRTY).length){ statut('save'); envoyer(); } else statut('ok');
      } else if(r && (r.err === 'faux' || r.err === 'bloque')){
        ENVOI = false; DIRTY = {}; NT = null; toast(messageErreur(r.err)); sortir();
      } else { echec(); }
    }, echec);
}

function quitterNotes(){
  if(enAttente() && !confirm('هناك تغييرات لم تُحفظ بعد. هل تريد الخروج؟')) return;
  fermerNotes();
}
function fermerNotes(){
  clearTimeout(TMR); clearTimeout(IDLE);
  NT = null; DIRTY = {}; ENVOI = false;
  montrer('rnotes');
  majEtat();
}
// déconnexion automatique après 10 min sans activité (si tout est enregistré)
function activite(){
  clearTimeout(IDLE);
  IDLE = setTimeout(function(){
    if(!NT) return;
    if(enAttente()){ envoyer(); activite(); return; }
    fermerNotes();
  }, 10 * 60 * 1000);
}
document.addEventListener('visibilitychange', function(){ if(document.hidden && NT) envoyer(); });
window.addEventListener('beforeunload', function(e){
  if(NT && enAttente()){ e.preventDefault(); e.returnValue = ''; }
});

var TT = null;
function toast(t){
  var e = $('toast'); e.textContent = t; e.style.display = 'block';
  clearTimeout(TT); TT = setTimeout(function(){ e.style.display = 'none'; }, 2200);
}


/* ===== ESPACE PERSONNEL DU PROF (le code personnel suffit) ===== */
var SUB0 = 'شهادات العمل، الشهادات المدرسية', MODEUI = 'prof', ESP = null, SELP = {}, COP_P = 1;
var MATS = { ar:'اللغة العربية', fr:'اللغة الفرنسية', en:'اللغة الإنجليزية', sp:'التربية البدنية' };
function setSub(t){ $('sub').textContent = t; }
function salut(){
  var hh; try{ hh = new Date(new Date().toLocaleString('en-US', { timeZone:'Africa/Algiers' })).getHours(); }catch(e){ hh = new Date().getHours(); }
  return hh < 12 ? 'صباح الخير' : 'مساء الخير';
}
function bloc(parent, titre, desc){
  var b = el('div', 'bloc'), t = el('h3'), p = el('p', 'bdesc');
  t.textContent = titre; p.textContent = desc; b.appendChild(t); b.appendChild(p); parent.appendChild(b); return b;
}
function barre(p){ var pg = el('div', 'pg'), i = el('i'); i.style.width = p + '%'; pg.appendChild(i); return pg; }
function ligneProf(n, m, p, s){
  var row = el('div', 'pr ' + (s === 'nofile' ? 'gris' : s)), a = el('span'), t = el('span');
  a.textContent = n + ' · ' + MATS[m];
  t.textContent = s === 'nofile' ? 'لا يوجد ملف' : (s === 'vert' ? '✓ 100%' : p + '%');
  row.appendChild(a); row.appendChild(t); return row;
}
function rub(parent, ico, cls, titre, desc, fn){
  var b = el('button', 'rub'); b.type = 'button';
  var i = el('span', 'ei ' + cls), t = el('span'), x = el('b'), s = el('small');
  i.textContent = ico; x.textContent = titre; s.textContent = desc; t.appendChild(x); t.appendChild(s);
  b.appendChild(i); b.appendChild(t); b.onclick = fn; parent.appendChild(b);
}
function sous(id, ico, titre){
  var s = $(id); s.innerHTML = '';
  var r = el('button', 'retour'); r.type = 'button'; r.innerHTML = '<svg><use href="#i-back"/></svg> رجوع';
  r.onclick = function(){ montrer('prof'); }; s.appendChild(r);
  var t = el('h2'); t.style.margin = '6px 0 14px'; t.textContent = ico + ' ' + titre; s.appendChild(t);
  return s;
}
function copiesBtns(get, set){
  var cp = el('div', 'copies'); cp.style.marginBottom = '12px';
  [1, 2, 3, 4].forEach(function(k){
    var x = el('button'); x.type = 'button'; x.textContent = k; if(k === get()) x.className = 'on';
    x.onclick = function(){ set(k); for(var i = 0; i < cp.children.length; i++) cp.children[i].className = (i + 1 === k ? 'on' : ''); };
    cp.appendChild(x);
  });
  return cp;
}
function afficherProf(d){
  ESP = d; MODEUI = 'prof';
  var keep = SELP; SELP = {}; d.cl.forEach(function(c){ SELP[c] = !!keep[c]; });
  setSub('فضاء الأستاذ(ة): ملفاتك ونقاطك وقوائم أقسامك');
  var h = $('prof'); h.innerHTML = '';
  var g = el('div', 'greet'), gh = el('div', 'gh'), gs = el('div', 'gs');
  gh.textContent = salut() + '، ' + (d.f ? 'أستاذة ' : 'أستاذ ') + d.pre;
  gs.textContent = MATS[d.m] + ' · ' + d.cl.join(' ، ');
  g.appendChild(gh); g.appendChild(gs); h.appendChild(g);
  rub(h, '📝', 'e-vert', 'حجز النقاط', 'املأ نقاط تلاميذ أقسامك، وتابع تقدّمك وتقدّم زملائك في الأقسام نفسها' + (d.s === 'nofile' ? '' : ' · ' + d.p + '%'), function(){ montrer('rnotes'); });
  rub(h, '🖨️', 'e-bleu', 'تحميل و طباعة قوائم قسمي أو أقسامي', 'حمّل قائمة التلاميذ PDF على هاتفك، أو اطبعها في طابعة الإدارة', function(){ montrer('rlistes'); });
  rub(h, '💼', 'e-or', 'طباعة شهادة عمل', 'اطبع شهادة العمل الخاصة بك بعدد النسخ الذي تريده', function(){ montrer('rattest'); });
  var av = el('div', 'avis'), ab = el('b'); ab.textContent = 'كلمة من الناظر'; av.appendChild(ab);
  ['هذا التطبيق ثمرة اجتهاد شخصي، استغرق إنجازه وتطويره أكثر من ثلاثة أشهر من العمل والجهد، وقد أُنجز بمبادرة تطوعية لتسهيل عمل الأساتذة وتوفير وقتهم وجهدهم، دون أي مقابل مادي، وخارج نطاق المهام الوظيفية.',
   'ويظل توفيره وصيانته مبادرة تطوعية لا التزامًا دائمًا، لذا يُرجى الاستفادة منه ما دام متاحًا، وإن تعطّل عدنا إلى الطريقة القديمة.',
   'نسأل الله أن يجعل فيه النفع والفائدة للجميع.'].forEach(function(t){ var p = el('p'); p.textContent = t; av.appendChild(p); });
  h.appendChild(av);
  var o = el('button', 'lien'); o.type = 'button'; o.style.marginTop = '10px'; o.textContent = 'تسجيل الخروج'; o.onclick = sortir; h.appendChild(o);

  /* rubrique 1 : حجز النقاط */
  var s1 = sous('rnotes', '📝', 'حجز النقاط');
  var n = bloc(s1, 'ملف النقاط ' + (d.tri ? '(' + d.tri + ')' : ''), 'املأ نقاط تلاميذ أقسامك مباشرة من هاتفك؛ يُحفظ كل تغيير تلقائيًا في ملفك الخاص.');
  var r = el('div', 'resume'), a = el('span'), pb = el('b');
  a.textContent = 'تقدّمك في حجز النقاط'; pb.textContent = d.s === 'nofile' ? '—' : d.p + '%';
  r.appendChild(a); r.appendChild(pb); n.appendChild(r); n.appendChild(barre(d.s === 'nofile' ? 0 : d.p));
  var bn = el('button', 'go'); bn.id = 'btnnotes'; bn.type = 'button'; bn.style.marginTop = '14px';
  bn.textContent = 'فتح ملف النقاط'; bn.onclick = ouvrirMesNotes; n.appendChild(bn);
  if(d.col && d.col.length){
    var c = bloc(s1, 'تقدّم زملائك في الأقسام نفسها', 'للاطلاع فقط: نسبة حجز النقاط لدى الأساتذة الذين يدرّسون الأقسام نفسها.');
    d.cl.forEach(function(cn){
      var li = d.col.filter(function(x){ return x.c.indexOf(cn) > -1; });
      if(!li.length) return;
      var t = el('div', 'chd'); t.textContent = cn; c.appendChild(t);
      li.forEach(function(x){ c.appendChild(ligneProf(x.n, x.m, x.p, x.s)); });
    });
  }

  /* rubrique 2 : listes */
  var s2 = sous('rlistes', '🖨️', 'تحميل و طباعة قوائم قسمي أو أقسامي');
  var l = bloc(s2, 'اختر القسم', 'اضغط على القسم (أو الأقسام) الذي تريده، ثم اختر: تحميل PDF على هاتفك، أو طباعة.');
  var ch = el('div', 'chips');
  d.cl.forEach(function(cn){
    var x = el('button', 'chip'); x.type = 'button'; x.textContent = cn;
    x.onclick = function(){ SELP[cn] = !SELP[cn]; x.classList.toggle('on', SELP[cn]); };
    ch.appendChild(x);
  });
  l.appendChild(ch);
  var bp = el('button', 'go'); bp.type = 'button'; bp.textContent = '⬇ تحميل القائمة PDF'; bp.onclick = function(){ telechargerPdf(bp); };
  l.appendChild(bp);
  var l2 = bloc(s2, 'الطباعة في المدرسة', 'عند الضغط على «طباعة» تكون الورقة جاهزة في طابعة الإدارة، تجدها عند مكتب الناظر.');
  var lb = el('p', 'lab'); lb.textContent = 'عدد النسخ'; l2.appendChild(lb);
  l2.appendChild(copiesBtns(function(){ return COP_P; }, function(k){ COP_P = k; }));
  var dg = el('div', 'deuxgo');
  [['طباعة بدون ختم', 0], ['طباعة مع ختم الناظر', 1]].forEach(function(z){
    var x = el('button', 'go' + (z[1] ? ' cach' : '')); x.type = 'button'; x.textContent = z[0];
    x.onclick = function(){ imprimerMesClasses(z[1], x); }; dg.appendChild(x);
  });
  l2.appendChild(dg);

  /* rubrique 3 : شهادة عمل */
  var s3 = sous('rattest', '💼', 'طباعة شهادة عمل');
  var w = bloc(s3, 'شهادة العمل الخاصة بك', 'ستُطبع الشهادة في المدرسة باسمك، اختر عدد النسخ ثم اضغط «طباعة».');
  var fi = el('div', 'fiche'), fs = el('small'), fb = el('b'); fs.textContent = 'الأستاذ(ة)'; fb.textContent = d.nom; fi.appendChild(fs); fi.appendChild(fb); w.appendChild(fi);
  var lb2 = el('p', 'lab'); lb2.textContent = 'عدد النسخ'; w.appendChild(lb2);
  w.appendChild(copiesBtns(function(){ return COP_A; }, function(k){ COP_A = k; }));
  var ba = el('button', 'go'); ba.type = 'button'; ba.textContent = 'طباعة'; ba.onclick = function(){ imprimerAttest(ba); }; w.appendChild(ba);
}
var COP_A = 1;
function imprimerAttest(btn){
  btn.disabled = true;
  appel({ action: 'imprimer_attestation', code: CODE, copies: COP_A })
    .then(function(r){ btn.disabled = false; toast(r === 'ok' ? 'تم إرسال الطلب، ستجد الشهادة في طابعة الإدارة ✓' : 'تعذّر إرسال الطلب'); },
          function(){ btn.disabled = false; toast('تعذّر الاتصال، حاول مرة أخرى'); });
}
function ouvrirMesNotes(){
  var b = $('btnnotes'); b.disabled = true; b.textContent = '...جارٍ فتح الملف';
  function fin(){ b.disabled = false; b.textContent = 'فتح ملف النقاط'; }
  appel({ action: 'ouvrir_notes', code: CODE, prof: '', pin: PIN })
    .then(function(r){ fin(); if(!r || r.err){ toast(messageErreur(r && r.err)); return; } ouvrirFichier(r); },
          function(){ fin(); toast('تعذّر الاتصال، حاول مرة أخرى'); });
}
function choisies(){ return ESP.cl.filter(function(c){ return SELP[c]; }); }

/* impression à distance */
function imprimerMesClasses(cachet, btn){
  var cs = choisies(); if(!cs.length){ toast('اختر قسمًا واحدًا على الأقل'); return; }
  btn.disabled = true;
  appel({ action: 'imprimer_prof_classes', code: CODE, classes: cs.join('|'), copies: COP_P, cachet: cachet })
    .then(function(r){ btn.disabled = false; toast(r === 'ok' ? 'تم إرسال أمر الطباعة إلى المدرسة ✓' : (r === 'partiel' ? 'أُرسلت بعض القوائم فقط' : 'تعذّر إرسال الطلب')); },
          function(){ btn.disabled = false; toast('تعذّر الاتصال، حاول مرة أخرى'); });
}

/* PDF sur le téléphone : la page dessine la liste (écriture arabe correcte) puis l'enveloppe dans un PDF */
function u8(dataUrl){ var s = atob(dataUrl.split(',')[1]), a = new Uint8Array(s.length); for(var i = 0; i < s.length; i++) a[i] = s.charCodeAt(i); return a; }
function pagesClasse(d){
  var W = 1240, H = 1754, M = 70, rows = d.lignes, n = rows.length, top = 330, bot = H - 90;
  var RH = Math.max(24, Math.min(50, Math.floor((bot - top) / (n + 1)))), fs = Math.max(14, Math.floor(RH * 0.5));
  var cols = [['الرقم', 80], ['اللقب والاسم', 460], ['تاريخ الازدياد', 200], ['رقم القيد', 190], ['ملاحظات', 170]];
  var F = function(px, b){ return (b ? 'bold ' : '') + px + 'px Tajawal, Tahoma, Arial, sans-serif'; };
  var c = document.createElement('canvas'); c.width = W; c.height = H;
  var x = c.getContext('2d'); x.fillStyle = '#fff'; x.fillRect(0, 0, W, H);
  x.direction = 'rtl'; x.textBaseline = 'middle'; x.textAlign = 'center'; x.fillStyle = '#111';
  x.font = F(30, 1); x.fillText(d.direction || '', W / 2, 90);
  x.font = F(27, 0); x.fillText(d.ecole || '', W / 2, 137);
  x.font = F(42, 1); x.fillText('قائمة تلاميذ القسم: ' + d.classe, W / 2, 215);
  x.font = F(25, 0); x.fillText('السنة الدراسية: ' + (d.annee || '') + '   ·   عدد التلاميذ: ' + n, W / 2, 268);
  var y = top;
  for(var i = -1; i < n; i++){
    var lg = i < 0 ? null : rows[i], xr = W - M;
    x.fillStyle = i < 0 ? '#e6f4ea' : '#fff'; x.fillRect(M, y, W - 2 * M, RH);
    x.strokeStyle = '#555'; x.lineWidth = 1.5; x.fillStyle = '#111';
    cols.forEach(function(cl, j){
      x.strokeRect(xr - cl[1], y, cl[1], RH);
      var t = i < 0 ? cl[0] : (j === 0 ? String(i + 1) : (j === 1 ? lg.n : (j === 2 ? lg.b : (j === 3 ? lg.r : ''))));
      x.font = F(i < 0 ? fs + 2 : fs, i < 0);
      if(j === 1 && i >= 0){ x.textAlign = 'right'; x.fillText(t, xr - 12, y + RH / 2 + 1); } else { x.textAlign = 'center'; x.fillText(t, xr - cl[1] / 2, y + RH / 2 + 1); }
      xr -= cl[1];
    });
    y += RH;
  }
  return [u8(c.toDataURL('image/jpeg', 0.9))];
}
function pdfDe(jpgs){
  var enc = new TextEncoder(), parts = [], off = 0, xr = [], N = jpgs.length, kids = [], i;
  function w(s){ var b = typeof s === 'string' ? enc.encode(s) : s; parts.push(b); off += b.length; }
  function obj(k, s){ xr[k] = off; w(k + ' 0 obj\n' + s + '\nendobj\n'); }
  for(i = 0; i < N; i++) kids.push((3 + 3 * i) + ' 0 R');
  w('%PDF-1.4\n');
  obj(1, '<</Type/Catalog/Pages 2 0 R>>');
  obj(2, '<</Type/Pages/Kids[' + kids.join(' ') + ']/Count ' + N + '>>');
  for(i = 0; i < N; i++){
    var pg = 3 + 3 * i, cs = 'q 595 0 0 842 0 0 cm /I Do Q';
    obj(pg, '<</Type/Page/Parent 2 0 R/MediaBox[0 0 595 842]/Resources<</XObject<</I ' + (pg + 2) + ' 0 R>>>>/Contents ' + (pg + 1) + ' 0 R>>');
    obj(pg + 1, '<</Length ' + cs.length + '>>\nstream\n' + cs + '\nendstream');
    xr[pg + 2] = off;
    w((pg + 2) + ' 0 obj\n<</Type/XObject/Subtype/Image/Width 1240/Height 1754/ColorSpace/DeviceRGB/BitsPerComponent 8/Filter/DCTDecode/Length ' + jpgs[i].length + '>>\nstream\n');
    w(jpgs[i]); w('\nendstream\nendobj\n');
  }
  var total = 3 * N + 3, sx = off;
  w('xref\n0 ' + total + '\n0000000000 65535 f \n');
  for(i = 1; i < total; i++) w(('0000000000' + xr[i]).slice(-10) + ' 00000 n \n');
  w('trailer\n<</Size ' + total + '/Root 1 0 R>>\nstartxref\n' + sx + '\n%%EOF');
  return new Blob(parts, { type: 'application/pdf' });
}
function enregistrer(blob, nom){
  var u = URL.createObjectURL(blob), a = document.createElement('a');
  a.href = u; a.download = nom; document.body.appendChild(a); a.click();
  setTimeout(function(){ document.body.removeChild(a); URL.revokeObjectURL(u); }, 4000);
}
function telechargerPdf(btn){
  var cs = choisies(); if(!cs.length){ toast('اختر قسمًا واحدًا على الأقل'); return; }
  btn.disabled = true; btn.textContent = '...جارٍ إعداد الملف';
  function fin(){ btn.disabled = false; btn.textContent = 'تحميل القائمة PDF'; }
  var pages = [];
  (window.document.fonts ? document.fonts.load('700 26px Tajawal', 'ابج').catch(function(){}) : Promise.resolve())
    .then(function(){
      return cs.reduce(function(pr, c){
        return pr.then(function(){ return appel({ action: 'classe_prof', code: CODE, classe: c }); })
          .then(function(d){ if(!d || !d.lignes) throw new Error('x'); pages = pages.concat(pagesClasse(d)); });
      }, Promise.resolve());
    })
    .then(function(){ enregistrer(pdfDe(pages), 'liste_' + cs.join('_').replace(/\s+/g, '') + '.pdf'); fin(); toast('تم تحميل الملف ✓'); })
    .catch(function(){ fin(); toast('تعذّر إعداد القائمة، حاول مرة أخرى'); });
}

/* ===== TABLEAU DE BORD DU DIRECTEUR (code 6280) ===== */
var OUVERTS = {};
function afficherDir(d){
  MODEUI = 'dir'; setSub('لوحة المتابعة · الإدارة');
  var b = $('dir'); b.innerHTML = '';
  var t = el('h2'); t.textContent = 'متابعة حجز النقاط'; t.style.marginBottom = '12px'; b.appendChild(t);
  var r = el('div', 'resume'), a = el('span'), pb = el('b');
  a.textContent = 'أنهى ' + d.fait + ' من ' + d.total + ' أستاذ(ة) ' + (d.tri ? '(' + d.tri + ')' : ''); pb.textContent = d.pct + '%';
  r.appendChild(a); r.appendChild(pb); b.appendChild(r); b.appendChild(barre(d.pct));
  var m = el('div', 'pg2'); m.textContent = 'متوسط الإنجاز: ' + d.moy + '%'; b.appendChild(m);
  var bt = el('button', 'lien'); bt.type = 'button'; bt.textContent = 'تحديث'; bt.onclick = majEtat; b.appendChild(bt);
  d.classes.forEach(function(c){
    var dt = el('details', 'dc'), sm = el('summary');
    var fait = c.profs.filter(function(x){ return x.s === 'vert'; }).length;
    sm.textContent = c.c + '  ·  ' + fait + '/' + c.profs.length;
    dt.appendChild(sm);
    if(OUVERTS[c.c]) dt.open = true;
    dt.addEventListener('toggle', function(){ OUVERTS[c.c] = dt.open; });
    c.profs.forEach(function(x){
      var row = ligneProf(x.n, x.m, x.p, x.s);
      if(x.s !== 'nofile'){
        var dl = el('button', 'dl'); dl.type = 'button'; dl.textContent = '⬇ الملف';
        dl.onclick = function(){ telechargerDir(x.n, dl); }; row.appendChild(dl);
      }
      dt.appendChild(row);
    });
    b.appendChild(dt);
  });
  var o = el('button', 'lien'); o.type = 'button'; o.textContent = 'تسجيل الخروج'; o.onclick = sortir; b.appendChild(o);
}
function telechargerDir(prof, btn){
  btn.disabled = true; var t0 = btn.textContent; btn.textContent = '...';
  function fin(){ btn.disabled = false; btn.textContent = t0; }
  appel({ action: 'fichier_dir', code: CODE, prof: prof })
    .then(function(r){
      fin(); if(!r || r.err){ toast(messageErreur(r && r.err)); return; }
      var s = atob(r.b64), a = new Uint8Array(s.length); for(var i = 0; i < s.length; i++) a[i] = s.charCodeAt(i);
      enregistrer(new Blob([a], { type: 'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet' }), r.name);
    }, function(){ fin(); toast('تعذّر الاتصال، حاول مرة أخرى'); });
}

$('env').textContent = HAS_GAS ? 'Apps Script' : 'GitHub';
window.addEventListener('error', function(e){ try{ toast('خطأ: ' + e.message); }catch(_){} });
creerClavier('a', 'clavier', 'cases', 'pinmsg', verifierEntree);
creerClavier('b', 'clavier2', 'cases2', 'pinmsg2', verifierProf);
</script>
</body>
</html>
