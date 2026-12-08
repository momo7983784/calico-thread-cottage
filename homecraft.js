'use strict';
const homeTextileCache=new Map();
function cachedHomeTextile(g,w,h,options){const key=JSON.stringify([g,w,h,options]);if(!homeTextileCache.has(key)){if(homeTextileCache.size>24)homeTextileCache.clear();const canvas=document.createElement('canvas');canvas.width=w;canvas.height=h;textileFill(canvas.getContext('2d'),g,0,0,w,h,options);homeTextileCache.set(key,canvas)}return homeTextileCache.get(key)}
function homeHem(ctx,g,x,y,w){const p=fabricPalette(g);ctx.fillStyle=p.accent;ctx.fillRect(x,y,w,3);if(g.rank!=='R'){ctx.fillStyle=p.cream;ctx.fillRect(x,y+1,w,1)}if(g.rank==='SSR'){for(let i=2;i<w-1;i+=4){ctx.fillStyle=p.cream;ctx.fillRect(x+i,y-2,2,1)}}}

function homeRecipe(r){return ['wallcloth','shortcurtain','longcurtain','sofacover'].includes(r)}
function craftBranch(r){return homeRecipe(r)?'home':sweaterTypes.includes(r)?'clothes':r==='bag'?'accessories':'basic'}
function techniqueDefs(){return [
{id:'rib',name:'细罗纹收边',branch:'basic',need:6,accept:r=>sweaterTypes.includes(r)||['hat','scarf'].includes(r)},
{id:'pearl',name:'珍珠纽扣',branch:'clothes',need:6,accept:r=>['cardigan','polo','sailor'].includes(r)},
{id:'collar',name:'小翻领',branch:'clothes',need:12,accept:r=>['crew','cable','vest','fairisle'].includes(r)},
{id:'strap',name:'编织长肩带',branch:'accessories',need:6,accept:r=>r==='bag'},
{id:'jacquard',name:'拼色织带',branch:'pattern',need:6,accept:r=>r!=='sausage'},
{id:'tassel',name:'流苏装饰边',branch:'home',need:6,accept:r=>homeRecipe(r)||r==='scarf'}]}
function normalizeHome(s){
 s.shelfSlots=Array.from({length:3},(_,i)=>typeof s.shelfSlots?.[i]==='string'?s.shelfSlots[i].slice(0,240):'');
 if(!s.studio||typeof s.studio!=='object'||Array.isArray(s.studio))s.studio={};const v=s.studio;v.wallpaper=typeof v.wallpaper==='string'&&v.wallpaper.length<200?v.wallpaper:'panel';if(!['repeat','solid','border'].includes(s.homeLayout))s.homeLayout='repeat';
 v.name=typeof v.name==='string'?v.name.slice(0,24):'我的第一组手作';v.note=typeof v.note==='string'?v.note.slice(0,50):'一针一线，都是我喜欢的样子。';v.background=['cream','sage','rose','night'].includes(v.background)?v.background:'cream';v.frame=['wood','ivory','dark'].includes(v.frame)?v.frame:'wood';v.slots=Array.isArray(v.slots)?Array.from({length:4},(_,i)=>typeof v.slots[i]==='string'?v.slots[i].slice(0,160):''):['','','',''];
 if(!s.craftBook||typeof s.craftBook!=='object'||Array.isArray(s.craftBook)){s.craftBook={xp:{basic:0,clothes:0,accessories:0,pattern:0,home:0},seen:[]};const add=(r,n,pattern)=>{if(!recipes[r]||recipes[r].giftOnly||n<1)return;const first=!s.craftBook.seen.includes(r);s.craftBook.xp[craftBranch(r)]+=Math.min(10000,n)+(first?2:0);if(first)s.craftBook.seen.push(r);if(pattern)s.craftBook.xp.pattern+=Math.min(10000,n)+(first?2:0)};for(const [id,n]of Object.entries(s.owned||{}))add(id.split('-')[0],n,false);for(const g of Object.values(s.custom||{}))add(g.r,g.count,!!g.pattern)}
 const b=s.craftBook;if(!b.xp||typeof b.xp!=='object')b.xp={};for(const k of ['basic','clothes','accessories','pattern','home'])b.xp[k]=Number.isFinite(b.xp[k])?Math.max(0,Math.min(1000000,Math.floor(b.xp[k]))):0;b.seen=Array.isArray(b.seen)?[...new Set(b.seen.filter(r=>recipes[r]&&!recipes[r].giftOnly))]:[];
 if(!techniqueDefs().some(t=>t.id===s.finishStyle&&t.accept(s.recipe)&&b.xp[t.branch]>=t.need))s.finishStyle='';
 for(const slot of ['wallTextile','curtainTextile','sofaTextile']){const g=s.equipped?.[slot];if(g&&(!homeRecipe(g.r)||!themes[g.c]||!ranks[g.rank]||(g.pattern&&!validPattern(g.pattern))))s.equipped[slot]=null}
}
function gainCraft(g){if(recipes[g.r].giftOnly)return;const b=state.craftBook,first=!b.seen.includes(g.r),points=first?3:1;b.xp[craftBranch(g.r)]+=points;if(g.pattern)b.xp.pattern+=points;if(first)b.seen.push(g.r)}
function selectedFinish(){const t=techniqueDefs().find(t=>t.id===state.finishStyle);return t&&t.accept(state.recipe)&&state.craftBook.xp[t.branch]>=t.need?t.id:''}
function finishLabel(id){return techniqueDefs().find(t=>t.id===id)?.name||''}
function renderFinishChoices(){const select=$('finishStyle');if(!select)return;const options=[['','原款细节'],...techniqueDefs().filter(t=>t.accept(state.recipe)&&state.craftBook.xp[t.branch]>=t.need).map(t=>[t.id,t.name])];const key=JSON.stringify(options);if(select.dataset.version!==key){select.replaceChildren(...options.map(([id,name])=>new Option(name,id)));select.dataset.version=key}select.value=selectedFinish();select.disabled=state.running;$('finishHint').textContent=options.length>1?'已学会的细节可自由选择，会随这件作品保存。':'完成作品积累工艺经验，可在“编织手册”查看解锁条件。'}
function textileFill(ctx,g,x,y,w,h,{folds=false,muted=false}={}){const p=effectivePattern(g),n=patternSize(p),base=fabricPalette(g).base;ctx.save();ctx.beginPath();ctx.rect(x,y,w,h);ctx.clip();ctx.fillStyle=base;ctx.fillRect(x,y,w,h);const repeat=homeRecipe(g.r)?(g.homeLayout||'repeat')==='repeat':g.pattern?.mode==='repeat'||!centeredPattern(p);if(g.homeLayout==='solid'){}else if(g.homeLayout==='border'){for(let xx=x;xx<x+w;xx+=16)paintWholeMotif(ctx,p,xx,y+h-20,2)}else if(repeat){ctx.globalAlpha=muted?.32:1;for(let yy=y;yy<y+h;yy+=16)for(let xx=x;xx<x+w;xx+=16)paintWholeMotif(ctx,p,xx,yy,2);ctx.globalAlpha=1}else{const size=Math.min(32,w-4,h-4);paintWholeMotif(ctx,p,x+(w-size)/2,y+(h-size)/2,size/8)}if(muted){ctx.fillStyle='#fff4df33';ctx.fillRect(x,y,w,h)}if(folds)for(let xx=x;xx<x+w;xx+=8){ctx.fillStyle='#3b302b28';ctx.fillRect(xx,y,2,h);ctx.fillStyle='#fff2dd40';ctx.fillRect(xx+3,y,1,h)}ctx.restore()}
function homeArt(canvas,g,fraction=1){canvas.width=96;canvas.height=96;const c=canvas.getContext('2d'),p=fabricPalette(g);c.clearRect(0,0,96,96);c.save();c.beginPath();c.rect(0,(1-fraction)*96,96,fraction*96);c.clip();if(g.r==='sofacover'){c.save();c.imageSmoothingEnabled=false;c.scale(.72,.72);c.translate(-260,-184);drawSofaCover(c,g);c.restore()}else if(g.r==='wallcloth'){textileFill(c,g,12,10,72,75,{muted:true});c.fillStyle=p.accent;c.fillRect(12,79,72,6);c.fillStyle=p.cream;c.fillRect(12,78,72,1)}else{c.fillStyle='#72543c';c.fillRect(8,10,80,3);const h=g.r==='shortcurtain'?38:66;for(const x of [12,54]){textileFill(c,g,x,14,30,h,{folds:true});c.fillStyle=p.accent;c.fillRect(x,14+h-4,30,4);if(g.r==='longcurtain'){c.fillStyle=p.cream;c.fillRect(x+1,43,28,3)}}}if(g.r==='sofacover'){}else if(g.r==='wallcloth')homeHem(c,g,12,81,72);else for(const x of [12,54])homeHem(c,g,x,g.r==='shortcurtain'?49:77,30);if(g.r!=='sofacover')craftFinishDetails(c,g);c.restore()}
function craftFinishDetails(ctx,g){if(!g.finishStyle)return;ctx.save();if(!homeRecipe(g.r)&&g.finishStyle!=='tassel'){const unit=sweaterTypes.includes(g.r)?4:6;ctx.beginPath();for(let y=0;y<96/unit;y++)for(let x=0;x<96/unit;x++)if(sweaterTypes.includes(g.r)?sweaterMask(g.r,x,y):silhouettes[g.r]?.[y]?.[x]==='X')ctx.rect(x*unit,y*unit,unit,unit);ctx.clip()}const p=fabricPalette(g),f=(x,y,w,h,c)=>{ctx.fillStyle=c;ctx.fillRect(x,y,w,h)};switch(g.finishStyle){case 'rib':{const [left,right,y]=g.r==='hat'?[16,80,63]:g.r==='scarf'?[38,58,73]:[29,68,79];for(let x=left;x<right;x+=3)f(x,y,1,4,p.cream);break}case 'pearl':for(const y of [43,53,63,73]){f(47,y,3,3,p.cream);f(48,y,1,1,'#ffffff')}break;case 'collar':for(let i=0;i<4;i++){f(31+i*3,22+i*2,6,4,p.accent);f(59-i*3,22+i*2,6,4,p.accent);f(32+i*3,22+i*2,4,1,p.cream);f(60-i*3,22+i*2,4,1,p.cream)}break;case 'strap':for(let i=0;i<27;i++){f(18+i*2,19+i*2,2,3,i%2?p.accent:p.cream)}break;case 'jacquard':{const y=homeRecipe(g.r)?(g.r==='shortcurtain'?48:78):74;for(let x=26;x<71;x+=4){f(x,y,2,2,p.accent);f(x+2,y+2,2,2,p.cream)}break}case 'tassel':{const y=g.r==='shortcurtain'?52:g.r==='longcurtain'?80:85;for(let x=14;x<83;x+=5){if(g.r==='longcurtain'||g.r==='shortcurtain'){if(x>42&&x<54)continue}f(x,y,1,5,p.accent)}break}}ctx.restore()}
function finishWorn(g,bunny=false){if(!g?.finishStyle)return;const p=fabricPalette(g),y=bunny?-12:-20;switch(g.finishStyle){case 'pearl':for(let i=0;i<3;i++)box(-3,y+3+i*3,1,1,p.cream);break;case 'collar':for(let i=0;i<3;i++){box(-12+i*2,y+i,4,2,p.accent);box(7-i*2,y+i,4,2,p.accent)}box(-11,y,5,1,p.cream);box(6,y,5,1,p.cream);break;case 'rib':for(let x=-10;x<10;x+=3)box(x,bunny?-3:-8,1,2,p.cream);break;case 'strap':line(-9,y,17,bunny?-2:-8,p.accent,2);break;case 'jacquard':for(let x=-9;x<10;x+=4)box(x,bunny?-4:-9,2,1,p.cream);break}}
function drawHomeWall(){const g=state.equipped.wallTextile;if(g){rc.drawImage(cachedHomeTextile(g,616,218,{muted:true}),12,19);homeHem(rc,g,12,233,616)}}
function drawHomeCurtains(){const g=state.equipped.curtainTextile;if(!g)return;const h=g.r==='shortcurtain'?65:197;for(const x of [29,159]){rc.drawImage(cachedHomeTextile(g,24,h,{folds:true}),x,31);homeHem(rc,g,x,31+h-3,24);if(g.r==='longcurtain')box(x,151,24,4,fabricPalette(g).cream);if(g.finishStyle==='tassel')for(let i=1;i<23;i+=5)box(x+i,31+h,1,4,fabricPalette(g).accent)}if(g.finishStyle==='jacquard')for(let x=53;x<159;x+=6)box(x,31,3,3,fabricPalette(g).accent)}
function placeHome(g){if(g.count<1||!homeRecipe(g.r))return;const slot=homeSlot(g.r);if(state.equipped[slot]?.id===g.id)state.equipped[slot]=null;else state.equipped[slot]={...clone(g),source:'craft'};save();renderLists();render();toast(state.equipped[slot]?'已经布置到小屋，旧作品仍在图鉴里。':'已经取下，作品仍在图鉴里。')}
function ownedStudioItems(){return collectionEntries().filter(g=>g.count>0)}
function studioAllows(i,g){return !!recipes[g.r]}
function studioPalette(){return {cream:['#eee1c8','#faf3e5'],sage:['#b7c4aa','#edf0df'],rose:['#d9b3af','#f6e4dd'],night:['#535c73','#c9cbd4']}[state.studio.background]}
function wrapStudioText(c,text,x,y,maxWidth,maxLines,lineHeight){let line='',lineNo=0;for(const ch of text){if(c.measureText(line+ch).width>maxWidth&&line){if(lineNo===maxLines-1){while(line&&c.measureText(line+'…').width>maxWidth)line=line.slice(0,-1);c.fillText(line+'…',x,y+lineNo*lineHeight);return}c.fillText(line,x,y+lineNo*lineHeight);line=ch;if(++lineNo>=maxLines)return}else line+=ch}if(line&&lineNo<maxLines)c.fillText(line,x,y+lineNo*lineHeight)}
function drawStudio(){const canvas=$('studioCanvas');if(!canvas)return;const c=canvas.getContext('2d'),v=state.studio,[wall,paper]=studioPalette(),wood={wood:'#87634c',ivory:'#d0bea4',dark:'#51525a'}[v.frame],ink='#514b43';c.imageSmoothingEnabled=false;
const rect=(x,y,w,h,color)=>{c.fillStyle=color;c.fillRect(x,y,w,h)};
rect(0,0,800,600,paper);rect(14,14,772,572,wood);rect(18,18,764,564,paper);
c.fillStyle=ink;c.font='12px "PingFang SC","Hiragino Sans GB",sans-serif';c.fillText('CALICO & THREAD   /   HANDMADE COLLECTION',38,46);c.font='bold 25px "PingFang SC","Hiragino Sans GB",sans-serif';wrapStudioText(c,v.name||'我的手作系列',38,79,724,1,30);
rect(28,99,744,352,wall);
const textile=ownedStudioItems().find(g=>v.wallpaper==='cloth:'+g.id&&g.r==='wallcloth');if(textile)c.drawImage(cachedHomeTextile(textile,744,352,{muted:true}),28,99);else if(v.wallpaper==='stripe')for(let x=28;x<772;x+=18)rect(x,99,6,352,'#fff8ed24');else if(v.wallpaper==='panel')for(let x=44;x<760;x+=144){rect(x,116,128,245,'#fff8eb30');rect(x+3,119,122,239,wall);rect(x+5,121,118,1,'#fff9e752')}
const light=c.createLinearGradient(28,99,600,400);light.addColorStop(0,'#fff9ea55');light.addColorStop(1,'#fff9ea00');c.fillStyle=light;c.fillRect(28,99,744,352);
// Shallow ceiling moulding, picture rail and parquet give the display a room-like depth.
rect(28,99,744,4,'#fffae988');rect(28,106,744,2,'#71594725');rect(28,411,744,7,wood);rect(28,412,744,1,'#fff0d377');
c.save();c.beginPath();c.rect(28,418,744,84);c.clip();rect(28,418,744,84,'#b9916f');for(let y=420;y<502;y+=20)for(let x=28-(y%40?36:0);x<772;x+=74){rect(Math.max(28,x),y,Math.min(72,772-Math.max(28,x)),18,y%40?'#c7a481':'#c09b77');rect(Math.max(28,x+3),y+3,Math.min(65,772-Math.max(28,x+3)),1,'#e1c7a333')}
c.restore();const owned=ownedStudioItems(),positions=[[48,139,208,258],[278,154,140,244],[444,218,144,180],[610,218,140,180]];
positions.forEach(([x,y,w,h],i)=>{const g=owned.find(g=>g.id===v.slots[i]);rect(x+8,409,w-4,5,'#473b3020');if(i<2){const hy=y+(i===0?28:0);rect(x+w/2-2,hy-13,4,12,wood);rect(x+w/2-1,hy-12,1,9,'#e8d6bc');c.strokeStyle=wood;c.lineWidth=3;c.beginPath();c.moveTo(x+w/2,hy-2);c.lineTo(x+16,hy+18);c.lineTo(x+w-16,hy+18);c.lineTo(x+w/2,hy-2);c.stroke()}else{const pedestal=i===2?'#d8c6aa':'#ede0c8';rect(x+12,363,w-24,49,pedestal);rect(x+16,368,w-32,2,'#fff7df66');rect(x+w-17,365,5,47,'#65503a1b');rect(x+9,360,w-18,5,wood);rect(x+10,360,w-20,1,'#f3dfbd')}
if(g){const art=document.createElement('canvas');drawItem(art,g);const size=i===0?208:i===1?154:142;let bottom=96;const pixels=art.getContext('2d').getImageData?.(0,0,96,96)?.data;if(pixels){scan:for(let row=95;row>=0;row--)for(let col=0;col<96;col++)if(pixels[(row*96+col)*4+3]){bottom=row+1;break scan}}const ay=i<2?y+10:360-bottom/96*size;c.drawImage(art,x+(w-size)/2,ay,size,size);rect(x+4,463,w-8,26,'#fff8e5b0');c.fillStyle=ink;c.font='11px "PingFang SC","Hiragino Sans GB",sans-serif';wrapStudioText(c,itemTitle(g),x+10,475,w-20,2,12)}else{c.fillStyle='#685b4c';c.font='12px "PingFang SC","Hiragino Sans GB",sans-serif';c.fillText('选择一件手作',x+Math.max(6,(w-84)/2),i<2?y+118:285)}});
// Small sconces frame the collection without competing with the designs.
for(const x of [35,761]){rect(x,141,4,27,wood);rect(x-4,133,12,10,'#efcf91');rect(x-3,134,10,2,'#fff3d3');rect(x-3,169,10,2,wood)}
c.fillStyle=ink;c.font='14px "PingFang SC","Hiragino Sans GB",sans-serif';wrapStudioText(c,v.note,38,530,724,2,18);c.font='12px "PingFang SC","Hiragino Sans GB",sans-serif';c.fillText(state.petName+'的小屋收藏  ·  '+v.slots.filter(id=>owned.some(g=>g.id===id)).length+' 件手作',38,567);c.textAlign='right';c.fillText('MADE WITH CARE',762,567);c.textAlign='left'}

