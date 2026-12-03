const GH="https://github.com/blkBlank";
const PROJECTS=[
{id:"portfolio-web",title:"Portfolio personnel",cat:"Web",status:"ec",year:2026,emoji:"🌐",color:"#e53935,#7a1c1a",
  short:"Ce site : présenter mon parcours, mes compétences et mes réalisations.",tech:["HTML","CSS","JavaScript"],role:"Projet individuel",repo:"portfolio",
  summary:"Conception d’un site statique responsive, avec filtres de projets et formulaire de contact.",
  steps:[["Maquette et choix graphique",1],["Intégration HTML/CSS",1],["Interactivité en JavaScript",1],["Mise en ligne",0]]},

{id:"kepler",title:"Simulation du système solaire",cat:"Sciences",status:"done",year:2026,emoji:"🪐",color:"#1e3a8a,#0b1020",
  short:"Simulation physique des trajectoires des planètes en C, visualisée en 3D dans le navigateur.",tech:["C","CMake","JavaScript","Three.js"],role:"Projet de groupe (CIR1)",repo:"ProjetKepler",
  summary:"Calcul de l’accélération gravitationnelle entre les corps du système solaire, puis intégration numérique avec trois méthodes : Euler, Euler asymétrique et Runge-Kutta 2. Les trajectoires sont exportées en JSON, avec vérification de la conservation de l’énergie, puis affichées dans une page web 3D (Three.js).",
  steps:[["Modélisation physique (vecteurs, planètes, gravité)",1],["Méthodes d’intégration Euler, Euler asymétrique et RK2",1],["Contrôle de l’énergie et export JSON",1],["Visualisation 3D avec Three.js",1]]},

{id:"loup-garou",title:"Base de données Loup-Garou",cat:"Web",status:"done",year:2024,emoji:"🐺",color:"#6d28d9,#1f1235",
  short:"Application web PHP/MySQL pour gérer joueurs, rôles, camps et événements d’un jeu de Loup-Garou.",tech:["PHP","MySQL","HTML"],role:"Projet de bases de données",repo:"BDDloupGarou",
  summary:"Conception d’une base relationnelle (joueur, rôle, camp, événement, appartenir) et d’une interface PHP/PDO avec inscription et connexion par pseudo, puis création, modification et suppression des rôles, camps et événements.",
  steps:[["Modélisation et création de la base",1],["Connexion PDO et inscription des joueurs",1],["CRUD rôles, camps et événements",1],["Page de documentation",1]]},

{id:"doppelganger",title:"Doppelganger Game",cat:"Jeux",status:"done",year:2025,emoji:"👾",color:"#0ea5e9,#0c2a44",
  short:"Jeu d’arcade rétro en Pyxel créé pendant la Nuit du c0de.",tech:["Python","Pyxel"],role:"Nuit du c0de",repo:"doppelgangerGame",
  summary:"Un personnage se déplace sur plusieurs lignes et doit changer de forme pour correspondre aux ennemis qui arrivent, avec un système de score. Jeu réalisé en une nuit avec Pyxel (128×128).",
  steps:[["Déplacements du personnage",1],["Ennemis et collisions",1],["Changement de forme",1],["Score",1]]},

{id:"labyrinthe",title:"Labyrinthe Pyxel",cat:"Jeux",status:"done",year:2025,emoji:"🧩",color:"#16a34a,#0d3b1d",
  short:"Jeu de labyrinthe à deux joueurs en Python avec Pyxel.",tech:["Python","Pyxel"],role:"Projet individuel",repo:"labyrinthePyxel",
  summary:"Deux joueurs (classes Joueur et Joueur2) s’affrontent dans un labyrinthe. Les collisions sont détectées pixel par pixel sur les murs, avec un gagnant et un redémarrage de partie.",
  steps:[["Création des sprites et du décor",1],["Détection des collisions",1],["Mode deux joueurs",1],["Victoire et redémarrage",1]]},

{id:"manga-site",title:"MangaVerse – site de lecture",cat:"Web",status:"done",year:2025,emoji:"📖",color:"#f97316,#4a1d06",
  short:"Site de lecture de mangas : séries, chapitres, recherche et filtre par genre.",tech:["HTML","CSS","JavaScript"],role:"Projet individuel",repo:"SiteDeLecture",
  summary:"Site multi-pages (accueil, séries, page de chapitre, contact) avec recherche en direct, filtre par genre et formulaire de contact.",
  steps:[["Structure des pages HTML",1],["Mise en forme CSS",1],["Recherche et filtres en JavaScript",1],["Page de lecture d’un chapitre",1]]},

{id:"simon",title:"Jeu de Simon",cat:"Jeux",status:"done",year:2024,emoji:"🔴",color:"#eab308,#4a3a05",
  short:"Le jeu de mémoire Simon, en HTML/CSS/JavaScript.",tech:["HTML","CSS","JavaScript"],role:"Projet individuel",repo:"simon",
  summary:"L’ordinateur joue une séquence de couleurs de plus en plus longue que le joueur doit reproduire. Le jeu gère les vagues, le score et la fin de partie.",
  steps:[["Interface et boutons de couleur",1],["Génération de la séquence",1],["Vérification des clics du joueur",1],["Score et fin de partie",1]]}
];

const ST={done:"Terminé",ec:"En cours"};
const $=(s,r=document)=>r.querySelector(s);
const cover=p=>`<div class="cover" style="background:linear-gradient(135deg,${p.color})" aria-hidden="true">${p.emoji}</div>`;
const card=p=>`<a class="card" href="projet.html?id=${p.id}">${cover(p)}<div class="body"><div class="meta">${p.cat} · ${p.year} · <span class="${p.status}">${ST[p.status]}</span></div><h3>${p.title}</h3><p>${p.short}</p><div class="meta">${p.tech.join(" · ")}</div></div></a>`;

