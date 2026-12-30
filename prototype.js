'use strict';
const $=s=>document.querySelector(s), $$=s=>Array.from(document.querySelectorAll(s));
const num=n=>String(n).replace(/[0-9]/g,c=>'٠١٢٣٤٥٦٧٨٩'[c]);
const reduce=matchMedia('(prefers-reduced-motion: reduce)');
const narrow=()=>innerWidth<=780&&(innerHeight>580||innerWidth<=innerHeight);
const clamp=t=>Math.max(0,Math.min(1,t));
const smooth=(t,a,b)=>{let v=clamp((t-a)/(b-a));return v*v*(3-2*v)};
const ingredients=[
 // image, release delay, x and y relative to bread, spin, depth
 ['.leftbun',.00,-.284,-.09,-26,1],
 ['.cream',.03,.01,-.375,13,1],
 ['.rightbun',.07,.28,-.115,29,.94],
 ['.seedA',.1,-.32,-.36,-15,.86],
 ['.seedB',.085,.22,-.385,39,.84],
 ['.seedC',.12,-.14,-.485,18,.62]
].map(([q,...a])=>[$(q),...a]);
let rand=2647;
function random(){rand=rand*16807%2147483647;return rand/2147483647}
for(let i=0;i<124;i++){
 const dot=document.createElement('i'),size=random()**3*3.7+.65;
 dot.style.cssText='width:'+size+'px;height:'+size+'px;opacity:'+(random()*.65+.12)+';left:'+(random()*69)+'%;top:'+(random()*83+8)+'%;'+(size>3?'filter:blur(1.3px)':'');
 $('.motes').append(dot)
}
const home=$('#home'),stage=$('.stage'),food=$('.food'),head=$('.headline'),play=$('.play');
const scrollLen=()=>Math.max(home.offsetHeight-stage.offsetHeight,1);
function paint(p){
 const mob=narrow(),open=smooth(p,.035,.43)*(1-smooth(p,.55,.84)),push=smooth(p,.645,1);
 const w=food.offsetWidth,h=food.offsetHeight;
 const grow=1-(mob?.18:.135)*open+(mob?.47:.8)*push;
 const dx=mob?0:innerWidth*(.17*push+.008*open);
 const dy=h*(mob?.085:.216)*open-(mob?.057:0)*push*innerHeight;
 food.style.transform='translate3d('+dx+'px,'+dy+'px,0) scale('+grow+')';
 for(const [el,lag,x,y,angle,s] of ingredients){
   let a=smooth(p,.02+lag,.395+lag)*(1-smooth(p,.575+lag*.32,.79+lag*.36));
   let cx=w*x*a,cy=h*((y-.25)*a*(mob?.90:1)+.06*(1-a));
   let sc=s*(.46+.54*a);
   el.style.transform='translate(-50%,-50%) translate3d('+cx+'px,'+cy+'px,0) rotate('+((angle+30)*a-30)+'deg) scale('+sc+')';
   el.style.opacity=smooth(a,.025,.52)
 }
 $('.fire').style.transform='translate3d('+dx+'px,'+(dy+h*(grow-1)/2)+'px,0) scale('+grow+')';
 $('.fire').style.opacity=.47+.51*open+.12*push;
 $('.motes').style.transform='translateY('+(-8*p)+'%)';
 $('.filmline b').style.width=8+92*p+'%';
 stage.style.setProperty('--shade',push*.94);
 head.style.opacity=1-smooth(p,.65,.85);
 head.style.visibility=p>.92?'hidden':'visible';
 head.style.translate=mob?'0 '+(-13*open-48*push)+'px':(102*push)+'px 0';
}
let queued=false,auto=0;
function update(){
 queued=false;
 const y=window.scrollY;
 $('#header').classList.toggle('scrolled',y>scrollLen()*.82);
 $('.progress').style.width=(y<=scrollLen()?0:100*(y-scrollLen())/Math.max(1,document.documentElement.scrollHeight-innerHeight-scrollLen()))+'%';
 if(y<=home.offsetHeight)paint(reduce.matches?0:clamp(y/scrollLen()));
}
function queue(){if(!queued){queued=true;requestAnimationFrame(update)}}
window.addEventListener('scroll',queue,{passive:true});window.addEventListener('resize',queue);reduce.addEventListener('change',queue);
function halt(){cancelAnimationFrame(auto);auto=0;play.innerHTML=icon.Play+' شاهد الحركة'}
play.onclick=()=>{
 if(auto)return halt();
 let start=performance.now(),fraction=clamp(scrollY/scrollLen());
 if(fraction>.96)fraction=0;
 function run(t){
  let pos=fraction+(t-start)/4300;
  const menuY=$('#menu').offsetTop-$('#header').offsetHeight;
  scrollTo({top:pos<=1?scrollLen()*pos:scrollLen()+(menuY-scrollLen())*smooth(pos,1,1.22),behavior:'instant'});
  if(pos<1.22)auto=requestAnimationFrame(run);else halt()
 }
 play.innerHTML=icon.Pause+' إيقاف العرض';
 auto=requestAnimationFrame(run);
};
for(const ev of ['wheel','touchstart','keydown','pointerdown'])window.addEventListener(ev,e=>{if(auto&&!play.contains(e.target))halt()},{passive:true});
function burger(open){
 $('#header').classList.toggle('open',open);$('.burger').innerHTML=open?icon.X:icon.Menu;
 $('.burger').setAttribute('aria-expanded',open);$('.burger').setAttribute('aria-label',open?'إغلاق القائمة':'فتح القائمة')
}
$('.burger').onclick=()=>burger(!$('#header').classList.contains('open'));
document.addEventListener('click',e=>{if(!e.composedPath().includes($('.burger'))&&$('#header').classList.contains('open'))burger(false)});
document.addEventListener('keydown',e=>{if(e.key==='Escape')burger(false)});
const thumb=i=>'<img alt="" src="'+products[i].thumb+'">';
const img=(i,alt='')=>'<img alt="'+alt+'" src="'+products[i].photo+'">';
const order='<a class="primary" href="https://khaliatkhalid.my.taker.io/menu" target="_blank" rel="noopener">افتح منصة الطلب '+icon.ArrowUpLeft+'</a>';
let category='الخلية', expanded=false;
const search=$('#search');
const clean=v=>v.trim().replace(/[ًّ-ْـ\s]/g,'').replace(/[أإآ]/g,'ا').replace(/ة/g,'ه').replace(/ى/g,'ي').replace(/\d/g,c=>num(c));
function renderMenu(){
 let q=clean(search.value);
 let chosen=q?all.filter(i=>clean(products[i].name).includes(q)):cats[category];
 $$('#cats button').forEach(b=>b.setAttribute('aria-pressed',!q&&b.textContent===category));
 let max=expanded?chosen.length:(innerWidth<=780?4:3);
 $('#items').innerHTML=chosen.slice(0,max).map(i=>{
  const p=products[i];
  return '<button class="tile" data-id="'+i+'" aria-label="عرض تفاصيل '+p.name+'"><span class="tilepic">'+thumb(i)+'</span><span class="type">'+p.name+'</span><span class="end">التفاصيل '+icon.ArrowUpLeft+'</span></button>'
 }).join('')||'<div class="empty">ما لقينا هالصنف. جرّب كلمة ثانية أو امسح البحث.</div>';
 $('#more').hidden=chosen.length<=(innerWidth<=780?4:3);
 $('#more').innerHTML=expanded?'عرض أقل '+icon.Minus:'عرض المزيد '+icon.Plus;
}
for(let key of Object.keys(cats)){
 let b=document.createElement('button');b.textContent=key;b.onclick=()=>{category=key;search.value='';expanded=false;renderMenu();b.scrollIntoView({block:'nearest',inline:'center'})};$('#cats').append(b)
}
$('#more').onclick=()=>{expanded=!expanded;renderMenu();if(!expanded)$('#menu').scrollIntoView()};
function find(open){$('#searchBox').hidden=!open;$('#searchBtn').setAttribute('aria-expanded',open);if(open)search.focus();else{search.value='';renderMenu();$('#searchBtn').focus()}}
$('#searchBtn').onclick=()=>find($('#searchBox').hidden);$('#cancelSearch').onclick=()=>find(false);
search.oninput=()=>{expanded=false;renderMenu()};search.onkeydown=e=>{if(e.key==='Escape')find(false)};
const dialog=$('#detail'),content=$('#content');
$('.close').onclick=()=>dialog.close();
dialog.onclick=e=>{if(e.target===dialog&&e.target.getBoundingClientRect().left>e.clientX)dialog.close();else if(e.target===dialog&&!(e.clientX<=dialog.getBoundingClientRect().right&&e.clientY>=dialog.getBoundingClientRect().top&&e.clientY<=dialog.getBoundingClientRect().bottom))dialog.close()};
let running=null,bread=13,qty=1,sides=new Set(),breads=cats['الخلية'],sidelist=cats['الصوصات'];
function show(i){
 const p=products[i],can=breads.includes(i)||p.category==='الصوصات';
 content.className='';content.innerHTML=img(i)+'<div class="micro"><i></i>'+p.category+'</div><h3 id="dialogName">'+p.name+'</h3><p class="hint">'+(p.category==='الصوصات'?'تُقدّم هذه العبوة منفصلة مع الطلب. ':'')+'تظهر الأسعار والخيارات المتاحة بعد تحديد الفرع على منصة الطلب.</p>'+(can?'<button class="primary choose">'+(p.category==='الخلية'?([13,15].includes(i)?'شاهد التحضير':i===29?'شاهد تحضير الميكس':'اختر هالخلية'):'أضف العبوة إلى القائمة')+' '+icon.ArrowLeft+'</button>':'')+order.replace('class="primary"',can?'class="outline"':'class="primary"');
 if(can)$('.choose').onclick=()=>{
  if(p.category==='الخلية'){if(bread===i)drizzle.replay();bread=i}
  else {sides.add(i);}
  dialog.close();build();$('#build').scrollIntoView({behavior:'instant',block:'start'})
 };
 dialog.showModal();dialog.scrollTop=0;
}
$('#items').onclick=e=>{let b=e.target.closest('[data-id]');if(b)show(+b.dataset.id)};
function build(){
 const label=i=>products[i].name,mixed=bread===29;
 const active=[...sides];
 $('#build').classList.toggle('mixing',mixed);
 $('#mix').hidden=!mixed||reduce.matches;
 $('#allBreads').innerHTML='<option value="" disabled>كل أصناف الخلية</option>'+breads.map(i=>'<option value="'+i+'">'+label(i)+'</option>').join('');
 $('#allBreads').value=[13,14,29].includes(bread)?'':String(bread);
 $('#breads').innerHTML=[13,14,29].map(i=>'<button aria-pressed="'+(bread===i)+'" data-id="'+i+'">'+thumb(i)+'<span>'+products[i].name+'</span>'+(bread===i?icon.Check:'')+'</button>').join('');
 $('#sides').innerHTML=sidelist.map(i=>'<button aria-pressed="'+sides.has(i)+'" data-id="'+i+'">'+thumb(i)+'<span>'+label(i)+'</span>'+(sides.has(i)?icon.Check:icon.Plus)+'</button>').join('');
 if($('.picked').dataset.bread!==String(bread)){
  $('.picked').innerHTML=img(bread,products[bread].name);
  $('.picked').dataset.bread=bread;
  // The already loaded thumbnail stands in until the full menu photo arrives.
  const photo=$('.picked img');if(!photo.complete){photo.style.background='url('+products[bread].thumb+') center/contain no-repeat';photo.onload=photo.onerror=()=>photo.style.background=''}
  running=null;$('#replay').textContent='';
  $('#steps ol').replaceChildren();delete $('#steps ol').dataset.id;$('#stepname').textContent=drizzle.recipes[bread]?.steps[0][1]||'';
 }
 const scene=!!drizzle.recipes[bread]&&!reduce.matches;
 $('#replay').hidden=!scene;$('#steps').classList.toggle('off',!scene);
 drizzle.sync(bread,reduce.matches);
 $('#clear').disabled=!sides.size;
 $('#jump').hidden=!sides.size;$('#jump').textContent='العبوات: '+num(sides.size);$('#jump').setAttribute('aria-label','العبوات الجانبية في الملخّص: '+num(sides.size));
 $('.flavours').textContent=label(bread);
 $('.summary').innerHTML='<b>'+label(bread)+'</b>'+(active.length?'<em>عبوات جانبية</em>':'')+active.map(i=>'<span>'+thumb(i)+label(i)+'<small>× ١</small><button data-drop="'+i+'" aria-label="إزالة عبوة '+label(i)+'">'+icon.X+'</button></span>').join('');
 $('#qty').textContent=num(qty);$('#minus').disabled=qty<=1;$('#plus').disabled=qty>=20;
}
for(const b of document.querySelectorAll('#mix button')){b.innerHTML=icon.Play+b.textContent;b.onclick=()=>drizzle.replay(b.dataset.half)}
// One button: skip to the menu photo while a scene runs, replay it afterwards.
drizzle.onframe=({id,t,part,seconds,total,steps,playing})=>{
 const list=$('#steps ol');
 if(list.dataset.id!==String(id)){list.dataset.id=id;list.innerHTML=steps.map(()=>'<li><b></b></li>').join('');running=null}
 const at=part?+(part==='left'):steps.findLastIndex(([from])=>seconds>=from);
 list.querySelectorAll('b').forEach((bar,i)=>{
  const from=steps[i][0],to=steps[i+1]?.[0]??total;
  bar.style.transform='scaleX('+(part?(i===at?t:1):clamp((seconds-from)/(to-from)))+')'
 });
 const text=t>=1?'جاهزة للتقديم':steps[at][1];
 if($('#stepname').textContent!==text)$('#stepname').textContent=text;
 if(running!==playing){
  running=playing;const pour=id===29;
  $('#replay').innerHTML=playing?icon.Check+' اعرض النتيجة':icon.RotateCcw+(pour?' إعادة الصبّ':' إعادة التحضير');
  $('#replay').setAttribute('aria-label',playing?'تخطَّ العرض إلى صورة المنيو':pour?'إعادة صب النصفين':'إعادة تحضير '+products[id].name);
 }
};
drizzle.onfail=()=>{$('#replay').hidden=true;$('#mix').hidden=true;$('#steps').classList.add('off')};
$('#replay').onclick=()=>running?drizzle.finish():drizzle.replay();
new IntersectionObserver(([e])=>drizzle.show(e.isIntersecting),{threshold:.6}).observe($('.stage2'));
new IntersectionObserver((list,watch)=>{if(list.some(e=>e.isIntersecting)){watch.disconnect();drizzle.ready}},{rootMargin:'60% 0px'}).observe($('#build'));
$('.summary').onclick=e=>{const b=e.target.closest('[data-drop]');if(!b)return;sides.delete(+b.dataset.drop);build();$('#sides [data-id="'+b.dataset.drop+'"]').focus({preventScroll:true})};
$('#jump').onclick=()=>$('.ticket').scrollIntoView({block:'end'});
// Story illustration. A new dusting always restarts from bare dough and replaces the last one.
const dust=drizzle.duster($('#dust')),dustNames={classic:'سمسم وحبة البركة، ثم الفرن',cinnamon:'قرفة وحدها، ثم الفرن',zaatar:'زعتر وحده، ثم الفرن'};
$('.dusts').onclick=e=>{
 const b=e.target.closest('button');if(!b)return;
 $$('.dusts button').forEach(x=>x.setAttribute('aria-pressed',x===b));
 dust(b.dataset.dust,reduce.matches);$('#dustname').textContent=dustNames[b.dataset.dust];
};
reduce.addEventListener('change',build);
$('#clear').onclick=()=>{sides.clear();build()};
for(let k of ['breads','sides'])$('#'+k).onclick=e=>{
 const b=e.target.closest('button');if(!b)return;let i=+b.dataset.id;
 if(k==='breads'){if(bread===i)drizzle.replay();bread=i;}else if(sides.has(i))sides.delete(i);else sides.add(i);
 build();$('#'+k+' [data-id="'+i+'"]').focus({preventScroll:true})
}
$('#allBreads').onchange=e=>{bread=+e.target.value;build()};
$('#plus').onclick=()=>{qty=Math.min(qty+1,20);build()};$('#minus').onclick=()=>{qty=Math.max(1,qty-1);build()};
$('.review').onclick=()=>{
 const list=[bread,...sides],text=list.map(i=>(i===bread?'':'عبوة جانبية · ')+products[i].name+' × '+num(i===bread?qty:1)).join('\n');
 content.className='reviewing';
 content.innerHTML='<h3 id="dialogName">اختياراتك</h3>'+list.map(i=>'<div class="copyrow">'+img(i)+'<span>'+(i===bread?'':'عبوة جانبية · ')+products[i].name+'</span><b>× '+num(i===bread?qty:1)+'</b></div>').join('')+'<p>انسخ القائمة لتتذكّرها، ثم اختر الأصناف من جديد على منصة الطلب. يتحدّد السعر والتوفّر حسب الفرع.</p><button class="outline copy">'+icon.Copy+' انسخ القائمة</button>'+order;
 $('.copy').onclick=async()=>{
  try{await navigator.clipboard.writeText(text);$('.copy').innerHTML=icon.Check+' تم النسخ'}catch{let box=document.createElement('textarea');box.value=text;box.setAttribute('aria-label','حدّد القائمة وانسخها');box.style.cssText='width:100%;font:inherit;height:115px';$('.copy').replaceWith(box);box.select()}
 };
 dialog.showModal();dialog.scrollTop=0
}
const anchor=([name,url])=>'<a href="'+url+'" target="_blank" rel="noopener">'+name+icon.ArrowUpLeft+'</a>';
$('#regions').innerHTML=Object.entries(regions).map(([a,value],i)=>'<details '+(!i?'open':'')+' name="country"><summary>'+icon.MapPin+a+icon.ChevronDown+'</summary><div class="regionLinks">'+Object.entries(value).map(anchor).join('')+'</div></details>').join('');
$('.endlinks').innerHTML=Object.entries(links).map(e=>anchor(e).replace(icon.ArrowUpLeft,'')).join('');
drizzle.load(13);renderMenu();build();update();
matchMedia('(max-width:780px)').addEventListener('change',()=>{burger(false);renderMenu()});
