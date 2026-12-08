(function(){
'use strict';
const D=window.MM_DATA,$=(s,r=document)=>r.querySelector(s),$$=(s,r=document)=>[...r.querySelectorAll(s)];
const KEY='mm_state_v1',API='http://localhost:8080/api';
const fmt=n=>Number(n).toLocaleString('en-US')+' ETB';
const esc=s=>String(s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
let S={prices:{},fees:{},branch:{},cart:{},zone:'bole',promo:'',order:null,delay:false,owner:false};
try{Object.assign(S,JSON.parse(localStorage.getItem(KEY)||'{}'))}catch(e){}
S.owner=false;
const save=()=>{try{localStorage.setItem(KEY,JSON.stringify(S))}catch(e){}};
const price=i=>S.prices[i.id]??i.price, fee=z=>S.fees[z.id]??z.fee, byId=id=>D.menu.find(m=>m.id===id);
const LOCAL=location.protocol==='file:'||/^(localhost|127\.0\.0\.1)$/.test(location.hostname);
const api=(p,o)=>LOCAL?fetch(API+p,o).then(r=>r.ok?r.json():Promise.reject()).catch(()=>null):Promise.resolve(null);
function toast(t){const e=$('#toast');e.textContent=t;e.classList.add('on');clearTimeout(toast.t);toast.t=setTimeout(()=>e.classList.remove('on'),2200)}

/* ---------- photo layer ----------
   A dish photo is ONE <img>. The "Photo coming soon" tile is only drawn when a dish has no photo,
   or (via MMimgFail) when its file fails to load. It is never layered on top of a working photo. */
const MEDIA=D.media||{};
const soon=()=>`<div class="fb nophoto" aria-hidden="true"><svg><use href="#mm-logo"/></svg><span>Photo coming soon</span></div>`;
window.MMimgFail=function(img){
  console.warn('[Mery Meals] Image failed to load: '+img.getAttribute('src')+' — check the file name/path in js/data.js and /images');
  const ph=img.parentNode;img.remove();if(ph&&!ph.querySelector('.nophoto'))ph.insertAdjacentHTML('beforeend',soon());
};
function pic(m,eager){
  const src=D.photos&&D.photos[m.id],pos=(D.focus&&D.focus[m.id])||'50% 45%';
  return `<div class="ph">${src?`<img src="${src}" alt="${esc(m.name)}" ${eager?'loading="eager" fetchpriority="high"':'loading="lazy"'} decoding="async" style="object-position:${pos}" onerror="MMimgFail(this)">`:soon()}</div>`;
}
(function checkPhotos(){const seen={};Object.keys(D.photos||{}).forEach(id=>{const f=D.photos[id];if(seen[f])console.warn('[Mery Meals] "'+id+'" and "'+seen[f]+'" use the same photo file: '+f);seen[f]=id})})();
function vid(src){return `<video class="vid" autoplay muted loop playsinline preload="metadata" src="${src}" onerror="this.remove()" aria-hidden="true"></video>`}
function reveal(){const o=reveal.o||(reveal.o=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting){e.target.classList.add('in');reveal.o.unobserve(e.target);const t=e.target;setTimeout(()=>{t.style.transitionDelay=''},1100)}}),{threshold:.12}));$$('.card:not(.rv),.dcard:not(.rv),.promo:not(.rv),.row:not(.rv),.plate:not(.rv)').forEach((el,i)=>{el.classList.add('rv');el.style.transitionDelay=Math.min(i%6,5)*70+'ms';o.observe(el)})}
/* ---------- logo-safe render helpers ---------- */
function renderStatic(){
  const yr=$('#yr');if(yr)yr.textContent=new Date().getFullYear();const mh=$('#menu-hero-bg');if(mh)mh.innerHTML=pic(byId(D.hero||'tibs'),true);
  if(!$('#hero-art'))return;
  const hm=byId(D.hero||'tibs'),hsrc=D.heroPhoto||(D.photos&&D.photos[hm.id]),pos=(D.focus&&D.focus[hm.id])||'50% 50%';
  // The hero photo is shown at its natural 3:2 shape (never stretched), softly feathered into the page: no frame, border or circle.
  $('#hero-art').insertAdjacentHTML('afterbegin',`<div class="hv-img">${hsrc?`<img src="${hsrc}" alt="${esc(hm.name)}: freshly cooked lamb tibs with peppers" loading="eager" fetchpriority="high" decoding="async" style="object-position:${pos}" onerror="if(!this.dataset.f){this.dataset.f=1;this.src='${(D.photos&&D.photos[hm.id])||''}'}else{MMimgFail(this)}">`:soon()}${vid(MEDIA.heroVideo||'assets/video/hero.mp4')}</div>`);
  $('#hero-cap').innerHTML=`<small>Fresh from our Bole kitchen</small>${esc(hm.name)}`;
  const [pa,pb]=(D.plates||['tibs','doro']).map(byId);$('#plate-l').innerHTML=pic(pa);$('#plate-r').innerHTML=pic(pb);$('#cap-l').textContent=pa.name;$('#cap-r').textContent=pb.name;
  $('#promos').innerHTML=D.promos.map(p=>`<button class="promo" data-code="${p.code}"><b>${p.title}</b><em>${p.badge}</em><span>${p.text} <code>CODE: ${p.code}</code></span></button>`).join('');
}