document.addEventListener("DOMContentLoaded",()=>{
  // En-tête et pied de page
  const page=location.pathname.split("/").pop()||"index.html";
  const links=[["Accueil","index.html"],["Parcours","index.html#parcours"],["Compétences","index.html#competences"],["Projets","projets.html"],["Contact","contact.html"]];
  $("#site-header").innerHTML=`<header><div class="wrap"><a href="index.html"><img src="images/logo.webp" alt="Logo MV – accueil" width="46" height="46"></a><button id="burger" aria-label="Menu" aria-expanded="false">☰</button><nav><ul>${links.map(([t,h])=>`<li><a href="${h}"${(h===page||(page==="projet.html"&&h==="projets.html"))?' aria-current="page"':""}>${t}</a></li>`).join("")}</ul></nav></div></header>`;
  $("#site-footer").innerHTML=`<footer><p>Matheo Vanacker · Prépa intégrée, ISEN Ouest · <a href="mailto:matheo.vanacker@isen-ouest.yncrea.fr">matheo.vanacker@isen-ouest.yncrea.fr</a></p><p> Copyright © Matheo Vanacker  ${new Date().getFullYear()} — Version 1.0</p></footer>`;
  const nav=$("nav"),bg=$("#burger");
  bg.onclick=()=>bg.setAttribute("aria-expanded",nav.classList.toggle("open"));
  nav.onclick=e=>e.target.tagName==="A"&&nav.classList.remove("open");

  // Bloc de contact index
  const t=$("#terminal");
  if(t)t.innerHTML=`<div class="term"><div class="bar">matheo@portfolio — zsh</div><pre><span class="p">~$</span> whoami\nMatheo Vanacker\n\n<span class="p">~$</span> cat contact.txt\n<span class="k">email    </span><a href="mailto:matheo.vanacker@isen-ouest.yncrea.fr">matheo.vanacker@isen-ouest.yncrea.fr</a>\n<span class="k">école    </span>ISEN Ouest\n\n<span class="p">~$</span> cat status.txt\n<span class="k">statut   </span>Étudiant, 2ᵉ année de prépa intégrée\n<span class="k">ouvert   </span>Stages, apprentissage, échanges, collaborations</pre></div><a class="btn" href="mailto:matheo.vanacker@isen-ouest.yncrea.fr">Envoyer un e-mail</a><a class="btn alt" href="contact.html">Formulaire de contact</a>`;

  // Accueil : premiers projets + compteur
  const feat=$("#featured");
  if(feat)feat.innerHTML=PROJECTS.slice(0,3).map(card).join("");
  const cnt=$("#nb-projets");if(cnt)cnt.textContent=PROJECTS.length;

  // Page projets : recherche + filtres
  const list=$("#projects");
  if(list){
  const q=$("#q"),c=$("#cat"),s=$("#st");
  c.innerHTML+=[...new Set(PROJECTS.map(p=>p.cat))].map(x=>`<option>${x}</option>`).join("");
  const draw=()=>{const r=PROJECTS.filter(p=>(!q.value.trim()||(p.title+p.tech.join(" ")).toLowerCase().includes(q.value.toLowerCase().trim()))&&(c.value==="all"||p.cat===c.value)&&(s.value==="all"||p.status===s.value));
    list.innerHTML=r.map(card).join("");$("#none").hidden=r.length>0};
  [q,c,s].forEach(e=>e.addEventListener("input",draw));draw();
  }

  // Page détail d’un projet
  const det=$("#detail");
  if(det){
  const i=Math.max(0,PROJECTS.findIndex(p=>p.id===new URLSearchParams(location.search).get("id"))),p=PROJECTS[i];
  document.title=`${p.title} – Portfolio Matheo Vanacker`;
  const done=p.steps.filter(x=>x[1]).length,a=PROJECTS[i-1],b=PROJECTS[i+1];
  det.innerHTML=`<div class="detail">${cover(p)}<div><h1>${p.title}</h1><p><span class="badge">${p.cat}</span><span class="badge ${p.status}">${ST[p.status]}</span></p><p><strong>Année :</strong> ${p.year}</p><p><strong>Cadre :</strong> ${p.role}</p><p><strong>Technologies :</strong> ${p.tech.map(t=>`<span class="chip">${t}</span>`).join("")}</p><p>${p.summary}</p>${p.github?`<p><a class="btn gh" href="${p.github}" target="_blank" rel="noopener noreferrer">Voir le code sur GitHub ↗</a></p>`:""}</div></div>
  <h2>Étapes du projet (${done}/${p.steps.length})</h2><ul class="steps">${p.steps.map(([t,d])=>`<li class="${d?"done":"wip"}">${d?"✓":"…"} ${t}</li>`).join("")}</ul>
  <div class="pn"><span>${a?`<a href="projet.html?id=${a.id}">← ${a.title}</a>`:""}</span><a href="projets.html">Tous les projets</a><span>${b?`<a href="projet.html?id=${b.id}">${b.title} →</a>`:""}</span></div>`;
  }

  // Formulaire de contact : ouvre le client mail avec le message pré-rempli
  const f=$("#contact-form");
  if(f)f.addEventListener("submit",e=>{e.preventDefault();
  const d=new FormData(f),sub=`[Portfolio] ${d.get("subject")} – ${d.get("name")}`,body=`${d.get("message")}\n\n${d.get("name")} (${d.get("email")})`;
  location.href=`mailto:matheo.vanacker@isen-ouest.yncrea.fr?subject=${encodeURIComponent(sub)}&body=${encodeURIComponent(body)}`;
  f.style.display="none";$("#ok").style.display="block"});

});
