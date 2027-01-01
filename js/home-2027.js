document.documentElement.classList.add('js');
const $=(s,root=document)=>root.querySelector(s), $$=(s,root=document)=>[...root.querySelectorAll(s)];
const clamp=(v,min=0,max=1)=>Math.max(min,Math.min(max,v));
const reduced=matchMedia('(prefers-reduced-motion: reduce)');
const header=$('.header'),progress=$('.reading-progress'),hero=$('.hero'),story=$('.story'),stage=$('.stage'),visual=$('.stage-visual'),steps=$$('.story-step'),demos=$$('.demo'),tabs=$$('.stage-tabs button'),meter=$('.stage-meter i'),stageLabel=$('#stage-label');
const labels=['Presença digital','Operação conectada','Automação inteligente','Inteligência de dados','Sistemas integrados','Arquitetura AWS'];
let active=-1,scrollQueued=false;
function activate(index){
 if(index===active)return;
 active=index;
 steps.forEach((e,i)=>e.classList.toggle('is-active',i===index));
 demos.forEach((e,i)=>{e.classList.toggle('active',i===index);e.setAttribute('aria-hidden',String(i!==index))});
 tabs.forEach((e,i)=>{if(i===index)e.setAttribute('aria-current','true');else e.removeAttribute('aria-current')});
 stageLabel.textContent=labels[index];
}
function updateScroll(){
 scrollQueued=false;
 const y=window.scrollY,vh=innerHeight,mobile=innerWidth<=760;
 header.classList.toggle('scrolled',y>25);
 progress.style.width=(100*clamp(y/Math.max(1,document.documentElement.scrollHeight-vh)))+'%';
 if(!reduced.matches&&y<vh*1.2)hero.style.setProperty('--hero-y',Math.min(95,y*.15)+'px');
 const stageBox=stage.getBoundingClientRect(),focus=mobile?clamp(stageBox.bottom+Math.max(100,(vh-stageBox.bottom)/2),vh*.38,vh*.87):vh*.52;
 let nearest=0,score=Infinity;
 steps.forEach((el,i)=>{const r=el.getBoundingClientRect();const d=focus>=r.top&&focus<=r.bottom?0:Math.min(Math.abs(focus-r.top),Math.abs(focus-r.bottom));if(d<score){score=d;nearest=i}});
 activate(nearest);
 const rect=steps[nearest].getBoundingClientRect();
 const part=clamp((focus-rect.top)/Math.max(1,rect.height));
 meter.style.transform='scaleX('+((nearest+part)/steps.length)+')';
 visual.style.setProperty('--phase',String(part));
}
function requestScroll(){if(!scrollQueued){scrollQueued=true;requestAnimationFrame(updateScroll)}}
addEventListener('scroll',requestScroll,{passive:true});addEventListener('resize',requestScroll);addEventListener('load',requestScroll);updateScroll();
tabs.forEach((btn,i)=>btn.addEventListener('click',()=>{
 const mobile=innerWidth<=760,offset=mobile?header.offsetHeight+stage.offsetHeight+9:header.offsetHeight;
 const y=window.scrollY+steps[i].getBoundingClientRect().top-offset;
 window.scrollTo({top:Math.max(0,y),behavior:reduced.matches?'instant':'smooth'});
}));
const menu=$('.menu-toggle'),nav=$('#nav');
menu.addEventListener('click',()=>{const open=nav.classList.toggle('open');menu.setAttribute('aria-expanded',String(open));menu.setAttribute('aria-label',open?'Fechar menu':'Abrir menu')});
$$('#nav a').forEach(a=>a.addEventListener('click',()=>{nav.classList.remove('open');menu.setAttribute('aria-expanded','false');menu.setAttribute('aria-label','Abrir menu')}));
const reveal=new IntersectionObserver(entries=>{entries.forEach(e=>{if(e.isIntersecting){e.target.classList.add('on');reveal.unobserve(e.target)}})},{threshold:.09});
$$('.reveal').forEach(el=>reveal.observe(el));
$$('.service-cta').forEach(a=>a.addEventListener('click',()=>{$('#contactSolution').value=a.dataset.service}));
const form=$('#contactForm');
form.addEventListener('submit',event=>{
 event.preventDefault();
 if(!form.reportValidity())return;
 const f=new FormData(form),channel=event.submitter?.value||'whatsapp';
 const info=['Olá, Santana Tech! Gostaria de solicitar um orçamento.','', 'Nome: '+f.get('name'),f.get('company')?'Empresa: '+f.get('company'):'',f.get('email')?'E-mail: '+f.get('email'):'',f.get('phone')?'WhatsApp: '+f.get('phone'):'','Solução: '+f.get('service'),'','Necessidade: '+f.get('message')].filter((v,i)=>v!==''||i===1).join('\n');
 if(channel==='email'){location.href='mailto:comercial@santanatechsp.com.br?cc='+encodeURIComponent('douglas@santanatechsp.com.br')+'&subject='+encodeURIComponent('Orçamento ('+f.get('service')+') - '+f.get('name'))+'&body='+encodeURIComponent(info)}
 else window.open('https://wa.me/5511956919990?text='+encodeURIComponent(info),'_blank','noopener,noreferrer');
});
/* A deliberately restrained stream of light gives the hero and the demonstrations depth.
   The canvas only animates when its section is visible; it does not intercept input. */
