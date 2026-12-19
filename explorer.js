(() => {
  const topics = [
    ['Life expectancy','years','How long a newborn would live if death rates at each age stayed as they were that year.','UN World Population Prospects (2024)'],
    ['Child survival','%','The chance a newborn would reach age five at that year’s death rates. Calculated as 100% minus the under-five mortality rate.','UN IGME (2025)'],
    ['Electricity access','%','The share of people with access to electricity. This includes people whose power sometimes cuts out.','World Bank'],
    ['Internet use','%','The share of people who used the internet in the previous three months.','International Telecommunication Union via World Bank (2026)'],
    ['Safe drinking water','%','The share of people with a safe water source at home, available when needed and free from key contaminants.','WHO and UNICEF Joint Monitoring Programme (2025)'],
    ['Renewable electricity','%','How much of the electricity generated comes from renewables such as sunlight, wind, moving water and bioenergy.','Ember (2026) and other sources'],
    ['Adult literacy','%','The share of adults who can read and write a simple sentence about their everyday life. Early estimates are less certain and surveys can be years apart.','UNESCO and other sources'],
    ['GDP per person','international $','The value of goods and services produced per person, adjusted for differences in prices. Measured in 2011 international dollars.','Bolt and van Zanden, Maddison Project Database 2023'],
    ['Population','million','Number of people living in each place, in millions. A thousand million is a billion.','UN World Population Prospects (2024)']
  ];
  const get = id => document.getElementById(id);
  const topic=get('topic'), from=get('since'), to=get('until'), slider=get('inspectYear'), svg=get('lines');
  const places=[0,1,2].map(i=>get('place'+i));
  const colors=['#ffcf78','#60e4d4','#ff968a'];
  const name=c=>c==='OWID_WRL'?'World':countries[c][0];
  const range=(a,b)=>Array.from({length:b-a+1},(_,i)=>a+i);
  const series=()=>explorerSeries[topic.value];
  const value=(c,y)=>series().data[c]?.[y-series().start];
  const chosen=()=>places.map(p=>p.value);
  const unit=()=>topics[topic.value][1];
  const num=v=>v.toLocaleString('en-GB',{maximumFractionDigits:2});
  function format(v){
    if(v==null)return 'No data';
    return unit()==='%'?num(v)+'%':topic.value==='7'?'$'+num(v):num(v)+(topic.value==='8'?'m':' yrs');
  }
  topics.forEach(([label],i)=>topic.add(new Option(label,i)));
  function setup(index,selected){
    topic.value=index;
    const {start,end,data,url}=series();
    const [title,u,description,source]=topics[index];
    get('definition').textContent=description;
    get('credit').textContent=source+' · Compiled by Our World in Data.';
    get('original').href=url;
    svg.setAttribute('aria-label',title+' in '+u+'. Use the year slider for values.');
    for(const input of [from,to]){
      input.replaceChildren();
      for(const y of range(start,end))input.add(new Option(y,y));
    }
    from.value=index==2?1998:start;to.value=end;
    const available=['OWID_WRL',...Object.keys(countries)];
    const used=new Set();
    places.forEach((p,i)=>{
      p.replaceChildren();
      if(i)p.add(new Option('None',''));
      for(const c of available)p.add(new Option(name(c)+(data[c]?'':' (no data)'),c));
      const requested=selected[i];
      p.value=available.includes(requested)&&!used.has(requested)?requested:i?'':available[0];
      used.add(p.value);
    });
    refresh(true);
  }
  function refresh(reset=false){
    const ids=chosen();
    places.forEach((p,i)=>{
      for(const o of p.options)o.disabled=!!o.value&&o.value!==ids[i]&&ids.includes(o.value);
    });
    slider.min=from.value;slider.max=to.value;
    if(reset)slider.value=to.value;
    const differences=[];
    for(const c of ids.filter(Boolean)){
      const a=value(c,+from.value),b=value(c,+to.value);
      if(a==null||b==null)continue;
      const change=b-a;
      differences.push({c,a,b,change});
    }
    const best=differences.sort((a,b)=>b.change-a.change)[0];
    let note='Try a different time span to compare places with figures at both ends.';
    if(best){
      const {c,a,b,change}=best;
      note=name(c)+' · '+format(a)+' in '+from.value+' → '+format(b)+' in '+to.value+'. ';
      if(Math.abs(change)>=0.005)note+='That’s '+(change>0?'an increase':'a decrease')+' of '+(unit()==='%'?num(Math.abs(change))+' percentage points':format(Math.abs(change)))+'.';
      else note+='The two figures are the same when rounded.';
    }
    if(differences.length<ids.filter(Boolean).length)note+=' Some places lack a starting or ending figure.';
    get('insight').textContent=note;
    draw();
  }
  let yearAt;
  function draw(){
    const w=svg.clientWidth,h=svg.clientHeight,left=55,right=w-19,bottom=h-32;
    const a=+from.value,b=+to.value,years=range(a,b),ids=chosen(),year=+slider.value;
    const all=ids.filter(Boolean).flatMap(c=>years.map(y=>value(c,y))).filter(v=>v!=null);
    const max=Math.max(1,...all);
    const power=10**Math.floor(Math.log10(max/4));
    const step=[1,2,2.5,5,10].find(n=>n*power>=max/4)*power;
    const top=unit()==='%'?100:step*4;
    const X=y=>left+(right-left)*(y-a)/(b-a),Y=n=>bottom-(bottom-18)*n/top;
    yearAt=px=>Math.round(a+(b-a)*(px-left)/(right-left));
    get('readYear').value=year;
    get('numbers').innerHTML=ids.map(c=>c?'<div>'+name(c)+'<strong>'+format(value(c,year))+'</strong></div>':'<span></span>').join('');
    let s='<g font-family="system-ui" font-size="12" fill="#c6ddec">';
    for(let i=0;i<=4;i++){
      const n=top*i/4,y=Y(n);
      const label=(n>=10000?num(n/1000)+'k':num(n))+(unit()==='%'?'%':'');
      s+='<path d="M'+left+' '+y+'H'+right+'" stroke="#b4e2f039"/><text x="'+(left-8)+'" y="'+(y+4)+'" text-anchor="end">'+label+'</text>';
    }
    const ticks=Math.min(b-a,Math.max(2,Math.floor((right-left)/72)));
    for(let i=0;i<=ticks;i++){
      const y=Math.round(a+i*(b-a)/ticks);
      s+='<text x="'+X(y)+'" y="'+(bottom+21)+'" text-anchor="middle">'+y+'</text>';
    }
    s+='<path d="M'+X(year)+' 10V'+bottom+'" stroke="#fff9" stroke-dasharray="4 4"/>';
    ids.forEach((c,i)=>{
      if(!c)return;
      let path='',points='',move=true;
      for(const y of years){
        const v=value(c,y);
        if(v==null){move=true;continue}
        path+=(move?'M':'L')+X(y)+' '+Y(v);
        if(move||value(c,y+1)==null||y===year||y===b)
          points+='<circle cx="'+X(y)+'" cy="'+Y(v)+'" r="'+(y===year?5:2.6)+'" fill="'+colors[i]+'" stroke="#071a32"/>';
        move=false;
      }
      s+='<path d="'+path+'" fill="none" stroke="'+colors[i]+'" stroke-width="3" stroke-linejoin="round" stroke-dasharray="'+['none','9 3','3 3'][i]+'"/>'+points;
    });
    if(!all.length)s+='<text x="50%" y="50%" text-anchor="middle">No data in this range</text>';
    svg.innerHTML=s+'</g>';
  }
  topic.onchange=()=>setup(topic.value,chosen());
  places.forEach(p=>p.onchange=()=>refresh());
  from.onchange=to.onchange=e=>{
    if(+from.value>=+to.value){
      if(e.target===from){from.value=Math.min(+from.value,series().end-1);to.value=+from.value+1}
      else {to.value=Math.max(+to.value,series().start+1);from.value=+to.value-1}
    }
    refresh(true);
  };
  document.querySelectorAll('#explorer [data-set]').forEach(btn=>btn.onclick=()=>{
    const [index,...ids]=btn.dataset.set.split(' ');
    setup(index,ids);
  });
  slider.oninput=draw;
  svg.onpointerdown=svg.onpointermove=e=>{
    if(e.pointerType==='touch'&&e.type==='pointermove'&&!e.buttons)return;
    const y=yearAt(e.clientX-svg.getBoundingClientRect().left);
    if(y!==+slider.value){slider.value=y;draw()}
  };
  get('download').onclick=()=>{
    const ids=chosen().filter(Boolean);
    const rows=[['Year',...ids.map(c=>name(c)+' - '+topics[topic.value][0]+' ('+unit()+')')]];
    for(const year of range(+from.value,+to.value))rows.push([year,...ids.map(c=>value(c,year))]);
    const a=document.createElement('a');
    a.href=URL.createObjectURL(new Blob([rows.map(row=>row.join(',')).join('\r\n')],{type:'text/csv;charset=utf-8'}));
    a.download='OWID-'+topics[topic.value][0].replaceAll(' ','-')+'-'+from.value+'-'+to.value+'.csv';
    a.click();setTimeout(()=>URL.revokeObjectURL(a.href),10000);
  };
  setup(2,['BGD','IND','OWID_WRL']);
  new ResizeObserver(draw).observe(svg);
})();
