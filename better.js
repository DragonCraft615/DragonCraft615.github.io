const el = id => document.getElementById(id);
const regions = [
  ['Asia','#62e3da','BGD CHN IND IDN IRN JPN NPL PAK PHL KOR THA TUR VNM'],
  ['Africa','#ff9382','EGY ETH GHA KEN NGA RWA ZAF TZA UGA'],
  ['Europe','#a8a2ff','FRA DEU ITA POL ESP SWE GBR'],
  ['Americas','#86dc89','ARG BRA CAN COL MEX PER USA'],
  ['Oceania','#6bc2ff','AUS']
];
el('legend').innerHTML = regions.map(([name,color])=>'<span style="--colour:'+color+'">'+name+'</span>').join('');
const chart=el('chart'), country=el('country'), time=el('time'), play=el('play');
const codes=Object.keys(countries);
for(const c of codes) country.add(new Option(countries[c][0],c));
country.value='BGD';
const gold='#ffcf78';
let timer, width, height, left, bottom;
const x=v=>left+Math.log2(v/500)/7*(width-left-12);
const y=v=>bottom-(v-10)/80*(bottom-18);
const money=n=>'$'+n.toLocaleString('en-GB');
function draw(){
  const index=Number(time.value)-1950, selected=country.value;
  const [name,rows]=countries[selected], [g,l,p]=rows[index];
  el('year').value=time.value;
  el('years').textContent=l.toFixed(1);
  el('income').textContent=money(g);
  el('people').textContent=p>=1000?(p/1000).toFixed(2)+'bn':Number(p.toFixed(1))+'m';
  const delta=l-rows[0][1];
  el('story').textContent=index===0?'Press play. Watch the gold bubble for '+name+'. Where will it end up in 2022?':
    'In '+time.value+', life expectancy in '+name+' was '+(Math.abs(delta)<0.05?'the same as in 1950.':Math.abs(delta).toFixed(1)+' years '+(delta>0?'higher':'lower')+' than in 1950.');
  if(index===72 && selected==='BGD') el('story').textContent='Look at that! Bangladesh reached 74.3 years on less than half the GDP per person the UK had in 1950. Back then, UK life expectancy was 68.6 years.';
  const small=width<500;
  let svg='<g font-family="system-ui" font-size="12" fill="#c3d9e8" stroke="#92cede30">';
  for(let n=10;n<=90;n+=10){
    svg+='<path d="M'+left+' '+y(n)+'H'+(width-12)+'"/><text stroke="none" text-anchor="end" x="'+(left-6)+'" y="'+(y(n)+4)+'">'+n+'</text>';
  }
  for(let j=0;j<=7;j++){
    const v=500*2**j, pos=x(v);
    svg+='<path d="M'+pos+' 18V'+bottom+'"/>';
    if(!small||j%2) svg+='<text stroke="none" text-anchor="middle" x="'+pos+'" y="'+(bottom+19)+'">'+(v<1000?'500':v/1000+'k')+'</text>';
  }
  svg+='</g><text x="'+(left+6)+'" y="'+(small?63:95)+'" font-family="Georgia" font-size="'+(small?54:96)+'" fill="#ffffff30">'+time.value+'</text>';
  const radius=v=>Math.sqrt(v/1427)*Math.min(width*.07,44);
  function bubble(c){
    const [label,data]=countries[c], [a,b,size]=data[index];
    const focus=c===selected, colour=focus?gold:regions.find(r=>r[2].split(' ').includes(c))[1];
    return '<circle data-code="'+c+'" cx="'+x(a)+'" cy="'+y(b)+'" r="'+radius(size)+'" fill="'+colour+'" fill-opacity="'+(focus?1:.66)+'" stroke="'+colour+'" style="cursor:pointer"><title>'+label+' · '+b+' years · '+money(a)+'</title></circle>';
  }
  svg+=codes.filter(c=>c!==selected).sort((a,b)=>countries[b][1][index][2]-countries[a][1][index][2]).map(bubble).join('');
  svg+='<polyline fill="none" stroke="'+gold+'" stroke-width="2.4" points="'+rows.slice(0,index+1).map(([a,b])=>x(a)+','+y(b)).join(' ')+'"/>';
  const ring=radius(p)+4;
  svg+='<circle fill="none" stroke="'+gold+'" stroke-width="1.6" cx="'+x(g)+'" cy="'+y(l)+'" r="'+ring+'"/>'+bubble(selected);
  svg+='<text text-anchor="middle" x="'+Math.max(84,Math.min(width-64,x(g)))+'" y="'+(y(l)-ring<20?y(l)+ring+15:y(l)-ring-6)+'" font-family="system-ui" font-size="13" font-weight="bold" fill="'+gold+'" stroke="#06152b" stroke-width="4" paint-order="stroke" pointer-events="none">'+name+'</text>';
  chart.innerHTML=svg;
}
new ResizeObserver(()=>{
  width=chart.clientWidth;height=chart.clientHeight;left=28;bottom=height-28;draw();
}).observe(chart);
function pause(){clearInterval(timer);timer=null;play.textContent='▶︎ Play'}
play.onclick=()=>{
  if(timer)return pause();
  if(time.value===time.max)time.value=1950;
  play.textContent='Ⅱ Pause';draw();
  timer=setInterval(()=>{time.stepUp();draw();if(time.value===time.max)pause()},220);
};
el('reset').onclick=()=>{pause();time.value=1950;draw()};
time.oninput=()=>{pause();draw()};
country.onchange=draw;
chart.onclick=e=>{if(e.target.dataset.code){country.value=e.target.dataset.code;draw()}};
document.addEventListener('visibilitychange',()=>{if(document.hidden)pause()});

const questions=[
  ['How many adults could read and write in 2024?',1820,12,[48,68,88],88,'Imagine being able to read a letter from a friend for the very first time.'],
  ['How many people had electricity in 2024?',1998,73,[92,82,72],92,'That still leaves about eight people on our deck without electricity.'],
  ['How many newborns would reach their fifth birthday at 2024 rates?',1980,88,[91,96,99],96,'Look at the dark dots. The risk of dying before five fell by more than two thirds.']
];
let answered=0,score=0;
function dots(n,start){
  return Array.from({length:100},(_,i)=>'<i class="'+(i<start?'on':i<n?'extra':'')+'"></i>').join('');
}
function quiz(){
  answered=score=0;el('result').replaceChildren();el('cards').replaceChildren();
  questions.forEach(([q,year,start,options,answer,fact])=>{
    const card=document.createElement('article');
    card.innerHTML='<h3>'+q+'</h3><div class="dots" aria-hidden="true">'+dots(start,start)+'</div><div>'+year+' · '+start+' out of 100</div><p>Guess for 2024</p><div class="choices"></div><p role="status"></p>';
    for(const n of options){
      const btn=document.createElement('button');
      btn.textContent=n;
      btn.onclick=()=>{
        for(const other of card.querySelectorAll('button')){
          other.disabled=true;
          if(Number(other.textContent)===answer)other.className='correct';
        }
        if(n===answer)score++;else btn.className='wrong';
        card.querySelector('.dots').innerHTML=dots(answer,start);
        card.lastElementChild.textContent=(n===answer?'Spot on! ':'')+answer+' in 100. Gold dots show the increase. '+fact;
        if(++answered===questions.length){
          el('result').innerHTML='You got '+score+' out of 3. Try it on a grown-up! <button>Play again</button>';
          el('result').querySelector('button').onclick=()=>{quiz();el('cards').querySelector('button').focus()};
        }
      };
      card.querySelector('.choices').append(btn);
    }
    el('cards').append(card);
  });
}
quiz();
