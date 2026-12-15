'use strict';
const TEST_MODE=!!document.querySelector('meta[name="calico-mode"][content="test"]');
const $=id=>document.getElementById(id),STORE=TEST_MODE?'calico-test-v1':'calico-home-v3',VERSION=3;
const recipes={socks:{name:'小袜子',seconds:30,quick:true},bag:{name:'毛线小包',seconds:45,quick:true},scarf:{name:'围巾',seconds:60},mittens:{name:'手套',seconds:90},hat:{name:'帽子',seconds:120},crew:{name:'圆领条纹毛衣',seconds:180},cable:{name:'麻花毛衣',seconds:240},cardigan:{name:'纽扣开衫',seconds:240},vest:{name:'菱格背心',seconds:150},hoodie:{name:'连帽毛衣',seconds:270},sausage:{name:'腊肠狗围巾',seconds:60,giftOnly:true}};
const oldRecipeSeconds=Object.fromEntries(Object.entries(recipes).map(([k,v])=>[k,v.seconds]));
for(const [r,minutes]of Object.entries({scarf:10,mittens:15,hat:20,crew:30,cable:45,cardigan:40,vest:25,hoodie:50}))recipes[r].seconds=minutes*60;
Object.assign(recipes,{polo:{name:'翻领针织衫',seconds:2100},halfzip:{name:'半拉链立领毛衣',seconds:2700},fairisle:{name:'雪山提花毛衣',seconds:3600},sailor:{name:'海军领短开衫',seconds:2700}});
Object.assign(recipes,{sofacover:{name:'编织沙发罩',seconds:1800},wallcloth:{name:'织纹墙布',seconds:3600},shortcurtain:{name:'短窗帘',seconds:1200},longcurtain:{name:'双开长窗帘',seconds:2400}});
const sweaterTypes=['crew','cable','cardigan','vest','hoodie','polo','halfzip','fairisle','sailor'];
const presetPatterns=[
['check','抹茶棋盘格',['#ece5cf','#72876b'],(x,y)=>(Math.floor(x/2)+Math.floor(y/2))%2],
['gingham','樱桃奶油格',['#f3e4d1','#d69791','#a65359'],(x,y)=>(x%4<2?1:0)+(y%4<2?1:0)],
['argyle','学院菱格',['#e4d7b9','#6b7888','#a55d55'],(x,y)=>Math.abs(x-3.5)+Math.abs(y-3.5)<3?1:(x===y||x+y===7?2:0)],
['stripe','海盐水手条纹',['#eee6cf','#566e8b','#b96351'],(x,y)=>y===6?2:y%4<2?0:1],
['heart','莓果小爱心',['#f1dfd6','#ae536b'],(x,y)=>['00000000','01100110','11111111','11111111','01111110','00111100','00011000','00000000'][y][x]==='1'?1:0],
['flower','雏菊草地',['#7e9371','#f4ebcf','#d6aa52'],(x,y)=>x>=3&&x<=4&&y>=3&&y<=4?2:((x>=3&&x<=4&&y>=1&&y<=6)||(y>=3&&y<=4&&x>=1&&x<=6))?1:0],
['hound','黑白千鸟格',['#e9e4d8','#48484c'],(x,y)=>((x<4&&y<4)||(x>=4&&y>=4)||(x+y)%8<2)?1:0],
['wave','落日波浪',['#d4a16d','#c47568','#eedbb8','#7f8c83'],(x,y)=>Math.floor(((y+[0,1,2,3,3,2,1,0][x])%8)/2)],
['leopard','可可豹纹',['#c8a077','#655044','#987153'],(x,y)=>['00000000','01110000','01210010','01110012','00000011','00110000','01221000','00110000'][y][x]*1],
['snowflake','北欧雪花',['#9e4f50','#efe5d0','#6f8169'],(x,y)=>x===3||y===3||x===y||x+y===6?1:y===7?2:0],
['bow','芭蕾蝴蝶结',['#f0e0d8','#b58198','#826c8b'],(x,y)=>['00000000','11000011','12100121','11211211','00111100','00100100','01000010','00000000'][y][x]*1],
['pixel','多巴胺拼色',['#9b8db5','#dfaa6a','#719c98','#c97980'],(x,y)=>(Math.floor(x/4)+Math.floor(y/4)*2)%4]
].map(([id,name,palette,cell])=>({id:'preset_'+id,name,cells:Array.from({length:64},(_,i)=>palette[cell(i%8,Math.floor(i/8))])}));
for(const [id,name,palette,fn]of [
['lantern','夜路小灯',['#71627d','#e5c18b','#eee0bd'],(x,y)=>x>=2&&x<=5&&y>=2&&y<=5?1:(x===3&&(y===1||y===6)?2:0)],
['mist','山岚雨线',['#849ba6','#d6dfd7','#536f81'],(x,y)=>((x+Math.floor(y/3))%4===0&&y%4<2)?1:y===7?2:0],
['trail','归途针脚',['#b78d7a','#e9d5af','#816e7d'],(x,y)=>y===2||y===5?((x+y)%3===0?2:1):0]
])presetPatterns.push({id:'preset_'+id,name,cells:Array.from({length:64},(_,i)=>palette[fn(i%8,Math.floor(i/8))])});
for(const [id,name,palette,fn]of [
['ichimatsu','黑绿市松格',['#202b28','#43866a'],(x,y)=>(Math.floor(x/4)+Math.floor(y/4))%2],
['asanoha','粉色麻叶纹',['#e4a5b1','#895e6f'],(x,y)=>x===0||y===0||x===y||x+y===8||x===4||y===4?1:0],
['uroko','金黄三角纹',['#e7ad49','#fff0d3'],(x,y)=>y>=2&&y<=5&&Math.abs(x-3.5)<(y-1)/2?1:0]
])presetPatterns.push({id:'preset_'+id,name,cells:Array.from({length:64},(_,i)=>palette[fn(i%8,Math.floor(i/8))])});
function allPatterns(){return [...presetPatterns,...state.patterns]}
const bunnyScarves=[
{key:'caramel',name:'焦糖小腊肠',rank:'R',weight:3800,color:'#b97d49',ear:'#71492f'},
{key:'cream',name:'奶油斑点狗',rank:'R',weight:2600,color:'#eee1bd',ear:'#987452'},
{key:'blueberry',name:'蓝莓条纹狗',rank:'SR',weight:1500,color:'#839fbd',ear:'#4f638b'},
{key:'holly',name:'冬青圣诞狗',rank:'SR',weight:900,color:'#648465',ear:'#a84d43'},
{key:'fortune',name:'新年送福狗',rank:'SSR',weight:450,color:'#b95342',ear:'#e2b659'},
{key:'patch',name:'兔兔补丁狗',rank:'SSR',weight:250,color:'#c29e84',ear:'#8d7369'},
{key:'secret',name:'月光梦游狗',rank:'SSR',weight:500,color:'#a6accf',ear:'#68658f',hidden:true}
];
function bunnyScarf(g){return bunnyScarves.find(v=>v.key===(g.variant||g.id?.split('-')[1]))||{name:'经典腊肠狗围巾',color:'#a76d43',ear:'#70482f'}}
function pickBunnyScarf(ticket){let sum=0;for(const v of bunnyScarves){sum+=v.weight;if(ticket<sum)return v}return bunnyScarves[bunnyScarves.length-1]}
function randomBunnyScarf(){const n=new Uint32Array(1);do{crypto.getRandomValues(n)}while(n[0]>=4294960000);return pickBunnyScarf(n[0]%10000)}
function bunnyGift(v,now){return {r:'sausage',c:'bakery',variant:v.key,id:'sausage-'+v.key+'-'+v.rank,rank:v.rank,reward:0,at:now,pattern:null}}
const themes={garden:{name:'圣诞剧场',prefix:'冬青',color:'#779c79',accent:'#d9b663'},bakery:{name:'新春晚会',prefix:'新春',color:'#bd6658',accent:'#efc968'},snow:{name:'中秋影院',prefix:'月夜',color:'#889dc1',accent:'#f1d88e'},sunset:{name:'万圣夜话',prefix:'南瓜',color:'#d5995c',accent:'#8b75a1'}};
Object.assign(themes,{"candy": {"name": "糖果冒险", "prefix": "糖果", "color": "#ca8f9f", "accent": "#a4c9bd"}, "ocean": {"name": "海底漫游", "prefix": "海盐", "color": "#609eac", "accent": "#ecc393"}, "arcade": {"name": "复古街机", "prefix": "街机", "color": "#655c91", "accent": "#d8ae6b"}, "pasture": {"name": "像素牧场", "prefix": "牧场", "color": "#81956d", "accent": "#e0bd82"}, "cosmos": {"name": "星际邮局", "prefix": "星际", "color": "#777cac", "accent": "#dfc9a4"}, "cloud": {"name": "云端童话", "prefix": "云朵", "color": "#a7b7cb", "accent": "#e8b8c5"}});
Object.assign(themes,{"lantern": {"name": "山岚夜行 · 灯火", "prefix": "灯火", "color": "#826c89", "accent": "#dfbd83"}, "mist": {"name": "山岚夜行 · 雨雾", "prefix": "雨雾", "color": "#7f9aa5", "accent": "#c8cfad"}, "dawn": {"name": "山岚夜行 · 晨光", "prefix": "晨光", "color": "#b77d70", "accent": "#e5cdaa"}});
presetPatterns.push(...[
['deco','爵士扇窗',['#233f45','#e3bf7a','#f0e5ce'],(x,y)=>{const d=Math.abs(x-3.5);return Math.abs(d-y*.6)<.65?1:y===7?2:0}],
['mod','晴日摩登',['#f2e7d1','#d87742','#657b53'],(x,y)=>((x<4)===(y<4))?(x===0||y===0?2:1):0],
['riviera','海滨假日',['#f0e7d5','#385f79','#bb664c'],(x,y)=>y===6?2:y===2||y===3?1:0],
['petal','复古花砖',['#eedfc9','#b95f59','#5e7866'],(x,y)=>{const d=Math.abs(x-3.5)+Math.abs(y-3.5);return d<2?2:d<4?1:0}]
].map(([id,name,palette,cell])=>({id:'preset_'+id,name,cells:Array.from({length:64},(_,i)=>palette[cell(i%8,Math.floor(i/8))])})));
const themeMotifs={garden:'snowflake',bakery:'trail',snow:'wave',sunset:'argyle',candy:'heart',ocean:'stripe',arcade:'pixel',pasture:'flower',cosmos:'lantern',cloud:'bow',lantern:'lantern',mist:'mist',dawn:'trail'};
const themePatterns=Object.fromEntries(Object.entries(themeMotifs).map(([key,id])=>{const source=presetPatterns.find(p=>p.id==='preset_'+id),colors=[...new Set(source.cells.filter(Boolean))],palette=[themes[key].color,themes[key].accent,'#f2e6cb'];return [key,{id:'theme_'+key,name:themes[key].name+' · '+source.name,cells:source.cells.map(c=>c?palette[colors.indexOf(c)%palette.length]:null),mode:['heart','flower','bow','lantern'].includes(id)?'center':'tile'}]}));
function patternCategory(p){return ['preset_ichimatsu','preset_asanoha','preset_uroko'].includes(p.id)?'和服传统纹样':p.id.startsWith('preset_')?'精选纹样':'我的自绘'}
function effectivePattern(g){return g.pattern||themePatterns[g.c]}
function centeredPattern(p){if(p?.mode==='repeat')return false;return p&&(p.mode==='center'||(!p.id.startsWith('preset_')&&!p.id.startsWith('theme_'))||['preset_heart','preset_flower','preset_bow','preset_lantern'].includes(p.id))}
function patternSize(p){return p?.size===16||p?.cells?.length===256?16:8}
function patternSample(p,x,y){const n=patternSize(p);return p?.cells[((Math.floor(y)%n+n)%n)*n+(Math.floor(x)%n+n)%n]}
function paintWholeMotif(ctx,p,x,y,scale){if(!p)return;const n=patternSize(p),step=scale*8/n;for(let row=0;row<n;row++)for(let col=0;col<n;col++){const color=p.cells[row*n+col];if(color){ctx.fillStyle=color;ctx.fillRect(x+col*step,y+row*step,step,step)}}}
function itemMotifRects(r){if(sweaterTypes.includes(r))return ['cardigan','sailor','polo','halfzip'].includes(r)?[[27,48,2]]:[[32,44,4]];return {scarf:[[40,38,2]],socks:[[20,26,2]],bag:[[32,40,4]],hat:[[32,24,4]],mittens:[[17,24,2],[59,24,2]]}[r]||[]}
function itemMotif(ctx,g,fromRow,unit){const p=effectivePattern(g);if(!centeredPattern(p)||g.r==='sausage')return;ctx.save();ctx.beginPath();ctx.rect(0,fromRow*unit,96,96-fromRow*unit);ctx.clip();for(const [x,y,scale]of itemMotifRects(g.r))paintWholeMotif(ctx,p,x,y,scale);ctx.restore()}
function wornMotif(g,x,y,scale=1){const p=effectivePattern(g);if(centeredPattern(p))paintWholeMotif(rc,p,x,y,scale)}
const ranks={R:{name:'日常',coins:8,trade:5},SR:{name:'珍藏',coins:18,trade:12},SSR:{name:'闪耀',coins:40,trade:28}};
const goods=[
{id:'bow',name:'草莓蝴蝶结',type:'wear',slot:'head',price:20,desc:'一枚软软的粉色蝴蝶结。',color:'#c78791'},
{id:'beret',name:'画家小贝雷帽',type:'wear',slot:'head',price:45,desc:'奶茶色小帽，灵感会不会更多？',color:'#ad7855'},
{id:'apron',name:'森林编织围裙',type:'wear',slot:'body',price:35,desc:'认真做手工的时候，穿上它。',color:'#7e9873'},
{id:'cape',name:'星星小披肩',type:'wear',slot:'body',price:65,desc:'把一点夜空披在肩上。',color:'#9293bd'},
{id:'fish',name:'香煎小鱼',type:'food',price:8,desc:'饱食 +25，心情 +5。买好留在背包。',color:'#96b5b6',food:25,mood:5},
{id:'pudding',name:'猫咪羊奶布丁',type:'food',price:15,desc:'饱食 +40，心情 +15。',color:'#f1cd87',food:40,mood:15},
{id:'wallSage',name:'鼠尾草墙纸',type:'decor',slot:'wall',price:50,desc:'给小屋换一面安静的绿色。',color:'#b4c4a0'},
{id:'wallRose',name:'玫瑰奶油墙纸',type:'decor',slot:'wall',price:50,desc:'像窝在温暖的草莓牛奶里。',color:'#dbb6a7'},
{id:'rugBlue',name:'湖蓝编织地毯',type:'decor',slot:'rug',price:40,desc:'用细细的几何纹样铺满地板。',color:'#86a8b1'},
{id:'plant',name:'窗边小绿植',type:'decor',slot:'plant',price:25,desc:'让窗边多一位安静的邻居。',color:'#769669'},
{id:'lamp',name:'奶油落地灯',type:'decor',slot:'lamp',price:55,desc:'留一盏柔和的灯，陪小花织毛线。',color:'#edcc88'},
{id:'shelf',name:'手作展示架',type:'decor',slot:'shelf',price:70,desc:'三个陈列位自由选择已拥有的手作，也可留空。在“我的物品”中设置，不消耗收藏。',color:'#ae8259'}];
const furnitureThemes={holly:{name:'冬青圣诞',wood:'#80543d',light:'#bc8b59',cloth:'#9c443c',trim:'#d8b25e'},honey:{name:'蜂蜜木屋',wood:'#95704b',light:'#cfaa70',cloth:'#89976b',trim:'#f0dcb0'},moon:{name:'月夜奶油',wood:'#7d7b8b',light:'#c3bbc4',cloth:'#8c9fb9',trim:'#eee2c8'}};
for(const [theme,p]of Object.entries(furnitureThemes))for(const [slot,label,price]of [['bed','软垫猫窝',45],['storage','毛线收纳柜',65],['tv','复古电视柜',85],['window','格窗与窗帘',55],['desk','编织书桌',75]])goods.push({id:theme+'_'+slot,name:p.name+' · '+label,type:'decor',slot,price,theme,color:p.cloth,desc:'单件兑换，可自由混搭。收起后恢复基础家具，已购家具可反复摆放。'});
goods.push({id:'christmasTree',name:'星光圣诞树',type:'decor',slot:'festivalTree',price:80,color:'#527957',desc:'有金色星星、红果与礼物盒，摆在扶手椅右侧。'},{id:'christmasLights',name:'冬青彩灯花环',type:'decor',slot:'festivalLights',price:30,color:'#d9b564',desc:'沿墙挂起暖色彩灯，中央是一枚红蝴蝶结花环。'});
for(const [id,label,desc]of [
['honey_window','蜂蜜木屋 · 宽格木窗','暖木双扇、上方横窗与鼠尾草荷叶帘。换上自织窗帘，木窗造型仍保留。'],
['holly_window','冬青圣诞 · 彩结格窗','奶油细分格、冬青彩结与红格纹帘。自织窗帘可单独替换布帘。'],
['moon_window','月夜奶油 · 圆拱长窗','阶梯圆拱、扇形顶格与月牙吊饰，配雾蓝长帘。可搭配自织窗帘。']]){const g=goods.find(g=>g.id===id);g.name=label;g.desc=desc}
const decorPrices={wall:360,rug:280,plant:100,lamp:240,shelf:480,bed:420,storage:640,tv:980,window:380,desk:780,festivalTree:1200,festivalLights:180};
for(const g of goods)if(g.type==='decor')g.price=Math.round(decorPrices[g.slot]*(g.theme==='moon'?1.35:g.theme==='holly'?1.15:1)/10)*10;
function craftReward(r,rank){return recipes[r].quick?0:Math.round(recipes[r].seconds/60*({R:1,SR:1.3,SSR:1.8}[rank]||1))}
function tradeReward(g){return recipes[g.r].quick?0:Math.max(1,Math.floor(craftReward(g.r,g.rank)*.2))}
goods.push(...[{"id": "floor_sage", "name": "鼠尾草小方砖", "price": 420, "type": "decor", "slot": "floor", "floorPattern": "tile", "floorColors": ["#e8dfcc", "#b8c5aa", "#d4c9b3"], "color": "#b8c5aa", "desc": "永久拥有，可反复铺设或收起。家具与地毯仍在地板上方。"}, {"id": "floor_rose", "name": "奶油蔷薇砖", "price": 560, "type": "decor", "slot": "floor", "floorPattern": "flower", "floorColors": ["#f5e8d5", "#d5aaa0", "#a3b491"], "color": "#d5aaa0", "desc": "永久拥有，可反复铺设或收起。家具与地毯仍在地板上方。"}, {"id": "floor_walnut", "name": "胡桃木拼花", "price": 780, "type": "decor", "slot": "floor", "floorPattern": "weave", "floorColors": ["#ac8564", "#c39e78", "#89674e"], "color": "#c39e78", "desc": "永久拥有，可反复铺设或收起。家具与地毯仍在地板上方。"}, {"id": "floor_sky", "name": "雾蓝棋盘砖", "price": 520, "type": "decor", "slot": "floor", "floorPattern": "tile", "floorColors": ["#e9e9db", "#acbec5", "#cdd4ce"], "color": "#acbec5", "desc": "永久拥有，可反复铺设或收起。家具与地毯仍在地板上方。"}]);
goods.push(...[{"id": "floor_honey", "name": "浅蜂蜜木", "price": 320, "type": "decor", "slot": "floor", "floorBase": "honey", "floorPattern": "plank", "floorColors": ["#e2c397", "#e8cda6", "#c9a879"], "color": "#e2c397", "desc": "永久拥有；在家具商城兑换后才能铺设，可随时收起和重新使用。"}, {"id": "floor_cream", "name": "奶油棋盘砖", "price": 380, "type": "decor", "slot": "floor", "floorBase": "cream", "floorPattern": "tile", "floorColors": ["#faf1df", "#e8dcc6", "#e2d3b9"], "color": "#faf1df", "desc": "永久拥有；在家具商城兑换后才能铺设，可随时收起和重新使用。"}, {"id": "floor_parquet", "name": "暖木拼花", "price": 620, "type": "decor", "slot": "floor", "floorBase": "parquet", "floorPattern": "weave", "floorColors": ["#d2ae7f", "#dfbf93", "#b79268"], "color": "#d2ae7f", "desc": "永久拥有；在家具商城兑换后才能铺设，可随时收起和重新使用。"}]);
const byGood=Object.fromEntries(goods.map(g=>[g.id,g]));
const orderDefs=[{"id":"bear","title":"上山看烟花","recipe":"hat","theme":"bakery","coins":35,"body":"帽子戴上正好！烟花看完了也没冷。就是拍照时站得太近，照片里只有我的鼻子。","from":"山脚小熊 · 松果","place":"雪山","request":"我要上山看跨年烟花，上回冻得直打喷嚏。能帮我织顶新春帽子吗？","delay":30},{"id":"rabbit","title":"邮差加个班","recipe":"scarf","theme":"snow","coins":25,"body":"信送完了，围巾也没被风吹跑。我多买了一块月饼，给你留着！","from":"月亮邮局 · 兔米","place":"月桥","request":"今晚还有一袋信要送，桥上风特别大。想要条月夜围巾，骑车时挡挡风。","delay":35},{"id":"fox","title":"堆雪人缺手套","recipe":"mittens","theme":"garden","coins":30,"body":"雪人堆好了！胡萝卜被兔兔吃了一口，只好把缺的那边朝后放。手套很好用，谢谢！","from":"松树林 · 狐铃","place":"森林","request":"我和邻居约好堆雪人，刚揉了两个雪球，爪子就冻僵了。帮我织双冬青手套吧。","delay":40},{"id":"otter","title":"去灯塔值班","recipe":"crew","theme":"snow","coins":45,"body":"到灯塔啦，衣服很暖和。我本来想拍海鸥，结果它抢了我的午饭。照片下次补。","from":"蓝湾码头 · 水獭阿潮","place":"海边","request":"明天坐船去灯塔，船上没有暖气。我想穿件月夜圆领毛衣。","delay":45},{"id":"hedgehog","title":"栗子店开张","recipe":"cardigan","theme":"bakery","coins":50,"body":"第一天卖掉七袋栗子！开衫口袋装零钱很方便。收摊才发现，自己一颗都没吃上。","from":"栗子街 · 刺猬栗栗","place":"小镇","request":"栗子店明天开门，天没亮就得出摊。帮我织件新春开衫吧，热了好脱。","delay":50},{"id":"deer","title":"向导也怕冷","recipe":"cable","theme":"garden","coins":50,"body":"顺利到湖边了。小鸭一路问了二十次“还有多远”，我现在需要坐一会儿。毛衣没白带！","from":"苔藓森林 · 小鹿森森","place":"森林","request":"明早要带小鸭走森林小路。雾大又冷，想要件厚实的冬青麻花毛衣。","delay":45},{"id":"penguin","title":"出门看极光","recipe":"hoodie","theme":"snow","coins":55,"body":"等了好久才看到极光，幸好有帽子。同行的朋友睡着了，我拍了照片给他看。","from":"北方车站 · 企鹅团团","place":"雪山","request":"车票买好了！晚上等极光要站很久，帮我织件月夜连帽毛衣吧。","delay":60},{"id":"squirrel","title":"野餐穿什么","recipe":"vest","theme":"sunset","coins":35,"body":"野餐很顺利，背心也没弄脏。剩下的橡果藏在哪儿了？等我想起来再告诉你。","from":"枫叶山丘 · 松鼠小果","place":"森林","request":"周末去野餐，我要搬一大篮吃的。想穿南瓜色背心，胳膊活动方便。","delay":30},{"id":"seal","title":"露天电影有点冷","recipe":"scarf","theme":"garden","coins":30,"body":"朋友全程裹着围巾，电影没看完就睡了。我叫醒他时，他问能不能再坐五分钟。","from":"贝壳沙滩 · 海豹泡泡","place":"海边","request":"沙滩上要放电影，朋友坚持坐第一排。那里最冷，帮我织条冬青围巾给他吧。","delay":40},{"id":"raccoon","title":"夜市手套","recipe":"mittens","theme":"bakery","coins":30,"body":"收摊后戴上特别暖和。今天少算了一枚零钱，找了半天，原来压在账本下面。","from":"灯笼夜市 · 浣熊阿团","place":"小镇","request":"夜市收摊后还要搬箱子，爪子都冻红了。想要双新春手套，干完活戴。","delay":35},{"id":"owl","title":"书店的新背心","recipe":"vest","theme":"snow","coins":40,"body":"今天整理完两个书架，一滴墨水都没洒。至于第三个书架，明天再说。","from":"旧书街 · 猫头鹰墨墨","place":"小镇","request":"旧毛衣的袖子老碰到墨水瓶。我想换件月夜背心，整理书架方便些。","delay":45},{"id":"panda","title":"茶会前的准备","recipe":"cardigan","theme":"garden","coins":50,"body":"茶会结束了，点心也吃光了。大家都问开衫哪儿买的，我说是你帮忙织的。","from":"竹林茶舍 · 熊猫圆圆","place":"森林","request":"朋友们要来喝茶，我得在门口接人。帮我织件冬青开衫吧，进屋就能脱。","delay":50},{"id":"dog","title":"第一次自己坐火车","recipe":"crew","theme":"bakery","coins":45,"body":"没坐错车！毛衣穿着刚好。倒是行李箱太重，上车时麻烦列车员抬了一下。","from":"南风列车 · 小狗豆包","place":"列车","request":"第一次自己坐长途火车，有点紧张。车上听说挺冷，想带件新春圆领毛衣。","delay":50},{"id":"mouse","title":"舞会的南瓜装","recipe":"hoodie","theme":"sunset","coins":55,"body":"我躲在门后吓人，结果先打了个喷嚏。计划失败，毛衣倒是被夸了好几次。","from":"南瓜广场 · 小鼠米粒","place":"小镇","request":"晚上有万圣节舞会，想穿南瓜连帽毛衣。帽子一拉，我就是南瓜怪！","delay":45},{"id":"alpaca","title":"剪毛后有点冷","recipe":"cable","theme":"bakery","coins":50,"body":"穿上不冷了！隔壁羊问我毛怎么长得这么快，我让它仔细看看袖口。","from":"云朵牧场 · 羊驼绵绵","place":"雪山","request":"刚剪完毛，山坡上又起风了。帮我织件新春麻花毛衣吧，厚一点。","delay":60},{"id":"cat","title":"给老板送顶帽子","recipe":"hat","theme":"sunset","coins":30,"body":"老板很喜欢，今天买菜就戴上了。他多煎了一条鱼给我，我觉得这个礼物送得很值。","from":"屋顶旅馆 · 花猫阿瓦","place":"小镇","request":"旅馆老板每天早起买菜，耳朵冻得红红的。我想送他一顶南瓜色帽子。","delay":30},{"id":"duck","title":"等雨停再走","recipe":"cardigan","theme":"snow","coins":50,"body":"终于晴了，开衫也收到了。我绕开了大水坑，但没绕开小水坑。还好衣服没湿。","from":"湖畔小站 · 小鸭点点","place":"月桥","request":"雨把行程耽误了，换洗的衣服也没干。想要件月夜开衫，等雨停穿着出发。","delay":40},{"id":"bear_return","title":"回程还差件毛衣","recipe":"cable","theme":"snow","coins":60,"body":"帽子和毛衣都穿上了，候车时一点不冷。包已经塞满，给你的饼干只好抱在手里。","from":"归途雪站 · 小熊松果","place":"列车","request":"上次那顶帽子一直戴着呢！回程车站挺冷，能再帮我织件月夜麻花毛衣吗？","delay":60,"requires":"bear"}];
orderDefs.unshift(...[{"id":"night_fox1","title":"第一章 · 第一次值夜班","recipe":"scarf","theme":"lantern","coins":35,"place":"森林","request":"今晚第一次值夜班，要带小刺猬走到桥头。我有点怕黑，也怕冷，想要条灯火围巾。","body":"把小刺猬送到桥头了！路上听见响动，我俩吓了一跳，结果是一只翻垃圾桶的浣熊。","delay":60,"series":"night","choices":["先认一遍路","约水獭在桥头等"],"answers":["我下午就去走一遍，顺便看看哪里有路灯。","问过啦，阿汀说他会等我们，让我别走错桥。"],"from":"山口驿站 · 小狐灯灯"},{"id":"night_otter1","title":"第二章 · 桥灯坏了","recipe":"mittens","theme":"mist","coins":45,"place":"月桥","request":"灯灯今晚要过桥，偏偏桥灯坏了。我修好后还得等他们，帮我织双雨雾手套吧。","body":"灯修好了，灯灯也带着小刺猬到了。等人的时候戴着手套，手总算没冻僵。","delay":60,"series":"night","choices":["带点热茶","先检查灯泡"],"answers":["茶装好了，还多带了两个杯子。","果然是灯泡松了，我带个备用的过去。"],"from":"雨桥渡口 · 水獭阿汀","requires":"night_fox1"},{"id":"night_owl1","title":"第三章 · 地图得重画","recipe":"vest","theme":"dawn","coins":55,"place":"小镇","request":"旧地图上有条路已经封了，我得跟大家重新走一遍。想穿晨光背心，走路不碍事。","body":"地图改好了，封路和厕所都标了。小刺猬提醒我：从树顶飞过去不算一条能走的路。","delay":60,"series":"night","choices":["把休息点标上","问问走路的邻居"],"answers":["加上了！还有一张长椅，坐三只小动物没问题。","小刺猬帮了大忙，他知道哪儿有不用爬台阶的小路。"],"from":"旧地图室 · 小鸮纸纸","requires":"night_otter1"},{"id":"night_fox2","title":"第四章 · 围巾借出去了","recipe":"polo","theme":"lantern","coins":60,"place":"森林","request":"小刺猬还想借围巾用一天，我答应了。今晚换件灯火翻领衫去接他，帮我织一件吧。","body":"这次小刺猬自己找到路口了。他把围巾还给我，还带了一袋饼干。袋子比他脸都大。","delay":60,"series":"night","choices":["带点吃的去等","提醒他看新地图"],"answers":["我带了面包。他要是晚到，我尽量不全吃完。","提醒过了。他说这次一定先看地图，再凭感觉走。"],"from":"山口驿站 · 小狐灯灯","requires":"night_owl1"},{"id":"night_otter2","title":"第五章 · 一起挂灯","recipe":"halfzip","theme":"mist","coins":70,"place":"月桥","request":"大家准备在桥上办个小灯会，我负责挂灯。忙起来容易热，想要件雨雾半拉链毛衣。","body":"灯都挂好了！有一串挂反了，不过大家说也能看。忙完拉上领口，站着聊天正合适。","delay":60,"series":"night","choices":["桥头也挂一盏","先把电线整理好"],"answers":["好，晚到的人一眼就能看到入口。","整理好了，大家走路不会踩到。兔兔也够不着。"],"from":"雨桥渡口 · 水獭阿汀","requires":"night_fox2"},{"id":"night_owl2","title":"最后一章 · 地图送到家","recipe":"cardigan","theme":"dawn","coins":80,"place":"小镇","request":"地图要装订了，我还得挨家送一份。帮我织件晨光开衫吧，口袋装便条和铅笔。","body":"地图送到你家了，猫猫和兔兔也画进去了。兔兔要求画像不能带便便，我同意了。","delay":60,"series":"night","choices":["留几页空白","加上猫猫和兔兔"],"answers":["留了两页，以后改路线就不用整本重印。","画好了。兔兔让我把耳朵画长点，我说已经够长了。"],"from":"旧地图室 · 小鸮纸纸","requires":"night_otter2"}]);
orderDefs.unshift(...[{"id": "classic_camellia1", "title": "山茶花来信 · 演出前的围巾", "recipe": "scarf", "theme": "garden", "coins": 35, "place": "小镇", "request": "我是小剧场的兔子演员小茶。今晚演出后要在门口送客，风有点大，想请你织条围巾。我会别上一朵白山茶，谢幕时你就能认出我啦。", "body": "围巾收到了！谢幕时花差点掉下来，幸好围巾接住了。散场后大家一起吃了热汤面，我给你留了一张节目单。", "choices": ["山茶花别牢一点", "演完记得吃晚饭"], "answers": ["这次用两枚别针，兔兔试着拽也没掉。", "好！我把面馆的位置写在节目单背面了。"], "series": "classics", "from": "山茶小剧场 · 兔子小茶", "delay": 35, "inspiration": "灵感：小仲马《茶花女》（1848）。本篇为原创动物故事，非原著复述。"}, {"id": "classic_camellia2", "title": "山茶花来信 · 没送出的礼物", "recipe": "bag", "theme": "bakery", "coins": 20, "place": "列车", "requires": "classic_camellia1", "request": "小茶要跟剧团出门了。我想送她一本小相册，却总觉得装得太随便。能织个小包吗？这次我打算亲手送，不再托别人带话。", "body": "赶上了！小茶说包刚好装下相册。原来她一直以为我不来看演出了，我们在站台上把话说开了。她还顺走了我的饼干。", "choices": ["把想说的话写下来", "直接去车站找她"], "answers": ["写了三行，没有用那些我自己也看不懂的词。", "去啦，早到了半小时，饼干倒是先吃完了。"], "series": "classics", "from": "车站书摊 · 松鼠阿栗", "delay": 45, "inspiration": "灵感：小仲马《茶花女》（1848）。本篇为原创动物故事，非原著复述。"}, {"id": "classic_camellia3", "title": "山茶花来信 · 回来一起喝茶", "recipe": "cardigan", "theme": "dawn", "coins": 65, "place": "小镇", "requires": "classic_camellia2", "request": "巡演结束，下周就回来！想请你织件开衫，坐在窗边拆信时穿。我们约好了周末喝茶，你和猫猫也来，兔兔的椅子我会留着。", "body": "大家都来了。开衫很合身，相册也添了新照片。兔兔把山茶花闻了一遍，最后还是去找饼干了。下回不用等演出，路过就进来坐坐。", "choices": ["带一盒点心", "带上还没织完的毛线"], "answers": ["那我多烧一壶水，点心盘已经洗好。", "当然，大家一起坐着做自己的事也很好。"], "series": "classics", "from": "山茶小剧场 · 兔子小茶", "delay": 55, "inspiration": "灵感：小仲马《茶花女》（1848）。本篇为原创动物故事，非原著复述。"}]);
// A small original story: the actual gifted bag survives into later visits.
function bunnyPocketStory(s=state){
 const b=s.bunny,r=b.pocketStory;
 if(!r||![0,1,2,3].includes(r.stage))b.pocketStory={stage:0,bag:null,givenVisit:0};
 const story=b.pocketStory;
 if(story.stage>=2&&(!bunnyWearable(story.bag)||story.bag.r!=='bag')){story.stage=1;story.bag=null}
 if(!Number.isInteger(story.givenVisit)||story.givenVisit<0)story.givenVisit=b.visits;
 return story;
}
function rememberBunnyBag(g){
 const r=bunnyPocketStory();if(r.stage!==1||g.r!=='bag')return;
 r.stage=2;r.bag=bunnyClothesCopy(g);r.givenVisit=state.bunny.visits;
 save();renderBunnyPocket();say('兔兔把松果装进小包：这回应该不会掉了！');
}
function continueBunnyPocket(){
 const r=bunnyPocketStory(),b=state.bunny;
 if(r.stage!==2||b.visits<=r.givenVisit||b.outfits.bag?.id!==r.bag.id)return;
 r.stage=3;save();renderBunnyPocket();
 say('兔兔从你织的小包里拿出松果：这次没丢，给你一颗。');
}
function drawPocketAcorn(ctx,x,y){
 ctx.fillStyle='#b78860';ctx.fillRect(x+2,y+4,8,7);ctx.fillRect(x+4,y+11,4,2);
 ctx.fillStyle='#795b48';ctx.fillRect(x,y+3,12,3);ctx.fillRect(x+3,y+1,6,2);ctx.fillRect(x+6,y-2,2,3);
 ctx.fillStyle='#dfb787';ctx.fillRect(x+3,y+6,2,3);
}
function renderBunnyPocket(){
 const host=document.querySelector('.mail-area');if(!host)return;
 let panel=$('bunnyPocketStory');if(!panel){panel=document.createElement('section');panel.id='bunnyPocketStory';panel.className='room-arrangement';host.prepend(panel)}
 const r=bunnyPocketStory();panel.replaceChildren();
 const title=document.createElement('h3');title.textContent='兔兔的兜兜 · '+['一颗也装不住','想要一个小包','等它带着小包回来','这次没丢'][r.stage];
 const text=document.createElement('p');text.className='section-note';text.textContent=[
 '兔兔把三颗松果塞进围巾，一低头，全滚出来了。「怎么又少了一颗？」它想找你织个小包。',
 '「有口袋就行，颜色你来挑！」送一只已经织好的小包，或花 45 秒织一只新的。自绘纹样也可以。',
 '兔兔已经把松果装好了。下次来访时，让它背着这只小包，它还有话想跟你说。',
 '兔兔把松果放在桌边：「这次没丢。给你一颗。」你送的小包，它还留着。'
 ][r.stage];panel.append(title,text);
 if(r.stage===0){const start=document.createElement('button');start.textContent='接下这个小委托';start.onclick=()=>{bunnyPocketStory().stage=1;save();renderBunnyPocket()};panel.append(start)}
 if(r.stage===1){
 const bags=collectionEntries().filter(g=>g.r==='bag'&&g.count>0);
 const select=document.createElement('select');select.id='pocketBagChoice';select.setAttribute('aria-label','选择送兔兔的小包');
 for(const g of bags)select.add(new Option(itemTitle(g)+' · '+g.rank,g.id));
 const send=document.createElement('button');send.textContent='把这只小包送给兔兔';send.disabled=!bags.length;
 send.onclick=()=>{const g=collectionEntries().find(g=>g.id===select.value&&g.r==='bag'&&g.count>0);if(g)giveBunny(g)};
 if(bags.length)panel.append(select);panel.append(send);
 const hint=document.createElement('p');hint.className='quiet-note';hint.textContent='编织区选择「小包」即可制作；赠送后自己的收藏仍保留，不需要指定主题或品质。';panel.append(hint);
 }
 if(r.stage>=2){
 const art=document.createElement('canvas');drawItem(art,r.bag);art.setAttribute('aria-label','送给兔兔的小包');art.style.cssText='width:72px;height:72px;image-rendering:pixelated';
 const label=document.createElement('p');label.className='quiet-note';label.textContent='兔兔记住的礼物：'+itemTitle(r.bag);panel.append(art,label);
 if(r.stage===2){const closet=document.createElement('button');closet.textContent='去兔兔衣橱搭配';closet.onclick=()=>switchTab('bunny');panel.append(closet)}
 if(r.stage===3){const keepsake=document.createElement('canvas');keepsake.width=48;keepsake.height=48;keepsake.style.cssText='width:72px;height:72px;image-rendering:pixelated';keepsake.setAttribute('role','img');keepsake.setAttribute('aria-label','兔兔送的松果纪念');const ctx=keepsake.getContext('2d');ctx.fillStyle='#f4ead8';ctx.fillRect(0,0,48,48);ctx.scale(2,2);drawPocketAcorn(ctx,6,6);const note=document.createElement('p');note.className='quiet-note';note.textContent='来访纪念 · 一颗没弄丢的松果（已保存）';panel.append(keepsake,note)}
 }
}

