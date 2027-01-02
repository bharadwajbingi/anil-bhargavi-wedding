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
 root.innerHTML=`<div class="walk-pin"><div class="walk-frame"><canvas id="walk-canvas" width="720" height="1280" role="img" aria-label="Illustrated journey through the wedding courtyard"></canvas><div class="walk-fallback" aria-hidden="true"></div><div class="walk-information" id="walk-information"></div><button class="entry-open" type="button" aria-label="Open the entrance doors"><span class="entry-cue"><span class="entry-rings" aria-hidden="true"></span><span>Tap to open</span></span></button><div class="walk-controls"><div class="walk-hint">Scroll to explore</div><button type="button" class="walk-play" aria-pressed="false"><span class="tour-icon" aria-hidden="true"><svg viewBox="0 0 20 20" fill="none"><path class="tour-triangle" d="M7 5.5 14 10 7 14.5Z" fill="currentColor"/><path class="tour-pause" d="M8 6v8m4-8v8" stroke="currentColor" stroke-width="1.7" stroke-linecap="round"/></svg></span><span class="tour-label">Play tour</span></button><a class="walk-details" href="#event-details">Details</a></div>${floralProgress()}<div class="walk-load" aria-live="polite"></div><button type="button" class="swipe-coach" aria-label="Explore the next wedding scene" hidden><span class="swipe-demo"><svg viewBox="0 0 40 52" fill="none" aria-hidden="true"><path d="M20 18v-9m-5 5 5-5 5 5" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"/><path d="M18 33V22a3 3 0 0 1 6 0v8l2-1a3 3 0 0 1 4 2l2 1a3 3 0 0 1 3 3v6c0 5-4 8-9 8h-3c-4 0-6-2-8-5l-5-8a3 3 0 0 1 5-3l3 3" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"/></svg></span><span class="coach-text">Scroll to explore</span></button></div></div>`;
 const limited=(navigator.deviceMemory??8)<=4||(navigator.hardwareConcurrency??8)<=4;
 const coach=root.querySelector('.swipe-coach');let coachSeen=false;
 coach.querySelector('.coach-text').textContent=matchMedia('(pointer: coarse)').matches?'Swipe up to explore':'Scroll to explore';
 function dismissCoach(learned=false){coach.hidden=true;if(learned)coachSeen=true}
 function scheduleCoach(){if(!coachSeen&&!flight&&!playing&&Math.abs(position-stops[1])<.01&&visible)coach.hidden=false}
 coach.onclick=()=>{dismissCoach(true);step(1)};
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
 root.after(schedule);
 const canvas=root.querySelector('canvas'),ctx=canvas.getContext('2d',{alpha:false}),info=root.querySelector('#walk-information'),progress=root.querySelector('.floral-progress'),petals=[...root.querySelectorAll('.progress-petal')],loading=root.querySelector('.walk-load'),hint=root.querySelector('.walk-hint'),entry=root.querySelector('.entry-open'),fallback=root.querySelector('.walk-fallback');
 if(!ctx){root.replaceWith(old);return;}
 document.documentElement.classList.add('tour-page');
 const pin=root.querySelector('.walk-pin'),corners=document.querySelector('.corner-actions');
 const flower=document.createElement('button');
 flower.type='button';flower.className='tour-flower';flower.title='Reopen invitation';
 flower.setAttribute('aria-label','Reopen invitation from the beginning');
 flower.append(progress);document.body.append(flower);
 let quality=0,full=2,motion=limited?1.375:1.625;
 function resolution(scale){
  if(quality===scale)return;
  quality=scale;canvas.width=Math.round(360*scale);canvas.height=Math.round(640*scale);
  ctx.setTransform(canvas.width/360,0,0,canvas.height/640,0,0);ctx.imageSmoothingEnabled=true;
  ctx.imageSmoothingQuality=scale===full?'high':'medium';
 }
  const titles=['With the blessings of our families','The promise','Blessings for the bride','Blessings for the groom','The sacred union'];

 const cards=[`<p class="eyebrow">${titles[0]}</p><h1>${esc(short(s.groomName))} <i>&amp;</i> ${esc(short(s.brideName))}</h1><p class="walk-date">${esc(s.heroDateFull)}</p>`,...s.events.map((e,i)=>`<p class="eyebrow">${titles[i+1]}</p><h2>${esc(e.title)}</h2><p class="walk-date">${esc(e.dateLabel)}</p><p class="walk-time">${esc(e.timeLabel||'Timing to be announced')}</p><div class="walk-venue"><span>${esc(e.venueName)}${i===0 && e.venueAddress?" · "+esc(e.venueAddress):""}</span>${maps(e)}</div>`)];
  info.innerHTML=cards[0];info.classList.add('intro');
 let destroyed=false,raf=0,lastFrame=-1,lastChapter=-2,target=0,visible=true;
 const portraits=s.events.map((e,i)=>{let im=new Image();im.decoding='async';im.fetchPriority=i===0?'high':'auto';im.onload=()=>{draw.preparePortrait(im);lastFrame=-1;request()};im.src=safeImage(e.imageUrl)||DEFAULT.events[i].imageUrl;return im;});
 const draw=garden(ctx,portraits,()=>{lastFrame=-1;request()});
 flock.style.top='10%';
 let lastOpacity=-1,lastPercent=-1,lastUiAt=-Infinity,lastMoving=null,lastEntry=null,lastHint=null,lastWelcome=null,lastInside=-1;
 function paint(n,moving){
 let seconds=n/FPS;
 // Birds and drifting petals belong inside the courtyard only.
 const inside=Math.max(0,Math.min(1,(seconds-2.62)/.20));
 if(Math.abs(inside-lastInside)>.025||(inside===0||inside===1)&&inside!==lastInside){breeze.style.opacity=flock.style.opacity=String(inside);lastInside=inside}
 draw(seconds,moving,moving&&(limited||limit<=1.25));const displayed=n;
 if(lastChapter===-2){fallback.style.opacity='0';canvas.style.opacity='1'}
 let ch=chapterForTime(displayed/24);
 const opacity=cardOpacity(ch,seconds);
 if(ch!==lastChapter){
  lastChapter=ch;lastWelcome=null;
  if(ch>=0){
   info.innerHTML=cards[ch];info.classList.toggle('intro',ch===0);info.classList.toggle('final',ch===4)
  }
  info.classList.toggle('empty',ch<0);
 }
 if(Math.abs(opacity-lastOpacity)>.009||(opacity===0||opacity===1)&&opacity!==lastOpacity){info.inert=opacity<.45;info.style.opacity=String(opacity);info.style.transform='translateY('+((1-opacity)*8)+'px)';lastOpacity=opacity}
 if(ch===0){const welcome=n>3;if(lastWelcome!==welcome){info.querySelector('.eyebrow').textContent=welcome?'Welcome to our wedding':titles[0];lastWelcome=welcome}}
 const uiTime=performance.now();
 if(!moving||uiTime-lastUiAt>=80){lastUiAt=uiTime;
 const fraction=n/(FRAME_COUNT-1),filled=fraction*petals.length,percent=Math.round(fraction*100);
 if(lastPercent!==percent){progress.setAttribute('aria-valuenow',String(percent));lastPercent=percent}
 for(let i=0;i<petals.length;i++){
  const p=Math.round(Math.max(0,Math.min(1,filled-i))*40)/40;if(petals[i].level===p)continue;petals[i].level=p;const c=i%2?[222,148,36]:[180,52,77],idle=[255,241,210];
  // The petal changes from translucent ivory to full marigold/rose color.
  petals[i].style.fill='rgb('+idle.map((v,k)=>Math.round(v+(c[k]-v)*p)).join(',')+')';
  petals[i].style.fillOpacity=String(.52+.48*p);
 }
 } // progress updates at 12.5 Hz, independent of the camera.
 const hintKey=n>=550?2:n>70?1:0;if(lastHint!==hintKey){hint.textContent=hintKey===2?'Scroll for details':'Scroll to explore';hint.classList.toggle('subtle',hintKey>0);lastHint=hintKey}
 const entranceVisible=n<4&&!playing&&!flight;if(lastEntry!==entranceVisible){entry.hidden=!entranceVisible;entry.tabIndex=entranceVisible?0:-1;lastEntry=entranceVisible}
 }
 function request(){if(!raf&&!destroyed)raf=requestAnimationFrame(tick)}

 const play=root.querySelector('.walk-play');
 // Navigation is a sequence of camera destinations, independent of page length.
 root.style.height='auto';
 const stops=[0,2.84,5.15,10.1,14.8,(FRAME_COUNT-1)/FPS].map(t=>t*FPS);
 const last=stops.length-1;
 
 const touchScope=new AbortController(),signal=touchScope.signal;
 let playing=false,position=0,flight=null,previous=0,slow=0,limit=limited?1.375:1.625,paintCost=0,frameCost=0,autoHoldUntil=0,autoTimer=0,fast=0,ceiling=limited?1.75:2,lastQualityChange=-Infinity;
 const preferredMin=1.125,emergencyMin=.875;root.classList.toggle('camera-lean',limited);
 function measure(){
  const cssRatio=Math.max(canvas.clientWidth/360,canvas.clientHeight/640);
  const ratio=cssRatio*(window.devicePixelRatio||1);
  // Spare display detail during travel; never cap motion at bare CSS resolution.
  ceiling=Math.min(limited?1.75:2,Math.max(1.375,Math.ceil(cssRatio*1.4*8)/8));
  limit=Math.min(limit,ceiling);
  const nextFull=Math.min(limited?2.25:3,Math.max(1.5,Math.ceil(ratio*4)/4));
  if(full!==nextFull||quality===0){full=nextFull;motion=Math.min(full,limit);lastFrame=-1;request()}
 }
 function playback(on){
  clearTimeout(autoTimer);autoHoldUntil=0;if(on){motion=Math.min(full,limit);dismissCoach(true)}
  playing=on;previous=0;play.setAttribute('aria-pressed',String(on));
  play.querySelector('.tour-label').textContent=on?'Pause':'Play tour';
 }
 function travel(to){
  dismissCoach(to>1);if(fast>=36){limit=Math.min(ceiling,limit+.125);fast=0}motion=Math.min(full,limit);target=stops[to];
  const distance=Math.abs(target-position);
  if(distance<.01){position=target;flight=null;request();return}
  const segment=Math.min(last,Math.max(1,to+(target<position?1:0)));
  const length=draw.travelLength(position,target),whole=draw.travelLength(stops[segment-1],stops[segment]);
  const portion=Math.min(1,length/Math.max(.01,whole));
  // Measured path length gives 3 s-class travel in either direction, without abrupt bursts.
  const base=segment===1?1800:Math.max(1750,1000*whole/68);
  const duration=Math.max(420,base*Math.sqrt(portion));
  flight={from:position,duration,segment,elapsed:0};previous=0;frameCost=0;paintCost=0;entry.hidden=true;request()
 }
 function tick(now){
  raf=0;if(destroyed||!visible||document.hidden)return;
  const elapsed=previous?Math.max(0,now-previous):0,dt=Math.min(125,elapsed);
   previous=now;
   if(flight){
    // Keep the scene clock continuous, without jumping after a suspended frame.
    flight.elapsed+=dt;
    const u=Math.max(0,Math.min(1,flight.elapsed/flight.duration));
    // Smooth acceleration into a constant-speed middle section.
    const ramp=.21,edge=v=>ramp*(v*v*v-.5*v*v*v*v)/(1-ramp);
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
   // Ease resolution down as the camera accelerates, then back up as it settles.
   // Stepped backing-store sizes avoid reallocating the canvas every display frame.
   let wanted=full;
   if(moving){
    const u=Math.min(1,flight.elapsed/flight.duration);
    const edge=Math.min(1,u/.24,(1-u)/.30);
    const blend=edge*edge*(3-2*edge);
    const raw=full+(motion-full)*blend;
    wanted=Math.min(full,Math.max(motion,Math.round(raw*8)/8));
   }
   if(lastMoving!==moving){root.classList.toggle('camera-moving',moving);lastMoving=moving}
   if(lastFrame!==position||quality!==wanted){
    resolution(wanted);const began=performance.now();paint(position,moving);lastFrame=position;
    if(moving){
     const cost=performance.now()-began;
     paintCost=paintCost?paintCost*.85+cost*.15:cost;
     if(elapsed>0&&elapsed<150)frameCost=frameCost?frameCost*.85+elapsed*.15:elapsed;
     // Never assume a fixed FPS: the scene clock advances at each real display frame.
     // Lower detail/pixel count after sustained pressure, not in response to a single spike.
     slow=paintCost>12||frameCost>23?slow+1:Math.max(0,slow-1);
     fast=paintCost<8&&frameCost>0&&frameCost<19?fast+1:0;
     if(slow>=10&&now-lastQualityChange>=400){
       // Only exceptionally slow devices fall below the normal sharpness floor.
       const floor=paintCost>17||frameCost>32?emergencyMin:preferredMin;
       if(limit>floor){limit=Math.max(floor,limit-.125);motion=Math.min(full,limit);lastQualityChange=now}
       slow=0;fast=0;root.classList.toggle('camera-lean',limited||limit<=1.25)
      }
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
  if(next>=0){if(next===1&&position<4)coachSeen=false;travel(next)}
  else if(direction>0)details()
 }
 play.onclick=()=>{
  if(playing){playback(false);flight=null;target=position;request();return}
  flight=null;if(position>=stops[last])position=target=0;
  playback(true);entry.hidden=true;request()
 };
 flower.onclick=()=>{
  coachSeen=false;dismissCoach();
  stopCoast();
  playback(false);flight=null;position=target=0;lastFrame=-1;
  invite.scrollTo({top:0,behavior:'instant'});
  root.tabIndex=-1;root.focus({preventScroll:true});travel(1)
 };
 entry.onclick=()=>{if(!flight&&!playing&&position<4){coachSeen=false;travel(1)}};
 root.querySelector('.walk-details').onclick=e=>{e.preventDefault();details()};
 for(const btn of schedule.querySelectorAll('.walk-revisit'))btn.onclick=()=>{
  dismissCoach(true);playback(false);flight=null;position=target=stops[Number(btn.dataset.stop)+1];
  invite.scrollTo({top:0,behavior:'instant'});lastFrame=-1;request()
 };
 invite.querySelector('.end a[href="#top"]')?.addEventListener('click',e=>{
  e.preventDefault();coachSeen=false;dismissCoach();playback(false);flight=null;position=target=0;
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
 document.addEventListener('visibilitychange',()=>{previous=0;root.classList.toggle('tour-suspended',document.hidden);if(!document.hidden){request();scheduleCoach()}},{signal});
 const watch=new IntersectionObserver(([event])=>{
  visible=event.isIntersecting;previous=0;if(!visible)dismissCoach();else scheduleCoach();breeze.classList.toggle('rest',!visible);
  corners?.classList.toggle('outside-tour',!visible);if(visible)request()
 },{rootMargin:'100px'});
 watch.observe(pin);measure();
 const sizeWatch=typeof ResizeObserver==='function'?new ResizeObserver(measure):null;sizeWatch?.observe(pin);
 addEventListener('resize',measure,{passive:true,signal});
 walkCleanup=()=>{dismissCoach();clearTimeout(autoTimer);destroyed=true;stopCoast();flower.remove();touchScope.abort();document.documentElement.classList.remove('tour-page');watch.disconnect();sizeWatch?.disconnect();corners?.classList.remove('outside-tour');cancelAnimationFrame(raf)};
}
