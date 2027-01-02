'use strict';
const esc=v=>String(v??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const safeUrl=v=>typeof v==='string'&&/^https?:\/\//i.test(v)?v:'';
const safeImage=v=>typeof v==='string'&&(/^(assets-[^?#]+\.(webp|png|jpg|jpeg)$|data:image\/(webp|jpeg|png);base64,)/i.test(v)||safeUrl(v))?v:'';
const state=DEFAULT;
const invite=document.querySelector('#invite'),viewer=document.querySelector('#viewer'),sound=document.querySelector('#sound'),music=document.querySelector('#music');
const short=name=>name.split(/\s+/)[0]||name;
const deco='<span class="flourish" aria-hidden="true"></span>';
function maps(e){let url=safeUrl(e.mapsUrl);return url?'<a class="secondary maps" href="'+esc(url)+'" target="_blank" rel="noopener noreferrer">Open in Google Maps</a>':'<p class="muted">Location details coming soon</p>'}
function render(){
 const s=state,g=short(s.groomName),b=short(s.brideName);
 const couple=esc(safeImage(s.couplePortraitUrl)||DEFAULT.couplePortraitUrl);
 invite.innerHTML=`<section class="hero" id="top"><img class="hero-back" src="assets-hero.webp" alt="" fetchpriority="high"><div class="hero-copy"><p class="eyebrow">With the blessings of our families</p><h1><span>${esc(g)}</span><i>&amp;</i><span>${esc(b)}</span></h1><p class="date">${esc(s.heroDateFull)}</p></div><img class="hero-art" src="${couple}" alt="Illustration of ${esc(g)} and ${esc(b)}" fetchpriority="high"><div class="hero-bottom"><a href="#welcome">Explore the celebrations <span class="down" aria-hidden="true">⌄</span></a></div></section>
 <section id="welcome" class="cover"><p class="eyebrow">A sacred beginning</p><h2>Two hearts, one journey</h2>${deco}<p class="blessing">${esc(s.groomName)} <em>&amp;</em> ${esc(s.brideName)}</p><p style="margin-top:14px">${esc(s.familyNote)}</p></section>
 <div class="journey" id="event-details">${s.events.map((e,i)=>`<section class="chapter" data-id="${esc(e.id)}" data-side="${i%2?'right':'left'}" id="${esc(e.id)}"><div class="visual"><img class="scenery" src="${esc(e.bg)}" loading="lazy" decoding="async" alt=""><img class="actor" src="${esc(safeImage(e.imageUrl)||DEFAULT.events[i].imageUrl)}" loading="lazy" decoding="async" data-view alt="${esc(e.title)} illustration" tabindex="0" role="button" aria-label="Enlarge ${esc(e.title)} illustration"></div><div class="paper"><p class="eyebrow">${['The promise','Blessings for the bride','Blessings for the groom','The sacred union'][i]}</p><h2>${esc(e.title)}</h2><p class="event-date">${esc(e.dateLabel)}</p><p class="time">${esc(e.timeLabel||'Timing to be announced')}${e.muhurtam?' · '+esc(e.muhurtam):''}</p>${deco}<p class="desc">${esc(e.description)}</p><p class="venue">${esc(e.venueName||'Venue to be announced')}</p><p class="address">${esc(e.venueAddress)}</p>${maps(e)}</div></section>${i<3?'<div class="chapter-divider" aria-hidden="true">✦</div>':''}`).join('')}</div>
 <section class="closing"><p class="eyebrow">Counting the days</p><h2>Until we say forever</h2>${deco}<div class="countdown" id="count"></div><p class="muted">Wedding day · ${esc(s.heroDateFull)}</p><button class="secondary" id="calendar" style="margin-top:22px">Save wedding date</button><p class="muted" style="margin-top:12px">Ceremony timings will be updated soon. All times are IST.</p></section>
 <section class="locations"><p class="eyebrow">Join us</p><h2>Celebration venues</h2>${[...new Map(s.events.map(e=>[(e.venueName+'|'+e.venueAddress),e])).values()].map(e=>`<article class="location"><p class="eyebrow">${esc(s.events.filter(x=>x.venueName===e.venueName&&x.venueAddress===e.venueAddress).map(x=>x.title).join(' & '))}</p><h3>${esc(e.venueName||'Venue to be announced')}</h3><p>${esc(e.venueAddress)}</p>${maps(e)}</article>`).join('')}</section>
 <footer class="end">${deco}<h2>${esc(s.footerTitle)}</h2><p>With love and gratitude</p><p class="blessing">${esc(s.groomName)} &amp; ${esc(s.brideName)}</p><div class="end-links"><button class="secondary" id="share">Share invitation</button><a class="secondary" href="#top">Back to beginning</a></div></footer>`;
 document.title=g+' & '+b+' • Wedding invitation';document.querySelector('#calendar').onclick=calendar;document.querySelector('#share').onclick=share;bindMotion();updateCountdown();if(typeof mountWalkthrough==="function")mountWalkthrough(s);
}
function updateCountdown(){let el=document.querySelector('#count');if(!el)return;let d=Date.parse(state.weddingDay+'T00:00:00+05:30')-Date.now();if(!Number.isFinite(d)){el.textContent=state.heroDateFull;return}if(d<0){el.textContent=d> -86400000?'The wedding day is here!':'With love, today and always.';return}let a=[Math.floor(d/86400000),Math.floor(d/3600000)%24,Math.floor(d/60000)%60],labels=['Days','Hours','Minutes'];el.innerHTML=a.map((n,i)=>'<div><b>'+String(n).padStart(2,'0')+'</b><span>'+labels[i]+'</span></div>').join('')}
function calendar(){let e=state.events.find(x=>x.id==='wedding'),day=(e.day||state.weddingDay).replace(/-/g,'');if(!/^\d{8}$/.test(day))return;let next=new Date(day.slice(0,4)+'-'+day.slice(4,6)+'-'+day.slice(6,8)+'T00:00:00Z');next.setUTCDate(next.getUTCDate()+1);let end=next.toISOString().slice(0,10).replace(/-/g,'');let clean=x=>String(x).replace(/\\/g,'\\\\').replace(/\r?\n/g,'\\n').replace(/[,;]/g,c=>'\\'+c);download('Anil-Bhargavi-Wedding.ics',['BEGIN:VCALENDAR','VERSION:2.0','PRODID:-//Wedding Invitation//EN','BEGIN:VEVENT','UID:anil-bhargavi-'+day+'@invitation','DTSTAMP:'+new Date().toISOString().replace(/[-:]|\.\d{3}/g,''),'DTSTART;VALUE=DATE:'+day,'DTEND;VALUE=DATE:'+end,'SUMMARY:'+clean(state.groomName+' & '+state.brideName+' Wedding'),'LOCATION:'+clean(e.venueName+', '+e.venueAddress),'DESCRIPTION:'+clean(e.timeLabel+' '+e.mapsUrl),'END:VEVENT','END:VCALENDAR'].join('\r\n'),'text/calendar')}
function download(name,content,mime){const url=URL.createObjectURL(new Blob([content],{type:mime}));const a=document.createElement('a');a.href=url;a.download=name;a.click();setTimeout(()=>URL.revokeObjectURL(url),1000)}
async function share(){try{if(navigator.share){await navigator.share({title:document.title,url:location.href});return}await navigator.clipboard.writeText(location.href);document.querySelector('#share').textContent='Link copied'}catch(e){if(e.name!=='AbortError')prompt('Copy invitation link',location.href)}}
let observer,visible=new Set(),queued=false;const reduced=matchMedia('(prefers-reduced-motion: reduce)');
function bindMotion(){observer?.disconnect();visible.clear();if(reduced.matches)return;observer=new IntersectionObserver(es=>{for(const e of es)e.isIntersecting?visible.add(e.target):visible.delete(e.target);schedule()},{rootMargin:'160px'});document.querySelectorAll('.visual').forEach(e=>observer.observe(e))}
function schedule(){if(!visible.size)return;if(!queued){queued=true;requestAnimationFrame(()=>{queued=false;let h=innerHeight;for(const el of visible){let r=el.getBoundingClientRect(),p=Math.max(-1,Math.min(1,(r.top+r.height*.5-h*.5)/h));el.style.setProperty('--drift',(-p*24).toFixed(1)+'px');el.style.setProperty('--actor-drift',(p*12).toFixed(1)+'px')}})}}
addEventListener('scroll',schedule,{passive:true});addEventListener('resize',schedule,{passive:true});reduced.addEventListener?.('change',bindMotion);
function updateMusic(){const playing=!sound.paused;music.setAttribute('aria-pressed',String(playing));music.setAttribute('aria-label',playing?'Pause wedding music':'Play wedding music');music.title=playing?'Pause wedding music':'Play wedding music'}
// Request sound directly in a guest gesture. A manual pause lasts for this visit.
let musicChosen=false,starting=false,fadeId=0;
async function softStart(manual=false){
 if(starting||!sound.paused)return;
 starting=true;
 try{
  sound.volume=.015;
  await sound.play();
  if(sound.paused)return;
  musicChosen=true;
  const start=performance.now();
  function rise(now){
   if(sound.paused)return;
   const u=Math.min(1,Math.max(0,(now-start)/2600));
   sound.volume=.015+.205*u*u*(3-2*u);
   if(u<1)fadeId=requestAnimationFrame(rise)
  }
  fadeId=requestAnimationFrame(rise)
 }catch{
  if(manual){music.title='Tap to retry music';music.setAttribute('aria-label',music.title)}
 }finally{starting=false}
}
function firstGesture(e){
 if(musicChosen||e.target.closest?.('#screen-mode')||music.contains(e.target)||e.ctrlKey||e.metaKey||e.altKey)return;
 if(e.type==='keydown'&&!['ArrowDown','PageDown','Enter',' '].includes(e.key))return;
 softStart()
}
for(const name of ['click','touchend','keydown','wheel'])addEventListener(name,firstGesture,{capture:true,passive:true});
sound.addEventListener('play',updateMusic);
sound.addEventListener('pause',()=>{cancelAnimationFrame(fadeId);updateMusic()});
music.onclick=()=>{musicChosen=true;if(sound.paused)softStart(true);else sound.pause()};
invite.addEventListener('click',e=>{let t=e.target.closest('[data-view],[data-full]');if(t){let url=t.dataset.full||t.src;if(url){document.querySelector('#large').src=url;document.querySelector('#large').alt=t.alt||'Wedding illustration';viewer.showModal()}}});invite.addEventListener('keydown',e=>{if(e.target.matches('[data-view]')&&['Enter',' '].includes(e.key)){e.preventDefault();e.target.click()}});document.querySelector('#viewer-close').onclick=()=>viewer.close();
render();setInterval(updateCountdown,30000);
// Only ask for fullscreen from a deliberate tap. Browser exit gestures remain available.
const screenToggle=document.querySelector('#screen-mode');
const page=document.documentElement;
if(page.requestFullscreen&&document.fullscreenEnabled){
 screenToggle.hidden=false;
 function syncScreen(){
  const active=!!document.fullscreenElement;
  screenToggle.setAttribute('aria-pressed',String(active));
  screenToggle.title=active?'Exit fullscreen':'Enter fullscreen';
  screenToggle.setAttribute('aria-label',screenToggle.title)
 }
 document.addEventListener('fullscreenchange',syncScreen);
 screenToggle.onclick=async()=>{
  try{
   if(document.fullscreenElement)await document.exitFullscreen();
   else await page.requestFullscreen()
  }catch{syncScreen();const note=document.createElement('div');note.className='screen-note';note.setAttribute('role','status');note.textContent='Fullscreen is unavailable in this browser';document.body.append(note);setTimeout(()=>note.remove(),3200)}
 };
 syncScreen()
}
