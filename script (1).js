
const $=(s,e=document)=>e.querySelector(s), $$=(s,e=document)=>[...e.querySelectorAll(s)];
const PHONE='923023009724';
const sendWA=t=>window.open(`https://wa.me/${PHONE}?text=${encodeURIComponent(t)}`,'_blank','noopener');
$('#year').textContent=new Date().getFullYear();

// Mobile menu
const burger=$('.burger');
burger.onclick=()=>burger.setAttribute('aria-expanded',$('nav').classList.toggle('open'));

// Scroll reveal
if('IntersectionObserver' in window){
  const io=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting){e.target.classList.add('show');io.unobserve(e.target)}}),{threshold:.08});
  $$('.reveal').forEach(el=>io.observe(el));
  const co=new IntersectionObserver(es=>es.forEach(e=>{
    if(!e.isIntersecting)return; co.unobserve(e.target);
    const end=+e.target.dataset.count; let n=0;
    const t=setInterval(()=>{e.target.textContent=++n; if(n>=end)clearInterval(t)},35);
  }));
  $$('[data-count]').forEach(el=>co.observe(el));
}else $$('.reveal').forEach(el=>el.classList.add('show'));

// Menu filters
$$('.filters button').forEach(b=>b.onclick=()=>{
  $$('.filters button').forEach(x=>x.classList.toggle('on',x===b));
  $$('.card').forEach(c=>{c.hidden=b.dataset.filter!=='all'&&c.dataset.cat!==b.dataset.filter;c.classList.add('show')});
});

// Order basket (saved across pages)
let cart={};
try{cart=JSON.parse(localStorage.getItem('ruhis-cafe-cart'))||{}}catch(e){}
const bag=document.createElement('button'), drawer=document.createElement('div');
bag.className='cart'; drawer.className='drawer'; drawer.hidden=true;
document.body.append(bag,drawer);
const total=()=>Object.values(cart).reduce((s,i)=>s+i.qty*i.price,0);
function draw(){
  const list=Object.entries(cart), count=list.reduce((s,[,i])=>s+i.qty,0);
  bag.hidden=!count; bag.textContent=`Your order (${count})`;
  if(!count)drawer.hidden=true;
  drawer.innerHTML='<h3>Your order</h3>'+list.map(([n,i])=>`<div class="line"><span>${n}<br>Rs ${(i.qty*i.price).toLocaleString()}</span><span><button data-n="${n}" data-d="-1">−</button> ${i.qty} <button data-n="${n}" data-d="1">+</button></span></div>`).join('')+`<p class="total">Total: Rs ${total().toLocaleString()}</p><button class="btn" data-send>Send on WhatsApp</button>`;
  try{localStorage.setItem('ruhis-cafe-cart',JSON.stringify(cart))}catch(e){}
}
bag.onclick=()=>drawer.hidden=!drawer.hidden;
drawer.onclick=e=>{
  const b=e.target.closest('button'); if(!b)return;
  if('send' in b.dataset){
    sendWA('Assalam o alaikum, I would like to order:\n'+Object.entries(cart).map(([n,i])=>`- ${n} x ${i.qty}`).join('\n')+`\nTotal: Rs ${total().toLocaleString()}`);return;
  }
  const n=b.dataset.n; cart[n].qty+=+b.dataset.d; if(cart[n].qty<1)delete cart[n]; draw();
};
$$('.add').forEach(b=>b.onclick=()=>{
  const {name,price}=b.dataset;
  cart[name]=cart[name]||{qty:0,price:+price}; cart[name].qty++; draw();
  b.textContent='Added ✓'; setTimeout(()=>b.textContent='Add to order',1200);
});
draw();

// Gallery lightbox
const box=$('.lightbox');
if(box){
  const shots=$$('.shot'); let at=0;
  const open=i=>{at=(i+shots.length)%shots.length;const s=shots[at];$('img',box).src=s.dataset.full;$('img',box).alt=s.dataset.title;$('figcaption',box).textContent=s.dataset.title;box.hidden=false};
  shots.forEach((s,i)=>s.onclick=()=>open(i));
  $('.close',box).onclick=()=>box.hidden=true;
  $('.prev',box).onclick=()=>open(at-1);
  $('.next',box).onclick=()=>open(at+1);
  addEventListener('keydown',e=>{if(box.hidden)return;if(e.key==='Escape')box.hidden=true;if(e.key==='ArrowLeft')open(at-1);if(e.key==='ArrowRight')open(at+1)});
}

// Order form
const form=$('#order');
if(form){
  form.elements.date.min=new Date().toLocaleDateString('en-CA');
  form.onsubmit=e=>{
    e.preventDefault();
    const d=Object.fromEntries(new FormData(form));
    sendWA(`New order request\nName: ${d.name}\nPhone: ${d.phone}\nItem: ${d.item}\nSize: ${d.size}\nDate: ${d.date}\nDetails: ${d.note}`);
  };
}
