// Dwarka Expressway price list finder: category, budget, BHK, status, sector, search.
// Prices are indicative (December 2026). Edit the P list below to update.
{
// [name, sector, bhk list (0 = studio), status r/u/n/m, min lakh, max lakh or null, category]
const P=[
["Signature Global Solera", "Sector 107", [1, 2], "r", 44, 60, "aff"],
["Signature Global Solera 2", "Sector 107", [1, 2, 3], "r", 53, 74, "aff"],
["Signature Global Grand IVA", "Sector 103", [1, 2, 3], "r", 41, 90, "aff"],
["Signature Global The Millennia I & II", "Sector 37D", [1, 2, 3], "r", 47, 90, "aff"],
["Perfect Zara Aavaas", "Sector 104", [1, 2, 3], "r", 32, 65, "aff"],
["Zara Rossa", "Sector 112", [2, 3], "r", 58, 95, "aff"],
["Pareena Om Apartments", "Sector 112", [2], "r", 58, 70, "aff"],
["Pareena Laxmi Apartments", "Sector 99A", [1, 2, 3], "r", 43, 60, "aff"],
["ROF Aalayas 1 & 2", "Sector 102", [1, 2, 3], "r", 42, 87, "aff"],
["AVL 36", "Sector 36A", [1, 2], "r", 47, 102, "aff"],
["MRG The Skyline", "Sector 106", [2], "r", 65, 80, "aff"],
["Signature Global Proxima I & II", "Sector 89", [2, 3], "r", 58.5, 75, "aff"],
["Signature Global Superbia", "Sector 95", [2], "r", 68, 75, "aff"],
["Signature Global The Roselia 1 & 2", "Sector 95A", [2, 3], "r", 53, 73, "aff"],
["Signature Global Orchard Avenue", "Sector 93", [1, 2, 3], "r", 60, 90, "aff"],
["Signature Global Synera", "Sector 81", [1, 2, 3], "r", 39, 80, "aff"],
["MRG The Meridian", "Sector 89", [2, 3], "r", 62, 80, "aff"],
["MRG The Balcony", "Sector 93", [2], "r", 67.5, 77, "aff"],
["GLS Avenue 81", "Sector 81", [2], "r", 23, 65.5, "aff"],
["GLS Avenue 51", "Sector 92", [1, 2, 3], "r", 32.9, 73.2, "aff"],
["GLS South Avenue", "Sector 92", [2, 3], "r", 55.6, 73.9, "aff"],
["GLS Arawali Homes", "Sohna Sector 4", [2, 3], "r", 40, 65, "aff"],
["Godrej Summit", "Sector 104", [2, 3, 4], "r", 92, 204, "mid"],
["Eminence Kimberly Suites", "Sector 112", [0, 1], "r", 96, 130, "mid"],
["Hero Homes", "Sector 104", [2, 3], "r", 140, 250, "mid"],
["Shapoorji Joyville", "Sector 102", [2, 3, 4], "r", 145, 320, "mid"],
["Sobha Altus", "Sector 106", [0, 3, 4], "u", 170, 940, "mid"],
["Krisumi Waterfall Suites", "Sector 36A", [0, 1], "u", 175, 316, "mid"],
["Mahindra Aura", "Sector 110A", [2, 3, 4], "r", 185, 220, "mid"],
["Emaar Gurgaon Greens", "Sector 102", [3, 4], "r", 185, 355, "mid"],
["MRG Crown", "Sector 106", [3, 4], "u", 188, 243, "mid"],
["Emaar The 88", "Sector 112", [2, 3], "u", 190, null, "mid"],
["Tata La Vida", "Sector 113", [2, 3], "r", 190, 335, "mid"],
["Puri Emerald Bay", "Sector 104", [2, 3], "r", 210, 370, "mid"],
["Godrej Meridien", "Sector 106", [2, 3, 4], "r", 217, 440, "mid"],
["Tata Gurgaon Gateway", "Sector 113", [3, 4], "u", 221, 410, "mid"],
["M3M Capital", "Sector 113", [2, 3], "r", 230, 400, "mid"],
["Central Park Delphine", "Sector 104", [0, 1, 3, 4], "n", 240, 1500, "mid"],
["Sobha City", "Sector 108", [2, 3, 4], "r", 240, 590, "mid"],
["Emaar Imperial Gardens", "Sector 102", [2, 3], "r", 245, 293, "mid"],
["Smartworld One DXP", "Sector 113", [2, 3, 4], "u", 248, 550, "mid"],
["Krisumi Waterfall Residences", "Sector 36A", [2, 3, 4], "m", 253, 1334, "mid"],
["M3M Crown", "Sector 111", [3, 4], "u", 273, 520, "mid"],
["Puri Diplomatic Greens", "Sector 110A", [3, 4], "r", 286, 675, "mid"],
["Experion Windchants", "Sector 112", [3, 4, 5], "r", 354, 1400, "lux"],
["M3M Mansion", "Sector 113", [2, 3, 4], "u", 360, 770, "lux"],
["Krisumi Waterside Residences", "Sector 36A", [2, 3], "n", 365, 1232, "lux"],
["Emaar Urban Ascent", "Sector 112", [3, 4], "u", 379, 551, "lux"],
["Puri Diplomatic Residences", "Sector 111", [3, 4], "u", 400, 730, "lux"],
["Indiabulls Estate & Club", "Sector 104", [3, 4], "u", 420, 650, "lux"],
["Hero The Palatial", "Sector 104", [3, 4], "u", 455, 623, "lux"],
["Max Estate 360", "Sector 36A", [3, 4], "u", 496, 686, "lux"],
["Elan The Presidential", "Sector 106", [3, 4, 5], "u", 497, 820, "lux"],
["Sobha International City", "Sector 109", [4, 5], "r", 550, 1700, "lux"],
["Whiteland Westin Residences", "Sector 103", [3, 4], "u", 625, 1190, "lux"]
];
const CAT={all:['All projects','Every budget'],aff:['Affordable','HUDA · ready to move'],mid:['Mid-range','From ₹92 L to ₹3 Cr'],lux:['Luxury','From ₹3.5 Cr']};
const PAGE={'Central Park Delphine':'/projects/central-park-delphine','Eminence Kimberly Suites':'/projects/eminence-kimberly-suites','Experion Windchants':'/projects/experion-windchants','Krisumi Waterfall Residences':'/projects/krisumi-waterfall-residences','M3M Capital':'/projects/m3m-capital','M3M Crown':'/projects/m3m-crown','Puri Diplomatic Greens':'/projects/puri-diplomatic-greens','Puri Diplomatic Residences':'/projects/puri-diplomatic-residences','Puri Emerald Bay':'/projects/puri-emerald-bay','Sobha City':'/projects/sobha-city','Sobha International City':'/projects/sobha-international-city','Pareena Om Apartments':'https://pareenaom.home4you.in/'};
const IMG={'Central Park Delphine':'/img/projects/central-park-delphine.jpg','Eminence Kimberly Suites':'/img/projects/kimberly/exterior-lawn.jpg','Experion Windchants':'/img/projects/experion-windchants.jpg','Krisumi Waterfall Residences':'/img/projects/krisumi-waterfall-residences.jpg','M3M Capital':'/img/projects/m3m-capital.jpg','M3M Crown':'/img/projects/m3m-crown.jpg','Puri Diplomatic Greens':'/Puri%20Diplomatic%20Greens%20111.webp','Puri Diplomatic Residences':'/img/projects/puri-diplomatic-residences.jpg','Puri Emerald Bay':'/img/projects/puri-emerald-bay.jpg','Sobha City':'/img/projects/sobha-city.jpg','Sobha International City':'/img/projects/sobha-international-city.jpg'};
const TAG={aff:'Affordable · HUDA',mid:'Mid-range',lux:'Luxury'};
const BUD=[['any','Any budget',0,1e9],['50','Under ₹50 L',0,50],['100','₹50 L – 1 Cr',50,100],['200','₹1 – 2 Cr',100,200],['300','₹2 – 3 Cr',200,300],['500','₹3 – 5 Cr',300,500],['5c','₹5 Cr and above',500,1e9]];
const BHK=[[0,'Studio'],[1,'1 BHK'],[2,'2 BHK'],[3,'3 BHK'],[4,'4 BHK +']];
const STS=[['any','Any status'],['r','Ready to move'],['u','Under construction'],['n','New launch']];
const SLAB={r:['Ready to move','r'],u:['Under construction','u'],n:['New launch','n'],m:['Ready + new phases','r']};
const HASH={aff:'affordable',mid:'mid-range',lux:'luxury',all:'all'};
const DEF=()=>({bud:'any',bhk:[],sts:'any',sec:'',q:''});
let started=false;
let S={cat:'all',sort:'lo',...DEF()};
try{Object.assign(S,JSON.parse(localStorage.getItem('h4y-finder')||'{}'))}catch(e){}
if(!Array.isArray(S.bhk))S.bhk=[];
const h=location.hash.slice(1);for(const k in HASH)if(HASH[k]===h)S.cat=k;
const $=id=>document.getElementById(id);
const esc=s=>String(s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const fmt=v=>v>=100?'₹'+(+(v/100).toFixed(2))+' Cr':'₹'+v+' L';
const price=p=>p[5]?fmt(p[4])+' – '+fmt(p[5]):'From '+fmt(p[4]);
const homesText=p=>{const n=p[2].filter(x=>x>0);const s=p[2].includes(0)?['Studio']:[];if(n.length)s.push(n.join(', ')+' BHK');return s.join(' · ')};
const initials=n=>n.split(/\s+/).filter(w=>/^[A-Z]/.test(w)).slice(0,2).map(w=>w[0]).join('');
const secs=[...new Set(P.map(p=>p[1]))].sort((a,b)=>parseInt(a.replace(/\D/g,''))-parseInt(b.replace(/\D/g,'')));
$('sec').innerHTML='<option value="">All sectors</option>'+secs.map(s=>`<option>${esc(s)}</option>`).join('');
function match(p,skipCat){
 if(!skipCat&&S.cat!=='all'&&p[6]!==S.cat)return false;
 const b=BUD.find(x=>x[0]===S.bud);const hi=p[5]||p[4]*1.5;
 if(b&&!(p[4]<b[3]&&hi>=b[2]))return false;
 if(S.bhk.length&&!S.bhk.some(k=>k===4?p[2].some(x=>x>=4):p[2].includes(k)))return false;
 if(S.sts!=='any'&&!(p[3]===S.sts||(S.sts==='r'&&p[3]==='m')||(S.sts==='n'&&p[3]==='m')))return false;
 if(S.sec&&p[1]!==S.sec)return false;
 if(S.q){const q=S.q.toLowerCase();if(!(p[0].toLowerCase().includes(q)||p[1].toLowerCase().includes(q)))return false}
 return true}
const opt=(attr,val,label,on,type)=>`<button type="button" class="pf-opt" ${attr}="${val}" role="${type}" aria-checked="${on}"><i aria-hidden="true"></i>${esc(label)}</button>`;
function active(){const a=[];
 if(S.bud!=='any')a.push(['bud',BUD.find(b=>b[0]===S.bud)[1]]);
 S.bhk.forEach(k=>a.push(['bhk:'+k,BHK.find(b=>b[0]===k)[1]]));
 if(S.sts!=='any')a.push(['sts',STS.find(b=>b[0]===S.sts)[1]]);
 if(S.sec)a.push(['sec',S.sec]);
 if(S.q)a.push(['q','“'+S.q+'”']);
 return a}
function row(p){const st=SLAB[p[3]];const page=PAGE[p[0]];const img=IMG[p[0]];
 const msg=encodeURIComponent(`Hi Home4You Realty, I am interested in ${p[0]} (${p[1]}, Dwarka Expressway). Please share the latest price and availability.`);
 const media=img?`<img src="${img}" alt="" loading="lazy" decoding="async">`:`<span class="pf-mono" aria-hidden="true">${esc(initials(p[0]))}</span>`;
 return `<article class="pf-row">
  ${page?`<a class="pf-media" href="${page}" tabindex="-1" aria-hidden="true">${media}</a>`:`<div class="pf-media">${media}</div>`}
  <div class="pf-info"><span class="pf-tag t-${p[6]}">${TAG[p[6]]}</span><h3>${page?`<a href="${page}">${esc(p[0])}</a>`:esc(p[0])}</h3>
   <p class="pf-meta"><span>${esc(p[1])}</span><span>${esc(homesText(p))}</span><span class="pf-st ${st[1]}">${st[0]}</span></p></div>
  <div class="pf-price"><small>Indicative price</small><b>${price(p)}</b></div>
  <div class="pf-acts">${page?`<a class="btn btn-line btn-sm" href="${page}">Details</a>`:''}<a class="btn btn-dark btn-sm" href="https://wa.me/917678587078?text=${msg}" target="_blank" rel="noopener">Get price</a></div>
 </article>`}
function render(){
 try{localStorage.setItem('h4y-finder',JSON.stringify(S))}catch(e){}
 $('segs').innerHTML=Object.keys(CAT).map(k=>{const n=P.filter(p=>(k==='all'||p[6]===k)&&match(p,true)).length;
  return `<button type="button" class="pf-tab" data-c="${k}" aria-pressed="${S.cat===k}"><span><strong>${CAT[k][0]}</strong><small>${CAT[k][1]}</small></span><em>${n}</em></button>`}).join('');
 $('bud').innerHTML=BUD.map(b=>opt('data-b',b[0],b[1],S.bud===b[0],'radio')).join('');
 $('bhk').innerHTML=BHK.map(b=>opt('data-k',b[0],b[1],S.bhk.includes(b[0]),'checkbox')).join('');
 $('sts').innerHTML=STS.map(b=>opt('data-s',b[0],b[1],S.sts===b[0],'radio')).join('');
 $('sec').value=S.sec;if(document.activeElement!==$('q'))$('q').value=S.q;$('sort').value=S.sort;
 $('note').classList.toggle('on',S.cat==='aff');
 let L=P.filter(p=>match(p));
 L.sort(S.sort==='az'?(a,b)=>a[0].localeCompare(b[0]):S.sort==='hi'?(a,b)=>b[4]-a[4]:(a,b)=>a[4]-b[4]);
 const total=P.filter(p=>S.cat==='all'||p[6]===S.cat).length;const A=active();
 $('count').innerHTML=A.length?`<b>${L.length}</b> of ${total} ${esc(S.cat==='all'?'projects':CAT[S.cat][0].toLowerCase()+' projects')}`:`<b>${L.length}</b> ${esc(S.cat==='all'?'projects':CAT[S.cat][0].toLowerCase()+' projects')}`;
 $('open').textContent=A.length?`Filters (${A.length})`:'Filters';
 $('reset').hidden=!A.length;
 $('pills').innerHTML=A.map(([k,t])=>`<button type="button" class="fpill" data-x="${esc(k)}" aria-label="Remove filter: ${esc(t)}">${esc(t)} <span aria-hidden="true">×</span></button>`).join('')+(A.length>1?'<button type="button" class="fr-clear" data-x="all">Clear all</button>':'');
 $('grid').innerHTML=L.length?L.map(row).join('')
  :`<div class="pf-empty"><h3>No project matches all these filters</h3><p>Try removing a filter, or send us your budget and we’ll check resale units that aren’t listed here.</p><button type="button" class="btn btn-dark btn-sm" data-x="all">Clear all filters</button></div>`;
 if(history.replaceState&&started)history.replaceState(null,'','#'+HASH[S.cat]);
}
const side=$('filters');
const toggleSide=open=>{side.classList.toggle('open',open);$('open').setAttribute('aria-expanded',String(open));document.body.classList.toggle('pf-lock',open)};
document.addEventListener('click',e=>{const t=e.target.closest('button');if(!t)return;
 if(t.dataset.c){S.cat=t.dataset.c}
 else if(t.dataset.b){S.bud=t.dataset.b}
 else if(t.dataset.k!==undefined){const k=+t.dataset.k;S.bhk=S.bhk.includes(k)?S.bhk.filter(x=>x!==k):[...S.bhk,k]}
 else if(t.dataset.s){S.sts=t.dataset.s}
 else if(t.id==='reset'||t.dataset.x==='all'){Object.assign(S,DEF())}
 else if(t.dataset.x){const x=t.dataset.x;if(x.startsWith('bhk:'))S.bhk=S.bhk.filter(k=>k!==+x.slice(4));else S[x]=DEF()[x]}
 else if(t.id==='open'){toggleSide(true);return}
 else if(t.id==='done'){toggleSide(false);$('finder').scrollIntoView({behavior:'smooth'});return}
 else return;render()});
document.addEventListener('keydown',e=>{if(e.key==='Escape'&&side.classList.contains('open'))toggleSide(false)});
$('q').addEventListener('input',e=>{S.q=e.target.value.trim();render()});
$('sec').addEventListener('change',e=>{S.sec=e.target.value;render()});
$('sort').addEventListener('change',e=>{S.sort=e.target.value;render()});
addEventListener('hashchange',()=>{const h=location.hash.slice(1);for(const k in HASH)if(HASH[k]===h){S.cat=k;render()}});
render();started=true;
}
