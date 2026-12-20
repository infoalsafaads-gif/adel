'use strict';
(() => {
const $ = sel => document.querySelector(sel);
const all = sel => [...document.querySelectorAll(sel)];
const clamp = (v, min, max) => Math.min(max, Math.max(min, v));
const icons = {
 plus:'M12 5v14M5 12h14', minus:'M5 12h14', x:'M6 6l12 12M18 6 6 18',
 download:'M12 3v12m-5-5 5 5 5-5M4 15v4a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2v-4',
 upload:'M12 16V3M6 9l6-6 6 6M3 15v4a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2v-4',
 type:'M4 7V4h16v3M12 4v16M8 20h8',image:'M5 3.5h14a2 2 0 0 1 2 2v13a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-13a2 2 0 0 1 2-2ZM3 17l5-5 4 4 5-6 4 4M10 8a1.5 1.5 0 1 1-3 0 1.5 1.5 0 1 1 3 0',
 sliders:'M3 6h3m5 0h10M3 12h10m5 0h3M3 18h5m5 0h8M11 6a2.5 2.5 0 1 1-5 0 2.5 2.5 0 1 1 5 0M18 12a2.5 2.5 0 1 1-5 0 2.5 2.5 0 1 1 5 0M13 18a2.5 2.5 0 1 1-5 0 2.5 2.5 0 1 1 5 0',
 motion:'M3 7h6M2 12h5M4 17h5M12 5.7q0-2 1.8-1l8 6q1.5 1.3 0 2.6l-8 6q-1.8 1-1.8-1z',
 layers:'m12 3 10 5-10 5L2 8zM2 12l10 5 10-5M2 16l10 5 10-5',
 reset:'M3 4v6h6M3.5 10a8.5 8.5 0 1 1 1 7',undo:'M21 10H9a6 6 0 0 0 0 12h1M16 5l5 5-5 5',redo:'M3 10h12a6 6 0 0 1 0 12h-1M8 5l-5 5 5 5',
 move:'M12 2v20M2 12h20M9 5l3-3 3 3M9 19l3 3 3-3M5 9l-3 3 3 3M19 9l3 3-3 3',
 expand:'M3 9V4h5M16 4h5v5M21 15v5h-5M8 20H3v-5',fit:'M3 8h5V3M21 8h-5V3M21 16h-5v5M3 16h5v5',
 frame:'M4 5h16q2 0 2 2v10q0 2-2 2H4q-2 0-2-2V7q0-2 2-2Z',down:'m6 9 6 6 6-6',
 bold:'M6.5 12V4h7a4 4 0 0 1 0 8h-7Zm0 0h8a4 4 0 0 1 0 8h-8Z',
 italic:'M10 4h9M5 20h9M15 4 9 20',underline:'M6 4v7a6 6 0 0 0 12 0V4M4 21h16',
 left:'M4 5h16M4 10h10M4 15h16M4 20h10',center:'M4 5h16M7 10h10M4 15h16M7 20h10',right:'M4 5h16M10 10h10M4 15h16M10 20h10',
 check:'m5 12 5 5L20 7',shadow:'M16.5 9.5a7 7 0 1 1-14 0 7 7 0 1 1 14 0Zm.5-1.5a7 7 0 1 1-9 9M12 17l-2 2m9-9-2 2m4 1-8 8m7-3-2 2',
 sparkles:'m10 4 2.5 6.5L19 13l-6.5 2.5L10 22l-2.5-6.5L1 13l6.5-2.5L10 4ZM19 2v6M16 5h6M20 17v4M18 19h4',
 lock:'M5 10h14q1 0 1 2v7q0 2-2 2H6q-2 0-2-2v-7q0-2 1-2ZM7 10V8a5 5 0 1 1 10 0v2M12 14v3',flip:'M12 3v18M8 5v14H2zm8 0v14h6Z',
 play:'M6 4q0-1 1-.5l13 8q1 .5 0 1l-13 8q-1 .5-1-.5Z',pause:'M8 5v14m8-14v14',
 info:'M22 12a10 10 0 1 1-20 0 10 10 0 1 1 20 0M12 11v5M12 7.5v.1',
 none:'M21 12a9 9 0 1 1-18 0 9 9 0 0 1 18 0ZM5.6 5.6l12.8 12.8',
 float:'M2 9q5-6 10 0t10 0M2 16q5-6 10 0t10 0',pulse:'M2 12h5l3-8 4 16 3-8h5',
 fade:'M12 3a9 9 0 1 0 0 18ZM16 4l.2.1M19.5 7l.1.1M21 12v.1M19.5 17l.1-.1M16 20l.2-.1',
 slide:'M2 8h7m-5 4h6m-8 4h7M14 6l8 6-8 6Z',swing:'M3 7Q12-1 21 7M12 4l-5 12M10 18a3 3 0 1 1-6 0 3 3 0 1 1 6 0'
};
const icon = n => '<svg aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="'+(n==='bold'?2.7:1.9)+'" stroke-linecap="round" stroke-linejoin="round"><path d="'+icons[n]+'"/></svg>';
all('[data-icon]').forEach(i=>i.outerHTML=icon(i.dataset.icon));

const sizes = {
 wide:[1920,1080,'16:9','شاشة عريضة'],land:[1620,1080,'3:2','صورة أفقية'],
 square:[1080,1080,'1:1','مربّع'],post:[1080,1350,'4:5','منشور عمودي'],story:[1080,1920,'9:16','قصة عمودية']
};
const filters = {
 film:['سينما','contrast(1.22) saturate(.76) sepia(.14)'], noir:['درامي','grayscale(1) contrast(1.55)'], matte:['مطفي','contrast(.76) brightness(1.13)'], dusk:['شفق','hue-rotate(-22deg) saturate(1.3)'], gold:['ذهبي','sepia(.7) saturate(1.65)'], soft:['ناعم','blur(3px) brightness(1.08)'], original:['أصلي','none'], warm:['دافئ','sepia(0.32) saturate(1.38)'],cool:['بارد','hue-rotate(28deg) saturate(1.06)'],
 mono:['رمادي','grayscale(1)'], vintage:['قديم','sepia(.65) contrast(.92)'], vivid:['زاهٍ','saturate(1.65) contrast(1.12)']
};
const motions={none:'بلا حركة',float:'طفو',pulse:'نبض',fade:'تلاشي',slide:'انزلاق',swing:'تأرجح'};
const samples=[
 ['lake','حول أفكارك إلى إبداع','Alexandria',64,.42,'غروب البحيرة'],
 ['sea','موج البحر','Tajawal',104,.50,'البحر'],
 ['desert','سحر الصحراء','Naskh',115,.52,'الصحراء'],
 ['meadow','صباح الخير','Cairo',101,.5,'المروج'],
 ['space','بين النجوم','Alexandria',86,.50,'الفضاء']
];
const assets = {
 lake:'assets/lake.webp',sea:'assets/sea.webp',desert:'assets/desert.webp',meadow:'assets/meadow.webp',space:'assets/space.webp'
};
const gradeKeys=['temp','tint','exposure','lights','shades','whites','blacks','vibrance','vignette'];
const baseFilter={...Object.fromEntries(gradeKeys.map(k=>[k,0])),filter:'original',brightness:100,contrast:100,saturation:100};
const baseImage={panX:0,panY:0,zoom:100,turn:0,flip:false,fit:false};
function template(i){
 const [image,text,font,size,y]=samples[i];
 return {seconds:3,layers:[],active:0,opacity:100,angle:0,stroke:0,sample:i,ratio:'wide',text,font,size,color:'#ffffff',x:.50,y,align:'center',bold:true,italic:false,underline:false,shadow:true,flourish:i===0,
  image,back:'#ffffff',...baseFilter,...baseImage,motion:'none',speed:2.5};
}
const blank = ratio=>({...template(0),sample:-1,ratio,image:null,text:'',y:.5,color:'#26243b',flourish:false,shadow:false});
let state=template(0),baseline={...state},undoList=[],redoList=[],batch=null;
let paused=true,playStarted=0,frame=0,exporting=false;
const images = new Map();
const board=$('#board'),art=$('#art'),surface=$('#surface');
const ctx=art.getContext('2d',{alpha:false});
const palette=['#ffffff','#202034','#794cf4','#3697ff','#23bc92','#ffca38','#ff646e'];
const colorNames=['أبيض','كحلي','بنفسجي','أزرق','أخضر','أصفر','مرجاني'];
let toastTimer;
function message(text){
 const t=$('.toast');t.textContent=text;t.hidden=false;
 clearTimeout(toastTimer);toastTimer=setTimeout(()=>t.hidden=true,3000);
}
function button(parent,label,markup,action){
 const btn=document.createElement('button');btn.setAttribute('aria-label',label);btn.title=label;
 btn.innerHTML=markup;btn.addEventListener('click',action);parent.append(btn);return btn;
}
const mark=(el,on)=>el.setAttribute('aria-pressed',String(on));
let scenes=[null],current=0;
function snapshot(){return {track,scenes:scenes.slice(),current,state:{...state},baseline:{...baseline}}}
function historyButtons(){
 $('#undo').disabled=!undoList.length;$('#redo').disabled=!redoList.length;
}
function cleanup(){
 const live=new Set();
 for(const entry of [snapshot(),...undoList,...redoList]){
  entry.scenes.forEach(x=>live.add(x?.state.image));live.add(entry.state.image);live.add(entry.baseline.image);
 }
 for(const key of images.keys())if(key.startsWith('local-')&&!live.has(key))images.delete(key);
}
function pushUndo(group){
 const now=performance.now();
 if(!group||batch?.group!==group||now-batch.time>650){
  undoList.push(snapshot());if(undoList.length>45)undoList.shift();
 }
 batch=group?{group,time:now}:null;
 redoList=[];historyButtons();cleanup();
}
function change(patch,group){
 if(Object.keys(patch).every(key=>state[key]===patch[key]))return;
 pushUndo(group);Object.assign(state,patch);refresh();
}
function replace(next){
 ++uploadId;
 pushUndo();state=next;baseline={...next};paused=!shouldPlay();refresh();tab('text');
}
function restore(back){
 const from=back?undoList:redoList,to=back?redoList:undoList;
 if(!from.length)return;
 to.push(snapshot());({state,baseline,scenes,current,track}=from.pop());installSound(track);batch=null;
 paused=!shouldPlay();refresh();
}
function canGif(){return shouldPlay()||state.actor?.keys.length>1}
function shouldPlay(){return texts(state).some(l=>l.motion!=='none'&&l.text.trim())}
function tab(name){
 if(name==='actor'&&state.actor)atPose(moment);
 all('[data-tab]').forEach(b=>mark(b,b.dataset.tab===name));
 all('.pane').forEach(p=>p.hidden=p.id!==name+'Pane');
}
all('[data-tab]').forEach(b=>b.onclick=()=>tab(b.dataset.tab));

// Draw at a common logical scale, so previews and exported files use identical geometry.
let cache = null;
function drawBackground(c,s,w,h){
 c.fillStyle=s.back;c.fillRect(0,0,w,h);
 const img=images.get(s.image); if(!img?.naturalWidth)return;
 const swapped=s.turn%2,iw=img.naturalWidth,ih=img.naturalHeight;
 const factor=(s.fit?Math.min:Math.max)(w/(swapped?ih:iw),h/(swapped?iw:ih))*s.zoom/100;
 c.save();c.translate(w*(.5+s.panX/100),h*(.5+s.panY/100));c.scale(s.flip?-1:1,1);c.rotate(s.turn*Math.PI/2);
 c.imageSmoothingQuality='high';
 const hasFilter=s.filter!=='original'||s.contrast!==100||s.brightness!==100||s.saturation!==100;
 if(hasFilter&&'filter' in c){
  const preset=s.filter==='original'?'':filters[s.filter][1]+' ';
  c.filter=preset+'brightness('+s.brightness+'%) contrast('+s.contrast+'%) saturate('+s.saturation+'%)';
 }
 c.drawImage(img,-iw*factor/2,-ih*factor/2,iw*factor,ih*factor);c.restore();
 if(hasFilter&&!('filter' in c))fallbackFilter(c,s,w,h);
}
function fallbackFilter(c,s,w,h){
 const pixels=c.getImageData(0,0,w,h),data=pixels.data;
 const sat=s.saturation/100*(s.filter==='vivid'?1.65:s.filter==='mono'?0:1);
 const brightness=s.brightness/100,contrast=s.contrast/100*(s.filter==='vivid'?1.12:1);
 for(let i=0;i<data.length;i+=4){
  let r=data[i],g=data[i+1],b=data[i+2];
  const l=.213*r+.715*g+.072*b;
  if(s.filter==='warm'){r*=1.18;b*=.82}
  if(s.filter==='cool'){r*=.8;b*=1.2}
  if(s.filter==='vintage'){r=.35*r+.82*l;g=.35*g+.7*l;b=.35*b+.54*l}
  data[i]=((l+(r-l)*sat)*brightness-128)*contrast+128;
  data[i+1]=((l+(g-l)*sat)*brightness-128)*contrast+128;
  data[i+2]=((l+(b-l)*sat)*brightness-128)*contrast+128;
 }
 c.putImageData(pixels,0,0);
}
function background(s,w,h){
 const id=[w,h,s.image,s.back,s.zoom,s.turn,s.flip,s.fit,s.panX,s.panY,...gradeKeys.map(k=>s[k]),s.filter,s.brightness,s.contrast,s.saturation].join('|');
 if(cache?.id!==id){
  const cv=cache?.cv||document.createElement('canvas');cv.width=w;cv.height=h;
  drawBackground(cv.getContext('2d'),s,w,h);grade(cv.getContext('2d'),s,w,h);cache={id,cv};
 }
 return cache.cv;
}
function linesFor(c,text,width){
 const lines=[];
 for(const line of text.split('\n')){
  let part='';
  for(const word of line.split(/(\s+)/u)){
   if(c.measureText(part+word).width>width&&part.trim()){lines.push(part.trimEnd());part=''}
   if(!part&&word.trim()==='')continue;
   if(c.measureText(word).width<=width){part+=word;continue}
   for(const letter of word){
    if(c.measureText(part+letter).width>width&&part){lines.push(part);part=''}
    part+=letter;
   }
  }
  lines.push(part.trimEnd());
 }
 return lines;
}
function star(c,x,y,r){
 c.beginPath();c.moveTo(x,y-r);
 c.bezierCurveTo(x+r*.12,y-r*.23,x+r*.23,y-r*.12,x+r*.82,y);
 c.bezierCurveTo(x+r*.23,y+r*.12,x+r*.12,y+r*.23,x,y+r);
 c.bezierCurveTo(x-r*.12,y+r*.23,x-r*.23,y+r*.12,x-r*.82,y);
 c.bezierCurveTo(x-r*.23,y-r*.12,x-r*.12,y-r*.23,x,y-r);c.fill();
}
function accents(c,w,h,f){
 c.save();c.fillStyle='#ffdb57';
 star(c,w/2+f*.43,-h/2+f*.13,f*.275);
 star(c,w/2+f*.69,-h/2-f*.12,f*.117);
 star(c,-w/2-f*.38,h/2-f*.27,f*.165);
 const d=Math.min(w*.41,2*f),y=h/2+f*.15;
 c.beginPath();c.moveTo(-d,y+.095*f);
 c.bezierCurveTo(-d*.54,y-.126*f,d*.18,y-.189*f,d,y-.038*f);
 c.quadraticCurveTo(d*1.035,y-.006*f,d*.92,y+.006*f);
 c.bezierCurveTo(d*.38,y-.06*f,-d*.4,y-.035*f,-d*.98,y+.15*f);
 c.quadraticCurveTo(-d*1.08,y+.15*f,-d,y+.095*f);c.fill();c.restore();
}
function drawSingle(c,s,w,h,phase=null){
 if(!s.text.trim())return;
 c.save();c.direction='rtl';c.textBaseline='alphabetic';c.textAlign='center';
 const unit=Math.min(w,h)/540;let f=s.size*unit,rows,metrics,lineHeight,width,height,top,bottom;
 const weight=s.bold?(s.font==='Naskh'?700:s.font==='Tajawal'?900:800):400;
 for(let pass=0;pass<10;pass++){
  c.font=weight+' '+f+'px "'+s.font+'",sans-serif';
  rows=linesFor(c,s.text,Math.max(w*.58,w*.90-(s.flourish?f*1.42:0)));
  lineHeight=f*1.37;metrics=rows.map(t=>c.measureText(t));
  width=Math.max(...metrics.map(m=>m.width));
  top=metrics[0].actualBoundingBoxAscent||f*.72;bottom=metrics.at(-1).actualBoundingBoxDescent||f*.18;
  height=top+bottom+(rows.length-1)*lineHeight;
  const shrink=Math.min(1,h*.86/(height+f*.44),w*.95/(width+f*(s.flourish?1.6:.18)));
  if(shrink>=.998||pass===9)break;
  f*=shrink;
 }
 const margin=Math.min(w/2,width/2+(s.flourish?f*.84:f*.13)+w*.025);
 const pad=Math.min(h/2,height/2+(s.flourish?f*.36:f*.17)+h*.025);
 let x=clamp(s.x*w,margin,w-margin),y=clamp(s.y*h,pad,h-pad);
 const box={x:x/w,y:y/h};
 let scale=1,turn=0;
 if(phase!=null){
  const t=phase*2*Math.PI;
  if(s.motion==='float')y-=Math.sin(t)*h*.049;
  if(s.motion==='pulse')scale=1-.115*(1-Math.cos(t));
  if(s.motion==='fade')c.globalAlpha=.51+.49*Math.cos(t);
  if(s.motion==='slide')x+=Math.sin(t)*Math.min(w*.07,Math.max(w*.02,(w-width)/2-w*.025));
  if(s.motion==='swing')turn=Math.sin(t)*.105;
 }
 c.translate(x,y);c.scale(scale,scale);c.rotate(turn+s.angle*Math.PI/180);c.globalAlpha*=s.opacity/100;
 if(s.flourish)accents(c,width,height,f);
 c.fillStyle=s.color;
 if(s.shadow){
  c.shadowColor='rgba(22,10,54,.42)';c.shadowBlur=f*.15;c.shadowOffsetY=f*.05;
 }
 for(let i=0;i<rows.length;i++){
  const offset=(width-metrics[i].width)/2;
  const dx=s.align==='center'?0:s.align==='right'?offset:-offset,dy=-height/2+top+i*lineHeight;
  c.save();c.translate(dx,dy);
  if(s.italic)c.transform(1,0,-.19,1,0,0);
  if(s.stroke){c.lineJoin='round';c.lineWidth=s.stroke*unit;c.strokeStyle='#101216';c.strokeText(rows[i],0,0)}
  c.fillText(rows[i],0,0);
  if(s.underline)c.fillRect(-metrics[i].width/2,Math.max(metrics[i].actualBoundingBoxDescent+f*.04,f*.14),metrics[i].width,f*.045);
  c.restore();
 }
 c.restore();return box;
}
let lastBox;
function paint(phase=null){
 const {width:w,height:h}=art;
 ctx.drawImage(background(state,w,h),0,0);
 avatar(ctx,state.actor,w,h,moment);lastBox=drawTitle(ctx,state,w,h,phase);
}
function animate(now){
 if(paused||!shouldPlay()){paint();return}
 paint(((now-playStarted)/(state.speed*1000))%1);frame=requestAnimationFrame(animate);
}
function redraw(){
 cancelAnimationFrame(frame);animate(performance.now());
}
function layout(){
 const [w,h]=sizes[state.ratio];
 const bw=board.clientWidth,bh=board.clientHeight;
 const pad=bw<540?Math.max(9,bw*.033):Math.min(bw*.039,34);
 const scale=Math.min((bw-pad*2)/w,(bh-pad*2)/h);
 surface.style.width=Math.max(1,w*scale)+'px';surface.style.height=Math.max(1,h*scale)+'px';
 if(art.width!==w||art.height!==h){art.width=w;art.height=h;redraw()}
}
new ResizeObserver(layout).observe(board);

// Inspector controls
function colors(parent,key){
 const choose=(color,group)=>change(key==='back'?{image:null,back:color,...baseImage}:{color},group);
 palette.forEach((color,i)=>{
  const b=button(parent,colorNames[i],icon('check'),()=>choose(color));
  b.className='swatch';b.style.setProperty('--color',color);
  b.style.setProperty('--check',[0,5].includes(i)?'#171430':'#ffffff');
 });
 const label=document.createElement('label');label.className='custom';label.title='اختر لونًا آخر';
 label.innerHTML=icon('plus')+'<input type="color" aria-label="لون مخصّص">';
 parent.append(label);const picker=label.querySelector('input');
 picker.oninput=()=>choose(picker.value,key);
 return ()=>{
  const current=state[key];const active=key!=='back'||!state.image;
  [...parent.querySelectorAll('button')].forEach((b,i)=>mark(b,active&&palette[i]===current));
  const custom=active&&!palette.includes(current);
  label.classList.toggle('selected',custom);label.style.setProperty('--color',custom?current:'white');
  const rgb=current.slice(1).match(/../g).map(t=>parseInt(t,16));
  label.style.setProperty('--check',custom&&rgb[0]*.3+rgb[1]*.59+rgb[2]*.11<145?'#fff':'#221d38');
  picker.value=current;
 };
}
const textPalette=colors($('#palette'),'color'), backPalette=colors($('#backgrounds'),'back');
const input=$('#words');
input.oninput=()=>change({text:input.value},'type');
input.onblur=()=>batch=null;
$('#font').onchange=e=>change({font:e.target.value});
$('#size').oninput=e=>{
 const size=+e.target.value;
 if(size>=12&&size<=200)change({size:Math.round(size)},'size');
};
$('#size').onchange=e=>{const size=clamp(Math.round(+e.target.value||state.size),12,200);e.target.value=size;change({size})};
all('[data-step]').forEach(b=>b.onclick=()=>change({size:clamp(state.size+Number(b.dataset.step),12,200)}));
all('[data-style]').forEach(b=>b.onclick=()=>change({[b.dataset.style]:!state[b.dataset.style]}));
all('[data-align]').forEach(b=>b.onclick=()=>change({align:b.dataset.align,x:{left:0,center:.5,right:1}[b.dataset.align]}));
$('#ratio').onchange=e=>change({ratio:e.target.value});
$('#undo').onclick=()=>restore(true);$('#redo').onclick=()=>restore(false);
$('#reset').onclick=()=>{change(baseline);message('تمت إعادة ضبط التصميم')};
$('#full').onclick=()=>{
 const big=$('.stage').classList.toggle('enlarged');
 const label=big?'إغلاق المعاينة المكبّرة':'تكبير المعاينة';
 $('#full').innerHTML=icon(big?'fit':'expand');$('#full').title=label;$('#full').setAttribute('aria-label',label);
};

for(const [key,[w,h,ratio,label]] of Object.entries(sizes)){
 button($('#sizes'),label,icon('frame')+label+'<bdi>'+w+' × '+h+'</bdi>',()=>{
  replace(blank(key));installSound(null);$('#startBox').close();input.focus();
 });
}
all('[data-close]').forEach(b=>b.onclick=()=>b.closest('dialog').close());
all('dialog').forEach(d=>d.onclick=e=>{if(e.target===d&&!exporting){
 const r=d.getBoundingClientRect();if(e.clientX<r.left||e.clientX>r.right||e.clientY<r.top||e.clientY>r.bottom)d.close();
}});
const thumbs=samples.map(([id,text,font,size,y,name],i)=>{
 const b=button($('#templates'),'قالب '+text,'<canvas width="576" height="324"></canvas><span class="selectedTick">'+icon('check')+'</span>',()=>{
  replace({...template(i),ratio:state.ratio});if(innerWidth<=820)window.scrollTo({top:0,behavior:'smooth'});
 });
 const p=button($('#photos'),name,'',()=>change({image:id,...baseImage}));
 const img=document.createElement('img');img.alt='';img.src=assets[id];p.append(img);
 return b.querySelector('canvas');
});
function renderThumbs(){
 thumbs.forEach((canvas,i)=>{
  const c=canvas.getContext('2d'),s=template(i);
  drawBackground(c,s,576,324);drawTitle(c,s,576,324);
 });
}
for(const [key,[label,css]] of Object.entries(filters)){
 const b=button($('#filters'),label,'<img alt=""><span>'+label+'</span>',()=>change({filter:key}));
 b.dataset.filter=key;b.querySelector('img').style.filter=css;
}
for(const [key,label] of [['brightness','السطوع'],['contrast','التباين'],['saturation','التشبّع']]){
 const item=document.createElement('div');item.className='field';
 item.innerHTML='<label for="'+key+'">'+label+'<output for="'+key+'"></output></label><input type="range" id="'+key+'" min="0" max="200">';
 $('#tuning').append(item);
}
addSliders('typeFx',[['opacity','عتامة النص',0,100],['angle','دوران النص',-180,180],['stroke','حدود النص',0,12]]);
addSliders('zoomField',[['panX','الموقع الأفقي',-50,50],['panY','الموقع العمودي',-50,50]]);
$('#tuning').insertAdjacentHTML('afterbegin','<small dir="ltr">Basic Correction</small>');
addSliders('tuning',gradeKeys.map((k,i)=>[k,['الحرارة','الصبغة','التعريض','الإضاءات','الظلال','الأبيض','الأسود','حيوية الألوان','تعتيم الحواف'][i],i===8?0:-100,100]));
all('[type=range]:not(.audioControl)').forEach(r=>r.oninput=()=>change({[r.id]:+r.value},r.id));
$('#clearFilter').onclick=()=>change(baseFilter);
$('#rotate').onclick=()=>change({turn:(state.turn+1)%4});
$('#flip').onclick=()=>change({flip:!state.flip});
$('#fit').onclick=()=>change({fit:!state.fit,zoom:100});
for(const [key,label] of Object.entries(motions)){
 const b=button($('#motions'),label,icon(key)+label,()=>{
  if(!state.text.trim()&&key!=='none'){message('أضف نصًا أولًا لتجربة الحركة');tab('text');input.focus();return}
  paused=key==='none';playStarted=performance.now();change({motion:key});refresh();
 });
 b.dataset.motion=key;
}
$('#play').onclick=()=>{paused=!paused;playStarted=performance.now();refresh()};
function refresh(){
 syncStudio();
 if(input.value!==state.text)input.value=state.text;
 $('#count').textContent=state.text.length+' / 150';
 $('#font').value=state.font;$('#size').value=state.size;
 all('[data-style]').forEach(b=>b.setAttribute(b.role==='switch'||b.hasAttribute('role')?'aria-checked':'aria-pressed',String(state[b.dataset.style])));
 all('[data-align]').forEach(b=>mark(b,state.align===b.dataset.align));
 all('[data-filter]').forEach(b=>{
  mark(b,state.filter===b.dataset.filter);
  const pic=b.querySelector('img'),src=images.get(state.image)?.src;
  if(src&&pic.dataset.id!==state.image){pic.src=src;pic.dataset.id=state.image}
 });
 all('[data-motion]').forEach(b=>mark(b,state.motion===b.dataset.motion));
 all('[type=range]:not(.audioControl)').forEach(r=>{
  r.value=state[r.id];$('output[for="'+r.id+'"]').textContent=r.value+(r.id==='speed'?' ثانية':r.id==='angle'?'°':r.id==='stroke'?' px':'%');
 });
 all('#templates button').forEach((b,i)=>mark(b,state.sample===i));
 all('#photos button').forEach((b,i)=>mark(b,state.image===samples[i][0]));
 $('#ratio').value=state.ratio;$('#ratioLabel').textContent=sizes[state.ratio][2];
 mark($('#flip'),state.flip);mark($('#fit'),state.fit);textPalette();backPalette();
 $('#photoTools').hidden=$('#zoomField').hidden=!state.image;
 $('#noPhoto').hidden=!!state.image;
 $('#filterPane .field').hidden=$('#tuning').hidden=$('#clearFilter').hidden=!state.image;
 if(!shouldPlay())paused=true;
 $('#play').disabled=$('#speed').disabled=!shouldPlay();
 $('#play').innerHTML=paused?icon('play')+'تشغيل الحركة':icon('pause')+'إيقاف الحركة';
 historyButtons();layout();redraw();
}

// Uploads are decoded and reduced locally. They are never sent over the network.
const decode=src=>new Promise((resolve,reject)=>{
 const img=new Image();img.onload=()=>resolve(img);img.onerror=reject;img.src=src;
});
let uploadId=0;
async function upload(file){
 if(!file)return;
 if(!/^image\/(png|jpe?g|webp|gif|avif)$/i.test(file.type)){message('اختر صورة بصيغة JPG أو PNG أو WebP أو GIF أو AVIF');return}
 if(file.size>30*1024*1024){message('اختر صورة أصغر من ٣٠ ميغابايت');return}
 const url=URL.createObjectURL(file),id=++uploadId;
 try{
  const image=await decode(url);
  const temp=document.createElement('canvas');
  const scale=Math.min(1,2400/Math.max(image.naturalWidth,image.naturalHeight));
  temp.width=Math.max(1,Math.round(image.naturalWidth*scale));temp.height=Math.max(1,Math.round(image.naturalHeight*scale));
  const context=temp.getContext('2d');context.imageSmoothingQuality='high';
  context.drawImage(image,0,0,temp.width,temp.height);
  const resized=await decode(temp.toDataURL('image/webp',.95));
  if(id!==uploadId)return;
  const name='local-'+id;
  pushUndo();images.set(name,resized);
  Object.assign(state,{image:name,sample:-1,...baseImage,...baseFilter});
  tab('image');refresh();message('أُضيفت الصورة إلى التصميم');
 }catch{message('تعذّر فتح الصورة. جرّب صورة أخرى.')}finally{URL.revokeObjectURL(url)}
}
$('#upload').onclick=()=>$('#file').click();
$('#file').onchange=e=>{upload(e.target.files[0]);e.target.value=''};
let depth=0;
document.addEventListener('dragover',e=>e.preventDefault());
document.addEventListener('dragenter',e=>{if(e.dataTransfer.types.includes('Files')){depth++;$('#dropCue').hidden=false}});
document.addEventListener('dragleave',()=>{depth=Math.max(0,depth-1);if(!depth)$('#dropCue').hidden=true});
document.addEventListener('drop',e=>{e.preventDefault();depth=0;$('#dropCue').hidden=true;if(!document.querySelector('dialog[open]')){const f=e.dataTransfer.files[0];if(f?.type.startsWith('audio/')){$('#soundBtn').click();choose({file:f})}else upload(f)}});
document.addEventListener('paste',e=>{if(e.clipboardData.files.length&&!document.querySelector('dialog[open]')){e.preventDefault();upload(e.clipboardData.files[0])}});

// Pointer events work with a mouse, a fingertip or a stylus.
let drag;
art.onpointerdown=e=>{
 if(state.actor&&!$('#actorPane').hidden&&e.isPrimary&&e.button===0){
  const rect=art.getBoundingClientRect(),p=pose(state.actor,moment);
  const x=(e.clientX-rect.left)/rect.width*100,y=(e.clientY-rect.top)/rect.height*100;
  const near=Math.hypot((p.x-x)*rect.width,(p.y-y)*rect.height)<Math.min(rect.width,rect.height)*p.zoom*.45;
  movingActor={id:e.pointerId,dx:near?p.x-x:0,dy:near?p.y-y:0,rect};
  art.setPointerCapture(e.pointerId);art.onpointermove(e);return;
 }
 if(!e.isPrimary||e.button!==0||!lastBox)return;
 art.setPointerCapture(e.pointerId);drag={id:e.pointerId,x:e.clientX,y:e.clientY,start:lastBox,rect:art.getBoundingClientRect(),moved:false};
};
art.onpointermove=e=>{
 if(movingActor?.id===e.pointerId){
  const {rect,dx,dy}=movingActor;
  putPose({x:clamp((e.clientX-rect.left)/rect.width*100+dx,0,100),y:clamp((e.clientY-rect.top)/rect.height*100+dy,0,100)},'moveActor');return;
 }
 if(drag?.id!==e.pointerId)return;
 const dx=e.clientX-drag.x,dy=e.clientY-drag.y;
 if(!drag.moved){
  if(Math.hypot(dx,dy)<3)return;
  drag.moved=true;pushUndo();cancelAnimationFrame(frame);
 }
 const x=drag.start.x+dx/drag.rect.width,y=drag.start.y+dy/drag.rect.height;
 const snapX=Math.abs(x-.5)<.014,snapY=Math.abs(y-.5)<.018;
 state.x=snapX ? .5 : clamp(x,0,1);state.y=snapY ? .5 : clamp(y,0,1);
 $('.vertical').hidden=!snapX;$('.horizontal').hidden=!snapY;paint();
};
art.onlostpointercapture=()=>{
 if(movingActor){movingActor=null;batch=null;return}
 drag=null;$('.vertical').hidden=$('.horizontal').hidden=true;refresh();
};
art.ondblclick=()=>{if($('.enlarged'))$('#full').click();tab('text');input.focus();input.select()};
document.addEventListener('keydown',e=>{
 if(document.querySelector('dialog[open]'))return;
 if(e.key==='Escape'&&$('.enlarged'))$('#full').click();
 if(['TEXTAREA','INPUT','SELECT'].includes(e.target.tagName))return;
 if(e.ctrlKey||e.metaKey){
  const z=e.key.toLowerCase()==='z';
  if(z||e.key.toLowerCase()==='y'){e.preventDefault();restore(z&&!e.shiftKey)}
 }
 if(e.target===art&&e.key.startsWith('Arrow')&&lastBox){
  e.preventDefault();const amount=e.shiftKey ? .04 : .007;
  const x=lastBox.x+(e.key==='ArrowLeft'?-amount:e.key==='ArrowRight'?amount:0);
  const y=lastBox.y+(e.key==='ArrowUp'?-amount:e.key==='ArrowDown'?amount:0);
  change({x:clamp(x,0,1),y:clamp(y,0,1)},'arrows');
 }
});

// Export a still at full resolution, or one full loop of the selected motion.
const box=$('#exportBox');
function gifSize(w,h){
 const scale=640/Math.max(w,h);
 return [Math.round(w*scale),Math.round(h*scale)];
}
$('#download').onclick=()=>{
 if(previewFrame)refresh();
 const [w,h]=sizes[state.ratio];
 $('#resolution').textContent=$('#jpegResolution').textContent=w+' × '+h;
 $('[data-format=gif]').disabled=!canGif();
 $('#gifHint').textContent=canGif()?gifSize(w,h).join(' × ')+' • '+(state.actor?state.seconds:state.speed)+' ثانية':'اختر حركة للنص أولًا';
 $('#filmInfo').textContent=total()+' ثانية · '+w+' × '+h+(track?' · مع الصوت':' · بدون صوت');
 $('#exportStatus').hidden=true;box.showModal();
};
box.oncancel=e=>{if(exporting)e.preventDefault()};
function saveBlob(blob,ext){
 if(!blob)throw new Error('Encoding failed');
 const url=URL.createObjectURL(blob),a=document.createElement('a');
 a.download='adil-abusafa.'+ext;a.href=url;document.body.append(a);a.click();a.remove();
 setTimeout(()=>URL.revokeObjectURL(url),60000);
}
async function exportDesign(format){
 if(exporting)return;
 exporting=true;cancelAnimationFrame(frame);
 const status=$('#exportStatus');status.hidden=false;status.textContent='جارٍ تجهيز الملف…';
 const s={...state},[w,h]=sizes[s.ratio];
 all('#exportBox button').forEach(b=>b.disabled=true);
 try{
  await document.fonts.ready;
  const canvas=document.createElement('canvas');
  [canvas.width,canvas.height]=format==='gif'?gifSize(w,h):[w,h];
  const c=canvas.getContext('2d',{willReadFrequently:format==='gif',alpha:false});
  let blob;
  if(format==='mp4'){blob=await movie(canvas,c,status)}else if(format==='gif'){
   const {width,height}=canvas,bg=background(s,width,height);
   const duration=s.actor?s.seconds:s.speed,frames=Math.round(20*duration);
   blob=await window.encodeGif({width,height,frames,delay:1000*duration/frames,
    render(i){
     c.drawImage(bg,0,0);drawTitle(c,s,width,height,i/frames);
     return c.getImageData(0,0,width,height).data;
    },
    onProgress(p){status.textContent='جارٍ تجهيز الحركة… '+Math.round(100*p)+'%'}
   });
  }else{
   c.drawImage(background(s,w,h),0,0);avatar(c,s.actor,w,h,moment);drawTitle(c,s,w,h);
   blob=await new Promise(resolve=>canvas.toBlob(resolve,format==='png'?'image/png':'image/jpeg',+$('#quality').value));
  }
  saveBlob(blob,format);box.close();message('تم تجهيز التصميم للتنزيل');
 }catch(error){status.textContent=error.message==='audio unavailable'?'هذا المتصفح لا يدعم ترميز الصوت. جرّب إصدارًا حديثًا من Chrome أو Edge.':format==='mp4'?'تعذّر ترميز MP4. جرّب Chrome حديثًا على الكمبيوتر عبر HTTPS أو خفّض معدل الإطارات.':'تعذّر تجهيز الملف. حاول مرة أخرى.';console.error(error)}
 finally{
  all('#exportBox button').forEach(b=>b.disabled=false);
  $('[data-format=gif]').disabled=!canGif();exporting=false;redraw();
 }
}
all('[data-format]').forEach(b=>b.onclick=()=>exportDesign(b.dataset.format));

async function init(){
 const pics=Object.entries(assets).map(async([id,url])=>images.set(id,await decode(url)));
 const fonts=['800 90px Alexandria','400 90px Alexandria','800 90px Cairo','900 90px Tajawal','400 90px Tajawal','700 90px Naskh','400 90px Naskh'];
 const results=await Promise.allSettled([...pics,...fonts.map(f=>document.fonts.load(f,'حول أفكارك إلى إبداع'))]);
 if(results.some(r=>r.status==='rejected'))message('لم يتم تحميل بعض الملفات. أعد فتح الصفحة.');
 cache=null;refresh();renderThumbs();
}
function addSliders(target,fields){
 for(const [key,label,min,max] of fields){
  $('#'+target).insertAdjacentHTML('beforeend','<div class="field"><label for="'+key+'">'+label+'<output for="'+key+'"></output></label><input type="range" id="'+key+'" min="'+min+'" max="'+max+'"></div>');
 }
}
function grade(c,s,w,h){
 if(gradeKeys.slice(0,-1).some(k=>s[k])){
  const data=c.getImageData(0,0,w,h),d=data.data,gain=2**(s.exposure/50);
  const lut=Array.from({length:256},(_,i)=>{
   const x=i/255,y=1-x;
   return (s.lights*x*x*y+s.shades*y*y*x)*3+s.whites*x**5+s.blacks*y**5;
  });
  for(let i=0;i<d.length;i+=4){
   const a=d[i],b=d[i+1],f=d[i+2],l=(a*54+b*183+f*19)>>8;
   const v=s.vibrance*.01*(1-(Math.max(a,b,f)-Math.min(a,b,f))/255),q=lut[l];
   d[i]=a*gain+q+s.temp*.48+(a-l)*v;
   d[i+1]=b*gain+q-s.tint*.45+(b-l)*v;
   d[i+2]=f*gain+q-s.temp*.48+(f-l)*v;
  }
  c.putImageData(data,0,0);
 }
 if(s.vignette){
  c.save();c.scale(w,h);
  const g=c.createRadialGradient(.5,.5,.18,.5,.5,.72);
  g.addColorStop(0,'transparent');g.addColorStop(1,'rgba(0,0,0,'+s.vignette/100+')');
  c.fillStyle=g;c.fillRect(0,0,1,1);c.restore();
 }
}
const textKeys='text font size color x y align bold italic underline shadow flourish opacity angle stroke motion'.split(' ');
function texts(s){
 const arr=s.layers.slice();
 arr.splice(s.active,0,Object.fromEntries(textKeys.map(k=>[k,s[k]])));
 return arr;
}
function drawTitle(c,s,w,h,phase=null){
 let selected;
 texts(s).forEach((layer,i)=>{
  const pos=drawSingle(c,layer,w,h,phase);
  if(i===s.active)selected=pos;
 });
 return selected;
}
function activate(arr,active){
 const [layer]=arr.splice(active,1);
 change({...layer,layers:arr,active});
}
$('#addText').onclick=()=>{
 const arr=texts(state);
 arr.push({...arr[state.active],text:'نص جديد',size:38,y:.68,flourish:false,motion:'none',opacity:100});
 activate(arr,arr.length-1);input.select();
};
$('#removeText').onclick=()=>{
 const arr=texts(state);arr.splice(state.active,1);
 if(arr.length)activate(arr,0);else change({text:''});
};
const gate=$('#gate');
$('#poster').style.setProperty('--cover','url('+assets.lake+')');
let pro=false;
function plan(value){
 pro=value;$('#pro').textContent=value?'✦ Pro':'✦ ترقية إلى Pro';
 $('#upgrade').textContent=value?'العودة للخطة المجانية':'تفعيل Pro مجانًا';
 $('#fps').lastElementChild.disabled=!value;if(!value)$('#fps').value='30';
}
function access(name){
 $('#account').textContent=name;$('#person').textContent=name+' · حساب تجريبي';
 message(name==='ضيف'?'أهلًا فيك في استوديو عادل أبوصفا ✦':'أهلًا فيك يا '+name+' ✦');gate.hidden=true;document.querySelector('main').inert=$('header').inert=false;
}
function enter(name){
 try{if($('#remember').checked&&name!=='ضيف')localStorage.setItem('adil.display',name);else localStorage.removeItem('adil.display')}catch{}
 access(name);
}
$('#login').onsubmit=e=>{e.preventDefault();enter($('#nickname').value.trim()||'ضيف')};
$('#guest').onclick=()=>enter('ضيف');
$('#account').onclick=()=>$('#profile').showModal();
$('#logout').onclick=()=>{
 if(!confirm('سيتم إغلاق المشروع. هل حفظت التعديلات التي تريد الاحتفاظ بها؟'))return;
 try{localStorage.removeItem('adil.display')}catch{}
 location.reload();
};
$('#pro').onclick=()=>$('#plans').showModal();
$('#upgrade').onclick=()=>{plan(!pro);$('#plans').close();message(pro?'تم تفعيل Pro للتجربة':'تم تفعيل الخطة المجانية')};
plan(false);
$('main').inert=$('header').inert=true;
try{const name=localStorage.getItem('adil.display');if(name)access(name)}catch{}
const sequence=()=>scenes.map((scene,i)=>i===current?state:scene.state);
const total=()=>sequence().reduce((n,s)=>n+s.seconds,0);
for(let i=1;i<=15;i++)$('#seconds').add(new Option(i+' ث',i));
$('#seconds').onchange=e=>change({seconds:+e.target.value});
function stash(){scenes[current]={state:{...state},baseline:{...baseline}}}
function switchTo(i){
 ++uploadId;
 const ratio=state.ratio;current=i;moment=0;
 state={...scenes[i].state,ratio};baseline={...scenes[i].baseline,ratio};
 scenes[i]=null;paused=true;refresh();
}
$('#addScene').onclick=()=>{
 if(scenes.length>=(pro?30:10)){if(!pro)$('#pro').click();else message('وصلت إلى 30 مشهدًا');return}
 pushUndo();stash();scenes.splice(++current,0,null);baseline={...state};refresh();
 $('#strip').children[current].scrollIntoView({block:'nearest',inline:'nearest'});
};
$('#removeScene').onclick=()=>{
 if(scenes.length<2)return;
 pushUndo();scenes.splice(current,1);switchTo(Math.min(current,scenes.length-1));
};
function move(by){
 pushUndo();scenes.splice(current,1);current+=by;scenes.splice(current,0,null);refresh();
}
$('#earlier').onclick=()=>move(-1);$('#later').onclick=()=>move(1);
// Normalized keyframes keep poses aligned when a scene changes duration.
let moment=0, movingActor=null;
const neutral={x:32,y:53,zoom:90,turn:0,head:0,a:14,b:-14,c:6,d:-6,el:0,er:0,kl:0,kr:0};
const looks=[['آدم','#3476ea','#f3b989','#281c22'],['سامي','#e15936','#b9774d','#201822'],['نور','#0c9286','#ffd0a6','#643927']];
const props=[['zoom','الحجم',20,180],['turn','الدوران',-180,180],['head','الرأس',-55,55],['a','الذراع ١',-180,180],['el','المرفق ١',-145,145],['b','الذراع ٢',-180,180],['er','المرفق ٢',-145,145],['c','الساق ١',-115,115],['kl','الركبة ١',-130,130],['d','الساق ٢',-115,115],['kr','الركبة ٢',-130,130],['x','أفقي',0,100],['y','عمودي',0,100]];
function pose(actor,t){
 const keys=actor.keys,right=keys.findIndex(k=>k.t>=t);
 if(right<=0)return keys[right===0?0:keys.length-1];
 const l=keys[right-1],r=keys[right],u=(t-l.t)/(r.t-l.t),f=u*u*(3-2*u);
 return Object.fromEntries(Object.keys(neutral).map(k=>[k,l[k]+(r[k]-l[k])*f]));
}
function avatar(c,actor,w,h,t){
 if(!actor)return;
 const p=pose(actor,t),scale=Math.min(w,h)/310*p.zoom/100,rad=Math.PI/180;
 c.save();c.translate(w*p.x/100,h*p.y/100);c.scale(scale,scale);c.rotate(p.turn*rad);
 const {suit,skin,style}=actor,hair=looks[style][3],ink='#141b30',white='#fff9ed';
 function oval(x,y,a,b,color){c.fillStyle=color;c.beginPath();c.ellipse(x,y,a,b,0,0,Math.PI*2);c.fill()}
 function rect(x,y,a,b,r,color){c.fillStyle=color;c.beginPath();c.roundRect(x,y,a,b,r);c.fill()}
 function line(x,y,X,Y,width,color){c.strokeStyle=color;c.lineWidth=width;c.lineCap='round';c.beginPath();c.moveTo(x,y);c.lineTo(X,Y);c.stroke()}
 function limb(side,leg,angle,bend){
  c.save();c.translate(side*(leg?14:30),leg?34:-19);c.rotate(rad*angle);
  const len=leg?38:31,color=leg?'#222f49':suit;
  line(0,0,0,len,leg?23:19,color);c.translate(0,len);c.rotate(rad*bend);
  line(0,0,0,len-4,leg?20:17,leg?'#2c3f5d':color);
  if(leg){c.scale(side,1);rect(-10,len-9,34,17,8,ink);rect(-10,len+2,34,6,3,white);line(4,len-7,8,len-3,3,suit)}
  else{line(-6,len-7,6,len-7,5,white);oval(0,len+4,9,11,skin);oval(-side*7,len,4,6,skin)}
  c.restore()
 }
 limb(-1,true,p.c,p.kl);limb(1,true,p.d,p.kr);
 limb(-1,false,p.a,p.el);limb(1,false,p.b,p.er);
 rect(-33,-36,66,80,21,suit);rect(-31,33,62,11,5,'#12193044');rect(-21,9,42,19,8,'#10183133');
 line(-12,-26,-9,-3,3,white);line(12,-26,9,-7,3,white);
 oval(0,-32,17,11,skin);c.translate(0,-42);c.rotate(p.head*rad);
 oval(0,-40,49,48,hair);
 for(const s of [-1,1])oval(s*44,-28,9,11,skin);
 rect(-44,-78,88,83,34,skin);
 for(const s of [-1,1]){
  oval(28*s,-20,8,4,'#e66a614d');oval(s*17,-34,5,7,ink);oval(s*17+1,-37,1.9,2,white);
  line(s*12,-48,s*23,-49,4,hair);
  if(style===2){c.strokeStyle=ink;c.lineWidth=3;c.beginPath();c.arc(s*19,-33,16,0,Math.PI*2);c.stroke()}
 }
 if(style===2)line(-3,-34,3,-34,3,ink);
 if(actor.mood==='wow')oval(0,-12,6,8,ink);
 else if(actor.mood==='calm')line(-6,-12,6,-12,3,ink);
 else{c.beginPath();c.moveTo(-12,-16);c.quadraticCurveTo(0,3,12,-16);c.fillStyle=ink;c.fill();line(-6,-14,6,-14,3,white)}
 if(style===1){rect(-48,-91,96,34,16,suit);rect(-25,-66,87,12,6,'#ad372c');oval(0,-80,7,7,white)}
 else if(style===2){for(let i=-3;i<=3;i++)oval(i*13,-79+i*i*1.6,15,15,hair)}
 else{oval(-12,-78,36,19,hair);oval(25,-74,21,15,hair);oval(-40,-63,7,18,hair);oval(39,-64,8,15,hair);oval(-13,-85,19,4,'#ffffff20')}
 c.restore();
}
function actorUI(){
 const a=state.actor;$('#puppet').hidden=!a;$('#actorTip').hidden=!!a;
 all('#cast button').forEach((b,i)=>mark(b,a?.style===i));
 if(!a)return;
 const p=pose(a,moment);
 $('#keyPos').value=moment;$('#keyTime').textContent=(moment*state.seconds/100).toFixed(2)+' s';
 $('#keys').replaceChildren();
 for(const k of a.keys){
  const b=button($('#keys'),'وضعية '+k.t+'%','◆ '+(k.t*state.seconds/100).toFixed(2)+'s',()=>atPose(k.t));mark(b,k.t===moment);
 }
 $('#delKey').disabled=a.keys.length<2||!a.keys.some(k=>k.t===moment);
 for(const k of ['suit','skin','mood'])$('#'+k).value=a[k];
 for(const [key] of props){$('#bone'+key).value=Math.round(p[key]);$('#val'+key).textContent=Math.round(p[key])+(['x','y','zoom'].includes(key)?'%':'°')}
}
function atPose(t){
 stopFilm();paused=true;cancelAnimationFrame(frame);moment=t;actorUI();
 position(sequence().slice(0,current).reduce((n,s)=>n+s.seconds,0)+t*state.seconds/100);
 render(ctx,state,art.width,art.height,t*state.seconds/100);
}
function putPose(fields,group){
 const a=state.actor;
 const key={...pose(a,moment),...fields,t:moment};
 const keys=a.keys.filter(k=>k.t!==moment).concat(key).sort((l,r)=>l.t-r.t);
 change({actor:{...a,keys}},group);atPose(moment);
}
looks.forEach(([name,suit,skin],style)=>{
 const a={style,suit,skin,mood:'happy',keys:[{...neutral,t:0}]};
 const b=button($('#cast'),name,'<canvas width="172" height="182"></canvas>'+name,()=>{
  const keys=state.actor?.keys||a.keys;paused=true;change({actor:{...a,keys}});atPose(moment);
 });
 avatar(b.firstChild.getContext('2d'),{...a,keys:[{...neutral,t:0,x:50,y:52,zoom:110}]},172,182,0);
});
for(const [key,label,min,max] of props){
 const el=document.createElement('label');el.innerHTML=label+'<input class="audioControl" type="range" id="bone'+key+'" min="'+min+'" max="'+max+'"><bdi id="val'+key+'"></bdi>';$('#bones').append(el);
 el.querySelector('input').oninput=e=>putPose({[key]:+e.target.value},'joint'+key);
}
for(const k of ['suit','skin','mood'])$('#'+k).oninput=e=>{change({actor:{...state.actor,[k]:e.target.value}},k);atPose(moment)};
$('#keyPos').oninput=e=>atPose(+e.target.value);
$('#addKey').onclick=()=>putPose({});
$('#delKey').onclick=()=>{change({actor:{...state.actor,keys:state.actor.keys.filter(k=>k.t!==moment)}});atPose(moment)};
$('#deleteActor').onclick=()=>change({actor:null});
$('#quickAudio').onclick=()=>$('#soundBtn').click();
$('#quickText').onclick=()=>{tab('text');$('#addText').click();input.focus();input.select()};
$('#makeMovie').onclick=()=>{tab('actor');if(!state.actor)$('#cast button').click();else atPose(moment);if(innerWidth<=820)$('#actorPane').scrollIntoView({block:'nearest'})};
all('[data-act]').forEach(b=>b.onclick=()=>{
 const act=b.dataset.act,base={...neutral,...pose(state.actor,0)},keys=[];
 for(let i=0;i<=8;i++){
  const t=Math.round(i*12.5),v=i%2?1:-1;
  let patch={};
  if(act==='wave')patch={b:-111,er:-43+v*28,head:v*6};
  if(act==='run')patch={x:16+i*8.5,c:24*v,d:-24*v,a:-31*v,b:31*v,kl:v>0?26:0,kr:v<0?26:0,y:base.y-2*v};
  if(act==='jump')patch={y:Math.max(5,base.y-(i%2)*24),a:i%2?142:18,b:i%2?-142:-18,kl:i%2?30:0,kr:i%2?-30:0};
  if(act==='still'&&i)break;
  keys.push({...base,...patch,t});
 }
 moment=0;change({actor:{...state.actor,keys}});atPose(0);
});

// Audio clips are decoded once at the export sample rate, locally.
const rate=48000, mixer=$('#mixer'), seek=$('#seek');
let track=null, speaker=null, playing=null, revision=0, waveKey='',cursor=0;
const tuneNames=['نسيم','نبض','مدار'];
function synth(k){
 const beat=[.75,.48,.6][k], buf=new AudioBuffer({length:Math.round(rate*16*beat),sampleRate:rate,numberOfChannels:2});
 const notes=[[57,53,60,55],[45,48,43,41],[50,46,53,48]][k];
 for(let step=0;step<32;step++){
  const root=notes[step>>3], offset=Math.round(rate*step*beat/2);
  const tone=(note,len,level,pan,kick=false)=>{
   const f=440*2**((note-69)/12),l=buf.getChannelData(0),r=buf.getChannelData(1);
   for(let j=0;j<len*rate&&offset+j<buf.length;j++){
    const t=j/rate,env=Math.min(1,t*120)*Math.exp(-4*t/len)*Math.min(1,(buf.length-offset-j)/1800);
    const a=2*Math.PI*(t*f+(kick?2*(1-Math.exp(-t*35)):0));
    const v=level*env*(Math.sin(a)+.16*Math.sin(2*a));
    l[offset+j]+=v*(1-pan);r[offset+j]+=v*(1+pan);
   }
  };
  if(step%8===0)for(const n of [0,step===0||step===24?3:4,7])tone(root+n,beat*5,.11,0);
  if(step%2===0||k===1)tone(root+[12,19,24,19,14,19,24,26][step%8],beat*1.8,.13,step%4?.3:-.3);
  if(k&&step%(k===1?2:4)===0)tone(33,.32,.33,0,true);
 }
 return buf;
}
async function unpack(data){
 if(!data)return null;
 const buffer=data.file?await new OfflineAudioContext(2,1,rate).decodeAudioData(await data.file.arrayBuffer()):synth(data.beat);
 return {...data,buffer};
}
function setting(){
 if(!track)return null;
 const {buffer,...data}=track;return data;
}
function segment(){
 const start=Math.round(track.delay*rate),skip=Math.round(track.trim*rate),length=track.buffer.length-skip;
 const end=Math.min(total()*rate,start+(track.repeatSound?Infinity:length));
 return {start,skip,length,end,fade:track.fadeSound?Math.min(rate*.65,(end-start)/2):0};
}
function fillSound(left,right,base){
 const {start,skip,length,end,fade}=segment(),b=track.buffer,L=b.getChannelData(0),R=b.getChannelData(Math.min(1,b.numberOfChannels-1));
 for(let i=Math.max(0,start-base);i<left.length&&i+base<end;i++){
  const t=base+i-start,j=skip+t%length,g=track.vol/100*(fade?Math.min(1,t/fade,(end-i-base)/fade):1);
  left[i]=clamp(L[j]*g,-1,1);right[i]=clamp(R[j]*g,-1,1);
 }
}
function silence(){
 if(playing){playing.onended=null;playing.stop();playing.disconnect();playing=null}
 $('#listen').textContent='▶ استماع';
}
function hear(at=0){
 silence();if(!track)return;
 speaker??=new AudioContext({sampleRate:rate});speaker.resume();
 const base=Math.floor(at*rate),count=total()*rate-base;
 if(count<=0)return;
 const b=speaker.createBuffer(2,count,rate);
 fillSound(b.getChannelData(0),b.getChannelData(1),base);
 playing=speaker.createBufferSource();playing.buffer=b;playing.connect(speaker.destination);
 playing.onended=()=>{playing=null;$('#listen').textContent='▶ استماع'};
 playing.start();
}
function position(t){
 cursor=t;seek.value=t;$('#needle').style.left=(100*t/total())+'%';
 $('#clock').textContent=[Math.floor(t/60),Math.floor(t%60)].map(v=>('0'+v).slice(-2)).join(':')+'.'+Math.floor(t*10)%10;
}
function waves(){
 const key=[revision,total(),track?.vol,track?.trim,track?.delay,track?.repeatSound,track?.fadeSound].join('/');
 if(key===waveKey)return;waveKey=key;
 const small=$('#wave'),big=$('#bigwave'),g=big.getContext('2d'),c=small.getContext('2d');
 g.clearRect(0,0,960,120);c.clearRect(0,0,960,60);
 g.fillStyle='#3e5261';
 for(let x=0;x<960;x+=12)g.fillRect(x,58,4,4);
 if(track){
  const {start,skip,length,end,fade}=segment(),a=track.buffer.getChannelData(0),step=total()*rate/240;
  const grad=g.createLinearGradient(0,0,960,0);grad.addColorStop(0,'#4bdac2');grad.addColorStop(1,'#7faaff');g.fillStyle=grad;
  for(let x=0;x<240;x++){
   let peak=0;
   for(let i=0;i<80;i++){
    const t=Math.floor((x+i/80)*step);
    if(t>=start&&t<end)peak=Math.max(peak,Math.abs(a[skip+(t-start)%length])*(fade?Math.min(1,(t-start)/fade,(end-t)/fade):1));
   }
   const h=Math.min(57,peak*track.vol*1.5);g.fillRect(x*4,60-h,3,h*2);
  }
 }
 c.drawImage(big,0,0,960,60);let t=0;c.fillStyle='#9abddd80';
 for(const s of sequence()){c.fillRect(960*t/total(),0,2,14);t+=s.seconds}
}
function soundUI(){
 $('#controls').hidden=!track;
 $('#soundBtn span').textContent=track?'تعديل الصوت':'إضافة صوت';
 $('#soundInfo').textContent=track?(track.file?.name||tuneNames[track.beat])+' · '+track.buffer.duration.toFixed(1)+' ث':'الصوت ينحفظ مع المشروع ويُصدّر مع فيديو MP4.';
 all('[data-beat]').forEach(b=>mark(b,track?.beat===+b.dataset.beat));
 if(track){
  $('#trim').max=Math.max(0,track.buffer.duration-.05);$('#delay').max=total()-.05;
  if(track.delay>+$('#delay').max)track={...track,delay:+$('#delay').max};
  for(const key of ['vol','trim','delay']){
   $('#'+key).value=track[key];$('#'+key+'Val').textContent=key==='vol'?track.vol+'%':track[key].toFixed(2)+' s';
  }
  for(const key of ['repeatSound','fadeSound'])$('#'+key).checked=track[key];
 }
 seek.max=total();waveKey='';waves();
}
function installSound(value){
 silence();revision++;track=value;soundUI();
}
async function choose(source){
 const id=++revision;
 $('#soundInfo').textContent='جارٍ تجهيز المقطع…';
 try{
  const clip=await unpack({vol:85,trim:0,delay:0,repeatSound:!source.file,fadeSound:true,...source});
  if(id===revision){pushUndo();installSound(clip)}
 }catch{if(id===revision)$('#soundInfo').textContent='تعذّر قراءة الملف. جرّب MP3 أو WAV.'}
}
$('#soundBtn').onclick=()=>{refresh();soundUI();mixer.showModal()};
mixer.onclose=()=>{silence();revision++;batch=null};
$('#browse').onclick=()=>$('#soundFile').click();
$('#soundFile').onchange=e=>{const file=e.target.files[0];if(file)choose({file});e.target.value=''};
all('[data-beat]').forEach(b=>b.onclick=()=>choose({beat:+b.dataset.beat}));
$('#listen').onclick=()=>{if(playing)silence();else{hear();$('#listen').textContent='■ إيقاف'}};
$('#removeSound').onclick=()=>{pushUndo();installSound(null)};
for(const k of ['vol','trim','delay','repeatSound','fadeSound']){
 const el=$('#'+k);
 el.oninput=()=>{silence();pushUndo('sound'+k);track={...track,[k]:el.type==='checkbox'?el.checked:+el.value};soundUI()};
}
async function soundCodec(){
 if(!track)return null;
 if(window.AudioEncoder)for(const codec of ['mp4a.40.2','opus']){
  const config={codec,sampleRate:rate,numberOfChannels:2,bitrate:160000};
  if((await AudioEncoder.isConfigSupported(config)).supported)return config;
 }
 throw Error('audio unavailable');
}
async function encodeSound(mux,config,status){
 let problem;
 const enc=new AudioEncoder({output:(chunk,meta)=>{try{mux.addAudioChunk(chunk,meta)}catch(e){problem=e}},error:e=>problem=e});
 try{
  enc.configure(config);const size=config.codec==='opus'?960:1024;
  for(let i=0;i<total()*rate;i+=size){
   while(!problem&&enc.encodeQueueSize>32)await new Promise(resolve=>setTimeout(resolve,4));
   if(problem)throw problem;
   const data=new Float32Array(size*2);fillSound(data.subarray(0,size),data.subarray(size),i);
   const audio=new AudioData({format:'f32-planar',sampleRate:rate,numberOfFrames:size,numberOfChannels:2,timestamp:Math.round(i*1e6/rate),data});
   try{enc.encode(audio)}finally{audio.close()}
   if(i%(size*50)===0)status.textContent='تجهيز الصوت · '+Math.floor(i*100/(total()*rate))+'%';
  }
  await enc.flush();if(problem)throw problem;
 }finally{if(enc.state!=='closed')enc.close()}
}

$('#camera').onchange=e=>change({camera:e.target.value});
function render(c,s,w,h,t){
 const u=clamp(t/s.seconds,0,1),p=u*u*(3-2*u);
 const z=s.camera==='in'?1+.16*p:s.camera==='out'?1.16-.16*p:s.camera==='pan'?1.2:1;
 c.drawImage(background(s,w,h),w*(1-z)*(s.camera==='pan'?p:.5),h*(1-z)/2,w*z,h*z);
 avatar(c,s.actor,w,h,u*100);drawTitle(c,s,w,h,t==null?null:(t/s.speed)%1);
}
let previewFrame=0;
function stopFilm(){
 if(!previewFrame)return;
 silence();cancelAnimationFrame(previewFrame);previewFrame=0;$('#preview').textContent='▶ معاينة';
}
function displayTime(list,t){
 position(t);
 let i=0;
 while(i<list.length-1&&t>=list[i].seconds)t-=list[i++].seconds;
 render(ctx,list[i],art.width,art.height,t);
 [...$('#strip').children].forEach((b,k)=>mark(b,k===i));
 return i;
}
seek.oninput=()=>{
 const t=+seek.value;stopFilm();paused=true;cancelAnimationFrame(frame);
 const list=sequence(),i=displayTime(list,t);
 if(i!==current){stash();switchTo(i);displayTime(list,t)}
 moment=Math.round(100*(t-list.slice(0,i).reduce((n,s)=>n+s.seconds,0))/state.seconds);actorUI();
};
$('#preview').onclick=()=>{
 if(previewFrame){stopFilm();seek.oninput();$('#preview').textContent='▶ متابعة';return}
 const at=cursor>=total()||moment===100&&state.actor?0:cursor;
 paused=true;refresh();$('#preview').textContent='Ⅱ إيقاف';
 const list=sequence();hear(at);
 const start=performance.now();
 function tick(now){
  const t=at+(now-start)/1000;
  if(t>=total()){refresh();return}
  displayTime(list,t);previewFrame=requestAnimationFrame(tick);
 }
 tick(start);
};
function syncStudio(){
 actorUI();
 stopFilm();$('#preview').textContent='▶ معاينة';
 $('#camera').value=state.camera||'';
 if(+seek.max!==total())soundUI();
 position(0);waves();
 $('#seconds').value=state.seconds;
 $('#duration').textContent=total()+' s';
 $('#removeScene').disabled=scenes.length===1;
 $('#earlier').disabled=current===0;$('#later').disabled=current===scenes.length-1;
 const layers=$('#layers');layers.replaceChildren();
 texts(state).forEach((layer,i)=>{
  const b=document.createElement('button');b.textContent=(i+1)+' · '+(layer.text||'فارغة');
  mark(b,i===state.active);b.onclick=()=>activate(texts(state),i);layers.append(b);
 });
 const strip=$('#strip'),pos=strip.scrollLeft;
 while(strip.children.length>scenes.length)strip.lastChild.remove();
 sequence().forEach((s,i)=>{
  let b=strip.children[i];
  if(!b){b=document.createElement('button');b.innerHTML='<canvas></canvas><span></span>';strip.append(b)}
  mark(b,i===current);b.title='مشهد '+(i+1);
  b.onclick=()=>{if(i!==current){pushUndo();stash();switchTo(i)}};
  b.lastChild.textContent=(i+1)+' / '+s.seconds+'s';
  const sig=JSON.stringify(s)+state.ratio+images.size;
  if(sig!==b.sig){
   b.sig=sig;const cv=b.firstChild,[w,h]=sizes[state.ratio];cv.width=192;cv.height=Math.round(192*h/w);
   const c=cv.getContext('2d');drawBackground(c,s,cv.width,cv.height);grade(c,s,cv.width,cv.height);avatar(c,s.actor,cv.width,cv.height,0);drawTitle(c,s,cv.width,cv.height);
  }
 });
 strip.scrollLeft=pos;
}
async function movie(canvas,c,status){
 const {width,height}=canvas,fps=+$('#fps').value;
 let config,codec;
 for(const [id,name] of [['avc1.4200'+(fps>30?'2a':'28'),'avc'],['vp09.00.41.08','vp9']]){
  const cfg={codec:id,width,height,bitrate:fps>30?14000000:8500000,framerate:fps,latencyMode:'realtime'};
  if(name==='avc')cfg.avc={format:'avc'};
  if((await VideoEncoder.isConfigSupported(cfg)).supported){config=cfg;codec=name;break}
 }
 if(!config)throw Error('No compatible encoder');
 const target=new Mp4Muxer.ArrayBufferTarget();
 const ac=await soundCodec();
 const mux=new Mp4Muxer.Muxer({target,...(ac?{audio:{codec:ac.codec==='opus'?'opus':'aac',sampleRate:rate,numberOfChannels:2},firstTimestampBehavior:'offset'}:{}),video:{codec,width,height,frameRate:fps},fastStart:'in-memory'});
 let error,n=0;
 const encoder=new VideoEncoder({output:(chunk,meta)=>{try{mux.addVideoChunk(chunk,meta)}catch(e){error=e}},error:e=>error=e});
 try{
  if(ac)await encodeSound(mux,ac,status);
  encoder.configure(config);
  const count=total()*fps,stamp=i=>Math.round(i*1000000/fps);
  for(const scene of sequence()){
   for(let i=0;i<scene.seconds*fps;i++,n++){
    while(!error&&encoder.encodeQueueSize>4)await new Promise(r=>setTimeout(r,5));
    if(error)throw error;
    render(c,scene,width,height,i/fps);
    const f=new VideoFrame(canvas,{timestamp:stamp(n),duration:stamp(n+1)-stamp(n)});
    try{encoder.encode(f,{keyFrame:i%(fps*2)===0})}finally{f.close()}
    if(n%6===0){status.textContent='تصدير MP4 · '+Math.floor(n/count*100)+'%';await new Promise(r=>setTimeout(r,0))}
   }
  }
  await encoder.flush();if(error)throw error;
  mux.finalize();return new Blob([target.buffer],{type:'video/mp4'});
 }finally{if(encoder.state!=='closed')encoder.close()}
}

function database(){
 return new Promise((resolve,reject)=>{
  const request=indexedDB.open('adil.projects',1);
  request.onupgradeneeded=()=>request.result.createObjectStore('drafts',{autoIncrement:true});
  request.onsuccess=()=>resolve(request.result);
  request.onerror=()=>reject(request.error);
 });
}
async function draftRequest(method,...args){
 const db=await database();
 return new Promise((resolve,reject)=>{
  const tx=db.transaction('drafts',method==='get'||method==='getAllKeys'?'readonly':'readwrite');
  const request=tx.objectStore('drafts')[method](...args);
  tx.oncomplete=()=>{db.close();resolve(request.result)};
  tx.onabort=()=>{db.close();reject(tx.error)};
 });
}
$('#saveProject').onclick=async()=>{
 try{
  const list=sequence().map(s=>({...s,ratio:state.ratio}));
  const photos={};
  for(const s of list)if(s.image?.startsWith('local-'))photos[s.image]=images.get(s.image).src;
  await draftRequest('add',{list,current,photos,sound:setting()},Date.now());
  message('حُفظت نسخة على الجهاز · افتحها من قائمة المشاريع');
 }catch{message('تعذّر الحفظ. تحقّق من مساحة المتصفح وصلاحياته.')}
};
async function loadDraft(id){
 try{
  const {photos,list,current:index,sound}=await draftRequest('get',id);
  const restored=await unpack(sound);const remap=new Map();
  for(const [key,url] of Object.entries(photos))remap.set(key,{name:'local-'+(++uploadId),image:await decode(url)});
  pushUndo();
  remap.forEach(({name,image})=>images.set(name,image));
  scenes=list.map(s=>{
   if(remap.has(s.image))s.image=remap.get(s.image).name;
   return {state:s,baseline:{...s}};
  });
  state={...scenes[index].state};switchTo(index);installSound(restored);
  $('#startBox').close();tab('text');
 }catch{message('تعذّر فتح المشروع')}
}
async function recent(){
 const list=$('#drafts');list.replaceChildren();
 try{
  const ids=await draftRequest('getAllKeys');
  if(!ids.length)list.textContent='لا توجد مشاريع محفوظة بعد.';
  for(const id of ids.reverse()){
   const row=document.createElement('div');row.className='row';
   const open=document.createElement('button');open.textContent=new Date(id).toLocaleString('ar-EG');open.onclick=()=>loadDraft(id);
   const del=document.createElement('button');del.textContent='حذف';
   del.onclick=async()=>{if(confirm('حذف هذه النسخة من الجهاز؟')){await draftRequest('delete',id);recent()}};
   row.append(open,del);list.append(row);
  }
 }catch{list.textContent='التخزين المحلي غير متاح'}
}
$('#fresh').onclick=()=>{recent();$('#startBox').showModal()};

init();
})();
