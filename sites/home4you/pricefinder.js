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
const CAT={all:['All projects','Every budget'],aff:['Affordable','HUDA flats · ready to move'],mid:['Mid-range','Starting ₹92 L – ₹3 Cr'],lux:['Luxury','Starting ₹3 Cr and above']};
const PAGE={'Central Park Delphine':'/projects/central-park-delphine','Eminence Kimberly Suites':'/projects/eminence-kimberly-suites','Experion Windchants':'/projects/experion-windchants','Krisumi Waterfall Residences':'/projects/krisumi-waterfall-residences','M3M Capital':'/projects/m3m-capital','M3M Crown':'/projects/m3m-crown','Puri Diplomatic Greens':'/projects/puri-diplomatic-greens','Puri Diplomatic Residences':'/projects/puri-diplomatic-residences','Puri Emerald Bay':'/projects/puri-emerald-bay','Sobha City':'/projects/sobha-city','Sobha International City':'/projects/sobha-international-city','Pareena Om Apartments':'https://pareenaom.home4you.in/'};
const TAG={aff:'Affordable · HUDA',mid:'Mid-range',lux:'Luxury'};
const BUD=[['any','Any',0,1e9],['50','Under ₹50 L',0,50],['100','₹50 L – 1 Cr',50,100],['200','₹1 – 2 Cr',100,200],['300','₹2 – 3 Cr',200,300],['500','₹3 – 5 Cr',300,500],['5c','₹5 Cr +',500,1e9]];
const BHK=[[0,'Studio'],[1,'1 BHK'],[2,'2 BHK'],[3,'3 BHK'],[4,'4 BHK +']];
const STS=[['any','Any'],['r','Ready to move'],['u','Under construction'],['n','New launch']];
const SLAB={r:['Ready to move','r'],u:['Under construction','u'],n:['New launch','n'],m:['Ready + new phases','r']};
const HASH={aff:'affordable',mid:'mid-range',lux:'luxury',all:'all'};
let started=false;
let S={cat:'all',bud:'any',bhk:[],sts:'any',sec:'',q:'',sort:'lo'};
try{Object.assign(S,JSON.parse(localStorage.getItem('h4y-finder')||'{}'))}catch(e){}
const h=location.hash.slice(1);for(const k in HASH)if(HASH[k]===h)S.cat=k;
const $=id=>document.getElementById(id);
const esc=s=>String(s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const fmt=v=>v>=100?'₹'+(+(v/100).toFixed(2))+' Cr':'₹'+v+' L';
const price=p=>p[5]?fmt(p[4])+' – '+fmt(p[5]):'From '+fmt(p[4]);
const secs=[...new Set(P.map(p=>p[1]))].sort((a,b)=>parseInt(a.replace(/\D/g,''))-parseInt(b.replace(/\D/g,'')));
$('sec').innerHTML='<option value="">All sectors</option>'+secs.map(s=>`<option>${esc(s)}</option>`).join('');
function match(p,skipCat){
 if(!skipCat&&S.cat!=='all'&&p[6]!==S.cat)return false;
 const b=BUD.find(x=>x[0]===S.bud);const hi=p[5]||p[4]*1.5;
 if(b&&!(p[4]<b[3]&&hi>=b[2]))return false;
 if(S.bhk.length&&!S.bhk.some(k=>k===4?p[2].some(x=>x>=4):p[2].includes(k)))return false;
 if(S.sts!=='any'&&!(p[3]===S.sts||(S.sts==='r'&&p[3]==='m')||(S.sts==='n'&&p[3]==='m')))return false;
 if(S.sec&&p[1]!==S.sec)return false;
 if(S.q&&!p[0].toLowerCase().includes(S.q.toLowerCase()))return false;
 return true}
function render(){
 try{localStorage.setItem('h4y-finder',JSON.stringify(S))}catch(e){}
 $('segs').innerHTML=Object.keys(CAT).map(k=>{const n=P.filter(p=>(k==='all'||p[6]===k)&&match(p,true)).length;
  return `<button class="seg" data-c="${k}" aria-pressed="${S.cat===k}"><em>${n}</em><strong>${CAT[k][0]}</strong><small>${CAT[k][1]}</small></button>`}).join('');
 $('bud').innerHTML=BUD.map(b=>`<button class="chip" data-b="${b[0]}" aria-pressed="${S.bud===b[0]}">${b[1]}</button>`).join('');
 $('bhk').innerHTML=BHK.map(b=>`<button class="chip" data-k="${b[0]}" aria-pressed="${S.bhk.includes(b[0])}">${b[1]}</button>`).join('');
 $('sts').innerHTML=STS.map(b=>`<button class="chip" data-s="${b[0]}" aria-pressed="${S.sts===b[0]}">${b[1]}</button>`).join('');
 $('sec').value=S.sec;$('q').value=S.q;$('sort').value=S.sort;
 $('note').classList.toggle('on',S.cat==='aff');
 let L=P.filter(p=>match(p));
 L.sort(S.sort==='az'?(a,b)=>a[0].localeCompare(b[0]):S.sort==='hi'?(a,b)=>b[4]-a[4]:(a,b)=>a[4]-b[4]);
 $('count').innerHTML=`${L.length} project${L.length===1?'':'s'} <span>· ${esc(CAT[S.cat][0])}</span>`;
 $('grid').innerHTML=L.length?L.map(p=>{const st=SLAB[p[3]];const homes=p[2].map(x=>x?x+'':'Studio').join(', ').replace(/(\d)$/,'$1 BHK').replace(/^Studio$/,'Studio');
  const msg=encodeURIComponent(`Hi Home4You Realty, I am interested in ${p[0]} (${p[1]}). Please share the latest price and availability.`);
  return `<article class="card"><span class="tag t-${p[6]}">${TAG[p[6]]}</span><h3>${esc(p[0])}</h3>
  <div class="meta"><span>${esc(p[1])}</span><span>${esc(homes)}</span></div>
  <div class="price">${price(p)}</div><span class="st ${st[1]}">● ${st[0]}</span>
  <div class="acts">${PAGE[p[0]]?`<a class="more" href="${PAGE[p[0]]}">Details</a>`:''}<a class="go" href="https://wa.me/917678587078?text=${msg}" target="_blank" rel="noopener">${PAGE[p[0]]?'WhatsApp us':'Enquire on WhatsApp'}</a></div></article>`}).join('')
  :`<div class="empty">No project matches all these filters.<br><button class="chip" id="clr2">Clear filters</button></div>`;
 if(history.replaceState&&started)history.replaceState(null,'','#'+HASH[S.cat]);
}
document.addEventListener('click',e=>{const t=e.target.closest('button');if(!t)return;
 if(t.dataset.c){S.cat=t.dataset.c}
 else if(t.dataset.b){S.bud=t.dataset.b}
 else if(t.dataset.k!==undefined){const k=+t.dataset.k;S.bhk=S.bhk.includes(k)?S.bhk.filter(x=>x!==k):[...S.bhk,k]}
 else if(t.dataset.s){S.sts=t.dataset.s}
 else if(t.id==='reset'||t.id==='clr2'){S={cat:S.cat,bud:'any',bhk:[],sts:'any',sec:'',q:'',sort:'lo'}}
 else return;render()});
$('q').addEventListener('input',e=>{S.q=e.target.value;render();$('q').focus()});
$('sec').addEventListener('change',e=>{S.sec=e.target.value;render()});
$('sort').addEventListener('change',e=>{S.sort=e.target.value;render()});
addEventListener('hashchange',()=>{const h=location.hash.slice(1);for(const k in HASH)if(HASH[k]===h){S.cat=k;render()}});
render();started=true;
}
