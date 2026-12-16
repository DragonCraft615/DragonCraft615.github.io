// Each stop uses coordinates in the measured reference frame, then magnification.
const routes={
1:[540,313,16,
 [292,129,1.28,'The edge of a cavity','The blue sky above this ridge is a hollow carved by stars outside the frame. The glowing edge is where their ultraviolet radiation meets the cloud.','Photons above 13.6 eV can ionise hydrogen. The heated gas expands into the cavity, continually exposing fresh material.'],
 [105,94,2.55,'The last rock standing','That little summit on the left is gas. A dense knot resists erosion while its surroundings evaporate, protecting a column in its shadow.','Competing clocks decide the outcome. If gravity can collapse the knot before radiation strips it away, a new star may form.'],
 [244,116,2.3,'A star on the skyline','See the rays cutting across the crest? They belong to the telescope. A point of light has just drawn a diagram of Webb’s optics.','Diffraction at the hexagonal mirror segments creates six prominent spikes. Secondary mirror supports contribute fainter horizontal rays. The apparent position alone cannot put the star on the ridge.'],
 [329,170,1.45,'A nursery under the ridge','Look below the bright rim. Infrared light escapes through dust more readily than visible light, revealing pinpricks inside and behind the cloud.','Dust extinction usually declines towards longer infrared wavelengths. To tell a newborn star from a background interloper, astronomers compare its brightness across filters.']],
11:[700,435,180,
 [321,252,1.7,'Inside Gum 31','Welcome to a bubble in the Milky Way. Hot young stars have excavated this blue cavity. On Roman’s scale, Webb’s towering cliffs occupy a tiny stretch of its rim.','This mosaic combines multiple pointings. Its stepped black border marks the limits of the detectors. The full frame covers about 84 arcminutes.'],
 [338,309,6,'A scalloped shore','Follow the curve of the bright wall. Where gas piles up along the edge, our line of sight can pass through a long stretch of luminous material.','In an optically thin shell the path through the limb is longer than through its centre. Brightness alone can therefore mislead you about density.'],
 [177,266,10,'Silhouettes in infrared','These tangled dark lanes stand out against a crowded field. Even infrared light struggles through the thickest concentrations of dust.','Compare the number and colours of stars seen through the lane with the stars next door. Dust both dims and reddens background light.'],
 [498,140,15,'A tiny island of light','A small orange glow hides in a field thick with stars. Zoom out after this stop and try to find it again. This is why astronomers love wide surveys.','Colour alone cannot tell us whether an object is in the nebula or behind it. Spectra and distance measurements can help separate chance alignments.']],
8:[540,513,11,
 [234,256,1.9,'The engine','That bright pink point is a massive star. Material streaming from its surface at extraordinary speed pushes into the surrounding gas.','Photons transfer momentum to ions in the atmosphere of a hot star. This drives a wind that injects energy into the surrounding cloud.'],
 [147,312,2.15,'A shell seen edge-on','The luminous blue arc is the limb of a three-dimensional bubble. Our view grazes its surface, collecting more light along the way.','A shell of radius R and thickness d has a path length of 2d through the centre. At the inner tangent it is twice the square root of 2Rd − d².'],
 [303,203,2.5,'Clouds in the wind','Dense golden knots hold their ground against the radiation. Look for little tails of material trailing away from the star.','The bright edges face the ionising source. Sheltered gas survives longer on the far side of each clump.'],
 [317,325,1.12,'An off-centre star','Compare the centre of the bubble with the star that powers it. The shell has travelled farther where it met less resistance.','The bubble is about seven light-years wide. Uneven surroundings make a circular outline a poor guide to where the wind began.']],
3:[347,600,8,
 [179,263,1.05,'Eight light-years wide','These columns are cold molecular gas and dust. A flood of ultraviolet light is dismantling them from the outside. Gravity works from within.','Small overdensities shield material behind them. Radiation sculpts the exposed surfaces while the sheltered interiors can remain cold.'],
 [277,122,1.85,'The illuminated crest','Trace the gold rim of the tallest pillar. Sunlight on a mountain would look familiar. Here the surface itself emits and scatters light.','The colours map infrared filters into visible channels. They distinguish different contributions from dust, stars and excited gas.'],
 [301,203,2.2,'A newborn’s outflow','Look for red ripples at the second tip. Young stars can fire jets into their surroundings, sending shocks through molecular gas.','A rotating disc feeds material towards a protostar. Magnetised outflows help carry angular momentum away, allowing more gas to fall in.'],
 [136,201,1.55,'Look through the dust','Count the stars around the shoulder of the pillar. Now open the lab and slide between Hubble and Webb. Watch which points vanish in visible light.','Different filters and observation dates also change the image. Dust obscuration is the main reason so many more stars shine through in Webb’s view.']],
10:[540,551,0,
 [231,210,1.65,'A very local distraction','Start with the bright spiky object. It is a star in our own Milky Way, sitting in front of a field of much more distant galaxies.','Stars are effectively point sources here. Galaxies spread their light over an area, softening the diffraction pattern.'],
 [280,282,1.75,'Four billion years ago','The smooth white light comes from a galaxy near the heart of SMACS 0723. The cluster appears as it was roughly 4.6 billion years ago.','The lens includes galaxies, hot gas and dark matter. Their combined gravity changes the paths taken by light from galaxies farther away.'],
 [326,145,3,'A galaxy bent into an arc','Follow this orange streak just above the cluster core. Gravity has stretched a background image along the curve of the lens.','The lens changes apparent area while preserving surface brightness. An enlarged image can give us more total light from a faint galaxy.'],
 [375,276,2.7,'Another curve in space','Look at the thin, almost vertical arc. Its direction has changed around the cluster. Open the lab to move a galaxy behind a model lens.','Some galaxies appear multiple times. Astronomers compare their spectra and internal details to decide which arcs belong together.']],
9:[320,178,0,[161,88,1.7,'A halo of stars','The bright central bulge extends above and below the disc. Its shape is particularly striking because we see the galaxy nearly edge-on.'],[201,101,2.7,'The dark brim','Dust in the near side of the disc blocks some of the starlight behind it. Trace the gentle curve as the lane approaches the edge.']],
2:[320,298,0,[159,139,2.2,'The photobomber','The bright companion dominates the centre. A much fainter dying star supplied the material that made this glowing nebula.'],[172,89,2.15,'A history in shells','Look for concentric ripples beyond the bright ring. Successive episodes of mass loss have left layers of gas expanding into space.']],
12:[320,180,0,[146,88,2,'A disturbed giant','Fornax A looks smooth at first glance. Faint shells farther out tell a story of smaller galaxies being pulled apart.'],[104,65,3,'A spiral neighbour','Look at NGC 1317 beside the main galaxy. Roman can record the spiral and the diffuse stellar debris around its neighbour in one exposure.']],
13:[320,180,0,[124,145,3,'A splash of colour','A tiny patch of nebulosity interrupts this sea of stars. Compare it with the region immediately above it.'],[180,74,2.5,'Counting stars','Try picking out individual points. Stars can blend together on the detector. Astronomers model how the instrument spreads each point of light to estimate their separate brightnesses.']],
14:[320,180,0,[163,88,2.2,'A luminous heart','Young hot stars illuminate the core of the Orion Nebula. Their ultraviolet radiation strips electrons from hydrogen.'],[110,113,2.6,'A curtain of dust','Follow the dark edge crossing the glow. Dust between us and the bright gas can make a thick cloud look like a gap.']]
}
const missions={1:'Find the narrow pillar standing left of the ridge.',11:'Hunt for a dark lane outside the blue cavity.',8:'Find the star that blew the bubble.',3:'Spot a shock near the head of the second pillar.',10:'Find an orange arc above the cluster core.'}
const root=$('#scope'),stage=$('#stage'),plane=$('#plane'),baseImage=$('#baseImage'),tileBox=$('#tiles'),marks=$('#marks'),lab=$('#lab')
const clamp=(v,a,b)=>Math.max(a,Math.min(v,b))
let id,route,stops,stop=-1,cam=[.5,.5,1],playing=false,frame,clock,voice=false,audio,volume,seen={}
try{seen=JSON.parse(localStorage.evanLog||'{}')}catch{}
const saved=()=>{try{localStorage.evanLog=JSON.stringify(seen)}catch{}}

