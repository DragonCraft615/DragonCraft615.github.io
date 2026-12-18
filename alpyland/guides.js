'use strict'
const rail=document.body.classList.contains('rail'), $=id=>document.getElementById(id), view=$('view')
const key=rail?'alpy.train1':'alpy.hills1'
let save={}
try{save=JSON.parse(localStorage.getItem(key))||{}}catch{}
const keep=()=>{try{localStorage.setItem(key,JSON.stringify(save))}catch{}}
let index=save.index||0, age=save.age||1, tab=0, watch=null, audio, timer, start, mapOpen=false
const count=()=>Object.keys(save[rail?'rail':'age'+age]||{}).length
const progress=()=>count()===data.length?'★ All stamps collected!':count()+' / '+data.length+' stamps'
const row=(a,b)=>'<div class="row">'+a+b+'</div>'
const pane=s=>'<div class="panel">'+s+'</div>'
const art='<div class="art" aria-hidden="true"></div>'
const note=(a,b)=>'<div class="note"><b>'+a+'</b>'+b+'</div>'
const split=(l,r)=>'<div class="split">'+l+pane(r)+'</div>'
const button=(a,b,c='')=>'<button data-do="'+a+'" '+c+'>'+b+'</button>'
const buttons=(arr,action,n)=>arr.map((s,i)=>button(action+':'+i,s,'aria-pressed="'+(n===i)+'"')).join('')
function resetWatch(){
 if(watch!==null)navigator.geolocation.clearWatch(watch)
 watch=null
 clearInterval(timer)
}
function tone(hz=660){
 try{audio=audio||new AudioContext();const o=audio.createOscillator(),g=audio.createGain()
 o.frequency.value=hz;g.gain.setValueAtTime(.12,audio.currentTime);g.gain.exponentialRampToValueAtTime(.0001,audio.currentTime+.7)
 o.connect(g);g.connect(audio.destination);o.start();o.stop(audio.currentTime+.7)}catch{}
}
function route(){
 const xs=[38,60,104,147,176,158,203,140,81,108,160,192,155,125,178]
 const yy=i=>38+43*i
 const points=xs.map((x,i)=>x+','+yy(i)).join(' ')
 return '<div class="panel map '+(mapOpen?'open':'')+'"><svg viewBox="0 0 380 675" aria-hidden="true">'+
 '<defs><linearGradient id="land" x2="0" y2="1"><stop stop-color="#184e57"/><stop offset="1" stop-color="#102f47"/></linearGradient><pattern id="peaks" width="76" height="52" patternUnits="userSpaceOnUse"><path d="M0 50L32 4L65 50 M31 52L61 20L80 45" fill="#467793" stroke="#93cae0"/><path d="M20 21L32 4L46 24L32 18Z" fill="#fff"/></pattern></defs>'+
 '<rect width="380" height="675" fill="url(#land)"/><path d="M0 130Q100 162 187 163T380 94V190Q250 200 160 243T0 288Z" fill="#114575"/><path d="M0 435L100 490L380 398V675H0Z" fill="url(#peaks)" opacity=".38"/>'+
 '<g fill="#a5dce1" font-size="12" letter-spacing="2"><text x="234" y="46">ENGLAND</text><text x="16" y="205">CHANNEL</text><text x="267" y="331">FRANCE</text><text x="28" y="540">ALPS</text></g>'+
 '<polyline points="'+points+'" stroke="#041c2a" stroke-width="10" fill="none"/><polyline points="'+points+'" stroke="#a7eafa" stroke-width="4" fill="none"/><polyline points="'+points.split(' ').slice(0,index+1).join(' ')+'" fill="none" stroke="#ffcc70" stroke-width="5"/>'+
 '<text x="17" y="662" fill="#cfe9f3" font-size="12">Journey map · not to scale</text></svg><div class="route">'+
 data.map((d,i)=>button('go:'+i,'<b>'+(i+1)+'</b>'+d[0],'aria-pressed="'+(i===index)+'" style="left:calc('+xs[i]/3.8+'% - 12.5px);top:'+yy(i)/6.75+'%"')).join('')+'</div></div>'
}
function quizInfo(){
 let d=data[index]
 if(rail)return [d[6],d[7].split('|'),[0,1,2,1,2,0,1,2,0,1,2,0,1,0,2][index],d[8]]
 if(age===1){
 let opts=[d[2],...Array.from(d[3]).filter(x=>x!=='️'&&x!=='‍')].slice(0,3)
 let pos=(index*2+1)%3;opts.unshift(...opts.splice(3-pos))
 return ['Can you find its twin?<span class="match">'+d[2]+'</span>',opts,pos,'You found a pair!']
 }
 return age===2?[d[7],d[8].split('|'),[1,0,2,0,1,0,2,1][index],d[9]]:[d[10],d[11].split('|'),[0,1,2,1,2,1,0,2][index],d[12]]
}
function quiz(){
 let [q,options,answer,why]=quizInfo(),done=save[rail?'rail':'age'+age]?.[index]
 return '<h3>'+q+'</h3><div class="answers '+(!rail&&age===1?'pics':'')+'">'+options.map((o,i)=>button('answer:'+i,o,done&&i===answer?'class="right"':'')).join('')+'</div><div class="feedback" id="result" role="status">'+(done?'★ '+why:'')+'</div>'
}
function answer(i,el){
 let [,opts,right,why]=quizInfo()
 if(i!==right){el.classList.add('wrong');$('result').textContent=age===1&&!rail?'Try another picture.':'Have another go.';return}
 let slot=rail?'rail':'age'+age
 save[slot]??={};save[slot][index]=true;keep()
 el.classList.add('right');tone();$('score').textContent=progress();$('result').textContent='★ '+why
}
function explore(){
 let d=data[index]
 let forward='<div class="pair">'+button('go:'+(index-1),'← Back',index?'':'disabled')+button('go:'+((index+1)%data.length),index===data.length-1?'Start of trail ↺':rail?'Next stop →':'Next place →','class="gold"')+'</div>'
 let score='<span class="ribbon" id="score">'+progress()+'</span>'
 let select='<div class="picker">'+button('map','Map','class="mobile" aria-expanded="'+mapOpen+'"')+'<select id="choose" aria-label="Journey point">'+data.map((x,j)=>'<option value="'+j+'" '+(index===j?'selected':'')+'>'+(j+1)+' · '+x[0]+'</option>').join('')+'</select></div>'
 if(rail){
 view.innerHTML=split(route(),select+row('<small>'+d[1]+'</small>',score)+'<h2>'+d[3]+'</h2>'+button('tab:1','Example · '+d[2]+' km/h ↗')+'<p>'+d[4]+'</p>'+note('Window mission',d[5])+quiz()+forward+'<p class="ribbon">Move the marker yourself. Speeds illustrate the journey and aren’t live readings.</p>')
 $('choose').onchange=e=>go(+e.target.value)
 }else{
 let ages='<div class="ages">'+buttons(['4+ · Spot','8+ · Explore','10+ · Discover'],'age',age-1)+'</div>'
 let places='<div class="choices">'+buttons(data.map(x=>'<span>'+x[2]+'</span>'+x[0]),'go',index)+'</div>'
 view.innerHTML=ages+split('<div class="panel info">'+places+'</div>',row('<small>'+d[1]+'</small>',score)+'<h2>'+d[2]+' '+d[0]+'</h2><p>'+d[3+age]+'</p>'+(age===1?button('ding','🔔 Ring the cowbell'):'')+quiz()+forward)
 }
}
function go(n){index=n;save.index=n;keep();mapOpen=false;explore();focusView()}
function focusView(){if(view.getBoundingClientRect().top<0)view.scrollIntoView({block:'start'})}
function speed(){
 view.innerHTML=split(pane(art+'<h3>How fast are we going?</h3><p>Use the train display to set the dial, or ask a grown-up before using device speed. The browser may ask for location permission. This page only displays speed and never stores or sends your position.</p>'+button('gps','Use device speed')+'<p role="status" id="gpsmsg">A signal can disappear in tunnels. Use the dial there.</p>'),
 '<small id="mode">Example · '+data[index][0]+'</small><output id="velocity" class="metric"></output><input aria-label="Speed in kilometres per hour" id="slider" type="range" min="0" max="330" value="'+data[index][2]+'"><div id="calc"></div><h3>Bridge stopwatch</h3><p>Start as your window crosses the beginning of the Medway viaduct. Stop at the far end. Use the whole bridge, including the land approaches.</p>'+row(button('clock','Start timer'),'<b id="seconds">0.0 s</b>')+'<p id="average" role="status"></p>')
 $('slider').oninput=e=>{stopGPS();readSpeed(+e.target.value,'Manual dial')}
 readSpeed(+data[index][2],'Example · '+data[index][0])
 start=null
}
function readSpeed(v,label){
 $('mode').textContent=label;$('velocity').textContent=Math.round(v)+' km/h'
 $('calc').innerHTML=note(Math.round(v/1.609344)+' mph · '+(v/3.6).toFixed(1)+' metres per second','At this speed you would travel '+(v/60).toFixed(2)+' km in a minute. '+(v?'A kilometre takes '+(3600/v).toFixed(1)+' seconds.':'Time for a biscuit.'))
}
function stopGPS(){
 if(watch!==null)navigator.geolocation.clearWatch(watch)
 watch=null
 if($('gpsmsg')){$('gpsmsg').textContent='Device speed off.';document.querySelector('[data-do="gps"]').textContent='Use device speed';readSpeed(+$('slider').value,'Manual dial')}
}
function gps(el){
 if(watch!==null)return stopGPS()
 if(!navigator.geolocation){$('gpsmsg').textContent='Device speed unavailable. Use the dial.';return}
 el.textContent='Stop device speed';$('gpsmsg').textContent='Waiting for a speed reading…'
 watch=navigator.geolocation.watchPosition(p=>{
 if(watch===null)return
 if(p.coords.speed===null||p.coords.speed<0){$('gpsmsg').textContent='No speed from this device. Use the dial.';readSpeed(+$('slider').value,'Manual dial');return}
 let v=p.coords.speed*3.6;$('slider').value=v;readSpeed(v,'Device estimate · '+new Date(p.timestamp).toLocaleTimeString());$('gpsmsg').textContent='Last reading, subject to signal and device accuracy.'
 },()=>{if(watch!==null){stopGPS();$('gpsmsg').textContent='No signal or permission. The dial still works.'}},{enableHighAccuracy:true,timeout:15000,maximumAge:0})
}
function clock(el){
 if(start===null){start=performance.now();el.textContent='Stop timer';$('average').textContent='';timer=setInterval(()=>$('seconds').textContent=((performance.now()-start)/1000).toFixed(1)+' s',100)}
 else{clearInterval(timer);let t=(performance.now()-start)/1000;start=null;el.textContent='Start again';$('seconds').textContent=t.toFixed(1)+' s';$('average').textContent=t<12?'Too quick for the full viaduct. Try timing the whole 1.2 km.':'About '+Math.round(4320/t)+' km/h on average. Divide 1.2 km by '+t.toFixed(1)+' seconds and multiply by 3,600.'}
}


