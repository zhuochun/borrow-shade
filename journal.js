const Journal=(()=>{
  const key='in-shadow:settings:v1'
  const defaults={sound:70,ambient:50,reduced:false}
  const prefs={...defaults}
  try{
    const saved=JSON.parse(localStorage.getItem(key))
    for(const k in defaults)if(typeof saved?.[k]===typeof defaults[k])prefs[k]=saved[k]
  }catch{}
  for(const key of ['ambient','sound'])if(!Number.isFinite(prefs[key])||prefs[key]<0||prefs[key]>100)prefs[key]=defaults[key]
  const reduced=()=>prefs.reduced||matchMedia('(prefers-reduced-motion: reduce)').matches
  function motion(){by('game').classList.toggle('still',reduced())}
  const by=id=>document.getElementById(id)
  const clock=m=>[Math.floor(m/60)%24,Math.floor(m%60)].map(n=>String(n).padStart(2,'0')).join(':')
  function departure(){
    const override=typeof location==='undefined'?null:Game.parseClock(new URLSearchParams(location.search).get('time'))
    if(Game.validStart(override))return override
    const [a,b]=Game.level.sun.startRange
    return a+Math.floor(Math.random()*(b-a+1))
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
    motion()
    matchMedia('(prefers-reduced-motion: reduce)').addEventListener?.('change',motion)
    if(webAudio){
      window.addEventListener('pointerdown',unlock,{passive:true})
      window.addEventListener('keydown',unlock)
    }
    by('settings').onclick=()=>{
      fillSettings()
      by('options').showModal()
    }
    by('preferences').onsubmit=()=>{
      for(const k in defaults){
        const el=by(k)
        prefs[k]=typeof defaults[k]==='boolean'?el.checked:Number(el.value)
      }
      try{localStorage.setItem(key,JSON.stringify(prefs))}catch{}
      motion()
      if(!prefs.sound){
        for(const a of sounds.values())a.pause()
        stopShots()
      }
      if(!prefs.ambient)ambient(false)
    }
  }
  const Ctx=typeof AudioContext!=='undefined'?AudioContext:typeof webkitAudioContext!=='undefined'?webkitAudioContext:null
  const webAudio=!!Ctx&&typeof fetch!=='undefined'
  let ctx,webLoops,ambientOn=false,ambientLit=0,ambientSeq=0
  const buffers=new Map(),pendingAudio=new Map(),activeShots=new Set()
  const sounds=new Map()
  function unlock(){
    if(!webAudio||(!prefs.sound&&!prefs.ambient))return
    try{
      if(!ctx)ctx=new Ctx()
      if(ctx.state==='suspended')ctx.resume().catch(()=>{})
    }catch{}
  }
  function loadBuffer(name){
    if(!webAudio)return Promise.resolve(null)
    if(buffers.has(name))return Promise.resolve(buffers.get(name))
    if(pendingAudio.has(name))return pendingAudio.get(name)
    const task=fetch('./audio/'+name+'.wav')
      .then(r=>r.ok?r.arrayBuffer():Promise.reject(r.status))
      .then(data=>{
        if(!ctx)ctx=new Ctx()
        return ctx.decodeAudioData(data)
      })
      .then(decoded=>{
        if(pendingAudio.get(name)===task){
          pendingAudio.delete(name)
          buffers.set(name,decoded)
        }
        return decoded
      })
      .catch(()=>{
        if(pendingAudio.get(name)===task)pendingAudio.delete(name)
        return null
      })
    pendingAudio.set(name,task)
    return task
  }
  function preloadPage(level){
    if(!webAudio||typeof District==='undefined'||!District.chapterPack)return
    const list=[...(District.sharedAudio||[]),...(District.chapterPack(level)?.audio||[])]
    for(const name of list)loadBuffer(name)
  }
  function stopShots(){
    for(const s of activeShots){
      try{s.stop()}catch{}
      s.disconnect()
    }
    activeShots.clear()
  }
  function fire(buf,gain=.75){
    if(!buf||!prefs.sound||!ctx)return
    const src=ctx.createBufferSource()
    const node=ctx.createGain()
    src.buffer=buf
    node.gain.value=Math.min(1,prefs.sound*gain/100)
    src.connect(node)
    node.connect(ctx.destination)
    activeShots.add(src)
    src.onended=()=>{
      activeShots.delete(src)
      src.disconnect()
      node.disconnect()
    }
    src.start(0)
  }
  function play(name,gain=.75){
    if(!prefs.sound)return
    if(webAudio){
      unlock()
      if(buffers.has(name))fire(buffers.get(name),gain)
      else loadBuffer(name).then(b=>{if(b&&prefs.sound)fire(b,gain)})
      return
    }
    if(typeof Audio==='undefined')return
    if(!sounds.has(name))sounds.set(name,new Audio('./audio/'+name+'.wav'))
    const a=sounds.get(name)
    a.currentTime=0
    a.volume=Math.min(1,prefs.sound*gain/100)
    a.play().catch(()=>{})
  }
  function leavePage(){
    if(!Game)return
    const list=typeof District!=='undefined'&&District.chapterPack?District.chapterPack(Game.level)?.audio||[]:[]
    for(const name of list){
      buffers.delete(name)
      pendingAudio.delete(name)
      const sound=sounds.get(name)
      if(!sound)continue
      sound.pause()
      sound.removeAttribute('src')
      sound.load()
      sounds.delete(name)
    }
  }
  let loops,fade
  function ambient(on,lit){
    clearInterval(fade)
    if(webAudio){
      ambientOn=!!(on&&prefs.ambient)
      ambientLit=Number(lit)
      const seq=++ambientSeq
      if(!ambientOn){
        if(webLoops){
          for(const n of webLoops){
            try{n.src.stop()}catch{}
            n.src.disconnect()
            n.gain.disconnect()
          }
          webLoops=null
        }
        return
      }
      unlock()
      const applyFade=()=>{
        const volumes=webLoops.map(n=>n.gain.gain.value)
        let step=0
        fade=setInterval(()=>{
          if(!webLoops||seq!==ambientSeq){clearInterval(fade);return}
          step++
          webLoops.forEach((n,i)=>{
            const target=i===ambientLit?.45*prefs.ambient/100:0
            n.gain.gain.value=Math.max(0,Math.min(1,volumes[i]+(target-volumes[i])*step/12))
          })
          if(step>=12)clearInterval(fade)
        },30)
      }
      if(webLoops){applyFade();return}
      Promise.all(['shade','sun'].map(k=>loadBuffer('ambience-'+k))).then(decoded=>{
        if(seq!==ambientSeq||!ambientOn||!ctx||decoded.some(b=>!b))return
        if(!webLoops)webLoops=decoded.map(buf=>{
          const src=ctx.createBufferSource()
          const gain=ctx.createGain()
          src.buffer=buf
          src.loop=true
          gain.gain.value=0
          src.connect(gain)
          gain.connect(ctx.destination)
          src.start(0)
          return {src,gain}
        })
        applyFade()
      })
      return
    }
    if(typeof Audio==='undefined')return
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
  const book=Chapters.createBook(Chapters.chapters,{
    getItem:key=>localStorage.getItem(key),
    setItem:(key,value)=>localStorage.setItem(key,value)
  },()=>queueMicrotask(()=>notice('这页只能暂存，关掉窗口就留不住了。')))
  function review(trail,chapterId,mode,ids){
    const tourist=book.progress(chapterId,mode)
    const {paths,segments,bounds,prev,note}=Traveler.mapData(trail)
    const marks=Traveler.visited(ids).map((stop,i)=>{
      const [x,y]=Game.point(stop)
      return '<circle cx="'+x+'" cy="'+y+'" r="23" fill="#153e41"/><text x="'+x+'" y="'+(y+11)+'" text-anchor="middle" font-size="32" fill="white">'+(i+1)+'</text>'
    }).join('')
    return '<div class="route"><svg role="img" viewBox="'+bounds.join(' ')+'" aria-label="刚才走过的路">'+
      '<g fill="none" stroke-linejoin="round" stroke-linecap="round"><path stroke="#bba476" stroke-width="9" d="'+paths.join('')+'"/>'+
      segments.map(({color,d})=>'<path stroke-width="16" stroke="'+color+'" d="'+d+'"/>').join('')+'</g>'+marks+
      '<circle cx="'+prev[0]+'" cy="'+prev[1]+'" r="13" fill="#ffda5d" stroke="#173d43" stroke-width="5"/></svg>'+
      '<div><b>阿晴的散步笔记</b><p>「'+note+'」</p><span>● 阴凉处</span>　<em>● 太阳下</em></div>'+
      (Game.level.bonusStops.length?'<i role="img" aria-label="街角贴纸 '+tourist.bonusIds.length+' 张" class="sticker'+(tourist.bonusIds.length?'':' missing')+'"></i>':'')+'</div>'
  }
  return {...book,departure,clock,setup,play,ambient,preloadPage,leavePage,review,prefs,reduced}
})()
