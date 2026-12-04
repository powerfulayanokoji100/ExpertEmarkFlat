(function(){
const hero=document.getElementById('hero'),hd=document.getElementById('hd'),bg=document.getElementById('bg');
const links=[...hd.querySelectorAll('.hd-nav a')],secs=links.map(a=>document.querySelector(a.getAttribute('href')));
let tk=0;function hdUpd(){tk=0;hd.classList.toggle('solid',scrollY>=hero.offsetHeight-hero.querySelector('.stage').offsetHeight-4);let c=-1;secs.forEach((x,i)=>{if(x&&x.getBoundingClientRect().top<innerHeight*.4)c=i});links.forEach((a,i)=>a.classList.toggle('on',i==c))}
addEventListener('scroll',()=>{if(!tk){tk=1;requestAnimationFrame(hdUpd)}},{passive:true});addEventListener('resize',hdUpd);hdUpd();
const setMenu=o=>{hd.classList.toggle('open',o);bg.setAttribute('aria-expanded',o);bg.setAttribute('aria-label',o?'Close menu':'Open menu');document.documentElement.style.overflow=o?'hidden':''};
bg.addEventListener('click',()=>setMenu(!hd.classList.contains('open')));
hd.querySelectorAll('.mm a').forEach(a=>a.addEventListener('click',()=>setMenu(false)));
addEventListener('keydown',e=>{if(e.key=='Escape')setMenu(false)});addEventListener('resize',()=>{if(innerWidth>960)setMenu(false)});
const io=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting){e.target.classList.add('in');io.unobserve(e.target)}}),{threshold:.12});
document.querySelectorAll('.rv').forEach(el=>io.observe(el));
const r=document.getElementById('bud'),o=document.getElementById('budv');
function upd(){const b=+r.value;o.textContent='$'+(b/1e6).toFixed(1)+'M';document.querySelectorAll('.card').forEach(c=>{const ok=+c.dataset.p<=b;c.classList.toggle('off',!ok);c.querySelector('.tag').textContent=ok?'Within your budget':'Above budget'})}
r.addEventListener('input',upd);upd();
document.getElementById('f').addEventListener('submit',e=>{e.preventDefault();const n=String(new FormData(e.target).get('name')).split(' ')[0];document.getElementById('ok').textContent='Thank you, '+n+'. Our advisor will contact you within 24 hours.';e.target.reset()});
})();
