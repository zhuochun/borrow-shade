const Journal=(()=>{
  const key='in-shadow:settings:v1'
  const defaults={sound:70,ambient:50,fixed:true,data:false,heat:true,hints:true,clock:''}
  const prefs={...defaults}
  try{
    const saved=JSON.parse(localStorage.getItem(key))
    for(const k in defaults)if(typeof saved?.[k]===typeof defaults[k])prefs[k]=saved[k]
  }catch{}
  if(!Game.validStart(Game.parseClock(prefs.clock)))prefs.clock=''
  const by=id=>document.getElementById(id)
  const clock=m=>[Math.floor(m/60)%24,Math.floor(m%60)].map(n=>String(n).padStart(2,'0')).join(':')
  function departure(){
    const override=typeof location==='undefined'?null:Game.parseClock(new URLSearchParams(location.search).get('time'))
    const chosen=Game.parseClock(prefs.clock)
    if(Game.validStart(override))return override
    if(Game.validStart(chosen))return chosen
    return 600+Math.floor(Math.random()*121)
  }
  function fillSettings(){
    for(const k in defaults){
      const el=by(k)
      if(typeof prefs[k]==='boolean')el.checked=prefs[k]
      else el.value=prefs[k]
    }
  }
  function setup(){
    fillSettings()
    by('settings').onclick=()=>{
      fillSettings()
      by('options').showModal()
    }
    by('preferences').onsubmit=()=>{
      for(const k in defaults){
        const el=by(k)
        prefs[k]=typeof defaults[k]==='boolean'?el.checked:k==='clock'?el.value:Number(el.value)
      }
      try{localStorage.setItem(key,JSON.stringify(prefs))}catch{}
      if(!prefs.sound)for(const a of sounds.values())a.pause()
      if(!prefs.ambient)ambient(false)
    }
    by('system').onclick=()=>by('clock').value=''
  }
  const sounds=new Map()
  function play(name,gain=.75){
    if(!prefs.sound||typeof Audio==='undefined')return
    if(!sounds.has(name))sounds.set(name,new Audio('./audio/'+name+'.wav'))
    const a=sounds.get(name)
    a.currentTime=0
    a.volume=Math.min(1,prefs.sound*gain/100)
    a.play().catch(()=>{})
  }
  let loops,fade
  function ambient(on,lit){
    if(typeof Audio==='undefined')return
    clearInterval(fade)
    if(!on||!prefs.ambient){
      loops?.forEach(a=>a.pause())
      return
    }
    if(!loops)loops=['shade','sun'].map(k=>{
      const a=new Audio('./audio/ambience-'+k+'.wav')
      a.loop=true;a.volume=0
      return a
    })
    loops.forEach(a=>{if(a.paused)a.play().catch(()=>{})})
    const volumes=loops.map(a=>a.volume)
    let step=0
    fade=setInterval(()=>{
      step++
      loops.forEach((a,i)=>{
        const target=i===Number(lit) ? .45*prefs.ambient/100:0
        a.volume=Math.max(0,Math.min(1,volumes[i]+(target-volumes[i])*step/12))
      })
      if(step>=12)clearInterval(fade)
    },30)
  }
  const streets=['回教堂街','宝塔街','登婆街','史密斯街','硕莪街','硕莪巷']
  const avenues=['新桥路','丁加奴街','桥南路']
  function street(x,y,vertical){
    const values=vertical?[38,161,322]:[39,142,235,327,427,555]
    const n=vertical?x:y
    const i=values.reduce((a,b,j)=>Math.abs(b-n)<Math.abs(values[a]-n)?j:a,0)
    return (vertical?avenues:streets)[i]
  }
  function review(trail,roads){
    const counts={}
    let segments='',previous=Game.point(3),color=''
    for(const p of trail){
      const next=p.lit?'#ed6029':'#047e80'
      if(p.lit)counts[p.street]=(counts[p.street]||0)+p.duration
      if(color!==next){
        if(color)segments+='"/>'
        segments+='<path stroke="'+next+'" d="M'+previous
        color=next
      }
      previous=[Math.round(p.x),Math.round(p.y)]
      segments+='L'+previous
    }
    if(color)segments+='"/>'
    const hot=Object.keys(counts).sort((a,b)=>counts[b]-counts[a])[0]
    const marks=Game.stops.map((id,i)=>{
      const [x,y]=Game.point(id)
      return '<circle cx="'+x+'" cy="'+y+'" r="23" fill="#153e41"/><text x="'+x+'" y="'+(y+11)+'" text-anchor="middle" font-size="32" fill="white">'+(i+1)+'</text>'
    }).join('')
    return '<div class="route"><svg viewBox="-10 0 390 600" aria-label="本次步行轨迹">'+roads+
      '<g stroke-width="17" stroke-linecap="round" fill="none">'+segments+'</g>'+marks+
      '<circle cx="'+previous[0]+'" cy="'+previous[1]+'" r="15" fill="#ffda5d" stroke="#173d43" stroke-width="5"/></svg>'+
      '<div><b>阿晴的路线笔记</b><p>'+(hot?'「'+hot+'最晒，下次靠另一边走走看。」':'「一路走在阴凉里，真舒服。」')+
      '</p><span>● 阴凉</span>　<em>● 暴晒</em></div></div>'
  }
  return {departure,clock,setup,play,ambient,street,review,prefs}
})()
