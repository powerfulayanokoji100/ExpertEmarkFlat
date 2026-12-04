(function(){
  const v=document.getElementById('v'),hero=document.getElementById('hero'),a=document.getElementById('a'),b=document.getElementById('b'),s1=document.getElementById('s1'),s2=document.getElementById('s2');
  const VIDEO='hero.mp4';
  const reduce=matchMedia('(prefers-reduced-motion: reduce)').matches;
  if(reduce){v.src=VIDEO;v.loop=true;v.autoplay=true;v.play().catch(()=>{});return;}
  /* Load the whole clip as a blob so scrubbing (seeking) is instant; falls back to a plain src. */
  fetch(VIDEO).then(r=>{if(!r.ok)throw 0;return r.blob()}).then(b=>{v.src=URL.createObjectURL(b)}).catch(()=>{v.src=VIDEO});
  let dur=0,target=0,cur=0,ready=false,lastF=-1,lastCur=-1;const stage=hero.querySelector('.stage'),c1=document.getElementById('c1'),fl=document.getElementById('fl'),hf=document.getElementById('hf'),hr=document.getElementById('hr'),hud=document.getElementById('hud'),cue=document.getElementById('cue');
  v.addEventListener('loadedmetadata',()=>{dur=v.duration;ready=true;lastCur=-1;v.currentTime=0;v.play().then(()=>v.pause()).catch(()=>{});});
  addEventListener('touchstart',()=>{v.play().then(()=>v.pause()).catch(()=>{})},{passive:true,once:true});
  function seek(){if(ready&&!v.seeking){const f=Math.round(Math.min(1,cur/.96)*(dur-0.02)*24);if(f!==lastF){lastF=f;v.currentTime=f/24+0.001;}}}
  const clamp=(x,l=0,h=1)=>Math.min(h,Math.max(l,x));
  const ease=t=>t*t*(3-2*t);
  function progress(){const r=hero.getBoundingClientRect();return clamp(-r.top/(hero.offsetHeight-stage.offsetHeight));}
  function frame(){
    const p=progress();
    target=p;
    cur+=(target-cur)*0.12;
    if(Math.abs(target-cur)<0.0004)cur=target;
    seek();
    if(cur===lastCur){requestAnimationFrame(frame);return;}
    lastCur=cur;
    const fa=ease(clamp(cur/0.28));
    a.style.opacity=1-fa;a.style.transform=`translateY(${-fa*60}px)`;
    const fb=ease(clamp((cur-0.72)/0.2));
    b.style.opacity=fb;b.style.transform=`translateY(${(1-fb)*40}px)`;
    const z=`scale(${1+cur*0.06})`;v.style.transform=z;
    s1.style.transform=z;s2.style.transform=z;
    s1.style.opacity=1-ease(clamp(cur/0.06));
    s2.style.opacity=ease(clamp((cur-0.94)/0.05));
    const fc=ease(clamp((cur-.26)/.1))*(1-ease(clamp((cur-.46)/.08)));c1.style.opacity=fc;c1.style.transform=`translateY(calc(-50% + ${(1-fc)*30}px))`;
    fl.style.opacity=Math.min(.92,clamp((.095-Math.abs(Math.min(1,cur/.96)-.655))/.04));
    const fp=ease(clamp(cur/.6)),fk=Math.round(1+fp*47);hf.textContent=fk<10?'0'+fk:fk;hr.style.height=fp*100+'%';
    hud.style.opacity=1-ease(clamp((cur-.66)/.1));cue.style.opacity=1-clamp(cur/.04);
    requestAnimationFrame(frame);
  }
  requestAnimationFrame(frame);
})();