/* ---------- drinks showcase (home page) ---------- */
function renderDrinks(){
  const g=$('#drink-grid');if(!g)return;
  g.innerHTML=D.menu.filter(m=>m.drink).map(m=>`<article class="dcard"><div class="dimg">${pic(m)}</div><div class="dbody2"><div><h3>${m.name}</h3><small>${m.am}</small></div><p>${m.desc}</p><div class="foot">${S.owner?`<label>ETB <input class="price-in" type="number" min="0" step="10" value="${price(m)}" data-price="${m.id}" aria-label="Price of ${m.name}"></label>`:`<span class="price">${fmt(price(m))}</span>`}<button class="btn sm" data-add="${m.id}">Add to Cart</button></div></div></article>`).join('');
  reveal();
}

/* ---------- 50/50 showcase ---------- */
let cur=0;
function renderShowcase(){
  if(!$('#shot'))return;
  const items=D.showcase.map(byId);
  $('#stage').insertAdjacentHTML('afterbegin',items.map((m,i)=>`<div class="layer${i?'':' on'}" data-i="${i}">${pic(m)}</div>`).join(''));
  $('#cats').innerHTML=['TRADITIONAL','FASTING','SPECIALS','COFFEE'].map(c=>`<button data-c="${c}">${c}</button>`).join('');
  drawRows();select(0);
  $('#cats').onclick=e=>{const b=e.target.closest('button');if(b)select(items.findIndex(m=>D.showcaseCat[m.id]===b.dataset.c))};
}
function drawRows(){
  if(!$('#rows'))return;
  const items=D.showcase.map(byId);
  $('#rows').innerHTML=items.map((m,i)=>`<div class="row${i===cur?' on':''}" data-i="${i}" tabindex="0" role="button" aria-label="Show ${m.name}"><span class="n">0${i+1}</span><div><h3>${m.name}${m.am?` <small style="font-size:.9rem;opacity:.7">(${m.am})</small>`:''}${m.veg?'<span class="tag">Vegetarian · Fasting</span>':''}</h3><p>${m.desc}</p></div><div class="pr">${fmt(price(m))}<button class="btn sm" data-add="${m.id}">+ Add</button></div></div>`).join('');
  $$('#rows .row').forEach(r=>{const go=()=>select(+r.dataset.i);r.onmouseenter=go;r.onfocus=go;r.onclick=e=>{if(!e.target.closest('[data-add]'))go()}});
}
function select(i){
  if(i<0||!$('#idx'))return;cur=i;const m=byId(D.showcase[i]);
  $$('#shot .layer').forEach((l,k)=>l.classList.toggle('on',k===i));
  $$('#rows .row').forEach((r,k)=>r.classList.toggle('on',k===i));
  $$('#cats button').forEach(b=>b.classList.toggle('on',b.dataset.c===D.showcaseCat[m.id]));
  $('#idx').innerHTML=`<span>0${i+1}</span>${m.name}`;
}

