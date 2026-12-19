// The light over Little Wick. Uses Poo Catcher's input, timing and pause controls.
const daylight = new URLSearchParams(location.search).get('mode') === 'sun';
const sunGoal=30;
let bestLight=0, held=0;
function sunMenu(){
  document.body.classList.add('day');
  document.title='Sun Stealer · Poo Catcher';
  try {bestLight=Number(localStorage.getItem('phoenix.sun.best'))||0} catch {}
  document.querySelector('#startScreen .screen-emoji').outerHTML='<img width="108" height="99" alt="" src="phoenix-boat.webp">';
  document.querySelector('#startScreen .screen-title').textContent='Sun Stealer';
  document.querySelector('#startScreen .screen-sub').innerHTML='The Sun Stealer has left Little Wick in the dark!<br>Slide the Sky Geese under the sunlight to bring back the morning.<br><br>Catch <b>30 rays</b> before you miss 8. Big suns give 3 rays. Use a finger, mouse or arrow keys.';
  byId('startLeaderboard').outerHTML='<p id="personal"></p>';
  byId('personal').textContent=bestLight?'Best sunrise on this device · '+bestLight.toFixed(1)+'s':'';
  byId('switchMode').textContent='Back to Poo Catcher';
  byId('switchMode').href='poo_catcher.html';
  byId('gameoverLeaderboard').remove();
  document.querySelectorAll('.hud-label').forEach((e,i)=>e.textContent=['Rays','Time','Speed','Missed'][i]);
}
function sunHUD(){
  byId('scoreVal').textContent=score+'/30';
  byId('timerVal').textContent=elapsed.toFixed(1)+'s';
  byId('speedVal').textContent=speed.toFixed(1)+'×';
  byId('missCount').textContent=missed+'/8';
}
function sunEnd(){
  gameRunning=false;held=0;
  byId('pauseBtn').style.display='none';
  const won=score>=sunGoal;
  if(won&&(!bestLight||elapsed<bestLight)){
    bestLight=elapsed;
    try{localStorage.setItem('phoenix.sun.best',String(elapsed))}catch{}
  }
  document.querySelector('#gameoverScreen .screen-emoji').textContent=won?'☀':'☾';
  document.querySelector('#gameoverScreen .screen-title').textContent=won?'Morning in Little Wick!':'One more flight?';
  byId('gameoverMsg').textContent=won?'You lit the harbour in '+elapsed.toFixed(1)+' seconds.':'You caught '+score+' of 30 rays. Look out for the big suns!';
  byId('gameoverTime').textContent=bestLight?'Best sunrise · '+bestLight.toFixed(1)+'s':'';
  byId('personal').textContent=byId('gameoverTime').textContent;
  show('gameoverScreen');byId('gameoverScreen').scrollTop=0;
}
function flightSize(){
  bucketW=Math.min(W*.31,200);bucketH=bucketW*.32;
}
function flightTop(){return H-Math.max(65,bucketH+32)}
function updateSun(dt){
  elapsed+=dt;flightSize();
  if(held) inputX=clamp(bucketX+held*W*dt*1.15,0,W);
  bucketX+=(clamp(inputX,bucketW/2,W-bucketW/2)-bucketX)*(held?1:1-Math.exp(-23*dt));
  speed=1+score*.029;
  spawnTimer-=dt;
  if(spawnTimer<=0){
    const big=(catchCount++%6===4);
    const r=big?23:14;
    poos.push({x:r+Math.random()*(W-2*r),y:-r,r,big,vy:(H-50)*speed/3.6});
    spawnTimer=1.12-score*.014;
  }
  for(let i=poos.length-1;i>=0;i--){
    const p=poos[i];p.y+=p.vy*dt;
    if(p.y+p.r>=flightTop() && p.y-p.r<=flightTop()+bucketH && Math.abs(p.x-bucketX)<=bucketW/2+p.r*.6){
      spawnParticles(p.x,p.y);score=Math.min(sunGoal,score+(p.big?3:1));poos.splice(i,1);
    } else if(p.y-p.r>H){missed++;poos.splice(i,1);flashMiss()}
    if(score===sunGoal||missed===8){sunHUD();sunEnd();return}
  }
  for(const p of particles){p.x+=p.vx*dt;p.y+=p.vy*dt;p.life-=dt*2}
  particles=particles.filter(p=>p.life>0);
  sunHUD();
}
function circle(x,y,r,fill){
  ctx.fillStyle=fill;ctx.beginPath();ctx.arc(x,y,r,0,2*Math.PI);ctx.fill()
}
function goose(x,y,k,phase){
  ctx.save();ctx.translate(x,y);ctx.scale(k,k);
  const lift=15+6*Math.sin(phase+elapsed*6);
  ctx.fillStyle='#8bcde6';
  ctx.beginPath();ctx.moveTo(-5,4);ctx.quadraticCurveTo(-11,-11,-30,-lift);ctx.quadraticCurveTo(-22,6,0,9);ctx.quadraticCurveTo(22,6,30,-lift);ctx.quadraticCurveTo(11,-11,5,4);ctx.fill();
  ctx.strokeStyle='#fff9dc';ctx.lineWidth=2.8;ctx.stroke();
  ctx.strokeStyle='#b6eafa';ctx.lineWidth=1.6;
  for(const side of [-1,1])for(let j=1;j<4;j++){
    ctx.beginPath();ctx.moveTo(side*(j*5),5);ctx.lineTo(side*(j*5+7),-lift*j/5);ctx.stroke()
  }
  ctx.fillStyle='white';ctx.beginPath();ctx.ellipse(0,4,5,10,0,0,Math.PI*2);ctx.fill();
  circle(0,-5,6,'#fff9ee');circle(-2.6,-6,1,'#152844');circle(2.6,-6,1,'#152844');
  ctx.fillStyle='#ff9e35';ctx.beginPath();ctx.moveTo(-4,-3);ctx.lineTo(4,-3);ctx.lineTo(0,2);ctx.fill();ctx.restore()
}
function sunSky(){
  const f=score/sunGoal,base=H*.79;
  const sky=ctx.createLinearGradient(0,0,0,H);
  sky.addColorStop(0,'#040d29');sky.addColorStop(.55,'#194470');sky.addColorStop(.8,'#d37878');sky.addColorStop(1,'#124359');
  ctx.fillStyle=sky;ctx.fillRect(0,0,W,H);
  ctx.globalAlpha=1-f;
  for(let j=1;j<85;j++)circle((j*137.53)%W,(j*j*7.3)%(H*.63),j%3*.5+.35,'#fffbea');
  ctx.globalAlpha=f;
  const light=ctx.createLinearGradient(0,0,0,base);
  light.addColorStop(0,'#113e70');light.addColorStop(.43,'#509ace');light.addColorStop(1,'#ffda8a');
  ctx.fillStyle=light;ctx.fillRect(0,0,W,base);
  circle(W*.72,base-H*.24*f,Math.min(W,H)*.105,'#fff1ab');ctx.globalAlpha=1;
  for(let j=0;j<2;j++){
    ctx.fillStyle=j?'#163854':'#38547a';ctx.beginPath();ctx.moveTo(0,base);
    for(let x=0;x<=W+5;x+=5)ctx.lineTo(x,base-H*(.043+.035*Math.sin(x/60+2*j)+.045*Math.cos(x/103+j)+.05*(1-j)));
    ctx.lineTo(W,base);ctx.fill()
  }
  for(let i=0;i<30;i++){
    const x=i*W/30,w=W/30,h=H*(.012+.04*((i*7)%11)/11);
    ctx.fillStyle='#102941';ctx.fillRect(x,base-h,w+1,h+1);
    ctx.beginPath();ctx.moveTo(x,base-h);ctx.lineTo(x+w*.5,base-h-7);ctx.lineTo(x+w,base-h);ctx.fill();
    ctx.fillStyle=(i*13)%30<score?'#ffde83':'#25425b';ctx.fillRect(x+w*.35,base-h*.8,Math.max(3,w*.25),h*.55)
  }
  ctx.fillStyle='#103656';ctx.fillRect(0,base,W,H-base);
  for(let j=0;j<55;j++){
    ctx.fillStyle=j%4?'#67c9e14a':'#ffda8d85';ctx.fillRect((j*137.8)%W+Math.sin(j+elapsed)*6,base+(j*17.9)%(H-base),W*.055,1.6)
  }
}
function drawSun(){
  sunSky();
  for(const p of poos){
    ctx.save();ctx.translate(p.x,p.y);ctx.rotate(elapsed*.65);ctx.strokeStyle='#fff7b6';ctx.lineWidth=3;
    ctx.shadowColor='#ffc02e';ctx.shadowBlur=12;
    for(let j=0;j<10;j++){
      ctx.rotate(Math.PI/5);ctx.beginPath();ctx.moveTo(0,p.r*.87);ctx.lineTo(0,p.r*1.23);ctx.stroke()
    }
    circle(0,0,p.r*.75,'#ffa621');ctx.stroke();ctx.restore();
    if(p.big){ctx.fillStyle='#522600';ctx.font='bold 17px system-ui';ctx.textAlign='center';ctx.fillText('+3',p.x,p.y+6)}
  }
  for(const p of particles)circle(p.x,p.y,p.size*p.life,'#ffec91');
  const y=flightTop();
  for(const s of [-1,1])goose(bucketX+s*bucketW*.337,y+bucketH*.65,bucketW/180,s);
  goose(bucketX,y+bucketH*.38,bucketW/150,0);
}
document.addEventListener('keydown',e=>{
  if(!daylight||!gameRunning||paused||!['ArrowLeft','ArrowRight'].includes(e.key))return;
  e.preventDefault();held=e.key==='ArrowLeft'?-1:1
});
document.addEventListener('keyup',e=>{if(e.key==='ArrowLeft'||e.key==='ArrowRight')held=0});
window.addEventListener('blur',()=>{held=0});
if(daylight){
  let oldWidth=innerWidth,oldHeight=innerHeight;
  window.addEventListener('resize',()=>{
    const dx=innerWidth/oldWidth,dy=innerHeight/oldHeight;
    if(gameRunning){
      for(const p of poos){p.x*=dx;p.y*=dy;p.vy*=dy}
      bucketX*=dx;inputX*=dx;flightSize()
    }
    oldWidth=innerWidth;oldHeight=innerHeight
  });
}
