// À remplir quand ils seront prêts
const DOWNLOAD_URL = "downloads/LORE-Setup-0.1.0.0.exe";
const CONTACT_EMAIL = "";

// Réticules de démonstration
const S={"Croix":'<path d="M100 45V85M100 115V155M45 100H85M115 100H155"/>',"Point":'<circle cx="100" cy="100" r="7"/>',"Cercle":'<circle cx="100" cy="100" r="34"/><circle cx="100" cy="100" r="3"/>'};
const C={"Rose":"#ff5fc8","Violet":"#a86bff","Blanc":"#ffffff"};
const r=document.getElementById("r");
function group(id,obj,apply){const box=document.getElementById(id);Object.keys(obj).forEach((k,i)=>{const b=document.createElement("button");b.textContent=k;b.setAttribute("aria-pressed",!i);b.onclick=()=>{apply(obj[k]);[...box.children].forEach(x=>x.setAttribute("aria-pressed",x===b))};box.append(b)})}
group("shapes",S,v=>r.innerHTML=v);
group("colors",C,v=>r.parentNode.style.stroke=v);
r.innerHTML=S.Croix;

// Aperçus
const M={"Écran":["Résolution","Fréquence","Luminosité","Contraste","Saturation"],"Ton PC":["Informations matérielles","Surveillance"],"Micro":["Réglages du microphone"],"Casque":["Réglages audio"],"Webcam":["Sélection de la caméra","Réglages"],"Réseau":["Informations réseau","Test de vitesse"],"Réticules":["Réticules intégrés"]};
const view=document.getElementById("view");
function show(list){view.innerHTML=list.map(t=>`<div class="set">${t}<i></i></div>`).join("");view.style.animation="none";view.offsetWidth;view.style.animation=""}
group("tabs",M,show);
show(M["Écran"]);

if(DOWNLOAD_URL){
  const a=document.createElement("a");
  a.className="btn";a.href=DOWNLOAD_URL;a.download="";a.textContent="Télécharger pour Windows";
  document.getElementById("dl").replaceWith(a);
  document.getElementById("dl-info").textContent="Installateur Windows de LORE.";
}
if(CONTACT_EMAIL){
  document.getElementById("contact").innerHTML=`<a class="btn" href="mailto:${CONTACT_EMAIL}">Nous écrire</a>`;
}