/* ---------- full menu ---------- */
const TABS=[['all','All Meals'],['signature','Signature Favorites'],['trad','Traditional Ethiopian Meals'],['veg','Vegetarian & Fasting'],['drink','Coffee & Drinks']];
const GROUPS=[['signature','Signature Favorites'],['trad','Traditional Ethiopian Meals'],['veg','Vegetarian & Fasting Meals'],['drink','Coffee & Drinks']];
let tab='all',q='',sort='';
const card=m=>`<article class="card"><div class="img">${pic(m)}</div><div class="body"><h3>${m.name}${m.veg?'<span class="tag">Vegetarian · Fasting</span>':''}</h3><small style="color:var(--accent-gold)">${m.am}</small><p>${m.desc}</p><div class="foot">${S.owner?`<label>ETB <input class="price-in" type="number" min="0" step="10" value="${price(m)}" data-price="${m.id}" aria-label="Price of ${m.name}"></label>`:`<span class="price">${fmt(price(m))}</span>`}<button class="btn sm" data-add="${m.id}">Add to Cart</button></div></div></article>`;
function renderMenu(){
  $('#tabs').innerHTML=TABS.map(([k,l])=>`<button data-t="${k}" class="${k===tab?'on':''}">${l}</button>`).join('');
  const list=D.menu.filter(m=>(tab==='all'||m.cat===tab)&&(m.name+' '+m.am+' '+m.ing+' '+m.desc).toLowerCase().includes(q));
  if(sort)list.sort((x,y)=>sort==='asc'?price(x)-price(y):price(y)-price(x));
  $('#grid').innerHTML=!list.length?'<p class="empty">No dishes match your search. Try “tibs”, “lentils” or clear the filter.</p>':(sort||q||tab!=='all')?list.map(card).join(''):GROUPS.map(([k,l])=>{const g=list.filter(m=>m.cat===k);return g.length?`<h3 class="gh">${l}</h3>`+g.map(card).join(''):''}).join('');
  reveal();
}

/* ---------- owner-editable branch details ---------- */
function renderBranch(){
  $$('[data-edit]').forEach(e=>{const k=e.dataset.edit;e.textContent=S.branch[k]||D.branch[e.dataset.default];e.contentEditable=S.owner;e.spellcheck=false;if(S.owner)e.setAttribute('role','textbox')});
  $$('[data-tel]').forEach(a=>a.href='tel:'+(S.branch.phone||D.branch.phoneDefault).replace(/[^\d+]/g,''));
  const ze=$('#zone-edit');if(ze)ze.innerHTML=D.zones.map(z=>`${z.name} — ${S.owner?`<input class="price-in" type="number" min="0" step="10" value="${fee(z)}" data-fee="${z.id}" aria-label="${z.name} fee"> ETB`:fmt(fee(z))}`).join('<br>');
}
document.addEventListener('input',e=>{
  const t=e.target;
  if(t.dataset.edit){const k=t.dataset.edit,v=t.textContent.trim();S.branch[k]=v;$$(`[data-edit="${k}"]`).forEach(o=>{if(o!==t)o.textContent=v||D.branch[o.dataset.default]});save();api('/branch',{method:'PUT',headers:{'Content-Type':'application/json'},body:JSON.stringify(S.branch)})}
  if(t.dataset.price){S.prices[t.dataset.price]=Math.max(0,+t.value||0);save();api('/menu/'+t.dataset.price,{method:'PUT',headers:{'Content-Type':'application/json'},body:JSON.stringify({price:S.prices[t.dataset.price]})})}
  if(t.dataset.fee){S.fees[t.dataset.fee]=Math.max(0,+t.value||0);save()}
});
function setOwner(on){S.owner=on;document.body.classList.toggle('owner',on);$('#owner-toggle').setAttribute('aria-pressed',on);renderMenu();renderDrinks();renderBranch();drawRows();select(cur);if(!$('#cart').classList.contains('on'))renderCart();toast(on?'Owner Edit on — prices & details are editable':'Changes saved')}