const dimensions=()=>{
 const w=stage.clientWidth,h=stage.clientHeight,r=route[0]/route[1],fit=Math.min(w/r,h)
 return [w,h,fit*r,fit]
}
const tileRoot='https://stsci-opo.org/STScI-01M8T3MQVVB82KNJ2RBHKEM0ND/manifest_files/'
// The canvas stays viewport-sized even when the mosaic is 45,680 pixels wide.
// Store decoded tiles in image coordinates, so camera motion never needs the network.
const surface=document.createElement('canvas'),ctx=surface.getContext('2d')
surface.style.cssText='position:absolute;inset:0;width:100%;height:100%;pointer-events:none'
surface.setAttribute('aria-hidden','true')
tileBox.append(surface)
const cache=new Map(), failures=new Map()
let wanted=new Set(),pending=[],inflight=0,drawFrame=0,lastRequest=0,settle
function schedule(){
 if(!drawFrame)drawFrame=requestAnimationFrame(()=>{drawFrame=0;if(root.open)paint()})
}
baseImage.onload=schedule
function pump(){
 while(pending.length&&inflight<6){
  const t=pending.shift()
  if(cache.has(t.key))continue
  cache.set(t.key,t)
  inflight++
  const img=new Image()
  img.referrerPolicy='no-referrer'
  img.decoding='async'
  img.onload=async()=>{
   try{await img.decode()}catch{}
   inflight--
   if(cache.get(t.key)===t){
    t.img=img;t.ready=performance.now()
    schedule()
   }
   pump()
  }
  img.onerror=()=>{
   inflight--
   if(cache.get(t.key)===t){
    cache.delete(t.key)
    failures.set(t.key,performance.now()+12000)
    schedule()
   }
   pump()
  }
  img.src=tileRoot+t.key+'.jpg'
 }
}
function requestTiles(w,h,X,Y,W,H,l,now){
 const step=2**(16-l),size=256*step,unit=size*W/45680
 pending=[];wanted.clear()
 if(l===11)return // atlas.webp already covers the complete level
 for(let j=Math.max(0,Math.floor(-Y/unit));j<Math.min(Math.ceil((h-Y)/unit),Math.ceil(28406/size));j++){
  for(let i=Math.max(0,Math.floor(-X/unit));i<Math.min(Math.ceil((w-X)/unit),Math.ceil(45680/size));i++){
   const key=l+'/'+i+'_'+j
   wanted.add(key)
   if(cache.has(key)||failures.get(key)>now)continue
   const distance=Math.hypot(X+(i+.5)*unit-w/2,Y+(j+.5)*unit-h/2)
   pending.push({key,l,i,j,size,step,distance})
  }
 }
 pending.sort((a,b)=>a.distance-b.distance)
 pump()
}
function mosaic(w,h,X,Y,W,H){
 const now=performance.now(),d=Math.min(2,devicePixelRatio,Math.sqrt(3600000/(w*h)))
 const cw=Math.round(w*d),ch=Math.round(h*d)
 if(surface.width!==cw||surface.height!==ch){surface.width=cw;surface.height=ch}
 ctx.setTransform(cw/w,0,0,ch/h,0,0)
 ctx.clearRect(0,0,w,h)
 if(baseImage.complete&&baseImage.naturalWidth)ctx.drawImage(baseImage,X,Y,W,H)
 const level=clamp(16+Math.ceil(Math.log2(W*d/45680)),11,16)
 if(now-lastRequest>=100){
  lastRequest=now
  requestTiles(w,h,X,Y,W,H,level,now)
 }else if(!settle){
  settle=setTimeout(()=>{settle=0;schedule()},110)
 }
 // Coarse layers remain visible beneath incoming detail. DZI provides a
 // one-pixel overlap at internal edges, including the left and top offsets.
 const visible=[]
 for(const t of cache.values()){
  if(!t.img||t.l>level+1)continue
  const x=X+t.i*t.size*W/45680,y=Y+t.j*t.size*H/28406
  if(x>=w||y>=h||x+t.size*W/45680<=0||y+t.size*H/28406<=0)continue
  t.used=now;visible.push(t)
 }
 // Give neighbours time to arrive so we can dissolve a whole level at once.
 // A single slow tile can delay new detail by at most 650 ms.
 const complete=[...wanted].every(key=>cache.get(key)?.img)
 for(const t of visible.sort((a,b)=>a.l-b.l)){
  const sx=t.step*W/45680,sy=t.step*H/28406
  const x=X+(t.i*256-(t.i?1:0))*sx,y=Y+(t.j*256-(t.j?1:0))*sy
  if(!t.fade){
   if(t.l===level&&!complete&&now-t.ready<650){schedule();continue}
   t.fade=now
  }
  ctx.globalAlpha=clamp((now-t.fade)/300,0,1)
  ctx.drawImage(t.img,x,y,t.img.naturalWidth*sx,t.img.naturalHeight*sy)
  if(ctx.globalAlpha<1)schedule()
 }
 ctx.globalAlpha=1
 if(cache.size>144){
  const idle=[...cache.values()].filter(t=>t.img&&t.used!==now).sort((a,b)=>(a.used||0)-(b.used||0))
  for(const t of idle){if(cache.size<=144)break;cache.delete(t.key)}
 }
}
function paint(){
 const [w,h,a,b]=dimensions(),W=a*cam[2],H=b*cam[2]
 const X=w/2-W*cam[0],Y=h/2-H*cam[1]
 if(id===11){
  Object.assign(plane.style,{width:'100%',height:'100%',left:'0',top:'0'})
  mosaic(w,h,X,Y,W,H)
  stops.forEach(([x,y],i)=>{
   const m=marks.children[i]
   m.style.left=X+x*W/route[0]+'px';m.style.top=Y+y*H/route[1]+'px'
  })
 }else{
  Object.assign(plane.style,{width:W+'px',height:H+'px',left:X+'px',top:Y+'px'})
 }
 const r=$('#region')
 Object.assign(r.style,{left:100*clamp(-X/W,0,1)+'%',top:100*clamp(-Y/H,0,1)+'%',width:100*(Math.min(w,X+W)-Math.max(0,X))/W+'%',height:100*(Math.min(h,Y+H)-Math.max(0,Y))/H+'%'})
 $('#power').textContent=cam[2].toFixed(1)+'×'
 const span=route[2]||({10:2.4})[id]
 $('#scale').textContent=span?'≈ '+(span*80/W).toPrecision(2)+(route[2]?' ly':'′'):''
 $('#scale').hidden=!span
}
function fly(target,finish){
 cancelAnimationFrame(frame)
 const start=cam.slice(),t0=performance.now(),ms=matchMedia('(prefers-reduced-motion: reduce)').matches?0:playing?2900:950
 function tick(t){
 const u=ms?clamp((t-t0)/ms,0,1):1,k=u*u*(3-2*u)
 cam=start.map((v,i)=>i===2?Math.exp(Math.log(v)*(1-k)+Math.log(target[i])*k):v+(target[i]-v)*k)
 paint()
 if(u<1)frame=requestAnimationFrame(tick)
 else if(finish)finish()
 }
 frame=requestAnimationFrame(tick)
}
function muteSpeech(){if(voice)window.speechSynthesis?.cancel()}
function speak(){
 if(!voice||stop<0)return
 muteSpeech()
 const u=new SpeechSynthesisUtterance(stops[stop][3]+'. '+stops[stop][4])
 u.lang='en-GB';u.rate=.96
 speechSynthesis.speak(u)
}
function halt(){
 clearTimeout(clock);paused=false;playing=false;muteSpeech()
 $('#play').textContent=stop===stops.length-1?'Replay':'Play'
 $('#progress').classList.remove('run')
}
const labels={
1:['Ionisation front','Dense pillar','Diffraction spikes','Dusty interior'],
11:['Gum 31','Bubble rim','Dust lanes','Orange glow'],
3:['Molecular cloud','Bright rim','Shock front','Dust and stars'],
8:['Central star','Limb brightening','Dense knots','Bubble centre'],
10:['Foreground star','Cluster core','Lensed arc','Tangential arc'],
9:['Stellar bulge','Dust lane'],2:['Binary system','Outer shells'],12:['Fornax A','NGC 1317'],13:['Nebulosity','Star field'],14:['Bright core','Dust lane']}
function focusStop(n,auto=false){
 halt()
 if(n>=stops.length){overview();return}
 stop=(n+stops.length)%stops.length;playing=auto
 const [x,y,z,title,body]=stops[stop]
 if(!matchMedia('(prefers-reduced-motion: reduce)').matches){
  $('#story').animate([{opacity:.1,transform:'translateY(6px)'},{opacity:1,transform:'none'}],{duration:auto?1400:550,easing:'ease-out'})
 }
 $('#where').textContent=pad(stop+1)+' / '+pad(stops.length)+'   •   '+active[3]
 $('#topic').textContent=title;$('#story').textContent=body
 $('#play').textContent=auto?'Pause':'Play'
 $('#forward').textContent=stop===stops.length-1?'↺':'→'
 ;[...marks.children].forEach((m,i)=>{m.classList.remove('arrived');m.classList.toggle('chosen',i===stop)})
 const [w,h,a,b]=dimensions()
 const scale=Math.min(id===11?80:7,z*Math.max(1,Math.min(2.7,Math.max(w/a,h/b))))
 fly([x/route[0],y/route[1],scale],()=>{
  if(stop!==n&&n>=0)return
  seen[id+'-'+stop]=true;saved()
  marks.children[stop]?.classList.add('arrived')
  if(voice)speak()
 })
 if(auto){
 $('#progress').offsetWidth
 $('#progress').classList.add('run')
 const advance=()=>{if(voice&&speechSynthesis.speaking){clock=setTimeout(advance,500);return}
 if(stop+1===stops.length){halt();return}
 focusStop(stop+1,true)}
 clock=setTimeout(advance,16500)
 }
}
function overview(){
 halt();stop=-1
 $('#where').textContent=active[1]+'  /  '+active[2]
 $('#topic').textContent=active[3]
 $('#story').textContent=(missions[id]||active[4])+' Tap a marker or press Play.'
 $('#forward').textContent='→'
 $('#play').textContent='Play'
 for(const m of marks.children)m.classList.remove('chosen','arrived')
 fly([.5,.5,1])
}
function openView(auto=false){
 id=active[0];route=routes[id];stops=route.slice(3);cam=[.5,.5,1];stop=-1
 baseImage.src=$('#mini').src=id===11?'atlas.webp':id+'.webp'
 baseImage.alt=active[3]
 $('#resolution').textContent=id===11?'Roman  /  1.30 Gpx  ·  STScI tiles':active[1]+'  /  '+active[2]
 $('#object').textContent=active[3]
 $('#map').style.aspectRatio=route[0]+'/'+route[1]
 tileBox.style.display=id===11?'block':'none'
 baseImage.style.opacity=id===11?'0':'1'
 marks.replaceChildren()
 stops.forEach(([x,y,z,title],i)=>{
 const m=document.createElement('button')
 m.style.left=x/route[0]*100+'%';m.style.top=y/route[1]*100+'%'
 m.setAttribute('aria-label',title);m.title=title;m.textContent=i+1
 const caption=document.createElement('span')
 caption.textContent=labels[id][i]
 m.append(caption)
 m.onclick=()=>focusStop(i)
 marks.append(m)
 })
 root.showModal();paint();overview()
 if(auto===true)focusStop(0,true);$('#play').focus({preventScroll:true})
}
const pointers=new Map()
const gap=()=>{let [a,b]=pointers.values();return Math.hypot(a.x-b.x,a.y-b.y)}
function manual(){halt();cancelAnimationFrame(frame)}
function magnify(f,x=stage.clientWidth/2,y=stage.clientHeight/2,dx=0,dy=0){
 manual()
 const [w,h,a,b]=dimensions(),z=cam[2],next=clamp(z*f,1,id===11?Math.max(100,45680/a):9)
 // Keep the same image point under the moving midpoint of the fingers.
 const cx=cam[0]+((x-dx-w/2)/z-(x-w/2)/next)/a
 const cy=cam[1]+((y-dy-h/2)/z-(y-h/2)/next)/b
 const bound=(v,size)=>{const margin=Math.min(.5,size/(2*next));return clamp(v,margin,1-margin)}
 cam=[bound(cx,w/a),bound(cy,h/b),next]
 schedule()
}
stage.onpointerdown=e=>{
 if(pointers.size>=2)return
 if(e.target.closest('button'))return
 manual();stage.setPointerCapture(e.pointerId)
 pointers.set(e.pointerId,{x:e.clientX,y:e.clientY})
}
stage.onpointermove=e=>{
 const p=pointers.get(e.pointerId);if(!p)return
 const old=pointers.size===2?gap():0
 const dx=e.clientX-p.x,dy=e.clientY-p.y
 p.x=e.clientX;p.y=e.clientY
 if(old){
 const [a,b]=pointers.values(),r=stage.getBoundingClientRect()
 magnify(gap()/old,(a.x+b.x)/2-r.left,(a.y+b.y)/2-r.top,dx/2,dy/2)
 }else{
 const [,,a,b]=dimensions()
 cam[0]=clamp(cam[0]-dx/a/cam[2],0,1);cam[1]=clamp(cam[1]-dy/b/cam[2],0,1)
 schedule()
 }
}
stage.addEventListener('gesturestart',e=>e.preventDefault(),{passive:false})
stage.onlostpointercapture=stage.onpointerup=stage.onpointercancel=e=>pointers.delete(e.pointerId)
stage.onwheel=e=>{e.preventDefault();const r=stage.getBoundingClientRect();magnify(Math.exp(-e.deltaY*.002),e.clientX-r.left,e.clientY-r.top)}
$('#map').onclick=e=>{
 manual();const r=e.currentTarget.getBoundingClientRect()
 cam=[(e.clientX-r.left)/r.width,(e.clientY-r.top)/r.height,Math.max(cam[2],2)];paint()
}
$('#plus').onclick=()=>magnify(1.6)
$('#minus').onclick=()=>magnify(.625)
$('#power').onclick=overview
$('#back').onclick=()=>focusStop(stop<0?stops.length-1:stop-1)
$('#forward').onclick=()=>focusStop(stop+1)
let paused=false
$('#play').onclick=()=>{
 if(playing){manual();paused=true;$('#play').textContent='Resume'}
 else{focusStop(stop<0||(!paused&&stop===stops.length-1)?0:stop,true);paused=false}
}
$('#clean').onclick=()=>{root.classList.toggle('clean');requestAnimationFrame(paint)}
$('#voice').disabled=!window.speechSynthesis
$('#voice').onclick=e=>{
 if(voice)muteSpeech()
 voice=!voice;e.currentTarget.setAttribute('aria-pressed',voice)
 if(voice)speak()
}
function music(on){
 if(on&&!audio){
 audio=new (window.AudioContext||window.webkitAudioContext)()
 volume=audio.createGain();volume.gain.value=0;volume.connect(audio.destination)
 ;[110,164.81,220.2,277.18,329.63,493.88].forEach((freq,i)=>{
 const o=audio.createOscillator(),g=audio.createGain(),l=audio.createOscillator(),depth=audio.createGain()
 o.frequency.value=freq;g.gain.value=.026/(i+1);l.frequency.value=.025+i*.009;depth.gain.value=g.gain.value*.9
 l.connect(depth).connect(g.gain);o.connect(g).connect(volume);o.start();l.start()
 })
 }
 if(on)audio.resume()
 if(volume)volume.gain.setTargetAtTime(on?.85:0,audio.currentTime,.35)
 $('#music').setAttribute('aria-pressed',on)
}
$('#music').onclick=e=>music(e.currentTarget.getAttribute('aria-pressed')!=='true')
root.onclose=()=>{manual();pointers.clear();music(false);root.classList.remove('clean');pending=[];wanted.clear();cache.clear();failures.clear();clearTimeout(settle);settle=0}
window.addEventListener('resize',()=>{if(root.open)paint()})
document.addEventListener('visibilitychange',()=>{if(document.hidden&&root.open){halt();music(false)}})
root.onkeydown=e=>{
 if(e.target.tagName==='INPUT')return
 const action={ArrowLeft:'back',ArrowRight:'forward','+':'plus','-':'minus','0':'power'}
 if(action[e.key]){e.preventDefault();$('#'+action[e.key]).click()}
}
function panel(name,content){
 $('#labBody').innerHTML='<div class="label">Axi’s observatory</div><h2>'+name+'</h2>'+content
 lab.showModal();lab.scrollTop=0
}
lab.onclose=()=>{$('#labBody').replaceChildren()}
function record(){
 const count=Object.keys(seen).filter(x=>seen[x]).length
 panel('Observation log','<p>'+count+' / 30 stops visited on this device.</p>'+photos.map(p=>'<button class="record" data-photo="'+p[0]+'">'+p[3]+'<span>'+routes[p[0]].slice(3).map((s,i)=>seen[p[0]+'-'+i]?'●':'○').join(' ')+'</span></button>').join('')+'<p>'+(count===30?'All thirty. Evan, you’ve earned a night off. Unfortunately, that’s when the stars come out.':'Choose a destination to continue exploring. Progress stays in this browser.')+'</p>')
 document.querySelectorAll('.record').forEach(b=>b.onclick=()=>{
 lab.close();tabs[0].click();show(photos.findIndex(p=>p[0]===+b.dataset.photo));openView()
 const next=stops.findIndex((_,i)=>!seen[id+'-'+i])
 if(next>0)focusStop(next)
 })
}
$('#log').onclick=record
const maths={
 1:['Will the cloud collapse?','t ≈ √(3π / 32Gρ)','A uniform sphere falling under gravity alone collapses faster at higher density. Try increasing the density a hundredfold. Pressure, rotation and magnetic fields complicate real clouds.','Particles per cm³',2,7,4,v=>Math.round(Math.sqrt(3*Math.PI/(32*6.6743e-11*10**v*1e6*2.33*1.6736e-27))/31557600).toLocaleString('en-GB')+' years at '+(10**v).toLocaleString('en-GB')+' particles/cm³. Assumed mean mass 2.33 hydrogen atoms.'],
 11:['How wide is the view?','L ≈ d × θ','For small angles, width is distance times angle in radians. Roman’s frame spans about 84 arcminutes. Change the angle to see how much fits at 7,500 light-years.','Field width in arcminutes',1,84,84,v=>v+'′ covers '+(7500*v*Math.PI/10800).toFixed(1)+' light-years.'],
 8:['Why the bright edge?','Lᵣᵢₘ / L₀ = √(2R/d − 1)','Assume a transparent, uniformly glowing hollow sphere. A thinner wall makes the rim stand out more sharply.','Shell thickness as % of radius',1,90,10,v=>v+'% thick → rim is '+Math.sqrt(200/v-1).toFixed(1)+'× as bright as the centre.'],
 3:['Which light gets through?','I / I₀ = exp(−τ)','Try changing the visible optical depth. For illustration, assume the infrared optical depth is one fifth as large. Real dust varies with wavelength.','Visible optical depth',0,10,4,v=>'τ = '+v+' → '+(100*Math.exp(-v)).toFixed(2)+'% visible and '+(100*Math.exp(-v/5)).toFixed(1)+'% infrared transmitted.']
}
function lens(){
 return '<h3>Bend a galaxy</h3><p>Slide the source behind a point mass. Bring it to zero offset to make an Einstein ring. The actual cluster has a much more complex mass distribution.</p><canvas width="500" height="280" id="lens"></canvas><label>Source offset<input type="range" min="-100" max="100" value="32" id="offset"></label><label>Relative lens mass<input type="range" min="10" max="200" value="100" id="mass"></label><output id="answer"></output><p>α = 4GM / (bc²). A ray passing closer to mass M has a smaller impact parameter b and bends farther. The ring radius scales with √M at fixed distances.</p>'
}
function drawLens(){
 const c=$('#lens').getContext('2d'),im=c.createImageData(500,280),m=4900*$('#mass').value/100,d=+$('#offset').value
 for(let y=-140,i=0;y<140;y++)for(let x=-250;x<250;x++,i+=4){
 const r=x*x+y*y+.01,f=1-m/r,a=x*f-d,b=y*f
 const src=Math.exp(-(a*a+b*b)/170),core=Math.exp(-r/540)
 im.data[i]=5+255*src+160*core;im.data[i+1]=9+161*src+172*core;im.data[i+2]=18+65*src+240*core;im.data[i+3]=255
 }
 c.putImageData(im,0,0)
 $('#answer').textContent='Mass '+(+$('#mass').value/100).toFixed(2)+'×   ·   Offset '+d+' px   ·   Ring radius '+Math.sqrt(m).toFixed(1)+' px'
}
function science(){
 manual()
 const a=maths[id],point=stops[Math.max(0,stop)]
 let content='<p>'+ (point[5]||active[6])+'</p>'
 if(id===3)content+='<div class="pair"><i></i></div><label>Hubble visible ↔ Webb infrared<input id="reveal" type="range" value="50"></label><small>NASA, ESA, CSA, STScI, Hubble Heritage Project · J. DePasquale, A. Koekemoer, A. Pagan · Matched frames, approximate alignment.</small>'
 if(id===10)content+=lens()
 if(a)content+='<h3>'+a[0]+'</h3><strong>'+a[1]+'</strong><p>'+a[2]+'</p><label>'+a[3]+'<input id="variable" type="range" min="'+a[4]+'" max="'+a[5]+'" value="'+a[6]+'"></label><output id="answer"></output>'
 if(id===1)content+='<h3>Listen to the cliffs</h3><p>NASA mapped the image to sound, scanning from left to right. Listen for changes in pitch as the ridge rises and falls.</p><audio controls preload="none" src="cliffs.mp3"></audio><small>NASA, ESA, CSA, STScI · K. Arcand, M. Russo, A. Santaguida, Q. Hart, C. Blome, C. Malec</small>'
 content+='<h3>Give me some perspective</h3><label>Trip distance in light-years<input id="distance" type="number" min="0" max="100000000000" value="'+({1:7500,11:7500,3:6500,8:7100,14:1500,12:65000000}[id]||1)+'"></label><output id="trip"></output><small>At a steady 70 mph, ignoring cosmic expansion, stops and the M25. Change the example distance to try another journey.</small>'
 panel(stop<0?active[3]:point[3],content)
 if(a){const v=$('#variable');v.oninput=()=>$('#answer').textContent=a[7](+v.value);v.oninput()}
 if(id===10){$('#offset').oninput=$('#mass').oninput=drawLens;drawLens()}
 if(id===3)$('#reveal').oninput=e=>$('.pair').style.setProperty('--split',e.target.value+'%')
 if(id===1)$('audio').onplay=()=>music(false)
 const d=$('#distance')
 d.oninput=()=>$('#trip').textContent=d.value&&d.validity.valid?Math.round(+d.value*299792458/(70*.44704)).toLocaleString('en-GB')+' years by car.':'Enter a valid distance.'
 d.oninput()
}
$('#science').onclick=science
$('#tour').onclick=()=>openView(true)
$('#expand').onclick=()=>openView()
