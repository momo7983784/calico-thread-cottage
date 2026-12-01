'use strict';
// Original pixel scenery and an original animal visit inspired by a classic novel.
const sceneryNames={meadow:'晴野草地',sea:'海湾灯塔',village:'河岸小镇',snow:'雪山松林'};
function sceneryChoice(){return sceneryNames[state.windowScenery]?state.windowScenery:'meadow'}
const sceneryLabel=document.createElement('label');sceneryLabel.textContent='窗外景色';const scenerySelect=document.createElement('select');scenerySelect.id='windowScenery';for(const [id,name]of Object.entries(sceneryNames))scenerySelect.add(new Option(name,id));sceneryLabel.append(scenerySelect);arrangementControls.append(sceneryLabel);
scenerySelect.onchange=()=>{state.windowScenery=scenerySelect.value;save();drawRoom(performance.now())};
const oldLandscape=drawWindowLandscape;
drawWindowLandscape=function(now=new Date()){
 const kind=sceneryChoice();scenerySelect.value=kind;if(kind==='meadow'){oldLandscape(now);return}
 const phase=windowPhase(now),night=phase==='night',dusk=phase==='dusk',dawn=phase==='dawn';
 const sky=night?'#293951':dusk?'#d79f9b':dawn?'#e6c6b2':'#b8d9df',water=night?'#405568':dusk?'#a19aa7':'#8cbac4';
 rc.save();rc.beginPath();rc.rect(44,38,127,191);rc.clip();box(44,38,127,191,sky);
 if(night){box(140,52,11,12,'#f0e5c1');box(137,50,9,9,sky);for(const [x,y]of [[60,51],[83,78],[122,48],[160,91],[108,67]])box(x,y,2,2,'#e2e5d8')}
 else{box(dawn?63:140,dawn||dusk?89:51,12,12,'#f7e7b5');for(const [x,y]of [[56,70],[112,83]]){box(x,y,27,3,'#f7efdf');box(x+5,y-3,16,3,'#f7efdf')}}
 if(kind==='sea'){
 box(44,119,127,110,water);for(let y=125;y<213;y+=14)for(let x=47+(y%3)*6;x<170;x+=31)box(x,y,15,1,night?'#60778a':'#c1dde0');
 box(124,177,48,52,night?'#566363':'#a8b59d');box(135,163,30,66,night?'#626c68':'#c0c8ac');
 box(145,126,13,45,'#e7e3d4');box(143,121,17,7,'#a66d60');box(147,115,9,6,night?'#f3d793':'#e2c996');box(143,113,17,3,'#6d7880');box(150,139,3,5,'#728b94');box(150,155,4,9,'#7d8581');
 box(60,157,24,3,'#8c7664');box(64,160,16,3,'#8c7664');box(72,139,1,18,'#716f65');for(let i=0;i<6;i++)box(74,140+i*2,2+i*2,2,'#eee6d0');
 box(44,216,127,13,night?'#8e8c80':'#e0ceb0');
 }else if(kind==='village'){
 box(44,125,127,104,night?'#657267':'#a7be9e');
 for(const [x,y,w,c]of [[47,120,31,'#d4b7a0'],[88,106,34,'#decdb0'],[134,125,32,'#bfbdad']]){box(x,y,w,43,night?'#8b8980':c);box(x-3,y-5,w+6,5,night?'#62616b':'#a87f71');box(x+3,y-9,w-6,4,night?'#62616b':'#a87f71');for(const dx of [6,20]){box(x+dx,y+10,6,8,night?'#edcf8a':'#7eabb4');box(x+dx+2,y+10,1,8,c)}box(x+w/2-3,y+29,7,14,'#8a8270')}
 box(44,181,127,48,water);for(let x=47;x<171;x+=23)box(x,210,12,1,'#b3ccd0');box(86,177,52,7,'#b79878');box(89,184,5,24,'#9c826a');box(129,184,5,24,'#9c826a');box(85,168,54,3,'#b79878');for(const x of [89,104,119,133])box(x,170,2,8,'#b79878');
 }else{
 for(const [cx,top,w]of [[67,104,71],[123,86,93],[166,112,60]])for(let i=0;i<Math.ceil((181-top)/5);i++)box(cx-i*3,top+i*5,6+i*6,5,i<4?'#e8eee5':night?'#6c8290':'#a6bdc2');
 box(44,176,127,53,night?'#a5b8c0':'#e4eade');for(const [x,y]of [[59,148],[143,159],[105,185]]){box(x,y+8,3,32,'#8e8c7d');for(let i=0;i<4;i++){box(x-4-i*3,y+i*7,11+i*6,8,night?'#526b70':'#79998e');box(x-3-i*3,y+i*7,8+i*6,2,'#d6e3db')}}
 for(const [x,y]of [[55,98],[116,135],[155,73],[79,170],[132,199]])box(x,y,2,2,'#f6f4e8');
 }
 rc.restore();
};
function riverStory(){if(!state.riverStory||![0,1,2].includes(state.riverStory.stage))state.riverStory={stage:0,until:0,item:''};return state.riverStory}
const riverPanel=document.createElement('section');riverPanel.className='room-arrangement';riverPanel.id='riverVisit';document.querySelector('.mail-area').prepend(riverPanel);
function renderRiverStory(){const r=riverStory();riverPanel.replaceChildren();const title=document.createElement('h3');title.textContent='书页里的邻居 · 河岸朋友来做客';const note=document.createElement('p');note.className='quiet-note';note.textContent='灵感：肯尼斯·格雷厄姆《柳林风声》（1908）的友谊与归家主题。以下为原创动物情节与对白。';const body=document.createElement('p');body.className='section-note';body.textContent=r.stage===0?'鼹鼠阿栗：我带了饼干，想看看你平常织的东西。挑一件挂在墙上，或者摆进展示架，好不好？':r.stage===1?'阿栗：原来这些都是你织的！我想借一件站在旁边合个影。你挑，我都喜欢。':'阿栗的回信：饼干少了一块，可能是路上吃的。下次来，我把自己的茶杯也带上。谢谢你让我看这些作品！';riverPanel.append(title,body);
 const button=document.createElement('button');button.className='secondary';
 if(r.stage===0){button.textContent='布置好了，请阿栗进来';button.onclick=()=>{const displayed=state.equipped.display?.source==='craft'&&collectionEntries().some(g=>g.id===state.equipped.display.id&&g.count>0);if(!displayed&&!(state.equipped.shelf&&roomShelfItems().some(Boolean))){toast('先把一件手作挂墙上，或摆进已放置的展示架。不需要购买新家具。');return}r.stage=1;r.until=Date.now()+120000;save();renderRiverStory();say('阿栗：这就是你的小屋呀！饼干放哪里？')}}
 else if(r.stage===1){const select=document.createElement('select');select.id='riverGift';select.setAttribute('aria-label','选择合影作品');const items=collectionEntries().filter(g=>g.count>0&&!homeRecipe(g.r));select.add(new Option('选择一件已拥有的手作',''));for(const g of items)select.add(new Option(itemTitle(g)+' · '+g.rank,g.id));riverPanel.append(select);button.textContent='选好了，留下合影';button.onclick=()=>{const g=items.find(g=>g.id===select.value);if(!g)return toast('先选择一件手作。');r.item=g.id;r.stage=2;r.until=Date.now()+120000;save();renderRiverStory();say('阿栗：我站好了！等等，鼻子上是不是还有饼干屑？')}}
 else{const photo=document.createElement('canvas');photo.width=160;photo.height=96;photo.style.cssText='width:240px;max-width:100%;image-rendering:pixelated;display:block;margin:12px 0';photo.setAttribute('aria-label','阿栗与所选手作的纪念合影');drawRiverPortrait(photo,r.item);riverPanel.append(photo);button.textContent='再请阿栗坐坐';button.onclick=()=>{r.until=Date.now()+120000;save();say('阿栗：今天我带了两份饼干。');}}riverPanel.append(button,note);}
