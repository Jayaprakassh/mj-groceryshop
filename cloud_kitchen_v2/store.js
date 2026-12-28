const KEY='cloudKitchen';
const blank={items:[],portfolio:[],requests:[],payments:[],cart:{},daily:[],upi:''};
let db={...blank};
function load(){try{db={...blank,...JSON.parse(localStorage.getItem(KEY))}}catch(e){}}
function save(){try{localStorage.setItem(KEY,JSON.stringify(db))}catch(e){alert('Could not save: browser storage is full or blocked.')}render()}
const $=s=>document.querySelector(s);
const esc=s=>String(s??'').replace(/[&<>"']/g,c=>'&#'+c.charCodeAt(0)+';');
const uid=()=>Date.now().toString(36)+Math.random().toString(36).slice(2,6);
const today=()=>new Date().toLocaleDateString('en-CA');
const list=(a,f,empty)=>a.length?a.map(f).join(''):`<p>${empty}</p>`;
const row=(html,cls='')=>`<div class="row ${cls}">${html}</div>`;
const btn=(act,id,label)=>`<button data-act="${act}" data-id="${id}">${label}</button>`;
const low=i=>i.stock<=i.min;
// Create one request per daily grocery, once a day
function dailyRequests(){let n=0;for(const g of db.daily)if(g.last!==today()){db.requests.unshift({id:uid(),text:`${g.name}, ${g.qty}`,type:'Daily grocery',date:today(),done:false});g.last=today();n++}return n}
const requestRow=r=>row(`<span>${esc(r.text)}<br><small>${r.type}, ${r.date}</small></span>${r.done?'Done':btn('done',r.id,'Mark done')}`);
const payRow=p=>row(`<span>₹${p.amount.toFixed(2)} ${esc(p.note)}<br><small>${p.date}${p.ref?', UTR '+esc(p.ref):''}</small></span>${p.paid?'Paid':btn('paid',p.id,'Confirm paid')}`);
function tabs(){document.querySelectorAll('nav button').forEach(b=>b.onclick=()=>{document.querySelectorAll('nav button').forEach(x=>x.removeAttribute('aria-current'));b.setAttribute('aria-current','page');document.querySelectorAll('main section').forEach(s=>s.hidden=s.id!==b.dataset.tab)})}
function start(actions){
 load();if(dailyRequests())save();tabs();render();
 document.addEventListener('click',e=>{const b=e.target.closest('[data-act]');if(b){actions[b.dataset.act](b.dataset.id);save()}});
 document.querySelectorAll('form').forEach(f=>f.onsubmit=e=>{e.preventDefault();actions[f.dataset.form](Object.fromEntries(new FormData(f)));f.reset();save()});
 window.addEventListener('storage',()=>{load();render()});
}
const markDone=id=>db.requests.find(r=>r.id===id).done=true;
function markPaid(id){const ref=prompt('UTR / reference number from your bank or UPI app');if(ref)Object.assign(db.payments.find(p=>p.id===id),{paid:true,ref})}