function renderStudio(){if(!$('studioName'))return;const wallpapers=[['','不铺墙纸'],['panel','法式护墙板'],['stripe','细条纹墙纸'],...ownedStudioItems().filter(g=>g.r==='wallcloth').map(g=>['cloth:'+g.id,'我的墙布 · '+itemTitle(g)])],wallKey=JSON.stringify(wallpapers);if($('studioWallpaper').dataset.version!==wallKey){$('studioWallpaper').replaceChildren(...wallpapers.map(([id,label])=>new Option(label,id)));$('studioWallpaper').dataset.version=wallKey}for(const [id,key]of [['studioName','name'],['studioNote','note'],['studioBackground','background'],['studioFrame','frame'],['studioWallpaper','wallpaper']])if(document.activeElement!==$(id))$(id).value=state.studio[key];const items=ownedStudioItems();for(let i=0;i<4;i++){const select=$('studioSlot'+i),options=[['','暂不摆放'],...items.filter(g=>studioAllows(i,g)).map(g=>[g.id,itemTitle(g)+' · '+g.rank])],version=JSON.stringify(options);if(select.dataset.version!==version){select.replaceChildren(...options.map(([id,label])=>new Option(label,id)));select.dataset.version=version}select.value=state.studio.slots[i]}drawStudio();renderBook()}
function renderBook(){const box=$('craftBook');if(!box)return;box.replaceChildren();const names={basic:'基础编织',clothes:'衣物制作',accessories:'配件制作',pattern:'提花设计',home:'家居织物'};for(const [key,name]of Object.entries(names)){const card=document.createElement('article');card.className='book-card';const title=document.createElement('h3');title.textContent=name+' · '+state.craftBook.xp[key]+' 经验';card.append(title);for(const t of techniqueDefs().filter(t=>t.branch===key)){const p=document.createElement('p');p.textContent=(state.craftBook.xp[key]>=t.need?'已学会：':'学习中：')+t.name+'（'+Math.min(t.need,state.craftBook.xp[key])+'/'+t.need+'）';card.append(p)}box.append(card)}}
function initHomeCraft(){normalizeHome(state);$('homeLayout').onchange=()=>{if(state.running)return;state.homeLayout=$('homeLayout').value;save();render()};for(const [id,key]of [['studioName','name'],['studioNote','note'],['studioBackground','background'],['studioFrame','frame'],['studioWallpaper','wallpaper']])$(id).addEventListener('input',()=>{state.studio[key]=$(id).value;save();drawStudio()});for(let i=0;i<4;i++)$('studioSlot'+i).onchange=()=>{state.studio.slots[i]=$('studioSlot'+i).value;save();drawStudio()};$('finishStyle').onchange=()=>{if(state.running)return;state.finishStyle=$('finishStyle').value;save();render()};$('studioExport').onclick=async()=>{const b=$('studioExport');b.disabled=true;try{if(document.fonts)await document.fonts.ready;drawStudio();$('studioCanvas').toBlob(blob=>{b.disabled=false;if(!blob){toast('图片导出失败，请重试。');return}const url=URL.createObjectURL(blob),a=document.createElement('a');a.href=url;a.download=(state.studio.name||'我的手作系列').replace(/[\\/:*?"<>|]/g,'_')+'.png';a.click();setTimeout(()=>URL.revokeObjectURL(url),30000);toast('展示角图片已导出，可以发给朋友。')},'image/png')}catch{b.disabled=false;toast('图片导出失败，请重试。')}};renderStudio()}

function homeSlot(r){return r==='wallcloth'?'wallTextile':r==='sofacover'?'sofaTextile':'curtainTextile'}
// Full upholstery silhouette; wooden feet and the separate throw remain independent layers.
function drawSofaCover(ctx,g){
 const p=fabricPalette(g),rect=(x,y,w,h,c)=>{ctx.fillStyle=c;ctx.fillRect(x,y,w,h)};
 ctx.save();
 // Match every upholstered piece, including the stepped crown and outside piping.
 ctx.beginPath();
 for(const [x,y,w,h] of [[286,199,70,4],[280,203,82,5],[282,206,78,6],[276,208,90,86],[282,271,80,27],[270,257,15,43],[359,257,15,43]])ctx.rect(x,y,w,h);
 ctx.clip();drawSofaFabric(ctx,g);
 // Neutral shading models wrapped cloth without leaking the original green upholstery.
 rect(286,199,70,1,'#392c3359');rect(280,203,82,1,'#392c3340');
 rect(282,205,78,2,'#fff8e766');rect(276,208,2,86,'#392c3359');rect(364,208,2,86,'#392c3366');
 rect(279,211,3,46,'#fff8e74d');rect(360,211,4,46,'#392c3326');
 rect(286,215,70,1,'#392c3338');rect(286,216,1,53,'#392c3326');rect(355,216,1,53,'#392c3338');
 rect(288,217,65,2,'#fff8e74d');rect(284,269,76,3,'#392c3340');rect(286,273,72,2,'#fff8e752');
 for(const x of [270,359]){rect(x,257,15,1,'#392c3359');rect(x,258,1,42,'#392c3359');rect(x+14,258,1,42,'#392c3366');rect(x+2,259,11,3,'#fff8e759');rect(x+11,266,3,34,'#392c3333');rect(x,298,15,2,'#392c3340')}
 if(g.rank!=='SSR')homeHem(ctx,g,285,295,74);
 if(g.finishStyle==='jacquard')for(let x=286;x<358;x+=6)rect(x,291,3,2,p.cream);
 ctx.restore();
 if(g.finishStyle==='tassel')for(let x=286;x<360;x+=6)rect(x,298,1,4,p.accent);
}

// The room and album share these quality layouts, preserving the selected textile mode.
function drawSofaFabric(ctx,g){
 const p=fabricPalette(g),rect=(x,y,w,h,c)=>{ctx.fillStyle=c;ctx.fillRect(x,y,w,h)};
 if(g.rank==='R'){ctx.drawImage(cachedHomeTextile(g,104,101,{}),270,199);return}
 rect(270,199,104,101,p.accent);
 const inset=(x,y,w,h)=>{rect(x-2,y-2,w+4,h+4,p.cream);ctx.drawImage(cachedHomeTextile(g,w,h,{}),x,y)};
 if(g.rank==='SR'){
  inset(286,211,70,56);inset(286,275,70,18);
  for(const x of [273,362]){rect(x,262,9,32,p.base);rect(x+3,263,2,30,p.cream)}
  for(let x=288;x<355;x+=6)rect(x,201,3,2,p.cream);
  return;
 }
 // A broad decorative yoke and twin piping remain visible above a seated cat.
 rect(280,203,82,9,p.dark);rect(282,205,78,1,p.cream);
 for(let x=289;x<355;x+=10){rect(x,207,3,1,p.cream);rect(x-1,208,5,1,p.cream);rect(x,209,3,1,p.cream)}
 rect(280,213,82,56,p.cream);rect(282,215,78,52,p.dark);inset(288,218,66,46);
 inset(288,276,66,13);
 for(const x of [270,359]){rect(x+1,260,13,37,p.dark);rect(x+3,261,9,35,p.cream);rect(x+4,263,7,31,p.base);for(let y=267;y<291;y+=8){rect(x+6,y,3,1,p.accent);rect(x+5,y+1,5,2,p.accent);rect(x+6,y+3,3,1,p.accent)}}
 rect(284,290,76,8,p.dark);rect(285,291,74,1,p.cream);
 for(let x=285;x<358;x+=8){rect(x,293,7,2,p.accent);rect(x+1,295,5,2,p.cream);rect(x+2,297,3,1,p.cream)}
}