/* ---------- cart math ---------- */
function totals(){
  const lines=Object.entries(S.cart).map(([id,q])=>({m:byId(id),q})).filter(l=>l.m);
  const sub=lines.reduce((a,l)=>a+price(l.m)*l.q,0),z=D.zones.find(z=>z.id===S.zone);
  let f=fee(z),disc=0,note='';
  const hasBuna=S.cart.buna>0,hasMain=lines.some(l=>!l.m.drink);
  if(S.promo==='MERY10'){disc=Math.round(sub*.1)}
  else if(S.promo==='BUNACOMBO'){if(hasBuna&&hasMain)disc=40;else note='Add a main dish and Ethiopian Buna to unlock this combo.'}
  else if(S.promo==='SHAREFREE'){if(sub>=1500)f=0;else note='Add '+fmt(1500-sub)+' more food to get free delivery.'}
  if(!lines.length)f=0;
  return{lines,sub,f,disc,total:Math.max(0,sub+f-disc),note,z};
}
function add(id){S.cart[id]=(S.cart[id]||0)+1;save();renderCart();count();toast(byId(id).name+' added to cart')}
function count(){$('#cart-count').textContent=Object.values(S.cart).reduce((a,b)=>a+b,0)}
function openCart(o=true){$('#cart').classList.toggle('on',o);$('#scrim').classList.toggle('on',o);$('#cart').setAttribute('aria-hidden',!o);if(o)$('#cart-close').focus()}
const TRACK=['Order Confirmed','Preparing in Bole Kitchen','Out for Delivery'];
function renderCart(){
  const b=$('#cart-body');
  if(S.order){const o=S.order;
    const fresh=o.fresh;o.fresh=false;save();
    b.innerHTML=`<div class="success${fresh?' pop':''}" role="status" aria-live="polite"><svg viewBox="0 0 52 52" class="check" aria-hidden="true"><circle cx="26" cy="26" r="24"/><path d="M14 27l8 8 16-17"/></svg><h2>Your order has been placed successfully!</h2><p>Thank you, <b>${esc(o.name)}</b>. Our Bole kitchen is getting your meal ready.</p><p class="ref">Order number: <b>${o.ref}</b></p><p class="sm">Keep this number to follow up on your order. We will call you on ${esc(o.phone)} if we need anything.</p></div><ol class="track" aria-label="Order progress">${TRACK.map((t,i)=>`<li class="${i<o.step?'done':i===o.step?'now':''}"><i></i>${t}</li>`).join('')}</ol>${S.delay?'<div class="delay" role="alert"><b>Delivery delay:</b> Heavy traffic or high order volume is slowing us down. Your meal is still being prepared fresh — thank you for your patience.</div>':''}<p class="est">Exact arrival depends on distance from Bole, traffic, and order volume. Total payable: <b>${fmt(o.total)}</b></p><button class="btn sm" id="adv">Simulate next step</button> <button class="btn ghost sm" id="dly">${S.delay?'Clear delay alert':'Simulate delay alert (restaurant)'}</button> <button class="btn ghost sm" id="newo">Start new order</button>`;
    $('#adv').onclick=()=>{o.step=Math.min(2,o.step+1);save();renderCart()};$('#dly').onclick=()=>{S.delay=!S.delay;save();renderCart()};$('#newo').onclick=()=>{S.order=null;S.delay=false;save();renderCart()};return}
  const t=totals();
  if(!t.lines.length){b.innerHTML='<p class="empty" style="padding:40px 0">Your cart is empty. Add a dish from the menu to start your order.</p>';return}
  b.innerHTML=t.lines.map(l=>`<div class="ci"><div><b>${l.m.name}</b><br><small>${fmt(price(l.m))} each</small></div><div class="qty"><button data-q="${l.m.id}" data-d="-1" aria-label="Decrease">−</button>${l.q}<button data-q="${l.m.id}" data-d="1" aria-label="Increase">+</button></div></div>`).join('')+
  `<div class="field"><label for="zone">Delivery zone</label><select id="zone">${D.zones.map(z=>`<option value="${z.id}"${z.id===S.zone?' selected':''}>${z.name} — ${fmt(fee(z))}</option>`).join('')}</select></div>
  <div class="promo-row"><input id="promo" placeholder="Promo code" value="${S.promo}" aria-label="Promo code"><button class="btn sm" id="apply">Apply</button></div><p class="msg" id="pmsg">${t.note}</p>
  <div class="sum"><div><span>Food Subtotal</span><span>${fmt(t.sub)}</span></div><div><span>Delivery Fee (${t.z.name})</span><span>${fmt(t.f)}</span></div>${t.disc?`<div><span>Promo (${S.promo})</span><span>−${fmt(t.disc)}</span></div>`:''}<div class="tot"><span>Total Payable</span><span>${fmt(t.total)}</span></div></div>
  <p class="est">Estimated delivery: up to 30 minutes where feasible. Exact arrival depends on your distance from our Bole branch, traffic conditions, and order volume.</p>
  <div class="field"><label for="f-name">Full name</label><input id="f-name" autocomplete="name"></div><div class="field"><label for="f-phone">Contact phone</label><input id="f-phone" type="tel" autocomplete="tel"></div><div class="field"><label for="f-area">Delivery area / landmark</label><input id="f-area"></div><div class="field"><label for="f-note">Special instructions</label><textarea id="f-note" rows="2"></textarea></div>
  <p class="msg" id="emsg" role="alert"></p><button class="btn" id="place" style="width:100%">PLACE ORDER · ${fmt(t.total)}</button>`;
}
document.addEventListener('click',e=>{
  const t=e.target,c=s=>t.closest(s);
  if(c('[data-add]')){e.stopPropagation();add(c('[data-add]').dataset.add)}
  else if(c('[data-t]')){tab=c('[data-t]').dataset.t;renderMenu()}
  else if(c('[data-q]')){const id=c('[data-q]').dataset.q;S.cart[id]=(S.cart[id]||0)+ +c('[data-q]').dataset.d;if(S.cart[id]<=0)delete S.cart[id];save();renderCart();count()}
  else if(c('.promo')){S.promo=c('.promo').dataset.code;save();renderCart();openCart();toast('Promo '+S.promo+' applied')}
  else if(c('#apply')){const v=$('#promo').value.trim().toUpperCase();if(!v||D.promos.some(p=>p.code===v)){S.promo=v;save();renderCart()}else $('#pmsg').textContent='That code isn’t valid. Try MERY10, BUNACOMBO or SHAREFREE.'}
  else if(c('#place'))place();
  else if(c('#cart-btn'))openCart();else if(c('#cart-close')||c('#scrim'))openCart(false);
  else if(c('#owner-toggle')||c('#owner-toggle-m'))setOwner(!S.owner);
  else if(c('#menu-btn')){const o=$('#mdrawer').classList.toggle('on');$('#menu-btn').setAttribute('aria-expanded',o)}
  else if(c('#mdrawer a'))$('#mdrawer').classList.remove('on');
});
document.addEventListener('change',e=>{if(e.target.id==='zone'){S.zone=e.target.value;save();renderCart()}});
document.addEventListener('keydown',e=>{if(e.key==='Escape')openCart(false);if(e.key==='Enter'&&e.target.classList.contains('row'))select(+e.target.dataset.i)});
$('#search').addEventListener('input',e=>{q=e.target.value.trim().toLowerCase();renderMenu()});
$('#sort').addEventListener('change',e=>{sort=e.target.value;renderMenu()});
function place(){
  const n=$('#f-name').value.trim(),p=$('#f-phone').value.trim(),a=$('#f-area').value.trim();
  if(!n||!/^[+\d][\d\s-]{6,}$/.test(p)||!a){$('#emsg').textContent='Please enter your name, a valid phone number, and delivery area.';return}
  const t=totals(),o={ref:'MM-'+Date.now().toString(36).toUpperCase().slice(-5),name:n,phone:p,area:a,notes:$('#f-note').value,zone:S.zone,promo:S.promo,items:t.lines.map(l=>({id:l.m.id,qty:l.q,unitPrice:price(l.m)})),subtotal:t.sub,deliveryFee:t.f,discount:t.disc,total:t.total,step:0,fresh:true};
  api('/orders',{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify(o)});
  S.order=o;S.cart={};S.promo='';save();count();renderCart();$('#cart-body').scrollTop=0;toast('Your order has been placed successfully!');
  setTimeout(()=>{if(S.order&&S.order.step<1){S.order.step=1;save();if($('#cart').classList.contains('on')&&S.order)renderCart()}},4000);
}

