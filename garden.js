function garden(ctx,people,invalidate=()=>{}){
 let bank={},objects=[],seed=187,TAU=Math.PI*2,rand=()=>((seed=seed*16807%2147483647)/2147483647);
 const gold='#ce882d',cream='#fff2cf',ruby='#ab1e42',leaf='#276748',amber='#ffac0e',pink='#f58088',tones=[ruby,pink,cream,amber];
 let c;
 function shrink(b){
  while(b.width>64||b.height>128){let sm=document.createElement('canvas');sm.width=Math.ceil(b.width/2);sm.height=Math.ceil(b.height/2);sm.getContext('2d').drawImage(b,0,0,sm.width,sm.height);b.small=sm;b=sm}
 }
 function art(name,w,h,draw){
 const b=document.createElement('canvas');const factor=['pillar','gate','rangoli','rosette','banana','top3'].includes(name)?3:2;b.width=w*factor;b.height=h*factor;c=b.getContext('2d');c.scale(factor,factor);draw();bank[name]=b;shrink(b)
 }
 function grad(x,w,colors){let g=c.createLinearGradient(x,0,x+w,0);colors.forEach((v,i)=>g.addColorStop(i/(colors.length-1),v));return g}
 const brass=(x,w)=>grad(x,w,['#8c4121',gold,'#fff1a0','#eba63b','#8a4020']);
 function oval(x,y,r,h,f,a=0){c.beginPath();c.ellipse(x,y,r,h,a,0,TAU);c.fillStyle=f;c.fill()}
 function box(x,y,w,h,f){c.fillStyle=f;c.fillRect(x,y,w,h)}
 function path(d,f){c.fillStyle=f;c.fill(new Path2D(d))}
 function bloom(x,y,r,f){
 for(let i=0;i<8;i++){let t=i*TAU/8;oval(x+r*.57*Math.cos(t),y+r*.57*Math.sin(t),r*.5,r*.37,f,t)}
 oval(x,y,r*.49,r*.49,f===cream?'#ffe09a':'#bd431d');oval(x,y,r*.29,r*.29,amber)
 }
 function bouquet(x,y,r){
 for(let j=0;j<16;j++){let a=j*2.4;oval(x+r*.8*Math.sin(a),y+r*.48*Math.cos(a),r*.43,r*.17,j%2?leaf:'#64944e',1.57-a)}
 for(let i=12;i>=0;i--)bloom(x+r*.072*i*Math.sin(i*2.4),y+r*.04*i*Math.cos(i*2.4),r*.31,tones[i%4])
 }
 function crown(x,y,r,f){oval(x,y,r,r,f);box(x-r,y,2*r,r*.27,brass(x-r,2*r));box(x-1,y-r*1.4,2,r*.41,gold);oval(x,y-r*1.21,3,4,gold)}
 function swag(x,y,w,h,f){
 for(let i=0;i<=26;i++){let u=i/26,X=x+u*w,Y=y+h*4*u*(1-u);oval(X,Y+9,2,3,cream);if(i%2===0)oval(X,Y+5,3,9,leaf,.4-u);bloom(X,Y,4.6,i%6?f:ruby)}
 box(x+w/2-1,y+h,2,16,gold);oval(x+w/2,y+h+16,5,7,gold);oval(x+w/2,y+h+21,8,2,amber)
 }
 // Carved ivory gateway and a recessed wall behind the door frame.
 art('horizonTower',320,500,()=>{
  const lit='#ffdda0',dark='#795049',rose='#ba7353',cool='#708087';
  for(let j=0;j<10;j++){
   const y=66+j*42,w=122+19*j,x=160-w/2;
   box(x,y,w,44,grad(x,w,[rose,lit,'#d38e68','#eca978',dark]));
   box(x,y+4,w,4,dark);
   const n=3+Math.floor(j*.5);
   for(let k=-n;k<=n;k++){
    const a=160+k*w/(2*n+1);
    box(a-7,y+15,14,23,k%2?cool:dark);
    oval(a,y+15,7,7,k%2?cool:dark);
    oval(a,y+18,3.4,4,lit);
    oval(a,y+27,4.5,6,'#d8a278');
    box(a-8,y+33,16,3,lit);
    box(a-9,y+12,2,20,lit)
   }
   for(const a of [x+4,160,x+w-4]){
    box(a-12,y+14,24,22,rose);oval(a,y+13,12,11,lit);oval(a,y+14,9,8,dark);
    box(a-7,y+14,14,19,dark);oval(a,y+22,4,9,'#d29a6c');oval(a,y+15,3,4,lit)
   }
   box(x-7,y+36,w+14,7,dark);box(x-9,y+35,w+18,3,lit);box(x-5,y+40,w+10,2,'#eca479')
  }
  box(86,57,148,10,dark);box(83,55,154,5,lit);
  box(98,29,124,26,grad(98,124,[rose,lit,rose,dark]));
  for(let i=-4;i<=4;i++){
   const x=160+16*i;
   oval(x,42,9,15,i%2?cool:rose);oval(x,44,5,10,dark);box(x-6,28,12,3,lit);
   box(x-1,5,2,23,dark);oval(x,17,4,7,'#b77131');oval(x-1,16,2,4,lit);oval(x,6,2,3,gold)
  }
  const haze=c.createLinearGradient(0,350,0,500);haze.addColorStop(0,'#fff');haze.addColorStop(1,'#fff0');c.globalCompositeOperation='destination-in';box(0,0,320,500,haze);c.globalCompositeOperation='source-over';
 })
 art('front',800,560,()=>{
  for(let x of [0,590]){
   box(x,112,210,448,grad(x,210,['#c58a56','#ffefc6','#f2ce95','#b77645']));
   for(let y of [118,142,475,495,534])box(x,y,210,9,brass(x,210));
   for(let j=0;j<4;j++){
    const u=x+26+j*48;
    box(u-19,196,38,240,'#b77a50');oval(u,196,19,31,'#b77a50');
    box(u-15,196,30,237,'#f9dfaf');oval(u,196,15,24,'#f9dfaf');
    for(let v=213;v<425;v+=28)bloom(u,v,9,'#d9a266')
   }
  }
  box(0,82,800,95,grad(0,800,['#c28449','#f9dda7','#fff1ce','#f7d6a1','#c28449']));
  for(let x=0;x<800;x+=20){box(x,131,16,36,'#cd955f');box(x+2,131,12,32,cream)}
  for(let y of [82,94,113,162,170])box(0,y,800,6,brass(0,800));
  for(let x=24;x<800;x+=47){
   oval(x,70,20,16,'#e9b977');box(x-20,70,40,12,'#efc98c');
   oval(x,53,4,7,gold)
  }
  for(let x of [186,614]){
   crown(x,60,35,'#c57443');box(x-35,61,70,19,brass(x-35,70));
   box(x-28,164,56,396,grad(x-28,56,['#925535',cream,'#edc382','#894525']));
   for(let y of [169,183,196,491,510,534])box(x-32,y,64,12,brass(x-32,64))
  }
  for(let j=0;j<3;j++)swag(214+j*124,142,124,29,amber);
  for(let x=12;x<800;x+=12)bloom(x,137,8,x%36?amber:ruby);
  for(let j=0;j<16;j++){let a=j*TAU/16;oval(400+24*Math.cos(a),94+24*Math.sin(a),17,8,brass(360,80),a)}
  oval(400,94,15,15,ruby);bloom(400,94,10,cream)
 })
 art('tree',200,310,()=>{box(94,124,14,186,'#774536');for(let i=0;i<170;i++){let a=i*2.4,r=80*rand();oval(100+r*Math.sin(a),105+r*Math.cos(a),19,24,['#33634a',leaf,'#65974e','#95b454'][i%4])}})
 art('banana',175,250,()=>{
 box(84,90,6,160,grad(84,6,['#244e2e','#aac052','#346336']));
 for(let i=-3;i<=3;i++){c.save();c.translate(87,130);c.rotate(i*.46);let n=122-14*Math.abs(i);
 const blade=new Path2D('M0 0 Q-31 -60 0 -'+n+' Q32 -62 0 0');
 c.fillStyle=grad(-16,32,['#163d2a','#4b873b','#87ac46','#326133','#153e27']);c.fill(blade);c.clip(blade);
 for(let j=0;j<64;j++){let y=-j*2;c.strokeStyle=j%3?'#edee9b40':'#16402b60';c.lineWidth=.75;c.beginPath();c.moveTo(-19,y-15);c.quadraticCurveTo(-10,y-3,0,y);c.quadraticCurveTo(10,y-4,19,y-15);c.stroke()}
 box(-.6,-n,1.2,n,'#c2c975');c.restore()}
 })
 art('hedge',170,72,()=>{for(let i=0;i<5;i++)bouquet(31+i*27,42+6*Math.cos(i*3),30)})
 art('urn',100,137,()=>{oval(50,88,32,33,brass(18,64));for(let y of [55,66,115,124,132])box(26,y,48,5,brass(26,48));box(20,86,60,7,ruby);bouquet(50,36,40)})
 art('lamp',58,146,()=>{box(25,48,8,94,brass(25,8));for(let [y,r] of [[138,28],[130,20],[109,10],[79,8],[59,17],[51,28]])oval(29,y,r,6,brass(29-r,r*2));for(let x of [9,29,49]){oval(x,39,5,11,'#ff7815');oval(x,42,3,7,'#fffabd')}})
 art('lotus',65,37,()=>{oval(32,28,32,8,leaf);for(let i=-3;i<=3;i++)oval(32+i*5,16+Math.abs(i)*2,6,15,i%2?pink:'#ffbad2',i*.4)})
 art('pillar',50,470,()=>{box(11,9,28,455,grad(11,28,['#c78f55',cream,'#fffded','#d69a5e']));for(let y of [0,12,28,45,390,410,430,450,460])box(2,y,46,10,brass(2,46));for(let i=0;i<55;i++)bloom(25+14*Math.sin(i*.31),52+i*6,5,i%4?amber:ruby)})
 // The entrance is a real hinged double door in the same projected courtyard.
 art('door',190,390,()=>{
  box(0,0,190,390,grad(0,190,['#613524','#a2673c','#c18b52','#8e4e2e','#50291e']));
  box(5,5,180,380,'#8c542e');box(9,9,172,372,grad(9,172,['#6c3825','#ad7044','#ac7547','#6c3b25']));
  for(let j=0;j<17;j++){let x=12+j*10;box(x,11,1,368,j%2?'#f2bd6a25':'#3d1b202a')}
  const rim=(x,y,w,h)=>{box(x,y,w,h,'#472917');box(x+3,y+3,w-6,h-6,brass(x,w));box(x+6,y+6,w-12,h-12,grad(x,w,['#623b26','#b47a48','#805134']));};
  rim(15,15,160,201);rim(15,226,160,146);
  c.strokeStyle='#f0c673';c.lineWidth=1.4;
  c.stroke(new Path2D('M25 205 V86 Q25 58 48 57 Q76 23 95 28 Q117 23 142 57 Q165 58 165 86 V205 Z'));
  c.stroke(new Path2D('M26 360 V242 H164 V360 Z'));
  for(let v of [118,296]){
   c.save();c.translate(95,v);
   for(let k=0;k<12;k++){let a=k*TAU/12;oval(27*Math.cos(a),27*Math.sin(a),16,5,'#e5b76b',a)}
   oval(0,0,14,14,brass(-14,28));oval(0,0,8,8,'#8c4a26');oval(0,0,4,4,'#f6d888');c.restore()
  }
  for(let Y of [9,219,381]){box(0,Y,190,3,brass(0,190));for(let X=12;X<185;X+=22){oval(X,Y+2,2,2,'#ffe1a0')}}
  for(let Y of [28,188,350]){box(0,Y,21,9,brass(0,21));oval(13,Y+4,2,2,'#67421f')}
  // Ring pull on the meeting stile; the other leaf is mirrored.
  oval(173,199,9,14,'#60401f');oval(173,199,7,10,brass(165,16));oval(173,204,5,6,'#633621');
  c.strokeStyle='#ffe29a';c.lineWidth=2.6;c.beginPath();c.ellipse(173,204,5,7,0,0,TAU);c.stroke()
 })
 art('gate',500,128,()=>{box(5,25,490,14,brass(5,490));for(let j=0;j<3;j++)swag(25+j*150,38,150,55,amber);for(let j=0;j<61;j++)bloom(10+j*8,21,10,j%4?ruby:cream);for(let j=0;j<4;j++)bouquet(25+j*150,24,22)})
 art('fire',132,150,()=>{
 const glow=c.createRadialGradient(65,89,1,65,89,60);glow.addColorStop(0,'#fff89d');glow.addColorStop(.45,'#ffa41eb5');glow.addColorStop(1,'#ff802000');box(0,0,132,150,glow);
 for(let i=0;i<10;i++){c.save();c.translate(66+Math.sin(i*4)*19,112);c.scale(.5+.3*Math.cos(i),.72+.32*Math.sin(i*2));c.rotate(.25*Math.sin(i*7));
 const flame=c.createLinearGradient(0,-85,0,0);flame.addColorStop(0,'#fb5a11');flame.addColorStop(.52,'#ff9f08');flame.addColorStop(1,'#fffbb8');
 path('M0 0 Q-29 -12 -9 -47 Q2 -68 -6 -88 Q20 -61 14 -42 Q42 -17 0 0',flame);
 path('M0 0 Q-11 -8 1 -43 Q18 -13 0 0','#fff7ab');c.restore()}
 for(let i=0;i<3;i++){let x=18-8*i,y=108+i*13,w=132-2*x;box(x,y,w,13,grad(x,w,['#612e21','#be633c','#a84431','#733719']));box(x,y,w,3,brass(x,w));for(let j=x+8;j<132-x;j+=13)oval(j,y+7,2,2,gold)}
 })
 const silk=[['#ca4971','#ffcbcf'],['#e58a12','#ffea71'],['#005455','#289e89'],['#821335','#d23051']];
 silk.forEach(([low,high],k)=>{
 art('cloth'+k,420,348,()=>{
 if(k)for(let j=0;j<21;j++){let x=j*20;box(x,0,21,348,grad(x,20,[low,high,low]));for(let y=5;y<344;y+=9)oval(x+10,y,1.7,3,y%5?cream:amber)}
 if(k!==3){let r=k?130:169;
 for(let j=-1;j<=1;j++){c.strokeStyle=brass(30,360);c.lineWidth=5;c.beginPath();c.arc(210,178,r+j*9,0,TAU);c.stroke()}
 for(let j=0;j<112;j++){let t=TAU*j/112;if(!k&&Math.sin(t)>.18)continue;let x=210+r*Math.cos(t),y=178+r*Math.sin(t);if(!k&&j%6===0)bouquet(x,y,24);else bloom(x,y,10,k?j%4?amber:cream:tones[j%3])}}
 })
 art('top'+k,480,190,()=>{if(k===3){for(let i=-6;i<=6;i++)crown(240+32*i,87,17,gold);crown(240,68,46,ruby);for(let j=0;j<4;j++)box(32-9*j,78+j*8,416+18*j,8,j%2?gold:ruby)}
 box(10,106,460,10,brass(10,460));for(let j=0;j<3;j++)swag(24+j*144,115,144,36,k===1?amber:cream);
 for(let i=0;i<58;i++)bloom(12+i*8,106,10,i%3?high:cream);for(let i=0;i<4;i++)bouquet(24+i*144,110,22)})
 art('base'+k,520,122,()=>{for(let i=0;i<3;i++){let r=258-i*18,y=74-14*i;oval(260,y+14,r,32,brass(260-r,2*r));oval(260,y+10,r,32,i===1?low:cream);oval(260,y,r,32,gold);oval(260,y,r-3,30,'#fff3d3')}for(let s of [-1,1])bouquet(260+s*177,43,48)})
 })
 art('seat',220,72,()=>{for(let x of [20,181])box(x,36,16,36,gold);box(6,28,208,21,brass(6,208));box(10,18,200,18,ruby);for(let x of [27,193])oval(x,18,17,16,pink)})
 art('rangoli',250,250,()=>{for(let j=0;j<3;j++)for(let i=0;i<24;i++){let a=i*TAU/24+j*.13,r=85-j*28;oval(125+r*Math.cos(a),125+r*Math.sin(a),33,11,[ruby,amber,pink][j],a);oval(125+(r+19)*Math.cos(a),125+(r+19)*Math.sin(a),4,4,cream)}bloom(125,125,22,cream)})
 function put(id,x,y,z,w,h,angle=null,bias=0){objects.push({id,x,y,z,w,h,angle,bias,near:['edge','petal','lotus','lamp','hedge'].includes(id)})}
 for(let s of [-1,1]){
 for(let i=0;i<15;i++){put('tree',s*(9+rand()),0,i*3.8,6.8,5+rand()*2.2)}

 for(let i=0;i<46;i++){
 if(!(s<0&&(Math.abs(i-12)<3||Math.abs(i-34)<3)||s>0&&Math.abs(i-23)<3)){
 put('hedge',s*4.5,0,i,1.9,.86);if(i%5===0)put('banana',s*4.7,0,i,2.4,3.7)}
 put('lotus',s*(2.35+rand()*1.1),0,i,.46,.24);if(i%2===0)put('lamp',s*1.8,0,i+.3,.29,.76);
 }}
 put('front',0,0,1.085,8,5.6,0,-.04);
 const gates=[1,5.24,15.87,26.5,37.13];
 gates.forEach((z,i)=>{let h=i?5.71:4.71;for(let s of [-1,1]){put('pillar',s*2.16,0,z,i?.29:.51,h);put('urn',s*2.16,0,z-.22,.89,1.23)}if(i)put('gate',0,h-.9,z,4.85,1.25,0)})
 ;[[-4.65,12,.728],[4.65,23,-.728],[-4.65,34,.728],[0,45,0]].forEach(([X,Z,a],k)=>{
 const m=k===3?1.14:1,H=k===3?3.68:3.23;
 function at(id,x,y,z,w,h,flat=false,bias=0){put(id,X+m*(x*Math.cos(a)-z*Math.sin(a)),y*m,Z+m*(z*Math.cos(a)+x*Math.sin(a)),w*m,h*m,flat?null:a,bias)}
 at('base'+k,0,-.32,0,5.2,1.22,true,.43);
 at('cloth'+k,0,.42,1.23,4.2,k===0?3.94:H);
 if(k)at('top'+k,0,H-.34,k===3?-.77:-.25,4.8,1.9); if(k===3)at('top3',0,H-.35,1.12,4.45,1.9);
 for(let s of [-1,1]){
 at('banana',s*2.56,0,1.25,2.05,3.35,true);
 if(k)at('pillar',s*1.83,.42,k===3?-.77:.14,.35,H,true);
 if(k===3)at('pillar',s*1.83,.42,.99,.35,H,true);
 at('urn',s*1.71,.37,-1.04,.71,.98,true);at('lamp',s*1.3,.4,-1.31,.34,1.04,true);
 if(k===1||k===2)at('urn',s*.79,.4,-1.06,.37,.5,true)}
 if(k===1||k===2)at('seat',0,.42,0,2.2,.72,false,.15);
 if(k===3)at('fire',0,.42,-1.35,.87,.99,true);
 at(k,0,[.42,1.03,1.03,.42][k],-.24,[2.7,1.6,1.6,1.85][k],[2.7,2,2,2.78][k]);
 })
 const S=(a,b,t)=>{let u=Math.max(0,Math.min(1,(t-a)/(b-a)));return u*u*(3-2*u)}
 const dots=Array.from({length:650},()=>[rand()*3.5-1.75,rand()*49-3]);
 art('sky',600,330,()=>{
  let air=c.createLinearGradient(0,0,0,330);air.addColorStop(0,'#61bcdc');air.addColorStop(.57,'#c6e8e3');air.addColorStop(1,'#ffe5b7');box(0,0,600,330,air)
  for(let [x,y] of [[65,149],[210,65],[495,95],[325,180],[516,210],[93,45]]){
   for(let i=0;i<10;i++){let t=i/9;oval(x-50+t*100,y+3*Math.cos(i*3),14+8*Math.sin(i),4+Math.sin(t*3.14)*(16+6*Math.cos(i*2)),'#fff9e852')}
   oval(x,y+9,68,4,'#fffbeccc')
  }
  for(let i=0;i<13;i++)oval(i*50,317,75,39+26*Math.cos(i*2),'#6195874d')
  for(let i=0;i<8;i++){let x=40+i*79,h=249+18*Math.cos(i*5);box(x-20,h,40,100,'#e1a774');crown(x,h,16,'#e29479');for(let j=-1;j<=1;j++)oval(x+11*j,h+18,3,8,'#fff1c7')}

 })
 art('edge',88,56,()=>{for(let i=0;i<3;i++)bouquet(18+26*i,27+5*Math.sin(i*4),17)})
 art('petal',38,24,()=>{for(let j=-2;j<=2;j++)oval(19+j*5,12+Math.abs(j)*2,4,10,j%2?amber:ruby,j*.5);oval(19,17,4,4,cream)})
 art('rosette',240,240,()=>{
  for(let i=0;i<32;i++){let t=i*TAU/32;c.save();c.translate(120,120);c.rotate(t);oval(94,0,22,9,ruby);oval(95,0,15,5,amber);oval(110,0,3,3,cream);c.rotate(.098);oval(106,0,3,3,gold);c.restore()}
  for(let i=0;i<16;i++){let t=i*TAU/16;c.save();c.translate(120,120);c.rotate(t);oval(54,0,37,11,leaf);oval(58,0,30,8,cream);oval(58,0,24,6,pink);oval(73,0,5,4,ruby);c.restore()}
  bloom(120,120,39,ruby);bloom(120,120,23,amber);bloom(120,120,12,cream)
 })
 art('groundFloral',120,76,()=>{
  for(let j=0;j<7;j++){let x=15+j*15,y=39+7*Math.sin(j*2.2);oval(x,y,17,6,j%2?'#52754a':'#789159',j*.6)}
  for(let j=0;j<3;j++){let x=27+33*j,y=38+5*Math.sin(j*2);bloom(x,y,15,j===1?cream:ruby);bloom(x+7,y-9,8,j===1?amber:pink)}
 })
 const light=(x,y,r,colors)=>{let grad=ctx.createRadialGradient(x,y,0,x,y,r);colors.forEach((col,i)=>grad.addColorStop(i/(colors.length-1),col));return grad};
 const shade=light(180,277,380,['#fbefd100','#f1a84800','#662d2325']);
 const road=ctx.createLinearGradient(0,270,0,630);
 ['#f2cf9c','#fff1cc','#f8deb8','#f9d7ad'].forEach((col,i)=>road.addColorStop(i/3,col));
 const water=ctx.createLinearGradient(0,260,0,610);
 ['#fff2b8','#78c7bb','#319b9c','#146876'].forEach((col,i)=>water.addColorStop(i/3,col));
 art('glint',96,30,()=>{
  for(let i=0;i<14;i++)oval(18+rand()*60,3+rand()*24,rand()*12+2,.5+rand()*.7,i%3?'#fff9d3ad':'#b9f8f599')
 })
 art('halo',90,90,()=>{let glow=c.createRadialGradient(45,45,0,45,45,45);glow.addColorStop(0,'#fffbddea');glow.addColorStop(.25,'#ffc2477a');glow.addColorStop(1,'#ffa93400');box(0,0,90,90,glow)})
 art('shadow',200,44,()=>{for(let j=0;j<12;j++)oval(100,22,99-j*6,21-j*1.4,'#622c1710')})
 art('contact',200,48,()=>{for(let j=0;j<13;j++)oval(100,24,98-j*5.5,23-j*1.5,'#39231a0e')})
 const ripples=Array.from({length:120},(_,i)=>[(i%2?-1:1)*(2.22+rand()*1.32),i*.39,rand()])
 const skyPic=new Image();
 let cleanSky;
 skyPic.onload=()=>{
  const sky=document.createElement('canvas');sky.width=skyPic.naturalWidth;sky.height=skyPic.naturalHeight;
  const pen=sky.getContext('2d');pen.drawImage(skyPic,0,0);
  // Replace the printed flocks with nearby cloud texture, feathered at the edges.
  for(const [x,y,w,h,dx] of [[393,372,166,94,170],[1351,174,198,136,-204],[1733,550,136,74,-140]]){
   const patch=document.createElement('canvas');patch.width=w;patch.height=h;
   const brush=patch.getContext('2d');brush.drawImage(skyPic,x+dx-w/2,y-h/2,w,h,0,0,w,h);
   brush.globalCompositeOperation='destination-in';brush.scale(w,h);
   const mask=brush.createRadialGradient(.5,.5,.34,.5,.5,.5);mask.addColorStop(0,'black');mask.addColorStop(1,'transparent');brush.fillStyle=mask;brush.fillRect(0,0,1,1);
   pen.drawImage(patch,x-w/2,y-h/2)
  }
  cleanSky=sky;invalidate()
 };skyPic.src='assets-dawn.webp'
 const details=new Image();
 details.onload=()=>{
  for(const [name,left,top,width,height] of crops){
   const sheet=document.createElement('canvas');sheet.width=width;sheet.height=height;
   sheet.getContext('2d').drawImage(details,left,top,width,height,0,0,width,height);
   shrink(sheet);bank[name]=sheet;
   if(name==='hedge'){
   bank.edge=sheet;
   for(let key of ['gate','top1','top2','top3','base0','base1','base2','base3']){
    const b=bank[key],brush=b.getContext('2d'),base=key.startsWith('base'),gate=key==='gate';
    const scale=b.width/(base?520:gate?500:480);brush.setTransform(scale,0,0,scale,0,0);
    if(base){for(let x of [32,391])brush.drawImage(sheet,x,16,97,51)}
    else for(let j=0;j<9;j++)brush.drawImage(sheet,4+j*(gate?54:51),gate?1:82,64,31)
    shrink(b)
   }
  }
  }
  invalidate()
 }
 details.src='assets-botanicals.webp'
 const crops=[['tree',14,0,703,631],['lamp',844,0,250,634],['hedge',0,827,745,343],['urn',748,635,506,619]];
 return function draw(t){
 const z=-4.85+1.016*t+5.56*S(.68,4.42,t)+6.44*S(6.05,9.17,t)+6.35*S(10.81,13.85,t)+4.86*S(15.36,19.48,t)-5.75*S(18.9,24.1,t),
 l=S(2.27,4.51,t)-S(6.04,7.94,t),b=S(7.6,9.46,t)-S(10.85,12.54,t),g=S(12.23,14.15,t)-S(15.52,17.54,t),s=l+b+g,
 x=.277*(b-l-g),y=2.74-.51*S(.3,3.41,t)-.33*s+.15*Math.sin(1.19*t)-.29*S(19,24,t),
 a=l*Math.atan2(-4.65-x,12-z)+b*Math.atan2(4.65-x,23-z)+g*Math.atan2(-4.65-x,34-z),
 focus=(1-s)*Math.max(6,Math.min(13,45-z))+l*Math.hypot(4.38,12-z)+b*Math.hypot(4.38,23-z)+g*Math.hypot(4.38,34-z),
 pitch=Math.atan((1.78-.10*s+.175*S(17,20,t)-y)/focus-.042+.05*S(18,22,t)),
 F=360*(1.14+.085*S(19.5,23.8,t)),A=Math.sin(a),B=Math.cos(a),C=Math.sin(pitch),D=Math.cos(pitch);
 function point(X,Y,Z){let u=X-x,v=Y-y,w=Z-z,q=u*A+w*B,d=q*D+v*C,k=F/Math.max(.05,d);return [180+k*(u*B-w*A),320-k*(v*D-q*C),d,k]}
 
 const offset=((-120-236*a-t*.55)%600+600)%600-600;
 const sy=320+F*C/D-330;
 if(skyPic.naturalWidth){
  const width=Math.max(620,350*skyPic.naturalWidth/skyPic.naturalHeight);
  const left=(360-width)*(.5+.37*A)+Math.sin(t*.13)*5;
  ctx.drawImage(cleanSky||skyPic,left,sy-19,width,350);
  // The existing distant gopuram stays on the horizon, behind the final canopy.
  const reveal=S(15.5,21.5,t);
  if(reveal>0){
   const cx=left+width*1301/1983-33*reveal,base=sy-19+350*751/793;
   const height=48+202*reveal,w=height*.64;
   ctx.globalAlpha=.88*reveal;
   ctx.drawImage(bank.horizonTower,cx-w/2,base-height,w,height);
   ctx.globalAlpha=1;
  }
 }else{
 ctx.drawImage(bank.sky,offset,sy,600,330);if(offset<-240)ctx.drawImage(bank.sky,offset+600,sy,600,330);}
 
 const horizon=320+F*C/D;ctx.fillStyle='#96b665';ctx.fillRect(0,horizon,360,640-horizon);
 function strip(u,v,f){
 let pts=[[u,-10],[v,-10],[v,80],[u,80]],prev=pts[3],depth=p=>A*(p[0]-x)+B*(p[1]-z)-.1;
 ctx.beginPath();for(let p of pts){let d=depth(p),e=depth(prev);if((d>0)!=(e>0)){let r=e/(e-d),q=point(prev[0]+r*(p[0]-prev[0]),0,prev[1]+r*(p[1]-prev[1]));ctx.lineTo(q[0],q[1])}if(d>0){let q=point(p[0],0,p[1]);ctx.lineTo(q[0],q[1])}prev=p}
 ctx.fillStyle=f;ctx.fill()}
 strip(-3.85,3.85,water);strip(-2,2,road);
 for(let [u,v,r] of ripples){
  if(v<z-4||v>z+16)continue;
  let [X,Y,d,K]=point(u,.01,v);if(d<1||X<-65||X>425||Y>610)continue;
  ctx.globalAlpha=.33+.18*Math.cos(t*2+r*7);
  ctx.drawImage(bank.glint,X-.26*K,Y,.52*K,.051*K)
 }
 ctx.globalAlpha=1;
 for(let sign of [-1,1])for(let u of [1.37,1.52,1.83,1.95])strip(u*sign,(u+.045)*sign,u===1.52?ruby:gold)
 // Draw all decorations as coplanar world-space decals. Every vertex is
 // projected on the road (Y=0), rather than scaling a flat screen-space sprite.
 // Adaptive subdivisions make near-camera foreshortening perspective-correct.
 function floorDecal(texture,wx,wz,width,length){
  const center=point(wx,.004,wz),d=center[2],K=center[3],r=Math.hypot(width,length)*.5;
  if(d+r<.8||d-r>42)return;
  // Cull the whole footprint once even its far edge is below the viewport.
  if(d+r<F*(y-.004)/(D*(640-horizon)))return;
  const x0=wx-width/2,z0=wz+length/2;
  const corner=(u,v)=>point(x0+u*width,.004,z0-v*length);
  const corners=[corner(0,0),corner(1,0),corner(1,1),corner(0,1)];
  const out=p=>p.every(v=>v[2]>.5)&&
   (p.every(v=>v[0]<-2)||p.every(v=>v[0]>362)||p.every(v=>v[1]<-2)||p.every(v=>v[1]>642));
  if(out(corners))return;
  let tex=texture;
  while(tex.small&&tex.width>Math.max(20,K*width)*3)tex=tex.small;
  const large=width>1,rows=large?(d<7?7:d<12?4:2):(d<5?2:1),cols=large?(d<7?4:d<12?2:1):1;
  const grid=Array.from({length:rows+1},(_,j)=>Array.from({length:cols+1},(_,i)=>corner(i/cols,j/rows)));
  for(let j=0;j<rows;j++)for(let i=0;i<cols;i++){
   const p=[grid[j][i],grid[j][i+1],grid[j+1][i+1],grid[j+1][i]];
   // Geometry at the near clipping plane is already well below the visible
   // road. Discard these tiles before any unbounded coordinates are drawn.
   if(p.some(v=>v[2]<.55)||out(p))continue;
   const u0=i/cols*tex.width,u1=(i+1)/cols*tex.width,v0=j/rows*tex.height,v1=(j+1)/rows*tex.height;
   textureTriangle(tex,[[u0,v0],[u1,v0],[u0,v1]],[p[0],p[1],p[3]]);
   textureTriangle(tex,[[u1,v0],[u1,v1],[u0,v1]],[p[1],p[2],p[3]]);
  }
 }
 for(let i=0;i<45;i+=5){
  const [,cy,depth]=point(0,0,i);
  if(depth<=0||cy>=630)continue;
  ctx.globalAlpha=1-S(510,630,cy);
  floorDecal(i%10?bank.rosette:bank.rangoli,0,i,1.63,1.63);
  ctx.globalAlpha=1;
 }
 for(let side of [-1,1])for(let i=0;i<60;i++){
  const Z=i*.79;if(Z<z-8||Z>z+19)continue;
  floorDecal(bank.groundFloral,side*1.7,Z,.46,.36);
  if(i%2)floorDecal(bank.petal,side*1.28,Z+.27,.17,.13);
 }
 for(let [u,v] of dots){if(v<z-3||v>z+17)continue;let [X,Y,d,K]=point(u,0,v);if(d>1&&d<16&&X>-4&&X<364&&Y<640){ctx.fillStyle=Math.floor(v*10)%3?ruby:amber;ctx.fillRect(X,Y,K*.045,K*.022)}}
 const queue=[];
 // Project each hinged panel to two textured triangles. This retains the gate's
 // perspective while the leaves swing away into the courtyard as the tour begins.
 function textureTriangle(image,uv,xy){
  const [u0,v0]=uv[0],[u1,v1]=uv[1],[u2,v2]=uv[2];
  const [x0,y0]=xy[0],[x1,y1]=xy[1],[x2,y2]=xy[2];
  const det=(u1-u0)*(v2-v0)-(u2-u0)*(v1-v0);
  if(!det)return;
  const a=((x1-x0)*(v2-v0)-(x2-x0)*(v1-v0))/det,
   b=((y1-y0)*(v2-v0)-(y2-y0)*(v1-v0))/det,
   c=((x2-x0)*(u1-u0)-(x1-x0)*(u2-u0))/det,
   d=((y2-y0)*(u1-u0)-(y1-y0)*(u2-u0))/det;
  ctx.save();ctx.beginPath();ctx.moveTo(x0,y0);ctx.lineTo(x1,y1);ctx.lineTo(x2,y2);ctx.closePath();ctx.clip();
  ctx.transform(a,b,c,d,x0-a*u0-c*v0,y0-b*u0-d*v0);ctx.drawImage(image,0,0);ctx.restore();
 }
 function paintDoor(q){
  const tex=bank.door,w=tex.width,h=tex.height;
  const p=q.points;
  textureTriangle(tex,[[0,0],[w,0],[0,h]],[p[0],p[1],p[3]]);
  textureTriangle(tex,[[w,0],[w,h],[0,h]],[p[1],p[2],p[3]])
 }
 if(t<2.75){
  const angle=(Math.PI/2+.07)*S(.03,1.83,t);
  for(const side of [-1,1]){
   const hinge=side*1.905,tip=hinge-side*1.893*Math.cos(angle),back=1.06+1.893*Math.sin(angle);
   const points=[point(hinge,3.82,1.06),point(tip,3.82,back),point(tip,.035,back),point(hinge,.035,1.06)];
   if(points.every(p=>p[2]>.25))queue.push({door:true,d:points.reduce((d,p)=>d+p[2],0)/4+.06,points});
  }
 }

 for(let o of objects){
 const u=o.x-x,v=o.y-y,r=o.z-z,q=u*A+r*B,d=q*D+v*C;
 if((o.near&&d>17)||d<.36)continue;
 const K=F/d,X=180+K*(u*B-r*A);if(Math.abs(X-180)>180+K*o.w*.76)continue;
 const Y=320-K*(v*D-q*C);
 let im=typeof o.id==='number'?people[o.id]:bank[o.id];if(!im||im.complete===false||!im.width)continue;
 const h=K*o.h,w=K*o.w*(o.angle===null?1:Math.max(.13,Math.cos(o.angle+a)-(X-180)/F*Math.sin(o.angle+a)));
 if(Y<0||Y-h>645)continue;

 const sway=['tree','banana','hedge'].includes(o.id)?(.011+.006*(o.id==='banana'))*Math.sin(t*2.1+o.z*.72+o.x*.6):0;
 queue.push({d:d+o.bias,X,Y,w,h,im,id:o.id,sway,fade:o.near?1-S(13,17,d):1})
 }
 for(let sign of [-1,1])for(let i=0;i<4;i++)for(let n=0;n<32;n++){
 let r=n/32,[X,Y,d,K]=point(sign*2.16+Math.sin(t*2.2+n*.17+i)*.026*Math.sin(Math.PI*r),(i?5.71:4.71+r)-4.6*r*(1-r),gates[i]+(gates[i+1]-gates[i])*r);
 if(d>.5&&d<25&&X>-15&&X<375&&Y>-85&&Y<640)queue.push({d,X,Y,K,n})}
 queue.sort((a,b)=>b.d-a.d);
 for(let q of queue){if(q.door){paintDoor(q);continue}let {X,Y,w,h,im,K,n,id}=q;
 if(!im){ctx.fillStyle='#fff7bd';ctx.beginPath();ctx.arc(X,Y,K*.038,0,TAU);ctx.fill();if(n%4===1){ctx.fillStyle=tones[(n>>2)%4];ctx.beginPath();ctx.moveTo(X-K*.13,Y);ctx.lineTo(X+K*.13,Y);ctx.lineTo(X,Y+.36*K);ctx.fill()}continue}
 if(q.fade<1)ctx.globalAlpha=q.fade;
 if(['lamp','urn','tree','pillar','hedge','edge'].includes(id)||String(id).startsWith('base'))ctx.drawImage(bank.shadow,X-w*.87,Y-w*.106,w*1.55,w*.22);
 if(typeof id==='number'){
  // The portrait footing and its shadow share the same projected world anchor.
  // A broad ambient shadow plus a darker, narrower contact shadow grounds seated
  // and standing figures without touching the portrait artwork.
  const seated=id===1||id===2,sw=w*(seated?1.04:.91),sh=Math.max(2,sw*(seated?.10:.115));
  ctx.drawImage(bank.shadow,X-sw*.65,Y-sh*.48,sw*1.3,sh*1.5);
  ctx.drawImage(bank.contact,X-sw*.46,Y-sh*.32,sw*.92,sh*.73);
 }
 if(id==='lamp'&&h>23)ctx.drawImage(bank.halo,X-w*.74,Y-h-w*.55,1.48*w,1.48*w);
 let pic=im;while(pic.small&&pic.height>h*Math.max(4,ctx.canvas.width/180))pic=pic.small;if(q.sway){ctx.save();ctx.translate(X,Y);ctx.rotate(q.sway);ctx.drawImage(pic,-w/2,-h,w,h);ctx.restore()}else ctx.drawImage(pic,X-w/2,Y-h,w,h);if(q.fade<1)ctx.globalAlpha=1
 }
 ctx.fillStyle=shade;ctx.fillRect(0,0,360,640);
 }
}
