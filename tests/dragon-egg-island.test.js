(()=>{
// The two marked blocks below are copied from dragon_egg_island.html by
//   node scripts/sync-dragon-egg-tests.js
// Run it after changing the game (add --check to see whether they have drifted).
// ===== PURE LOGIC (copied verbatim into tests/dragon-egg-island.test.js) =====
const powersByTile={B:'Ember',I:'Ember',F:'Splash',':':'Sprout',C:'Boulder',W:'Zephyr'};
const mains=['Ember','Splash','Sprout','Boulder','Zephyr'];
// Tiles nobody can walk on. Rafts make lava (L) safe; fans fill sky gaps (^).
const SOLID='#~OL^wK';
function puffEffect(tile,powers){
  if('gsbk'.includes(tile)&&tile)return 'stun';
  const need=powersByTile[tile];
  return need&&powers[need]?need:null;
}
function canPush(room,x,y,dx,dy){
  return Math.abs(dx)+Math.abs(dy)===1&&room[y]?.[x]==='K'&&['.','O'].includes(room[y+dy]?.[x+dx]);
}
// Number stones are digits, or letters a room gives a value to (e.g. {A:10}).
function stoneValue(t,values={}){
  if(values[t]!==undefined)return values[t];
  return /^[1-9]$/.test(t)?+t:null;
}
function sumGateOpen(litValues,target){return litValues.reduce((a,b)=>a+b,0)===target}
function nextSkipCount(seq,step=2){return (seq.at(-1)||0)+step}
// Ask for the gems; pay them only if there are enough.
function payToll(gems,target){return gems>=target?{paid:true,gems:gems-target}:{paid:false,gems}}
// Picture hint: which stones make the target (smallest set first).
function sumHint(values,target){
  let best=null;
  for(let m=1;m<1<<values.length;m++){
    const pick=values.filter((v,i)=>m&1<<i);
    if(sumGateOpen(pick,target)&&(!best||pick.length<best.length))best=pick;
  }
  return best;
}
function slideOnIce(room,x,y,dx,dy){
  if(Math.abs(dx)+Math.abs(dy)===1)while(room[y]?.[x]==='_'&&'_.GN'.includes(room[y+dy]?.[x+dx])){x+=dx;y+=dy}
  return {x,y};
}
// A fan blows clouds into every sky gap touching it.
function fanFill(room,x,y){
  const out=[],seen=new Set(),todo=[[x+1,y],[x-1,y],[x,y+1],[x,y-1]];
  while(todo.length){
    const [u,v]=todo.pop(),k=u+','+v;
    if(seen.has(k)||room[v]?.[u]!=='^')continue;
    seen.add(k);out.push([u,v]);todo.push([u+1,v],[u-1,v],[u,v+1],[u,v-1]);
  }
  return out;
}
// Rock rafts ride along lava, wait at each end, and turn round.
function raftStep(room,r){
  const x=r.x+r.dx,y=r.y+r.dy;
  if(room[y]?.[x]==='L')return {...r,x,y,wait:.9};
  return {...r,dx:-r.dx,dy:-r.dy,wait:1.6};
}
// King Grumble: a shield per phase, two puffs each, then blow him away.
const BOSS_SHIELDS=['B','F','C'];
function bossAfterHit(b){
  if(b.hp>1)return {...b,hp:b.hp-1};
  if(b.phase+1<BOSS_SHIELDS.length)return {...b,phase:b.phase+1,hp:2};
  if(b.phase+1===BOSS_SHIELDS.length)return {...b,phase:b.phase+1,hp:1};
  return {...b,hp:0,beaten:true};
}
function takeHit(s){
  if(s.inv>0)return s;
  return {...s,hp:s.hp>1?s.hp-1:s.max,inv:1.5,...(s.hp===1?s.nest:{})};
}
function islandUnlocked(s,n){return n>=1&&n<=6&&n<=s.unlocked}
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
function partySeats(s){
 return CARDS.map(([name],i)=>i).filter(i=>s.eggs[CARDS[i][0]]).map((i,n)=>{
   const side=n%2?1:-1;
   return {i,x:300+side*(175+80*(Math.floor(n/2)%2)),y:49+68*Math.floor(n/4)};
 });
}
function migrateSave(raw){
  let v=raw;
  try{if(typeof v==='string')v=JSON.parse(v)}catch{v=null}
  const flags=src=>Object.fromEntries(Object.entries(src||{}).filter(([k,b])=>b===true));
  const eggs=flags(v?.eggs);
  return {version:1,eggs,sausages:flags(v?.sausages),taken:flags(v?.taken),opened:flags(v?.opened),
    gems:Number.isSafeInteger(v?.gems)&&v.gems>0?v.gems:0,
    unlocked:eggs.Zephyr?6:eggs.Boulder?5:eggs.Sprout?4:eggs.Splash?3:eggs.Ember?2:1,
    trophy:v?.trophy===true,
    settings:{muted:v?.settings?.muted===true,slow:v?.settings?.slow===true,contrast:v?.settings?.contrast===true},seen:!!v?.seen,rooms:[0,1,2,3,4,5].map(i=>[1,2,3,4].includes(v?.rooms?.[i])?v.rooms[i]:0)};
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
 {name:'Lava Hollow',color:'#e9875a',rooms:[
  {hint:"🛶 Hop on the rock raft!", gates:{}, map:[
    '################',
    '#....LLLLL.###.#',
    '#..G.LLLLL.CG#.#',
    '#....LLLLL.###.#',
    '#....LLLLL.....#',
    '#N...MLLLL......',
    '#....LLLLL.....#',
    '#.s..LLLLL..G..#',
    '#R...LLLLL.....#',
    '################'
  ]},
  {hint:"👣 Count in fives!", gates:{"=":{"type":"skip","step":5,"target":20}}, values:{A:5,D:10,J:15,Q:20}, map:[
    '################',
    '#.........#....#',
    '#..A...J..#.G..#',
    '#.........#....#',
    '#.........#....#',
    '.N...#....=.....',
    '#.........#....#',
    '#..Q...D..#.g..#',
    '#R........#....#',
    '################'
  ]},
  {hint:"💎 Feed the gate 10 gems!", gates:{"=":{"type":"gems","target":10}}, map:[
    '################',
    '#.G.G.....#..#e#',
    '#.G.G.....#..#C#',
    '#.........#....#',
    '#.G.G..F..#....#',
    '.N.....F..=.....',
    '#.G.G..F..#....#',
    '#.G.G.....#.s..#',
    '#R........#....#',
    '################'
  ]},
  {hint:"🛶 Ride the raft up!", gates:{}, map:[
    '################',
    '#.....LL.......#',
    '#.....LLL......#',
    '#.G...LLL..G...#',
    '#.....LLL......#',
    '.N....LLL.......',
    '#.....LLL...G..#',
    '#.....LLL..g...#',
    '#R.....VL......#',
    '################'
  ]},
  {hint:"🥚 Find the rock dragon!", gates:{}, map:[
    '################',
    '#....##e########',
    '#....##C####S###',
    '#....#...###%###',
    '#.G..:...#.....#',
    '.N...:...F..E..#',
    '#....:...#.....#',
    '#..g.#####.....#',
    '#R...#####.....#',
    '################'
  ]},
 ]},
 {name:'Sky Castle',color:'#b7b2f2',rooms:[
  {hint:"☁️ Mind the sky gaps!", gates:{}, map:[
    '################',
    '#....^^^...#...#',
    '#.G..^^^...#.G.#',
    '#....^^^...#...#',
    '#....^^^...#...#',
    '#N...:::...C....',
    '#....^^^...#...#',
    '#.s..^^^...#...#',
    '#R...^^^...#...#',
    '################'
  ]},
  {hint:"💨 Make fifteen!", gates:{"=":{"type":"sum","target":15}}, values:{A:10}, map:[
    '################',
    '#........#.....#',
    '#..5...A.#.....#',
    '#........#..g..#',
    '#....^...#.....#',
    '.N.......=......',
    '#........#.....#',
    '#..7...8.#..G..#',
    '#R.......#.....#',
    '################'
  ]},
  {hint:"📦 Box over the cloud hole!", gates:{}, map:[
    '################',
    '#.......^......#',
    '#..G....^..G...#',
    '#.......^......#',
    '#.......^..b...#',
    '.N...K..O.......',
    '#.......^......#',
    '#..s....^...F..#',
    '#R......^......#',
    '################'
  ]},
  {hint:"💨 Puff the goblins!", gates:{}, map:[
    '################',
    '#........#######',
    '#..g.....###e###',
    '#.........##^###',
    '#....g....#W^..#',
    '.N..........H...',
    '#..........G...#',
    '#....b.........#',
    '#R.............#',
    '################'
  ]},
  {hint:"🥚 Wake the wind dragon!", gates:{}, map:[
    '################',
    '#....#e#####S###',
    '#....#^#####%###',
    '#....W^.#..#%###',
    '#....:..#..#...#',
    '.N...:..C..F.E.#',
    '#....:..#..#...#',
    '#..g.####..#...#',
    '#R...####..#...#',
    '################'
  ]},
 ]},
 {name:'King Grumble',color:'#d9b25c',boss:true,rooms:[
  {hint:"🔥 Burn his bramble shield!", gates:{}, map:[
    '################',
    '#...^..........#',
    '#...^....#.....#',
    '#...^..........#',
    '#...^....BBB...#',
    '#N..:....BkB...#',
    '#...^....BBB...#',
    '#...^....#.....#',
    '#...^..........#',
    '################'
  ]},
 ]}
];
// ===== END PURE LOGIC =====

// Stand-ins for the sound, screen and save helpers the room logic calls.
let save,mode,held,repeat,clock=0;
const noop=()=>{},persist=noop,refresh=noop,sound=noop,win=noop,say=noop,card=noop,hatch=noop,victory=noop;

// ===== ROOM LOGIC (copied verbatim into tests/dragon-egg-island.test.js) =====
// Room state. Only loot, unlocked gates and the last room survive a visit.
const dirs={ArrowUp:[0,-1],ArrowDown:[0,1],ArrowLeft:[-1,0],ArrowRight:[1,0]};
let impact=null;
let island,index,level,map,hero,foes,shots,trail,lit,seq,misses,gate,ctx,flash,message,until,slide,shake,rafts,boss;
const at=(x,y)=>map[y]?.[x]??'#', id=(x,y)=>[island,index,x,y].join('/'), roomKey=()=>island+'/'+index;
const valueAt=(x,y)=>stoneValue(at(x,y),level.values);
const isStone=t=>stoneValue(t,level.values)!==null;
const raftAt=(x,y)=>rafts.find(r=>r.x===x&&r.y===y);
function enter(n){island=n;loadRoom(ISLANDS[n].boss?0:save.rooms[n]);resume()}
function resetRoom(){
 for(const k of Object.keys(save.opened))if(k.startsWith(roomKey()+'/'))delete save.opened[k];
 loadRoom(index)
}
function loadRoom(n,back=false){
 const old=hero;
 impact=null;index=n;level=ISLANDS[island].rooms[n];gate=level.gates['='];
 map=level.map.map(r=>[...r]);foes=[];shots=[];trail=[];lit=new Set();seq=[];misses=0;flash=null;message='';until=shake=0;slide=null;held='';rafts=[];boss=null;
 save.rooms[island]=n;persist();
 const max=3+mains.filter(m=>save.eggs[m]).length;
 hero={x:back?14:1,y:5,nest:{x:1,y:5},dx:back?-1:1,dy:0,hp:back?Math.min(old.hp,max):max,max,inv:1};
 map.forEach((r,y)=>r.forEach((t,x)=>{
   if('sgb'.includes(t)){
     foes.push({x,y,type:t,hp:t==='s'?1:2,dx:1,wait:1,throwIn:3,stun:0});r[x]='.';
   }
   if(t==='k'){boss={x,y,type:'k',phase:0,hp:2,stun:0,throwIn:3.2};foes.push(boss);r[x]='.'}
   if(t==='M'||t==='V'){rafts.push({x,y,dx:t==='M'?1:0,dy:t==='V'?-1:0,wait:1.6});r[x]='L'}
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
 const values=[...lit].map(p=>valueAt(p%16,Math.floor(p/16)));
 if(sumGateOpen(values,gate.target))openGate();
 else if(values.reduce((a,b)=>a+b,0)>gate.target){lit.clear();wrong()}
}
function stepStone(v){
 if(save.opened[roomKey()])return;
 if(v!==nextSkipCount(seq,gate.step)){seq=[];Object.assign(hero,hero.nest);trail=[];wrong();return}
 seq.push(v);sound(400+50*seq.length);if(v===gate.target)openGate();
}
function toll(){
 const r=payToll(save.gems,gate.target);
 if(!r.paid){misses++;shake=clock+.4;sound(330);say('💎 Find '+(gate.target-save.gems)+' more!',2);return}
 save.gems=r.gems;openGate();
}
function collect(t,x,y){
 if(t==='N'){hero.hp=hero.max;hero.nest={x,y};return}
 if(t==='R'){resetRoom();say('🌀 Back to the nest!');return}
 if(gate?.type==='skip'&&isStone(t))return stepStone(stoneValue(t,level.values));
 if(!'EeGHS'.includes(t))return;
 map[y][x]='.';sound(880);
 if(t==='H')hero.hp=Math.min(hero.max,hero.hp+1);
 if(t==='G'){save.gems++;save.taken[id(x,y)]=true}
 if(t==='S'){save.sausages[island+1]=true;win();say('🌭 Golden Sausage!',3)}
 if('Ee'.includes(t)){
   let i=eggIndex(t);save.eggs[CARDS[i][0]]=true;
   if(t==='E'){hero.hp=++hero.max;save.unlocked=Math.max(save.unlocked,island+2)}
   win();hatch(i);
 }
 persist();
}
function move(dx,dy,sliding=false){
 if(slide&&!sliding)return;
 hero.dx=dx;hero.dy=dy;
 const x=hero.x+dx,y=hero.y+dy,t=at(x,y);
 if(x<0||x>=16){loadRoom(index+dx,dx<0);refresh();return}
 if(boss&&boss.x===x&&boss.y===y){hit(-dx,-dy);return}
 if(t==='K'){
   if(!canPush(map,x,y,dx,dy))return;
   if(at(x+dx,y+dy)==='O'){save.opened[id(x+dx,y+dy)]=true;persist();win();map[y+dy][x+dx]='.'}else map[y+dy][x+dx]='K';map[y][x]='.';sound(170);
 }else if(t==='='){gate.type==='gems'?toll():wrong();return}
 else if(powersByTile[t]){
   say(save.eggs[powersByTile[t]]?'💨 Puff!':'🔒 Find '+powersByTile[t]+'!',1.4);return
 }else if(t==='L'&&raftAt(x,y)){/* hop aboard */}
 else if(SOLID.includes(t))return;
 trail.unshift({x:hero.x,y:hero.y});trail.length=Math.min(6,trail.length);
 hero.x=x;hero.y=y;
 if(t==='_'&&!sliding){
   const end=slideOnIce(map,x,y,dx,dy);
   if(end.x!==x||end.y!==y)slide={...end,dx,dy,wait:.09};
 }
 collect(t,x,y);contact();refresh();
}
// What a Puff would do next: used for the little 💨 bubble over the dragon.
function puffTarget(){
 const {x,y,dx,dy}=hero;
 if(gate?.type==='sum'&&isStone(at(x,y))&&!save.opened[roomKey()])return true;
 for(let r=1;r<=3;r++){
   const u=x+r*dx,v=y+r*dy,t=at(u,v);
   if(foes.some(f=>f.x===u&&f.y===v))return true;
   if(puffEffect(t,save.eggs))return true;
   if(gate?.type==='sum'&&isStone(t)&&!save.opened[roomKey()])return true;
   if(SOLID.includes(t)||'=#'.includes(t)||powersByTile[t])return false;
 }
 return false;
}
function puff(){
 if(slide)return;
 const {x,y,dx,dy}=hero;
 if(gate?.type==='sum'&&isStone(at(x,y))){stone(x,y);sound(560);return}
 sound(440);flash={x,y,dx,dy,end:clock+.21,col:'#fff2b8',range:1};
 for(let r=1;r<=3;r++){
   const u=x+r*dx,v=y+r*dy,t=at(u,v),effect=puffEffect(t,save.eggs);
   flash.range=r;
   let f=foes.find(f=>f.x===u&&f.y===v);
   if(f){hurt(f);return}
   if(effect){
     if(boss&&Math.max(Math.abs(u-boss.x),Math.abs(v-boss.y))===1){
       impact={x:u,y:v,start:clock};sound(980,0,.05);sound(370,.035,.075);sound(88,.06,.22);
     }
     flash.col=CARDS.find(c=>c[0]===effect)[1];
     if(t==='W'){
       map[v][u]='w';
       for(const [i,j] of fanFill(map,u,v))map[j][i]='.';
       say('🌪 Whoosh! Clouds!',1.6);
     }else map[v][u]='.';
     if(t===':')for(let d=1;d<3&&at(u+dx*d,v+dy*d)===':';d++)map[v+dy*d][u+dx*d]='.';
     sound(760,.08);return
   }
   if(powersByTile[t]){say('🔒 Find '+powersByTile[t]+'!');return}
   if(isStone(t)&&gate?.type==='sum'){stone(u,v);return}
   if('#~KO=w'.includes(t))break;
 }
 // Close targets are forgiving even when the player faces away.
 const f=foes.find(f=>f!==boss&&Math.abs(f.x-x)+Math.abs(f.y-y)<=1);
 if(f)hurt(f);
}
function hurt(f){
 if(f===boss)return hurtBoss();
 f.stun=1.8;sound(220);
 if(--f.hp===0){
   foes.splice(foes.indexOf(f),1);
   if(at(f.x,f.y)==='.'&&Math.random()<.3)map[f.y][f.x]='H';
 }
}
const BOSS_HINTS=['🔥 Burn his bramble shield!','💧 Put out his fire shield!','🪨 Smash his rock armour!','🌪 Blow him away!'];
function hurtBoss(){
 if(boss.stun>.6)return;
 const before=boss.phase;
 Object.assign(boss,bossAfterHit(boss),{stun:1.2});sound(180);sound(120,.1);shake=clock+.4;
 if(boss.beaten){foes=[];shots=[];save.trophy=true;persist();win();victory();return}
 if(boss.phase===before){say('💨 One more Puff!',1.3);return}
 // New phase: King Grumble stomps you back to the nest and grows a new shield.
 [392,494,587,784].forEach((note,k)=>sound(note*(1+boss.phase*.1),.14+k*.09,.19));
 held='';
 const shield=BOSS_SHIELDS[boss.phase];
 Object.assign(hero,hero.nest);trail=[];shots=[];
 for(let j=-1;j<=1;j++)for(let i=-1;i<=1;i++)if((i||j)&&'.BFC'.includes(at(boss.x+i,boss.y+j)))map[boss.y+j][boss.x+i]=shield||'.';
 if(boss.phase>=1&&at(boss.x-3,boss.y-3)==='.')foes.push({x:boss.x-3,y:boss.y-3,type:'s',hp:1,dx:1,wait:1,throwIn:3,stun:0});
 say(boss.phase<3?'👑 STOMP! A new shield!':'👑 He’s wobbling! Puff!',2.2);
}
function hit(dx,dy){
 if(hero.inv>0||mode!=='play')return;
 const dead=hero.hp===1;
 hero=takeHit(hero);slide=null;trail=[];sound(135);
 if(dead){say('🪺 Oops! Back to the nest!');held=''}
 else if(at(hero.x+dx,hero.y+dy)==='.'&&hero.x+dx>0&&hero.x+dx<15&&!raftAt(hero.x,hero.y)){hero.x+=dx;hero.y+=dy}
 refresh();
}
function contact(){
 if(foes.some(f=>f!==boss&&!f.stun&&f.x===hero.x&&f.y===hero.y))hit(-hero.dx,-hero.dy);
}
// Keep controls, recovery and puzzles at normal speed.
function tick(dt){
 const worldDt=dt*(save.settings.slow ? .6 : 1);
 clock+=dt;hero.inv=Math.max(0,hero.inv-dt);
 if(message&&clock>until){message='';refresh()}
 if(slide){
   const s=slide;s.wait-=dt;
   if(s.wait<=0){s.wait=.09;move(s.dx,s.dy,true);if(hero.x===s.x&&hero.y===s.y)slide=null}
 }else if(held&&(repeat-=dt)<=0){repeat=.155;move(...dirs[held])}
 if(mode!=='play')return;
 rafts=rafts.map(r=>{
   if((r.wait-=worldDt)>0)return r;
   const next=raftStep(map,r),riding=hero.x===r.x&&hero.y===r.y;
   if(riding){
     if(next.x===r.x&&next.y===r.y){sound(247);sound(370,.09);say('🪨 Step off now!',1.4)}
     else sound(82,0,.22);
     hero.x=next.x;hero.y=next.y;trail=[]}
   return next;
 });
 for(const f of foes){
   f.stun=Math.max(0,f.stun-dt);if(f.stun)continue;
   const dx=hero.x-f.x,dy=hero.y-f.y;
   if(f.type==='k'){
     if((f.throwIn-=worldDt)<=0){
       const horiz=Math.abs(dx)>=Math.abs(dy);
       shots.push({x:f.x,y:f.y,dx:horiz?Math.sign(dx)||-1:0,dy:horiz?0:Math.sign(dy),goo:true});
       f.throwIn=3.2-f.phase*.4;
     }
   }else if(f.type==='b'){
     if((f.throwIn-=worldDt)<=0){
       const horiz=Math.abs(dx)>=Math.abs(dy);
       shots.push({x:f.x,y:f.y,dx:horiz?Math.sign(dx)||1:0,dy:horiz?0:Math.sign(dy)});f.throwIn=3;
     }
   }else if((f.wait-=worldDt)<=0){
     f.wait=.74;
     let [a,b]=[f.dx,0];
     if(f.type==='s')[a,b]=Object.values(dirs)[Math.floor(Math.random()*4)];
     else if(Math.abs(dx)+Math.abs(dy)<=3)[a,b]=Math.abs(dx)>Math.abs(dy)?[Math.sign(dx),0]:[0,Math.sign(dy)];
     if(at(f.x+a,f.y+b)==='.'&&f.x+a>0&&f.x+a<15&&!(boss&&boss.x===f.x+a&&boss.y===f.y+b)){f.x+=a;f.y+=b}else f.dx*=-1;
   }
 }
 contact();
 shots=shots.filter(s=>{
   s.x+=s.dx*worldDt*(s.goo?2.2:2.6);s.y+=s.dy*worldDt*(s.goo?2.2:2.6);
   const t=at(Math.round(s.x),Math.round(s.y));
   if(s.goo?t==='#':'#~KOBIF:CWw='.includes(t))return false;
   if(Math.hypot(hero.x-s.x,hero.y-s.y)<.65){hit(s.dx,s.dy);return false}
   return true;
 });
}
// ===== END ROOM LOGIC =====

// Walk from the nest using the real movement and Puff handlers. Digits repeat a step.
// U D L R move, P puffs, Z waits a quarter of a second (rafts take time).
// Each main route uses only the powers you could have by then. Optional routes use every power.
const routes=[
 ['2U7R3D5RURR','14R','3R3UP4RP5DP2U7R','D6R3U3R2D5R','2U7R2D4R'],
 ['3RP2R3URP3R3D3R','D5RUR2R2D3R','2U6R4D6R2U2R','2R3UP5D4RP2U8R','3RURP2R3D2RP4R2U'],
 ['D4RP4R3U4R2D2R','2U6R4D3R2UPUU3RD2R','2RDRULU5RRDLD6RUR','2R2U3RD3DR4UL3D3LD6R2U6R','D4RP3R2URP3RD'],
 ['4R22Z6R','3U2R4D4RD5U2D4L3DU6RU6R','U3R3U2LD4D2RD2L7R2U7R','R3D4RR34ZR6R4DR','3RP4RP4R'],
 ['3RP6RP5R','R3URP4RPR3D7R','14R','14R','3RP3RP3RP3R']
];
const extras=[
 [0,1,'9R2URP2R','e'],[0,3,'D6R3U3RU2R','S'],[0,4,'2U3RUP2U','e'],
 [1,1,'D5RURR4DRP2R','e'],[1,4,'3RURP2RUP2U','e'],[1,4,'3RURP2R3R2U3R','S'],
 [2,1,'2U6R4D3R2UPUUP2U','e'],[2,4,'D3RUP3UL','e'],[2,4,'D4RP3R4U4R','S'],
 [3,2,'U3R3U2LD4D2RD2L7R2UR5R3UP2U','e'],[3,4,'3RP3R2UP2U','e'],[3,4,'3RP4RP4R3U','S'],
 [4,3,'10RUPR3U','e'],[4,4,'2U3RRP2DRP3R2UL2U','e'],[4,4,'3RP3RP3RP3RL4U','S']
];
function walk(path){
 for(const [,count,d] of path.matchAll(/(\d*)([UDLRPZ])/g)){
   for(let n=0;n<Number(count||1);n++){
     if(d==='P')puff();else if(d==='Z')tick(.25);else move(...({U:[0,-1],D:[0,1],L:[-1,0],R:[1,0]})[d]);
     while(slide)tick(.1);
   }
 }
}
function runRoute(i,j,path,goal){
 save=migrateSave();island=i;
 for(const m of mains.slice(0,goal?5:i))save.eggs[m]=true;
 loadRoom(j);foes=[];mode='play';
 const target=goal|| (j===4?'E':'exit');
 walk(path);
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
 it('reads letter stones and counts in fives',()=>{
   expect(stoneValue('7')).toBe(7);
   expect(stoneValue('A',{A:10})).toBe(10);
   expect(stoneValue('A')).toBe(null);
   expect(nextSkipCount([5,10],5)).toBe(15);
   expect(nextSkipCount([],5)).toBe(5);
 });
 it('only takes gems you have',()=>{
   expect(payToll(12,10)).toEqual({paid:true,gems:2});
   expect(payToll(7,10)).toEqual({paid:false,gems:7});
 });
 it('finds the smallest picture hint',()=>{
   expect(sumHint([5,10,7,8],15)).toEqual([5,10]);
   expect(sumHint([1,1],5)).toBe(null);
 });
 it('blows clouds into touching sky gaps only',()=>{
   expect(fanFill(['W^^#^'],0,0)).toEqual([[1,0],[2,0]]);
 });
 it('turns rafts round at the shore',()=>{
   const r=raftStep(['.LL.'],{x:2,y:0,dx:1,dy:0,wait:0});
   expect([r.x,r.dx,r.wait]).toEqual([2,-1,1.6]);
   expect(raftStep(['.LL.'],{x:1,y:0,dx:1,dy:0,wait:0}).x).toBe(2);
 });
 it('takes King Grumble through three shields and a final puff',()=>{
   let b={phase:0,hp:2},hits=0;
   while(!b.beaten){b=bossAfterHit(b);hits++}
   expect(hits).toBe(7);
 });
 it('unlocks the throne only after Zephyr',()=>{
   expect(migrateSave('{"eggs":{"Boulder":true}}').unlocked).toBe(5);
   expect(migrateSave('{"eggs":{"Zephyr":true}}').unlocked).toBe(6);
   expect(islandUnlocked({unlocked:6},6)).toBeTrue();
   expect(islandUnlocked({unlocked:6},7)).toBeFalse();
 });
 it('returns to the nest with loot and immunity',()=>{
   const s=takeHit({hp:1,max:4,nest:{x:1,y:5},gems:10});
   expect([s.x,s.y,s.hp,s.gems]).toEqual([1,5,4,10]);
   expect(takeHit(s).hp).toBe(4);
 });
 it('recovers saves and keeps stubs locked',()=>{
   const s=migrateSave('{"eggs":{"Ember":true,"Pip":true}}');
   expect(islandUnlocked(s,2)).toBeTrue();
   expect(islandStars(s,1)).toBe(2);
   expect(islandUnlocked({unlocked:3},4)).toBeFalse();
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
 ISLANDS.forEach(({rooms,name,boss},i)=>!boss&&rooms.forEach(({map},j)=>{
   it(name+' '+(j+1)+' — reach the exit or hatch the main egg',()=>{
     expect(map.length).toBe(10);map.forEach(r=>expect(r.length).toBe(16));
     runRoute(i,j,routes[i][j]);
   });
 }));
 for(const [i,j,path,t] of extras)it(ISLANDS[i].name+' '+(j+1)+' — '+(t==='S'?'sausage':'bonus egg'),()=>runRoute(i,j,path,t));
 it('every island has 3 eggs and a Golden Sausage to find',()=>{
   ISLANDS.forEach((is,i)=>{
     if(is.boss)return;
     const all=is.rooms.map(r=>r.map.join('')).join('');
     expect([all.split('E').length-1,all.split('e').length-1,all.split('S').length-1]).toEqual([1,2,1]);
     expect(is.rooms[4].map.join('').includes('E')).toBeTrue();
   });
 });
 it('King Grumble — beat all three shields and blow him away',()=>{
   save=migrateSave();island=5;mains.forEach(m=>save.eggs[m]=true);
   loadRoom(0);mode='play';
   const calm=()=>{foes=[boss];shots=[];boss.throwIn=99};
   const hitHim=()=>{calm();walk('3ZP')};
   calm();walk('2RP5R');expect([hero.x,hero.y]).toEqual([8,5]);
   for(let phase=0;phase<3;phase++){
     expect(boss.phase).toBe(phase);
     walk('P');expect(at(9,5)).toBe('.');
     hitHim();hitHim();
     expect([hero.x,hero.y]).toEqual([1,5]);
     calm();walk('7R');
   }
   expect(at(10,4)).toBe('.');
   hitHim();
   expect(save.trophy).toBeTrue();
 });
});
describe('Dragon Egg Island • final polish',()=>{
 it('preserves old saves and defaults both assists off',()=>{
   const old=migrateSave({settings:{muted:true},eggs:{Ember:true},gems:13});
   expect(old.settings).toEqual({muted:true,slow:false,contrast:false});
   expect(old.gems).toBe(13);expect(old.unlocked).toBe(2);
 });
 it('persists both assists across a refresh',()=>{
   const s=migrateSave({settings:{slow:true,contrast:true}});
   expect(migrateSave(JSON.stringify(s)).settings).toEqual({muted:false,slow:true,contrast:true});
 });
 it('slows a raft without slowing the rider’s inputs',()=>{
   save=migrateSave({settings:{slow:true}});island=3;loadRoom(0);foes=[];mode='play';
   walk('4R8Z');expect(hero.x).toBe(5);
   walk('4Z');expect(hero.x).toBe(6);
 });
 it('slows goo, enemy turns and throws but keeps recovery time',()=>{
   save=migrateSave({settings:{slow:true}});island=5;loadRoom(0);mode='play';
   foes.push({type:'g',wait:1,x:6,y:2,stun:0});
   shots=[{x:7,y:5,dx:-1,dy:0,goo:true}];tick(.5);
   expect(Math.round(shots[0].x*100)).toBe(634);
   expect(Math.round(foes[1].wait*10)).toBe(7);
   expect(Math.round(boss.throwIn*10)).toBe(29);
   expect(hero.inv).toBe(.5);
 });
 it('seats only hatched guests',()=>{
   expect(partySeats({eggs:{Clover:true,Sparky:true}}).map(g=>g.i)).toEqual([2,14]);
 });
 it('keeps all 15 party buttons inside the canvas and separate',()=>{
   const seats=partySeats({eggs:Object.fromEntries(CARDS.map(([name])=>[name,true]))});
   expect(seats.length).toBe(15);
   for(const a of seats){
     expect(a.x>=38&&a.x<=562&&a.y>=33&&a.y<=267).toBeTrue();
     for(const b of seats)if(a!==b)expect(Math.abs(a.x-b.x)>=75||Math.abs(a.y-b.y)>=66).toBeTrue();
   }
 });
 it('tracks a broken shield and clears its effects on re-entry',()=>{
   save=migrateSave({eggs:{Ember:true,Sprout:true}});island=5;loadRoom(0);mode='play';
   walk('2RP5RP');expect([impact.x,impact.y]).toEqual([9,5]);
   loadRoom(0);expect(impact).toBe(null);
 });
});
})();