class Stream {
 constructor(canvas,mode){this.canvas=canvas;this.ctx=canvas.getContext('2d');this.mode=mode;this.visible=false;this.w=0;this.h=0;this.frame=0;this.points=Array.from({length:mode==='hero'?24:18},(_,i)=>({lane:i%5,offset:((i*0.381966)%1),speed:.026+(i%5)*.007,size:1+(i%3)*.6}));this.resize=new ResizeObserver(()=>{this.measure();if(reduced.matches)this.draw(0)});this.resize.observe(canvas);this.obs=new IntersectionObserver(([e])=>{this.visible=e.isIntersecting;this.schedule()},{threshold:0});this.obs.observe(canvas);this.measure();this.draw(0);}
 measure(){const r=this.canvas.getBoundingClientRect();this.w=Math.max(1,r.width);this.h=Math.max(1,r.height);this.dpr=Math.min(devicePixelRatio||1,2);this.canvas.width=this.w*this.dpr;this.canvas.height=this.h*this.dpr;this.ctx.setTransform(this.dpr,0,0,this.dpr,0,0)}
 path(u,lane){const w=this.w,h=this.h;if(this.mode==='hero'){return {x:u*w,y:h*(.48+lane*.034)+Math.sin(u*Math.PI*2.2+lane*.22)*h*.067+(u-.5)*h*.08}}return {x:u*w,y:h*(.28+lane*.11)+Math.sin(u*Math.PI*1.8+lane*.4)*h*.09}}
 draw(time){const ctx=this.ctx,w=this.w,h=this.h;ctx.clearRect(0,0,w,h);if(w<2||h<2)return;const hero=this.mode==='hero';ctx.lineWidth=.7;
 for(let lane=0;lane<5;lane++){ctx.beginPath();for(let j=0;j<=64;j++){const p=this.path(j/64,lane);if(j===0)ctx.moveTo(p.x,p.y);else ctx.lineTo(p.x,p.y)}ctx.strokeStyle=hero?'rgba(0,126,159,.075)':'rgba(0,130,163,.12)';ctx.stroke()}
 for(const point of this.points){const u=(point.offset+time*.001*point.speed)%1,p=this.path(u,point.lane),a=hero?.48:.64;ctx.beginPath();ctx.fillStyle='rgba(0,149,181,'+a+')';ctx.shadowBlur=8;ctx.shadowColor='#24a4c1';ctx.arc(p.x,p.y,point.size,0,Math.PI*2);ctx.fill();ctx.shadowBlur=0;const end=this.path(Math.max(0,u-.017),point.lane);ctx.beginPath();ctx.moveTo(end.x,end.y);ctx.lineTo(p.x,p.y);ctx.strokeStyle='rgba(0,140,170,.24)';ctx.stroke()}}
 schedule(){if(this.visible&&!this.frame&&!document.hidden&&!reduced.matches)this.frame=requestAnimationFrame(t=>{this.frame=0;this.draw(t);this.schedule()})}
}
const streams=[new Stream($('#hero-particles'),'hero'),new Stream($('#stage-particles'),'stage')];
document.addEventListener('visibilitychange',()=>streams.forEach(s=>s.schedule()));reduced.addEventListener?.('change',()=>streams.forEach(s=>{s.draw(0);s.schedule()}));
if(!reduced.matches){hero.addEventListener('pointermove',e=>{if(innerWidth<=760)return;const p=hero.getBoundingClientRect(),x=(e.clientX-p.width/2)/p.width;hero.style.setProperty('--hero-x',(-x*18)+'px')});hero.addEventListener('pointerleave',()=>hero.style.setProperty('--hero-x','0px'))}

/* Detailed service navigation: supports mouse, touch and keyboard. */
const serviceMenuToggle=$('.service-menu-toggle'), serviceMenu=$('#service-menu'), serviceWrap=$('.solutions-nav');
function setServiceMenu(open){
 serviceMenu.hidden=!open;
 serviceMenuToggle.setAttribute('aria-expanded',String(open));
 serviceMenuToggle.setAttribute('aria-label',open?'Fechar menu de soluções':'Abrir menu de soluções');
}
serviceMenuToggle.addEventListener('click',()=>setServiceMenu(serviceMenu.hidden));
document.addEventListener('click',event=>{if(!serviceWrap.contains(event.target))setServiceMenu(false)});
document.addEventListener('keydown',event=>{if(event.key==='Escape'){if(!serviceMenu.hidden){setServiceMenu(false);serviceMenuToggle.focus()}else if(nav.classList.contains('open')){nav.classList.remove('open');menu.setAttribute('aria-expanded','false');menu.setAttribute('aria-label','Abrir menu');menu.focus()}}});
menu.addEventListener('click',()=>{if(!nav.classList.contains('open'))setServiceMenu(false)});