/* ---------- steam animation ----------
   Soft, wispy plumes rise from the food, drift sideways with a little turbulence, swell and fade out above the plate.
   Each puff is a pre-drawn smoky sprite (several overlapping soft blobs), so it looks like vapour rather than round dots. */
function steam(){
  const cv=$('#steam');if(!cv)return;
  const x=cv.getContext('2d'),still=matchMedia('(prefers-reduced-motion:reduce)').matches;
  let W=0,H=0,ps=[],running=true,last=0;
  const rnd=(a,b)=>a+Math.random()*(b-a);
  // 1) build a few smoky sprites
  const sprites=[];
  for(let k=0;k<6;k++){
    const c=document.createElement('canvas');c.width=c.height=160;const g=c.getContext('2d');
    for(let i=0;i<16;i++){
      const px=80+rnd(-34,34),py=80+rnd(-34,34),r=rnd(22,52),gr=g.createRadialGradient(px,py,0,px,py,r);
      gr.addColorStop(0,'rgba(255,250,244,'+rnd(.14,.26)+')');gr.addColorStop(.55,'rgba(255,250,244,'+rnd(.05,.1)+')');gr.addColorStop(1,'rgba(255,250,244,0)');
      g.fillStyle=gr;g.beginPath();g.arc(px,py,r,0,6.283);g.fill();
    }
    sprites.push(c);
  }
  // 2) the canvas is taller than the photo so the steam can float up past its top edge.
  //    srcs = where on the food (as fractions of the photo) the steam is released.
  const TOP=.42,srcs=[[.30,.46],[.42,.40],[.54,.44],[.66,.42],[.76,.50],[.36,.58],[.60,.56]];
  const size=()=>{W=cv.width=cv.offsetWidth;H=cv.height=cv.offsetHeight};
  const spawn=(p,warm)=>{
    const s=srcs[Math.floor(Math.random()*srcs.length)],ph=H/(1+TOP);          // ph = photo height in canvas px
    p.sx=W*(.06/1.12)+(s[0]*W*(1/1.12))+rnd(-.025,.025)*W;                   // photo is inset 6% each side of the canvas
    p.y=H-(1-s[1])*ph+rnd(-8,8);p.x=p.sx;p.sp=sprites[Math.floor(Math.random()*sprites.length)];
    p.life=warm?Math.random():0;p.dur=rnd(5.5,9);p.rise=rnd(.075,.13)*ph;        // px per second, as a fraction of the photo height
    p.sz=rnd(.36,.7)*ph*.34;p.grow=rnd(1.7,2.6);p.ph=rnd(0,6.28);p.f=rnd(.5,1.1);p.amp=rnd(.012,.03)*W;p.rot=rnd(0,6.28);p.rs=rnd(-.12,.12);p.max=rnd(.55,.95);
    p.y0=p.y;return p;
  };
  const step=dt=>{
    x.clearRect(0,0,W,H);
    for(const p of ps){
      p.life+=dt/p.dur;if(p.life>=1){spawn(p,false);continue}
      const t=p.life;
      p.y=p.y0-t*p.dur*p.rise*(1+.35*t);                                          // accelerates a little as it rises
      p.ph+=dt*p.f;p.rot+=dt*p.rs;
      p.x=p.sx+Math.sin(p.ph)*p.amp*(.3+t*1.6)+t*t*W*.035;                          // meanders more as it climbs, light breeze to the right
      const a=Math.min(1,t/.14)*Math.pow(1-t,1.55)*p.max;                            // fade in quick, long soft fade out
      const sz=p.sz*(.55+p.grow*t);
      x.globalAlpha=a;x.save();x.translate(p.x,p.y);x.rotate(p.rot);x.drawImage(p.sp,-sz/2,-sz/2,sz,sz);x.restore();
    }
    x.globalAlpha=1;
  };
  const init=()=>{size();ps=[];for(let i=0;i<64;i++)ps.push(spawn({},true));step(0)};
  init();let rt;addEventListener('resize',()=>{clearTimeout(rt);rt=setTimeout(init,150)});
  if(still)return;                                                                 // reduced motion: one calm still frame of steam
  const loop=t=>{
    if(!running){last=0;return}
    const dt=last?Math.min((t-last)/1000,.06):.016;last=t;step(dt);requestAnimationFrame(loop);
  };
  // only animate while the hero is on screen and the tab is visible
  const go=()=>{if(!running){running=true;requestAnimationFrame(loop)}};
  new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting)go();else running=false}),{threshold:0}).observe(cv);
  document.addEventListener('visibilitychange',()=>{if(document.hidden)running=false;else go()});
  requestAnimationFrame(loop);
}

