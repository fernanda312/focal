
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
 if(b&&m){var fecharMenu=function(){m.classList.remove('open');document.body.classList.remove('menu-aberto');b.setAttribute('aria-expanded','false')};b.onclick=function(){m.classList.add('open');document.body.classList.add('menu-aberto');b.setAttribute('aria-expanded','true')};m.querySelector('.fechar').onclick=fecharMenu;m.querySelectorAll('a').forEach(function(a){a.onclick=fecharMenu});addEventListener('keydown',function(e){if(e.key==='Escape')fecharMenu()});}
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

/* focal5 — palavras do hero, parallax suave, progresso, títulos por palavra, variantes de entrada */
document.addEventListener('DOMContentLoaded',function(){
 var palavras=document.querySelectorAll('.hero-palavras .palavra'),pi=0;
 if(palavras.length>1)setInterval(function(){var atual=palavras[pi];atual.classList.remove('on');atual.classList.add('sai');pi=(pi+1)%palavras.length;palavras[pi].classList.remove('sai');palavras[pi].classList.add('on');setTimeout(function(){atual.classList.remove('sai')},850);},2400);
 var barra=document.createElement('div');barra.id='progresso';document.body.appendChild(barra);
 var filme=document.querySelector('.hero-filme video');
 addEventListener('scroll',function(){
   var max=document.documentElement.scrollHeight-innerHeight;
   barra.style.width=(max>0?(scrollY/max*100):0)+'%';
   if(filme&&scrollY<innerHeight)filme.style.transform='translateY('+(scrollY*.06)+'px)';
 },{passive:true});
 document.querySelectorAll('h2,.frase').forEach(function(el){
   var atraso=0;
   [...el.childNodes].forEach(function(n){
     if(n.nodeType!==3)return;
     var frag=document.createDocumentFragment();
     n.textContent.split(/(\s+)/).forEach(function(parte){
       if(!parte)return;
       if(/^\s+$/.test(parte)){frag.appendChild(document.createTextNode(' '));return;}
       var sp=document.createElement('span');sp.className='w';sp.textContent=parte;sp.style.transitionDelay=(atraso*70)+'ms';atraso++;frag.appendChild(sp);
     });
     el.replaceChild(frag,n);
   });
 });
 var io2=new IntersectionObserver(function(es){es.forEach(function(e){if(e.isIntersecting){e.target.classList.add('in');io2.unobserve(e.target);}});},{threshold:.15});
 document.querySelectorAll('h2,.frase,footer .grande').forEach(function(e){io2.observe(e);});
 document.querySelectorAll('.rv').forEach(function(e,i){
   if(e.classList.contains('vcard')||e.classList.contains('testi'))e.classList.add('cortina');
   else if(i%3===1)e.classList.add('esq');else if(i%3===2)e.classList.add('dir');
   io2.observe(e);
 });
 var fv=document.getElementById('filmeVideo');
 if(fv){fv.playbackRate=.8;fv.addEventListener('loadedmetadata',function(){try{fv.currentTime=2.6;}catch(e){}});fv.addEventListener('timeupdate',function(){if(fv.currentTime>6.4)fv.currentTime=2.6;});}
 var grelha=document.getElementById('grid'),filtros=document.getElementById('filters');
 if(grelha&&filtros)filtros.addEventListener('click',function(){grelha.classList.add('troca');setTimeout(function(){grelha.classList.remove('troca');},380);});
});

/* focal7 — vídeo degradê branco/preto de fundo (todo o site menos o hero): arranca sozinho, abranda, pausa com o menu aberto */
document.addEventListener('DOMContentLoaded',function(){
 var fv=document.getElementById('fundoVideo');
 if(!fv||!window.FUNDO)return;
 fv.poster=window.FUNDO.poster;fv.src=window.FUNDO.video;fv.playbackRate=.9;
 var tocar=function(){fv.play().catch(function(){});};
 tocar();
 document.addEventListener('visibilitychange',function(){if(document.hidden)fv.pause();else tocar();});
 var b=document.getElementById('burger');
 if(b)b.addEventListener('click',function(){setTimeout(function(){if(document.body.classList.contains('menu-aberto'))fv.pause();else tocar();},60);});
 var m=document.getElementById('menu');
 if(m){var obs=new MutationObserver(function(){if(m.classList.contains('open'))fv.pause();else tocar();});obs.observe(m,{attributes:true,attributeFilter:['class']});}
});
