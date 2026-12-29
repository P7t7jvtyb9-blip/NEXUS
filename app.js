const STORE='nexus-memory-v1';
let data=JSON.parse(localStorage.getItem(STORE)||'{"entries":[],"history":[]}');
const $=s=>document.querySelector(s);
const save=()=>localStorage.setItem(STORE,JSON.stringify(data));
const label={note:'Note',project:'Projet',idea:'Idée / objectif'};
function toast(msg){const t=$('#toast');t.textContent=msg;t.classList.add('show');setTimeout(()=>t.classList.remove('show'),2200)}
function counts(){ $('#projectCount').textContent=data.entries.filter(x=>x.type==='project').length;$('#noteCount').textContent=data.entries.filter(x=>x.type==='note').length;$('#ideaCount').textContent=data.entries.filter(x=>x.type==='idea').length;$('#favoriteCount').textContent=data.entries.filter(x=>x.favorite).length;$('#historyCount').textContent=data.history.length; }
function addHistory(view){data.history.unshift({view,at:new Date().toISOString()});data.history=data.history.slice(0,20);save();counts()}
function showView(view){
  document.querySelectorAll('.nav-item').forEach(b=>b.classList.toggle('active',b.dataset.view===view));
  const panel=$('#contentPanel');const titles={projects:'Mes projets',favorites:'Mes favoris',history:'Historique récent',notes:'Mes notes',ideas:'Idées & objectifs',stats:'Statistiques',explore:'Explorer',memory:'Ma mémoire',profile:'Mon profil',home:'Accueil'};
  if(view==='home'){panel.hidden=true;$('.quick-grid').hidden=false;$('.news').hidden=false;return}
  $('.quick-grid').hidden=true;$('.news').hidden=true;panel.hidden=false;
  let items=data.entries;
  if(view==='projects'||view==='notes'||view==='ideas')items=items.filter(x=>x.type==={projects:'project',notes:'note',ideas:'idea'}[view]);
  if(view==='favorites')items=items.filter(x=>x.favorite);
  if(view==='history'){panel.innerHTML=`<h2>${titles[view]}</h2>`+(data.history.length?data.history.map(h=>`<div class="entry"><strong>${h.view}</strong><small>${new Date(h.at).toLocaleString('fr-FR')}</small></div>`).join(''):'<p class="empty">Votre historique apparaîtra ici.</p>');addHistory(view);return}
  if(view==='stats'){panel.innerHTML=`<h2>Statistiques</h2><p class="empty">${data.entries.length} éléments enregistrés<br>${data.entries.filter(x=>x.type==='project').length} projets · ${data.entries.filter(x=>x.type==='note').length} notes · ${data.entries.filter(x=>x.type==='idea').length} idées</p>`;addHistory(view);return}
  if(view==='profile'){panel.innerHTML='<h2>Profil</h2><p class="empty">Votre espace personnel NEXUS. Les données de cette première version restent enregistrées sur cet appareil.</p><button class="primary" id="exportBtn">Exporter mes données</button>';$('#exportBtn').onclick=exportData;addHistory(view);return}
  if(view==='explore'||view==='memory'){panel.innerHTML=`<h2>${titles[view]}</h2><p class="empty">Explorez les informations que vous avez confiées à NEXUS.</p><button class="primary" id="addBtn">＋ Ajouter une information</button>`;$('#addBtn').onclick=openDialog;addHistory(view);return}
  panel.innerHTML=`<h2>${titles[view]}</h2><button class="primary" id="addBtn">＋ Ajouter</button>`+(items.length?items.map(entryHTML).join(''):'<p class="empty">Rien ici pour le moment. Ajoutez votre première information pour commencer à construire votre mémoire.</p>');
  $('#addBtn').onclick=openDialog;panel.querySelectorAll('[data-fav]').forEach(b=>b.onclick=()=>{const e=data.entries.find(x=>x.id===b.dataset.fav);e.favorite=!e.favorite;save();showView(view);counts()});addHistory(view);
}
function entryHTML(x){return `<article class="entry"><strong>${escapeHTML(x.title)} ${x.favorite?'★':''}</strong><small>${label[x.type]} · ${new Date(x.at).toLocaleDateString('fr-FR')}</small><p>${escapeHTML(x.body||'')}</p><button class="text-button" data-fav="${x.id}">${x.favorite?'Retirer des favoris':'☆ Ajouter aux favoris'}</button></article>`}
function escapeHTML(s=''){return s.replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]))}
function openDialog(){$('#entryForm').reset();$('#entryDialog').showModal()}
$('#entryForm').addEventListener('submit',e=>{e.preventDefault();data.entries.unshift({id:crypto.randomUUID(),title:$('#entryTitle').value.trim(),body:$('#entryBody').value.trim(),type:$('#entryType').value,at:new Date().toISOString(),favorite:false});save();$('#entryDialog').close();counts();showView($('#entryType').value==='project'?'projects':$('#entryType').value==='idea'?'ideas':'notes');toast('Information enregistrée dans NEXUS')});
document.querySelectorAll('[data-view]').forEach(b=>b.addEventListener('click',()=>showView(b.dataset.view)));
$('#searchInput').addEventListener('input',e=>{const q=e.target.value.trim().toLowerCase();if(!q){showView('home');return}const panel=$('#contentPanel');$('.quick-grid').hidden=true;$('.news').hidden=true;panel.hidden=false;panel.innerHTML='<h2>Résultats de recherche</h2>'+data.entries.filter(x=>(x.title+' '+x.body).toLowerCase().includes(q)).map(entryHTML).join('');if(!panel.innerHTML.includes('article'))panel.innerHTML+='<p class="empty">Aucun résultat pour cette recherche.</p>'});
$('#voiceBtn').onclick=()=>toast('La recherche vocale sera ajoutée dans une prochaine version.');
$('#settingsBtn').onclick=()=>toast('Paramètres : bientôt disponibles.');
$('#newsMore').onclick=()=>toast('Les actualités connectées seront ajoutées plus tard.');
function exportData(){const blob=new Blob([JSON.stringify(data,null,2)],{type:'application/json'});const a=document.createElement('a');a.href=URL.createObjectURL(blob);a.download='nexus-sauvegarde.json';a.click();URL.revokeObjectURL(a.href);toast('Sauvegarde préparée')}
counts();
if('serviceWorker' in navigator)window.addEventListener('load',()=>navigator.serviceWorker.register('./sw.js').catch(()=>{}));
