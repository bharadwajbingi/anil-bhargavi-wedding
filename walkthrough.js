'use strict';
const FRAME_COUNT=576, FPS=24;
const frameForProgress=p=>Math.min(FRAME_COUNT-1,Math.max(0,Math.round(p*(FRAME_COUNT-1))));
const chapterForTime=t=>t>=18?4:t>=13.5&&t<16.3?3:t>=8.9&&t<11.7?2:t>=3.8&&t<6.9?1:t<2.9?0:-1;
let walkCleanup=null;
function floralProgress(){
 const petals=Array.from({length:12},(_,i)=>`<path class="progress-petal" data-petal="${i}" transform="rotate(${i*30-90} 28 28)" d="M34 28 Q40 17 50 28 Q40 39 34 28Z"/>`).join('');
 return `<div class="floral-progress" role="progressbar" aria-label="Wedding tour progress" aria-valuemin="0" aria-valuemax="100" aria-valuenow="0"><svg viewBox="0 0 56 56" aria-hidden="true">${petals}<circle class="flower-heart" cx="28" cy="28" r="9"/><circle cx="28" cy="28" r="3.2" fill="#bd8439"/></svg></div>`;
}
function mountWalkthrough(s){
 if(walkCleanup)walkCleanup();
 if(matchMedia('(prefers-reduced-motion: reduce)').matches)return;
 const hero=invite.querySelector('.hero'),cover=invite.querySelector('.cover'),journey=invite.querySelector('.journey');
 if(!hero||!cover||!journey)return;
 const old=journey.cloneNode(true);
 let root=document.createElement('section');root.className='walk';root.id='top';
 root.innerHTML=`<div class="walk-pin"><div class="walk-frame"><canvas id="walk-canvas" width="720" height="1280" role="img" aria-label="Illustrated journey through the wedding courtyard"></canvas><div class="walk-fallback" aria-hidden="true"></div><div class="walk-information" id="walk-information"></div><button class="entry-open" type="button" aria-label="Open the entrance doors"><span class="entry-cue"><span class="entry-rings" aria-hidden="true"></span><span>Tap to open</span></span></button><div class="walk-controls"><div class="walk-hint">Scroll to explore</div><button type="button" class="walk-play" aria-pressed="false"><span class="tour-icon" aria-hidden="true"><svg viewBox="0 0 20 20" fill="none"><path class="tour-triangle" d="M7 5.5 14 10 7 14.5Z" fill="currentColor"/><path class="tour-pause" d="M8 6v8m4-8v8" stroke="currentColor" stroke-width="1.7" stroke-linecap="round"/></svg></span><span class="tour-label">Play tour</span></button><a class="walk-details" href="#event-details">Details</a></div>${floralProgress()}<div class="walk-load" aria-live="polite"></div></div></div>`;
 const breeze=document.createElement('div');
 breeze.className='rose-drift';breeze.setAttribute('aria-hidden','true');
 for(let i=0;i<12;i++){
  const petal=document.createElement('i'),duration=11+(i*7%13)*.64;
  const lane=3+(i*13%16);
  petal.style.cssText='left:'+(i%2?100-lane:lane)+'%;width:'+(5+i*5%7)+'px;--fall:'+duration+'s;--start:'+(-duration*((i*7%18)+.4)/18)+'s;--wind:'+(i%2?-1:1)*(11+i%6*3)+'px;--spin:'+(3.6+i%7*.47)+'s';
  breeze.append(petal)
 }
 const flock=document.createElement('div');flock.className='sky-flight';flock.setAttribute('aria-hidden','true');
 for(let j=0;j<2;j++){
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
 // Birds and drifting petals belong inside the courtyard only.
 const inside=Math.max(0,Math.min(1,(seconds-2.62)/.20));
 breeze.style.opacity=flock.style.opacity=String(inside);
 draw(seconds);flock.style.top='10%';const displayed=n;
 if(lastChapter===-2){fallback.style.opacity='0';canvas.style.opacity='1'}
 let ch=chapterForTime(displayed/24);
 if(ch!==lastChapter){lastChapter=ch;info.innerHTML=ch<0?'':cards[ch];info.classList.toggle('empty',ch<0);info.classList.toggle('intro',ch===0);info.classList.toggle('final',ch===4);}
 if(ch===0){const label=info.querySelector('.eyebrow'),words=n>3?'Welcome to our wedding':titles[0];if(label.textContent!==words)label.textContent=words}
 const fraction=n/(FRAME_COUNT-1),filled=fraction*petals.length,percent=Math.round(fraction*100);
 if(progress.getAttribute('aria-valuenow')!==String(percent))progress.setAttribute('aria-valuenow',String(percent));
 for(let i=0;i<petals.length;i++){
  const p=Math.max(0,Math.min(1,filled-i)),c=i%2?[222,148,36]:[180,52,77],idle=[255,241,210];
  // The petal changes from translucent ivory to full marigold/rose color.
  petals[i].style.fill='rgb('+idle.map((v,k)=>Math.round(v+(c[k]-v)*p)).join(',')+')';
  petals[i].style.fillOpacity=String(.52+.48*p);
 }
 if((n>=550)!==(hint.textContent==='Scroll for details'))hint.textContent=n>=550?'Scroll for details':'Scroll to explore';
 hint.classList.toggle('subtle',n>70);
 const entranceVisible=n<4&&!playing&&opening===null;entry.hidden=!entranceVisible;entry.tabIndex=entranceVisible?0:-1;
 }
 function request(){if(!raf&&!destroyed)raf=requestAnimationFrame(tick)}

 const play=root.querySelector('.walk-play');
 let startScroll=0,playing=false,prev=0,lastTick=0,slow=0,span=1,origin=0,position=-1,previousScroll=invite.scrollTop;
 function measure(){
 const ratio=Math.max(canvas.clientWidth/360,canvas.clientHeight/640)*(window.devicePixelRatio||1);
 full=Math.min(3.5,Math.max(2,Math.ceil(ratio*4)/4));motion=Math.min(full,2.5);lastFrame=-1;
 span=Math.max(1,root.offsetHeight-pin.offsetHeight);origin=root.getBoundingClientRect().top+invite.scrollTop;request()}
 function stop(sync=true){
  if(!playing)return;
  playing=false;play.setAttribute('aria-pressed','false');play.querySelector('.tour-label').textContent='Play tour';
  if(sync)invite.scrollTo({top:origin+span*position/575,behavior:'instant'});
 }
 let opening=null;
 function tick(now){
  raf=0;if(destroyed||!visible)return;
  let delta=now-lastTick;lastTick=now;
  if(opening!==null){
   const u=Math.min(1,(now-opening)/1950);
   position=target=2.84*24*u*u*(3-2*u);
   invite.scrollTop=origin+span*position/575;
   if(u===1)opening=null;
  }else if(playing){
   let dt=prev?Math.min(85,now-prev):0;prev=now;
   position=target=Math.min(575,position+dt*575/24000);
  }else{
   target=Math.max(0,Math.min(575,(invite.scrollTop-origin)*575/span));
   if(position<0||Math.abs(target-position)<.035)position=target;
   else position+=(target-position)*(1-Math.exp(-Math.min(50,delta)/84));
  }
  if(lastFrame!==position){
   if(delta>26&&delta<200)slow++;else slow=Math.max(0,slow-0.4);
   if(slow>=9&&motion>2){motion-=.25;slow=0}
   const moving=opening!==null||playing||position!==target;
   if(!quality||moving)resolution(moving?motion:full);
   clearTimeout(settle);
   paint(position);lastFrame=position;
  }
  if(playing&&position>=575)stop();
  if(opening!==null||playing||target!==position)request();
  else if(quality!==full){clearTimeout(settle);settle=setTimeout(sharpen,85)}
 }
 play.onclick=()=>{if(playing)return stop();startScroll=invite.scrollTop;playing=true;prev=0;if(position>=574||position<0)position=0;play.setAttribute('aria-pressed','true');play.querySelector('.tour-label').textContent='Pause';entry.hidden=true;request()};
 const interrupt=e=>{opening=null;if(playing&&!play.contains(e.target)&&!e.target.closest?.('.corner-actions'))stop()};
 const hide=()=>{if(document.hidden)stop()};document.addEventListener("visibilitychange",hide);
 const actions=['pointerdown','wheel','keydown','touchmove'];
 actions.forEach(k=>addEventListener(k,interrupt,{passive:true}));
 function onScroll(){const current=invite.scrollTop;if(playing&&Math.abs(current-startScroll)>2)stop(false);if(Math.abs(current-previousScroll)>innerHeight*1.5){position=target=Math.max(0,Math.min(575,(current-origin)*575/span));lastFrame=-1}previousScroll=current;request()}
 function goTo(sec){stop(false);invite.scrollTo({top:origin+span*sec/24,behavior:'smooth'});}
 // Handle vertical camera swipes here so browser chrome doesn't follow them.
 const touchScope=new AbortController();let finger=null,velocity=0,glide=0,lastMove=0;
 const halt=()=>{cancelAnimationFrame(glide);velocity=0;finger=null};
 pin.addEventListener('touchstart',e=>{
  halt();
  if(e.touches.length===1){finger=e.touches[0].clientY;lastMove=e.timeStamp}
 },{passive:true});
 pin.addEventListener('touchmove',e=>{
  if(e.touches.length!==1){halt();return}
  if(finger===null)return;
  const next=e.touches[0].clientY,dy=finger-next;
  velocity=.4*velocity+.6*dy/Math.max(8,e.timeStamp-lastMove);
  finger=next;lastMove=e.timeStamp;invite.scrollTop+=dy;
 },{passive:true});
 pin.addEventListener('touchcancel',halt,{passive:true});
 pin.addEventListener('touchend',e=>{
  if(finger===null||e.timeStamp-lastMove>80)return halt();
  finger=null;velocity=Math.min(1.65,Math.max(-1.65,velocity));let last=performance.now();
  function coast(now){
   const dt=Math.min(36,Math.max(0,now-last));last=now;
   invite.scrollTop+=velocity*dt;velocity*=Math.exp(-dt/145);
   if(Math.abs(velocity)>.035)glide=requestAnimationFrame(coast)
  }
  glide=requestAnimationFrame(coast)
 },{passive:true});
 invite.addEventListener('pointerdown',halt,{passive:true,signal:touchScope.signal});
 entry.onclick=()=>{halt();entry.hidden=true;opening=performance.now();request()};
 root.querySelector('.walk-details').onclick=e=>{e.preventDefault();stop(false);schedule.scrollIntoView({block:'start',behavior:'instant'})};
 for(let btn of schedule.querySelectorAll('.walk-revisit'))btn.onclick=()=>goTo(stops[Number(btn.dataset.stop)]);
 let watch=new IntersectionObserver(e=>{visible=e[0].isIntersecting;breeze.classList.toggle('rest',!visible);corners?.classList.toggle('outside-tour',!visible);if(visible)request()},{rootMargin:'100px'});watch.observe(pin);measure();
 const sizeWatch=typeof ResizeObserver==='function'?new ResizeObserver(measure):null;sizeWatch?.observe(pin);
 invite.addEventListener('scroll',onScroll,{passive:true});addEventListener('resize',measure,{passive:true});
 request();
 walkCleanup=()=>{destroyed=true;touchScope.abort();cancelAnimationFrame(glide);document.documentElement.classList.remove('tour-page');clearTimeout(settle);stop(false);document.removeEventListener("visibilitychange",hide);actions.forEach(k=>removeEventListener(k,interrupt));watch.disconnect();sizeWatch?.disconnect();corners?.classList.remove('outside-tour');invite.removeEventListener('scroll',onScroll);removeEventListener('resize',measure);cancelAnimationFrame(raf);};
}
