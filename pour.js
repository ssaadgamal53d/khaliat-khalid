// The visible coating is made from photo textures. The moving contact point and the
// deposited surface use one clock, in a 627-unit projection of the product photo.
const drizzle=(()=>{
 const root=document.querySelector('#coating'),layers=new Map(),unit=627;
 const defs={
  13:['assets/p13.webp',10400,0,null,null,null,[[0,0],[1,1]]],
  15:['assets/p15.webp',17000,6.9,[44,14,6],[141,65,39],[255,230,208],
  [[173,125],[238,100],[314,93],[387,109],[452,132],[405,150],[315,143],[220,152],[145,176],[86,198],[132,218],[209,196],[290,177],[370,185],[448,198],[512,187],[552,234],[462,222],[372,240],[275,219],[179,252],[85,241],[51,286],[119,280],[222,292],[308,269],[418,267],[527,274],[574,302],[499,319],[435,304],[361,321],[281,309],[184,332],[95,315],[71,346],[154,375],[232,358],[335,352],[426,354],[516,343],[491,390],[394,380],[330,407],[230,390],[152,405],[186,431],[256,424],[341,431],[394,418],[445,439]]],

  29:['assets/mix-base.webp',6730,0,null,null,null,[[0,0],[1,1]]],
 };
 // Owner-approved preparation. Every recipe starts with bare dough and takes ONE dusting before
 // the oven (`dust` is a single key, so dustings cannot be combined). Sauces only follow baking.
 // Side cups are never part of this table. Times are seconds on the recipe's own clock.
 const recipes={
  13:{dust:'classic',sauce:false,baked:null,oven:'assets/oven.webp',steps:[[0,'عجينة الخلية'],[.8,'السمسم وحبة البركة'],[5.6,'في الفرن'],[8.1,'جاهزة للتقديم']]},
  15:{dust:'zaatar',sauce:true,baked:'assets/zaatar.webp',oven:'assets/zaatar-oven.webp',steps:[[0,'عجينة الخلية'],[.8,'رشّة زعتر'],[5.6,'في الفرن'],[8.1,'طلعت من الفرن'],[9.5,'صبّ النوتيلا'],[15.6,'جاهزة للتقديم']]},
  29:{steps:[[0,'النصف الأيمن'],[3.36,'النصف الأيسر']]}
 };
 const clamp=v=>Math.max(0,Math.min(1,v));
 function smooth(v){v=clamp(v);return v*v*(3-2*v)}
 // Arc-length table for smooth turns and a nearly constant pouring speed.
 function trace(points){
  let path=[],d=0;
  for(let i=0;i<points.length-1;i++){
   let a=points[Math.max(0,i-1)],b=points[i],c=points[i+1],e=points[Math.min(points.length-1,i+2)];
   for(let j=0;j<=52;j++){
    const t=j/52;
    const at=k=>b[k]+.5*t*(c[k]-a[k]+t*(2*a[k]-5*b[k]+4*c[k]-e[k]+t*(3*b[k]-a[k]-3*c[k]+e[k])));
    let x=at(0),y=at(1),prev=path.at(-1);
    if(prev)d+=Math.hypot(x-prev.x,y-prev.y);
    path.push({x,y,d});
   }
  }
  let list=[],i=1;
  for(let j=0;j<=Math.ceil(d);j++){
   const s=Math.min(j,d);
   while(i<path.length-1&&path[i].d<s)i++;
   const a=path[i-1],b=path[i],q=(s-a.d)/(b.d-a.d||1);
   list.push({x:a.x+(b.x-a.x)*q,y:a.y+(b.y-a.y)*q});
  }
  return list;
 }
 // Scenes load on demand. A scene that cannot load leaves the official menu photo in place.
 const images=new Map(),picture=src=>{
  if(!images.has(src)){const im=new Image();im.src=src;images.set(src,{im,ok:im.decode().then(()=>im)})}
  return images.get(src);
 };
 const DOUGH='assets/dough.webp';
 function load(id){
  const a=defs[id],recipe=recipes[id];
  return a.loading||=(async()=>{
   a.route=trace(a[6]);
   try{
    const need={img:a[0],...(recipe.dust&&{dough:DOUGH,oven:recipe.oven,baked:recipe.baked||a[0]})};
    await Promise.all(Object.entries(need).map(async([k,src])=>{a[k]=await picture(src).ok}));
    a.loaded=true;
   }catch{a.failed=true}
  })();
 }
 const canvas=(w,h=w)=>{let c=document.createElement('canvas');c.width=w;c.height=h;return c};
 const mask=canvas(627),brush=mask.getContext('2d'),stamp=canvas(160),pen=stamp.getContext('2d');
 const v=pen.createRadialGradient(80,80,0,80,80,80);
 v.addColorStop(0,'#fff');v.addColorStop(.43,'#fff');v.addColorStop(.82,'#ffffff49');v.addColorStop(1,'#ffffff00');pen.fillStyle=v;pen.fillRect(0,0,160,160);
 // Let a small bead grow across the crown and down into adjacent creases.
 // The image's alpha channel constrains the wet area, even at the front edge.
 function wet(l,travel,rest){
  const p=l.def.route,stop=Math.min(p.length-1,Math.floor(travel));
  brush.clearRect(0,0,unit,unit);
  for(let i=0;i<=stop;i+=4){
   const pt=p[i],age=travel-i+rest;
   let r=7+(58+5*Math.sin(i*.023))*smooth(Math.sqrt(clamp(age/162)));
   brush.drawImage(stamp,pt.x-r,pt.y-r*.87,2*r,1.74*r)
  }
 }
 // Lit free jet. Each horizontal slice is a cross-section of a moving viscous
 // column. It accelerates, narrows and fans out again at the contact patch.
 const pad=376.2,jet=canvas(280,1830),fluid=jet.getContext('2d'),buf=fluid.createImageData(jet.width,jet.height);
 function stream(l,ctx,progress,travel){
  let a=l.def,route=a.route,n=route.length-1,i=Math.min(n,Math.round(travel));
  const {x,y}=route[i],fall=clamp(progress/.074),tail=clamp((progress-.879)/.092);
  const above=innerWidth>780?pad:10,land=fall===1,top=tail*tail*(y+above+2)-above;
  const tip=land?y:-above+(y+above)*(.32*fall+.68*fall*fall);
  if(tip<=top||tail>=1)return;
  const pace=progress*a[1]*.001,scale=2,W=jet.width,pix=buf.data;
  let R=a[2]*(1+.055*Math.sin(pace*8.7)+.041*Math.sin(pace*20))*(1-.70*smooth(tail));
  let cx=Math.round(x*scale)-W/2,offset=.5*W+x*scale-Math.round(x*scale);
  const dark=a[3],body=a[4],gloss=a[5],trans=l.translucent===true;
  const future=route[Math.min(n,i+39)],past=route[Math.max(0,i-15)];
  const bend=(future.x-x)*.72+(x-past.x)*.25+6*Math.sin(pace*5.8);
  const end=Math.min(1829,Math.ceil((tip+pad)*scale)),start=Math.max(0,Math.floor((top+pad)*scale));
  if(end<=start)return;
  pix.fill(0,4*W*start,4*W*(end+1));
  for(let j=start;j<=end;j++){
    const yy=j/scale-pad,z=(tip-yy)/(y+above),q=yy*.046-pace*12.3;
    const center=offset+scale*(bend*z*(1.65-.65*z)+3.1*Math.sin(4.4*z+pace*6.8)*z+.61*Math.sin(q*.77));
    let r=R*(.78+.62*z+.059*Math.sin(q)+.021*Math.sin(q*2.21)+.056*Math.cos(9.7*z+pace*6.8));
    if(land)r*=1+1.38*Math.exp(-Math.max(0,tip-yy)/5.1);
    else {const h=(tip-yy)/R;r*=.66+.7*Math.exp(-((h-1.2)**2)*.62);if(h<.9)r*=Math.sqrt(Math.max(0,1-(1-h/.9)**2))}
    if(tail>0)r*=.07+.93*smooth((yy-top)/(9+tail*32));
    r=Math.max(.07,r*scale);
    const shift=.075*Math.sin(q*.39)+.06*Math.sin(q*.71)+.025*Math.cos(q*1.46),flicker=.68+.2*Math.cos(q*.33)+.12*Math.sin(q*1.6);
    for(let k=Math.max(0,Math.floor(center-r));k<=Math.min(W-1,Math.ceil(center+r));k++){
      let u=(k-center)/r,f=Math.sqrt(Math.max(0,1-u*u));
      const diffuse=clamp(.19+.84*f-.25*u+.022*Math.sin(q*1.5+u*3));
      const bar=Math.exp(-47*(u+.42+shift)**2),rim=Math.exp(-106*(u-.76+shift*.35)**2);
      let s=clamp((bar*.65+rim*.40+.18*Math.exp(-9*(u+.3)**2))*flicker+.12*bar+.09*(1-f));
      let idx=4*(j*W+k);
      for(let c=0;c<3;c++){
        let col=dark[c]+diffuse*(body[c]-dark[c]);
        pix[idx+c]=col+(gloss[c]-col)*s;
      }
      pix[idx+3]=255*clamp(r+.65-Math.abs(k-center))*(trans?.71+.29*s:1)*(land?.3+.7*smooth((tip-yy)/6):1);
    }
  }
  fluid.putImageData(buf,0,0,0,start,W,end-start+1);
  ctx.save();
  if(land){
    const w=R*(2.21+.32*Math.sin(32*pace)),h=R*1.07;
    ctx.save();ctx.translate(x,y);ctx.scale(w,h);
    const g=ctx.createRadialGradient(-.13,-.1,.1,0,0,1.37);
    g.addColorStop(0,'rgba('+body+',.94)');g.addColorStop(.55,'rgba('+body+',.83)');g.addColorStop(.76,'rgba('+dark+',.32)');g.addColorStop(1,'rgba('+dark+',0)');
    ctx.fillStyle=g;ctx.fillRect(-1.4,-1.4,2.8,2.8);
    ctx.rotate(-.24);ctx.beginPath();ctx.ellipse(-.18,-.45,.82,.33,0,3.32,5.34);ctx.lineWidth=.14;ctx.strokeStyle='rgba('+gloss+',.81)';ctx.stroke();ctx.restore()
  }
  ctx.drawImage(jet,0,start,W,end-start+1,cx/scale,start/scale-pad,W/scale,(end-start+1)/scale);
  ctx.restore()
 }
 // Two independent finishes on the official photograph. The plain temporary
 // layer is erased by the flow. At rest the original menu photo is unobscured.
 const halves=[
  {id:29,def:[null,3230,7.6,[149,84,34],[250,215,163],[255,250,225]],points:[[302,133],[359,131],[418,155],[452,186],[387,169],[336,181],[312,200],[365,209],[447,202],[494,224],[525,252],[458,246],[406,233],[345,251],[376,279],[438,297],[497,275],[521,315],[458,305],[402,335],[365,353],[413,379],[478,355],[435,404],[399,418]]},
  {id:29,translucent:true,def:[null,3230,6.9,[170,88,4],[255,194,79],[255,255,230]],points:[[244,133],[179,159],[143,190],[209,185],[265,173],[285,205],[235,221],[181,211],[116,225],[105,267],[164,254],[230,251],[291,240],[304,272],[246,294],[181,282],[113,306],[138,339],[210,320],[266,328],[321,309],[343,350],[294,367],[216,358],[157,377],[191,408],[264,406],[341,423]]}
 ];
 for(const h of halves)h.def.route=trace(h.points);
 function mixFrame(l,t){
  const c=l.ctx,im=l.def.img;
  l.cv.hidden=t>=1;
  if(t>=1||!im.naturalWidth)return;
  const pass=l.part==='right'?[t,1]:l.part==='left'?[1,t]:[clamp(t/.48),clamp((t-.52)/.48)];
  const reference=document.querySelector('.picked img');
  c.drawImage(im,0,0,unit,unit);
  if(reference?.naturalWidth){
    c.globalCompositeOperation='destination-in';c.drawImage(reference,0,0,unit,unit);c.globalCompositeOperation='source-over';
  }
  let flowing=null;
  for(let k=0;k<2;k++){
   const h=halves[k],s=pass[k],side=k?0:unit;
   const phase=clamp((s-.074)/.805),d=(h.def.route.length-1)*(phase-.036*Math.sin(phase*2*Math.PI));
   if(s>.001&&s<1)flowing=[h,s,d];
   if(!phase)continue;
   c.save();c.beginPath();c.moveTo(side,0);c.lineTo(222,0);c.lineTo(419,unit);c.lineTo(side,unit);c.closePath();c.clip();
   c.globalCompositeOperation='destination-out';
   wet(h,d,Math.max(0,s-.879)*2000);
   c.drawImage(mask,0,0);
   if(s>.87){c.globalAlpha=smooth((s-.87)/.13);c.fillRect(0,0,unit,unit)}
   c.restore();
  }
  if(flowing)stream(flowing[0],c,flowing[1],flowing[2]);
 }
 // Product 15, official photo revealed only after the oven.
 let seed=92;
 const rnd=()=>((seed=Math.imul(1664525,seed)+1013904223>>>0)/4294967296);
 const seeds=[];
 const grains=Array.from({length:26},(_,j)=>{
   let cv=canvas(48),c=cv.getContext('2d'),dark=j<5,white=j>=5&&j<10;
   c.translate(24,24);c.scale(1,dark?.72:.53);
   if(j<10){
    const g=c.createRadialGradient(-4,-6,0,0,0,18);
    g.addColorStop(0,dark?'#67615b':'#ffffe7');g.addColorStop(.48,dark?'#242024':'#f6d595');g.addColorStop(1,dark?'#0e0807':'#a36a2a');c.fillStyle=g;c.beginPath();c.moveTo(-18,0);c.bezierCurveTo(-9,-23,17,-21,17,-1);c.bezierCurveTo(16,19,-10,19,-18,0);c.fill();
   }else{c.fillStyle=['#6c6d2b','#5a6a2c','#84752f','#6f7a30','#7f7a35','#93753a','#66702c','#7d5a2c'][j%8];flake(c)}
   return cv
 });
 function flake(c){c.beginPath();for(let i=0;i<7;i++)c.lineTo(Math.cos(i*.899)*(11+rnd()*11),Math.sin(i*.899)*(9+rnd()*11));c.closePath();c.fill()}
 for(let j=0;j<4850;j++){
   let herb=j>=430,a=rnd()*Math.PI*2,r=Math.sqrt(rnd()),x=312+255*r*Math.cos(a),y=270+170*r*Math.sin(a);
   const z=(x-58)/510;
   seeds.push({x,y,herb,idx:herb?10+Math.floor(rnd()*16):Math.floor(rnd()*10),w:herb?.8+rnd()*2.8:3.4+2.65*rnd(),rot:rnd()*6.28,at:(herb?3.08:1.12)+(herb?z:1-z)*1.14+.65*rnd()+.15*Math.cos(y*.044),dx:(rnd()-.5)*110,fall:.41+.18*rnd()});
 }
 seeds.sort((a,b)=>a.at-b.at);
 // Cinnamon alone, for the illustration of a cinnamon request. It has no menu item or order control.
 const cinnamonAt=grains.length;
 for(const tone of ['#94481d','#a9541f','#7a3512','#b9622b','#8a3f17','#9d4c1c']){
   const cv=canvas(48),c=cv.getContext('2d');c.translate(24,24);c.scale(1,.6);c.fillStyle=tone;flake(c);grains.push(cv)
 }
 const cinnamon=Array.from({length:8200},()=>{
   const a=rnd()*Math.PI*2,r=Math.sqrt(rnd()),x=312+258*r*Math.cos(a),y=268+172*r*Math.sin(a);
   return {x,y,herb:true,idx:cinnamonAt+Math.floor(rnd()*6),w:1+rnd()*2.9,rot:rnd()*6.28,at:1.14+((x-58)/510*1.14+.65*rnd()+.15*Math.cos(y*.044))*1.63,dx:(rnd()-.5)*110,fall:.41+.18*rnd()}
 }).sort((a,b)=>a.at-b.at);
 const dusts={
  classic:seeds.filter(p=>!p.herb).map(p=>({...p,at:1.14+(p.at-1.12)*1.63})),
  zaatar:seeds.filter(p=>p.herb).map(p=>({...p,at:1.14+(p.at-3.08)*1.63})),
  cinnamon
 };
 // Settled grains are kept on one cached layer, only falling ones are redrawn.
 function sprinkler(kind){
   const seeds=dusts[kind],specks=canvas(1254),sc=specks.getContext('2d');let cached=0;
   sc.scale(2,2);
   return (c,tm)=>{
   if(cached&&tm<seeds[cached-1].at+.13){sc.clearRect(0,0,627,627);cached=0}
   for(let k=cached;k<seeds.length;k++){
     const p=seeds[k],age=tm-p.at;
     if(age<-.62)break;
     if(age< -p.fall)continue;
     let flight=clamp(-age/p.fall),w=p.w*(1+flight*.34);
     let x=p.x+p.dx*flight,y=p.y-(p.y+140)*(2*flight-flight*flight)-(age>0&&age<.12?Math.sin(age/.12*Math.PI)*(p.herb?1:3):0);
     const rest=age>=.13&&k===cached,g=rest?sc:c;
     if(rest)cached=k+1;
     g.save();g.translate(x,y);g.rotate(p.rot+flight*6);
     if(!p.herb&&age>=0){g.fillStyle='#54261155';g.beginPath();g.ellipse(.38,.45,w*.43,w*.29,0,0,7);g.fill()}
     g.drawImage(grains[p.idx],-w*.64,-w*.64,w*1.28,w*1.28);g.restore()
   }
   c.drawImage(specks,0,0,627,627)
   }
 }
 function cookFrame(l,t){
  const classic=!recipes[l.id].sauce, c=l.ctx,tm=t*l.def[1]/1000,reference=l.def.img,
    {dough:raw,baked:done,oven}=l.def;
  l.cv.hidden=t>=1;
  const picked=document.querySelector('.picked');
  picked.style.visibility=t>=1?'':'hidden';
  if(t>=1)return;
  const fade=(a,b)=>smooth((tm-a)/(b-a)),bake=fade(5.18,6.37)-fade(7.64,8.75);
  c.save();
  if(tm<6.4){
    const f=fade(5.02,6.37);
    c.translate(313,313-41*f);c.scale(1-.23*f,1-.23*f);c.translate(-313,-313);
    c.drawImage(raw,0,0,627,627);(l.scatter||=sprinkler(recipes[l.id].dust))(c,tm);
  }
  if(tm>7.6&&(classic||tm<9.5)){
    const f=1-fade(7.62,8.86);
    c.translate(313,313-32*f);c.scale(1-.16*f,1-.16*f);c.translate(-313,-313);
    c.drawImage(done,0,0,627,627)
  }
  c.restore();
  if(bake>0){
    c.save();c.globalAlpha=bake;
    let scale=1+.16*fade(5.2,8.8),w=627*scale;
    c.beginPath();c.roundRect(0,0,627,627,30);c.clip();
    if(classic)c.drawImage(oven,313-w*.465,313-w/2,w*oven.width/oven.height,w);
    else c.drawImage(oven,313-w/2,313-w/2,w,w);
    const glow=c.createRadialGradient(232,110,5,246,175,460);
    glow.addColorStop(0,'rgba(255,188,67,'+(.18+.05*Math.sin(tm*13))+')');glow.addColorStop(1,'#fa6a0000');c.fillStyle=glow;c.fillRect(0,0,627,627);c.restore()
  }
  if(!classic&&tm>=9.5){
    const s=clamp((tm-9.5)/6.06),phase=clamp((s-.074)/.805),travel=(l.def.route.length-1)*(phase-.036*Math.sin(phase*2*Math.PI));
    c.globalAlpha=1-smooth((s-.89)/.1);c.drawImage(done,0,0,627,627);c.globalAlpha=1;
    if(phase>0){
     wet(l,travel,Math.max(0,s-.879)*2100);
     brush.globalAlpha=smooth((s-.875)/.12);brush.fillStyle='white';brush.fillRect(0,0,627,627);brush.globalAlpha=1;

     brush.globalCompositeOperation='source-in';brush.drawImage(reference,0,0,627,627);brush.globalCompositeOperation='source-over';
     c.drawImage(mask,0,0,627,627)
    }
    if(s<1)stream(l,c,s,travel)
  }
 }
 function frame(l,t){l.ctx.clearRect(0,-pad,unit,unit+pad);if(recipes[l.id].dust)cookFrame(l,t);else mixFrame(l,t);report(l,t)}
 function report(l,t){api.onframe?.({id:l.id,t,part:l.part||null,seconds:t*l.def[1]/1000,total:l.def[1]/1000,steps:recipes[l.id].steps,playing:!l.hold&&t<1})}
 let raf=0,quiet=false,visible=false,layer=null;
 function add(id,instant){
   const cv=canvas(1120,1792),ctx=cv.getContext('2d');ctx.scale(cv.width/unit,cv.width/unit);ctx.translate(0,pad);
   cv.dataset.id=id;cv.hidden=true;
   layer={cv,ctx,id,def:defs[id],start:null,done:false,instant,hold:!visible&&!instant};
   root.append(cv);
   // The menu photo sits under the scene, so it must be painted before the scene starts.
   const own=layer,photo=document.querySelector('.picked img');
   Promise.all([load(id),photo.decode().catch(()=>{own.noPhoto=true})]).then(()=>{if(layer!==own)return;if(own.def.failed||own.noPhoto)api.onfail?.();else{own.ready=true;refresh()}});
 }
 // Before the station is on screen the first frame, bare dough, is held still.
 function tick(now){
   raf=0;const l=layer;
   if(!l||l.done||!l.ready)return;
   if(l.hold){frame(l,0);return}
   if(l.start===null)l.start=now;
   const t=l.instant||quiet?1:clamp((now-l.start)/(l.part?3230:l.def[1]));
   l.done=t===1;frame(l,t);
   if(!l.done&&!api.manual)raf=requestAnimationFrame(tick)
 }
 function refresh(){cancelAnimationFrame(raf);if(!api.manual)tick(performance.now())}
 function finish(){if(layer){layer.instant=true;layer.hold=false;layer.done=false;refresh()}}
 const api={manual:false,recipes,dusts,onframe:null,onfail:null,load,duration:id=>defs[id][1],
  get ready(){return Promise.all(Object.keys(defs).map(load))},
  // Called on every UI change. Only a different bread touches the picture; side cups never do.
  sync(id,instant){
   quiet=instant;
   if(layer?.id!==id){
     document.querySelector('.picked').style.visibility='';
     root.replaceChildren();layer=null;cancelAnimationFrame(raf);
     if(defs[id])add(id,instant)
   }
   if(instant)finish()
  },
  replay(part){if(!layer||quiet)return;Object.assign(layer,{part:layer.id===29?part:null,start:null,instant:false,done:false,hold:false});refresh()},
  show(on){visible=on;if(on&&layer?.hold){layer.hold=false;refresh()}},
  pose(id,t){if(layer?.id===id&&layer.ready)frame(layer,clamp(t))},
  finish
 };
 // Stand-alone view of one dusting on bare dough, used by the story section.
 api.duster=host=>{
   const head=150,cv=canvas(1254,2*(unit+head)),c=cv.getContext('2d');c.scale(2,2);c.translate(0,head);host.append(cv);
   let id=0,kind=null,im=null,run=null;
   const draw=tm=>{c.clearRect(0,-head,unit,unit+head);c.drawImage(im,0,0,unit,unit);if(kind)run(c,tm)};
   picture(DOUGH).ok.then(i=>{im=i;if(!kind)draw(0)},()=>{});
   return (next,instant)=>{
     cancelAnimationFrame(id);kind=next;run=sprinkler(next);cv.dataset.dust=next;
     picture(DOUGH).ok.then(()=>{
       const start=performance.now(),go=now=>{if(kind!==next)return;const tm=instant?9:.55+(now-start)/1000;draw(tm);cv.dataset.done=tm>=5;if(tm<5)id=requestAnimationFrame(go)};
       cancelAnimationFrame(id);id=requestAnimationFrame(go)
     },()=>{})
   }
 };
 return api
})();
