function garden(ctx,people,invalidate=()=>{}){
 let bank={},objects=[],seed=187,TAU=Math.PI*2,rand=()=>((seed=seed*16807%2147483647)/2147483647);
 const gold='#ce882d',cream='#fff2cf',ruby='#ab1e42',leaf='#276748',amber='#ffac0e',pink='#f58088',tones=[ruby,pink,cream,amber];
 const lean=typeof navigator!=="undefined"&&(navigator.deviceMemory<=4||navigator.hardwareConcurrency<=4);
 let c;
 function shrink(b){
  while(b.width>64||b.height>128){let sm=document.createElement('canvas');sm.width=Math.ceil(b.width/2);sm.height=Math.ceil(b.height/2);sm.getContext('2d').drawImage(b,0,0,sm.width,sm.height);b.small=sm;b=sm}
 }
 function art(name,w,h,draw){
 const b=document.createElement('canvas');const factor=lean?(name==="front"?1.25:1.5):['pillar','gate','rangoli','rosette','banana','top3'].includes(name)?3:2;b.width=w*factor;b.height=h*factor;c=b.getContext('2d');c.scale(factor,factor);draw();bank[name]=b;shrink(b)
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
 // Engagement-only blush and ivory floral pedestals.
 art('engagementFlowers',124,180,()=>{
  const silk=grad(20,84,['#e4c1ad','#fff6e9','#e4c1ad']);
  oval(62,171,38,7,'#c8a587');box(31,75,62,94,silk);oval(62,75,32,7,'#fff5ed');
  for(let i=0;i<17;i++){let a=i*2.4;oval(62+39*Math.cos(a),58+23*Math.sin(a),13,5,leaf,a);bloom(62+33*Math.cos(a),53+22*Math.sin(a),10,i%3===0?'#fdf0df':i%3===1?'#e9b4bc':'#bd5977')}
  bloom(62,45,13,'#fff3e0');bloom(47,57,12,'#e2859b');bloom(78,62,11,'#f3d2d2');
 })
 // Haldi-only brass diya, turmeric bowl and marigold floral arrangements.
 // Low brass urli with floating blossoms, instead of repetitive lamps.
 art('walkUrli',126,74,()=>{
  oval(63,59,54,12,'#ac875c');oval(63,48,55,20,brass(8,110));oval(63,34,53,17,'#8d642d');oval(63,33,46,13,'#779a77');oval(63,35,39,10,'#b5caa0');
  for(let i=0;i<11;i++){const a=i*2.4;oval(63+37*Math.cos(a),34+11*Math.sin(a),7,3,'#356a40',a);bloom(63+34*Math.cos(a),34+10*Math.sin(a),6,i%4===0?'#fff4d0':i%2?'#ffbe20':'#f3a28c')}
 })
 art('walkBasket',116,94,()=>{
  oval(58,77,45,12,'#bb9864');path('M13 47 Q17 88 58 90 Q100 88 103 47 Z',grad(13,90,['#b77d39','#e5b775','#fff0c7','#b77d39']));
  for(let i=0;i<11;i++){const X=17+i*8;c.strokeStyle='#be8d4e';c.lineWidth=1.2;c.beginPath();c.moveTo(X,51);c.lineTo(58+(X-58)*.6,85);c.stroke()}
  for(let i=0;i<18;i++){const a=i*2.4;oval(58+40*Math.cos(a),41+17*Math.sin(a),9,3,'#4f8346',a);bloom(58+35*Math.cos(a),37+16*Math.sin(a),9,i%3===0?'#fff6df':i%2?'#efb220':'#d97a8a')}
  bloom(57,30,12,'#ffce36')
 })
 art('walkKalash',100,128,()=>{
  oval(50,119,30,6,'#a98a64');oval(50,89,33,29,brass(17,66));
  for(let y of [72,113,120])box(24,y,52,5,brass(24,52));
  oval(50,65,24,8,'#e6bb6a');
  for(let i=-2;i<=2;i++)oval(50+i*12,53,7,23,'#4d8046',i*.44);
  oval(50,36,15,23,'#bd8756',-.32);oval(50,35,10,16,'#d5aa78',-.32);
  for(let i=0;i<8;i++)bloom(19+i*9,68,6,i%3?'#ffc331':'#fff4d2')
 })
 art('haldiPot',120,138,()=>{
  oval(60,128,32,7,'#bd9b64');oval(60,98,38,32,brass(22,76));box(23,80,74,7,'#f3cd76');oval(60,74,37,9,'#fff0b0');
  for(let i=0;i<13;i++){const a=i*2.4;oval(60+35*Math.cos(a),49+20*Math.sin(a),17,6,i%2?'#467c42':'#6b9950',a)}
  for(let i=0;i<14;i++){const a=i*2.4;bloom(60+34*Math.cos(a),46+21*Math.sin(a),11,i%4===0?'#fff7d8':i%2?'#ffc421':'#f59e12')}
  bloom(60,38,15,'#ffdc4a')
 })
 art('turmericBowl',106,65,()=>{
  oval(53,50,42,12,'#986634');oval(53,40,45,18,brass(8,90));oval(53,31,39,13,'#d08b20');
  oval(53,29,34,10,'#ffcb26');oval(38,27,9,5,'#ffe277');oval(63,28,14,5,'#edb515');
  for(let x of [14,90])bloom(x,47,8,'#ffb719')
 })
 art('haldiPost',50,470,()=>{
  box(12,14,26,452,grad(12,26,['#c8a367','#fff3d5','#d7b36d']));
  for(let y of [15,28,436,452])box(5,y,40,9,brass(5,40));
  for(let i=0;i<39;i++){const y=45+i*9;oval(25+11*Math.sin(i*.65),y,7,3,'#5d914b',.65);bloom(25+9*Math.sin(i*.65),y,5,i%3?'#ffbc22':'#fff5da')}
 })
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
 const silk=[['#ca4971','#ffcbcf'],['#f5b32c','#fff4c0'],['#eab742','#fff6d8'],['#821335','#d23051']];
 silk.forEach(([low,high],k)=>{
 art('cloth'+k,420,348,()=>{
 if(k===0){
   // Grand engagement backdrop: ivory arch, blush drapes and gold moulding.
   const panel='M32 340 V151 Q32 35 210 11 Q388 35 388 151 V340 Z';
   c.save();c.clip(new Path2D(panel));
   box(0,0,420,348,grad(0,420,['#d7a4a5','#fff3df','#f8dfd5','#fff3df','#d7a4a5']));
   for(let j=0;j<21;j++){const x=j*20;box(x,0,20,348,grad(x,20,['#cf989b77','#fff8ed88','#f5cbcb66']))}
   c.restore();
   c.strokeStyle=brass(0,420);c.lineWidth=5;c.stroke(new Path2D(panel));
   for(let side of [-1,1]){
    c.save();c.translate(210+side*170,0);c.scale(-side,1);
    path('M-18 37 Q29 53 67 46 Q45 116 16 169 Q42 224 70 339 L-18 339 Z',grad(-18,88,['#a84f69','#e5b3b9','#bf6481']));
    for(let i=0;i<5;i++){c.strokeStyle='#fff2d066';c.lineWidth=2;c.stroke(new Path2D('M'+(-12+i*9)+' 48 Q'+(5+i*4)+' 106 16 169 Q'+(18+i*7)+' 252 '+(20+i*10)+' 339'))}
    oval(16,169,16,5,brass(0,32));bouquet(17,167,20);c.restore()
   }
   for(let j=0;j<9;j++){const x=74+j*34;bouquet(x,29+24*Math.pow((x-210)/136,2),17)}
   c.strokeStyle='#e0b478';c.lineWidth=2;c.stroke(new Path2D('M81 338 V170 Q81 57 210 41 Q339 57 339 170 V338'));
  }
  if(k)for(let j=0;j<21;j++){let x=j*20;box(x,0,21,348,grad(x,20,[low,high,low]));for(let y=5;y<344;y+=9)oval(x+10,y,1.7,3,y%5?cream:amber)}
 if(k===1||k===2){
   // Airy marigold curtains and jasmine strings, not a circular wreath.
   for(let j=0;j<15;j++){let X=20+j*27,L=164+48*Math.cos((j-7)*.26);
    c.strokeStyle='#b4a46d';c.lineWidth=1.3;c.beginPath();c.moveTo(X,10);c.lineTo(X,L);c.stroke();
    for(let Y=17;Y<L;Y+=13){const color=(j%3===1)?'#fff8de':(Math.round(Y/13)+j)%3===0?'#ef9c13':'#ffcd30';
     bloom(X,Y,5.4,color);if(Y%39<13)oval(X+4,Y+3,5,2.2,'#659449',.6)}
   }
   for(let side of [-1,1]){
    const X=210+side*177;for(let j=0;j<8;j++){oval(X+side*9,249+j*11,12,4,'#5a8847',side*.7);bloom(X,245+j*11,8,j%3?'#ffc421':'#fff3d4')}
   }
  }
  if(k===0){let r=169;
 for(let j=-1;j<=1;j++){c.strokeStyle=brass(30,360);c.lineWidth=5;c.beginPath();c.arc(210,178,r+j*9,0,TAU);c.stroke()}
 for(let j=0;j<112;j++){let t=TAU*j/112;if(!k&&Math.sin(t)>.18)continue;let x=210+r*Math.cos(t),y=178+r*Math.sin(t);if(!k&&j%6===0)bouquet(x,y,24);else bloom(x,y,10,k?j%4?amber:cream:tones[j%3])}}
 })
 art('top'+k,480,190,()=>{
  if(k===1||k===2){
   box(8,93,464,14,brass(8,464));
   for(let j=0;j<58;j++){const X=12+j*8;oval(X,93,8,4,'#4c8547',j%2?.65:-.65);bloom(X,104,9,j%4===0?'#fff6d6':j%2?'#ffca28':'#f2a514')}
   for(let j=0;j<3;j++){const X=20+j*147;for(let i=0;i<=24;i++){const u=i/24,Y=108+32*4*u*(1-u);bloom(X+u*143,Y,5.5,i%4===0?'#fff8dc':'#ffc62a')}}
   return
  }
  if(k===3){for(let i=-6;i<=6;i++)crown(240+32*i,87,17,gold);crown(240,68,46,ruby);for(let j=0;j<4;j++)box(32-9*j,78+j*8,416+18*j,8,j%2?gold:ruby)}
 box(10,106,460,10,brass(10,460));for(let j=0;j<3;j++)swag(24+j*144,115,144,36,k===1?amber:cream);
 for(let i=0;i<58;i++)bloom(12+i*8,106,10,i%3?high:cream);for(let i=0;i<4;i++)bouquet(24+i*144,110,22)})
 art('base'+k,520,122,()=>{
 for(let i=0;i<3;i++){
  const r=258-i*14,y=81-18*i;
  const marble=grad(260-r,2*r,['#a6613a','#eabe82','#fff0bf','#dba05e','#91462f']);
  box(260-r,y,2*r,17,marble);oval(260,y+18,r,22,brass(260-r,2*r));
  oval(260,y+14,r,22,i===1?low:marble);oval(260,y,r,22,gold);oval(260,y,r-3,20,'#ffedc5')
 }
 oval(260,43,175,17,'#e6af71');oval(260,42,170,15,'#ffefd2');
 for(let s of [-1,1]){if(k===1||k===2){const X=260+s*177;for(let i=0;i<16;i++){let a=i*2.4;oval(X+38*Math.cos(a),43+19*Math.sin(a),12,5,'#588247',a);bloom(X+30*Math.cos(a),43+15*Math.sin(a),10,i%4?'#ffbf25':'#fff7d6')}}else bouquet(260+s*177,43,48)}})
 })
 art('seat',220,72,()=>{
 box(15,35,190,33,grad(15,190,['#c89448','#f8dea0','#efd092','#b98236']));
 for(let x=20;x<210;x+=15)bloom(x,52,5,gold);
 for(let x of [14,182])box(x,34,24,38,brass(x,24));
 box(7,62,206,10,brass(7,206));box(5,29,210,12,brass(5,210));
 box(8,17,204,16,'#fff0bf');for(let x of [22,198])oval(x,19,16,15,'#ffd35e')
 })
 art('rangoli',250,250,()=>{for(let j=0;j<3;j++)for(let i=0;i<24;i++){let a=i*TAU/24+j*.13,r=85-j*28;oval(125+r*Math.cos(a),125+r*Math.sin(a),33,11,[ruby,amber,pink][j],a);oval(125+(r+19)*Math.cos(a),125+(r+19)*Math.sin(a),4,4,cream)}bloom(125,125,22,cream)})
 function put(id,x,y,z,w,h,angle=null,bias=0){objects.push({id,x,y,z,w,h,angle,bias,near:['edge','petal','lotus','lamp','hedge','walkUrli','walkBasket','walkKalash'].includes(id)})}
 // Individual relief courses share a world-space axis. Wide ledges are
 // closer to the camera than the inset galleries above them.
 const ivory='#fff0ca',clay='#b16942',umber='#62322c';
 function stone(x,w){return grad(x,w,['#96523a','#e6a664','#fff1c1','#d6985c','#874737'])}
 function course(x,y,w){
  box(x,y,w,8,umber);box(x-3,y-3,w+6,5,stone(x,w));box(x,y-4,w,1.7,ivory)
  for(let k=x+4;k<x+w-2;k+=7)box(k,y+3,3,4,'#d8995f')
 }
 // Isolate just the carved silhouette in the original panorama once.
 // Its sky, trees and colonnade never cover the live courtyard.
 const sourceTower=new Image();
 sourceTower.onload=()=>{
  const tower=document.createElement('canvas');tower.width=700;tower.height=724;
  const brush=tower.getContext('2d');
  brush.beginPath();
  const outline=[[32,610],[46,584],[42,543],[58,539],[60,522],[69,501],[73,461],[87,457],[92,424],[102,422],[101,382],[118,377],[117,351],[126,347],[125,314],[137,310],[141,284],[150,280],[149,255],[160,252],[161,225],[170,217],[170,193],[177,190],[179,169],[187,165],[187,141],[196,138],[191,103],[193,68],[200,58],[201,47],[218,31],[231,38],[230,48],[219,46],[222,56],[234,62]];
  for(const [x,y] of outline)brush.lineTo(x,y);
  for(const x of [262,299,335,370,405,441]){
   for(const [dx,y] of [[-11,61],[-7,52],[-11,45],[-10,37],[-4,33],[-5,26],[0,16],[5,26],[4,33],[10,37],[11,45],[7,52],[11,61]])brush.lineTo(x+dx,y)
  }
  for(const [x,y] of outline.reverse())brush.lineTo(700-x,y);
  brush.lineTo(653,724);brush.lineTo(47,724);brush.closePath();brush.clip();
  brush.drawImage(sourceTower,1030,0,700,724,0,0,700,724);
  // Composite once at full opacity into the hills. No camera parameters.
  const ridge=bank.ridge,wall=ridge.getContext('2d');
  wall.save();wall.setTransform(ridge.width/360,0,0,ridge.height/184,0,0);
  wall.imageSmoothingQuality='high';
  wall.drawImage(tower,290,48,42,54);
  const hill=wall.createLinearGradient(0,84,0,128);
  hill.addColorStop(0,'#b79975');hill.addColorStop(.4,'#949370');hill.addColorStop(1,'#82946a00');
  wall.fillStyle=hill;wall.beginPath();wall.moveTo(188,126);
  wall.bezierCurveTo(230,125,258,92,286,93);
  wall.quadraticCurveTo(304,89,314,92);
  wall.bezierCurveTo(333,93,345,80,360,83);
  wall.lineTo(360,131);wall.lineTo(188,131);wall.fill();
  wall.restore();invalidate()
 };
 sourceTower.src='assets-rajagopuram.webp';
 art('arcade',240,114,()=>{
  box(0,24,240,90,'#985c45');box(0,40,240,74,'#693e35');
  for(let i=0;i<4;i++){
   let x=i*60;box(x+3,46,53,68,grad(x,52,['#58302d','#926148','#412f32']));
   swag(x+4,34,51,12,amber);
   box(x,32,10,80,stone(x,10));for(let y of [34,42,48,98,104])box(x-2,y,14,4,ivory);
   oval(x+31,87,2,6,'#ffcb63');box(x+30,91,2,16,gold)
  }
  for(let x=12;x<240;x+=24){oval(x,21,11,9,stone(x-11,22));oval(x,11,2,4,gold)}
  course(0,27,240);course(0,109,240)
 })
 art('coconut',260,440,()=>{
  path('M103 440 Q142 240 126 98 L134 98 Q159 246 125 440Z',grad(102,44,['#5b392b','#c2925b','#795337']));
  for(let j=0;j<13;j++){
   c.save();c.translate(130,105);c.rotate(-2.48+j*.41);
   const length=82+(j*13)%41;
   const colors=['#2d5a45','#53804b','#799049','#365f42'];
   for(let i=0;i<32;i++){
    const f=i/32,u=length*f,v=43*f*f,r=18*Math.sin(Math.PI*f)**.6;
    oval(u,v+r*.6,1.9,r,colors[j%4],-.52);
    oval(u,v-r*.5,1.7,r,colors[(j+1)%4],.88)
   }
   c.beginPath();c.moveTo(0,0);c.quadraticCurveTo(length*.5,0,length,43);c.strokeStyle='#aba356';c.lineWidth=1.2;c.stroke();c.restore()
  }
  for(let j=0;j<5;j++)oval(115+j*7,112+5*Math.sin(j),6,9,'#7c662d')
 })
 // Paired brass elephants on sandstone plinths.
 for(let side of [-1,1])art('gaja'+side,192,200,()=>{
  if(side===1){c.translate(192,0);c.scale(-1,1)}
  const metal=(x,w)=>grad(x,w,['#764026','#be8043','#ffdda0','#b77437','#603625']);
  box(7,170,177,29,stone(7,177));course(5,175,180);box(5,191,181,6,brass(0,188));
  for(let x of [28,57,82,109]){box(x,108,20,58,metal(x,20));oval(x+10,163,13,6,metal(x,20));box(x,151,20,4,gold)}
  oval(76,91,63,46,metal(13,122));oval(122,81,31,39,metal(91,62));
  path('M30 58 Q59 35 100 51 L94 109 Q61 128 31 109 Z','#8a2832');
  box(33,100,62,7,brass(33,62));bloom(64,78,17,gold);
  oval(104,87,19,27,metal(82,40),-.3);oval(135,78,3,3,umber);
  path('M132 100 C132 144 183 129 180 72 Q177 36 155 44 L152 54 C180 53 161 132 149 88Z',metal(132,48));
  path('M127 101 Q153 126 167 96 Q154 115 130 94Z',ivory);
  for(let i=0;i<8;i++)oval(122+i*2,48+i*3,3,3,gold)
 })
 for(let side of [-1,1]){
  for(let i=0;i<6;i++)put('coconut',side*(10.2+1.4*Math.cos(i)),0,5+9*i+(side>0?3:0),4.25,6.4+1.3*Math.sin(i*4));
  put('gaja'+side,side*2.33,0,8.42,1.17,1.26);
 }

 for(let s of [-1,1]){
 for(let i=0;i<46;i++){
 if(!(s<0&&(Math.abs(i-12)<3||Math.abs(i-34)<3)||s>0&&Math.abs(i-23)<3)){
 put('hedge',s*4.5,0,i,1.9,.86);}
 if(!(s<0?[12,34]:[23]).some(center=>i>=center-3.5&&i<=center+2))put('lotus',s*(2.35+rand()*1.1),0,i,.40,.21);if((i+(s>0?2:0))%4===0&&![12,23,34].some(Z=>Math.abs(i-Z)<2)){
  const prop=['walkUrli','walkBasket','walkKalash'][(Math.floor(i/4)+(s>0?1:0))%3];
  put(prop,s*1.90,0,i+.3,prop==='walkKalash'?.39:.57,prop==='walkKalash'?.60:prop==='walkUrli'?.32:.40)
 }
 }}

 const gates=[1,5.24,15.87,26.5,37.13];
 gates.forEach((z,i)=>{let h=i?5.71:4.71;for(let s of [-1,1]){put('pillar',s*2.16,0,z,i?.29:.51,h);put('urn',s*2.16,0,z-.22,.89,1.23)}if(i)put('gate',0,h-.9,z,4.85,1.25,0)})
 ;[[-4.65,12,.728],[4.65,23,-.728],[-4.65,34,.728],[0,45,0]].forEach(([X,Z,a],k)=>{
 const first=objects.length;const m=k===3?1.14:1,H=k===3?3.68:3.23;
 function at(id,x,y,z,w,h,flat=false,bias=0){put(id,X+m*(x*Math.cos(a)-z*Math.sin(a)),y*m,Z+m*(z*Math.cos(a)+x*Math.sin(a)),w*m,h*m,flat?null:a,bias)}
 at('base'+k,0,-.32,0,5.2,1.22,true,.43);
 at('cloth'+k,0,.42,1.23,k===0?5.0:4.2,k===0?4.0:H);
 if(k)at('top'+k,0,H-.34,k===3?-.77:-.25,4.8,1.9); 
 for(let s of [-1,1]){
 if(k===0)at('engagementFlowers',s*1.81,.37,-.78,.92,1.34,true);
  else at('banana',s*2.43,0,1.25,1.24,2.5,true);
 if(k)at(k===3?'pillar':'haldiPost',s*1.83,.42,k===3?-.77:.14,.35,H,true);
 if(k===3)at('pillar',s*1.83,.42,.99,.35,H,true);
 if(k===3){at('urn',s*1.71,.37,-1.04,.71,.98,true);at('lamp',s*1.3,.4,-1.31,.34,1.04,true)}
 if(k===1||k===2){at('haldiPot',s*1.75,.37,-1.04,.80,.92,true);at('walkUrli',s*1.30,.4,-1.31,.65,.38,true);at('turmericBowl',s*.81,.4,-1.20,.41,.25,true)}}
 if(k===1||k===2)at('seat',0,.405,0,2.2,.72,false,.15);
 if(k===3)at('fire',0,.42,-1.35,.87,.99,true);
 at(k,0,[.31,.885,.885,.39][k],-.24,[1.9,1.6,1.6,1.85][k],[2.85,2,2,2.78][k]);
 for(let i=first;i<objects.length;i++){
  const o=objects[i],dx=o.x-X,dz=o.z-Z;
  o.stage={X,Z,k,local:dx*Math.cos(a)+dz*Math.sin(a),depth:dz*Math.cos(a)-dx*Math.sin(a),angle:a};
 }
 })
 const S=(a,b,t)=>{let u=Math.max(0,Math.min(1,(t-a)/(b-a)));return u*u*(3-2*u)}
 const dots=Array.from({length:650},()=>[rand()*3.5-1.75,rand()*49-3]);
 const dotBins=[dots.filter(v=>Math.floor(v[1]*10)%3),dots.filter(v=>Math.floor(v[1]*10)%3===0)].map(a=>a.sort((a,b)=>a[1]-b[1]));
 art('sky',900,410,()=>{
  let air=c.createLinearGradient(0,0,0,410);
  ['#72b7c4','#acd6da','#f9d5b8','#ffbd8c','#ffeaad'].forEach((v,i)=>air.addColorStop(i/4,v));box(0,0,900,410,air);
  for(let j=0;j<36;j++){
   let x=rand()*900,y=45+rand()*270,r=18+rand()*50;
   for(let k=0;k<12;k++)oval(x+(rand()-.5)*r*2.8,y+Math.sin(k*3)*8,r*(.36+rand()*.5),1+rand()*9,'#fff6de2d',-.07);
   oval(x,y+6,r*1.7,1.3,'#fff0bd88',-.055)
  }
  const sun=c.createRadialGradient(323,214,4,323,214,163);sun.addColorStop(0,'#fffbd9');sun.addColorStop(.15,'#ffedabac');sun.addColorStop(1,'#ffc69300');
  box(130,30,380,365,sun);oval(323,214,15,15,'#ffffdf');
 })
 // One stationary ridge behind the moving foreground. The tower is embedded
 // in this layer, so neither camera rotation nor dolly distance slides it.
 art('ridge',360,184,()=>{
  c.translate(-270,-224);
  for(let j=0;j<3;j++)for(let i=0;i<32;i++)oval(i*33,394+j*18+18*Math.sin(i*1.3+j),78,54+rand()*27,['#b8988a55','#978e8355','#6b907b99'][j])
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

 // Compressed realistic stage, with a painted fallback until the asset loads.
 const stageArtwork=new Image();
 stageArtwork.decoding='async';
 stageArtwork.onload=()=>{shrink(stageArtwork);bank.cloth0=stageArtwork;invalidate()};
 stageArtwork.src='assets-engagement-stage.webp';
 const details=new Image();
 details.onload=()=>{
  for(const [name,left,top,width,height] of crops){
   const sheet=document.createElement('canvas');sheet.width=width;sheet.height=height;
   sheet.getContext('2d').drawImage(details,left,top,width,height,0,0,width,height);
   shrink(sheet);bank[name]=sheet;
   if(name==='hedge'){
   bank.edge=sheet;
   for(let key of ['gate','top3','base0','base3']){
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
 const crops=[['lamp',844,0,250,634],['hedge',0,827,745,343],['urn',748,635,506,619]];
 // Zero dolly velocity at each portrait, with a brief stationary landing.
 const rail=[
  [0,-4.85,.05],[1.2,-4.45,1.14],[2.6,1.07,3.45],[4.53,6.11,.55],
  [4.96,6.26,0],[5.34,6.26,0],[5.88,6.46,.62],
  [9.38,17.14,.52],[9.91,17.31,0],[10.29,17.31,0],[10.76,17.5,.6],
  [14.09,28.14,.54],[14.61,28.31,0],[14.99,28.31,0],[15.5,28.51,.6],
  [19.4,36.36,.51],[24,37.32,0]
 ];
 function distance(t){
  let j=1;while(j<rail.length-1&&rail[j][0]<t)j++;
  const [a,p,v]=rail[j-1],[b,q,w]=rail[j],h=b-a,u=Math.min(1,Math.max(0,(t-a)/h));
  return p+(q-p)*u*u*(3-2*u)+h*u*(1-u)*((1-u)*v-u*w)
 }
 // Build a distance table once, using the same rail and pan as the renderer.
 // Give rapid turns more of each manual transition, in both directions.
 function stageYaw(t,z=distance(t)){
  // At the marked angles the seat, flower arch and portrait share the optical axis.
  const lock=(end,start)=>Math.atan2(4.06,Math.max(end===12?5.74:5.69,end-z))*(1-S(start,start+1,t))+.615*S(start,start+1,t);
  return -lock(12,5.75)*(S(2.88,4.66,t)-S(5.75,8.37,t))
    +lock(23,10.65)*(S(7.32,9.58,t)-S(10.65,13.06,t))
    -lock(34,15.4)*(S(12.05,14.22,t)-S(15.4,18.48,t))
 }
 const sub=5,travelPath=new Float64Array(575*sub+2);
 for(let i=1;i<travelPath.length;i++){
  const t=i/(24*sub),prev=(i-1)/(24*sub);
  const dz=distance(t)-distance(prev),dy=stageYaw(t)-stageYaw(prev);
  // Hypotenuse smooths direction changes instead of adding per-axis speed spikes.
  travelPath[i]=travelPath[i-1]+.25/sub+Math.hypot(135*dy,8*dz)
 }
 function along(frame){
  frame=Math.max(0,Math.min(575,frame))*sub;const i=Math.floor(frame);return travelPath[i]+(frame-i)*(travelPath[i+1]-travelPath[i])
 }
 draw.travelLength=(from,to)=>Math.abs(along(to)-along(from));
 draw.travelFrame=(from,to,u)=>{
  const at=along(from)+(along(to)-along(from))*u;
  let lo=0,hi=travelPath.length-1;
  while(hi-lo>1){const mid=(lo+hi)>>1;if(travelPath[mid]<at)lo=mid;else hi=mid}
  return (lo+(at-travelPath[lo])/(travelPath[hi]-travelPath[lo]))/sub
 };
 const shadowIds=new Set(['lamp','urn','coconut','pillar','hedge','edge','gaja1','gaja-1','seat','engagementFlowers','haldiPost','haldiPot','turmericBowl','walkUrli','walkBasket','walkKalash']);
 const stageCache=[null,null,null,null],stageParts=[[],[],[],[]];
 for(const o of objects)if(o.stage)stageParts[o.stage.k].push(o);
 const layerOrder=o=>String(o.id).startsWith('base')?.72:o.id==='seat'?.13:typeof o.id==='number'?-.16:o.stage.depth;
 function paintSprite(ctx,q,pixelScale){
  const {X,Y,w,h,im,id}=q;
 if(String(id).startsWith('base')){
  const surf=ctx.createLinearGradient(X-w*.5,Y,X+w*.5,Y);
  ['#8d5736','#d19967','#efc890','#ba7c50','#794028'].forEach((v,j)=>surf.addColorStop(j/4,v));
  ctx.drawImage(bank.shadow,X-w*.65,Y-h*.36,w*1.36,h*.83);
   ctx.drawImage(bank.contact,X-w*.48,Y-h*.08,w*.96,h*.23);
  ctx.fillStyle=surf;ctx.fillRect(X-w*.474,Y-h*.27,w*.948,h*.225);
  ctx.beginPath();ctx.ellipse(X,Y-h*.05,w*.474,h*.142,0,0,TAU);ctx.fill();
  ctx.fillStyle='#754025';ctx.beginPath();ctx.ellipse(X,Y+h*.055,w*.35,h*.042,0,0,TAU);ctx.fill();
 }
 if(shadowIds.has(id))ctx.drawImage(bank.shadow,X-w*.72,Y-w*.083,w*1.33,w*.158);
 
 if(typeof id==='number'){
  // The portrait footing and its shadow share the same projected world anchor.
  // A broad ambient shadow plus a darker, narrower contact shadow grounds seated
  // and standing figures without touching the portrait artwork.
  const seated=id===1||id===2,sw=w*(seated?1.04:.91),sh=Math.max(2,sw*(seated?.10:.115));
  ctx.drawImage(bank.shadow,X-sw*.65,Y-sh*.48,sw*1.3,sh*1.5);
  ctx.drawImage(bank.contact,X-sw*.46,Y-sh*.32,sw*.92,sh*.73);
 }
 if(id==='fire')ctx.drawImage(bank.halo,X-w*1.35,Y-h*1.74,2.7*w,2.7*w);
 if(id==='lamp'&&h>23)ctx.drawImage(bank.halo,X-w*.74,Y-h-w*.55,1.48*w,1.48*w);
 let pic=im;while(!(typeof id==='number'&&q.fullPortrait)&&pic.small&&pic.small.height>=Math.max(8,h*pixelScale*1.15)&&pic.small.width>=Math.max(8,w*pixelScale*1.15))pic=pic.small;if(q.sway){ctx.save();ctx.translate(X,Y);ctx.rotate(q.sway);ctx.drawImage(pic,-w/2,-h,w,h);ctx.restore()}else ctx.drawImage(pic,X-w/2,Y-h,w,h);
 }
 function buildHaldi(k){
  if(stageCache[k]||!people[k]?.complete||!people[k]?.width)return;
  const U=lean?104:144,half=3.85,top=5.35,bottom=1.15;
  const pic=document.createElement('canvas');pic.width=Math.ceil(half*2*U);pic.height=Math.ceil((top+bottom)*U);
  const brush=pic.getContext('2d');brush.imageSmoothingQuality='high';
  for(const o of [...stageParts[k]].sort((a,b)=>layerOrder(b)-layerOrder(a))){
   const im=typeof o.id==='number'?people[o.id]:bank[o.id];if(!im||!im.width)return;
   const anchored=typeof o.id==='number'||o.id==='seat'||String(o.id).startsWith('base');
   paintSprite(brush,{id:o.id,im,X:(half+(anchored?0:o.stage.local))*U,Y:(top-o.y)*U,w:o.w*U,h:o.h*U},1)
  }
  shrink(pic);stageCache[k]={pic,w:pic.width/U,h:pic.height/U,bottom:pic.height/U-top};
 }
 function primeHaldi(k){
  if(k!==1&&k!==2)return;
  const build=()=>{buildHaldi(k);invalidate()};
  if(typeof requestIdleCallback==='function')requestIdleCallback(build);else setTimeout(build,0);
 }
 draw.preparePortrait=im=>{if(im.complete&&im.width&&!im.small)shrink(im);primeHaldi(people.indexOf(im))};
 return draw;
 function draw(t,moving=false,lightweight=false){
 const z=distance(t),
 l=S(2.88,4.66,t)-S(5.75,8.37,t),b=S(7.32,9.58,t)-S(10.65,13.06,t),g=S(12.05,14.22,t)-S(15.4,18.48,t),s=l+b+g,
 x=.59*(b-l-g),y=2.74-.49*S(.3,3.9,t)-.34*s-.29*S(17,23,t)-.46*S(17.6,22.7,t),
 a=stageYaw(t,z),
 pitch=-.115+.039*S(.1,3.75,t)+.004*s+.108*S(16.6,22.8,t),
 F=360*(1.14+.023*s+.159*S(18.5,23.8,t)),A=Math.sin(a),B=Math.cos(a),C=Math.sin(pitch),D=Math.cos(pitch);
 function point(X,Y,Z){let u=X-x,v=Y-y,w=Z-z,q=u*A+w*B,d=q*D+v*C,k=F/Math.max(.05,d);return [180+k*(u*B-w*A),320-k*(v*D-q*C),d,k]}
 
 const horizon=320+F*C/D;
 const skyX=-270-223*A;
 ctx.drawImage(bank.sky,skyX,horizon-362,900,410);
 // Solid ivory-sand courtyard in front of the ridge, behind the arcade.
  ctx.drawImage(bank.ridge,0,166,360,184);
  const sand=ctx.createLinearGradient(0,horizon,0,640);
  sand.addColorStop(0,'#f2dfbd');sand.addColorStop(.28,'#fff3d9');sand.addColorStop(1,'#d8bb91');
  ctx.fillStyle=sand;ctx.fillRect(0,horizon,360,640-horizon);
  const bay=2310/(64-z),pan=(180-F*A/B)%bay;
  for(let i=pan-bay;i<361;i+=bay)ctx.drawImage(bank.arcade,i,horizon-bay*.35,bay+.5,bay*.475);
  // Clip world-space ground polygons at the near plane before projection.
  function groundPoly(pts,f){
   const depth=p=>(A*(p[0]-x)+B*(p[1]-z))*D-y*C-.55;
   let clipped=[],prev=pts[pts.length-1];
   for(const p of pts){const d=depth(p),e=depth(prev);
    if((d>0)!=(e>0)){const r=e/(e-d);clipped.push([prev[0]+r*(p[0]-prev[0]),prev[1]+r*(p[1]-prev[1])])}
    if(d>0)clipped.push(p);prev=p
   }
   if(clipped.length<3)return;
   ctx.beginPath();clipped.forEach((p,i)=>{const q=point(p[0],0,p[1]);if(i)ctx.lineTo(q[0],q[1]);else ctx.moveTo(q[0],q[1])});
   ctx.closePath();ctx.fillStyle=f;ctx.fill()
  }
  function strip(u,v,f){groundPoly([[u,-10],[v,-10],[v,80],[u,80]],f)}
  ctx.save();ctx.beginPath();ctx.rect(0,horizon+10,360,640-horizon-10);ctx.clip();
  for(let Z=Math.max(-6,Math.floor(z/3)*3);Z<z+36;Z+=3){
   for(const side of [-1,1])groundPoly([[side*2,Z],[side*20,Z],[side*20,Z+.028],[side*2,Z+.028]],'#ad8a5c38');
  }
  strip(-2,2,road);
  for(let sign of [-1,1])for(let u of [1.37,1.52,1.83,1.95])strip(u*sign,(u+.045)*sign,u===1.52?ruby:gold)
 // Draw all decorations as coplanar world-space decals. Every vertex is
 // projected on the road (Y=0), rather than scaling a flat screen-space sprite.
 // Adaptive subdivisions make near-camera foreshortening perspective-correct.
 function floorDecal(texture,wx,wz,width,length){
  const center=point(wx,.004,wz),d=center[2],K=center[3],r=Math.hypot(width,length)*.5;
  if(d+r<.8||d-r>(moving?33:42)||Math.abs(wx*B-x*B-(wz-z)*A)>r+182*(d+r)/F)return;
  // Cull the whole footprint once even its far edge is below the viewport.
  if(d+r<F*(y-.004)/(D*(640-horizon)))return;
  const x0=wx-width/2,z0=wz+length/2;
  const corner=(u,v)=>point(x0+u*width,.004,z0-v*length);
  const corners=[corner(0,0),corner(1,0),corner(1,1),corner(0,1)];
  const out=p=>p.every(v=>v[2]>.5)&&
   (p.every(v=>v[0]<-2)||p.every(v=>v[0]>362)||p.every(v=>v[1]<-2)||p.every(v=>v[1]>642));
  if(out(corners))return;
  let tex=texture;
  const pixelScale=ctx.canvas.width/360;
   while(tex.small&&tex.small.width>=Math.max(12,K*width*pixelScale*1.2))tex=tex.small;
  const large=width>1,rows=large?(moving?(d<7?(lightweight?3:4):d<12?2:1):(d<7?7:d<12?4:2)):(moving?1:d<5?2:1),cols=large?(moving?(d<7&&!lightweight?2:1):(d<7?4:d<12?2:1)):1;
  // Small pavement flowers fit a single affine patch at motion resolution.
  if(!large&&(moving||d>5&&ctx.canvas.width<=810)&&corners.every(v=>v[2]>.55)){
   const [p,q,,v]=corners;
   ctx.save();ctx.transform((q[0]-p[0])/tex.width,(q[1]-p[1])/tex.width,
    (v[0]-p[0])/tex.height,(v[1]-p[1])/tex.height,p[0],p[1]);
   ctx.drawImage(tex,0,0);ctx.restore();return
  }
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
  const Z=i*.79;if(Z<z-8||Z>z+(moving?15:19))continue;
  if(moving&&Z>z+9&&i%2)continue;
  floorDecal(bank.groundFloral,side*1.7,Z,.46,.36);
  if(i%2)floorDecal(bank.petal,side*1.28,Z+.27,.17,.13);
 }
 for(let j=0;j<2;j++){ctx.fillStyle=j?amber:ruby;ctx.beginPath();const bin=dotBins[j];
  for(let i=0;i<bin.length;i++){const [u,v]=bin[i];if(v<z-3)continue;if(v>z+(moving?13:17))break;if(lightweight&&i%2&&v>z+6)continue;let [X,Y,d,K]=point(u,0,v);if(d>1&&d<16&&X>-4&&X<364&&Y<640)ctx.rect(X,Y,K*.045,K*.022)}
  ctx.fill()
 }
 // Solid sandstone terraces extend beneath each stage.
  for(const [side,center] of [[-1,12],[1,23],[-1,34],[0,45]]){
   const near=center-3.7,far=center+2.55;
   const left=side===0?-3.8:side<0?-7.75:2,right=side===0?3.8:side<0?-2:7.75;
   function paving(inset,color){
    groundPoly([[left+inset,near+inset],[right-inset,near+inset],[right-inset,far-inset],[left+inset,far-inset]],color)
   }
   paving(0,'#b29165');paving(.07,'#ead1a5');paving(.16,'#fff1d5');paving(.24,'#e8cca2');paving(.29,'#f2dfbb')
  }
  ctx.restore();
 const queue=[],stageProjection=[],stageQueued=[];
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
 // Shared hinge and jamb coordinates. Project vertical strips rather than
 // stretching a full leaf across one diagonal during the swing.
 function paintDoor(q){
  const tex=bank.door;
  const count=moving?16:24;
  const left=q.edge(0),right=q.edge(1);
  if((left[0]<0&&right[0]<0)||(left[0]>360&&right[0]>360))return;
  ctx.save();ctx.beginPath();ctx.moveTo(left[0],left[1]);ctx.lineTo(right[0],right[1]);
  ctx.lineTo(right[0],right[1]+right[2]);ctx.lineTo(left[0],left[1]+left[2]);ctx.closePath();
  ctx.fillStyle='#864527';ctx.fill();ctx.clip();
  for(let i=0;i<count;i++){
   const u=i/count,v=(i+1)/count;
   const p=q.edge(u),r=q.edge(v);
   if((p[0]<-1&&r[0]<-1)||(p[0]>361&&r[0]>361))continue;
   ctx.save();ctx.translate(p[0],p[1]);ctx.scale(q.side<0?1:-1,1);
   const w=Math.abs(r[0]-p[0]);
   ctx.transform(1,(r[1]-p[1])/Math.max(.001,w),0,1,0,0);
   ctx.drawImage(tex,u*tex.width,0,tex.width/count,tex.height,0,0,w+.55,Math.max(p[2],r[2]));
   ctx.restore()
  }
  ctx.restore();
 }
 if(z<1){
  const angle=Math.PI*.5*S(0,1.62,t);
  const [xc,yc,depth,k]=point(0,0,1.06);
  // Both leaves and the frame use the same vertical reference even under pitch.
  if(k<235){
   queue.push({id:'front',X:xc,Y:yc,w:8*k,h:5.6*k,d:depth-.12,im:bank.front,fade:1});
   for(const side of [-1,1]){
    const edge=f=>{
     const X=side*1.909*(1-f*Math.cos(angle)),Z=1.06+f*1.905*Math.sin(angle);
     const [u,v,,scale]=point(X,0,Z);
     return [u,v-3.91*scale,3.91*scale];
    };
    queue.push({door:true,d:depth+.16,edge,side});
   }
  }
 }
 for(let o of objects){
 if(o.stage){
  const {X,Z,k,local,depth,angle}=o.stage;
  const proj=stageProjection[k]||(stageProjection[k]=point(X,0,Z));const [cx,cy,d,K]=proj;
  if(d<1.9||Math.abs(cx-180)>180+4*K)continue;
  const img=typeof o.id==='number'?people[o.id]:bank[o.id];
  if(!img||img.complete===false||!img.width)continue;
  const view=angle+Math.atan2(X-x,Z-z);
  const cached=moving?stageCache[k]:null;
  if(cached){
   if(!stageQueued[k]){stageQueued[k]=true;queue.push({id:'stageCache'+k,im:cached.pic,X:cx,Y:cy+cached.bottom*K,w:cached.w*K,h:cached.h*K,d:d+.1,fade:1-S(.85,1.35,Math.abs(view))})}
   continue
  }
  // Keep the layered stage rigid from its approach through the camera hold.
  // Keep the groom-haldi set locked as a single front-facing tableau.
   const aligned=(k===1||k===2)?0:view*S(.15,.65,Math.abs(view));
  const offset=local*Math.cos(aligned)-depth*Math.sin(aligned);
  const anchored=typeof o.id==='number'||o.id==='seat'||String(o.id).startsWith('base');
  const order=String(o.id).startsWith('base') ? .72 : o.id==='seat' ? .13 : typeof o.id==='number' ? -.16 : depth;
  queue.push({id:o.id,im:img,X:cx+(anchored?0:offset)*K,Y:cy-o.y*K,w:o.w*K,h:o.h*K,d:d+order,fade:1-S(.85,1.35,Math.abs(view))});
  continue
 }

 const u=o.x-x,v=o.y-y,r=o.z-z,q=u*A+r*B,d=q*D+v*C;
 if((o.near&&d>17)||d<.36)continue;
 const K=F/d,X=180+K*(u*B-r*A);if(Math.abs(X-180)>180+K*o.w*.76)continue;
 const Y=320-K*(v*D-q*C);
 let im=typeof o.id==='number'?people[o.id]:bank[o.id];if(!im||im.complete===false||!im.width)continue;
 const h=K*o.h,w=K*o.w*(o.angle===null?1:Math.max(.13,Math.cos(o.angle+a)-(X-180)/F*Math.sin(o.angle+a)));
 if(Y<0||Y-h>645)continue;

 const sway=['coconut','banana','hedge'].includes(o.id)?(.011+.006*(o.id==='banana'))*Math.sin(t*2.1+o.z*.72+o.x*.6):0;
 queue.push({d:d+o.bias,X,Y,w,h,im,id:o.id,sway,fade:String(o.id).startsWith('gaja')?S(3.75,5.4,d):o.near?1-S(13,17,d):1})
 }
 for(let sign of [-1,1])for(let i=0;i<4;i++)if(gates[i+1]>z-3)for(let n=0;n<32;n++){
 if(moving&&n%2&&n%4!==1)continue;
 if(lightweight&&n%4===2)continue;
 let r=n/32,[X,Y,d,K]=point(sign*2.16+Math.sin(t*2.2+n*.17+i)*.026*Math.sin(Math.PI*r),(i?5.71:4.71+r)-4.6*r*(1-r),gates[i]+(gates[i+1]-gates[i])*r);
 if(d>.5&&d<25&&X>-15&&X<375&&Y>-85&&Y<640)queue.push({d,X,Y,K,n})}
 queue.sort((a,b)=>b.d-a.d);
 for(let q of queue){if(q.door){paintDoor(q);continue}let {X,Y,w,h,im,K,n,id}=q;
 if(!im){ctx.fillStyle='#fff7bd';ctx.beginPath();ctx.arc(X,Y,K*.038,0,TAU);ctx.fill();if(n%4===1){ctx.fillStyle=tones[(n>>2)%4];ctx.beginPath();ctx.moveTo(X-K*.13,Y);ctx.lineTo(X+K*.13,Y);ctx.lineTo(X,Y+.36*K);ctx.fill()}continue}
 if(q.fade<=0||X+w*.75<0||X-w*.75>360)continue;
 if(q.fade<1)ctx.globalAlpha=q.fade;
 q.fullPortrait=!moving;paintSprite(ctx,q,ctx.canvas.width/360);if(q.fade<1)ctx.globalAlpha=1
 }
 ctx.globalAlpha=.19;ctx.drawImage(bank.halo,skyX+323-201,horizon-362+214-201,402,402);ctx.globalAlpha=1;
 ctx.fillStyle=shade;ctx.fillRect(0,0,360,640);
 }
}
