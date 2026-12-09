(function(){
'use strict';
var D=window.DATA,$=function(s,r){return (r||document).querySelector(s)},$$=function(s,r){return Array.prototype.slice.call((r||document).querySelectorAll(s))};
var reduce=window.matchMedia('(prefers-reduced-motion: reduce)').matches;
var wolf='<svg viewBox="0 0 100 100"><path d="M22 24l21 11h14l21-11-6 33-22 25-22-25z" fill="#e3a924"/></svg>';

/* ---------- lightbox ---------- */
var lb=$('#lb'),lbImg=$('img',lb),lbCap=$('.cap',lb),lbList=[],lbI=0;
function openLB(list,i){lbList=list;lbI=i;showLB();lb.hidden=false;document.body.style.overflow='hidden'}
function showLB(){lbImg.src=lbList[lbI];lbCap.textContent=(lbI+1)+' / '+lbList.length}
function closeLB(){lb.hidden=true;document.body.style.overflow=''}
function stepLB(d){lbI=(lbI+d+lbList.length)%lbList.length;showLB()}
$('.x',lb).onclick=closeLB;$('.p',lb).onclick=function(){stepLB(-1)};$('.n',lb).onclick=function(){stepLB(1)};
lb.addEventListener('click',function(e){if(e.target===lb)closeLB()});
document.addEventListener('keydown',function(e){if(lb.hidden)return;if(e.key==='Escape')closeLB();if(e.key==='ArrowRight')stepLB(1);if(e.key==='ArrowLeft')stepLB(-1)});
var tx0=0;lb.addEventListener('touchstart',function(e){tx0=e.touches[0].clientX},{passive:true});
lb.addEventListener('touchend',function(e){var d=e.changedTouches[0].clientX-tx0;if(Math.abs(d)>50)stepLB(d<0?1:-1)});
function gallery(el,list,alt){
  el.innerHTML='';
  list.forEach(function(src,i){var im=new Image();im.loading='lazy';im.decoding='async';im.src=src;im.alt=alt||'';im.onclick=function(){openLB(list,i)};el.appendChild(im)});
}
$$('img[data-zoom]').forEach(function(im,i,all){im.onclick=function(){openLB(all.map(function(x){return x.src}),i)}});

/* ---------- landmarks ---------- */
(function(){
  var tabs=$('#lmTabs'),img=$('#lmImg'),num=$('#lmNum'),tt=$('#lmTitle'),tx=$('#lmText'),box=$('.ex-txt');
  var arch='<svg viewBox="0 0 100 100" fill="none" stroke="#e3a924" stroke-width="1.2"><path d="M20 90V45a30 30 0 0160 0v45"/><path d="M30 90V47a20 20 0 0140 0v43"/><path d="M40 90V49a10 10 0 0120 0v41"/><path d="M12 90h76M50 10v8"/><circle cx="50" cy="8" r="2"/></svg>';
  var els=[];
  D.landmarks.forEach(function(l,i){
    var b=document.createElement('button');b.innerHTML='<b>0'+(i+1)+'</b>'+l.t;b.setAttribute('role','tab');tabs.appendChild(b);
    var w;if(l.img){w=new Image();w.src=l.img;w.alt=l.t;w.loading='lazy'}else{w=document.createElement('div');w.className='orn-art';w.innerHTML=arch}
    img.appendChild(w);els.push([b,w]);
    b.onclick=function(){sel(i)};
  });
  function sel(i){
    els.forEach(function(p,j){p[0].classList.toggle('on',i===j);p[1].classList.toggle('on',i===j)});
    var l=D.landmarks[i];num.textContent='0'+(i+1);tt.textContent=l.t;tx.textContent=l.d;
    box.classList.remove('sw');void box.offsetWidth;box.classList.add('sw');
  }
  sel(0);
  var auto=setInterval(function(){if(visible(tabs))sel((els.findIndex(function(p){return p[0].classList.contains('on')})+1)%els.length)},7000);
  tabs.addEventListener('click',function(){clearInterval(auto)});
})();
function visible(el){var r=el.getBoundingClientRect();return r.top<innerHeight&&r.bottom>0}

/* ---------- beyond rail ---------- */
(function(){
  var rail=$('#beyondRail');
  D.beyond.forEach(function(d){
    var b=document.createElement('button');b.className='dest';
    var ph='<div class="ph">'+(d.imgs.length?'<img loading="lazy" draggable="false" src="'+d.imgs[0]+'" alt="'+d.t+'"><em>'+d.imgs.length+' photos</em>':wolf)+'</div>';
    b.innerHTML=ph+'<div class="tx"><small>'+d.k+'</small><h3>'+d.t+'</h3><p>'+d.d+'</p></div>';
    b.addEventListener('click',function(){if(moved>6)return;if(d.imgs.length)openLB(d.imgs,0)});
    rail.appendChild(b);
  });
  var down=false,sx=0,sl=0,moved=0;
  rail.addEventListener('mousedown',function(e){down=true;sx=e.pageX;sl=rail.scrollLeft;moved=0;rail.classList.add('drag')});
  window.addEventListener('mouseup',function(){down=false;rail.classList.remove('drag')});
  window.addEventListener('mousemove',function(e){if(!down)return;moved=Math.abs(e.pageX-sx);rail.scrollLeft=sl-(e.pageX-sx)});
})();

/* ---------- galleries ---------- */
gallery($('#craftGal'),D.tally,'Assiut Tally');
gallery($('#museumGal'),D.museums,'Museums');
gallery($('#epsfGal'),D.epsf,'EPSF Assiut conferences');
gallery($('#funGal'),D.fun,'Fun and moments');
gallery($('#foodGal'),D.food.hero,'Food');
$('#funGal').classList.add('polas');
$('#portrait').src=D.portrait;

/* ---------- tally pattern ---------- */
(function(){
  var s=$('#tally svg'),h='';
  for(var r=0;r<6;r++){
    var n=8+r*4,rad=14+r*14;
    for(var i=0;i<n;i++){var a=i/n*Math.PI*2,x=100+Math.cos(a)*rad,y=100+Math.sin(a)*rad,sz=3+r*0.7;
      h+='<path class="tp" d="M'+x.toFixed(1)+' '+(y-sz).toFixed(1)+' l'+sz+' '+sz+' l-'+sz+' '+sz+' l-'+sz+' -'+sz+'z" style="transform-origin:'+x.toFixed(1)+'px '+y.toFixed(1)+'px;transform:rotate('+(a*57.3).toFixed(0)+'deg)" data-r="'+r+'"/>'}
  }
  s.innerHTML=h;
  var ps=$$('.tp',s);
  var box=$('#tally');
  function glow(cx,cy){
    var b=box.getBoundingClientRect(),px=(cx-b.left)/b.width*200,py=(cy-b.top)/b.height*200;
    ps.forEach(function(p){var bb=p.getBBox(),d=Math.hypot(bb.x+bb.width/2-px,bb.y+bb.height/2-py),k=Math.max(0,1-d/60);p.style.fill='rgba(227,169,36,'+(k*.9).toFixed(2)+')';p.style.strokeWidth=(.8+k*1.2)});
  }
  box.addEventListener('mousemove',function(e){glow(e.clientX,e.clientY)});
  box.addEventListener('touchmove',function(e){glow(e.touches[0].clientX,e.touches[0].clientY)},{passive:true});
  var t=0;(function loop(){t+=.012;if(!reduce&&visible(box)){var b=box.getBoundingClientRect();glow(b.left+b.width*(.5+Math.cos(t)*.4),b.top+b.height*(.5+Math.sin(t*1.3)*.4))}requestAnimationFrame(loop)})();
})();

/* ---------- eat ---------- */
(function(){
  var V=[
    ['Bahia Restaurant','Known for Egyptian and oriental grilled dishes.','Traditional Egyptian|Grilled chicken & meat'],
    ['Arabiata','An option for Egyptian breakfast and everyday meals.','Traditional Egyptian'],
    ['Farooq Al-Samny','A local destination for traditional meat dishes and Upper Egyptian flavors.','Traditional Egyptian|Grilled chicken & meat'],
    ['Talaat Restaurant','Popular for Egyptian grills.','Traditional Egyptian'],
    ['Al-Hajj Shady','A local option for grilled chicken.','Grilled chicken & meat'],
    ['Basmatio Chicken','Offers chicken meals, including grilled and fried options.','Grilled chicken & meat'],
    ['Bazooka','Egyptian fast-food chain specializing in fried chicken and sandwiches.','Fast food'],
    ['KFC','International fried chicken restaurant.','Fast food'],
    ['McDonald\u2019s','International fast-food option.','Fast food'],
    ['Sultan Ayub','Known for Turkish-style meals and shawarma.','Fast food'],
    ['Cook Door','A fast-food option in the city.','Fast food'],
    ['Happy Dolphin','A Nile-side restaurant offering Egyptian and international dishes.','Casual dining & Nile views'],
    ['South Hub','A modern riverside social destination with views of the Nile.','Casual dining & Nile views'],
    ['Kerry\u2019s Caf\u00e9','A caf\u00e9-restaurant offering sandwiches, pizza, and drinks.','Casual dining & Nile views|Caf\u00e9s & coffee'],
    ['SPAGO Caf\u00e9 & Restaurant','Near the Ibrahimiyya Canal area, suitable for casual dining and social gatherings.','Casual dining & Nile views|Caf\u00e9s & coffee'],
    ['Cilantro','A familiar caf\u00e9 option for coffee, desserts, and casual meetups.','Caf\u00e9s & coffee'],
    ['Porto Caf\u00e9','A local caf\u00e9 option with locations around the city.','Caf\u00e9s & coffee'],
    ['Flat White','A coffee shop in the Yousry Ragheb Street area.','Caf\u00e9s & coffee'],
    ['Hug Caf\u00e9 & Dessert','A caf\u00e9 and dessert destination in the Ferial area.','Caf\u00e9s & coffee|Desserts & refreshments'],
    ['66 Coffee Shop','A local coffee spot on Nile Street.','Caf\u00e9s & coffee'],
    ['B.Laban','Known for its modern take on traditional milk-based desserts, including rice pudding and Om Ali.','Desserts & refreshments'],
    ['El Fanos','A popular destination for fresh juices, fruit cocktails, milkshakes, and desserts.','Desserts & refreshments'],
    ['Gelateria Roma','An option for Italian-style ice cream and desserts.','Desserts & refreshments'],
    ['Groppi','A familiar name for sweets and desserts in the city.','Desserts & refreshments']
  ];
  var cats=['All','Traditional Egyptian','Grilled chicken & meat','Fast food','Casual dining & Nile views','Caf\u00e9s & coffee','Desserts & refreshments'];
  var chips=$('#eatChips'),box=$('#venues');
  function render(c){
    box.innerHTML='';var n=0;
    V.forEach(function(v){if(c!=='All'&&v[2].split('|').indexOf(c)<0)return;
      var d=document.createElement('div');d.className='venue';d.style.setProperty('--d',(n++*.04)+'s');
      d.innerHTML='<small>'+v[2].split('|')[0]+'</small><h3>'+v[0]+'</h3><p>'+v[1]+'</p>';box.appendChild(d)});
  }
  cats.forEach(function(c,i){var b=document.createElement('button');b.className='chip'+(i?'':' on');b.textContent=c;b.onclick=function(){$$('.chip',chips).forEach(function(x){x.classList.remove('on')});b.classList.add('on');render(c)};chips.appendChild(b)});
  render('All');
})();

/* ---------- bucket list ---------- */
(function(){
  var L=['Visit Alexan Pasha Palace','Explore the Great Umayyad Mosque','Discover Al-Mujahideen Mosque','Explore the historic commercial agencies','Discover Qanater Al-Magzoub','Enjoy an evening along the Nile Corniche','Visit South Hub','Watch the sunset over the Nile','Try traditional Upper Egyptian bread','Enjoy a traditional Egyptian breakfast','Taste local grilled dishes at Bahia Restaurant','Discover the flavors of Farooq Al-Samny','Try a dessert from B.Laban','Enjoy fresh juice at El Fanos','Explore Assiut Culture Palace','Discover the story of Assiut Tally','Visit the historic commercial streets','Explore the student atmosphere around Assiut University','Spend time at a local caf\u00e9','Meet local people and experience Upper Egyptian hospitality'];
  var ol=$('#bucketList'),fg=$('#pfg'),pc=$('#pcount'),st;
  try{st=JSON.parse(localStorage.getItem('assiutBucket')||'[]')}catch(e){st=[]}
  function upd(){var n=$$('li.done',ol).length;pc.textContent=n;fg.style.strokeDashoffset=327*(1-n/20);try{localStorage.setItem('assiutBucket',JSON.stringify($$('li',ol).map(function(l,i){return l.classList.contains('done')?i:-1}).filter(function(x){return x>=0})))}catch(e){}}
  L.forEach(function(t,i){var li=document.createElement('li');li.innerHTML='<i>'+(i<9?'0':'')+(i+1)+'</i><span>'+t+'</span>';if(st.indexOf(i)>-1)li.classList.add('done');
    li.tabIndex=0;li.setAttribute('role','checkbox');
    function tg(){li.classList.toggle('done');li.setAttribute('aria-checked',li.classList.contains('done'));upd();if(li.classList.contains('done'))spark(li)}
    li.onclick=tg;li.onkeydown=function(e){if(e.key===' '||e.key==='Enter'){e.preventDefault();tg()}};ol.appendChild(li)});
  $('#preset').onclick=function(){$$('li',ol).forEach(function(l){l.classList.remove('done')});upd()};
  upd();
  function spark(li){var r=li.getBoundingClientRect();for(var i=0;i<14;i++)burst(r.right-30,r.top+r.height/2)}
})();

/* ---------- seasons ---------- */
(function(){
  var chips=$('#seasonChips'),view=$('#seasonView');
  D.seasons.forEach(function(s,i){var b=document.createElement('button');b.className='chip'+(i?'':' on');b.textContent=s.y;b.onclick=function(){$$('.chip',chips).forEach(function(x){x.classList.remove('on')});b.classList.add('on');show(i)};chips.appendChild(b)});
  function show(i){
    var s=D.seasons[i];
    var who=s.who.map(function(w){return '<div class="seper"><b>'+w[0]+'</b><span>'+w[1]+'</span></div>'}).join('');
    var rows='<div><dt>Hosted by</dt><dd>LEO '+s.leo+'</dd></div><div><dt>Incoming SEPers</dt><dd>'+s.n+'</dd></div><div><dt>Training</dt><dd>'+s.train+'</dd></div><div><dt>Accommodation</dt><dd>'+s.stay+'</dd></div><div><dt>Duration</dt><dd>'+s.dur+'</dd></div>';
    if(s.trip)rows+='<div><dt>Travelling</dt><dd>'+s.trip+'</dd></div>';
    var links=s.links.length?'<h4 style="margin-top:22px">Listen \u00b7 Interviews</h4><div class="links">'+s.links.map(function(l){return '<a class="btn" target="_blank" rel="noopener" href="'+l[1]+'">\u25B6 '+l[0]+'</a>'}).join('')+'</div>':'';
    var feat=s.feat?'<p style="margin-top:20px;color:var(--gold2)">Her full journey is told in the next chapter.</p>':'';
    view.innerHTML='<div class="yr">'+s.y+'</div><div class="grid"><dl>'+rows+'</dl><div><h4>SEPer'+(s.n>1?'s':'')+'</h4><div class="sepers">'+who+'</div>'+feat+links+'</div></div>'+(s.imgs.length?'<div class="mosaic" id="sg"></div>':'');
    if(s.imgs.length)gallery($('#sg'),s.imgs,'Season '+s.y);
    view.classList.remove('sw');void view.offsetWidth;view.classList.add('sw');
  }
  show(0);
})();

/* ---------- natasha ---------- */
(function(){
  var chips=$('#chapChips'),view=$('#chapView');
  D.natasha.forEach(function(c,i){var b=document.createElement('button');b.className='chip'+(i?'':' on');b.textContent=c.n+' \u00b7 '+(c.t.length>22?c.t.split(' & ')[0].replace('The ',''):c.t);b.onclick=function(){$$('.chip',chips).forEach(function(x){x.classList.remove('on')});b.classList.add('on');show(i)};chips.appendChild(b)});
  function show(i){
    var c=D.natasha[i];
    view.innerHTML='<div class="hd"><b>'+c.n+'</b><div><h3>'+c.t+'</h3><small>'+c.s+'</small></div>'+(c.c?'<span class="ct">'+c.c+' PHOTOS</span>':'')+'</div><div class="mosaic" id="cg"></div>';
    gallery($('#cg'),c.imgs,c.t);
    view.classList.remove('sw');void view.offsetWidth;view.classList.add('sw');
  }
  show(0);
})();

/* ---------- episodes ---------- */
(function(){
  var E=[['2026/2027','New episode \u00b7 Coming soon',null],['2025/2026','Golden Egypt \u00b7 Watch','https://www.instagram.com/reel/DRm23IuDcgU/?igsh=b29oMXdycnF3b3c='],['2024/2025','Golden Egypt \u00b7 Watch','https://drive.google.com/file/d/1P0BSOSDIKe_GQmaT7QRt43cVWufsoxch/view?usp=drive_link'],['2023/2024','Golden Egypt \u00b7 Watch','https://drive.google.com/file/d/1IWbRQzZFhnOccUg7iHTZ_qb00bUMDYBc/view?usp=sharing'],['2022/2023','Golden Egypt \u00b7 Watch','https://drive.google.com/file/d/1m875J2CXsHYGsSPLfQ3KxkgsJxdsR3T_/view?usp=drive_link'],['2021/2022','Golden Egypt \u00b7 Watch','https://drive.google.com/file/d/1n9vjxGhv7jflXZZUKRVIlhZHYI32dm9a/view?usp=drive_link']];
  var box=$('#eps');
  E.forEach(function(e,i){var a=document.createElement(e[2]?'a':'div');a.className='ep reveal'+(e[2]?'':' soon');if(e[2]){a.href=e[2];a.target='_blank';a.rel='noopener'}
    a.style.setProperty('--d',(i*.08)+'s');a.innerHTML='<i>0'+(i+1)+'</i><b>'+e[0]+'</b><span>'+e[1]+'</span>';box.appendChild(a)});
})();

/* ---------- dots + nav ---------- */
var secs=[['hero','Start'],['welcome','Welcome'],['discover','Part One'],['history','History'],['landmarks','Landmarks'],['nile','The Nile'],['beyond','Beyond'],['culture','Culture'],['uni','Student life'],['live','Part Two'],['taste','Taste'],['bucket','Bucket list'],['epsf','EPSF'],['sep','SEP'],['natasha','Natasha'],['golden','Golden Egypt'],['thanks','Thank you']];
var dots=$('#dots');
secs.forEach(function(s){var a=document.createElement('a');a.href='#'+s[0];a.innerHTML='<span>'+s[1]+'</span>';a.dataset.t=s[0];dots.appendChild(a)});
var burger=$('#burger'),links=$('#links');
burger.onclick=function(){var o=links.classList.toggle('open');burger.setAttribute('aria-expanded',o)};
$$('a',links).forEach(function(a){a.onclick=function(){links.classList.remove('open');burger.setAttribute('aria-expanded',false)}});
$('#totop').onclick=function(){scrollTo({top:0,behavior:reduce?'auto':'smooth'})};

/* ---------- reveal + counters ---------- */
var io=new IntersectionObserver(function(es){es.forEach(function(e){if(e.isIntersecting){e.target.classList.add('in');io.unobserve(e.target)}})},{threshold:.12,rootMargin:'0px 0px -6% 0px'});
$$('.reveal').forEach(function(el,i){
  var sib=el.parentElement?Array.prototype.indexOf.call(el.parentElement.children,el):0;el.style.setProperty('--d',Math.min(sib%5,4)*.08+'s');io.observe(el)});
var cio=new IntersectionObserver(function(es){es.forEach(function(e){if(!e.isIntersecting)return;cio.unobserve(e.target);var t=+e.target.dataset.count,st=performance.now(),dur=1800;
  (function f(n){var k=Math.min(1,(n-st)/dur),v=1-Math.pow(1-k,4);e.target.textContent=Math.round(t*v);if(k<1)requestAnimationFrame(f)})(st)})},{threshold:.6});
$$('[data-count]').forEach(function(el){cio.observe(el)});

/* ---------- timeline ---------- */
var tl=$('#timeline'),tli=$$('.tl-item',tl);

/* ---------- scroll engine ---------- */
var l1=$('.l1'),l2=$('.l2'),l3=$('.l3'),strip=$('#strip'),prog=$('#progress i'),nav=$('#nav'),anubis=$('#anubis'),h1=$('#h1');
var sp=$$('[data-speed]'),sy=0,last=0,vel=0,ticking=false,lastY=0,mx=0,my=0;
function onScroll(){sy=scrollY;if(!ticking){ticking=true;requestAnimationFrame(frame)}}
function frame(){
  ticking=false;
  var max=document.documentElement.scrollHeight-innerHeight,p=max>0?sy/max:0;
  prog.style.transform='scaleX('+p+')';
  nav.classList.toggle('solid',sy>40);
  nav.classList.toggle('hide',sy>last+6&&sy>600&&!links.classList.contains('open'));if(sy<last-6)nav.classList.remove('hide');
  vel=sy-last;last=sy;window.__vel=vel;
  strip.style.backgroundPositionY=(-sy*.35)+'px';
  if(!reduce){
    l1.style.transform='translate3d(0,'+(-sy*.08)+'px,0) rotate('+(sy*.002)+'deg)';
    l2.style.transform='translate3d(0,'+(-sy*.16)+'px,0)';
    l3.style.transform='translate3d(0,'+(sy*.05)+'px,0)';
    var hh=innerHeight;
    if(sy<hh*1.3){anubis.style.transform='translate3d('+(mx*-18)+'px,'+(sy*.25+my*-10)+'px,0) scale('+(1+sy/hh*.08)+')';}
    sp.forEach(function(el){
      var r=el.getBoundingClientRect();if(r.bottom<-200||r.top>innerHeight+200)return;
      var k=parseFloat(el.dataset.speed),off=(r.top+r.height/2-innerHeight/2)*k;
      if(el.classList.contains('vtitle'))el.style.transform='translate3d(0,'+off*-3+'px,0)';
      else if(el.tagName==='IMG')el.style.transform='translate3d(0,'+(-off)+'px,0) scale('+(el.closest(".frame")?1.25:1)+')';
      else el.style.transform='translate3d(0,'+(-off)+'px,0)';
    });
  }
  // timeline
  var tr=tl.getBoundingClientRect(),prg=Math.max(0,Math.min(1,(innerHeight*.6-tr.top)/tr.height));tl.style.setProperty('--tl',prg);
  tli.forEach(function(it,i){it.classList.toggle('on',prg>=(i+.4)/tli.length-.05)});
  // active dot
  var cur=null;secs.forEach(function(s){var e=document.getElementById(s[0]);if(e&&e.getBoundingClientRect().top<innerHeight*.5)cur=s[0]});
  $$('a',dots).forEach(function(a){a.classList.toggle('on',a.dataset.t===cur)});
  $$('a',links).forEach(function(a){var g=a.getAttribute('href').slice(1);var map={discover:['discover','know','history','landmarks','streets','nile','beyond','culture','uni'],live:['live','taste','eat','shop','people','fun','bucket'],epsf:['epsf','epsf-body'],sep:['sep','hosting','natasha'],golden:['golden']};a.classList.toggle('on',map[g]&&map[g].indexOf(cur||'')>-1)});
}
addEventListener('scroll',onScroll,{passive:true});addEventListener('resize',onScroll);
addEventListener('mousemove',function(e){mx=e.clientX/innerWidth-.5;my=e.clientY/innerHeight-.5;var g=$('#glow');g.style.left=e.clientX+'px';g.style.top=e.clientY+'px';if(sy<innerHeight)onScroll()},{passive:true});
addEventListener('deviceorientation',function(e){if(e.gamma==null)return;mx=Math.max(-.5,Math.min(.5,e.gamma/60));my=Math.max(-.5,Math.min(.5,(e.beta-45)/90));if(sy<innerHeight)onScroll()},{passive:true});

/* ---------- 3D tilt ---------- */
if(!reduce&&matchMedia('(hover:hover)').matches){$$('[data-tilt]').forEach(function(el){
  el.addEventListener('mousemove',function(e){var r=el.getBoundingClientRect(),x=(e.clientX-r.left)/r.width,y=(e.clientY-r.top)/r.height;el.style.transform='perspective(900px) rotateY('+((x-.5)*8)+'deg) rotateX('+((.5-y)*8)+'deg)';el.style.setProperty('--mx',x*100+'%');el.style.setProperty('--my',y*100+'%')});
  el.addEventListener('mouseleave',function(){el.style.transform=''});
})}

/* ---------- gold dust canvas ---------- */
var cv=$('#dust'),cx=cv.getContext('2d'),P=[],W,H,dpr=Math.min(2,devicePixelRatio||1),sparks=[];
function size(){W=cv.width=innerWidth*dpr;H=cv.height=innerHeight*dpr;P=[];var n=Math.round(innerWidth*innerHeight/14000);for(var i=0;i<n;i++)P.push({x:Math.random()*W,y:Math.random()*H,r:(Math.random()*1.8+.4)*dpr,z:Math.random()*.9+.1,a:Math.random()*Math.PI*2,d:Math.random()<.18})}
size();addEventListener('resize',size);
function burst(x,y){for(var i=0;i<1;i++)sparks.push({x:x*dpr,y:y*dpr,vx:(Math.random()-.5)*7*dpr,vy:(Math.random()*-6-1)*dpr,l:1})}
window.burst=burst;
function draw(){
  cx.clearRect(0,0,W,H);
  var v=(window.__vel||0)*dpr;window.__vel=(window.__vel||0)*.9;
  P.forEach(function(p){
    p.a+=.01;p.x+=Math.sin(p.a)*.25*dpr;p.y+=(-.12*p.z*dpr)-v*p.z*.9;
    if(p.y<-10)p.y=H+10;if(p.y>H+10)p.y=-10;if(p.x<0)p.x=W;if(p.x>W)p.x=0;
    cx.globalAlpha=.25+p.z*.55;cx.fillStyle='#e3a924';
    if(p.d){cx.save();cx.translate(p.x,p.y);cx.rotate(Math.PI/4);cx.fillRect(-p.r*1.6,-p.r*1.6,p.r*3.2,p.r*3.2);cx.restore()}
    else{cx.beginPath();cx.arc(p.x,p.y,p.r,0,6.3);cx.fill()}
  });
  sparks=sparks.filter(function(s){s.l-=.02;s.x+=s.vx;s.y+=s.vy;s.vy+=.25*dpr;cx.globalAlpha=Math.max(0,s.l);cx.fillStyle='#f6d77e';cx.fillRect(s.x,s.y,3*dpr,3*dpr);return s.l>0});
  requestAnimationFrame(draw);
}
if(!reduce)draw();else{P.forEach(function(p){cx.globalAlpha=.4;cx.fillStyle='#e3a924';cx.fillRect(p.x,p.y,p.r,p.r)})}
// sparkles drawn above the page too (bucket list): canvas sits behind content, so use a second top canvas
(function(){var c=document.createElement('canvas');c.style.cssText='position:fixed;inset:0;width:100%;height:100%;pointer-events:none;z-index:70';document.body.appendChild(c);var x=c.getContext('2d'),S=[];function rs(){c.width=innerWidth*dpr;c.height=innerHeight*dpr}rs();addEventListener('resize',rs);
  window.burst=function(px,py){S.push({x:px*dpr,y:py*dpr,vx:(Math.random()-.5)*9*dpr,vy:(Math.random()*-8-1)*dpr,l:1})};
  (function f(){x.clearRect(0,0,c.width,c.height);S=S.filter(function(s){s.l-=.016;s.x+=s.vx;s.y+=s.vy;s.vy+=.3*dpr;x.globalAlpha=Math.max(0,s.l);x.fillStyle='#f6d77e';x.save();x.translate(s.x,s.y);x.rotate(s.l*8);x.fillRect(-3*dpr,-3*dpr,6*dpr,6*dpr);x.restore();return s.l>0});requestAnimationFrame(f)})();
  burst=window.burst})();
var burst;

/* ---------- loader ---------- */
var bar=$('#loader .lbar i'),imgs=$$('#hero img'),loaded=0;
bar.style.width='35%';
function fin(){bar.style.width='100%';setTimeout(function(){$('#loader').classList.add('done');document.body.classList.remove('loading');onScroll()},450)}
var ready=function(){loaded++;if(loaded>=1)fin()};
var a=new Image();a.onload=a.onerror=ready;a.src='img/anubis.png';
setTimeout(function(){if(document.body.classList.contains('loading'))fin()},2500);
onScroll();
})();