function drawMole(ctx,x,y){const f=(a,b,w,h,c)=>{ctx.fillStyle=c;ctx.fillRect(x+a,y+b,w,h)};f(-14,0,28,3,'#8c877044');f(-12,-18,25,18,'#a39788');f(-14,-32,28,22,'#b6a89a');f(-11,-35,22,4,'#b6a89a');f(-16,-26,4,11,'#b6a89a');f(-8,-25,3,3,'#494644');f(7,-25,3,3,'#494644');f(-3,-20,7,4,'#d2a59f');f(-10,-3,8,4,'#d0b5a6');f(4,-3,8,4,'#d0b5a6');}
function drawRiverPortrait(canvas,id){const ctx=canvas.getContext('2d');ctx.imageSmoothingEnabled=false;ctx.fillStyle='#e8e0c8';ctx.fillRect(0,0,160,96);ctx.fillStyle='#b8c4aa';ctx.fillRect(5,5,150,86);ctx.fillStyle='#d7c6a4';ctx.fillRect(5,72,150,19);ctx.save();ctx.translate(57,76);ctx.scale(2,2);drawMole(ctx,0,0);ctx.restore();const g=collectionEntries().find(g=>g.id===id&&g.count>0);if(g)ctx.drawImage(cachedArt(g),100,30,40,40);}
const baseRoom=drawRoom;drawRoom=function(t){baseRoom(t);if(riverStory().until>Date.now()){drawMole(rc,465,319);const g=collectionEntries().find(g=>g.id===riverStory().item&&g.count>0);if(g)rc.drawImage(cachedArt(g),477,292,22,22)}};
const baseLists=renderLists;renderLists=function(){baseLists();renderRiverStory()};renderRiverStory();
// Additional classic-inspired letters use the existing crafting and postcard loop.
orderDefs.push({id:'classic_sisters',series:'classics',title:'客厅小剧场缺一顶帽子',recipe:'hat',theme:'cloud',coins:30,from:'纽扣巷 · 松鼠小乔',place:'小镇',delay:40,request:'我们把床单挂起来当幕布了。妹妹说演员不能戴睡帽上台，你能帮我们织一顶云朵帽吗？',body:'演出时幕布掉了一半，大家反而笑得最开心。帽子没掉，谢天谢地！',inspiration:'灵感：露易莎·梅·奥尔科特《小妇人》（1868）的家庭剧场。原创动物改编。'}, {id:'classic_green',series:'classics',title:'第一次参加邻居茶会',recipe:'bag',theme:'pasture',coins:0,from:'绿屋小路 · 兔子安安',place:'森林',delay:35,request:'明天去邻居家喝茶，我想带个小包放手帕。要明亮一点的，第一次见面我想精神些！',body:'我准备了好多开场白，结果第一句是“你家的饼干真香”。后来聊得很好，小包里装满了带回来的饼干。',inspiration:'灵感：露西·莫德·蒙哥马利《绿山墙的安妮》（1908）的新生活主题。原创动物改编。'});renderOrders();
