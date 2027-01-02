'use strict';
const FRAME_COUNT=576, FPS=24;
const frameForProgress=p=>Math.min(FRAME_COUNT-1,Math.max(0,Math.round(p*(FRAME_COUNT-1))));
const chapterForTime=t=>t>=18?4:t>=13.5&&t<16.3?3:t>=8.9&&t<11.7?2:t>=3.8&&t<6.9?1:t<2.9?0:-1;
let walkCleanup=null,entered=false;
function mountWalkthrough(s){
 if(walkCleanup)walkCleanup();
 if(matchMedia('(prefers-reduced-motion: reduce)').matches)return;
 const hero=invite.querySelector('.hero'),cover=invite.querySelector('.cover'),journey=invite.querySelector('.journey');
 if(!hero||!cover||!journey)return;
 const old=journey.cloneNode(true);
 let root=document.createElement('section');root.className='walk';root.id='top';
 root.innerHTML=`<div class="walk-pin"><div class="walk-frame"><canvas id="walk-canvas" width="720" height="1280" role="img" aria-label="Illustrated journey through the wedding courtyard"></canvas><div class="walk-fallback" aria-hidden="true"></div><div class="walk-top"><span class="initials">${esc(s.groomName[0]||"")}<i>&amp;</i>${esc(s.brideName[0]||"")}</span><button type="button" class="walk-play">▶ Play tour</button><button type="button" class="walk-skip" aria-label="Event details">Events</button></div><div class="walk-information" id="walk-information"></div><div class="walk-progress" aria-hidden="true"><div class="walk-bar"></div><div class="bloom"><svg width="32" height="24" viewBox="0 0 40 30" stroke="#fff3d2" stroke-width="1.2" stroke-linejoin="round"><path fill="#95702d" d="M20 25Q4 26 1 13Q15 12 20 25Q25 12 39 13Q36 26 20 25Z"/><path fill="#c65b62" d="M20 25Q6 22 7 6Q20 9 20 25Q20 9 33 6Q34 22 20 25Z"/><path fill="#8d233f" d="M20 25Q7 14 20 1Q33 14 20 25Z"/></svg></div></div><div class="walk-hint">Scroll to explore</div><div class="walk-load" aria-live="polite"></div></div></div>`;
 const breeze=document.createElement('div');
 breeze.className='rose-drift';breeze.setAttribute('aria-hidden','true');
 for(let i=0;i<18;i++){
  const petal=document.createElement('i'),duration=11+(i*7%13)*.64;
  const lane=4+(i*13%25);
  petal.style.cssText='left:'+(i%2?100-lane:lane)+'%;width:'+(8+i*5%9)+'px;--fall:'+duration+'s;--start:'+(-duration*((i*7%18)+.4)/18)+'s;--wind:'+(i%2?-1:1)*(11+i%6*3)+'px;--spin:'+(3.6+i%7*.47)+'s';
  breeze.append(petal)
 }
 root.querySelector('.walk-frame').append(breeze);
 document.documentElement.classList.add('tour-page');hero.before(root);hero.remove();cover.remove();journey.remove();
 const schedule=document.createElement('section');schedule.className='schedule';schedule.id='event-details';schedule.innerHTML=`<p class="eyebrow">Wedding celebrations</p><h2>You're invited</h2><p class="schedule-intro">${esc(s.groomName)} &amp; ${esc(s.brideName)}<br>${esc(s.familyNote)}</p>${deco}<div class="schedule-list">${s.events.map((e,i)=>`<article id="${esc(e.id)}"><p class="eyebrow">${esc(e.dateLabel)}</p><h3>${esc(e.title)}</h3><p>${esc(e.timeLabel||'Timing to be announced')}${e.muhurtam?' · '+esc(e.muhurtam):''}</p><p><strong>${esc(e.venueName)}</strong><br>${esc(e.venueAddress)}</p>${maps(e)}<button class="walk-revisit plain" data-stop="${i+1}">Revisit scene</button></article>`).join('')}</div>`;
 root.after(schedule);
 const canvas=root.querySelector('canvas'),ctx=canvas.getContext('2d',{alpha:false}),info=root.querySelector('#walk-information'),bar=root.querySelector('.walk-bar'),loading=root.querySelector('.walk-load'),hint=root.querySelector('.walk-hint'),fallback=root.querySelector('.walk-fallback');
 if(!ctx){root.replaceWith(old);return;}
 const flower=root.querySelector('.bloom'),rail=flower.parentNode;
 for(const time of [5.15,10.1,14.8,21.7]){
  const marker=document.createElement('i');marker.style.left=time*100/24+'%';rail.append(marker)
 }
 let travel=0;
 const pin=root.querySelector('.walk-pin');
 let quality=0,full=3,motion=2.5,settle=0;
 function resolution(scale){
  if(quality===scale)return;
  quality=scale;canvas.width=360*scale;canvas.height=640*scale;
  ctx.scale(scale,scale);ctx.imageSmoothingEnabled=true;
  ctx.imageSmoothingQuality=scale===full?'high':'medium';
 }
 function sharpen(){
  if(!destroyed&&visible&&!playing&&target===position&&quality!==full){
   resolution(full);paint(position);
  }
 }
  const titles=['With the blessings of our families','The promise','Blessings for the bride','Blessings for the groom','The sacred union'];
 const stops=[0,5.15,10.1,14.8,21.7];
 const cards=[`<p class="eyebrow">${titles[0]}</p><h1>${esc(short(s.groomName))} <i>&amp;</i> ${esc(short(s.brideName))}</h1><p class="walk-date">${esc(s.heroDateFull)}</p>`,...s.events.map((e,i)=>`<p class="eyebrow">${titles[i+1]}</p><h2>${esc(e.title)}</h2><p class="walk-date">${esc(e.dateLabel)}</p><p class="walk-time">${esc(e.timeLabel||'Timing to be announced')}</p><div class="walk-venue"><span>${esc(e.venueName)}${i===0 && e.venueAddress?" · "+esc(e.venueAddress):""}</span>${maps(e)}</div>`)];
  info.innerHTML=cards[0];info.classList.add('intro');
 let destroyed=false,raf=0,lastFrame=-1,lastChapter=-2,target=0,visible=true;
 const portraits=s.events.map((e,i)=>{let im=new Image();im.onload=()=>{lastFrame=-1;request()};im.src=safeImage(e.imageUrl)||DEFAULT.events[i].imageUrl;return im;});
 const draw=garden(ctx,portraits,()=>{lastFrame=-1;request()});
 function paint(n){
 let seconds=n/FPS;
 // Ease over the ceremony, retaining the source path and each stop.
 for(const mid of stops.slice(1)){
  const u=(seconds-mid)/2.12;
  if(Math.abs(u)<1){seconds-=.35*Math.sin(Math.PI*u)*(1-u*u);break}
 }
 draw(seconds);const displayed=n;
 if(lastChapter===-2){fallback.style.opacity='0';canvas.style.opacity='1'}
 let ch=chapterForTime(displayed/24);
 if(ch!==lastChapter){lastChapter=ch;info.innerHTML=ch<0?'':cards[ch];info.dataset.scene=ch;info.classList.toggle('empty',ch<0);info.classList.toggle('intro',ch===0);info.classList.toggle('final',ch===4);}
 const progress=n/(FRAME_COUNT-1);
 bar.style.transform='scaleX('+progress+')';
 flower.style.transform='translate3d('+(progress*travel)+'px,0,0)';
 rail.classList.toggle('complete',progress>=.995);
 const cue=n>=550?'Explore the venues':n>70?'Keep scrolling':'Scroll to begin';
 if(hint.textContent!==cue)hint.textContent=cue;
 hint.classList.toggle('subtle',n>70);
 }
 function request(){if(!raf&&!destroyed)raf=requestAnimationFrame(tick)}

 const play=root.querySelector('.walk-play');play.setAttribute('aria-label','Play tour');
 let startScroll=0,playing=false,prev=0,lastTick=0,slow=0,span=1,origin=0,position=-1;
 function measure(){
 travel=rail.clientWidth;
 const ratio=Math.max(canvas.clientWidth/360,canvas.clientHeight/640)*(window.devicePixelRatio||1);
 full=Math.min(3.5,Math.max(2,Math.ceil(ratio*4)/4));motion=Math.min(full,2.5);lastFrame=-1;
 span=Math.max(1,root.offsetHeight-pin.offsetHeight);origin=root.getBoundingClientRect().top+invite.scrollTop;request()}
 function stop(sync=true){
  if(!playing)return;
  playing=false;play.textContent='▶ Play tour';play.setAttribute('aria-label','Play tour');
  if(sync)invite.scrollTo({top:origin+span*position/575,behavior:'instant'});
 }
 function tick(now){
  raf=0;if(destroyed||!visible)return;
  let delta=now-lastTick;lastTick=now;
  if(playing){
   let dt=prev?Math.min(500,now-prev):0;prev=now;
   position=target=Math.min(575,position+dt*575/24000);
  }else{
   target=Math.max(0,Math.min(575,(invite.scrollTop-origin)*575/span));
   if(position<0||Math.abs(target-position)<.035)position=target;
   else position+=(target-position)*(1-Math.exp(-Math.min(64,delta)/52));
  }
  if(lastFrame!==position){
   if(delta>26&&delta<200)slow++;else slow=Math.max(0,slow-0.4);
   if(slow>=9&&motion>2){motion-=.25;slow=0}
   const moving=playing||position!==target;
   if(!quality||moving)resolution(moving?motion:full);
   clearTimeout(settle);
   paint(position);lastFrame=position;
  }
  if(playing&&position>=575)stop();
  if(playing||target!==position)request();
  else if(quality!==full){clearTimeout(settle);settle=setTimeout(sharpen,85)}
 }
 play.onclick=()=>{if(playing)return stop();startScroll=invite.scrollTop;playing=true;prev=0;if(position>=574||position<0)position=0;play.textContent='Ⅱ Pause';play.setAttribute('aria-label','Pause tour');request()};
 const interrupt=e=>{if(playing&&!play.contains(e.target))stop()};
 const hide=()=>{if(document.hidden)stop()};document.addEventListener("visibilitychange",hide);
 const actions=['pointerdown','wheel','keydown','touchmove'];
 actions.forEach(k=>addEventListener(k,interrupt,{passive:true}));
 function onScroll(){if(playing&&Math.abs(invite.scrollTop-startScroll)>2)stop(false);request()}
 function goTo(sec){stop(false);invite.scrollTo({top:origin+span*sec/24,behavior:'smooth'});}
 root.querySelector('.walk-skip').onclick=()=>schedule.scrollIntoView({behavior:'smooth'});
 for(let btn of schedule.querySelectorAll('.walk-revisit'))btn.onclick=()=>goTo(stops[Number(btn.dataset.stop)]);
 let watch=new IntersectionObserver(e=>{visible=e[0].isIntersecting;breeze.classList.toggle('rest',!visible);if(visible)request()},{rootMargin:'100px'});watch.observe(pin);measure();
 const sizeWatcher=new ResizeObserver(measure);sizeWatcher.observe(pin);
 const page=document.documentElement;
 const mobile=matchMedia('(pointer: coarse) and (max-width: 1100px)');
 const leave=document.createElement('button');
 leave.className='leave-full';leave.setAttribute('aria-label','Exit fullscreen');
 leave.innerHTML='<svg width="19" height="19" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true"><path d="M3 9h6V3m6 0v6h6M3 15h6v6m6 0v-6h6"/></svg>';
 leave.onclick=()=>{if(document.fullscreenElement===page)document.exitFullscreen().catch(()=>{})};
 document.querySelector('.floating').append(leave);
 let gate=null;
 if(!entered&&!location.hash&&invite.scrollTop===0){
  entered=true;
  gate=document.createElement('div');gate.className='welcome-gate';
  gate.innerHTML='<div class="entrance"><div class="leaf left"></div><div class="leaf right"></div><div class="seal"><span>'+esc(short(s.groomName))+' &amp; '+esc(short(s.brideName))+'</span><button type="button" aria-label="Enter the wedding invitation">Enter</button></div></div>';
  document.body.append(gate);invite.inert=true;document.querySelector('.floating').inert=true;
  const open=gate.querySelector('button');
  const immersive=mobile.matches && document.fullscreenEnabled && page.requestFullscreen;
  if(immersive){
   open.setAttribute('aria-label','Enter the wedding invitation in fullscreen');
   open.insertAdjacentHTML('beforeend','<svg aria-hidden="true" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M3 9V3h6m6 0h6v6M3 15v6h6m6 0h6v-6"/></svg>');
  }
  open.onclick=()=>{
   if(immersive && !document.fullscreenElement){
    try{page.requestFullscreen({navigationUI:'hide'}).catch(()=>{})}catch{}
   }
   open.disabled=true;
   gate.classList.add('opening');
   setTimeout(()=>{if(destroyed)return;gate.remove();invite.inert=false;document.querySelector('.floating').inert=false;play.focus({preventScroll:true})},1250)
  };
 }
 invite.addEventListener('scroll',onScroll,{passive:true});addEventListener('resize',measure,{passive:true});
 request();
 walkCleanup=()=>{destroyed=true;leave.remove();sizeWatcher.disconnect();gate?.remove();invite.inert=false;document.querySelector('.floating').inert=false;document.documentElement.classList.remove('tour-page');clearTimeout(settle);stop(false);document.removeEventListener("visibilitychange",hide);actions.forEach(k=>removeEventListener(k,interrupt));watch.disconnect();invite.removeEventListener('scroll',onScroll);removeEventListener('resize',measure);cancelAnimationFrame(raf);};
}
