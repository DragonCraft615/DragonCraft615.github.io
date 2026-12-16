(()=>{
// Copy the marked block and the room handlers from dragon_egg_island.html after changes.
// ===== PURE LOGIC (copied verbatim into tests/dragon-egg-island.test.js) =====
const powersByTile={B:'Ember',I:'Ember',F:'Splash',':':'Sprout',C:'Boulder',W:'Zephyr'};
const mains=['Ember','Splash','Sprout','Boulder','Zephyr'];
function puffEffect(tile,powers){
  if('gsb'.includes(tile)&&tile)return 'stun';
  const need=powersByTile[tile];
  return need&&powers[need]?need:null;
}
function canPush(room,x,y,dx,dy){
  return Math.abs(dx)+Math.abs(dy)===1&&room[y]?.[x]==='K'&&['.','O'].includes(room[y+dy]?.[x+dx]);
}
function sumGateOpen(litValues,target){return litValues.reduce((a,b)=>a+b,0)===target}
function nextSkipCount(seq){return seq.length?seq.at(-1)+(seq[1]??seq[0]*2)-seq[0]:2}
function slideOnIce(room,x,y,dx,dy){
  if(Math.abs(dx)+Math.abs(dy)===1)while(room[y]?.[x]==='_'&&'_.GN'.includes(room[y+dy]?.[x+dx])){x+=dx;y+=dy}
  return {x,y};
}
function takeHit(s){
  if(s.inv>0)return s;
  return {...s,hp:s.hp>1?s.hp-1:s.max,inv:1.5,...(s.hp===1?s.nest:{})};
}
function islandUnlocked(s,n){return n>=1&&n<=3&&n<=s.unlocked}
function islandStars(s,n){return Object.keys(s.eggs).filter(id=>s.eggs[id]&&Math.floor(CARDS.findIndex(c=>c[0]===id)/3)===n-1).length}
const CARDS=[
 ['Ember','#ff7545',4,3,5,'Burns brambles and melts ice!'],
 ['Pip','#6ee6ed',5,1,3,'Pip sneezed a bubble big enough for a goblin to live in.'],
 ['Clover','#79db62',3,4,5,'Found a lucky sock. Still looking for the foot.'],
 ['Splash','#42bdff',4,2,4,'Puts out fires with one sneeze!'],
 ['Snowpuff','#edeaff',2,5,2,'Thinks snowmen are eggs with noses.'],
 ['Icicle','#8effec',5,1,4,'Sleeps upside down in the fridge.'],
 ['Sprout','#95e743',3,3,5,'Grows bridges over dark gaps!'],
 ['Mango','#ffac36',4,1,5,'Once tried to hatch a pineapple.'],
 ['Snapvine','#d283ff',5,4,2,'Has a pet leaf called Kevin.'],
 ['Boulder','#c5906a',2,5,4,'Eats rocks with ketchup.'],
 ['Cinder','#f65d40',4,2,5,'Makes toast by yawning.'],
 ['Pebble','#c8d3dc',3,5,2,'Won hide and seek in a gravel pit.'],
 ['Zephyr','#aceeff',5,2,4,'Sneezes tiny tornadoes.'],
 ['Nimbus','#c7b2ff',3,4,3,'Mistook a cloud for candyfloss.'],
 ['Sparky','#ffdb47',5,5,5,'Charges socks by dancing.']
];
function migrateSave(raw){
  let v=raw;
  try{if(typeof v==='string')v=JSON.parse(v)}catch{v=null}
  const flags=src=>Object.fromEntries(Object.entries(src||{}).filter(([k,b])=>b===true));
  const eggs=flags(v?.eggs);
  return {version:1,eggs,sausages:flags(v?.sausages),taken:flags(v?.taken),opened:flags(v?.opened),
    gems:Number.isSafeInteger(v?.gems)&&v.gems>0?v.gems:0,
    unlocked:eggs.Sprout?4:eggs.Splash?3:eggs.Ember?2:1,
    settings:{muted:v?.settings?.muted===true},seen:!!v?.seen,rooms:[0,1,2].map(i=>[1,2,3,4].includes(v?.rooms?.[i])?v.rooms[i]:0)};
}
const ISLANDS=[
 {name:'Meadow',color:'#87cc58',rooms:[
  {hint:"➡️ Follow the shiny gems!", gates:{}, map:[
    '################',
    '#.....#....#...#',
    '#.....#.s..#H..#',
    '#...G...G..#...#',
    '#.....#....#...#',
    '#N.G..#....#....',
    '#.....#..G...G.#',
    '#..~~.#....#...#',
    '#R....#....#...#',
    '################'
  ]},
  {hint:"📦 Push the box right!", gates:{}, map:[
    '################',
    '#.......~......#',
    '#..G....~..#####',
    '#.......~...Fe##',
    '#.......~..#####',
    '.N...K..O.......',
    '#.......~.s....#',
    '#...##..~...G..#',
    '#R......~......#',
    '################'
  ]},
  {hint:"💨 Stand on stones. Puff three!", gates:{"=":{"type":"sum","target":3}}, map:[
    '################',
    '#.........#....#',
    '#...1...1.#....#',
    '#.........#.G..#',
    '#.....~~..#....#',
    '.N........=.....',
    '#.........#....#',
    '#...1...1.#.s..#',
    '#R........#....#',
    '################'
  ]},
  {hint:"💨 Puff the green goblin!", gates:{}, map:[
    '################',
    '#....#...##%####',
    '#..H.#...#%.S.##',
    '#....#.g...#####',
    '#....#...#.....#',
    '.N...#...#......',
    '#........#..~~.#',
    '#....#.G.#...G.#',
    '#R...#...#.....#',
    '################'
  ]},
  {hint:"🥚 Find the big egg!", gates:{}, map:[
    '################',
    '#.##e#.~.......#',
    '#.##B..~.......#',
    '#...K..O..##.###',
    '#......~..#...##',
    '.N.....~....E..#',
    '#......~..#...##',
    '#..G...~.g######',
    '#R.....~.......#',
    '################'
  ]},
 ]},
 {name:'Frosty Peaks',color:'#a3dbfa',rooms:[
  {hint:"🔥 Puff the ice wall!", gates:{}, map:[
    '################',
    '#....#....#....#',
    '#....#.G..I....#',
    '#....#....#..H.#',
    '#....#....#....#',
    '#N...I____#.....',
    '#....#....#....#',
    '#....#....#.b..#',
    '#R...#....#....#',
    '################'
  ]},
  {hint:"⛸ Slide to the gap!", gates:{}, map:[
    '################',
    '#....#....#....#',
    '#....#_#__#....#',
    '#..G.##___.....#',
    '#....#____#....#',
    '.N...#____#.....',
    '#.....__#_#.####',
    '#....#___##.:e##',
    '#R...#....######',
    '################'
  ]},
  {hint:"📦 Push both boxes!", gates:{}, map:[
    '################',
    '#.....~....~...#',
    '#.....~....~.b.#',
    '#..K..O....~...#',
    '#.....~....~...#',
    '.N....~.G..~....',
    '#.....~....~...#',
    '#..s..~.K..O...#',
    '#R....~....~...#',
    '################'
  ]},
  {hint:"💨 Make ten!", gates:{"=":{"type":"sum","target":10}}, map:[
    '################',
    '#........#.....#',
    '#..4...8.#.....#',
    '#........#..g..#',
    '#....#...#.....#',
    '.N.......=......',
    '#........#.....#',
    '#..3...6.#..G..#',
    '#R.......#.....#',
    '################'
  ]},
  {hint:"🥚 Melt a path!", gates:{}, map:[
    '################',
    '#....####.#%####',
    '#..b.##e#.%.S.##',
    '#....##I#.######',
    '#....I_..G#....#',
    '.N...#.._.#..E.#',
    '#....#.._.#....#',
    '#....#..G.I....#',
    '#R...#....#....#',
    '################'
  ]},
 ]},
 {name:'Jungle',color:'#49b987',rooms:[
  {hint:"💧 Puff out the flames!", gates:{}, map:[
    '################',
    '#.....#....#...#',
    '#.....#..s.#...#',
    '#..G..#....%...#',
    '#.....#....#...#',
    '#N....#....#....',
    '#.....FG...#...#',
    '#.....#....#.H.#',
    '#R....#....#...#',
    '################'
  ]},
  {hint:"🌿 Walk through leaves!", gates:{}, map:[
    '################',
    '#...#...#####..#',
    '#...#.G.##e##..#',
    '#...%...##I##..#',
    '#...###.##F%%..#',
    '.N..#...##%##...',
    '#...#...#...#..#',
    '#...#...%.g.#..#',
    '#R..#...#...#..#',
    '################'
  ]},
  {hint:"📦 Line up the boxes!", gates:{}, map:[
    '################',
    '#......~....~..#',
    '#.G....~H...~..#',
    '#......~....~b.#',
    '#......O....~..#',
    '.N..K..~.K..~...',
    '#......~....O..#',
    '#......~....~..#',
    '#R.....~....~..#',
    '################'
  ]},
  {hint:"👣 Step in twos!", gates:{"=":{"type":"skip","target":8}}, map:[
    '################',
    '#.........#....#',
    '#.........#..G.#',
    '#..2...6..#....#',
    '#.........#....#',
    '.N...#....=.....',
    '#.........#....#',
    '#..8...4..#.s..#',
    '#R........#....#',
    '################'
  ]},
  {hint:"🥚 Wake the jungle dragon!", gates:{}, map:[
    '################',
    '#.#####...#%####',
    '#.#e.##...%.S.##',
    '#.##:##g..######',
    '#.##:##...B....#',
    '.N##%##...#.E..#',
    '#.....F...#....#',
    '#.....#.G.#....#',
    '#R....#...#....#',
    '################'
  ]},
 ]},
 {name:'Lava Hollow',color:'#f47649',rooms:[]},
 {name:'Sky Castle',color:'#b9aaff',rooms:[]},
 {name:'King Grumble',color:'#e9bd5e',rooms:[]}
];
// ===== END PURE LOGIC =====


let save,mode,held,repeat,clock=0;
const noop=()=>{},persist=noop,refresh=noop,sound=noop,win=noop,say=noop,card=noop;
const dirs={ArrowUp:[0,-1],ArrowDown:[0,1],ArrowLeft:[-1,0],ArrowRight:[1,0]};
let island,index,level,map,hero,foes,shots,trail,lit,seq,misses,gate,ctx,flash,message,until,slide,shake;
const at=(x,y)=>map[y]?.[x]??'#', id=(x,y)=>[island,index,x,y].join('/'), roomKey=()=>island+'/'+index;
function enter(n){island=n;loadRoom(save.rooms[n]);resume()}
function resetRoom(){
 for(const k of Object.keys(save.opened))if(k.startsWith(roomKey()+'/'))delete save.opened[k];
 loadRoom(index)
}
function loadRoom(n,back=false){
 const old=hero;
 index=n;level=ISLANDS[island].rooms[n];gate=level.gates['='];
 map=level.map.map(r=>[...r]);foes=[];shots=[];trail=[];lit=new Set();seq=[];misses=0;flash=null;message='';until=shake=0;slide=null;held='';
 save.rooms[island]=n;persist();
 const max=3+mains.filter(m=>save.eggs[m]).length;
 hero={x:back?14:1,y:5,nest:{x:1,y:5},dx:back?-1:1,dy:0,hp:back?Math.min(old.hp,max):max,max,inv:1};
 map.forEach((r,y)=>r.forEach((t,x)=>{
   if('sgb'.includes(t)){
     foes.push({x,y,type:t,hp:t==='s'?1:2,dx:1,wait:1,throwIn:3,stun:0});r[x]='.';
   }
   if(back&&t==='_'&&island===1&&index===1)r[x]='.';
   if(t==='O'&&save.opened[id(x,y)]){
     r[x]='.';
     const boxes=level.map.flatMap((line,j)=>[...line].flatMap((v,i)=>v==='K'?[[i,j]]:[]));
     const box=boxes.filter(([i])=>i<x).at(-1);
     if(box)map[box[1]][box[0]]='.';
   }
   if((t==='G'&&save.taken[id(x,y)])||(t==='S'&&save.sausages[island+1])||
      ('Ee'.includes(t)&&save.eggs[CARDS[eggIndex(t)][0]])||(t==='='&&save.opened[roomKey()]))r[x]='.';
 }));
}
function eggIndex(t){return 3*island+(t==='E'?0:index===4?2:1)}

function openGate(){
 for(const row of map)if(row.includes('='))row[row.indexOf('=')]='.';
 save.opened[roomKey()]=true;persist();win();say('⭐ Gate open!');
}
function wrong(){
 misses++;shake=clock+.4;sound(330);sound(260,.12);say('🤔 Try again!',1);
}
function stone(x,y){
 const k=x+16*y;
 if(save.opened[roomKey()])return;
 if(lit.has(k)){lit.delete(k);return}
 lit.add(k);
 const values=[...lit].map(p=>+map[Math.floor(p/16)][p%16]);
 if(sumGateOpen(values,gate.target))openGate();
 else if(values.reduce((a,b)=>a+b,0)>gate.target){lit.clear();wrong()}
}
function stepStone(t){
 if(save.opened[roomKey()])return;
 if(+t!==nextSkipCount(seq)){seq=[];Object.assign(hero,hero.nest);trail=[];wrong();return}
 seq.push(+t);sound(400+50*t);if(+t===gate.target)openGate();
}
function collect(t,x,y){
 if(t==='N'){hero.hp=hero.max;hero.nest={x,y};return}
 if(t==='R'){resetRoom();say('🌀 Back to the nest!');return}
 if(gate?.type==='skip'&&/[1-9]/.test(t))return stepStone(t);
 if(!'EeGHS'.includes(t))return;
 map[y][x]='.';sound(880);
 if(t==='H')hero.hp=Math.min(hero.max,hero.hp+1);
 if(t==='G'){save.gems++;save.taken[id(x,y)]=true}
 if(t==='S'){save.sausages[island+1]=true;win();say('🌭 Golden Sausage!',3)}
 if('Ee'.includes(t)){
   let i=eggIndex(t);save.eggs[CARDS[i][0]]=true;
   if(t==='E'){hero.hp=++hero.max;save.unlocked=Math.max(save.unlocked,island+2)}
   win();card(i,true);
 }
 persist();
}
function move(dx,dy,sliding=false){
 if(slide&&!sliding)return;
 hero.dx=dx;hero.dy=dy;
 const x=hero.x+dx,y=hero.y+dy,t=at(x,y);
 if(x<0||x>=16){loadRoom(index+dx,dx<0);refresh();return}
 if(t==='K'){
   if(!canPush(map,x,y,dx,dy))return;
   if(at(x+dx,y+dy)==='O'){save.opened[id(x+dx,y+dy)]=true;persist();win();map[y+dy][x+dx]='.'}else map[y+dy][x+dx]='K';map[y][x]='.';sound(170);
 }else if(t==='='){wrong();return}
 else if(powersByTile[t]){
   say(save.eggs[powersByTile[t]]?'💨 Puff!':'🔒 Find '+powersByTile[t]+'!',1.4);return
 }else if('#~O'.includes(t))return;
 trail.unshift({x:hero.x,y:hero.y});trail.length=Math.min(6,trail.length);
 hero.x=x;hero.y=y;
 if(t==='_'&&!sliding){
   const end=slideOnIce(map,x,y,dx,dy);
   if(end.x!==x||end.y!==y)slide={...end,dx,dy,wait:.09};
 }
 collect(t,x,y);contact();refresh();
}
function puff(){
 if(slide)return;
 const {x,y,dx,dy}=hero;
 if(gate?.type==='sum'&&/[1-9]/.test(at(x,y))){stone(x,y);sound(560);return}
 sound(440);flash={x,y,dx,dy,end:clock+.21,col:'#fff2b8',range:1};
 for(let r=1;r<=3;r++){
   const u=x+r*dx,v=y+r*dy,t=at(u,v),effect=puffEffect(t,save.eggs);
   flash.range=r;
   let f=foes.find(f=>f.x===u&&f.y===v);
   if(f){hurt(f);return}
   if(effect){
     flash.col=CARDS.find(c=>c[0]===effect)[1];
     map[v][u]='.';
     if(t===':')for(let d=1;d<3&&at(u+dx*d,v+dy*d)===':';d++)map[v+dy*d][u+dx*d]='.';
     sound(760,.08);return
   }
   if(powersByTile[t]){say('🔒 Find '+powersByTile[t]+'!');return}
   if(/[1-9]/.test(t)&&gate.type==='sum'){stone(u,v);return}
   if('#~KO='.includes(t))break;
 }
 // Close targets are forgiving even when the player faces away.
 const f=foes.find(f=>Math.abs(f.x-x)+Math.abs(f.y-y)<=1);
 if(f)hurt(f);
}
function hurt(f){
 f.stun=1.8;sound(220);
 if(--f.hp===0){
   foes.splice(foes.indexOf(f),1);
   if(at(f.x,f.y)==='.'&&Math.random()<.3)map[f.y][f.x]='H';
 }
}
function hit(dx,dy){
 if(hero.inv>0||mode!=='play')return;
 const dead=hero.hp===1;
 hero=takeHit(hero);slide=null;trail=[];sound(135);
 if(dead){say('🪺 Oops! Back to the nest!');held=''}
 else if(at(hero.x+dx,hero.y+dy)==='.'&&hero.x+dx>0&&hero.x+dx<15){hero.x+=dx;hero.y+=dy}
 refresh();
}
function contact(){
 if(foes.some(f=>!f.stun&&f.x===hero.x&&f.y===hero.y))hit(-hero.dx,-hero.dy);
}
function tick(dt){
 clock+=dt;hero.inv=Math.max(0,hero.inv-dt);
 if(message&&clock>until){message='';refresh()}
 if(slide){
   const s=slide;s.wait-=dt;
   if(s.wait<=0){s.wait=.09;move(s.dx,s.dy,true);if(hero.x===s.x&&hero.y===s.y)slide=null}
 }else if(held&&(repeat-=dt)<=0){repeat=.155;move(...dirs[held])}
 if(mode!=='play')return;
 for(const f of foes){
   f.stun=Math.max(0,f.stun-dt);if(f.stun)continue;
   const dx=hero.x-f.x,dy=hero.y-f.y;
   if(f.type==='b'){
     if((f.throwIn-=dt)<=0){
       const horiz=Math.abs(dx)>=Math.abs(dy);
       shots.push({x:f.x,y:f.y,dx:horiz?Math.sign(dx)||1:0,dy:horiz?0:Math.sign(dy)});f.throwIn=3;
     }
   }else if((f.wait-=dt)<=0){
     f.wait=.74;
     let [a,b]=[f.dx,0];
     if(f.type==='s')[a,b]=Object.values(dirs)[Math.floor(Math.random()*4)];
     else if(Math.abs(dx)+Math.abs(dy)<=3)[a,b]=Math.abs(dx)>Math.abs(dy)?[Math.sign(dx),0]:[0,Math.sign(dy)];
     if(at(f.x+a,f.y+b)==='.'&&f.x+a>0&&f.x+a<15){f.x+=a;f.y+=b}else f.dx*=-1;
   }
 }
 contact();
 shots=shots.filter(s=>{
   s.x+=s.dx*dt*2.6;s.y+=s.dy*dt*2.6;
   if('#~KOBIF:CW='.includes(at(Math.round(s.x),Math.round(s.y))))return false;
   if(Math.hypot(hero.x-s.x,hero.y-s.y)<.65){hit(s.dx,s.dy);return false}
   return true;
 });
}


// Walk from the nest using the real movement and Puff handlers. Digits repeat a direction.
// Each main route uses only earlier powers. Optional routes use all Round 2 powers.
const routes=[
 ['2U7R3D5RURR','14R','3R3UP4RP5DP2U7R','D6R3U3R2D5R','2U7R2D4R'],
 ['3RP2R3URP3R3D3R','D5RUR2R2D3R','2U6R4D6R2U2R','2R3UP5D4RP2U8R','3RURP2R3D2RP4R2U'],
 ['D4RP4R3U4R2D2R','2U6R4D3R2UPUU3RD2R','2RDRULU5RRDLD6RUR','2R2U3RD3DR4UL3D3LD6R2U6R','D4RP3R2URP3RD']
];
const extras=[
 [0,1,'9R2URP2R','e'],[0,3,'D6R3U3RU2R','S'],[0,4,'2U3RUP2U','e'],
 [1,1,'D5RURR4DRP2R','e'],[1,4,'3RURP2RUP2U','e'],[1,4,'3RURP2R3R2U3R','S'],
 [2,1,'2U6R4D3R2UPUUP2U','e'],[2,4,'D3RUP3UL','e'],[2,4,'D4RP3R4U4R','S']
];
function runRoute(i,j,path,goal){
 save=migrateSave();island=i;
 for(const m of mains.slice(0,goal?3:i))save.eggs[m]=true;
 loadRoom(j);foes=[];mode='play';
 const target=goal|| (j===4?'E':'exit');
 for(const [,count,d] of path.matchAll(/(\d*)([UDLRP])/g)){
   for(let n=0;n<Number(count||1);n++){
     if(d==='P')puff();else move(...({U:[0,-1],D:[0,1],L:[-1,0],R:[1,0]})[d]);
     while(slide)tick(.1);
   }
 }
 const ok=target==='exit'?hero.x===15&&hero.y===5:target==='S'?save.sausages[i+1]:save.eggs[CARDS[eggIndex(target)][0]];
 if(!ok)throw Error([i,j,target,path,hero.x,hero.y].join(' ')+'\n'+map.map(r=>r.join('')).join('\n'));
}
describe('Dragon Egg Island • rules',()=>{
 it('matches powers and enemies',()=>{
   expect(puffEffect('F',{})).toBe(null);
   expect(puffEffect('I',{Ember:true})).toBe('Ember');
   expect(puffEffect('g',{})).toBe('stun');
 });
 it('pushes into a hole but never a wall',()=>{
   expect(canPush(['#KO'],1,0,1,0)).toBeTrue();
   expect(canPush(['#KO'],1,0,-1,0)).toBeFalse();
 });
 it('checks totals and skip counting',()=>{
   expect(sumGateOpen([4,6],10)).toBeTrue();
   expect(sumGateOpen([4,8],10)).toBeFalse();
   expect(nextSkipCount([2,4,6])).toBe(8);
 });
 it('stops on ice before a wall',()=>expect(slideOnIce(['.___#'],1,0,1,0)).toEqual({x:3,y:0}));
 it('returns to the nest with loot and immunity',()=>{
   const s=takeHit({hp:1,max:4,nest:{x:1,y:5},gems:10});
   expect([s.x,s.y,s.hp,s.gems]).toEqual([1,5,4,10]);
   expect(takeHit(s).hp).toBe(4);
 });
 it('recovers saves and keeps stubs locked',()=>{
   const s=migrateSave('{"eggs":{"Ember":true,"Pip":true}}');
   expect(islandUnlocked(s,2)).toBeTrue();
   expect(islandStars(s,1)).toBe(2);
   expect(islandUnlocked({unlocked:4},4)).toBeFalse();
   expect(migrateSave('{').unlocked).toBe(1);
 });
 it('counts multiple misses without damage',()=>{
   for(const [i,j] of [[0,2],[1,3],[2,3]]){
     save=migrateSave();island=i;loadRoom(j);
     for(let n=0;n<2;n++){
       if(i===2)stepStone('8');
       else if(i===1){stone(3,2);stone(7,2)}
       else {hero.x=9;move(1,0)}
     }
     expect(misses).toBe(2);expect(hero.hp).toBe(3);
   }
 });
 it('resets a solved block room without clearing the inventory',()=>{
   runRoute(0,1,'14R');save.gems=12;resetRoom();
   expect(at(5,5)).toBe('K');expect(at(8,5)).toBe('O');expect(save.gems).toBe(12);
 });
});
describe('Dragon Egg Island • playable routes',()=>{
 ISLANDS.forEach(({rooms,name},i)=>rooms.forEach(({map},j)=>{
   it(name+' '+(j+1)+' — reach the exit or hatch the main egg',()=>{
     expect(map.length).toBe(10);map.forEach(r=>expect(r.length).toBe(16));
     runRoute(i,j,routes[i][j]);
   });
 }));
 for(const [i,j,path,t] of extras)it(ISLANDS[i].name+' '+(j+1)+' — '+(t==='S'?'sausage':'bonus egg'),()=>runRoute(i,j,path,t));
});
})();