function fresh(){const s={paceVersion:2,...freshExtras(),mail:{sent:{},page:0,filter:'new'},play:freshPlay(),version:VERSION,food:65,mood:70,sleeping:false,coins:30,seconds:0,recipe:'scarf',theme:'garden',patternId:'',patternLayout:'original',work:false,running:false,lastTick:Date.now(),progress:{},owned:{},custom:{},gifts:[],inventory:{},equipped:{head:null,body:null,wall:null,rug:null,plant:null,lamp:null,shelf:null,display:null},orders:{},patterns:[],made:0};normalizeHome(s);return s}
const clone=x=>JSON.parse(JSON.stringify(x));
function validNumber(n,min=0,max=1e9){return typeof n==='number'&&Number.isFinite(n)&&n>=min&&n<=max}
function validate(s){if(!s||s.version!==VERSION||!validNumber(s.coins)||!validNumber(s.food,0,100)||!validNumber(s.mood,0,100)||!validNumber(s.seconds)||!validNumber(s.made)||!validNumber(s.lastTick,0,Date.now()+86400000)||!recipes[s.recipe]||!themes[s.theme]||typeof s.running!=='boolean'||typeof s.work!=='boolean'||typeof s.sleeping!=='boolean')throw Error('这份存档格式不正确。');for(const k of ['progress','owned','inventory','orders','equipped','custom'])if(!s[k]||typeof s[k]!=='object'||Array.isArray(s[k]))throw Error('存档缺少 '+k);for(const [k,v]of Object.entries(s.progress))if(!validNumber(v,0,10800))throw Error('进度不正确');for(const k of ['owned','inventory'])for(const [id,n]of Object.entries(s[k]))if(!Number.isInteger(n)||!validNumber(n,0,1000000))throw Error('数量不正确');if(!Array.isArray(s.gifts)||s.gifts.length>2000||!Array.isArray(s.patterns)||s.patterns.length>24)throw Error('存档内容过大');for(const p of s.patterns)if(!validPattern(p))throw Error('纹样不正确');for(const g of [...s.gifts,...Object.values(s.custom)])if(!g||!recipes[g.r]||!themes[g.c]||!ranks[g.rank]||(g.pattern&&!validPattern(g.pattern)))throw Error('收藏不正确');if(JSON.stringify(s).length>2000000)throw Error('存档过大');normalizePlay(s);normalizeMail(s);normalizeExtras(s);normalizeHome(s);if(!['original','repeat'].includes(s.patternLayout))s.patternLayout='original';if(!s.paceVersion){for(const key in s.progress){const r=key.split('-')[0];if(recipes[r])s.progress[key]=s.progress[key]/(s.made===0?20:oldRecipeSeconds[r])*recipes[r].seconds}s.paceVersion=2;s.running=false;s.play.focus.running=false}if((s.paceVersion||0)<2){const previous={scarf:3000,mittens:4500,hat:4500,crew:6000,cable:9000,cardigan:9000,vest:6000,hoodie:10500,polo:7500,halfzip:9000,fairisle:10500,sailor:9000,socks:30,bag:45};const active=s.recipe+'-'+s.theme+'-'+(s.patternId||'base');if(s.running&&s.work&&!s.sleeping)s.progress[active]=(s.progress[active]||0)+Math.min(28800,Math.max(0,(Date.now()-s.lastTick)/1000));for(const key in s.progress){const r=key.split('-')[0];if(previous[r])s.progress[key]=Math.min(1,s.progress[key]/previous[r])*recipes[r].seconds}s.lastTick=Date.now();s.paceVersion=2}return s}
function validPattern(p){return p&&typeof p.id==='string'&&p.id.length<80&&typeof p.name==='string'&&p.name.length<=18&&Array.isArray(p.cells)&&[64,256].includes(p.cells.length)&&(p.size===undefined||([8,16].includes(p.size)&&p.size*p.size===p.cells.length))&&p.cells.every(c=>c===null||/^#[a-f0-9]{6}$/i.test(c))}
function load(){try{const raw=localStorage.getItem(STORE);if(raw)return validate(JSON.parse(raw))}catch{}const s=fresh();if(TEST_MODE)return s;try{const old=JSON.parse(localStorage.getItem('window-cat-v1'));if(old){if(validNumber(old.food,0,100))s.food=old.food;if(validNumber(old.mood,0,100))s.mood=old.mood;s.sleeping=old.sleeping===true}const c=JSON.parse(localStorage.getItem('window-cat-crafts-v1'));if(c){if(validNumber(c.seconds))s.seconds=c.seconds;if(recipes[c.recipe])s.recipe=c.recipe;if(themes[c.channel])s.theme=c.channel;for(const r in recipes)for(const t in themes){const id=r+'-'+t;if(validNumber(c.progress?.[id],0,120))s.progress[id+'-base']=c.progress[id];for(const rank in ranks){const n=c.owned?.[id+'-'+rank]??(rank==='R'?c.owned?.[id]:0);if(Number.isInteger(n)&&n>0){s.owned[id+'-'+rank]=n;s.made+=n}}}}}catch{}return s}
function freshPlay(){return{completed:0,tasks:[],focus:{running:false,duration:1500,remaining:1500,lastTick:Date.now(),result:''}}}
function normalizePlay(s){if(!s.play){s.play=freshPlay();return}const p=s.play,f=p.focus;if(f)f.running=false;if(f&&!f.phase)f.phase='work';if(f&&!['work','break'].includes(f.phase))throw Error('专注阶段不正确');if(!Number.isInteger(p.completed)||!validNumber(p.completed,0,1000000)||!Array.isArray(p.tasks)||p.tasks.length>30||!f||typeof f.running!=='boolean'||![60,900,1500,2700].includes(f.duration)||!validNumber(f.remaining,0,Math.max(300,f.duration))||!validNumber(f.lastTick,0,Date.now()+86400000)||typeof f.result!=='string'||f.result.length>200)throw Error('专注存档格式不正确');for(const t of p.tasks)if(typeof t.id!=='string'||typeof t.text!=='string'||t.text.length>80||typeof t.done!=='boolean')throw Error('清单格式不正确');if(f.result.includes('种子')||f.result.includes('植物')||f.result.includes('花园'))f.result='';}
function freshExtras(){return{petName:'小花',bunny:{active:false,leaveAt:0,nextAt:Date.now()+180000,mess:[],chewed:false,visits:0,gifted:false,giftDue:0,wardrobe:[],outfits:{head:null,body:null,neck:null,bag:null}}}}
function normalizeExtras(s){if(!s.petName)s.petName='小花';if(typeof s.petName!=='string'||[...s.petName].length>12)throw Error('宠物名字不正确');if(!s.bunny)s.bunny=freshExtras().bunny;const b=s.bunny;if(typeof b.active!=='boolean'||typeof b.chewed!=='boolean'||!Array.isArray(b.mess)||b.mess.length>5||!validNumber(b.nextAt,0,Number.MAX_SAFE_INTEGER)||!validNumber(b.leaveAt,0,Number.MAX_SAFE_INTEGER)||!Number.isInteger(b.visits)||b.visits<0)throw Error('兔子来访存档不正确');for(const m of b.mess)if(!validNumber(m.x,30,610)||!validNumber(m.y,280,350))throw Error('兔子残局位置不正确');if(!validNumber(b.giftDue,0,Number.MAX_SAFE_INTEGER))b.giftDue=0;if(!validNumber(b.repairAt,0,Date.now()+60000))b.repairAt=0;if(typeof b.damagedId!=='string')b.damagedId=null;if(b.outfit&&(!recipes[b.outfit.r]||!themes[b.outfit.c]||!ranks[b.outfit.rank]||(b.outfit.pattern&&!validPattern(b.outfit.pattern))))b.outfit=null;normalizeBunnyWardrobe(b);bunnyPocketStory(s)}
function visitBunny(now=Date.now()){const b=state.bunny;if(b.active)return;if(b.mess.length||b.chewed){toast('先把上次留下的残局收拾好，兔兔下次再来。');return}b.active=true;b.visits++;b.leaveAt=now+45000;b.nextAt=now+240000+Math.random()*180000;b.mess=[{x:160,y:316},{x:449,y:330},{x:245,y:342}];b.chewed=true;b.damagedId=state.equipped.display?.id||(state.equipped.body?.source==='craft'?state.equipped.body.id:null);b.repairAt=0;b.gifted=false;const roll=new Uint32Array(1);crypto.getRandomValues(roll);b.giftDue=roll[0]/4294967296<.3?now+30000:0;b.pendingScarf=b.giftDue?randomBunnyScarf().key:null;save();say('咦，垂耳兔又溜进来了……我的围巾呀！');renderBunny();continueBunnyPocket()}
function settleBunny(now=Date.now()){const b=state.bunny;let changed=false;if(b.repairAt&&now>=b.repairAt){b.chewed=false;b.repairAt=0;b.damagedId=null;changed=true;if(!document.hidden)say('补好了！这几针是兔兔专属的纪念。')}if(b.active&&b.giftDue&&!b.gifted&&now>=b.giftDue){const v=bunnyScarves.find(v=>v.key===b.pendingScarf)||randomBunnyScarf(),g=bunnyGift(v,now);state.owned[g.id]=(state.owned[g.id]||0)+1;b.pendingScarf=null;state.gifts.push(g);b.gifted=true;b.giftDue=0;changed=true;if(!document.hidden)say('兔兔留下了一条腊肠狗围巾……这算是赔礼吗？')}if(b.active&&now>=b.leaveAt){b.active=false;changed=true}if(!b.active&&!document.hidden&&now>=b.nextAt&&!b.mess.length&&!b.chewed){visitBunny(now);return}if(changed){save();renderBunny();renderAlbum()}}
function bunnyWearable(g){return g&&typeof g.id==='string'&&g.id.length<=180&&recipes[g.r]&&!homeRecipe(g.r)&&!['socks','mittens'].includes(g.r)&&themes[g.c]&&ranks[g.rank]&&(!g.pattern||validPattern(g.pattern))}
function bunnyClothesCopy(g){return {id:g.id,r:g.r,c:g.c,rank:g.rank,pattern:g.pattern?clone(g.pattern):null,finishStyle:g.finishStyle||'',variant:g.variant||null}}

function bunnySlot(g){return g.r==='hat'?'head':g.r==='bag'?'bag':['scarf','sausage'].includes(g.r)?'neck':'body'}
function bunnyIsWearing(id){return Object.values(state.bunny.outfits||{}).some(g=>g?.id===id)}
function syncBunnyOutfit(b){b.outfit=b.outfits.body||b.outfits.neck||b.outfits.bag||b.outfits.head||null}
function normalizeBunnyWardrobe(b){const unique=new Map();for(const g of Array.isArray(b.wardrobe)?b.wardrobe:[])if(bunnyWearable(g))unique.set(g.id,bunnyClothesCopy(g));const hadSlots=b.outfits&&typeof b.outfits==='object'&&!Array.isArray(b.outfits);const slots=hadSlots?b.outfits:{};if(!hadSlots&&bunnyWearable(b.outfit))slots[bunnySlot(b.outfit)]=b.outfit;b.outfits={head:null,body:null,neck:null,bag:null};for(const slot of Object.keys(b.outfits)){const g=slots[slot];if(bunnyWearable(g)&&bunnySlot(g)===slot){b.outfits[slot]=bunnyClothesCopy(g);unique.set(g.id,bunnyClothesCopy(g))}}b.wardrobe=[...unique.values()];syncBunnyOutfit(b)}
function changeBunnyClothes(id){const b=state.bunny,g=b.wardrobe.find(g=>g.id===id);if(!g)return;if(b.chewed&&b.damagedId===id){toast('这件作品正在等修补，先换另一件吧。');renderBunnyWardrobe();return}const slot=bunnySlot(g);b.outfits[slot]=b.outfits[slot]?.id===id?null:bunnyClothesCopy(g);syncBunnyOutfit(b);save();render();renderAlbum();renderBunnyWardrobe();toast(b.outfits[slot]?'已换上这件，其余搭配保留。':'已脱下这件，仍保留在兔兔衣橱里。')}
function clearBunnyClothes(){state.bunny.outfits={head:null,body:null,neck:null,bag:null};syncBunnyOutfit(state.bunny);save();render();renderAlbum();renderBunnyWardrobe()}
function renderBunnyPreview(){const canvas=$('bunnyPreview');if(!canvas)return;const ctx=canvas.getContext('2d');ctx.imageSmoothingEnabled=false;ctx.fillStyle='#f4ead8';ctx.fillRect(0,0,260,280);ctx.fillStyle='#e7d8bf';ctx.fillRect(18,16,224,248);ctx.fillStyle='#f9f3e8';ctx.fillRect(23,21,214,238);ctx.fillStyle='#d8c5a8';ctx.fillRect(45,225,170,8);const previous=rc;try{rc=ctx;ctx.save();ctx.translate(130,226);ctx.scale(3,3);drawBunnyModel(1000,state.bunny,true);ctx.restore()}finally{rc=previous}}
function renderBunnyWardrobe(){const grid=$('bunnyWardrobeGrid');if(!grid)return;const b=state.bunny;grid.replaceChildren();const worn=Object.values(b.outfits||{}).filter(Boolean);$('bunnyWardrobeCurrent').textContent=worn.length?'当前搭配：'+worn.map(g=>itemTitle(g)).join(' ＋ '):'当前穿搭：兔兔自己的白毛毛';$('bunnyWardrobeEmpty').hidden=b.wardrobe.length>0;$('bunnyUndress').disabled=!worn.length;for(const [slot,label]of Object.entries({head:'帽子',body:'衣服',neck:'围巾',bag:'包包'})){const select=$('bunnySlot_'+slot);select.replaceChildren(new Option('不穿戴'+label,''),...b.wardrobe.filter(g=>bunnySlot(g)===slot).map(g=>new Option(itemTitle(g)+' · '+g.rank,g.id)));select.value=b.outfits[slot]?.id||'';select.onchange=()=>{if(select.value)changeBunnyClothes(select.value);else{b.outfits[slot]=null;syncBunnyOutfit(b);save();render();renderAlbum();renderBunnyWardrobe()}}}for(const g of b.wardrobe){const card=document.createElement('article');card.className='card';const art=document.createElement('canvas');drawItem(art,g);const name=document.createElement('strong');name.textContent=itemTitle(g);const note=document.createElement('small');note.textContent=g.rank+' · 已送给兔兔';const button=document.createElement('button');button.textContent=bunnyIsWearing(g.id)?'脱下这一件':'给兔兔穿上';button.onclick=()=>changeBunnyClothes(g.id);if(b.chewed&&b.damagedId===g.id){note.textContent+=' · 等待修补';button.disabled=true}card.append(art,name,note,button);grid.append(card)}renderBunnyPreview()}

function giveBunny(g){if(!bunnyWearable(g)||!(g.count>0))return;if(state.bunny.chewed&&state.bunny.damagedId===g.id){toast('先修补好这件作品，再送兔兔穿。');return}normalizeBunnyWardrobe(state.bunny);const outfit=bunnyClothesCopy(g);if(!state.bunny.wardrobe.some(x=>x.id===g.id))state.bunny.wardrobe.push(outfit);state.bunny.outfits[bunnySlot(g)]=bunnyClothesCopy(g);syncBunnyOutfit(state.bunny);save();render();renderAlbum();renderBunnyWardrobe();say(state.bunny.active?'兔兔换好了！之前的衣服都收在兔兔衣橱里。':'礼物已经放进兔兔衣橱，下次来就穿这件。');rememberBunnyBag(g)}
$('removeBunnyOutfit').onclick=clearBunnyClothes;$('bunnyUndress').onclick=clearBunnyClothes;$('openBunnyWardrobe').onclick=()=>{switchTab('bunny');$('bunnyWardrobeSection').scrollIntoView({block:'start',behavior:reduceMotion.matches?'auto':'smooth'})};
function drawBunnyOutfit(g){drawBunnyOutfitBase(g);if(g){atelierWorn(g,true);finishWorn(g,true)}if(!g||g.rank==='R')return;if(g.r==='hat'){return}else if(g.r==='bag'){qualityTrim(rc,g,8,3,12,true);qualityBadge(rc,g,16,-5,true)}else if(g.r==='scarf'||g.r==='sausage'){qualityTrim(rc,g,6,-2,8,true);qualityBadge(rc,g,-10,-14,true)}else{qualityTrim(rc,g,-11,-3,22,true);qualityBadge(rc,g,7,-13,true)}wornSparkles(g,true)}
function drawBunnyOutfitBase(g){if(!g)return;const color=fabricPalette(g).base,accent=fabricPalette(g).accent;if(g.r==='hat'){drawKnittedHat(g,true);return}if(g.r==='bag'){line(-10,-14,13,-3,accent,2);wornPatch(g,8,-6,12,11,3,6);wornMotif(g,10,-4,1);return}if(g.r==='scarf'||g.r==='sausage'){wornPatch(g,-12,-14,24,3,2,0);wornPatch(g,6,-11,8,10,6,4);wornMotif(g,6,-10,1);return}wornPatch(g,-12,-14,24,12,6,9);box(-12,-2,24,2,accent);if(['cardigan','halfzip','polo','sailor'].includes(g.r)){box(0,-12,2,10,accent);wornMotif(g,-10,-11,1)}else wornMotif(g,-4,-11,1)}
function renderBunny(){const b=state.bunny;$('bunnyOutfitNote').textContent=b.outfit?'兔兔穿着 '+Object.values(b.outfits).filter(Boolean).length+' 件手作，下次来会保留这套搭配。':'在已拥有的图鉴中选择「送兔兔穿」，兔兔会记住你的礼物。收藏仍保留。';$('removeBunnyOutfit').disabled=!b.outfit;$('bunnyStatus').textContent=b.active?'垂耳兔正在串门':b.mess.length||b.chewed?'兔兔离开了，留下一点小残局':'偶尔串门的垂耳白兔';$('cleanMess').textContent='收拾便便'+(b.mess.length?' · '+b.mess.length+' 处':'');$('cleanMess').disabled=!b.mess.length||!!b.repairAt||activity==='clean';$('mendScarf').disabled=!b.chewed||!!b.repairAt||activity==='clean';$('mendScarf').textContent=b.repairAt?'修补中 · '+Math.max(0,Math.ceil((b.repairAt-Date.now())/1000))+' 秒':'修补破损 · 20 秒';for(const id of ['petBunny','feedBunny','byeBunny'])$(id).disabled=!b.active;$('inviteBunny').disabled=b.active||!!b.mess.length||b.chewed||Date.now()<b.nextAt;$('bunnyNote').textContent=b.chewed?(b.damagedId?'兔兔啃坏了一件摆放中的作品，图鉴已标记破损。':'围巾样布被兔兔啃破了。')+'修补需 20 秒，不消耗毛线币。':'每次来访 30% 概率赠礼：焦糖 38%、奶油 26%、蓝莓 15%、冬青 9%、送福 4.5%、补丁 2.5%、隐藏 5%（赠礼内概率）。独立随机，无保底；礼物安静进篮。';}
function drawBunny(t){const b=state.bunny;for(const m of b.mess){box(m.x,m.y,9,4,'#846544');box(m.x+2,m.y-3,6,4,'#9d7d55');box(m.x+4,m.y-5,3,3,'#b0956c')}if(b.chewed){box(380,313,32,6,'#c28d78');box(390,313,4,4,'#aa7449');box(402,315,4,4,'#aa7449');for(let i=0;i<5;i++)box(380+i*7,319+(i%2)*2,1,5,'#c28d78')}if(!b.active){bunnyScene.active=false;return}const pose=bunnyScenePose(t);box(Math.round(pose.x)-15,304,30,3,'#65534225');rc.save();rc.translate(Math.round(pose.x),pose.y);// Rounded stepped silhouette, long soft ears, and tiny tucked paws.
bunnyPoseSquash=pose.squash||0;bunnyRenderActivity=pose.kind;
drawBunnyModel(t,b);bunnyPoseSquash=0;
if(pose.kind==='groom'){const lift=reduceMotion.matches?0:Math.floor(t/240)%2*3;box(-10,-28-lift,8,7,'#fffaf0');box(4,-28-lift,8,7,'#fffaf0')}
if(pose.kind==='sniff'){box(0,-25,4,2,'#d49c9a');if(!reduceMotion.matches&&Math.floor(t/300)%2)box(4,-25,2,1,'#eed4c8')}
if(pose.kind==='toy'){const push=reduceMotion.matches?0:Math.floor(t/350)%3*3;frameBox(15+push,-9,13,9,'#d2b98e','#a78a65',1);box(17+push,-7,9,1,'#eddbb8')}
rc.restore()}
function drawBunnyModel(t,b,preview=false){box(-17,-20,32,19,'#d9cebd');box(-20,-16,38,13,'#eee4d3');box(-14,-24,26,21,'#fff8eb');box(-9,-22,19,17,'#fff8eb');
// Cream coat, wide cheek fur and warm-grey ears from the user's rabbit.
box(-10,-43,20,3,'#d9cebd');box(-14,-40,28,20,'#d9cebd');
box(-18,-34,36,13,'#eee4d3');box(-14,-39,28,21,'#fff8eb');
box(-17,-33,34,12,'#fff8eb');box(-13,-23,26,7,'#eee4d3');
box(-18,-27,3,5,'#fff8eb');box(15,-27,3,5,'#fff8eb');
box(-10,-42,7,2,'#fff8eb');box(-2,-44,5,3,'#fff8eb');box(5,-42,5,2,'#fff8eb');

const earPose=bunnyEarPose(t,preview),ear=earPose.offset;
box(-21,-39,9,8,'#d9cebd');box(-25,-34,11,16,'#eee4d3');
box(-27,-24,10,12+ear,'#d9cebd');box(-25,-13+ear,7,4,'#eee4d3');
box(-22,-32,4,17,'#e7c4b9');box(-25,-23,3,9,'#d9cebd');
const raised=earPose.raised&&!b.outfits?.head;
if(raised){box(12,-47,9,10,'#d9cebd');box(15,-57,9,14,'#eee4d3');box(17,-61,6,5,'#eee4d3');box(17,-55,4,13,'#e7c4b9');box(22,-54,2,9,'#d9cebd');box(12,-41,7,6,'#fff8eb')}
else{box(13,-40,9,10,'#d9cebd');box(17,-35,10,17,'#eee4d3');box(20,-24,8,12-ear,'#d9cebd');box(19,-13-ear,7,4,'#eee4d3');box(19,-31,4,16,'#e7c4b9')}
if(!preview&&(t<bunnyHappyUntil||t%4400<140)){box(-12,-30,4,1,'#504941');box(8,-30,4,1,'#504941')}
else{for(const x of [-12,8]){box(x,-33,4,6,'#302f2d');box(x,-32,1,2,'#fefcf5');}}
box(-10,-25,7,3,'#fff8eb');box(4,-25,7,3,'#fff8eb');
box(-2,-26,4,1,'#d5a59e');box(-1,-25,2,1,'#b78681');

box(0,-24,1,2,'#c1af9b');
for(const slot of ['body','neck','bag','head'])drawBunnyOutfit(b.outfits?.[slot]);box(-15,-3,10,5,'#fff8ee');box(5,-3,10,5,'#fff8ee');box(-24,-14,8,8,'#f9f1e5');box(-25,-12,9,4,'#fffaf0');
if(!preview&&t<bunnyHappyUntil){rc.fillStyle='#c36c79';rc.font='14px sans-serif';rc.fillText('♥',-3,-51)}if(!preview&&t<bunnySnackUntil){box(-3,-23,5,11,'#df964d');box(-2,-25,5,3,'#7b9862')}}
let lastSpeechAt=Date.now(),nextMurmur=Date.now()+45000;
const murmurs={idle:['今天的阳光，像一团没绕好的毛线。','你忙你的，我把尾巴收好一点。','如果毛线也会做梦，会梦到什么呢？','刚刚听见邮筒响了……也可能是我的肚子。','这里有你坐过的温度。'],knit:['再织一行，再抬头看看你。','这一针有一点歪，不过摸起来很软。','领口要松一点，才装得下一个大大的哈欠。','电视里下雪了，我想换一团暖色的线。','麻花绕来绕去，最后还是会见面的。','这件毛衣的口袋，可以装一颗小小的勇气。'],sleep:['呼……梦里也有一篮毛线。','晚安。明天再把袖子织完。'],bunny:['兔兔看起来很乖。只是看起来。','我数过了，围巾少的那几针一定不是风吹的。','它用腊肠狗围巾道歉的样子，还挺熟练。']};
function murmur(now){if(document.hidden||now<nextMurmur||now-lastSpeechAt<18000)return;const kind=state.bunny.active||state.bunny.chewed?'bunny':state.sleeping?'sleep':state.running?'knit':'idle',lines=murmurs[kind];say(lines[Math.floor(Math.random()*lines.length)]);nextMurmur=now+40000+Math.random()*25000}
function updatePetName(){document.title=(TEST_MODE?'测试小屋 · ':'')+state.petName+'的毛线小屋';$('petNameLabel').textContent=state.petName+'的毛线小屋';$('room').setAttribute('aria-label',state.petName+'在像素小屋里活动，编织时坐在电视旁挥动织针');$('giftTitle').textContent=state.petName+'的礼物篮';document.querySelector('.room-panel').setAttribute('aria-label',state.petName+'的家');document.querySelector('#basket span').textContent='看看'+state.petName+'的心意 →'}

let state=load(),account=null,remoteRevision=null,dirty=false,syncBusy=false,syncBlocked=false,accountReady=false,toastTimer,shopFilter='all',activeTab='shop',saveCounter=0;
function toast(t){$('toast').textContent=t.replaceAll('小花',state.petName);$('toast').classList.add('show');clearTimeout(toastTimer);toastTimer=setTimeout(()=>$('toast').classList.remove('show'),3500)}
function save(){try{localStorage.setItem(TEST_MODE?STORE:account?'calico-account-'+account.id:STORE,JSON.stringify(state));$('saveStatus').textContent=account?'账号存档 · 待同步':TEST_MODE?'测试存档 · 与正式游戏隔离':'访客存档 · 已保存在当前浏览器'}catch{$('saveStatus').textContent='浏览器存储不可用，请导出备份'}dirty=true}
function say(t){$('roomSpeech').textContent=t.replaceAll('小花',state.petName);lastSpeechAt=Date.now()}
function signature(){return state.recipe+'-'+state.theme+'-'+(state.patternId||'base')+(state.patternId&&state.patternLayout==='repeat'?'|repeat':'')+(selectedFinish()?'~s='+selectedFinish():'')+(homeRecipe(state.recipe)&&state.homeLayout!=='repeat'?'~h='+state.homeLayout:'')}
function duration(){return recipes[state.recipe].seconds}
function currentPattern(){const p=allPatterns().find(p=>p.id===state.patternId);return p?(state.patternLayout==='repeat'?{...p,mode:'repeat'}:p):null}
function randomRank(){const a=new Uint32Array(1);crypto.getRandomValues(a);const n=a[0]/4294967296;return n<.7?'R':n<.95?'SR':'SSR'}
function finishOne(){const r=state.recipe,c=state.theme,rank=randomRank(),p=currentPattern(),id=r+'-'+c+'-'+rank,gift={r,c,rank,reward:craftReward(r,rank),at:Date.now(),pattern:p?clone(p):null,finishStyle:selectedFinish(),homeLayout:homeRecipe(r)?state.homeLayout:undefined};if(p||gift.finishStyle||(homeRecipe(r)&&state.homeLayout!=='repeat')){const customId=id+'-'+(p?.id||'base')+(p?.mode==='repeat'?'|repeat':'')+(gift.finishStyle?'~s='+gift.finishStyle:'')+(homeRecipe(r)&&state.homeLayout!=='repeat'?'~h='+state.homeLayout:'');gift.customId=customId;state.custom[customId]={...gift,count:(state.custom[customId]?.count||0)+1}}else state.owned[id]=(state.owned[id]||0)+1;state.gifts.push(gift);state.coins+=gift.reward;state.made++;gainCraft(gift);state.mood=Math.min(100,state.mood+3);for(const o of orderDefs)if(o.recipe===r&&o.theme===c&&state.orders[o.id]==='accepted')state.orders[o.id]='ready';return gift}
function settle(now=Date.now()){const count=settleKnitting(now);state.lastTick=now;return count}
function settleKnitting(now){settleBunny(now);murmur(now);settleLetters(now);const previous=state.lastTick;state.lastTick=now;if(!state.running||state.sleeping)return 0;let seconds=Math.max(0,(now-previous)/1000);if(state.work)seconds=Math.min(seconds,8*3600);else if(document.hidden||seconds>3)return 0;let count=0;const id=signature();while(seconds>0&&state.running){const remaining=Math.max(0,duration()-(state.progress[id]||0));const used=Math.min(seconds,remaining);state.progress[id]=(state.progress[id]||0)+used;state.seconds+=used;seconds-=used;if(state.progress[id]>=duration()-.00001){state.progress[id]=0;finishOne();count++;state.running=false;if(count>=480)break}else break}if(count){save();renderLists();if(!document.hidden)say('小花把 '+count+' 份新礼物放进了篮子，忙完再看吧。')}return count}
function pause(){settle();state.running=false;state.lastTick=Date.now();save();render()}
function selectedSetup(){state.recipe=$('recipe').value;state.theme=$('channel').value;state.patternId=$('patternChoice').value;state.patternLayout=$('patternLayout').value;save();render()}
$('cleanMess').onclick=()=>{if(!state.bunny.mess.length||state.bunny.repairAt||activity==='clean')return;if(state.sleeping){toast('先叫醒猫猫，再一起收拾。');return}pause();activity='clean';cleanStarted=0;say('小铲子出动，兔兔你先站旁边。')};
$('mendScarf').onclick=()=>{if(!state.bunny.chewed||state.bunny.repairAt||activity==='clean')return;if(state.sleeping){toast('先叫醒猫猫再修补。');return}pause();state.bunny.repairAt=Date.now()+20000;activity='mend';save();render();renderAlbum();say('破掉的地方，要一针一针补回来。')};
$('petBunny').onclick=()=>{if(!state.bunny.active)return;bunnyHappyUntil=performance.now()+4000;say('摸摸长耳朵……这次不许啃围巾哦。')};
$('feedBunny').onclick=()=>{if(!state.bunny.active)return;bunnyHappyUntil=performance.now()+5000;bunnySnackUntil=performance.now()+5000;say('给你一小片胡萝卜，慢慢嚼。')};
$('byeBunny').onclick=()=>{const b=state.bunny;if(!b.active)return;b.active=false;b.giftDue=0;b.nextAt=Date.now()+300000;save();render();say('兔兔回家啦，下次带着好习惯再来。')};
$('inviteBunny').onclick=()=>{if(Date.now()<state.bunny.nextAt)return;visitBunny()};
$('renamePet').onclick=()=>{$('petNameInput').value=state.petName;$('nameError').textContent='';$('nameDialog').showModal();$('petNameInput').focus()};$('cancelName').onclick=()=>$('nameDialog').close();
$('nameForm').onsubmit=e=>{e.preventDefault();const name=$('petNameInput').value.trim();if(!name||[...name].length>12){$('nameError').textContent='请输入 1～12 个字的名字。';return}state.petName=name;save();render();say('以后就叫我'+name+'啦。这个名字软软的，我喜欢。');$('nameDialog').close()};
$('recipe').onchange=selectedSetup;$('channel').onchange=selectedSetup;$('patternChoice').onchange=selectedSetup;$('patternLayout').onchange=selectedSetup;
$('workMode').onchange=()=>{settle();state.work=$('workMode').checked;state.lastTick=Date.now();save();render()};
$('knit').onclick=()=>{if(state.bunny.repairAt||activity==='clean'){toast('先把小残局收拾好，再继续编织。');return}if(!recipes[state.recipe].quick){settle();if(state.running){state.running=false;save();render();return}if(state.sleeping||activity==='eat'){toast('等猫猫醒来、吃好再继续织。');return}state.running=true;state.lastTick=Date.now();save();render();say('我继续织，你可以工作，也可以休息。');return}if(state.running){pause();return}if(state.sleeping||activity==='eat'){toast('等猫猫醒来、吃好再织小样吧。');return}settle();state.running=true;state.work=true;state.lastTick=Date.now();save();render();say('先织一件小作品看看纹样，织好就收进篮子。')};
$('pat').onclick=()=>{if(state.sleeping){say('嘘，小花正做着毛线球的梦。');return}state.mood=Math.min(100,state.mood+8);heartUntil=performance.now()+1600;save();render();say('呼噜呼噜……小花蹭了蹭你的手。')};
$('feed').onclick=()=>feedCat(20,2,'日常猫粮');
function feedCat(food,mood,name){if(state.bunny.repairAt||activity==='clean'){toast('等猫猫忙完手里的活，再来吃饭。');return false}if(state.sleeping){toast('小花睡着了，叫醒后再吃吧。');return false}if(state.food>=100){toast('已经吃饱啦，这份先留着。');return false}pause();state.food=Math.min(100,state.food+food);state.mood=Math.min(100,state.mood+mood);activity='eat';catTarget=78;activityEnd=performance.now()+Math.abs(catX-78)/62*1000+5000;save();render();say('啊呜，'+name+'真好吃。');return true}
$('sleep').onclick=()=>{if(state.bunny.repairAt||activity==='clean'){toast('等猫猫收拾完再休息。');return}pause();state.sleeping=!state.sleeping;activity=state.sleeping?'sleep':'idle';catTarget=state.sleeping?555:320;save();render();say(state.sleeping?'睡一觉，醒来再织。':'伸个懒腰，又能陪你啦。')};
function timeLabel(n){n=Math.floor(n);const h=Math.floor(n/3600);return(h?h+':':'')+String(Math.floor(n/60)%60).padStart(2,'0')+':'+String(n%60).padStart(2,'0')}
function unfinishedProjects(){return Object.entries(state.progress).flatMap(([key,progress])=>{const [r,c,...parts]=key.split('-'),rawParts=parts.join('-').split('~'),rawPid=rawParts[0],style=rawParts.find(v=>v.startsWith('s='))?.slice(2)||'',home=rawParts.find(v=>v.startsWith('h='))?.slice(2)||'repeat',layout=rawPid.endsWith('|repeat')?'repeat':'original',pid=layout==='repeat'?rawPid.slice(0,-7):rawPid;if(!recipes[r]||recipes[r].giftOnly||!themes[c]||progress<=0||progress>=recipes[r].seconds)return [];const pattern=pid==='base'?null:allPatterns().find(p=>p.id===pid);if(pid!=='base'&&!pattern)return [];return [{key,r,c,layout,style,home,pid:pattern?.id||'',progress,name:themes[c].prefix+recipes[r].name+(pattern?' · '+pattern.name:'')+(layout==='repeat'?' · 整件重复':'')+(style?' · '+finishLabel(style):'')+(home!=='repeat'?' · '+(home==='solid'?'素色':'边缘织花'):''),left:recipes[r].seconds-progress}]})}
function renderUnfinished(){const list=unfinishedProjects(),select=$('unfinishedSelect'),old=select.value;const options=list.map(g=>[g.key,g.name+' · 剩余 '+(recipes[g.r].quick?Math.ceil(g.left)+' 秒':Math.ceil(g.left/60)+' 分钟')]);const version=JSON.stringify(options);if(select.dataset.version!==version){select.replaceChildren();if(!list.length)select.add(new Option('暂时没有未织完的作品',''));for(const [key,label]of options)select.add(new Option(label,key));if(list.some(g=>g.key===old))select.value=old;select.dataset.version=version}select.disabled=!list.length||state.running;$('resumeUnfinished').disabled=!list.length||state.running;}
$('resumeUnfinished').onclick=()=>{if(state.running)return;if(state.sleeping||activity==='eat'||activity==='clean'||state.bunny.repairAt){toast('等猫猫忙完或醒来，再继续织。');return}const g=unfinishedProjects().find(g=>g.key===$('unfinishedSelect').value);if(!g)return;settle();state.recipe=g.r;state.theme=g.c;state.patternId=g.pid;state.patternLayout=g.layout;state.finishStyle=g.style;state.homeLayout=g.home;save();render();$('knit').click();};
function render(){renderFinishChoices();$('homeLayoutLabel').hidden=!homeRecipe(state.recipe);$('homeLayout').value=state.homeLayout;$('homeLayout').disabled=state.running;$('patternLayout').value=state.patternLayout||'original';$('patternLayout').disabled=state.running||!state.patternId;$('patternRelation').textContent=currentPattern()?.mode==='repeat'?'整件重复纹样：以完整图案为单元铺满织物，保留领口和收边。':currentPattern()?'当前：'+themes[state.theme].name+'底色与收边 + '+currentPattern().name+'；主图保留原色，主图完整织入，周围使用同源小纹样；不同品质改变织花布局。':'主题搭配：'+themePatterns[state.theme].name+'；切换主题时配色与默认纹样一起变化。';renderUnfinished();updatePetName();renderBunny();renderKnitPreview();$('removeDisplay').hidden=!state.equipped.display;for(const k of ['food','mood']){$(k).value=state[k];$(k+'Text').textContent=Math.round(state[k])}$('coins').textContent=state.coins;$('made').textContent=state.made;$('companionTime').textContent=timeLabel(state.seconds);$('basketCount').textContent=state.gifts.length;$('workMode').checked=state.work;$('recipe').value=state.recipe;$('channel').value=state.theme;$('patternChoice').value=state.patternId;for(const id of ['recipe','channel','patternChoice'])$(id).disabled=state.running;const pct=Math.min(100,(state.progress[signature()]||0)/duration()*100);$('knitProgress').value=pct;$('progressText').textContent=Math.floor(pct)+'%';$('currentProject').textContent=themes[state.theme].prefix+recipes[state.recipe].name+(currentPattern()?' · '+currentPattern().name:'');$('knitStatus').textContent=(state.running?(state.work?'工作陪伴中':'安静编织中'):'已暂停')+' · 本件剩余 '+Math.ceil(duration()*(1-pct/100)/60)+' 分钟 · 本件完成后停下';$('knit').textContent=state.running?'暂停编织，保留进度':'开始 / 继续编织';if(recipes[state.recipe].quick){$('knitStatus').textContent=(state.running?'快速编织中':'快速作品')+' · 剩余 '+Math.ceil(duration()*(1-pct/100))+' 秒 · 织一件后停下';$('knit').textContent=state.running?'暂停，保留小样进度':'织一件小作品 · '+recipes[state.recipe].seconds+' 秒'}$('rewardPreview').textContent=recipes[state.recipe].quick?'纹样试织：成品照常收藏，不发编织毛线币。':'本件完成奖励：R '+craftReward(state.recipe,'R')+' / SR '+craftReward(state.recipe,'SR')+' / SSR '+craftReward(state.recipe,'SSR')+' ◈';$('sleep').textContent=state.sleeping?'☀ 轻轻叫醒':'☾ 睡一会儿';$('catState').textContent=state.sleeping?'● 休息中':state.running?'● 边看边织':activity==='clean'?'● 收拾小残局':state.bunny.repairAt?'● 一针一针修补':activity==='eat'?'● 吃点好吃的':'● 自由活动';$('roomClock').textContent=new Date().toLocaleTimeString('zh-CN',{hour:'2-digit',minute:'2-digit'});$('collectionCount').textContent=Object.keys(state.owned).filter(k=>state.owned[k]>0).length+' / '+(Object.values(recipes).filter(r=>!r.giftOnly).length*Object.keys(themes).length*Object.keys(ranks).length+bunnyScarves.length+(state.owned['sausage-bakery-SR']?1:0))+' · 纹样作品 '+Object.values(state.custom).filter(g=>g.count>0).length+' 款';}
function drawShopFloor(ctx,g,w,h){
const [a,b,seam]=g.floorColors;
if(g.floorPattern==='plank'){ctx.fillStyle=seam;ctx.fillRect(0,0,w,h);for(let y=0;y<h;y+=8)for(let x=-20;x<w;x+=24){ctx.fillStyle=(y/8)%2?a:b;ctx.fillRect(x+((y/8)%2)*12+1,y+1,23,7)}return}
const tile=w<100?8:24;ctx.save();ctx.beginPath();ctx.rect(0,0,w,h);ctx.clip();ctx.fillStyle=seam;ctx.fillRect(0,0,w,h);
for(let row=0;row<Math.ceil(h/tile);row++)for(let col=0;col<Math.ceil(w/tile);col++){
const x=col*tile,y=row*tile;ctx.fillStyle=(row+col)%2?b:a;ctx.fillRect(x+1,y+1,tile-1,tile-1);
if(g.floorPattern==='weave'){ctx.fillStyle=seam;for(let j=tile/4;j<tile;j+=tile/4)ctx.fillRect(x+((row+col)%2?j:0),y+((row+col)%2?0:j),(row+col)%2?1:tile,(row+col)%2?tile:1)}
if(g.floorPattern==='flower'){ctx.fillStyle=a;ctx.fillRect(x+1,y+1,tile-1,tile-1);const u=Math.max(1,tile/8);ctx.fillStyle=b;ctx.fillRect(x+tile/2-u,y+tile/2-2*u,2*u,4*u);ctx.fillRect(x+tile/2-2*u,y+tile/2-u,4*u,2*u);ctx.fillStyle=seam;ctx.fillRect(x+tile/2,y+tile/2,u,u)}
}ctx.restore()}
function productArt(g){if(g.slot==='shelf')return shelfProductArt();if(g.slot==='window')return windowProductArt(g);const c=document.createElement('canvas');c.width=40;c.height=32;const x=c.getContext('2d');const rect=(a,b,w,h,color)=>{x.fillStyle=color;x.fillRect(a,b,w,h)};const ink='#6c5944';if(g.slot==='floor'){drawShopFloor(x,g,40,32);return c}if(g.id==='christmasTree'){rect(18,24,5,6,ink);for(let i=0;i<4;i++)rect(18-i*3,6+i*5,5+i*6,6,'#527957');rect(19,2,3,5,'#efcc70');rect(13,17,3,3,'#c47459');rect(24,22,3,3,'#efcc70');rect(5,26,9,6,'#b95546');return c}if(g.id==='christmasLights'){rect(7,8,26,2,ink);for(let i=8;i<33;i+=6)rect(i,10,3,4,i%2?'#b95546':'#e5bd65');rect(14,17,14,12,'#527957');rect(18,20,6,6,'#eee2c8');rect(18,17,5,3,'#b95546');return c}if(g.theme){const p=furnitureThemes[g.theme];rect(5,8,30,20,p.wood);rect(7,10,26,15,p.light);if(g.slot==='window'){rect(13,9,14,16,'#add1cf');rect(19,9,2,16,p.trim);rect(13,16,14,2,p.trim);rect(6,7,6,20,p.cloth);rect(28,7,6,20,p.cloth)}else if(g.slot==='tv'){rect(9,3,22,16,ink);rect(11,5,18,12,'#839d98');rect(8,24,24,2,p.trim)}else if(g.slot==='bed'){rect(8,12,24,12,p.cloth);rect(12,14,16,8,p.trim)}else if(g.slot==='desk'){rect(8,27,3,4,ink);rect(29,27,3,4,ink);rect(10,4,12,5,p.trim);rect(25,2,5,7,p.cloth)}else{rect(7,17,26,2,ink);for(let a=10;a<30;a+=7){rect(a,11,5,5,p.cloth);rect(a,21,5,4,p.trim)}}return c}if(g.type==='wear'){if(g.id==='bow'){rect(8,11,10,9,g.color);rect(22,11,10,9,g.color);rect(17,13,6,5,'#eed3c4');rect(10,12,3,3,'#ecc4c2')}else if(g.id==='beret'){rect(8,13,25,9,g.color);rect(12,9,17,5,g.color);rect(22,6,3,5,ink);rect(8,21,25,3,ink);rect(13,12,11,2,'#d9ae7b')}else{rect(12,6,16,19,g.color);rect(8,9,24,8,g.color);rect(14,7,12,3,'#e5d6ad');rect(17,15,6,7,'#ddcfaa');rect(12,25,16,2,ink)}}else if(g.type==='food'){if(g.id==='fish'){rect(7,17,27,6,'#c0c5b1');rect(12,12,15,8,g.color);rect(27,10,5,11,g.color);rect(14,14,2,2,ink);rect(16,15,8,1,'#d7e2d4')}else{rect(10,22,23,3,'#a7b5b4');rect(13,12,17,11,g.color);rect(16,8,11,5,g.color);rect(15,12,13,3,'#b97e50');rect(20,5,4,4,'#c37569')}}else if(g.slot==='wall'){rect(8,5,24,23,g.color);for(let a=10;a<32;a+=6)rect(a,5,1,23,'#ffffff55');rect(8,26,24,3,ink)}else if(g.slot==='rug'){rect(5,8,30,19,g.color);rect(8,11,24,13,'#d4d6b3');rect(11,14,18,7,g.color);for(let a=6;a<35;a+=4){rect(a,5,1,3,ink);rect(a,27,1,3,ink)}}else if(g.slot==='plant'){rect(15,19,13,10,'#b8805e');rect(20,7,3,14,'#67835d');rect(12,9,8,5,g.color);rect(23,4,8,6,g.color);rect(17,1,6,8,g.color)}else if(g.slot==='lamp'){rect(19,12,3,15,ink);rect(13,26,16,3,ink);rect(12,7,18,8,g.color);rect(15,4,12,4,g.color);rect(13,14,16,2,'#fff1bc')}else{rect(7,4,26,25,ink);rect(9,6,22,21,'#cba879');rect(9,15,22,3,ink);for(let a=11;a<30;a+=6)rect(a,8,4,7,['#8fa486','#c58c76','#9aacb8'][Math.floor(a/6)%3])}return c}
function switchTab(name){activeTab=name;for(const b of document.querySelectorAll('[data-tab]')){const on=b.dataset.tab===name;b.classList.toggle('selected',on);b.setAttribute('aria-selected',String(on))}for(const n of ['shop','album','closet','patterns','studio','bunny'])$(n+'Panel').hidden=n!==name;if(name==='patterns')paintEditor();if(name==='studio')renderStudio();if(name==='bunny'){renderBunnyWardrobe();renderFloorVisits()}}
document.querySelectorAll('[data-tab]').forEach(b=>b.onclick=()=>switchTab(b.dataset.tab));
document.querySelectorAll('[data-shop]').forEach(b=>b.onclick=()=>{shopFilter=b.dataset.shop;document.querySelectorAll('[data-shop]').forEach(el=>el.classList.toggle('selected',el===b));renderShop()});
function buy(id){const g=byGood[id];if(!g)return;if(g.type!=='food'&&state.inventory[id]){equip(id);return}if(state.coins<g.price){toast('毛线币还差 '+(g.price-state.coins)+' 枚，织点小礼物就能攒到。');return}state.coins-=g.price;state.inventory[id]=(state.inventory[id]||0)+1;if(g.type!=='food')state.equipped[g.slot]={source:'shop',id};save();render();renderLists();toast(g.type==='food'?g.name+'已放进背包。':'换上了'+g.name+'，小屋又温暖了一点。')}
function equip(id){const g=byGood[id];if(!g||!state.inventory[id])return;if(g.type==='food'){if(!feedCat(g.food,g.mood,g.name))return;state.inventory[id]--}else{const current=state.equipped[g.slot];state.equipped[g.slot]=current?.id===id?null:{source:'shop',id}}save();render();renderLists()}
function makeProduct(g,closet=false){const card=document.createElement('article');card.className='product';const art=document.createElement('div');art.className='product-art';art.append(productArt(g));const price=document.createElement('span');price.className='price';price.textContent=closet?'拥有 '+state.inventory[g.id]:g.price+' ◈';art.append(price);const title=document.createElement('h3');title.textContent=g.name;const desc=document.createElement('p');desc.textContent=g.desc;const button=document.createElement('button');const own=state.inventory[g.id]>0,on=state.equipped[g.slot]?.id===g.id;button.textContent=closet?(g.type==='food'?'喂给小花':on?'收起来':'换上 / 摆放'):(g.type!=='food'&&own?(on?'已使用 · 收起来':'已拥有 · 换上'):'兑换 '+g.price+' ◈');button.onclick=()=>closet?equip(g.id):buy(g.id);card.append(art,title,desc,button);if(g.id==='shelf'&&own){const choose=document.createElement('button');choose.textContent='选择展示作品';choose.onclick=()=>{switchTab('closet');renderShelfChoices();shelfControls.scrollIntoView({block:'center',behavior:reduceMotion.matches?'auto':'smooth'})};card.append(choose)}return card}
function renderShop(){renderShelfChoices();$('shopGrid').replaceChildren(...goods.filter(g=>shopFilter==='all'||g.type===shopFilter).map(g=>makeProduct(g)));const owned=goods.filter(g=>state.inventory[g.id]>0);$('closetGrid').replaceChildren(...owned.map(g=>makeProduct(g,true)));if(!owned.length){const p=document.createElement('p');p.className='section-note';p.textContent='这里还空空的。去杂货铺挑一件喜欢的小东西吧。';$('closetGrid').append(p)}}
$('resetOutfit').onclick=()=>{state.equipped.head=null;state.equipped.body=null;save();renderLists();toast('换回小花自己的毛茸茸。')};
const silhouettes={scarf:['..XXXXXXXXXX....','..XXXXXXXXXX....','..XXXXXXXXXX....','..XXXXXXXXXX....','......XXXX......','......XXXX......','......XXXX......','......XXXX......','......XXXX......','......XXXX......','......XXXX......','......XXXX......','......XXXX......','......X.XX......','................','................'],mittens:['...XXX....XXX...','..XXXXX..XXXXX..','..XXXXX..XXXXX..','.XXXXXX..XXXXXX.','.XXXXXX..XXXXXX.','..XXXXX..XXXXX..','..XXXXX..XXXXX..','..XXXXX..XXXXX..','..XXXXX..XXXXX..','..XXXXX..XXXXX..','..XXXXX..XXXXX..','................','................','................','................','................'],hat:['......XXXX......','......XXXX......','....XXXXXXXX....','...XXXXXXXXXX...','..XXXXXXXXXXXX..','..XXXXXXXXXXXX..','..XXXXXXXXXXXX..','..XXXXXXXXXXXX..','..XXXXXXXXXXXX..','.XXXXXXXXXXXXXX.','.XXXXXXXXXXXXXX.','.XXXXXXXXXXXXXX.','................','................','................','................']};
function itemTitle(g){if(g.r==='sausage')return '兔兔赔礼 · '+bunnyScarf(g).name;return(g.pattern?g.pattern.name+(g.pattern.mode==='repeat'?' · 满版 · ':''):themes[g.c].prefix+(g.rank==='SSR'?'星织':g.rank==='SR'?'花织':'素织'))+recipes[g.r].name+(g.finishStyle?' · '+finishLabel(g.finishStyle):'')}
function sweaterMask(type,x,y){if(x<0||x>23||y<0||y>23)return false;const hem=type==='sailor'?19:21;let body=x>=6&&x<=17&&y>=6&&y<=hem;const sleeve=type==='vest'?false:y>=6&&y<=16&&((x>=Math.max(1,5-Math.floor((y-4)/2))&&x<=5)||(x>=18&&x<=Math.min(22,18+Math.floor((y-4)/2))));if(y>=4&&y<=7&&x>=5&&x<=18)body=true;if(y<8&&x>=9&&x<=14)body=false;if(['cardigan','vest','sailor'].includes(type)&&y<11&&Math.abs(x-11.5)<(11-y)*.6)body=false;if(type==='hoodie'&&y>=1&&y<=6&&x>=8&&x<=15)body=!(x>=10&&x<=13&&y>=2&&y<=5);if(type==='halfzip'&&y>=2&&y<=5&&x>=9&&x<=14)body=true;return body||sleeve}
function sweaterDetails(ctx,g,fromRow){const f=(x,y,w,h,c)=>{ctx.fillStyle=c;ctx.fillRect(x,y,w,h)},a=fabricPalette(g).accent;ctx.save();ctx.beginPath();ctx.rect(0,fromRow*4,96,96-fromRow*4);ctx.clip();
for(let y=0;y<24;y++)for(let x=0;x<24;x++){if(!sweaterMask(g.r,x,y))continue;const px=x*4,py=y*4;for(const [dx,dy]of [[-1,0],[1,0],[0,-1],[0,1]])if(!sweaterMask(g.r,x+dx,y+dy))f(px+(dx===1?3:0),py+(dy===1?3:0),dx?1:4,dy?1:4,'#493d3855');
const hem=g.r==='sailor'?18:20;if(y>=hem||(y>=15&&(x<6||x>17))){f(px,py,4,4,a);f(px+1,py,1,4,'#fff4df66');f(px+3,py,1,4,'#463a3833')}
if(x===6||x===17)f(px+1,py,1,4,'#493d3822');
if(g.r==='cable'&&y>=8&&y<20&&[8,9,13,14].includes(x)){f(px+(y%4<2?0:2),py,2,4,'#fff0d766');f(px+(y%4<2?2:0),py,1,4,'#51423244')}
}
if(['crew','cable','fairisle'].includes(g.r)){f(32,20,4,8,a);f(56,20,4,8,a);f(36,28,20,4,a);f(38,29,16,1,'#fff0cf88')}
if(['cardigan','sailor'].includes(g.r)){for(let i=0;i<5;i++){f(30+i*3,20+i*4,4,5,a);f(62-i*3,20+i*4,4,5,a)}f(46,39,4,g.r==='sailor'?33:41,a);for(let y=44;y<73;y+=10){f(47,y,3,3,'#594638');f(47,y,1,1,'#fff0c7')}for(const x of [29,56]){f(x,57,11,12,'#f3dfbc33');f(x,56,11,2,a)}}
if(g.r==='polo'){for(let i=0;i<4;i++){f(31+i*3,19+i*2,6,4,a);f(59-i*3,19+i*2,6,4,a)}f(46,29,4,20,a);f(47,34,2,2,'#5c493c');f(47,42,2,2,'#5c493c')}
if(g.r==='halfzip'){f(36,8,24,3,a);for(let x=38;x<59;x+=3)f(x,12,1,10,'#fff0d955');f(46,10,3,33,'#615d5b');for(let y=12;y<40;y+=3)f(47,y,1,1,'#e7ddc5');f(45,28,5,6,'#d8c6a0')}
if(g.r==='hoodie'){f(31,17,3,12,a);f(61,17,3,12,a);f(35,29,2,17,'#efdbb4');f(58,29,2,17,'#efdbb4');f(35,44,3,3,a);f(57,44,3,3,a);f(35,58,26,15,'#4d403522');f(35,58,26,2,a);f(35,60,2,8,a);f(59,60,2,8,a)}
if(g.r==='vest'){for(let i=0;i<5;i++){f(32+i*3,20+i*3,3,3,a);f(61-i*3,20+i*3,3,3,a)}}
ctx.restore()}

silhouettes.socks=['................','...XXXX.........','...XXXX.........','...XXXX.........','...XXXX.........','...XXXX.........','...XXXX.........','...XXXX.........','...XXXXXXXX.....','...XXXXXXXXXX...','...XXXXXXXXXX...','....XXXXXXXX....','................','................','................','................'];
silhouettes.bag=['................','......XXXX......','.....XX..XX.....','....XX....XX....','....XX....XX....','...XXXXXXXXXX...','...XXXXXXXXXX...','...XXXXXXXXXX...','...XXXXXXXXXX...','...XXXXXXXXXX...','...XXXXXXXXXX...','...XXXXXXXXXX...','...XXXXXXXXXX...','....XXXXXXXX....','................','................'];
function blendYarn(a,b,t){const rgb=[0,2,4].map(i=>Math.round(parseInt(a.slice(1+i,3+i),16)*(1-t)+parseInt(b.slice(1+i,3+i),16)*t).toString(16).padStart(2,'0'));return '#'+rgb.join('')}
const fabricPalettes=new Map();
function fabricPalette(g){const theme=themes[g.c],p=effectivePattern(g),counts=new Map();for(const c of p?.cells||[])if(c)counts.set(c,(counts.get(c)||0)+1);const colors=[...counts].sort((a,b)=>b[1]-a[1]).map(a=>a[0]);const transparent=p?.cells.some(c=>!c),base=transparent?blendYarn(theme.color,'#fff4e3',.65):(colors[0]||theme.color),ink=colors.find(c=>c!==base)||theme.accent;return {base,soft:blendYarn(base,ink,.16),dark:blendYarn(ink,'#302b32',.25),cream:blendYarn(base,'#fff4e3',.65),accent:ink}}
function designerFabric(g,x,y){const p=fabricPalette(g),pattern=effectivePattern(g);x=Math.floor(x);y=Math.floor(y);const centered=sweaterTypes.includes(g.r)?x>=7&&x<=16&&y>=10&&y<=19:x>=3&&x<=12&&y>=3&&y<=12;if(centered)return p.base;const period=g.rank==='SSR'?10:14,dx=((x+Math.floor(y/period)*5)%period+period)%period,dy=((y%period)+period)%period;const cell=dx<8&&dy<8?patternSample(pattern,dx*patternSize(pattern)/8,dy*patternSize(pattern)/8):null;return cell&&cell!==p.base?blendYarn(p.base,cell,g.rank==='R'?.10:g.rank==='SR'?.24:.40):p.base}
// Original atelier designs: construction references, no brand assets or marks.
const atelierDesigns={
crew:['海岸俱乐部','宽窄海军条纹 · 肩部留白'],cable:['云绒绞花','低对比羊绒 · 双列立体绞花'],cardigan:['珍珠沙龙','细碎粗花呢 · 滚边双贴袋'],vest:['旧书学院','大菱格嵌花 · 双层 V 领'],hoodie:['周末旅行','柔和拼接 · 结构袋口'],polo:['午后网球','细密珠地 · 对比翻领'],halfzip:['雪线山庄','竖向罗纹 · 拉链立领'],fairisle:['日落织旅','连续波浪提花 · 纯色收口'],sailor:['海风信笺','双线海军领 · 短身贴袋'],scarf:['丝路画框','双层织边 · 端部织花'],hat:['冬日云冠','立体罗纹 · 折叠帽沿'],bag:['编织行囊','交错篮纹 · 双色包口'],socks:['晨光舞步','细罗纹袜筒 · 撞色袜尖'],mittens:['雪地来信','手背织花 · 双层腕口']};
function craftDescription(g){if(g.r==='sofacover')return ({R:'日常整织 · 简洁收边',SR:'拼色包边 · 分区织花',SSR:'典藏双滚边 · 菱格扶手 · 扇贝裙边'}[g.rank])+(g.finishStyle?' · '+finishLabel(g.finishStyle):'');if(homeRecipe(g.r))return ({R:'素织收边',SR:'双色折边',SSR:'典藏提花织边'}[g.rank])+(g.finishStyle?' · '+finishLabel(g.finishStyle):'');if(g.finishStyle)return finishLabel(g.finishStyle)+' · '+qualityDescriptions[g.rank];const d=atelierDesigns[g.r];return g.rank==='SSR'&&d?'典藏 · '+d[0]+' / '+d[1]:qualityDescriptions[g.rank]}
function atelierColor(g,x,y,color){const p=fabricPalette(g),isSweater=sweaterTypes.includes(g.r),center=centeredPattern(effectivePattern(g));x=Math.floor(x);y=Math.floor(y);const b=p.base,a=p.accent,n=p.cream,d=p.dark,soft=p.soft;let result=b;
switch(g.r){
case 'crew': result=y<9?b:([11,12,16].includes(y)?a:y===17?n:b);break;
case 'cable':{const twist=(y%6<3?0:1);result=([8+twist,14-twist].includes(x)&&y>=8)?blendYarn(b,n,.8):([9+twist,15-twist].includes(x)&&y>=8)?blendYarn(b,d,.22):b;break}
case 'cardigan':result=(x+y*2)%5===0?soft:(x%3===0&&y%3===0)?n:b;if(x===11||x===12)result=a;break;
case 'vest':{const diamond=Math.abs(x-11.5)+Math.abs((y-9)%10-5);result=diamond<3?a:diamond<4?n:b;break}
case 'hoodie':result=x<6||x>17?soft:y>=15&&y<=18&&x>=9&&x<=14?blendYarn(b,a,.35):b;break;
case 'polo':result=y<8?a:(x+y)%3===0?soft:b;if(x===11&&y<13)result=a;break;
case 'halfzip':result=x%3===0?soft:b;if(x===11&&y<12)result=d;break;
case 'fairisle':{const wave=(y+[0,1,2,3,3,2,1,0][((x%8)+8)%8])%8;result=y<8?b:wave<2?a:wave<4?n:wave<6?soft:b;break}
case 'sailor':result=y===9||y===12?a:b;break;
case 'scarf':result=x===6||x===9?a:x===7||x===8?n:b;if(y>=10&&y<=12)result=color;break;
case 'hat':result=y<9?(x%3===0?soft:b):y===10?n:a;break;
case 'bag':result=(Math.floor(x/2)+Math.floor(y/2))%2?soft:b;if(x%2===0&&y%2===0)result=n;if(y===5||y===12)result=a;break;
case 'socks':result=y<8?(x%2?soft:b):x>8?a:b;if(y===2)result=a;break;
case 'mittens':result=y<4?a:y>=5&&y<=8?color:b;break;
default:return color;
}
// The chosen design remains visible. Restrict repeat patterns to intentional panels.
if(!center){const panel=isSweater?((g.r==='crew'||g.r==='hoodie'||g.r==='polo'||g.r==='halfzip')&&y>=10&&y<=13&&x>=7&&x<=16):g.r==='bag'&&x>=5&&x<=10&&y>=7&&y<=10;if(panel)result=color;else if(isSweater&&['cardigan','vest','sailor','fairisle'].includes(g.r)&&y>=17&&y<=19&&x>=7&&x<=16)result=color;else if(g.r==='cable'&&(x<6||x>17)&&y>=10&&y<=13)result=color;else if(g.r==='hat'&&y>=6&&y<=8)result=color;else if(g.r==='socks'&&y>=4&&y<=6)result=color}
// Reserve a quiet chest for the complete 8 × 8 drawing, with no rectangular patch.
if(center){const rects=itemMotifRects(g.r),unit=isSweater?4:6;if(rects.some(([rx,ry,scale])=>x*unit+unit>rx&&x*unit<rx+8*scale&&y*unit+unit>ry&&y*unit<ry+8*scale))result=b}
return result}
function atelierDetails(ctx,g,fromRow){if(g.rank!=='SSR'||!sweaterTypes.includes(g.r))return;const p=fabricPalette(g),f=(x,y,w,h,c)=>{ctx.fillStyle=c;ctx.fillRect(x,y,w,h)};ctx.save();ctx.beginPath();ctx.rect(0,fromRow*4,96,96-fromRow*4);ctx.clip();
if(g.r==='cardigan'||g.r==='sailor'){for(const x of [29,56]){f(x,56,11,2,p.accent);f(x,58,1,10,p.accent);f(x+10,58,1,10,p.accent);f(x,68,11,1,p.accent);f(x+5,59,2,2,p.cream)}if(g.r==='cardigan')for(const y of [43,53,63,73]){f(46,y,4,4,p.dark);f(47,y,2,2,p.cream)}}
if(g.r==='vest'||g.r==='sailor'){for(let i=0;i<5;i++){f(29+i*3,20+i*3,2,3,p.cream);f(65-i*3,20+i*3,2,3,p.cream)}}
if(g.r==='hoodie'){f(35,58,26,2,p.accent);f(35,60,2,9,p.accent);f(59,60,2,9,p.accent)}
if(g.r==='polo'){f(34,21,9,1,p.cream);f(54,21,9,1,p.cream)}
if(g.r==='halfzip'){f(45,27,5,7,p.dark);f(46,28,3,4,p.cream)}ctx.restore()}
function atelierWorn(g,bunny=false){if(g.pattern?.mode==='repeat')return;if(g.rank!=='SSR'||!sweaterTypes.includes(g.r))return;const p=fabricPalette(g),top=bunny?-13:-20,mid=bunny?-6:-11;
if(g.r==='cardigan'||g.r==='sailor'){box(-10,mid,5,3,p.accent);box(5,mid,5,3,p.accent);box(-9,mid+1,3,1,p.cream);box(6,mid+1,3,1,p.cream)}
if(g.r==='cable'){for(let y=top;y<top+9;y+=3){box(-10+(y%2),y,2,2,p.cream);box(6-(y%2),y,2,2,p.cream)}}
if(g.r==='fairisle'){for(let x=-10;x<10;x+=3)box(x,top+((x+10)%6===0?1:3),3,1,p.accent)}
if(g.r==='crew'){box(-11,top+3,21,1,p.accent);box(-11,top+6,21,1,p.accent)}
// Restore the selected complete motif on top of the construction details.
wornMotif(g,['cardigan','sailor','polo','halfzip'].includes(g.r)?(bunny?-10:-13):(bunny?-4:-7),bunny?-11:-18,1)}

function qualityPanels(g,x,y,color){if(g.pattern?.mode==='repeat')return color;if(g.r==='sausage')return color;if(g.rank==='SSR')return atelierColor(g,x,y,color);const p=fabricPalette(g),center=centeredPattern(effectivePattern(g));if(center){if(sweaterTypes.includes(g.r)){if(g.rank==='SR'&&(x<6||x>17))return blendYarn(p.base,p.accent,.48);if(y<=8)return g.rank==='SSR'?p.accent:p.base}return color}if(sweaterTypes.includes(g.r)){const sleeve=x<6||x>17;if(g.r==='cable')return (x>=8&&x<=15&&y>=9&&y<=18)?color:p.base;if(g.rank==='R')return y>=10&&y<=14?color:p.base;if(g.rank==='SR')return sleeve?p.base:color;return sleeve?(y>=12?color:p.accent):(y<9?p.accent:color)}if(g.rank==='R')return y>=5&&y<=9?color:p.base;if(g.rank==='SR')return y<3?p.base:color;return y<3||y>12?p.accent:color}
function stitchColor(g,x,y){const theme=themes[g.c];if(g.r==='sausage'){const v=bunnyScarf(g);if(x===2&&y===4)return '#423c34';if(x===4&&y>=4&&y<=7)return v.ear;if(v.key==='cream'&&(x+y)%5<2)return v.ear;if(v.key==='blueberry'&&y%3===0)return '#eceddc';if(v.key==='holly'&&x>5&&x<12)return y%3===0?'#e4d5ae':v.ear;if(v.key==='fortune'&&x>7&&x<11)return '#e2b659';if(v.key==='patch'&&x>7&&x<11)return y%2?'#d99554':'#7a976b';if(v.hidden&&(x+y)%5===0)return '#fff0b7';return v.color}if(g.pattern?.mode==='repeat'){const unit=sweaterTypes.includes(g.r)?4:6,step=16/patternSize(g.pattern);return patternSample(g.pattern,x*unit/step,y*unit/step)||fabricPalette(g).base}let color=g.r==='sausage'?'#a76d43':theme.color;if(g.r==='sausage'&&x===2&&y===4)return '#423c34';if(g.r==='crew'&&Math.floor(y/3)%2)color=theme.accent;else if(g.r==='cable'&&((x===9||x===14)&&y%4<2||(x===10||x===13)&&y%4>=2))color='#e6d3ac';else if(g.r==='vest'&&(Math.abs(x%8-4)+Math.abs(y%8-4)===4))color=theme.accent;else if(g.rank==='SR'&&(x+y)%7===0)color='#e9d8b1';if(g.rank==='SSR'&&(x+y)%9===0)color='#edd17d';if(y===20||y===21)color=theme.accent;if(g.r==='fairisle'&&y>=8&&y<=14){color=(y===8||y===14||(Math.abs(x%6-3)+Math.abs(y-11)<3))?theme.accent:theme.color}const pattern=effectivePattern(g);if(centeredPattern(pattern))return qualityPanels(g,x,y,designerFabric(g,x,y));if(pattern){const p=patternSample(pattern,x,y);if(p)color=p}return qualityPanels(g,x,y,color)}
const qualityDescriptions={R:'留白日常 · 局部织花',SR:'经典织花 · 同色收边',SSR:'典藏拼色 · 连贯提花'};
function qualityTrim(ctx,g,x,y,w,mini=false){if(g.rank==='R')return;const p=fabricPalette(g);ctx.fillStyle=p.accent;ctx.fillRect(x,y,w,mini?1:2);if(g.rank==='SSR'){ctx.fillStyle=p.base;ctx.fillRect(x,y+(mini?1:2),w,mini?1:2);ctx.fillStyle=p.accent;ctx.fillRect(x,y+(mini?2:4),w,1)}}
function qualityBadge(ctx,g,x,y,mini=false){/* Rarity is expressed in the fabric layout, not an unrelated badge. */}
function itemQuality(ctx,g,fromRow,unit){if(g.rank==='R')return;ctx.save();ctx.beginPath();ctx.rect(0,fromRow*unit,96,96-fromRow*unit);ctx.clip();let trim,badge;
if(sweaterTypes.includes(g.r)){trim=[26,g.r==='sailor'?73:81,44];badge=[59,30]}
else{const positions={scarf:[[37,73,22],[57,5]],hat:[[15,62,66],[64,31]],bag:[[20,65,56],[62,37]],socks:[[19,23,22],[37,53]],mittens:[[13,57,27],[22,12]],sausage:[[31,49,41],[59,36]]};[trim,badge]=positions[g.r]||[null,null]}
if(trim)qualityTrim(ctx,g,...trim);if(badge)qualityBadge(ctx,g,...badge);if(g.r==='mittens')qualityTrim(ctx,g,55,57,27);ctx.restore()}
function repeatFabric(ctx,g,fromRow,unit){const p=g.pattern;if(p?.mode!=='repeat')return;const grid=96/unit,n=patternSize(p),step=16/n;ctx.save();ctx.beginPath();for(let y=fromRow;y<grid;y++)for(let x=0;x<grid;x++){const inside=sweaterTypes.includes(g.r)?sweaterMask(g.r,x,y):silhouettes[g.r]?.[y]?.[x]==='X';if(inside)ctx.rect(x*unit,y*unit,unit,unit)}ctx.clip();ctx.fillStyle=fabricPalette(g).base;ctx.fillRect(0,0,96,96);for(let y=0;y<96;y+=16)for(let x=0;x<96;x+=16)paintWholeMotif(ctx,p,x,y,2);ctx.restore()}
function drawItem(canvas,g,fraction=1){if(homeRecipe(g.r)){homeArt(canvas,g,fraction);return}canvas.width=96;canvas.height=96;const ctx=canvas.getContext('2d');ctx.clearRect(0,0,96,96);const sweater=sweaterTypes.includes(g.r),grid=sweater?24:16,unit=96/grid;const fromRow=Math.floor((1-Math.max(0,Math.min(1,fraction)))*grid);for(let y=fromRow;y<grid;y++)for(let x=0;x<grid;x++){const visible=sweater?sweaterMask(g.r,x,y):g.r==='sausage'?((y>=6&&y<=9&&x>=2&&x<=13)||(x>=1&&x<=4&&y>=3&&y<=7)||(y>=10&&y<=12&&(x===4||x===11))||(x===14&&y>=4&&y<=6)):silhouettes[g.r]?.[y]?.[x]==='X';if(!visible)continue;const px=x*unit,py=y*unit;ctx.fillStyle=stitchColor(g,x,y);ctx.fillRect(px,py,unit,unit);ctx.fillStyle=g.rank==='SSR'?'#f9eac51c':'#f9eac544';ctx.fillRect(px+1,py+1,1,1);ctx.fillRect(px+unit-2,py+1,1,1);ctx.fillStyle='#503d3025';ctx.fillRect(px+unit/2,py+unit-2,1,1);if(sweater&&(y>=20||(!sweaterMask(g.r,x,y-1)&&y>4))){ctx.fillStyle='#f5dec177';ctx.fillRect(px+1,py,1,unit)}if(g.r==='cardigan'&&y>=10&&y<21&&x===12){ctx.fillStyle='#decb9c';ctx.fillRect(px,py,2,unit);if(y%3===1){ctx.fillStyle='#66503a';ctx.fillRect(px+1,py+1,2,2)}}if(g.r==='hoodie'&&y>=14&&y<=18&&x>=9&&x<=14){ctx.fillStyle='#e3cda955';ctx.fillRect(px,py,unit,unit)}}repeatFabric(ctx,g,fromRow,unit);if(sweater)sweaterDetails(ctx,g,fromRow);atelierDetails(ctx,g,fromRow);itemMotif(ctx,g,fromRow,unit);if(g.r==='sausage'&&fraction===1){const v=bunnyScarf(g);ctx.fillStyle=v.ear;ctx.fillRect(24,24,6,24);if(v.key==='holly'){ctx.fillStyle='#b94f45';ctx.fillRect(6,12,24,6);ctx.fillRect(12,6,12,6);ctx.fillStyle='#fff0d5';ctx.fillRect(6,18,24,4)}if(v.key==='fortune'){ctx.fillStyle='#edcb6d';ctx.fillRect(36,48,6,9)}if(v.key==='patch'){ctx.fillStyle='#f1e0bc';ctx.fillRect(48,39,18,15);ctx.fillStyle='#d98a45';ctx.fillRect(54,42,6,9)}if(v.hidden){ctx.fillStyle='#fff1b0';for(const [x,y] of [[42,18],[72,24],[60,66]]){ctx.fillRect(x,y,3,9);ctx.fillRect(x-3,y+3,9,3)}}}itemQuality(ctx,g,fromRow,unit);ctx.save();ctx.beginPath();ctx.rect(0,fromRow*unit,96,96-fromRow*unit);ctx.clip();craftFinishDetails(ctx,g);ctx.restore();if(g.rank==='SSR'){ctx.save();ctx.globalAlpha=.35;for(let y=fromRow;y<grid;y++)for(let x=0;x<grid;x++){const inside=sweater?sweaterMask(g.r,x,y):silhouettes[g.r]?.[y]?.[x]==='X';if(inside&&(x*7+y*11)%29===0){ctx.fillStyle='#fff3d4';ctx.fillRect(x*unit+1,y*unit+unit-2,2,1)}}ctx.restore()}}
function renderKnitPreview(){const progress=(state.progress[signature()]||0)/duration(),g={r:state.recipe,c:state.theme,rank:'R',pattern:currentPattern(),homeLayout:state.homeLayout,finishStyle:selectedFinish()},canvas=$('workPreview');drawItem(canvas,g);const ctx=canvas.getContext('2d');ctx.fillStyle='#faf5e8cc';ctx.fillRect(0,0,96,96);const partial=document.createElement('canvas');drawItem(partial,g,progress);ctx.drawImage(partial,0,0);const y=Math.max(4,Math.min(91,96*(1-progress)));ctx.strokeStyle='#8e7454';ctx.lineWidth=2;ctx.beginPath();ctx.moveTo(12,y-3);ctx.lineTo(84,y+3);ctx.moveTo(82,y-4);ctx.lineTo(14,y+4);ctx.stroke();const stages=state.recipe==='sofacover'?['起针，织靠背罩片','织出坐垫与扶手片','缝合转角与接缝','收好裙边，准备铺上']:homeRecipe(state.recipe)?['起针，织出挂边','一行一行织布面','整理褶边与接缝','收针，准备布置小屋']:recipes[state.recipe].quick?(state.recipe==='socks'?['起针，织袜口','织出袜筒','转过袜跟','收好袜尖']:['起针，织包底','织出包身纹样','收好包口','接上小提手']):['起针，织出罗纹边','一行一行织衣身','整理袖片与边缘','收好领口，缝合完成'];$('knitStage').textContent=progress===0?'准备起针':stages[Math.min(3,Math.floor(progress*4))];$('knitRows').textContent=Math.floor(progress*24)+' / 24 行 · '+recipes[state.recipe].name;$('knitTechnique').textContent=homeRecipe(state.recipe)?'完成后在图鉴点击“布置到小屋”，可随时替换或取下。':recipes[state.recipe].quick?'快速看纹样，完成后到礼物篮和图鉴查看。':state.recipe==='polo'?'翻折小领、双扣门襟与细罗纹。':state.recipe==='halfzip'?'立领、金属拉链与收口袖。':state.recipe==='fairisle'?'肩胸几何提花，配收针领口。':state.recipe==='sailor'?'海军翻领、短下摆与双贴袋。':state.recipe==='cable'?'交错麻花纹，带一点软软的厚度。':state.recipe==='cardigan'?'V 领、门襟和一排小纽扣。':state.recipe==='vest'?'轻便无袖，菱格花纹。':state.recipe==='hoodie'?'连着帽子，还有暖手的小口袋。':state.recipe==='crew'?'圆领、条纹和细细的罗纹袖口。':'每一行都能看见针织纹理。'}
function collectionEntries(){const a=[];for(const r in recipes)for(const c in themes)for(const rank in ranks){if(recipes[r].giftOnly)continue;const id=r+'-'+c+'-'+rank;a.push({id,r,c,rank,count:state.owned[id]||0})}for(const v of bunnyScarves){const g=bunnyGift(v,0);a.push({...g,count:state.owned[g.id]||0})}if(state.owned['sausage-bakery-SR'])a.push({id:'sausage-bakery-SR',r:'sausage',c:'bakery',rank:'SR',count:state.owned['sausage-bakery-SR']});for(const [id,g]of Object.entries(state.custom))a.push({...g,id,customId:id,count:g.count||0});return a}
function removeDisplay(){if(!state.equipped.display)return;state.equipped.display=null;save();render();renderAlbum();toast('墙上的作品已取下，仍然保留在图鉴里。')}
$('removeDisplay').onclick=removeDisplay;
function wearGift(g,slot){if(g.count<1)return;if(slot==='display'&&state.equipped.display?.id===g.id){removeDisplay();return}if(slot!=='display'&&state.equipped[slot]?.source==='craft'&&state.equipped[slot]?.id===g.id){state.equipped[slot]=null;save();render();renderAlbum();toast('手作已经脱下，仍然保留在图鉴里。');return}state.equipped[slot]={source:'craft',r:g.r,c:g.c,rank:g.rank,pattern:g.pattern||null,finishStyle:g.finishStyle||'',variant:g.variant||null,id:g.id};save();render();renderAlbum();toast(slot==='display'?'把作品挂到了房间里。':'小花换上了你的手作。')}
function trade(g){const n=g.customId?state.custom[g.customId]?.count:state.owned[g.id];if(!(n>1))return;if(g.customId)state.custom[g.customId].count--;else state.owned[g.id]--;state.coins+=tradeReward(g);save();render();renderAlbum();toast('重复作品换成了 '+tradeReward(g)+' 枚毛线币，收藏保留一件。')}
let albumPageIndex=0;
function renderAlbum(){const filter=$('albumFilter').value,type=$('albumType').value;$('collection').replaceChildren();const entries=collectionEntries().filter(g=>(type==='all'||(type==='sweaters'?sweaterTypes.includes(g.r):g.r===type))&&(filter==='owned'?g.count>0:filter==='all'||g.c===filter)),pages=Math.max(1,Math.ceil(entries.length/24));albumPageIndex=Math.min(albumPageIndex,pages-1);$('albumPage').textContent=(albumPageIndex+1)+' / '+pages+' 页 · '+entries.length+' 件';$('albumPrev').disabled=albumPageIndex===0;$('albumNext').disabled=albumPageIndex>=pages-1;for(const g of entries.slice(albumPageIndex*24,(albumPageIndex+1)*24)){const card=document.createElement('article');card.className='card'+(g.count?'':' locked');card.dataset.rank=g.rank;const rank=document.createElement('span');rank.className='rank';rank.textContent=g.rank+' · '+ranks[g.rank].name;rank.title=craftDescription(g);const art=document.createElement('canvas');art.setAttribute('aria-hidden','true');const secret=g.r==='sausage'&&bunnyScarf(g).hidden&&!g.count;if(secret){art.width=96;art.height=96;const c=art.getContext('2d');c.fillStyle='#85758e';c.font='40px serif';c.fillText('?',36,62)}else if(!g.count){drawItem(art,g);const ctx=art.getContext('2d');ctx.globalCompositeOperation='source-in';ctx.fillStyle='#b3aa99';ctx.fillRect(0,0,96,96);ctx.globalCompositeOperation='source-over';ctx.fillStyle='#fff8e5';ctx.font='bold 24px serif';ctx.fillText('?',41,58)}else drawItem(art,g);const name=document.createElement('strong');name.textContent=secret?'隐藏款 · 尚未邂逅':itemTitle(g);const qty=document.createElement('small');qty.textContent=g.count?'收藏 '+g.count+' 件':'还在未来的毛线里';card.append(rank,g.count?ssrPresentation(art,g):art,name,qty);if(g.count){const craft=document.createElement('small');craft.textContent=craftDescription(g);card.append(craft)}if(g.r==='sausage'){const v=bunnyScarf(g),rate=document.createElement('small');rate.textContent=v.weight?'赠礼内概率 '+(v.weight/100)+'% · 每次来访 '+Number((v.weight*.003).toFixed(3))+'%':'早期纪念款 · 保留收藏';card.append(rate)}if(g.count&&state.bunny.chewed&&state.bunny.damagedId===g.id){const damage=document.createElement('small');damage.textContent=state.bunny.repairAt?'🧵 修补中':'破损 · 等猫猫修补';damage.style.color='#a24b3c';card.append(damage)}if(g.count){const actions=document.createElement('div');actions.className='wear-actions';if(!['mittens','socks'].includes(g.r)&&!homeRecipe(g.r)){const wear=document.createElement('button');const slot=g.r==='hat'?'head':'body';wear.textContent=state.equipped[slot]?.source==='craft'&&state.equipped[slot]?.id===g.id?'脱下来':'给猫戴';wear.onclick=()=>wearGift(g,slot);actions.append(wear);const bunny=document.createElement('button');bunny.textContent=bunnyIsWearing(g.id)?'兔兔正在穿':state.bunny.wardrobe.some(x=>x.id===g.id)?'换给兔兔穿':'送兔兔穿';bunny.disabled=bunnyIsWearing(g.id);bunny.onclick=()=>giveBunny(g);actions.append(bunny)}if(homeRecipe(g.r)){const place=document.createElement('button');const slot=homeSlot(g.r);place.textContent=state.equipped[slot]?.id===g.id?'从小屋取下':'布置到小屋';place.onclick=()=>placeHome(g);actions.append(place)}else{const display=document.createElement('button');display.textContent=state.equipped.display?.id===g.id?'从墙上取下':'挂墙上';display.onclick=()=>wearGift(g,'display');actions.append(display)}card.append(actions);if(g.count>1&&tradeReward(g)>0){const exchange=document.createElement('button');exchange.textContent='换 '+tradeReward(g)+' ◈（保留一件）';exchange.onclick=()=>trade(g);card.append(exchange)}}$('collection').append(card)}$('collectionEmpty').hidden=$('collection').children.length>0}
$('albumFilter').onchange=$('albumType').onchange=()=>{albumPageIndex=0;renderAlbum()};for(const [id,step]of [['albumPrev',-1],['albumNext',1]])$(id).onclick=()=>{albumPageIndex=Math.max(0,albumPageIndex+step);renderAlbum();$('albumPanel').scrollIntoView({block:'start'})};
function normalizeMail(s){if(!s.mail)s.mail={sent:{},page:0,filter:'new'};if(!s.mail.talk||typeof s.mail.talk!=='object'||Array.isArray(s.mail.talk))s.mail.talk={};for(const [id,n]of Object.entries(s.mail.talk))if(![0,1].includes(n))delete s.mail.talk[id];if(!s.mail.sent||typeof s.mail.sent!=='object'||!Number.isInteger(s.mail.page)||s.mail.page<0||!['new','active','done'].includes(s.mail.filter))throw Error('信箱存档格式不正确');for(const v of Object.values(s.mail.sent))if(!validNumber(v,0,Date.now()+86400000))throw Error('寄信日期不正确')}
function settleLetters(now){let changed=false;for(const o of orderDefs)if(state.orders[o.id]==='sent'&&now>=state.mail.sent[o.id]){state.orders[o.id]='arrived';changed=true}if(changed){save();renderOrders()}}
function filteredLetters(){return orderDefs.filter(o=>{if(['night','classics'].includes($('mailSeries').value)&&o.series!==$('mailSeries').value)return false;const status=state.orders[o.id];if(state.mail.filter==='done')return status==='claimed';if(state.mail.filter==='active')return ['accepted','ready','sent','arrived'].includes(status);return !status&&(!o.requires||state.orders[o.requires]==='claimed')})}
function acceptLetter(o){const status=state.orders[o.id];if(status==='ready'){state.orders[o.id]='sent';state.mail.sent[o.id]=Date.now()+o.delay*1000;toast('已经寄出，'+o.delay+' 秒左右会收到回信。');save();renderOrders();return}if(status==='arrived'){state.orders[o.id]='claimed';state.coins+=o.coins;save();render();renderOrders();toast('收到 '+o.from+' 的明信片和 '+o.coins+' 枚毛线币。');return}if(status==='sent'||status==='claimed')return;if(!status&&orderDefs.filter(x=>['accepted','ready','sent','arrived'].includes(state.orders[x.id])).length>=3){toast('最多同时往来三封信，先给手头的朋友回信吧。');return}if(!status)state.orders[o.id]='accepted';if(state.running)pause();state.recipe=o.recipe;state.theme=o.theme;state.patternId='';state.mail.filter='active';state.mail.page=0;save();render();renderOrders();say('选好了「'+o.title+'」的配方。点开始，替远方的朋友织一件。');$('knit').focus()}
function animalAvatar(o){const c=document.createElement('canvas');c.width=c.height=32;c.className='animal-avatar';c.setAttribute('role','img');c.setAttribute('aria-label',o.from.split(' · ').pop()+'的像素头像');const g=c.getContext('2d'),name=o.from;const r=(x,y,w,h,color)=>{g.fillStyle=color;g.fillRect(x,y,w,h)};
const kind=/鸮|猫头鹰/.test(name)?'owl':/狐/.test(name)?'fox':/兔/.test(name)?'rabbit':/熊猫/.test(name)?'panda':/熊/.test(name)?'bear':/鹿/.test(name)?'deer':/企鹅/.test(name)?'penguin':/海豹/.test(name)?'seal':/獭/.test(name)?'otter':/刺猬/.test(name)?'hedge':/松鼠/.test(name)?'squirrel':/浣熊/.test(name)?'raccoon':/羊驼/.test(name)?'alpaca':/鸭/.test(name)?'duck':/狗/.test(name)?'dog':/鼠/.test(name)?'mouse':'cat';
const colors={fox:'#cc8753',rabbit:'#f3eee2',panda:'#f1ede0',bear:'#ad805d',deer:'#be9169',penguin:'#4e6576',seal:'#b9c6c7',otter:'#a18b73',hedge:'#a38b74',squirrel:'#ba8057',raccoon:'#a5a194',alpaca:'#e7d9c1',duck:'#dfbd6b',dog:'#be9d73',mouse:'#b3a4ac',cat:'#e4d8bf',owl:'#9e8b7b'},fur=colors[kind],ink='#4d433d',cream='#f4e8d3';r(0,0,32,32,'#ede2ca');r(2,2,28,28,'#d2d8bf');r(6,28,20,4,'#aebca1');
if(kind==='rabbit'){r(7,2,6,17,fur);r(19,2,6,17,fur);r(9,4,2,10,'#dca8ab');r(21,4,2,10,'#dca8ab')}
else if(['fox','cat','owl'].includes(kind)){r(5,6,7,11,fur);r(20,6,7,11,fur);r(6,8,4,6,'#cda99c');r(22,8,4,6,'#cda99c')}
else if(kind==='mouse'){r(3,6,9,10,fur);r(20,6,9,10,fur);r(5,8,5,5,'#d9abb4');r(22,8,5,5,'#d9abb4')}
else if(kind==='dog'){r(3,11,6,15,'#88684e');r(23,11,6,15,'#88684e')}
else if(!['penguin','seal','duck'].includes(kind)){r(4,8,7,8,kind==='panda'?ink:fur);r(21,8,7,8,kind==='panda'?ink:fur)}
if(kind==='hedge')for(let x=3;x<29;x+=3)r(x,8+x%2,3,14,'#705b4c');
r(7,11,18,18,fur);r(5,15,22,10,fur);r(9,28,14,2,fur);
if(kind==='deer'){r(7,1,2,10,'#87715a');r(23,1,2,10,'#87715a');r(4,3,5,2,'#87715a');r(23,3,5,2,'#87715a')}
if(kind==='alpaca'){r(9,7,15,6,cream);r(11,5,4,4,cream);r(18,5,4,4,cream)}
if(kind==='penguin'){r(8,15,7,12,cream);r(17,15,7,12,cream);r(12,23,8,6,cream)}
if(['fox','bear','otter','dog','deer','squirrel'].includes(kind))r(10,22,12,6,cream);
if(kind==='owl'){r(7,15,8,9,cream);r(17,15,8,9,cream)}
if(kind==='raccoon'){r(6,17,9,5,ink);r(17,17,9,5,ink)}
if(kind==='panda'){r(7,16,7,7,ink);r(18,16,7,7,ink)}
if(kind==='cat'){r(7,11,7,6,'#b57e4e');r(19,11,6,8,'#817367')}
r(10,18,2,3,ink);r(20,18,2,3,ink);r(10,18,1,1,'#fffaf1');r(20,18,1,1,'#fffaf1');
r(14,23,4,2,['owl','penguin','duck'].includes(kind)?'#cb9250':'#a67c77');if(kind==='duck')r(12,23,8,3,'#d3944b');else r(15,25,2,1,ink);
r(7,23,3,2,'#dbada1');r(22,23,3,2,'#dbada1');
if(['cat','seal','otter','mouse'].includes(kind)){r(3,23,5,1,'#82776c');r(24,23,5,1,'#82776c')}
return c}
function animalIdentity(o,label){const row=document.createElement('div');row.className='animal-identity';row.append(animalAvatar(o),label);return row}
function drawPostcardAnimal(ctx,o,x,y,guest=false){const name=guest?'小狐':o.from;const owl=/鸮|猫头鹰/.test(name),rabbit=/兔/.test(name),fox=/狐/.test(name),deer=/鹿/.test(name),duck=/鸭/.test(name),penguin=/企鹅/.test(name),panda=/熊猫/.test(name),cat=/猫/.test(name)&&!owl,otter=/獭|海豹/.test(name),mouse=/鼠/.test(name),hedge=/刺猬/.test(name);const fur=panda||rabbit?'#eee8d6':fox?'#c88c59':penguin?'#4d616c':duck?'#d7bc70':owl?'#9a8271':cat?'#d6b68a':otter?'#9b8068':'#af987c';const r=(a,b,w,h,c)=>{ctx.fillStyle=c;ctx.fillRect(x+a,y+b,w,h)};r(-9,8,19,2,'#4e494533');if(fox){r(8,-4,9,5,fur);r(14,-4,4,4,'#eee3c9')}if(hedge){for(let i=-8;i<=8;i+=3)r(i,-14+(i%2),3,13,'#766552')}r(-7,-9,14,18,fur);r(-9,-18,18,13,fur);r(-7,-20,14,16,fur);if(rabbit){r(-9,-30,5,17,fur);r(4,-29,5,16,fur);r(-8,-27,2,10,'#d9aba6');r(5,-26,2,10,'#d9aba6')}else if(fox||cat||owl){r(-9,-24,5,8,fur);r(4,-24,5,8,fur)}else{r(-10,-22,5,6,panda?'#4d4b49':fur);r(5,-22,5,6,panda?'#4d4b49':fur)}if(deer){r(-8,-28,2,9,'#86694e');r(6,-28,2,9,'#86694e');r(-11,-27,5,2,'#86694e');r(6,-27,5,2,'#86694e')}r(-6,-13,12,7,'#f0dfc4');if(owl){r(-7,-17,6,7,'#e4d5b9');r(1,-17,6,7,'#e4d5b9')}if(panda){r(-7,-16,5,5,'#4d4b49');r(2,-16,5,5,'#4d4b49')}r(-5,-15,2,2,'#403d39');r(3,-15,2,2,'#403d39');r(-1,-11,2,2,duck||owl?'#d7a459':'#88615a');r(-6,7,5,3,fur);r(2,7,5,3,fur);
const color=themes[o.theme].color,accent=themes[o.theme].accent;if(o.recipe==='hat'){r(-10,-23,20,3,color);r(-7,-29,14,6,color);r(-2,-32,4,3,accent)}else if(o.recipe==='scarf'){r(-8,-7,16,3,color);r(4,-5,3,10,color);r(4,4,3,2,accent)}else if(o.recipe==='mittens'){r(-10,-2,4,6,color);r(6,-2,4,6,color)}else{r(-7,-5,14,11,color);r(-7,5,14,2,accent);for(let i=-5;i<6;i+=3)r(i,-3,1,7,'#f0dec344');if(['cardigan','halfzip','polo'].includes(o.recipe))r(0,-5,1,11,accent)}
if(owl){r(-9,0,18,8,'#e9d8b5');r(0,0,1,8,'#ac936d');r(-6,3,4,1,'#8b9d8a');r(3,4,4,1,'#8b9d8a')}else if(o.series==='night'){r(11,-9,1,10,'#776148');r(8,0,8,8,'#dfb56b');r(10,1,4,5,'#fff0b5')}r(-9,-1,3,4,fur);r(6,-1,3,4,fur)}
function stampCanvas(o,photo=false){const c=document.createElement('canvas');c.width=96;c.height=48;const g=c.getContext('2d');const r=(x,y,w,h,color)=>{g.fillStyle=color;g.fillRect(x,y,w,h)};const sky=o.place==='月桥'?'#8999b5':o.place==='雪山'?'#b2c8cc':'#c7d6c0';r(0,0,96,48,sky);r(73,7,9,9,'#f5dfa0');r(0,35,96,13,'#91a78a');if(o.place==='海边'||o.place==='月桥'){r(0,30,96,18,'#839fae');for(let x=3;x<96;x+=15)r(x,36,9,1,'#c7d8d2');if(o.place==='月桥'){r(19,24,61,4,'#dbc9a1');r(21,28,4,10,'#ad9672');r(73,28,4,10,'#ad9672')}else{r(21,11,8,24,'#f0e0bb');r(19,10,12,4,'#bc8571')}}else if(o.place==='森林'){for(let i=4;i<90;i+=19){r(i+5,17,4,21,'#8a7756');r(i,21,16,9,'#789471');r(i+3,15,10,8,'#8fa780')}}else if(o.place==='雪山'){for(let i=0;i<3;i++){for(let y=0;y<22;y++)r(i*29+15-y/2,13+y,4+y,1,y<7?'#f4efe1':'#9caaa5')}}else if(o.place==='列车'){r(4,22,84,16,'#b98467');r(8,25,74,6,'#e8d9af');for(let i=15;i<85;i+=18)r(i,25,2,6,'#9a7658');r(12,38,8,4,'#5b5a50');r(70,38,8,4,'#5b5a50')}else{for(let i=5;i<92;i+=22){r(i,20,17,17,'#e0c6a0');r(i-2,17,21,5,'#ae836c');r(i+4,25,5,6,'#8fa5a2')}}if(photo){if(o.series==='night'){g.fillStyle='#655c812b';g.fillRect(0,0,96,35);for(let i=8;i<90;i+=17){r(i,8+(i%3)*3,1,1,'#fff0c2')}if(o.id==='night_otter2')for(let i=5;i<94;i+=14){r(i,13,1,8,'#776652');r(i-2,17,5,6,'#e8bd71')}}drawPostcardAnimal(g,o,46,37);if(['night_otter1','night_otter2','night_fox2','night_owl2'].includes(o.id))drawPostcardAnimal(g,o,75,39,true);if(state.mail.talk?.[o.id]===0){r(12,38,12,2,'#806c57');r(15,33,5,5,'#e8d8bb');r(16,31,1,2,'#f4e9d6')}else if(state.mail.talk?.[o.id]===1){r(12,32,11,8,'#eee0bd');r(14,34,7,1,'#9a8a73');r(14,37,5,1,'#9a8a73')}c.setAttribute('role','img');c.setAttribute('aria-label',o.title+'：'+o.from+'穿戴收到的手作，留影于'+o.place)}return c}
function appendAnimalTalk(box,o,status){const talk=state.mail.talk||(state.mail.talk={}),choices=o.choices||['最近忙什么？','衣服做好就寄给你'],answers=o.answers||['还在准备呢，东西总是收不齐。等忙完这件事，写信告诉你结果！','好呀，谢谢！收到以后我试试大小，再告诉你穿着怎么样。'];const dialogue=document.createElement('p');dialogue.className='animal-dialogue';dialogue.textContent=Number.isInteger(talk[o.id])?o.from+'：「'+answers[talk[o.id]]+'」':'寄出前，和这位邻居聊两句。';box.append(dialogue);if(!['sent','arrived','claimed'].includes(status)){const row=document.createElement('div');row.className='animal-choices';choices.forEach((label,i)=>{const b=document.createElement('button');b.textContent=label;b.setAttribute('aria-pressed',String(talk[o.id]===i));b.onclick=()=>{talk[o.id]=i;save();renderOrders()};row.append(b)});box.append(row)}}
function renderOrders(){$('mailFilter').value=state.mail.filter;$('orders').replaceChildren();$('postcards').replaceChildren();const all=filteredLetters(),pages=Math.max(1,Math.ceil(all.length/3));state.mail.page=Math.min(state.mail.page,pages-1);$('mailPage').textContent=(state.mail.page+1)+' / '+pages;$('mailPrev').disabled=state.mail.page===0;$('mailNext').disabled=state.mail.page>=pages-1;for(const o of all.slice(state.mail.page*3,state.mail.page*3+3)){const status=state.orders[o.id],box=document.createElement('article');box.className='order letter';box.append(stampCanvas(o));const sender=document.createElement('small');sender.textContent=o.from;const title=document.createElement('strong');title.textContent=o.title;const story=document.createElement('p');story.textContent=o.request;const needs=document.createElement('p');needs.className='letter-needs';needs.textContent=themes[o.theme].prefix+recipes[o.recipe].name+' · 回礼 '+o.coins+' ◈';const b=document.createElement('button');b.textContent=status==='accepted'?'继续这份编织':status==='ready'?'打包寄出':status==='sent'?'在路上 · 等待回信':status==='arrived'?'拆开回信，领取回礼':status==='claimed'?'明信片已收好':'接下这封来信';b.disabled=status==='sent'||status==='claimed';b.onclick=()=>acceptLetter(o);box.append(animalIdentity(o,sender),title,story,needs,b);if(o.inspiration){const note=document.createElement('small');note.textContent=o.inspiration;box.append(note)}appendAnimalTalk(box,o,status);$('orders').append(box)}if(!all.length){const p=document.createElement('p');p.className='section-note';p.textContent=state.mail.filter==='active'?'暂时没有往来的信，去看看新来信吧。':state.mail.filter==='done'?'第一封明信片还在路上。':'这一批信都接过啦。新的故事会从回信里继续。';$('orders').append(p)}for(const o of orderDefs){if(state.orders[o.id]!=='claimed')continue;const letter=document.createElement('article');letter.className='postcard';letter.append(stampCanvas(o,true));const h=document.createElement('h3');h.textContent='✉ '+o.title;const body=document.createElement('p');body.textContent=o.body+(o.answers&&Number.isInteger(state.mail.talk?.[o.id])?' 关于那天的约定：'+o.answers[state.mail.talk[o.id]]:'');const from=document.createElement('small');from.textContent=o.from;const caption=document.createElement('small');caption.className='photo-caption';caption.textContent='📷 '+o.place+' · '+recipes[o.recipe].name+'已收到';letter.append(h,caption,body,animalIdentity(o,from));$('postcards').append(letter)}}
$('mailSeries').onchange=()=>{state.mail.page=0;renderOrders()};$('mailFilter').onchange=()=>{state.mail.filter=$('mailFilter').value;state.mail.page=0;save();renderOrders()};$('mailPrev').onclick=()=>{state.mail.page=Math.max(0,state.mail.page-1);save();renderOrders()};$('mailNext').onclick=()=>{state.mail.page++;save();renderOrders()};
function renderLists(){renderBunnyPocket();renderShop();renderAlbum();renderOrders();renderStudio();renderBunnyWardrobe()}
let showingGift=false;
$('basket').onclick=()=>{showingGift=false;renderBasket();$('giftDialog').showModal()};$('closeGift').onclick=()=>$('giftDialog').close();
function renderBasket(){const content=$('giftContent');content.replaceChildren();const p=document.createElement('p');p.textContent=state.gifts.length?'小花悄悄攒下了 '+state.gifts.length+' 份心意。编织奖励已到账，作品已自动保存。':'篮子暂时空空的。开始织一件，让小花给你一点惊喜。';content.append(p);$('unwrap').textContent='拆开一份礼物';$('unwrap').disabled=!state.gifts.length}
$('unwrap').onclick=()=>{if(showingGift){showingGift=false;renderBasket();return}if(!state.gifts.length)return;const g=state.gifts.shift();save();render();const content=$('giftContent');content.replaceChildren();const rank=document.createElement('div');rank.className='gift-rank';rank.textContent=g.rank+' · '+ranks[g.rank].name;rank.title=craftDescription(g);const art=document.createElement('canvas');drawItem(art,g);const name=document.createElement('p');name.textContent=itemTitle(g);const desc=document.createElement('small');desc.textContent='已收入图鉴 · '+(g.r==='sausage'?'兔兔赠礼，不额外发币':recipes[g.r].quick?'纹样试织，不发毛线币':('编织时已到账 '+(g.reward??ranks[g.rank].coins)+' ◈'));content.append(rank,ssrPresentation(art,g),name,desc);showingGift=true;$('unwrap').textContent='放好，看看篮子';$('unwrap').disabled=false};
// 8 × 8 图案编辑器：纹样保存为独立副本，已织作品不会被后续修改影响。
const palette=['#f8f3e8','#fff7d6','#e8d9b5','#d7b56d','#b88b47','#8c623e','#d95b63','#b8424e','#8f2938','#642331','#d79ba2','#edc1c2','#b7c79d','#89a079','#567b5d','#2d5945','#173f34','#a7c9c5','#77a6af','#506f8c','#343f61','#a49bb8','#63556f','#4c443e',null];let paintColor=palette[1],editorSize=8,cells=Array(64).fill(null),editorDrafts={},cursor=0,drawing=false;
function paintEditor(){const canvas=$('patternCanvas'),c=canvas.getContext('2d'),unit=256/editorSize;$('patternSize').value=String(editorSize);canvas.setAttribute('aria-label',editorSize+'乘'+editorSize+'纹样画板，点击或拖动绘制；键盘方向键移动，空格绘制');for(let i=0;i<cells.length;i++){const x=(i%editorSize)*unit,y=Math.floor(i/editorSize)*unit;c.fillStyle=cells[i]||((i%editorSize+Math.floor(i/editorSize))%2?'#e9e3d2':'#f7f0df');c.fillRect(x,y,unit,unit);c.strokeStyle='#bdaf9455';c.strokeRect(x+.5,y+.5,unit-1,unit-1)}if(document.activeElement===canvas){c.strokeStyle='#405e46';c.lineWidth=2;c.strokeRect(cursor%editorSize*unit+2,Math.floor(cursor/editorSize)*unit+2,unit-4,unit-4);c.lineWidth=1}}
palette.forEach(color=>{const b=document.createElement('button');b.style.background=color||'#faf4e8';b.textContent=color?'':'⌫';b.setAttribute('aria-label',color?'毛线颜色 '+color:'橡皮擦');b.title=color||'橡皮擦';b.classList.toggle('selected',color===paintColor);b.onclick=()=>{paintColor=color;[...$('palette').children].forEach(el=>el.classList.toggle('selected',el===b))};$('palette').append(b)});
function paintAt(e){const r=$('patternCanvas').getBoundingClientRect(),x=Math.floor((e.clientX-r.left)/r.width*editorSize),y=Math.floor((e.clientY-r.top)/r.height*editorSize);if(x<0||x>=editorSize||y<0||y>=editorSize)return;cursor=y*editorSize+x;cells[cursor]=paintColor;paintEditor()}
$('customColor').oninput=()=>{paintColor=$('customColor').value;[...$('palette').children].forEach(el=>el.classList.remove('selected'))};
$('patternCanvas').onpointerdown=e=>{drawing=true;$('patternCanvas').setPointerCapture(e.pointerId);paintAt(e)};$('patternCanvas').onpointermove=e=>{if(drawing)paintAt(e)};$('patternCanvas').onpointerup=()=>drawing=false;$('patternCanvas').onpointercancel=()=>drawing=false;$('patternCanvas').onfocus=paintEditor;$('patternCanvas').onblur=paintEditor;
$('patternCanvas').onkeydown=e=>{const moves={ArrowLeft:-1,ArrowRight:1,ArrowUp:-editorSize,ArrowDown:editorSize};if(e.key in moves){e.preventDefault();cursor=Math.max(0,Math.min(cells.length-1,cursor+moves[e.key]))}else if(e.key===' '||e.key==='Enter'){e.preventDefault();cells[cursor]=paintColor}paintEditor()};
$('patternSize').onchange=()=>{const next=Number($('patternSize').value);if(![8,16].includes(next))return;editorDrafts[editorSize]=[...cells];cells=editorDrafts[next]?[...editorDrafts[next]]:next===16?Array.from({length:256},(_,i)=>cells[Math.floor(Math.floor(i/16)/2)*8+Math.floor((i%16)/2)]):Array(64).fill(null);editorSize=next;cursor=0;drawing=false;paintEditor();toast('已切换 '+next+'×'+next+'，另一尺寸的草稿暂存在本次页面中。')};
$('clearPattern').onclick=()=>{cells=Array(editorSize*editorSize).fill(null);paintEditor()};
$('savePattern').onclick=()=>{if(!cells.some(Boolean)){toast('先在格子里画一点喜欢的图案吧。');return}if(state.patterns.length>=24){toast('已经保存 24 个纹样，请导出备份保留它们。');return}const name=$('patternName').value.trim()||'我的小纹样';const id='p'+Date.now().toString(36)+Math.random().toString(36).slice(2,6);state.patterns.push({id,name,size:editorSize,cells:[...cells]});if(!state.running)state.patternId=id;save();renderPatterns();render();toast('纹样保存了，可以选它织进作品。')};
$('patternCategory').onchange=renderPatterns;
function renderPatterns(){const choice=$('patternChoice');choice.replaceChildren(new Option('跟随主题 · 自动搭配纹样',''));const groups={};for(const name of ['精选纹样','和服传统纹样','我的自绘']){const group=document.createElement('optgroup');group.label=name;groups[name]=group;choice.append(group)}$('patternList').replaceChildren();for(const p of allPatterns()){const category=patternCategory(p);groups[category].append(new Option(p.name,p.id));if($('patternCategory').value!=='all'&&$('patternCategory').value!==category)continue;const b=document.createElement('button');b.className='saved-pattern';const c=document.createElement('canvas');const n=patternSize(p);c.width=n;c.height=n;const x=c.getContext('2d');p.cells.forEach((v,i)=>{x.fillStyle=v||'#eee6d1';x.fillRect(i%n,Math.floor(i/n),1,1)});const label=document.createElement('span');label.textContent=p.name+' · '+n+'×'+n;b.append(c,label);b.onclick=()=>{editorDrafts[editorSize]=[...cells];editorSize=patternSize(p);cells=[...p.cells];cursor=0;$('patternName').value=p.name;paintEditor();if(!state.running){state.patternId=p.id;save();render();toast('已选用「'+p.name+'」，也可修改后另存。')}else toast('已载入画板；暂停编织后可切换纹样。')};$('patternList').append(b)}choice.value=state.patternId}

const catPixels=["........................", "....TT..........TT......", "...TPPT........TPPT.....", "...TPPPT......TPPPT.....", "...TPPPTTOOOOTTPPPT.....", "...TTTTTDOOOTDDTTTT.....", "...TTDTTDOOWTDDTDTT.....", "...TTDTDTOWWWTDTDTT.....", "..TTTTTTWWWWWWTTTTTT....", "..TTTTWWWWWWWWWWTTTT....", "..TTDKGWWWWWWWWGKDTT....", "..TTWGGKWWWWWWKGGWTT....", "...WWWWWWWWWWWWWWWW.....", "...WWWWWWWPPWWWWWWW.....", "....WWWWWWWPWWWWWW......", ".....WWWWWWWWWWWW.......", "......WWWWWWWWWW........", ".....WWWWWWWWWTTW....D..", ".....WWWWWWWWTTTD...TD..", ".....WWWWWWWWTTTW..TTD..", ".....WWWWWWWWWWWW.DDT...", ".....WWWWWWWWWWWWTTT....", ".....WWWWW..WWWWW.......", "......PPP....PPP........"];
// 房间以固定像素网格绘制，家具和衣物直接响应存档中的搭配。
const room=$('room');let rc=room.getContext('2d');const catColors={D:'#403b35',T:'#89775f',O:'#ca8b4e',P:'#dfaaa8',G:'#c9a34e',K:'#302e2a',W:'#f8f3e8'};
let cleanStarted=0,bunnyHappyUntil=0,bunnySnackUntil=0,bunnyDrawX=465;
let catX=320,catTarget=320,activity='idle',activityEnd=0,heartUntil=0,nextWalk=performance.now()+4000,lastFrame=performance.now();const reduceMotion=matchMedia('(prefers-reduced-motion: reduce)');
let bunnyScene={kind:'walk',until:0,last:0,target:465,arrived:false,active:false};
function chooseBunnyActivity(previous,random=Math.random){
const choices=[['sniff',3],['groom',3],['toy',2],['rest',3],['walk',2],['binky',1],['companion',2]].filter(([kind])=>kind!==previous);
let pick=random()*choices.reduce((sum,[,weight])=>sum+weight,0);
for(const [kind,weight]of choices){pick-=weight;if(pick<0)return kind}return 'rest'
}

const floorVisits={
floor_honey:['闻起来像新柜子','兔兔贴着浅木地板闻了一路，最后把下巴搁在地上，宣布这里归它休息了。','rest'],
floor_cream:['只踩浅色格子','兔兔挑着浅色格子走了两步，第三步就忘了规则，开心地蹦了一下。','binky'],
floor_parquet:['路线有点复杂','兔兔沿着木纹拐了好几个弯，走回原地，低头洗起了脸。','groom'],
floor_sage:['不是草坪呀','兔兔闻了闻绿色小砖，发现没有草香，便趴下占了一个凉快位置。','rest'],
floor_rose:['花花不能吃','兔兔把地上的花闻了三遍，没有咬到花瓣，只好舔舔爪子。','groom'],
floor_walnut:['小爪子试跑','兔兔在深色木地板上试了两步，突然蹦起来，落地后假装什么也没发生。','binky'],
floor_sky:['没有小水坑','兔兔伸爪碰了碰蓝色格子，确认不用绕路后，放心趴成了一张兔饼。','rest']};
function floorVisitRecords(){if(!state.floorVisits||typeof state.floorVisits!=='object'||Array.isArray(state.floorVisits))state.floorVisits={};return state.floorVisits}
function renderFloorVisits(){const list=$('floorVisitList');if(!list)return;list.replaceChildren();const records=floorVisitRecords();for(const [id,[title,body]]of Object.entries(floorVisits))if(records[id]===true){const p=document.createElement('p'),b=document.createElement('strong');b.textContent=title+' · '+byGood[id].name;p.append(b,document.createElement('br'),body);list.append(p)}if(!list.children.length)list.textContent='换好地板，等兔兔自己过来探索。遇到的小趣事会收在这里。'}
let exploringFloor=null;
function beginFloorVisit(t){const id=state.equipped.floor?.id;if(!floorVisits[id]||!state.inventory[id]||floorVisitRecords()[id]===true){exploringFloor=null;return}if(exploringFloor!==id){exploringFloor=id;bunnyScene={...bunnyScene,kind:'sniff',target:460,arrived:false,until:0,last:t,active:true}}}
function finishFloorVisit(t,moving){if(!exploringFloor||moving||!bunnyScene.arrived||t-bunnyScene.started<2000)return;const id=exploringFloor;floorVisitRecords()[id]=true;exploringFloor=null;bunnyScene.kind=floorVisits[id][2];bunnyScene.started=t;bunnyScene.until=t+(bunnyScene.kind==='binky'?1800:7000);save();renderFloorVisits();say(floorVisits[id][1]);}

function bunnyScenePose(t){
beginFloorVisit(t);
if(!bunnyScene.active){bunnyScene={kind:'sniff',until:0,last:t,target:448,arrived:false,active:true}}
if(bunnyScene.arrived&&t>=bunnyScene.until){
const kind=chooseBunnyActivity(bunnyScene.kind);
bunnyScene={...bunnyScene,kind,arrived:false,target:kind==='companion'?Math.min(480,catX+68):kind==='sniff'?448:kind==='toy'?390:kind==='rest'?470:kind==='walk'?140+Math.random()*340:bunnyDrawX}
}
const dt=Math.min(.05,Math.max(0,(t-bunnyScene.last)/1000));bunnyScene.last=t;
const d=bunnyScene.target-bunnyDrawX;bunnyDrawX+=Math.sign(d)*Math.min(Math.abs(d),dt*55);
const moving=Math.abs(bunnyScene.target-bunnyDrawX)>2;
if(!moving&&!bunnyScene.arrived){bunnyScene.arrived=true;bunnyScene.started=t;bunnyScene.until=t+(bunnyScene.kind==='binky'?1800:bunnyScene.kind==='rest'?10000+Math.random()*8000:4500+Math.random()*4000)}
finishFloorVisit(t,moving);
const kind=moving?'walk':bunnyScene.kind;
const elapsed=t-(bunnyScene.started||t);
let squash=0,jump=0;
if(kind==='binky'&&!reduceMotion.matches){
if(elapsed<300)squash=4;
else if(elapsed<1300)jump=Math.round(Math.sin((elapsed-300)/1000*Math.PI)*19);
else if(elapsed<1500)squash=3;
}
if(kind==='rest'||kind==='companion')squash=reduceMotion.matches?9:Math.min(9,Math.floor(elapsed/100));
return {x:bunnyDrawX,y:303-jump-(moving&&!reduceMotion.matches?Math.floor(t/150)%2*3:0),kind,squash}

}
let bunnyPoseSquash=0,bunnyRenderActivity='rest';
function bunnyEarPose(t,preview=false){
if(preview)return {raised:false,offset:1};
const kind=bunnyRenderActivity;
if(kind==='rest'||kind==='companion')return {raised:false,offset:2};
if(t<bunnyHappyUntil||t<bunnySnackUntil)return {raised:false,offset:2};
if(kind==='binky')return {raised:false,offset:reduceMotion.matches?0:Math.round(Math.sin((t-(bunnyScene.started||t))/160)*3)};
if(kind==='sniff'||kind==='toy')return {raised:true,offset:0};
if(kind==='walk')return {raised:false,offset:reduceMotion.matches?0:Math.floor(t/180)%2};
return {raised:false,offset:0};
}
function box(x,y,w,h,c){rc.fillStyle=c;if(bunnyPoseSquash){const shift=Math.round(bunnyPoseSquash*.55);const map=v=>v<=-16?v+shift:v*(1-shift/16);const bottom=Math.round(map(y+h));y=Math.round(map(y));h=Math.max(1,bottom-y)}rc.fillRect(Math.round(x),Math.round(y),w,h)}
function frameBox(x,y,w,h,c,edge='#785b40',thick=2){box(x,y,w,h,edge);box(x+thick,y+thick,w-thick*2,h-thick*2,c)}
function line(x1,y1,x2,y2,c,width=2){rc.strokeStyle=c;rc.lineWidth=width;rc.beginPath();rc.moveTo(Math.round(x1),Math.round(y1));rc.lineTo(Math.round(x2),Math.round(y2));rc.stroke()}
function plant(x,y,scale=1){rc.save();rc.translate(x,y);rc.scale(scale,scale);frameBox(-10,0,22,23,'#b87f58');box(-7,2,16,3,'#dfb287');line(1,-2,0,-31,'#5d7951');box(-16,-24,17,8,'#7e9a69');box(-11,-30,10,7,'#92ac78');box(2,-35,14,11,'#66885f');box(3,-24,7,15,'#87a46f');box(-3,-42,8,13,'#a2b882');rc.restore()}
function yarn(x,y,c){frameBox(x,y,17,15,c,'#886e56',1);for(let i=3;i<15;i+=4)line(x+2,y+i/2,x+13,y+i/2+6,'#ffe8c477',1)}
function artifactSprite(g){const c=document.createElement('canvas');drawItem(c,g);return c}
let artCache=new Map();function cachedArt(g){const k=JSON.stringify(g);if(!artCache.has(k)){if(artCache.size>100)artCache.clear();artCache.set(k,artifactSprite(g))}return artCache.get(k)}

const tvChannels=['森林直播','水族箱','编织课堂'];
function television(){if(!state.roomTV||typeof state.roomTV.on!=='boolean'||!Number.isInteger(state.roomTV.channel)||state.roomTV.channel<0||state.roomTV.channel>2)state.roomTV={on:false,channel:0};return state.roomTV}
function toggleTelevision(){television().on=!television().on;save();updateTVControls()}
function nextTelevisionChannel(){const v=television();v.channel=(v.channel+1)%tvChannels.length;v.on=true;save();updateTVControls();if(!state.sleeping)say(['树后面是不是藏着小松鼠？','这条小鱼又游回来了！','我也会这一针，等我织给你看。'][v.channel])}
function updateTVControls(){const v=television();$('tvPower').textContent=v.on?'关闭电视':'打开电视';$('tvChannel').textContent='换台 · '+tvChannels[v.channel];$('tvPower').setAttribute('aria-pressed',String(v.on))}
function windowPhase(now=new Date()){const h=now.getHours()+now.getMinutes()/60;return h<5||h>=20?'night':h<8?'dawn':h<17?'day':'dusk'}
function drawWindowLandscape(now=new Date()){
const phase=windowPhase(now),p={night:['#263e61','#405c68','#304f50','#819d94'],dawn:['#ebc6af','#b8c1a0','#8eab8f','#789c7c'],day:['#b4d4dc','#a5bea1','#86a78c','#648a71'],dusk:['#e4ab96','#a5a48d','#718b80','#647b74']}[phase];
rc.save();rc.beginPath();rc.rect(44,38,127,191);rc.clip();box(44,38,127,191,p[0]);
if(phase==='night'){box(141,51,12,13,'#f3e7b7');box(138,49,9,10,p[0]);for(const [x,y] of [[60,56],[89,82],[126,44],[154,107],[72,109],[118,67]]){box(x,y,2,2,'#e8e5cc')}}
else{box(phase==='dawn'?62:phase==='dusk'?145:138,phase==='day'?51:94,13,13,'#f8e6ad');box(58,66,28,3,'#f6eedc');box(64,63,17,3,'#f6eedc')}
box(44,133,127,96,p[1]);box(44,170,127,59,p[2]);
for(const x of [61,144]){box(x,136,5,58,p[3]);box(x-8,132,22,25,p[2]);box(x-4,122,16,20,p[1])}
for(let x=48;x<170;x+=14){box(x,205+(x%3)*3,2,9,p[3]);box(x-2,204+(x%3)*3,6,2,phase==='night'?'#9cae9b':'#ece4b9')}
rc.restore();
}
// The shop and room share window geometry. Curtains remain a separate textile layer.
function drawWindowDesign(ctx,theme,landscape,customCurtains=false){
const p=furnitureThemes[theme]||{wood:'#b39a78',light:'#e0cbaa',cloth:'#e8c3aa',trim:'#f6eedb'};
const fill=(x,y,w,h,c)=>{ctx.fillStyle=c;ctx.fillRect(x,y,w,h)},frame=(x,y,w,h,c,e,n=2)=>{fill(x,y,w,h,e);fill(x+n,y+n,w-2*n,h-2*n,c)};
const arch=(inner=false)=>{ctx.beginPath();for(const [x,y,w,h] of (inner?[[76,40,63,191],[60,48,95,183],[48,62,119,169]]:[[72,30,71,207],[56,38,103,199],[36,54,143,183]]))ctx.rect(x,y,w,h)};
ctx.save();ctx.imageSmoothingEnabled=false;
if(theme==='moon'){
arch();ctx.fillStyle=p.wood;ctx.fill();ctx.save();ctx.beginPath();for(const [x,y,w,h]of [[74,33,67,201],[58,41,99,193],[39,56,137,178]])ctx.rect(x,y,w,h);ctx.clip();fill(36,30,143,207,p.trim);ctx.restore();
arch(true);ctx.save();ctx.clip();landscape();ctx.restore();
// Radial crown is drawn as discrete pixels, above the two tall panes.
fill(105,40,5,191,p.wood);fill(106,41,2,189,p.trim);fill(48,87,119,4,p.wood);fill(48,88,119,2,p.trim);
for(let i=0;i<8;i++){fill(74+i*4,49+i*4,4,3,p.light);fill(137-i*4,49+i*4,4,3,p.light)}
fill(101,154,2,10,p.wood);fill(113,154,2,10,p.wood);
}else{
frame(36,30,143,207,p.light,p.wood,2);frame(40,34,135,199,p.trim,p.light,2);
ctx.save();ctx.beginPath();ctx.rect(44,38,127,191);ctx.clip();landscape();ctx.restore();
const bar=theme==='holly'?p.trim:theme==='honey'?p.wood:'#fff3db';
const horizontal=theme==='holly'?[84,131,178]:theme==='honey'?[80]:[106,173];
const vertical=theme==='holly'?[84,128]:[105];
for(const x of vertical){fill(x,38,theme==='honey'?6:4,191,bar);if(theme==='honey')fill(x+1,38,2,191,p.light)}
for(const y of horizontal){fill(44,y,127,theme==='honey'?6:4,bar);if(theme==='honey')fill(44,y+1,127,2,p.light)}
if(theme==='honey'){frame(47,214,55,12,p.light,p.wood,1);frame(113,214,55,12,p.light,p.wood,1);fill(98,151,3,10,p.wood);fill(115,151,3,10,p.wood)}
else {fill(101,148,2,9,p.wood);fill(113,148,2,9,p.wood)}
}
frame(33,232,149,7,p.light,p.wood,1);fill(35,233,145,2,p.trim);
if(!customCurtains){
for(const x of [29,159]){
fill(x,31,24,197,p.wood);fill(x+2,32,20,194,p.cloth);
for(let i=0;i<18;i+=6)fill(x+3+i,33,2,191,p.trim+'66');
fill(x-1,151,26,4,p.trim);fill(x+4,157,2,67,p.light);
if(theme==='holly'){for(let y=41;y<225;y+=18){fill(x+3,y,18,2,p.wood);fill(x+7,y-4,2,10,p.trim+'88')}fill(x,220,24,7,p.trim)}
if(theme==='moon'){fill(x+2,223,20,3,p.trim);for(let i=3;i<23;i+=5)fill(x+i,226,1,3,p.trim)}
}
if(theme==='honey'){fill(27,27,161,11,p.cloth);for(let x=29;x<186;x+=8)fill(x,37,6,3,p.cloth);fill(28,28,159,2,p.trim)}
}
// Frame ornaments stay visible when a player hangs a self-knitted curtain.
if(theme==='holly'){
for(let x=52;x<165;x+=9){const y=39+Math.floor(Math.abs(108-x)/18);fill(x,y,9,4,'#557451');fill(x+2,y-2,5,3,'#789265');if(x%3===1)fill(x+4,y+2,2,3,'#e5be6e')}
fill(96,38,9,7,'#b9554c');fill(111,38,9,7,'#b9554c');fill(104,40,8,5,p.trim);fill(102,45,3,9,'#b9554c');fill(111,45,3,9,'#b9554c');
}else if(theme==='moon'){
// A small crescent inside the window, clear of the custom-curtain footprint.
fill(143,103,1,18,p.wood);fill(140,121,7,9,p.trim);fill(138,123,3,5,p.trim);fill(143,121,4,5,p.light);
}
fill(25,24,165,3,p.wood);fill(23,22,6,7,p.light);fill(187,22,6,7,p.light);
ctx.restore();
}
function drawRoomWindow(){const theme=byGood[state.equipped.window?.id]?.theme;drawWindowDesign(rc,theme,()=>drawWindowLandscape(),!!state.equipped.curtainTextile);drawHomeCurtains()}
function windowProductArt(g){const source=document.createElement('canvas');source.width=176;source.height=224;const ctx=source.getContext('2d');ctx.translate(-22,-20);drawWindowDesign(ctx,g.theme,()=>{ctx.fillStyle='#b4d4dc';ctx.fillRect(44,38,127,191);ctx.fillStyle='#a5bea1';ctx.fillRect(44,151,127,78);ctx.fillStyle='#f8e6ad';ctx.fillRect(138,51,13,13)});const c=document.createElement('canvas');c.width=80;c.height=64;const x=c.getContext('2d');x.imageSmoothingEnabled=false;x.drawImage(source,18,4,44,56);return c}

function drawInteractiveTV(t){
const v=television();frameBox(205,128,82,46,'#37494d','#87938a',1);
if(!v.on){box(208,131,75,39,'#415357');line(212,134,231,153,'#596b6b');return}
const step=reduceMotion.matches?0:Math.floor(t/600)%4;
rc.save();rc.beginPath();rc.rect(207,130,78,42);rc.clip();
if(v.channel===0){box(207,130,78,42,'#b7d2c2');box(207,154,78,18,'#83a27e');box(269,135,8,8,'#f6e2a6');for(const x of [213,240,269]){box(x+3,148,3,17,'#8a795c');box(x-2,140,13,13,'#6c967c')}box(226+step*2,160,10,5,'#e5d4ad')}
if(v.channel===1){box(207,130,78,42,'#608f9d');box(207,168,78,4,'#cabf94');for(const x of [211,267,277]){box(x,150,2,18,'#92b6a0');box(x-3,153,4,2,'#92b6a0')}for(const [x,y,c] of [[219,140,'#f2c789'],[253,153,'#dfaa9b']]){box(x+step*2,y,10,5,c);box(x-3+step*2,y-1,3,7,c);box(x+7+step*2,y+1,1,1,'#4b6268')}}
if(v.channel===2){box(207,130,78,42,'#eee2c5');box(223,143,42,19,'#b4c69b');for(let y=145;y<161;y+=4)for(let x=225;x<264;x+=5){box(x,y,2,2,'#eef1d5');box(x+1,y+2,2,1,'#849c7d')}line(217,137+step,270,154,'#9a7954',2);line(271,137,219,154+step,'#b2916b',2)}
rc.restore();
}
const tvBar=document.createElement('div');tvBar.className='care';tvBar.style.marginTop='8px';
for(const [id,handler]of [['tvPower',toggleTelevision],['tvChannel',nextTelevisionChannel]]){const button=document.createElement('button');button.id=id;button.type='button';button.onclick=handler;tvBar.append(button)}
room.insertAdjacentElement('afterend',tvBar);updateTVControls();
const roomArrangement=document.createElement('section');roomArrangement.className='room-arrangement';roomArrangement.setAttribute('aria-label','房间搭配');
const arrangementTitle=document.createElement('h3');arrangementTitle.textContent='房间搭配';
const arrangementNote=document.createElement('p');arrangementNote.className='quiet-note';arrangementNote.textContent='在这里更换已拥有的地板、装卸护墙板。更多地板可在杂货铺兑换。';
const arrangementControls=document.createElement('div');arrangementControls.className='care';
roomArrangement.append(arrangementTitle,arrangementNote,arrangementControls);$('closetGrid').before(roomArrangement);
const panelButton=document.createElement('button');panelButton.type='button';panelButton.id='wallPanelToggle';
function updatePanelButton(){panelButton.textContent=state.roomWainscot===true?'拆下护墙板':'装上护墙板';panelButton.setAttribute('aria-pressed',String(state.roomWainscot===true))}
panelButton.onclick=()=>{state.roomWainscot=state.roomWainscot!==true;save();updatePanelButton();drawRoom(performance.now())};arrangementControls.append(panelButton);updatePanelButton();


const floorOptions={original:'原木地板（免费）'};
const floorLabel=document.createElement('label');floorLabel.textContent='地板 ';const floorSelect=document.createElement('select');floorSelect.id='roomFloor';floorSelect.setAttribute('aria-label','小屋地板');
for(const [value,label]of Object.entries(floorOptions))floorSelect.add(new Option(label,value));
floorSelect.onchange=()=>{const g=byGood[floorSelect.value];if(g?.slot==='floor'&&state.inventory[g.id]>0)state.equipped.floor={source:'shop',id:g.id};else{state.equipped.floor=null;state.roomFloor=floorSelect.value}save();renderShop();drawRoom(performance.now())};floorLabel.append(floorSelect);arrangementControls.prepend(floorLabel);
const shelfControls=document.createElement('section');shelfControls.id='shelfArrangement';shelfControls.className='room-arrangement';shelfControls.hidden=true;
const shelfHeading=document.createElement('h3');shelfHeading.textContent='手作展示架 · 自选陈列';
const shelfNote=document.createElement('p');shelfNote.className='quiet-note';shelfNote.id='shelfArrangementNote';
const shelfSlots=document.createElement('div');shelfSlots.className='shelf-slots';
shelfControls.append(shelfHeading,shelfNote,shelfSlots);roomArrangement.after(shelfControls);
for(let i=0;i<3;i++){const label=document.createElement('label');label.textContent=['左边','中间','右边'][i];const preview=document.createElement('canvas');preview.id='shelfPreview'+i;preview.width=96;preview.height=96;preview.setAttribute('aria-hidden','true');const select=document.createElement('select');select.id='shelfSlot'+i;select.setAttribute('aria-label',label.textContent+'展示作品');select.onchange=()=>{const id=select.value;if(id&&!collectionEntries().some(g=>g.id===id&&g.count>0))return;state.shelfSlots[i]=id;save();renderShelfChoices();drawRoom(performance.now())};label.append(preview,select);shelfSlots.append(label)}
// One open shelf silhouette for the shop and the room; the wall remains visible.
function drawOpenCraftShelf(ctx,x,y){
 const r=(a,b,w,h,c)=>{ctx.fillStyle=c;ctx.fillRect(x+a,y+b,w,h)};
 r(3,42,82,2,'#70563f25');
 for(const a of [9,71]){r(a,37,4,13,'#a58762');r(a+4,41,5,3,'#a58762');r(a+1,38,2,9,'#d5b78c')}
 r(0,37,88,5,'#a58762');r(1,36,86,2,'#ead4b0');r(2,38,84,2,'#c6a67b');
 for(const a of [14,42,70]){r(a,7,2,5,'#a58762');r(a-1,7,4,2,'#e5c89a')}
}
function shelfProductArt(){
 const source=document.createElement('canvas');source.width=96;source.height=56;
 drawOpenCraftShelf(source.getContext('2d'),4,1);
 const c=document.createElement('canvas');c.width=80;c.height=64;
 const ctx=c.getContext('2d');ctx.imageSmoothingEnabled=false;ctx.drawImage(source,0,8,80,47);return c;
}

function roomShelfItems(){const owned=new Map(collectionEntries().filter(g=>g.count>0).map(g=>[g.id,g]));return (state.shelfSlots||['','','']).map(id=>owned.get(id)||null)}
function renderShelfChoices(){if(!$('shelfArrangement'))return;shelfControls.hidden=!(state.inventory.shelf>0);if(shelfControls.hidden)return;const items=collectionEntries().filter(g=>g.count>0);const options=[['','留空'],...items.map(g=>[g.id,itemTitle(g)+' · '+g.rank])],version=JSON.stringify(options);shelfNote.textContent=(state.equipped.shelf?'展示架已摆放。':'展示架已收起，摆放后会显示这些作品。')+'三个位置独立选择，不消耗作品，也不影响穿戴。';const selected=roomShelfItems();for(let i=0;i<3;i++){const select=$('shelfSlot'+i);if(select.dataset.version!==version){select.replaceChildren(...options.map(([id,name])=>new Option(name,id)));select.dataset.version=version}select.value=selected[i]?.id||'';const canvas=$('shelfPreview'+i);canvas.getContext('2d').clearRect(0,0,canvas.width,canvas.height);if(selected[i])drawItem(canvas,selected[i])}}

function drawRoomFloor(){
const owned=goods.filter(g=>g.slot==='floor'&&state.inventory[g.id]>0),version=owned.map(g=>g.id).join(',');if(floorSelect.dataset.owned!==version){floorSelect.replaceChildren(...Object.entries(floorOptions).map(([v,n])=>new Option(n,v)),...owned.map(g=>new Option(g.name,g.id)));floorSelect.dataset.owned=version}
const candidate=byGood[state.equipped.floor?.id],equipped=candidate?.slot==='floor'&&state.inventory[candidate.id]>0?candidate:null;
const kind=equipped?.floorBase||'original';floorSelect.value=equipped?equipped.id:'original';
if(equipped&&!equipped.floorBase){rc.save();rc.translate(0,241);drawShopFloor(rc,equipped,640,119);rc.restore();return}

rc.save();rc.beginPath();rc.rect(0,241,640,119);rc.clip();
if(kind==='original'){
box(0,241,640,119,'#cdb894');for(let row=0;row<6;row++)for(let col=-1;col<7;col++){
const x=col*128+(row%2)*64,y=241+row*24;
box(x+1,y+1,127,23,['#e4d0ad','#e8d5b6','#e1cdab'][(col+row+9)%3]);box(x+3,y+2,123,1,'#efdfc3');
if((col+row)%3===0)box(x+34,y+15,23,1,'#c5ac851f');}
}
else if(kind==='cream'){
box(0,241,640,119,'#e2d3b9');for(let row=0;row<6;row++)for(let col=0;col<20;col++){box(col*32+1,241+row*24+1,31,23,(col+row)%2?'#e8dcc6':'#faf1df');}
}else if(kind==='parquet'){
box(0,241,640,119,'#b79268');for(let row=0;row<5;row++)for(let col=0;col<20;col++){const x=col*32,y=241+row*32;for(let i=0;i<4;i++){const vertical=(row+col)%2;box(x+(vertical?i*8:0)+1,y+(vertical?0:i*8)+1,vertical?7:31,vertical?31:7,['#d2ae7f','#dbba8b','#cba476','#dfbf93'][i]);}}
}else{
box(0,241,640,119,'#c9a879');for(let row=0;row<6;row++)for(let col=-1;col<9;col++){const x=col*96+(row%2)*48,y=241+row*22;box(x+1,y+1,95,21,['#e2c397','#e8cda6','#ddbd90'][(col+row+9)%3]);box(x+4,y+2,88,1,'#f0d9b5');}
}
rc.restore();
}

function drawRoom(t){
updatePanelButton();
rc.imageSmoothingEnabled=false;
const wood='#a68563',edge='#8b735b',gold='#d9bf93',cream='#fff3db';
const wall=state.equipped.wall?.id,wallColor=wall==='wallRose'?'#d8aa95':wall==='wallSage'?'#b8c399':'#f7efdf';
box(0,0,640,360,wallColor);drawHomeWall();
// Plaster, exposed beams, and a consistent floor plane.

if(state.roomWainscot===true){
box(0,182,640,55,'#abb99a');for(let x=12;x<640;x+=64){frameBox(x,190,52,38,'#cad2b4','#91a283',2);box(x+3,193,46,2,'#e0e4cc')}
box(0,181,640,5,'#d5be86');}
// A narrow oak skirting leaves the full wall available for woven wallpaper.
box(0,237,640,4,'#c6a574');box(0,237,640,1,'#ead5ad');
drawRoomFloor();
box(0,0,640,10,'#c7a77f');box(0,10,640,3,'#ead5b1');box(0,13,640,2,'#ddc7a7');for(const x of [0,631]){box(x,0,9,242,'#c7a77f');box(x+2,16,2,220,'#e3caa1')}
drawRoomWindow();
// Clock, framed handwork, and two warm sconces.
frameBox(230,36,40,42,wood,edge,2);frameBox(235,41,30,30,cream,gold,2);line(250,55,250,46,wood,2);line(250,55,259,59,wood,2);box(239,74,23,3,gold);
frameBox(307,37,77,72,wood,edge,2);frameBox(312,42,67,62,cream,gold,2);if(state.equipped.display?.source==='craft')rc.drawImage(cachedArt(state.equipped.display),318,45,55,55);else{box(321,51,49,39,'#afc1af');box(323,76,45,13,'#6b8f6b');box(340,65,13,22,'#cb9b62');box(336,62,21,5,'#8b6046');box(345,76,5,11,wood)}
for(const x of [207,418]){box(x-2,90,6,26,wood);box(x-6,110,14,4,gold);frameBox(x-8,76,20,19,'#ebc882',wood,2);box(x-4,78,12,13,'#fbe4aa')}
// All floor textiles precede every freestanding object.
drawFloorTextiles();

// Cream doors, an oak top and a recessed open shelf under the TV.
const tv=furniturePalette('tv');
box(202,261,88,3,'#70563f18');
for(const x of [209,280]){box(x,249,4,13,wood);box(x,249,4,2,'#8b735b')}
frameBox(202,188,88,65,tv.light,wood,1);box(204,190,84,2,tv.trim);
frameBox(206,194,80,15,'#ab906c',wood,1);box(208,195,76,2,'#967d61');
box(213,201,25,5,'#e7dbbd');box(215,198,20,3,'#a4b9a5');box(245,200,32,6,'#777b72');box(248,202,19,1,'#aeb9a6');
for(const x of [206,247]){
box(x,212,39,36,tv.wood);box(x+1,213,37,34,tv.trim);
// Recessed panel: shadow above, a narrow light edge below.
box(x+4,217,31,25,tv.light);box(x+4,217,31,1,tv.wood);box(x+4,218,1,24,tv.wood);
box(x+5,241,29,1,tv.trim);box(x+17,226,5,5,'#927555');box(x+17,226,4,3,'#d8b782');box(x+18,226,2,1,'#f4dfb2');
}
box(243,213,2,35,'#91795e');
frameBox(199,184,94,6,tv.light,wood,1);box(201,185,90,2,tv.trim);
frameBox(202,125,88,53,'#f3e7d2','#9e8d75',2);
drawInteractiveTV(t);
box(245,175,3,1,'#c5d5b6');line(218,178,214,184,'#73776a',2);line(274,178,278,184,'#73776a',2);

// Rounded stepped upholstered silhouette using the same pixel grid as the cat.
box(270,306,105,5,'#70563f22');
for(const x of [282,357]){box(x,296,6,14,wood);box(x+1,299,2,9,gold)}
box(286,199,70,4,'#7c8d69');box(280,203,82,5,'#7c8d69');
frameBox(276,208,90,86,'#9dae84','#7c8d69',2);
box(282,206,78,6,'#bdc99f');box(279,214,4,48,'#b3c397');
// Broad cloth clusters and soft corners, rather than nested cabinet-like frames.
box(292,215,58,3,'#cbd6b1');box(287,218,68,46,'#b6c49b');
box(290,216,62,9,'#bfcca6');box(285,224,4,35,'#a5b78b');
box(290,264,62,4,'#8e9f78');box(294,268,54,2,'#83966e');
for(const x of [302,338]){box(x,239,3,2,'#91a37b');box(x-2,237,2,1,'#a5b58d');box(x+3,242,2,1,'#cbd6b1')}
box(282,271,80,27,'#8d9f76');box(286,272,72,22,'#b7c79e');
box(290,272,64,4,'#cbd7b3');box(286,289,72,5,'#a4b78a');
box(288,296,68,2,'#7d906c');box(290,279,2,7,'#a4b78a');box(352,280,2,6,'#a4b78a');
for(const x of [270,359]){frameBox(x,257,15,43,'#a2b489','#7c8d69',2);box(x+2,259,11,7,'#ced9b3');box(x+3,270,2,25,'#bdcba1')}
if(state.equipped.sofaTextile)drawSofaCover(rc,state.equipped.sofaTextile);
frameBox(280,259,15,40,'#f0e4c5','#c5b68f',1);
for(let y=262;y<297;y+=6){box(281,y,13,2,'#ccbc94');box(285,y,2,5,'#fff3d5')}
for(let x=281;x<295;x+=3)box(x,299,1,5,'#f0e4c5');


// Open oak dresser: yarn lives in baskets, with folded work and books.
const st=furniturePalette('storage');
box(488,276,120,3,'#70563f18');
for(const x of [493,599]){box(x,267,5,11,wood);box(x+1,270,2,6,st.light)}
frameBox(487,124,122,148,st.light,wood,1);
box(490,127,116,3,st.trim);frameBox(493,132,110,84,'#e9dcc2',st.wood,1);
box(495,134,106,3,'#d7c3a3');box(495,138,2,74,'#deceb1');
// One open upper shelf, a stack of folded wool and book spines.
for(const [x,y,w,c] of [[502,163,36,'#b0bda4'],[504,158,32,'#f7ecd5'],[501,153,34,'#d8ada0']]){
box(x,y,w,6,c);box(x+2,y,w-4,1,'#fff4de');box(x+2,y+5,w-4,1,'#a48e7222')}
for(const [x,h,c] of [[548,25,'#bdc7ab'],[556,30,'#e5c18e'],[564,23,'#b9c6cc'],[572,28,'#d3a99a']]){box(x,171-h,6,h,c);box(x+1,172-h,1,h-3,'#fff3d377');box(x+1,166,4,1,'#f7ecd5')}
box(582,155,14,15,'#f8efd8');box(584,153,10,2,'#d8c5a3');box(584,158,10,2,'#c5b995');
box(492,171,112,4,st.wood);box(492,171,112,2,st.light);
// Two wide baskets; soft yarn clusters peek out above their rims.
for(const [x,c1,c2] of [[500,'#d5a899','#b6c7b1'],[550,'#d9bf8e','#b7c7ce']]){
// Rounded skeins: one light strand, one shaded lower edge.
box(x+6,183,11,2,c1);box(x+3,185,17,10,c1);box(x+5,195,13,2,c1);
box(x+25,185,10,2,c2);box(x+22,187,16,10,c2);
box(x+7,185,7,1,'#fff4dd88');box(x+5,189,10,1,'#fff4dd66');
box(x+25,188,9,1,'#fff4dd88');box(x+28,191,7,1,'#fff4dd66');
frameBox(x,194,46,18,'#cbb08a','#ad906d',1);box(x+1,194,44,3,'#e2c9a3');
for(let yy=201;yy<212;yy+=5)box(x+2,yy,42,1,'#bda27f');
for(let xx=x+5;xx<x+44;xx+=8)box(xx,198,1,13,'#ead5b1');
box(x+17,200,12,5,'#f4ead3');box(x+20,202,6,1,'#b8a182')}
box(491,215,114,4,st.wood);box(491,215,114,2,st.trim);
for(const x of [493,549]){frameBox(x,224,53,40,st.trim,st.wood,1);box(x+3,227,47,1,'#fff8e9');box(x+3,261,47,1,'#e1d3b8');box(x+24,240,5,3,wood);box(x+25,240,3,1,'#d8bb83')}
// Quiet pottery and a tiny trailing leaf on the dresser top.
box(484,119,128,5,st.wood);box(486,119,124,2,st.trim);
box(499,109,15,10,'#d6af9c');box(501,106,11,3,'#e5c1ac');box(502,110,2,6,'#efd6bf');
box(506,98,2,10,'#889978');box(500,99,7,3,'#a8b394');box(507,94,7,4,'#93a787');
box(567,114,29,5,'#bec8af');box(570,110,24,4,'#f3e5c8');

// Compact desk next to storage, leaving clear floor space for the cat bed.
const d=furniturePalette('desk');
box(393,275,84,4,'#70563f22');
for(const x of [397,466]){box(x,236,5,40,wood);box(x+1,240,2,32,d.light)}
box(394,232,79,15,wood);box(396,234,75,12,d.light);
box(398,234,71,1,d.trim);box(398,244,71,2,d.wood);
box(426,238,14,4,d.wood);box(428,238,10,2,'#e1c18b');box(428,237,10,1,'#f5e3bc');
frameBox(389,226,90,7,d.light,wood,1);box(392,227,84,2,d.trim);
frameBox(400,217,28,9,'#f2e7cc','#b79b74',1);box(413,219,1,6,'#c7b493');
for(let y=220;y<225;y+=2)box(402,y,8,1,'#baa98a');
// A ceramic pencil pot and tea cup: stepped curves and quiet highlights.
box(455,215,10,9,d.cloth);box(457,224,6,2,d.cloth);box(456,215,8,2,'#71877c');box(456,218,2,5,d.trim);
line(458,216,457,207,wood);line(462,216,464,208,gold);
box(435,225,15,1,d.wood);box(434,223,16,2,'#e7d7b9');
box(436,215,10,8,'#f6ecda');box(438,223,6,1,'#d7c4a5');box(437,215,8,2,'#b29272');
box(446,217,4,5,'#e6d5b8');box(446,218,2,2,d.light);box(437,218,1,4,'#fff8e9');
// The story reward becomes a real, small scene keepsake.
if(state.bunny.pocketStory?.stage===3)drawPocketAcorn(rc,417,213);


// A soft low nest: stepped oval cushion with a padded back and open front.
const bed=furniturePalette('bed');
box(516,329,88,3,'#70563f18');
box(526,295,69,3,'#b8ad91');box(518,298,85,4,'#b8ad91');box(513,302,95,19,'#b8ad91');
box(520,300,81,5,bed.light);box(516,305,89,15,bed.light);
box(528,299,64,3,bed.trim);box(522,304,76,3,bed.cloth);box(519,307,82,14,bed.cloth);
box(525,308,70,11,'#e2d8bd');box(530,307,59,10,'#f5ebd4');box(526,311,68,6,'#f5ebd4');box(533,316,54,3,'#ece0c5');box(529,309,2,3,'#d3c6aa');box(589,311,2,3,'#d3c6aa');
box(513,315,7,7,bed.light);box(601,315,7,7,bed.light);
box(518,320,85,7,bed.light);box(524,327,73,2,'#b8ad91');box(522,321,77,2,bed.trim);
box(549,323,20,3,'#e7d3b5');box(557,323,3,2,'#c7b08e');

// Yarn basket beside the chair.
box(400,314,33,2,'#70563f22');box(398,288,37,19,'#a78056');box(401,307,31,5,'#a78056');
box(400,290,33,17,'#c4a078');box(403,307,27,3,'#c4a078');
for(let y=296;y<308;y+=5)box(402,y,29,1,'#a98a65');
for(let x=405;x<431;x+=8)box(x,292,1,15,'#dec09a');
for(const [x,y,c] of [[400,277,'#c38d83'],[416,275,themes[state.theme].color]]){
box(x+3,y,10,2,c);box(x,y+2,16,12,c);box(x+3,y+14,10,2,c);
box(x+4,y+3,7,1,'#f9ecd188');box(x+2,y+7,10,1,'#f9ecd155');box(x+5,y+10,9,1,'#70563f33')}
line(425,280,429,267,'#a48662',1);line(429,281,434,269,'#c5a57c',1);
box(397,289,39,3,'#dcc09a');box(400,292,33,1,'#b59268');
frameBox(55,310,47,14,'#7b9f9b','#466b69',2);box(59,312,39,3,'#dacb9e');
if(state.equipped.plant)plant(198,235,.8);if(state.equipped.lamp){rc.save();rc.translate(-65,0);box(458,177,3,111,wood);box(447,285,24,4,wood);frameBox(442,157,35,23,'#e8c88c',wood,2);box(447,153,25,6,cream);rc.restore()}
if(state.equipped.shelf){drawOpenCraftShelf(rc,388,128);roomShelfItems().forEach((g,i)=>{if(g){rc.drawImage(cachedArt(g),390+i*28,140,24,24)}})}
drawChristmasDecor(t);drawCat(t);
if(!state.sleeping&&Math.abs(catX-320)<3){
if(state.equipped.sofaTextile){rc.save();rc.beginPath();rc.rect(272,282,10,17);rc.rect(361,282,10,17);rc.clip();drawSofaCover(rc,state.equipped.sofaTextile);rc.restore()}
else{box(272,282,10,17,'#a2b489');box(361,282,10,17,'#a2b489');box(274,282,6,2,'#ced9b3');box(363,282,6,2,'#ced9b3')}}
if(state.sleeping&&Math.abs(catX-555)<3){box(518,320,85,7,bed.light);box(522,321,77,2,bed.trim);box(549,323,20,3,'#e7d3b5')}drawBunny(t);drawCuteDetails(t);if(state.sleeping)box(0,0,640,360,'#28375222');
}
function drawCuteDetails(t){
if(activity==='eat'){for(let i=0;i<8;i++){if(t>activityEnd-2200&&i>3)continue;box(62+i%4*7,314+Math.floor(i/4)*3,4,2,'#9a633f')}}
if(activity==='clean'&&Math.abs(catX-catTarget)<3){const m=state.bunny.mess[0];if(m){line(catX+15,282,m.x+5,Math.floor(t/180)%2?m.y:m.y-6,'#ad8756',3);box(m.x,m.y-5,13,4,'#899b9b');box(catX+13,281,6,5,'#f8f3e8')}}
if(activity==='mend'&&Math.abs(catX-320)<3){box(308,281,24,10,'#c28d78');line(304,279,332,287,'#eee0b8',2);line(334,278+Math.floor(t/300)%2*4,309,288,'#eee0b8',2)}
if(t<heartUntil||activity==='eat'){box(catX-20,263,5,2,'#e2aaa1');box(catX+15,263,5,2,'#e2aaa1')}
if(Date.now()-lastSpeechAt<6500&&!state.sleeping){const text=$('roomSpeech').textContent;const chars=[...text],lines=[];for(let i=0;i<Math.min(chars.length,48);i+=16)lines.push(chars.slice(i,i+16).join(''));if(chars.length>48)lines[2]=lines[2].slice(0,-1)+'…';const w=Math.min(214,Math.max(100,Math.min(chars.length,16)*12+20)),h=lines.length*17+14,x=Math.max(8,Math.min(632-w,catX-w/2)),y= Math.max(18,211-h);frameBox(x+2,y+3,w,h,'#4e382633','#4e382633',1);frameBox(x,y,w,h,'#fff5dc','#97734e',2);box(catX-4,y+h,8,5,'#97734e');box(catX-2,y+h-2,4,5,'#fff5dc');rc.font='12px sans-serif';rc.fillStyle='#604a36';lines.forEach((line,i)=>rc.fillText(line,x+10,y+20+i*17))}
}
function drawChristmasDecor(t){
if(state.equipped.festivalLights){for(let x=18;x<630;x+=12){box(x,13+Math.round(Math.sin(x/75)*3),13,2,'#506749');if(x%24===18){const y=17+Math.round(Math.sin(x/75)*3);box(x+4,y,3,5,['#efca72','#c97d59','#a5b77b'][Math.floor(x/24)%3]);box(x+5,y+1,1,2,'#fff0bf')}}frameBox(316,123,36,31,'#4c7351','#36563d',3);box(323,128,22,20,'#eddbb4');box(312,122,15,8,'#b34e40');box(341,122,15,8,'#b34e40');box(329,123,11,7,'#e0ac63');}
if(!state.equipped.festivalTree)return;
box(390,272,86,8,'#57403133');frameBox(420,254,26,20,'#9d6f49','#6e4a36',2);box(429,242,7,17,'#785039');
for(let i=0;i<5;i++){const y=161+i*18,w=16+i*14;box(433-w/2,y,w,22,'#355d42');box(436-w/2,y+1,w-6,16,i%2?'#537c50':'#608658');box(433-w/2,y+20,w,3,'#294d37');for(let j=0;j<w-6;j+=8)box(436-w/2+j,y+9+Math.floor(j/8)%3,3,2,'#d0b469')}
box(430,147,6,17,'#ebc46c');box(424,152,18,6,'#ebc46c');box(431,151,4,6,'#ffe8aa');
for(const [x,y,c]of [[430,178,'#c05c48'],[443,199,'#e9c777'],[416,218,'#c05c48'],[451,236,'#e7d5ac'],[432,241,'#c05c48'],[408,251,'#e9c777']]){box(x,y,5,6,c);box(x+1,y+1,2,2,'#fff0bd')}
for(const [x,y,w,c]of [[393,264,24,'#b35443'],[445,259,26,'#83936b']]){frameBox(x,y,w,17,c,'#74513a',1);box(x+w/2-2,y,4,17,'#edd09a');box(x,y+4,w,3,'#edd09a')}
}
function drawFloorTextiles(){
const blue=!!state.equipped.rug,edge=blue?'#9daeb4':'#c6b797',cloth=blue?'#d5e0dd':'#eee4cb',band=blue?'#aabec0':'#b8c3a3';
box(214,276,226,67,'#58402b12');frameBox(210,273,232,67,cloth,edge,1);
box(214,277,224,2,band);box(214,334,224,2,band);
for(const y of [282,330])for(let x=216;x<438;x+=8)box(x,y,4,1,band);
for(let x=214;x<441;x+=4){box(x,270,1,3,edge);box(x,340,1,3,edge)}
box(394,311,44,3,'#57403118');
}
function furniturePalette(slot){return furnitureThemes[byGood[state.equipped[slot]?.id]?.theme]||{wood:'#b39a78',light:'#e0cbaa',cloth:slot==='window'?'#e8c3aa':slot==='bed'?'#eee3ca':'#b9c6aa',trim:'#f6eedb'}}
// Tailored silhouettes share the album's stitch colors, rather than its flat shape.
function wornPatch(g,x,y,w,h,sx=0,sy=0){for(let j=0;j<h;j+=3)for(let i=0;i<w;i+=3){box(x+i,y+j,Math.min(3,w-i),Math.min(3,h-j),stitchColor(g,sx+i/3,sy+j/3));box(x+i+1,y+j+1,1,1,'#fff4d733')}}
function ssrPresentation(canvas,g){return canvas}
function wornSparkles(g,bunny=false){if(!g||g.rank!=='SSR')return;const point=g.r==='hat'?(bunny?[-6,-43]:[-13,-65]):g.r==='bag'?(bunny?[11,2]:[21,0]):g.r==='scarf'||g.r==='sausage'?(bunny?[9,-4]:[12,-6]):(bunny?[-7,-4]:[-9,-8]);rc.save();rc.globalAlpha=reduceMotion.matches?.25:.18+.12*(1+Math.sin(performance.now()/2200))/2;box(point[0],point[1],3,1,'#fff5dc');rc.restore()}
function drawKnittedHat(g,bunny=false){const p=fabricPalette(g),cx=bunny?0:-4,base=bunny?-40:-54,step=bunny?2:3,rows=[4,6,6,7,7,7,7],top=base-rows.length*step;for(let row=0;row<rows.length;row++){const half=rows[row];for(let col=-half;col<half;col++){const x=cx+col*step,y=top+row*step;box(x,y,step,step,stitchColor(g,col+8,row+2));if(col===-half||col===half-1)box(x+(col<0?0:step-1),y,1,step,'#493d3838');if(row===0)box(x,y,step,1,'#fff5df66')}}
// A small yarn pompom, joined to the crown rather than floating above it.
box(cx-2,top-5,5,5,p.accent);box(cx-4,top-3,9,3,p.accent);box(cx-1,top-4,3,1,p.cream);
wornMotif(g,cx-6,top+5,bunny?1:1.5);
// Ears emerge through the knitted cap; never redraw the forehead or face.
if(!bunny)for(let row=1;row<=5;row++)for(const col of [3,4,5,6,7,14,15,16,17,18]){const pixel=catPixels[row][col];if(pixel!=='T'&&pixel!=='P')continue;box(-36+col*3,-72+row*3,3,3,catColors[pixel])}
const w=14*step,x=cx-w/2,y=base-step;box(x,y,w,step+2,p.accent);box(x+1,y,w-2,1,p.cream);for(let i=2;i<w-1;i+=3)box(x+i,y+1,1,step,blendYarn(p.accent,p.base,.45));box(x+2,y+step+1,w-4,1,'#493d3840');if(g.rank==='SSR')box(cx+step*4,y+1,3,1,p.cream)}

function drawWornCraft(g,slot){drawWornCraftBase(g,slot);atelierWorn(g);finishWorn(g);if(g.rank==='R')return;if(slot==='head'){return}else if(g.r==='bag'){qualityTrim(rc,g,17,0,13,true);qualityBadge(rc,g,26,-13,true)}else if(g.r==='scarf'||g.r==='sausage'){qualityTrim(rc,g,-13,-20,23,true);qualityBadge(rc,g,12,-16,true)}else{qualityTrim(rc,g,-12,-8,22,true);qualityBadge(rc,g,5,-18,true)}wornSparkles(g)}
function drawWornCraftBase(g,slot){const edge='#655044',accent=fabricPalette(g).accent;
if(slot==='head'){drawKnittedHat(g);return}
// The chin ends at row 16 (y=-21); clothing begins below it.
if(g.r==='bag'){
line(-11,-21,20,-9,edge,3);for(let i=0;i<10;i++)box(-12+i*3,-22+Math.floor(i*1.3),3,2,stitchColor(g,i,5));
frameBox(16,-15,15,16,themes[g.c].color,edge,1);wornPatch(g,17,-14,13,13,3,6);box(17,-14,13,4,accent);box(22,-10,3,4,edge);box(23,-10,1,2,'#f2d99a');wornMotif(g,19,-9,1);return}
if(g.r==='scarf'||g.r==='sausage'){
// A narrow collar with a small side knot; the muzzle stays fully visible.
wornPatch(g,-15,-20,27,3,2,0);wornPatch(g,-12,-17,21,2,3,1);box(-10,-15,18,1,'#604a3933');
wornPatch(g,10,-17,6,13,6,4);wornPatch(g,8,-19,9,4,5,2);for(let x=11;x<18;x+=3)box(x,-4,1,3,accent);
if(g.r==='scarf')wornMotif(g,9,-14,1);if(g.r==='sausage'){const v=bunnyScarf(g);wornPatch(g,12,-7,11,5,7,6);box(20,-10,5,6,v.color);box(23,-9,1,1,edge);box(20,-8,2,4,v.ear);box(13,-2,2,3,v.ear);box(20,-2,2,3,v.ear)}return}
// Map garment cells onto the existing torso; never grow sideways human sleeves.
for(let row=17;row<=21;row++)for(let col=5;col<=15;col++){
if(!['W','T'].includes(catPixels[row][col]))continue;
// Front leg openings remain uncovered on sleeveless garments.
if(g.r==='vest'&&row>=19&&(col<=6||col>=14))continue;
const x=-36+col*3,y=-72+row*3;box(x,y,3,3,stitchColor(g,g.rank==='SSR'?6+(col-5):col,g.rank==='SSR'?8+(row-17)*3:row));box(x+1,y+1,1,1,'#fff4d733');if(col===5||col===15)box(x,y,1,3,'#56413333')}
// Neck ribbing sits below the cheeks. Two short cuffs follow downward legs.
box(-15,-22,27,3,accent);box(-12,-22,21,1,'#f8f3e8');
if(g.r!=='vest'){box(-20,-8,9,2,accent);box(3,-8,9,2,accent)}
if(g.r==='cardigan'){line(-12,-20,-3,-16,accent,2);line(9,-20,-3,-16,accent,2);box(-4,-16,2,10,accent);box(-3,-14,1,1,edge);box(-3,-9,1,1,edge)}
if(g.r==='hoodie'){box(-19,-24,5,5,themes[g.c].color);box(12,-24,5,5,themes[g.c].color);box(-11,-18,1,5,accent);box(7,-18,1,5,accent);box(-8,-11,13,4,'#57453533')}
if(g.r==='polo'||g.r==='sailor'){line(-14,-20,-6,-15,accent,3);line(10,-20,2,-15,accent,3);box(-3,-16,2,9,accent);box(-3,-12,1,1,edge)}
if(g.r==='halfzip'){box(-12,-21,22,2,accent);box(-3,-20,2,12,'#dad0b9');box(-4,-16,4,3,edge)}
wornMotif(g,['cardigan','sailor','polo','halfzip'].includes(g.r)?-13:-7,-18,1);
// Restore the original front paws and toes in front of the hem.
for(let row=22;row<24;row++)for(let col=0;col<24;col++){const color=catColors[catPixels[row][col]];if(color)box(-36+col*3,-72+row*3,3,3,color)}
}
function drawCat(t){const knitting=state.running&&Math.abs(catX-320)<3,sleeping=state.sleeping&&Math.abs(catX-555)<3,walking=Math.abs(catX-catTarget)>3;const bob=reduceMotion.matches?0:walking?(Math.floor(t/150)%2)*2:knitting?(Math.floor(t/450)%2):0;rc.save();rc.translate(Math.round(catX),sleeping?317:294-bob);if(sleeping)rc.scale(1,.65);const gaze=!sleeping&&state.bunny.active&&Math.abs(bunnyDrawX-catX)<110?Math.sign(bunnyDrawX-catX):0,blink=!sleeping&&!reduceMotion.matches&&t%5300<120;const scale=3,startX=-36,startY=-72;box(-28,0,60,5,'#5b4d3933');for(let y=0;y<24;y++)for(let x=0;x<24;x++){const p=catPixels[y][x];if(!catColors[p])continue;let color=catColors[p];if(sleeping&&(p==='G'||p==='K'))color=catColors.W;box(startX+x*scale,startY+y*scale,scale,scale,color);if(p==='K'&&!sleeping){box(startX+x*scale,startY+y*scale,scale,scale,catColors.G);box(startX+x*scale+gaze,startY+y*scale+(blink?2:0),scale,blink?1:scale,catColors.K)}if(sleeping&&(p==='G'||p==='K')&&y===11)box(startX+x*scale,startY+y*scale+2,scale,1,catColors.D)}
const head=state.equipped.head,body=state.equipped.body;if(body?.source==='shop'){if(body.id==='apron'){frameBox(-17,-29,35,29,'#7e9873','#617759',2);box(-9,-21,18,14,'#c1c9a1');box(-16,-31,4,8,'#dedbb8');box(14,-31,4,8,'#dedbb8')}else{box(-26,-33,52,15,'#8f91b3');box(-24,-18,13,18,'#8f91b3');box(13,-18,13,18,'#8f91b3');box(-19,-27,3,3,'#eee0a8');box(18,-25,3,3,'#eee0a8')}}else if(body?.source==='craft'){drawWornCraft(body,'body')}
// Face is in front of every neck accessory, including shop garments.
if(body){for(let y=0;y<=16;y++)for(let x=0;x<24;x++){const p=catPixels[y][x];let color=catColors[p];if(!color)continue;if(sleeping&&(p==='G'||p==='K'))color=catColors.W;box(-36+x*3,-72+y*3,3,3,color);if(p==='K'&&!sleeping){box(-36+x*3,-72+y*3,3,3,catColors.G);box(-36+x*3+gaze,-72+y*3+(blink?2:0),3,blink?1:3,catColors.K)}if(sleeping&&(p==='G'||p==='K')&&y===11)box(-36+x*3,-72+y*3+2,3,1,catColors.D)}}
if(head?.source==='shop'){if(head.id==='bow'){box(-29,-69,12,9,'#bd7e8c');box(-12,-69,12,9,'#bd7e8c');box(-19,-67,9,6,'#efc4bf')}else{box(-18,-76,27,4,'#bf9266');box(-23,-72,38,9,'#bf9266');box(-25,-63,42,5,'#ad7855');box(-2,-80,3,4,'#715840');for(let row=1;row<=5;row++)for(const col of [3,4,5,6,7,14,15,16,17,18]){const pixel=catPixels[row][col];if(pixel==='T'||pixel==='P')box(-36+col*3,-72+row*3,3,3,catColors[pixel])}box(-24,-57,40,3,'#855f42');box(-21,-57,34,1,'#d5b389')}}else if(head?.source==='craft'){drawWornCraft(head,'head')}
if(knitting){rc.save();rc.translate(0,15);const c=themes[state.theme].color;const textile=document.createElement('canvas');drawItem(textile,{r:state.recipe,c:state.theme,rank:'R',pattern:currentPattern()},Math.max(.25,(state.progress[signature()]||0)/duration()));rc.drawImage(textile,-25,-31,50,46);for(let i=-13;i<18;i+=5)for(let j=-18;j<-2;j+=5){line(i,j,i+2,j+2,'#f5e1b477',1);line(i+2,j+2,i+4,j,'#f5e1b477',1)}const stitch=reduceMotion.matches?0:Math.floor(t/300)%2*5;line(-26,-25-stitch,23,-11,'#f5e2bd',2);line(28,-28+stitch,-19,-10,'#ead3a9',2);box(-26,-24-stitch,8,7,'#f4ecde');box(23,-24+stitch,8,7,'#f4ecde');line(21,-4,75,1,'#bc9275',1);rc.restore()}if(activity==='eat'&&!walking){box(-12,-25,4,4,'#bf9968');if(Math.floor(t/250)%2)box(-5,-29,3,3,'#e9c99b')}rc.restore();if(sleeping){rc.fillStyle='#f5e9c9';rc.font='12px monospace';rc.fillText('z Z z',catX+20,250)}if(t<heartUntil){rc.fillStyle='#c38283';rc.font='17px monospace';const up=reduceMotion.matches?0:(1600-(heartUntil-t))/50;rc.fillText('♥',catX-23,216-up);rc.fillText('♥',catX+22,207-up)}}
room.onclick=e=>{const b=room.getBoundingClientRect(),x=(e.clientX-b.left)/b.width*640,y=(e.clientY-b.top)/b.height*360;if(x>=199&&x<=293&&y>=125&&y<=184){toggleTelevision();return}if(Math.abs(x-catX)<50&&y>200)$('pat').click()};
function animate(t){const dt=Math.min(.05,(t-lastFrame)/1000);lastFrame=t;if(!document.hidden){if(activity==='clean'&&state.bunny.mess.length){catTarget=state.bunny.mess[0].x-12;if(Math.abs(catX-catTarget)<3){if(!cleanStarted)cleanStarted=t;if(t-cleanStarted>1400){state.bunny.mess.shift();cleanStarted=0;save();render();if(!state.bunny.mess.length){activity='idle';say('地板干干净净，我的小爪子也辛苦啦。')}}}}else if(state.bunny.repairAt){activity='mend';catTarget=320}else if(state.running){catTarget=320;activity='knit'}else if(state.sleeping){catTarget=555;activity='sleep'}else if(activity==='eat'&&t<activityEnd){catTarget=78}else{if(activity!=='idle')activity='idle';if(t>nextWalk&&!reduceMotion.matches){catTarget=110+Math.random()*420;nextWalk=t+5000+Math.random()*6000}}if(reduceMotion.matches)catX=catTarget;else{const d=catTarget-catX;catX+=Math.sign(d)*Math.min(Math.abs(d),dt*62)}drawRoom(t)}requestAnimationFrame(animate)}
// 免费静态版本：每个浏览器的存档互相独立，无需账号或服务器。
async function initAccount(){accountReady=true;settle();save();renderPatterns();renderLists();render();accountUI()}
function accountUI(){$('accountForm').hidden=true;$('accountActions').hidden=true;$('accountInfo').textContent='免费独立存档：你和朋友打开同一个链接，各自的进度保存在自己的浏览器里。无需注册。换电脑、换浏览器或清理数据前，请先导出备份。';}
async function syncRemote(){}
$('accountOpen').onclick=()=>{accountUI();$('accountDialog').showModal()};$('closeAccount').onclick=()=>$('accountDialog').close();
$('exportSave').onclick=()=>{settle();save();const blob=new Blob([JSON.stringify(state,null,2)],{type:'application/json'}),url=URL.createObjectURL(blob),a=document.createElement('a');a.href=url;a.download='小花存档-'+new Date().toISOString().slice(0,10)+'.json';a.click();setTimeout(()=>URL.revokeObjectURL(url),5000);toast('备份已导出，可在其他电脑导入。')};
let importCandidate=null;$('importSave').onclick=()=>$('importFile').click();$('importFile').onchange=async e=>{const file=e.target.files[0];if(!file)return;try{if(file.size>2000000)throw Error('备份文件太大。');importCandidate=validate(JSON.parse(await file.text()));$('importConfirm').hidden=false;$('replaceConfirm').checked=false;$('accountMessage').textContent='已读取备份：'+importCandidate.made+' 件手作，'+importCandidate.coins+' 枚毛线币。确认后会替换当前进度。'}catch(err){importCandidate=null;$('accountMessage').textContent=err.message}e.target.value=''};
$('applyImport').onclick=()=>{if(!importCandidate||!$('replaceConfirm').checked){$('accountMessage').textContent='请勾选确认替换当前进度。';return}state=clone(importCandidate);state.running=false;state.lastTick=Date.now();save();renderPatterns();renderLists();render();syncRemote();importCandidate=null;$('importConfirm').hidden=true;$('accountMessage').textContent='备份已导入。编织已暂停，准备好后可继续。'};
document.addEventListener('visibilitychange',()=>{if(document.hidden){settle();if(!state.work){state.running=false}save();syncRemote()}else{settle();render();save();syncRemote()}});window.addEventListener('pagehide',()=>{settle();save();});
setInterval(()=>{if(!accountReady)return;settle();if(!document.hidden)render();if(++saveCounter%10===0){save();syncRemote()}},500);
const visitDetails=document.createElement('details'),visitSummary=document.createElement('summary'),visitList=document.createElement('div');visitSummary.textContent='兔兔探新家 · 来访小记';visitList.id='floorVisitList';visitDetails.append(visitSummary,visitList);$('bunnyPanel').append(visitDetails);renderFloorVisits();
initHomeCraft();renderPatterns();renderLists();render();paintEditor();requestAnimationFrame(animate);initAccount();
