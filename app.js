
function carrinho(){try{return JSON.parse(localStorage.focal_cart||'[]')}catch(e){return[]}}
function guardar(c){localStorage.focal_cart=JSON.stringify(c);contar();}
function contar(){let n=carrinho().reduce((a,i)=>a+i.q,0);document.querySelectorAll('#encCount').forEach(e=>{e.textContent=n>0?' ('+n+')':'';});let l=document.getElementById('loginBtn');if(l&&logado())l.textContent='Conta';}
function adicionar(id,comp,cor){let c=carrinho();let i=c.find(x=>x.id===id&&(x.comp||'')===(comp||'')&&(x.cor||'')===(cor||''));if(i)i.q++;else c.push({id:id,q:1,comp:comp||'',cor:cor||''});guardar(c);aviso('Adicionado à encomenda.');}
function aviso(t){let a=document.getElementById('aviso');if(!a){a=document.createElement('div');a.id='aviso';document.body.appendChild(a);}a.textContent=t;a.classList.add('show');clearTimeout(a._t);a._t=setTimeout(()=>a.classList.remove('show'),2600);}
document.addEventListener('DOMContentLoaded',function(){
 contar();
 let io=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting){e.target.classList.add('in');io.unobserve(e.target);}}),{threshold:.12});
 document.querySelectorAll('.rv').forEach(e=>io.observe(e));
 let hdr=document.querySelector('header');
 addEventListener('scroll',()=>{if(hdr)hdr.classList.toggle('solid',scrollY>40);},{passive:true});
 document.querySelectorAll('[data-rail]').forEach(b=>b.onclick=()=>{let r=document.getElementById(b.dataset.rail);r.scrollBy({left:(+b.dataset.dir)*Math.min(640,r.clientWidth*.85),behavior:'smooth'});});
});
function cardHTML(p){return '<article class="card rv in"><a class="cardimg" href="produto.html?id='+p.id+'"><img src="'+((window.IMG||{})[p.img]||'')+'" alt="'+p.nome+'"></a><div class="cardinfo"><h3>'+p.nome+'</h3><p>'+p.cor+'</p><div class="cardrow"><b>'+fmt(p.preco)+'</b><a class="btn small" href="produto.html?id='+p.id+'">Ver e encomendar</a></div></div></article>';}

document.addEventListener('DOMContentLoaded',function(){
 var b=document.getElementById('burger'),m=document.getElementById('menu');
 if(b&&m){var fecharMenu=function(){m.classList.remove('open');b.setAttribute('aria-expanded','false')};b.onclick=function(){m.classList.add('open');b.setAttribute('aria-expanded','true')};m.querySelector('.fechar').onclick=fecharMenu;m.querySelectorAll('a').forEach(function(a){a.onclick=fecharMenu});addEventListener('keydown',function(e){if(e.key==='Escape')fecharMenu()});}
 var slides=document.querySelectorAll('.hero .slide'),i=0;
 if(slides.length>1)setInterval(function(){slides[i].classList.remove('on');i=(i+1)%slides.length;slides[i].classList.add('on');},4200);
 document.querySelectorAll('.rail').forEach(function(r){
   var pausa=false;r.addEventListener('touchstart',function(){pausa=true},{passive:true});
   r.addEventListener('touchend',function(){setTimeout(function(){pausa=false},2600)},{passive:true});
   r.addEventListener('mouseenter',function(){pausa=true});r.addEventListener('mouseleave',function(){pausa=false});
   setInterval(function(){if(pausa)return;if(r.scrollLeft+r.clientWidth>=r.scrollWidth-8)r.scrollTo({left:0,behavior:'smooth'});else r.scrollBy({left:254,behavior:'smooth'});},3400);
 });
 document.querySelectorAll('[data-img]').forEach(function(e){e.src=(window.IMG||{})[e.dataset.img]||'';});
 var hv=document.getElementById('heroVideo');if(hv&&window.HERO_VIDEO){hv.poster=(window.IMG||{}).heroPoster||'';hv.src=window.HERO_VIDEO;hv.play().catch(function(){});}
});