/* ---------- init ---------- */
renderStatic();if($('#story-vid'))$('#story-vid').innerHTML=vid(MEDIA.storyVideo||'assets/video/story.mp4');renderShowcase();renderMenu();renderDrinks();renderBranch();count();renderCart();steam();reveal();
if(matchMedia('(prefers-reduced-motion:reduce)').matches)$$('video').forEach(v=>{v.removeAttribute('autoplay');v.pause()});
else if($('#hero-art')){const hc=$('#hero-art');addEventListener('scroll',()=>{hc.style.transform='translateY('+Math.min(scrollY,600)*.06+'px)'},{passive:true})}
api('/menu').then(list=>{if(Array.isArray(list)){list.forEach(m=>{if(m.id&&typeof m.price==='number'&&!(m.id in S.prices))S.prices[m.id]=m.price});renderMenu();renderDrinks();drawRows();select(cur)}});
const secs=$$('main section[id]'),nav=$$('.links a');
new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting)nav.forEach(a=>a.classList.toggle('on',a.getAttribute('href')==='#'+e.target.id))}),{rootMargin:'-45% 0px -50% 0px'}).observe&&secs.forEach(s=>new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting)nav.forEach(a=>a.classList.toggle('on',a.getAttribute('href')==='#'+e.target.id))}),{rootMargin:'-45% 0px -50% 0px'}).observe(s));
})();
