(function(){const ft=document.getElementById('ft'),im=ft.querySelector('.ft-img img');
new IntersectionObserver((e,o)=>{if(e[0].isIntersecting){ft.classList.add('in');o.disconnect()}},{threshold:.15}).observe(ft);
let t2=0;addEventListener('scroll',()=>{if(t2)return;t2=1;requestAnimationFrame(()=>{t2=0;const r=ft.getBoundingClientRect();if(r.top<innerHeight&&r.bottom>0)im.style.transform='translate3d(0,'+(r.top/innerHeight-.3)*-5+'%,0)'})},{passive:true});
})();