function power(){
 view.innerHTML=split(pane('<small>Inside an e320</small><h2>From wire to wheel</h2><p>Pick a supply. These are the three systems a Siemens e320 accepts. It needn’t meet them all today.</p><div class="answers" id="supply"></div><div id="flow" class="flow"></div>'),
 '<small>Motor workshop</small><h2>Make the field spin</h2><p>The train takes energy from the wire. Its inverter switches the DC link on and off in carefully timed pulses to feed three motor phases. The magnetic field turns, pulling the rotor round.</p><label for="hz">Output frequency</label><input type="range" min="0" max="100" value="50" id="hz"><output class="metric" id="rpm"></output><div id="hztext"></div><p>Try 50 Hz, then 25 Hz. Now change the wire supply. Can you halve the field speed without changing the wire?</p><p class="ribbon">Four-pole teaching model. Actual motor speed depends on motor design and slip. Voltage and current are controlled too. Gearing and wheel size matter for train speed.</p>')
 $('hz').oninput=frequency;wire(0);frequency()
}
function frequency(){
 let f=+$('hz').value
 $('rpm').textContent=(30*f).toLocaleString('en-GB')+' rpm'
 $('hztext').innerHTML=note(f+' Hz · rotating magnetic field','A four-pole field makes one turn per two electrical cycles. '+f+' ÷ 2 × 60 = '+(f*30)+' revolutions per minute.')
}
function wire(n){

 $('supply').innerHTML=buttons(['25 kV AC','1.5 kV DC','3 kV DC'],'wire',n)
 $('flow').innerHTML=['Pantograph on the roof',n?'DC input · filter and condition':'Transformer steps voltage down',...(n?[]:['Line converter turns AC into DC']),'DC link · capacitors smooth the supply','Inverter · variable three-phase AC','Traction motor → gears → wheels'].map(s=>'<span>'+s+'</span>').join('')
}
const items=['🚇 Tunnel','🐄 Cow','🌉 Bridge','🗼 Pylon','🚜 Tractor','⛪ Steeple','🛤️ Junction','🌊 River','🚅 Train','🌬️ Turbine','🐑 Sheep','✈️ Plane','🏔️ Snow','🚌 Bus','🏰 Castle','🦅 Big bird']
function bingo(){
 let seen=save.seen||[]
 let line=[0,1,2,3].some(i=>[0,1,2,3].every(j=>seen.includes(4*i+j))||[0,1,2,3].every(j=>seen.includes(4*j+i)))||[0,3].some(i=>[0,1,2,3].every(j=>seen.includes(i+j*(i?3:5))))
 view.innerHTML=pane(row('<small>Window bingo</small>',button('reset','Clear board'))+'<h2>'+(seen.length===16?'Full house!':line?'Bingo! Can you fill the board?':'Four in a row')+'</h2><p>Take turns spotting things outside. Tap what you see. Across, down and diagonals all count.</p><div class="grid">'+items.map((v,i)=>button('see:'+i,'<span class="icon">'+v.split(' ')[0]+'</span>'+v.slice(v.indexOf(' ')+1),'aria-pressed="'+seen.includes(i)+'"')).join('')+'</div><b>'+seen.length+' of 16 spotted</b>')
}
function lift(){
 view.innerHTML=split(pane('<small>West to east · sketch</small><h2>Over the ridge</h2><svg viewBox="0 0 340 208" width="100%" role="img" aria-label="Dorfgastein to the west, then Fulseck and Kieserl, then Großarl to the east"><path d="M0 161L42 172L119 48L177 86L223 64L300 173L340 136V208H0Z" fill="#447799"/><path fill="#d8f4ff" d="M78 114L119 48L177 86L223 64L256 111L214 97L191 110L144 91L113 104L114 90Z"/><path d="M38 162L119 47M224 63L306 163" stroke="#ffcf79" stroke-width="3"/><g fill="#fff2d2" font-size="14" text-anchor="middle"><text x="117" y="18">Fulseck</text><text x="117" y="36">2,033 m</text><text x="234" y="33">Kieserl</text><text x="234" y="51">1,954 m</text><text x="53" y="194">Dorfgastein</text><text x="296" y="194">Großarl</text></g></svg><p>The ski link crosses the ridge. A lift from one village doesn’t drop you at the other village’s car park. Check the valley name with a grown-up before heading down.</p><a href="https://www.grossarltal.info/en/winter/ski-holidays/ski-area.html" target="_blank" rel="noopener">Official ski area guide ↗</a>'),
 '<small>Gondola challenge</small><h2>Up to Kieserl</h2><p>Move the cabin through a pretend 15-minute ride. How high above the start are you halfway up?</p><div class="ride"><svg preserveAspectRatio="none" viewBox="0 0 100 100"><path d="M0 87L100 1" stroke="#06213c" stroke-width="1"/></svg><span id="car">🚡</span></div><input id="ride" type="range" min="0" max="15" value="0" aria-label="Minutes travelling"><output id="ascent"></output><p class="ribbon">Model with a steady 1,000 m climb. The real lift rises a little more, via a middle station.</p><h3>Cabin boss</h3><p>There are 23 people and ten seats per cabin. What’s the fewest cabins you need?</p><div class="answers">'+[2,3,4].map(n=>button('cab:'+n,n)).join('')+'</div><div class="feedback" id="result" role="status"></div>')
 const ride=()=>{let n=+$('ride').value;$('car').style.left=(10+n*80/15)+'%';$('car').style.top=(78-n*68/15)+'%';$('ascent').textContent=n+' minutes · '+Math.round(n*1000/15)+' m climbed'}
 $('ride').oninput=ride;ride()
}
let cards=[],up=[],matched=[],tries=0
function memory(){
 cards=[...data,...data].map(x=>x[2]);for(let i=15;i>0;i--){const j=Math.floor(Math.random()*(i+1));[cards[i],cards[j]]=[cards[j],cards[i]]}
 up=[];matched=[];tries=0;draw()
}
function draw(){
 view.innerHTML=pane(row('<small>Mountain memory</small>',button('reset','Shuffle'))+'<h2>'+(matched.length===16?'All eight pairs!':'Find the twins')+'</h2><p>Take turns turning over two tiles. Can you find the cow and its friend?</p><div class="grid">'+cards.map((s,i)=>{let show=up.includes(i)||matched.includes(i);return button('flip:'+i,'<span class="icon">'+(show?s:'✦')+'</span>','aria-label="Tile '+(i+1)+(show?' '+s:'')+'" aria-pressed="'+matched.includes(i)+'"')}).join('')+'</div><b role="status">'+matched.length/2+' pairs · '+tries+' turns</b>')
}
function flip(i){
 if(up.includes(i)||matched.includes(i)||up.length===2)return
 up.push(i)
 if(up.length===2){tries++
 if(cards[up[0]]===cards[i]){matched.push(...up);up=[];tone(880)}
 else timer=setTimeout(()=>{up=[];draw()},1150)}
 draw()
}
function show(n){
 resetWatch();tab=n
 document.querySelectorAll('[data-tab]').forEach((b,i)=>b.setAttribute('aria-pressed',i===tab))
 ;(rail?[explore,speed,power,bingo]:[explore,lift,memory])[n]()
}
$('tabs').onclick=e=>{if(e.target.dataset.tab!==undefined)show(+e.target.dataset.tab)}
view.onclick=e=>{
 const b=e.target.closest('button[data-do]');if(!b)return
 let [action,num]=b.dataset.do.split(':'),n=+num
 switch(action){
 case 'go':go(n);break
 case 'answer':answer(n,b);break
 case 'age':age=n+1;save.age=age;keep();explore();break
 case 'ding':tone(480);break
 case 'map':mapOpen=!mapOpen;explore();view.scrollIntoView();break
 case 'tab':show(n);focusView();break
 case 'clock':clock(b);break
 case 'gps':gps(b);break
 case 'wire':wire(n);break
 case 'see':{let seen=save.seen||[];save.seen=seen.includes(n)?seen.filter(x=>x!==n):[...seen,n];keep();bingo();break}
 case 'cab':$('result').textContent=['Two carry 20. Three people are still waiting.','Yes! Ten, ten and three.','That works, but can you use fewer?'][n-2];break
 case 'reset':clearInterval(timer);if(rail){save.seen=[];keep();bingo()}else memory();break
 case 'flip':flip(n);break
 }
}
window.addEventListener('pagehide',resetWatch)
document.addEventListener('visibilitychange',()=>{if(document.hidden&&watch!==null)stopGPS()})
show(0)
if('serviceWorker' in navigator){
 navigator.serviceWorker.register('./offline.js').then(()=>navigator.serviceWorker.ready).then(()=>$('offline').textContent='Both guides saved · bookmark this page for offline use').catch(()=>{})
}
