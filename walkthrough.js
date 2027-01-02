'use strict';
const FRAME_COUNT=576, FPS=24;
const frameForProgress=p=>Math.min(FRAME_COUNT-1,Math.max(0,Math.round(p*(FRAME_COUNT-1))));
// Fade the entire card, including its paper, before replacing its contents.
const cardWindows=[[0,0,2.86,3.48],[3.82,4.85,5.58,6.78],[8.91,9.86,10.51,11.63],[13.55,14.55,15.18,16.22],[18.15,19.75,24,25]];
const chapterForTime=t=>cardWindows.findIndex(([start,,,end])=>t>=start&&t<end);
function cardOpacity(ch,t){
 if(ch<0)return 0;
 const [a,b,c,d]=cardWindows[ch];
 const u=Math.max(0,Math.min(1,b===a?1:(t-a)/(b-a),(d-t)/(d-c)));
 return u*u*(3-2*u)
}
let walkCleanup=null;
function flowerIcon(){
 const petals=Array.from({length:12},(_,i)=>`<path class="progress-petal" data-petal="${i}" transform="rotate(${i*30-90} 28 28)" d="M34 28 Q40 17 50 28 Q40 39 34 28Z"/>`).join('');
 return `<svg viewBox="0 0 56 56" aria-hidden="true">${petals}<circle class="flower-heart" cx="28" cy="28" r="9"/><circle cx="28" cy="28" r="3.2" fill="#bd8439"/></svg>`;
}
function floralProgress(){
 return `<div class="floral-progress" role="progressbar" aria-label="Wedding tour progress" aria-valuemin="0" aria-valuemax="100" aria-valuenow="0">${flowerIcon()}</div>`;
}
function mountWalkthrough(s){
 if(walkCleanup)walkCleanup();
 if(matchMedia('(prefers-reduced-motion: reduce)').matches)return;
 const hero=invite.querySelector('.hero'),cover=invite.querySelector('.cover'),journey=invite.querySelector('.journey');
 if(!hero||!cover||!journey)return;
 const old=journey.cloneNode(true);
 let root=document.createElement('section');root.className='walk';root.id='top';
 root.innerHTML=`<div class="walk-pin"><div class="walk-frame"><canvas id="walk-canvas" width="720" height="1280" role="img" aria-label="Illustrated journey through the wedding courtyard"></canvas><div class="walk-fallback" aria-hidden="true"></div><div class="walk-information" id="walk-information"></div><button class="entry-open" type="button" aria-label="Open the entrance doors"><span class="entry-cue"><span class="entry-rings" aria-hidden="true"></span><span>Tap to open</span></span></button><div class="walk-controls"><div class="walk-hint">Scroll to explore</div><button type="button" class="walk-play" aria-pressed="false"><span class="tour-icon" aria-hidden="true"><svg viewBox="0 0 20 20" fill="none"><path class="tour-triangle" d="M7 5.5 14 10 7 14.5Z" fill="currentColor"/><path class="tour-pause" d="M8 6v8m4-8v8" stroke="currentColor" stroke-width="1.7" stroke-linecap="round"/></svg></span><span class="tour-label">Play tour</span></button><a class="walk-details" href="#event-details">Details</a></div>${floralProgress()}<div class="walk-load" aria-live="polite"></div><div class="swipe-coach" aria-hidden="true" hidden><span class="swipe-demo"><svg viewBox="0 0 40 52" fill="none" aria-hidden="true"><path d="M20 18v-9m-5 5 5-5 5 5" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"/><path d="M18 33V22a3 3 0 0 1 6 0v8l2-1a3 3 0 0 1 4 2l2 1a3 3 0 0 1 3 3v6c0 5-4 8-9 8h-3c-4 0-6-2-8-5l-5-8a3 3 0 0 1 5-3l3 3" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"/></svg></span><span>Scroll to explore</span></div></div></div>`;
 const limited=(navigator.deviceMemory??8)<=4||(navigator.hardwareConcurrency??8)<=4;
 const coach=root.querySelector('.swipe-coach');let coachSeen=false,coachTimer=0;try{coachSeen=localStorage.getItem('ab-tour-scroll-v1')==='1'}catch{}
 function dismissCoach(learned=false){clearTimeout(coachTimer);coach.hidden=true;if(learned){coachSeen=true;try{localStorage.setItem('ab-tour-scroll-v1','1')}catch{}}}
 function scheduleCoach(){dismissCoach();if(coachSeen||playing||!visible)return;coachTimer=setTimeout(()=>{if(!coachSeen&&!flight&&!playing&&position===stops[1]&&visible)coach.hidden=false},950)}
 const breeze=document.createElement('div');
 breeze.className='rose-drift';breeze.setAttribute('aria-hidden','true');
 for(let i=0;i<(limited?8:12);i++){
  const petal=document.createElement('i'),duration=11+(i*7%13)*.64;
  const lane=3+(i*13%16);
  petal.style.cssText='left:'+(i%2?100-lane:lane)+'%;width:'+(5+i*5%7)+'px;--fall:'+duration+'s;--start:'+(-duration*((i*7%18)+.4)/18)+'s;--wind:'+(i%2?-1:1)*(11+i%6*3)+'px;--spin:'+(3.6+i%7*.47)+'s';
  breeze.append(petal)
 }
 const flock=document.createElement('div');flock.className='sky-flight';flock.setAttribute('aria-hidden','true');
 for(let j=0;j<(limited?1:2);j++){
  const group=document.createElement('div');
  for(const [i,dy] of [0,-8,6,-12,10].entries()){
   const bird=document.createElement('span');
   bird.style.cssText='left:'+(-i*17)+'px;top:'+dy+'px;--beat:'+(0.52+.055*i)+'s;--offset:-'+(.31*i)+'s;transform:scale('+(1-i*.067)+')';
   group.append(bird)
  }
  flock.append(group)
 }
 root.querySelector('.walk-frame').append(flock,breeze);
 hero.before(root);hero.remove();cover.remove();journey.remove();
 const schedule=document.createElement('section');schedule.className='schedule';schedule.id='event-details';schedule.innerHTML=`<p class="eyebrow">Wedding celebrations</p><h2>You're invited</h2><p class="schedule-intro">${esc(s.groomName)} &amp; ${esc(s.brideName)}<br>${esc(s.familyNote)}</p>${deco}<div class="schedule-list">${s.events.map((e,i)=>`<article id="${esc(e.id)}"><p class="eyebrow">${esc(e.dateLabel)}</p><h3>${esc(e.title)}</h3><p>${esc(e.timeLabel||'Timing to be announced')}${e.muhurtam?' · '+esc(e.muhurtam):''}</p><p><strong>${esc(e.venueName)}</strong><br>${esc(e.venueAddress)}</p>${maps(e)}<button class="walk-revisit plain" data-stop="${i+1}">Revisit scene</button></article>`).join('')}</div>`;
 const nav=document.createElement('nav');
 nav.className='invitation-nav';nav.setAttribute('aria-label','Invitation navigation');
 nav.innerHTML=`<button class="reopen" type="button" aria-label="Reopen invitation" title="Reopen invitation">

 <span class="nav-names">${esc(short(s.groomName))}
 <svg class="heart-knot" viewBox="0 0 36 30" aria-hidden="true">
 <path fill="#a43851" d="M18 27C14 23 3 16 3 9.6 3 1.8 13-.1 18 7 23-.1 33 1.8 33 9.6 33 16 22 23 18 27Z"/>
 <path fill="none" stroke="#f5ce82" stroke-linecap="round" d="M7 10Q8 4 14 7M25 16l-6 6"/></svg>${esc(short(s.brideName))}</span>
 </button>`;
 root.after(nav,schedule);
 const canvas=root.querySelector('canvas'),ctx=canvas.getContext('2d',{alpha:false}),info=root.querySelector('#walk-information'),progress=root.querySelector('.floral-progress'),petals=[...root.querySelectorAll('.progress-petal')],loading=root.querySelector('.walk-load'),hint=root.querySelector('.walk-hint'),entry=root.querySelector('.entry-open'),fallback=root.querySelector('.walk-fallback');
 if(!ctx){root.replaceWith(old);return;}
 document.documentElement.classList.add('tour-page');
 const pin=root.querySelector('.walk-pin'),corners=document.querySelector('.corner-actions');
 const flower=document.createElement('button');
 flower.type='button';flower.className='tour-flower';flower.title='Reopen invitation';
 flower.setAttribute('aria-label','Reopen invitation from the beginning');
 flower.append(progress);document.body.append(flower);
 let quality=0,full=2.5,motion=limited?1.5:2;
 function resolution(scale){
  if(quality===scale)return;
  quality=scale;canvas.width=360*scale;canvas.height=640*scale;
  ctx.scale(scale,scale);ctx.imageSmoothingEnabled=true;
  ctx.imageSmoothingQuality=scale===full?'high':'medium';
 }
  const titles=['With the blessings of our families','The promise','Blessings for the bride','Blessings for the groom','The sacred union'];

 const cards=[`<p class="eyebrow">${titles[0]}</p><h1>${esc(short(s.groomName))} <i>&amp;</i> ${esc(short(s.brideName))}</h1><p class="walk-date">${esc(s.heroDateFull)}</p>`,...s.events.map((e,i)=>`<p class="eyebrow">${titles[i+1]}</p><h2>${esc(e.title)}</h2><p class="walk-date">${esc(e.dateLabel)}</p><p class="walk-time">${esc(e.timeLabel||'Timing to be announced')}</p><div class="walk-venue"><span>${esc(e.venueName)}${i===0 && e.venueAddress?" · "+esc(e.venueAddress):""}</span>${maps(e)}</div>`)];
  info.innerHTML=cards[0];info.classList.add('intro');
 let destroyed=false,raf=0,lastFrame=-1,lastChapter=-2,target=0,visible=true;
 const portraits=s.events.map((e,i)=>{let im=new Image();im.decoding='async';im.fetchPriority=i===0?'high':'auto';im.onload=()=>{draw.preparePortrait(im);lastFrame=-1;request()};im.src=safeImage(e.imageUrl)||DEFAULT.events[i].imageUrl;return im;});
 const draw=garden(ctx,portraits,()=>{lastFrame=-1;request()});
 flock.style.top='10%';
 let lastOpacity=-1,lastPercent=-1;
 function paint(n,moving){
 let seconds=n/FPS;
 // Birds and drifting petals belong inside the courtyard only.
 const inside=Math.max(0,Math.min(1,(seconds-2.62)/.20));
 if(breeze.style.opacity!==String(inside))breeze.style.opacity=flock.style.opacity=String(inside);
 draw(seconds,moving);const displayed=n;
 if(lastChapter===-2){fallback.style.opacity='0';canvas.style.opacity='1'}
 let ch=chapterForTime(displayed/24);
 const opacity=cardOpacity(ch,seconds);
 if(ch!==lastChapter){
  lastChapter=ch;
  if(ch>=0){
   info.innerHTML=cards[ch];info.classList.toggle('intro',ch===0);info.classList.toggle('final',ch===4)
  }
  info.classList.toggle('empty',ch<0);
 }
 if(Math.abs(opacity-lastOpacity)>.005||(opacity===0||opacity===1)&&opacity!==lastOpacity){info.inert=opacity<.45;info.style.opacity=String(opacity);info.style.transform='translateY('+((1-opacity)*8)+'px)';lastOpacity=opacity}
 if(ch===0){const label=info.querySelector('.eyebrow'),words=n>3?'Welcome to our wedding':titles[0];if(label.textContent!==words)label.textContent=words}
 const fraction=n/(FRAME_COUNT-1),filled=fraction*petals.length,percent=Math.round(fraction*100);
 if(lastPercent!==percent){progress.setAttribute('aria-valuenow',String(percent));lastPercent=percent}
 for(let i=0;i<petals.length;i++){
  const p=Math.round(Math.max(0,Math.min(1,filled-i))*40)/40;if(petals[i].level===p)continue;petals[i].level=p;const c=i%2?[222,148,36]:[180,52,77],idle=[255,241,210];
  // The petal changes from translucent ivory to full marigold/rose color.
  petals[i].style.fill='rgb('+idle.map((v,k)=>Math.round(v+(c[k]-v)*p)).join(',')+')';
  petals[i].style.fillOpacity=String(.52+.48*p);
 }
 if((n>=550)!==(hint.textContent==='Scroll for details'))hint.textContent=n>=550?'Scroll for details':'Scroll to explore';
 hint.classList.toggle('subtle',n>70);
 const entranceVisible=n<4&&!playing&&!flight;entry.hidden=!entranceVisible;entry.tabIndex=entranceVisible?0:-1;
 }
 function request(){if(!raf&&!destroyed)raf=requestAnimationFrame(tick)}

 const play=root.querySelector('.walk-play');
 // Navigation is a sequence of camera destinations, independent of page length.
 root.style.height='auto';
 const stops=[0,2.84,5.15,10.1,14.8,(FRAME_COUNT-1)/FPS].map(t=>t*FPS);
 const last=stops.length-1;
 
 const touchScope=new AbortController(),signal=touchScope.signal;
 let playing=false,position=0,flight=null,previous=0,slow=0,limit=limited?1.25:1.75,lastPaintAt=0,paintCost=0,cadence=0,autoHoldUntil=0,autoTimer=0,fast=0;
 function measure(){
  const ratio=Math.max(canvas.clientWidth/360,canvas.clientHeight/640)*(window.devicePixelRatio||1);
  const nextFull=Math.min(limited?2.25:3,Math.max(1.5,Math.ceil(ratio*4)/4));
  if(full!==nextFull||quality===0){full=nextFull;motion=Math.min(full,limit);lastFrame=-1;request()}
 }
 function playback(on){
  clearTimeout(autoTimer);autoHoldUntil=0;if(on){motion=Math.min(full,limit);dismissCoach(true)}
  playing=on;previous=0;play.setAttribute('aria-pressed',String(on));
  play.querySelector('.tour-label').textContent=on?'Pause':'Play tour';
 }
 function travel(to){
  dismissCoach(to>1);motion=Math.min(full,limit);target=stops[to];
  const distance=Math.abs(target-position);
  if(distance<.01){position=target;flight=null;request();return}
  const segment=Math.min(last,Math.max(1,to+(target<position?1:0)));
  const length=draw.travelLength(position,target),whole=draw.travelLength(stops[segment-1],stops[segment]);
  const portion=Math.min(1,length/Math.max(.01,whole));
  // Measured path length gives 3 s-class travel in either direction, without abrupt bursts.
  const base=segment===1?1800:Math.max(1750,1000*whole/68);
  const duration=Math.max(420,base*Math.sqrt(portion));
  flight={from:position,duration,segment,elapsed:0};previous=0;entry.hidden=true;request()
 }
 function tick(now){
  raf=0;if(destroyed||!visible||document.hidden)return;
  const elapsed=previous?now-previous:0,dt=Math.min(67,elapsed);
   previous=now;
   if(flight){
    // Keep the scene clock continuous, without jumping after a suspended frame.
    flight.elapsed+=dt;
    const u=Math.max(0,Math.min(1,flight.elapsed/flight.duration));
    // Smooth acceleration into a constant-speed middle section.
    const ramp=.19,edge=v=>ramp*(v*v*v-.5*v*v*v*v)/(1-ramp);
    const k=u<ramp?edge(u/ramp):u>1-ramp?1-edge((1-u)/ramp):(u-ramp/2)/(1-ramp);
    position=flight.segment===1?flight.from+(target-flight.from)*k:draw.travelFrame(flight.from,target,k);
    if(u===1){
     position=target;flight=null;
     if(playing){
      if(position>=stops[last])playback(false);
      else {const dwell=position===stops[1]?800:1750;autoHoldUntil=now+dwell;autoTimer=setTimeout(request,dwell+16)}
     }else if(position===stops[1])scheduleCoach();
    }
   }else if(playing&&now>=autoHoldUntil){
    const next=stops.findIndex(v=>v>position+.01);
    if(next>=0)travel(next);else playback(false)
   }
   const moving=!!flight;
   const due=!moving||lastFrame<0||now-lastPaintAt>=cadence;
   if(due&&(lastFrame!==position||(!moving&&quality!==full))){
    resolution(moving?motion:full);const began=performance.now();paint(position,moving);lastFrame=position;lastPaintAt=now;
    if(moving){
     const cost=performance.now()-began;
     paintCost=paintCost?paintCost*.8+cost*.2:cost;
     slow=paintCost>(cadence?23:11)||elapsed>36?slow+1:Math.max(0,slow-1);
     fast=paintCost<8&&elapsed<22?fast+1:0;
     if(slow>=5){const before=limit;limit=Math.max(.85,limit-.2);motion=Math.min(full,limit);slow=0;fast=0;if(limit===before&&paintCost>17)cadence=29}
     if(fast>=90&&cadence){cadence=0;fast=0}
    }
   }
   if(moving||playing&&now>=autoHoldUntil)request()
 }
 function details(){
  dismissCoach(true);if(playing)playback(false);
  if(flight){position=target;flight=null;request()}
  schedule.scrollIntoView({block:'start',behavior:'smooth'})
 }
 function step(direction){
  if(flight)return;
  if(direction>0&&position>=stops[1]-.01)dismissCoach(true);
  if(playing)playback(false);
  const next=direction>0?stops.findIndex(v=>v>position+.01):stops.reduce((index,v,i)=>v<position-.01?i:index,-1);
  if(next>=0)travel(next);
  else if(direction>0)details()
 }
 play.onclick=()=>{
  if(playing){playback(false);flight=null;target=position;request();return}
  flight=null;if(position>=stops[last])position=target=0;
  playback(true);entry.hidden=true;request()
 };
 flower.onclick=nav.querySelector('.reopen').onclick=()=>{
  stopCoast();
  playback(false);flight=null;position=target=0;lastFrame=-1;
  invite.scrollTo({top:0,behavior:'instant'});
  root.tabIndex=-1;root.focus({preventScroll:true});travel(1)
 };
 entry.onclick=()=>{if(!flight&&!playing&&position<4)travel(1)};
 root.querySelector('.walk-details').onclick=e=>{e.preventDefault();details()};
 for(const btn of schedule.querySelectorAll('.walk-revisit'))btn.onclick=()=>{
  dismissCoach(true);playback(false);flight=null;position=target=stops[Number(btn.dataset.stop)+1];
  invite.scrollTo({top:0,behavior:'instant'});lastFrame=-1;request()
 };
 invite.querySelector('.end a[href="#top"]')?.addEventListener('click',e=>{
  e.preventDefault();playback(false);flight=null;position=target=0;
  invite.scrollTo({top:0,behavior:'instant'});lastFrame=-1;request()
 },{signal});
 // Keep native page scrolling out of the tour and schedule. Pinch zoom stays native.
 let drag=null,coast=0;
 function stopCoast(){if(coast)cancelAnimationFrame(coast);coast=0}
 const touchOptions={passive:true,signal};
 invite.addEventListener('touchstart',e=>{
  stopCoast();drag=null;
  if(e.touches.length!==1||pin.contains(e.target)||window.visualViewport?.scale>1.01)return;
  const t=e.touches[0];
  drag={x:t.clientX,y:t.clientY,time:e.timeStamp,velocity:0,active:false}
 },touchOptions);
 invite.addEventListener('touchmove',e=>{
  if(e.touches.length!==1){drag=null;return}
  if(!drag)return;
  const t=e.touches[0],dy=drag.y-t.clientY;
  if(!drag.active){
   if(Math.abs(dy)<5||Math.abs(dy)<Math.abs(t.clientX-drag.x))return;
   drag.active=true
  }
  const dt=Math.max(8,e.timeStamp-drag.time);
  drag.velocity=.35*drag.velocity+.65*dy/dt;
  drag.time=e.timeStamp;drag.y=t.clientY;
  invite.scrollTop+=dy
 },touchOptions);
 invite.addEventListener('touchcancel',()=>drag=null,touchOptions);
 invite.addEventListener('touchend',e=>{
  const last=drag;drag=null;
  if(!last?.active||e.timeStamp-last.time>100)return;
  let v=Math.max(-3,Math.min(3,last.velocity)),stamp=performance.now();
  function glide(now){
   const dt=Math.max(0,now-stamp),decay=Math.exp(-dt/285);stamp=now;
   invite.scrollTop+=v*285*(1-decay);v*=decay;
   if(Math.abs(v)>.045&&invite.scrollTop>0&&invite.scrollTop+invite.clientHeight<invite.scrollHeight-1)coast=requestAnimationFrame(glide);
   else coast=0
  }
  coast=requestAnimationFrame(glide)
 },touchOptions);
 addEventListener('pointerdown',stopCoast,{passive:true,signal});
 addEventListener('wheel',stopCoast,{passive:true,signal});
 addEventListener('keydown',stopCoast,{signal});
 let finger=null;
 pin.addEventListener('touchstart',e=>{
  const t=e.touches[0];
  finger=e.touches.length===1&&!flight?{x:t.clientX,y:t.clientY}:null
 },{passive:true,signal});
 function swipe(t){
  if(!finger||!t)return;
  const dy=finger.y-t.clientY;
  if(Math.abs(dy)<24||Math.abs(dy)<Math.abs(finger.x-t.clientX)*1.15)return;
  finger=null;
  if(invite.scrollTop>1){invite.scrollTo({top:dy>0?pin.offsetHeight:0,behavior:'smooth'});return}
  step(Math.sign(dy))
 }
 pin.addEventListener('touchmove',e=>{if(e.touches.length!==1)finger=null;else swipe(e.touches[0])},{passive:true,signal});
 pin.addEventListener('touchend',e=>{swipe(e.changedTouches[0]);finger=null},{passive:true,signal});
 pin.addEventListener('touchcancel',()=>finger=null,{passive:true,signal});
 let lastWheel=-Infinity,amount=0,locked=false;
 pin.addEventListener('wheel',e=>{
  if(e.ctrlKey||invite.scrollTop>1||Math.abs(e.deltaX)>Math.abs(e.deltaY))return;
  e.preventDefault();
  if(e.timeStamp-lastWheel>185){amount=0;locked=false}
  lastWheel=e.timeStamp;
  if(flight)locked=true;
  if(locked)return;
  amount+=e.deltaY*(e.deltaMode?24:1);
  if(Math.abs(amount)>=12){locked=true;step(Math.sign(amount))}
 },{passive:false,signal});
 addEventListener('keydown',e=>{
  if(invite.scrollTop>1||e.ctrlKey||e.metaKey||e.altKey||e.target.closest?.('input,textarea,select,dialog'))return;
  if(e.key===' '&&e.target.closest?.('button,a'))return;
  const d=({ArrowDown:1,ArrowUp:-1,PageDown:1,PageUp:-1,' ':e.shiftKey?-1:1})[e.key];
  if(d){e.preventDefault();if(!e.repeat)step(d)}
 },{signal});
 document.addEventListener('visibilitychange',()=>{previous=0;if(!document.hidden)request()},{signal});
 const watch=new IntersectionObserver(([event])=>{
  visible=event.isIntersecting;previous=0;if(!visible)dismissCoach();breeze.classList.toggle('rest',!visible);
  corners?.classList.toggle('outside-tour',!visible);if(visible)request()
 },{rootMargin:'100px'});
 watch.observe(pin);measure();
 const sizeWatch=typeof ResizeObserver==='function'?new ResizeObserver(measure):null;sizeWatch?.observe(pin);
 addEventListener('resize',measure,{passive:true,signal});
 walkCleanup=()=>{dismissCoach();clearTimeout(autoTimer);destroyed=true;stopCoast();flower.remove();nav.remove();touchScope.abort();document.documentElement.classList.remove('tour-page');watch.disconnect();sizeWatch?.disconnect();corners?.classList.remove('outside-tour');cancelAnimationFrame(raf)};
}
