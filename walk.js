const $=id=>document.getElementById(id)
const {play,ambient,clock,reduced}=Journal
const showNumbers=new URLSearchParams(location.search).has('data')
let noticeTimer,hintTimer,hinted=false,sunHinted=false,contextLost=false
function notice(message,cat=false){
  clearTimeout(noticeTimer)
  $('notice').innerHTML=(cat?'<i class="sticker" aria-hidden="true"></i>':'')+message
  $('notice').hidden=false
  noticeTimer=setTimeout(()=>$('notice').hidden=true,2100)
}
Journal.setup()
let trail=[],arrivals=[],lastLit,warned=false,stepNumber=0
const params=new URLSearchParams(location.search)
const session=Chapters.createSession(),mode='tourist',debugUnlock=params.get('unlock')==='1'
let Game,state,frame,busy=false,roads=''
const {at}=Traveler
const line=(d,color,w)=>`<path fill="none" d="${d}" stroke="${color}" stroke-width="${w}"/>`
const dot=(x,y,r,color)=>`<circle cx="${x}" cy="${y}" r="${r}" fill="${color}"/>`
let engine,weight=0,view=0,viewFrame
const map=$('map')
try{
  if(map.getContext('webgl2',{antialias:true}))engine=District.create(map)
}catch(error){console.error(error)}
const stats=engine&&new URLSearchParams(location.search).has('stats')?document.createElement('output'):null
if(stats){
  stats.style.cssText='position:absolute;left:8px;top:90px;background:#163944;color:white;padding:6px'
  stats.hidden=true
  $('hud').append(stats)
}
let walkAngle=0,modeScreen='home'
let touch=matchMedia('(any-pointer: coarse)').matches||navigator.maxTouchPoints>0
let gesture=null,path=[],yaw=.78

function landmarks(s){
  const {finaleStop,stops}=Game.level
  const targets=Game.targets(s),closing=finaleStop&&s.stage===Game.quota
  const pins=targets.filter(stop=>stop!==finaleStop)
  if(closing)for(const stop of stops)if(!s.visited.includes(stop.id))pins.push(stop)
  const dots=pins.map(stop=>at(stop.x,stop.y,
    '<g class="bearing'+(closing?' retire':'')+'" data-stop="'+stop.id+'">'+
    dot(0,0,39,'#fff5dd')+dot(0,0,33,'#b63221')+
    '<text y="17" text-anchor="middle" fill="#fff7dd" font-size="49" font-family="Georgia,serif" font-weight="bold">'+
      Game.marker(stop,s.stage)+'</text></g>')).join('')
  const flag=!finaleStop||s.end==='won'?'':at(finaleStop.x,finaleStop.y,
    '<g data-finale="'+(closing?'active':'later')+'" class="bearing"><path d="M-7 13v-71l56 17-56 20" stroke="#fff6d9" stroke-width="15" stroke-linejoin="round"/>'+
    '<path d="M-7 13v-71l56 17-56 20" stroke="#663924" stroke-width="7" fill="'+(closing?'#dd4021':'#eba82a')+'"/></g>')
  $('mini').setAttribute('aria-label','黄点是阿晴。'+targets.map(p=>Game.marker(p,s.stage)+' '+p.name).join('，')+
    (finaleStop&&!closing?'。小旗是赴约地点，'+finaleStop.name:''))
  return dots+flag
}
function camera(s,x,y){
  const street=Game.streetAt([x,y]).english
  if($('place').textContent!==street)$('place').textContent=street
  if($('mini').dataset.goal!==String(s.stage)){
    $('mini').dataset.goal=String(s.stage)
    $('mini').innerHTML='<g>'+roads+landmarks(s)+
      '<g id="you"><g class="bearing">'+dot(0,0,24,'#173f3c')+dot(0,0,16,'#ffbd26')+'</g></g></g>'
  }
  $('you').setAttribute('transform','translate('+x+' '+y+')')
  if(!contextLost)engine.draw({...s,brisk:running},x,y,yaw,walkAngle,weight,path.at(-1),view,reduced())
}
new ResizeObserver(()=>{if(!busy&&state&&modeScreen!=='view')draw(state)}).observe($('map'))
function label(id,value){
  const el=$(id)
  if(el.textContent!==value)el.textContent=value
}
function draw(s){
  if(!s||!Game||['home','contents','loading'].includes(modeScreen))return
  const health=Math.max(0,Game.hp(s))
  $('bar').setAttribute('aria-valuenow',Math.ceil(health))
  $('fill').style.width=health+'%'
  if($('stamp').dataset.stage!==String(s.stage)){
    $('stamp').dataset.stage=String(s.stage)
    $('stamp').setAttribute('aria-label',s.stage+' 枚印章')
    const visited=Traveler.visited(s.visited)
    $('stamp').innerHTML=Array.from({length:Game.required},(_,i)=>{
      const stop=visited[i]
      return stop?'<i title="'+stop.name+'"><svg viewBox="-36 -36 72 45" aria-hidden="true"><path d="'+stop.postcard.seal+'"/></svg></i>':'<i></i>'
    }).join('')
  }
  const [x,y]=Game.position(s)
  camera(s,x,y)
  const next=Game.target(s)
  const choices=Game.targets(s).length>1
  label('status',!next?'准时赴约！':choices?'可选 '+Game.marker(next,s.stage)+' · '+next.name:
    (next===Game.level.finaleStop?'赴约 · ':'下一站 · ')+next.name)
  const lit=s.lit??Game.exposed(s.startMinute,s.t,x,y)
  const playing=modeScreen==='play'
  const urgent=s.t>=Game.limit*.78
  const burning=lit&&s.heat>=32
  if(playing&&burning&&!sunHinted){
    sunHinted=true
    if(!Journal.progress(Game.level.id,mode).stamps&&$('notice').hidden)notice('晒久了体力掉得快，躲进屋檐或树荫降温。')
  }
  $('hud').classList.toggle('hot',playing&&lit)
  $('hud').classList.toggle('burning',playing&&burning)
  $('hud').classList.toggle('critical',health<22)
  $('dial').classList.toggle('urgent',urgent)
  $('lateNote').hidden=!urgent
  const f=s.t/Game.limit
  $('sun').setAttribute('transform','translate('+(10+134*f)+' '+(28-74*f*(1-f))+')')
  $('numbers').hidden=!showNumbers
  if(showNumbers)label('numbers','♥ '+Math.ceil(health)+' · ☀ '+clock(Game.solarMinute(s.startMinute,s.t))+' / '+clock(Game.endMinute(s.startMinute)))
  if(playing&&urgent&&!warned){play('warn-late');warned=true}
  if(playing&&lit!==lastLit){
    ambient(true,lit)
    if(lastLit!==undefined)play(lit?'sun-enter':'shade-enter',.68)
    lastLit=lit
  }
  if(s.meters>4)$('hint').hidden=true
}
function record(){
  let earned=0,total=0
  for(const c of session.chapters)if(c.status==='playable'){
    earned+=Journal.progress(c.id,mode).stamps
    total+=Chapters.stampCount(c)
  }
  $('record').textContent=earned+' / '+total+' 枚印章'
}
function appointment(text){
  return text?.replace('{end}',clock(Game.endMinute(state.startMinute)))
}
function messages(){
  const meta=Game?.level.meta
  return {
    contents:['夏日散步手账','想去哪里走走？','',''],
    home:['BORROWING SHADE','踩影子','夏日散步手账','翻开手账'],
    loading:['今日散步','翻到这一页','等墨迹干一干……','稍等片刻'],
    mission:['今日散步','',appointment(meta?.mission),'出发！'],
    paused:['街角歇脚','先吹会儿风',appointment(meta?.pause)+'\n贴着骑楼走，长按街面快跑。','继续散步'],
    tired:['太阳正烈','有点晒晕了','先去喝杯冰柠茶。下回沿着骑楼走吧。','再逛一趟'],
    late:[state?clock(Game.endMinute(state.startMinute)):'','差了一小步',meta?.late,'再逛一趟'],
    won:['印章集齐了','准时赴约！',meta?.won,'再逛一趟']
  }
}
const medalNames={'shade-walker':'借荫好手','tea-break':'凉茶知味','postcard':'如约而至'}
function catalogue(){
  Journal.refresh()
  $('catalog').innerHTML=session.chapters.map((c,i)=>{
    const number='<small>NO. '+String(i+1).padStart(2,'0')+'</small>'
    const title='<b>'+c.meta.title+'</b>'
    if(!session.unlocked(c,Journal.progress,debugUnlock))return '<button class="chapter" data-id="'+c.id+'">'+
      number+title+'<span>'+c.meta.subtitle+'</span><em>待启封</em></button>'
    const {stamps,bestHp,bonusIds,medals}=Journal.progress(c.id,mode)
    const needed=Chapters.stampCount(c)
    return '<button class="chapter open" data-id="'+c.id+'"><span class="page-illustration"><img alt="" src="./art/'+c.meta.illustration+'.webp"></span>'+
      number+title+'<span>'+c.meta.date+'</span>'+
      '<span class="progress">'+stamps+' / '+needed+' 枚印章'+
      (c.bonusStops.length?' · 贴纸 '+bonusIds.length+'/'+c.bonusStops.length+
        '<i class="sticker'+(bonusIds.length?'':' missing')+'"></i>':'')+'</span>'+
      (bestHp?'<span>最好的一趟还剩 '+Math.round(bestHp)+'% 体力'+(medals.length?'　'+medals.map(m=>medalNames[m]).filter(Boolean).join(' · '):'')+'</span>':'')+
      '<span class="enter">去逛逛　→</span></button>'
  }).join('')
}
let requestId=0
async function enter(id){
  const chapter=session.find(id)
  if(!session.unlocked(chapter,Journal.progress,debugUnlock)){
    if(modeScreen!=='contents')show('contents')
    notice(chapter?.meta.unlock?'先把上一页的印章收齐吧。':'这一页还没启封，改天再来吧。')
    return
  }
  const ticket=++requestId
  show('loading')
  try{
    const [game]=await Promise.all([session.enter(chapter,engine),
      Promise.allSettled([document.fonts.load('32px Diary'),document.fonts.load('36px Signature')])])
    if(ticket!==requestId||!game)return
    if(Game!==game)Journal.leavePage()
    Game=game
    Journal.preloadPage?.(game.level)
    reset()
    show('mission')
  }catch(error){
    if(ticket!==requestId)return
    session.cancel(engine)
    console.warn('Chapter unavailable',error)
    show('contents')
    notice('这一页没翻开，再点一下试试。')
  }
}
$('catalog').onclick=e=>{
  const id=e.target.closest('[data-id]')?.dataset.id
  if(!id)return
  play('ui-click')
  return enter(id)
}
const keys=new Set(),fingers=new Map()
const bindings={arrowup:[0,-1],w:[0,-1],arrowdown:[0,1],s:[0,1],arrowleft:[-1,0],a:[-1,0],arrowright:[1,0],d:[1,0]}
let stick=null,lastFrame=0,foot=0,lastStreet='',intervals=[],lastSample,lastReport=0
let shift=false,sprintPath=false,holdTimer,running=false
function release(){
  clearTimeout(holdTimer)
  shift=sprintPath=running=false
  keys.clear()
  fingers.clear()
  stick=gesture=null
  $('stick').hidden=true
  path=[]
  busy=false
}
function manualInput(){
  let dx=0,dy=0
  if(stick)[dx,dy]=stick
  else for(const key of keys){
    dx+=bindings[key][0];dy+=bindings[key][1]
  }
  if(!dx&&!dy)return null
  const [x,y]=engine.direction(dx,dy)
  const speed=stick?Math.min(1,Math.hypot(dx,dy)/36):1
  const scale=speed/Math.hypot(x,y)
  return [x*scale,y*scale]
}
function sample(now){
  if(!stats)return
  if(busy&&lastSample!==undefined){
    intervals.push(now-lastSample)
    if(intervals.length>360)intervals.shift()
  }
  if(intervals.length&&(!busy||now-lastReport>=350)){
    lastReport=now
    const times=intervals.slice().sort((a,b)=>a-b)
    stats.hidden=false
    stats.textContent=(1000*times.length/times.reduce((a,b)=>a+b)).toFixed(1)+' fps · p95 '+times[Math.floor(times.length*.95)].toFixed(1)+' ms · '+times.length
  }
  if(!busy)intervals=[]
  lastSample=busy?now:undefined
}
function tick(now){
  if(modeScreen!=='play')return
  // A delayed frame must not fling the player through a turn or charge a long freeze.
  const dt=Math.min(1/15,Math.max(0,(now-lastFrame)/1000))
  lastFrame=Math.max(lastFrame,now)
  if(!document.hidden&&dt){
    const before=state,dir=manualInput()
    const brisk=shift||sprintPath
    const pace=Game.speed*(brisk?Game.sprint:1)*(Game.zoneAt(Game.position(state))?.speedMult??1)
    let budget=pace*dt
    if(dir){
      state=Game.move(state,dir[0]*budget,dir[1]*budget,brisk)
    }else while(path.length&&budget>0&&!state.end&&state.stage===before.stage){
      const [x,y]=path[0],dx=x-state.x,dy=y-state.y,d=Math.hypot(dx,dy)
      if(d<.001){path.shift();continue}
      const step=Math.min(d,budget)
      state=Game.move(state,dx*step/d,dy*step/d,brisk)
      budget-=step
      if(step===d)path.shift()
    }
    const distance=state.meters-before.meters
    busy=distance>1e-7
    if(busy&&brisk&&!running)play('brisk-start',.42)
    running=busy&&brisk
    if(!path.length)sprintPath=false
    if(busy){
      const dx=state.x-before.x,dy=state.y-before.y
      const [x,y]=[dx,dy]
      const turn=Math.atan2(x,y)
      const da=turn-yaw
      yaw+=Math.atan2(Math.sin(da),Math.cos(da))*(1-Math.exp(-dt*22))
      const stride=(engine.stride||11.6)*(brisk?1.1:1)
      walkAngle+=distance*2*Math.PI/stride
      foot+=distance
      if(foot>=stride/2){
        foot%=stride/2
        play('step-'+(1+stepNumber++%4),state.lit?.29:.46)
      }
      lastStreet=Game.streetAt(Game.position(state)).name
    }
    // Standing, pushing against a wall and fine steering still cost time.
    const rest=Game.idleRate*Math.max(0,dt-distance/pace)
    if(!state.end&&state.stage===before.stage&&rest>1e-6)state=Game.wait(state,rest)
    weight=Math.max(0,Math.min(1,weight+(busy?1:-1)*dt*9))
    const previous=trail.at(-1),street=lastStreet||Game.streetAt(Game.position(state)).name
    if(previous&&previous.lit===state.lit&&previous.street===street&&
       Math.round(state.x)===Math.round(previous.x)&&Math.round(state.y)===Math.round(previous.y)){
      previous.duration+=state.t-before.t
    }else trail.push({x:state.x,y:state.y,lit:state.lit,street,duration:state.t-before.t})
    sample(now)
    if(state.bonusIds.length!==before.bonusIds.length){
      Journal.record(Game.level.id,mode,Game,state,trail)
      const item=Game.level.bonusStops.find(b=>b.id===state.bonusIds.at(-1))
      play(item.sound||'sticker-collect')
      notice('「'+item.name+'」贴进手账啦。',true)
    }
    if(state.used.length!==before.used.length){
      const spot=Game.level.spots.find(item=>item.id===state.used.at(-1))
      if(spot.sound)play(spot.sound)
      notice(spot.note||'歇够了，接着走吧。')
    }
    if(state.stage!==before.stage||state.end){
      Journal.record(Game.level.id,mode,Game,state,trail)
      record()
      if(state.stage!==before.stage)arrive()
      else show(state.end)
      return
    }
    draw(state)
  }
  frame=requestAnimationFrame(tick)
}
function startLoop(){
  lastFrame=performance.now()
  lastSample=undefined
  intervals=[]
  frame=requestAnimationFrame(tick)
}
function show(kind){
  release()
  cancelAnimationFrame(viewFrame)
  clearTimeout(stampTimer)
  view=0
  cancelAnimationFrame(frame)
  clearTimeout(hintTimer)
  $('hint').hidden=true
  $('notice').hidden=true
  $('postcard').hidden=true
  $('souvenir').hidden=kind!=='won'
  modeScreen=kind
  const home=kind==='home'
  if(home)record()
  const end=['won','tired','late'].includes(kind)
  if(kind!=='play'){ambient(false);lastLit=undefined}
  if(end)play(kind==='won'?'win':'fail')
  $('settings').hidden=!home&&kind!=='paused'
  $('review').hidden=!end
  if(end)$('review').innerHTML=Journal.review(trail,Game.level.id,mode,state.visited)
  $('game').classList.toggle('cover',home)
  $('layer').hidden=kind==='play'
  $('hud').hidden=kind!=='play'
  draw(state)
  if(kind==='play'){
    if(!hinted){
      hinted=true
      label('hint',touch?'轻点散步，长按快跑，拖动转向':'轻点散步，长按快跑 · 也可用方向键或 WASD')
      $('hint').hidden=false
      hintTimer=setTimeout(()=>$('hint').hidden=true,3900)
    }
    startLoop();map.focus({preventScroll:true});return
  }
  const [tag,title,copy,action]=messages()[kind]
  $('tag').textContent=tag
  $('headline').textContent=kind==='mission'?clock(state.startMinute)+' · '+Game.level.meta.title+' · 晴':title
  $('copy').textContent=copy
  $('art').innerHTML=!end&&kind!=='paused'?'':Traveler.poster(kind,state.visited)
  $('catalog').hidden=kind!=='contents'
  if(kind==='contents')catalogue()
  $('action').hidden=kind==='contents'
  $('again').hidden=kind!=='paused'
  $('back').textContent=kind==='contents'?'回到封面':'回到目录'
  $('action').disabled=kind==='loading'
  $('action').textContent=action
  $('back').hidden=home
  $('record').hidden=!home
  $('panel').dataset.kind=kind
  const button=kind==='loading'?$('back'):kind==='contents'?$('catalog').querySelector('.open'):$('action')
  button?.focus({preventScroll:true})
}
function reset(minute){
  cancelAnimationFrame(frame)
  cancelAnimationFrame(viewFrame)
  clearTimeout(stampTimer)
  ambient(false)
  release()
  engine.reset()
  photo=undefined
  trail=[];arrivals=[];lastLit=undefined;warned=false;lastStreet='';stepNumber=foot=0
  weight=walkAngle=view=0
  yaw=Game.level.start.facing
  state=Game.initial(minute??Journal.departure())
  roads=Traveler.mapData([]).paths.map(d=>line(d,'#42685a',10)).join('')
  delete $('mini').dataset.goal
  delete $('stamp').dataset.stage
  label('lateNote',appointment(Game.level.meta.warning))
  record()
}
$('action').onclick=()=>{
  if(contextLost||engine?.lost?.()){location.reload();return}
  play('ui-click')
  if(modeScreen==='home')show('contents')
  else if(state.end){reset();show('mission')}
  else show('play')
}
$('again').onclick=()=>{reset(state.startMinute);show('play')}
$('back').onclick=()=>{
  requestId++
  session.cancel(engine)
  show(modeScreen==='contents'?'home':'contents')
}
window.addEventListener('visibilitychange',()=>{
  lastFrame=performance.now()
  if(document.hidden){release();ambient(false);lastLit=undefined}
  else if(modeScreen==='play')draw(state)
})
$('pause').onclick=()=>{
  if(modeScreen!=='play')return
  show('paused')
}
let photo,stampTimer
function arrive(){
  release()
  cancelAnimationFrame(viewFrame)
  ambient(false);lastLit=undefined;play('landmark-chime')
  modeScreen='view'
  $('hud').hidden=true
  arrivals[state.stage-1]=clock(Game.solarMinute(state.startMinute,state.t))
  const last=state.stage===Game.required
  const stop=Game.lastStop(state),name=stop.name
  $('collect').textContent=last?'翻看手账':'继续散步'
  $('postcard').hidden=false
  $('postcard').classList.toggle('taking',true)
  $('seal').hidden=true
  $('photoTitle').textContent=String(state.stage).padStart(2,'0')+' · '+name
  $('paper').setAttribute('aria-label','阿晴在'+name+'的明信片。'+stop.postcard.note)
  $('caption').textContent=last?'这页的印章集齐了':Game.targets(state).length>1?'再挑一处盖章吧':
    (Game.target(state)===Game.level.finaleStop?'去赴约　':'下一站　')+Game.target(state).name
  $('savePhoto').disabled=true
  $('collect').focus({preventScroll:true})
  const start=performance.now(),still=reduced()
  function update(now){
    const t=still?1:Math.max(0,Math.min(1,(now-start)/660))
    if(t===1){stampPhoto();return}
    view=t*t*(3-2*t)
    draw(state)
    viewFrame=requestAnimationFrame(update)
  }
  viewFrame=requestAnimationFrame(update)
}
function stampPhoto(){
  cancelAnimationFrame(viewFrame)
  play('shutter',.52)
  view=1
  draw(state)
  photo=document.createElement('canvas')
  photo.width=map.width;photo.height=map.height
  photo.getContext('2d').drawImage(map,0,0)
  Traveler.paper($('paper'),$('seal'),photo,engine.stamps.get(Game.lastStop(state).id),state,clock)
  $('postcard').classList.toggle('taking',false)
  $('seal').hidden=false
  stampTimer=setTimeout(()=>play('stamp'),reduced()?40:275)
  $('savePhoto').disabled=false
}
$('collect').onclick=()=>{
  if($('seal').hidden)stampPhoto()
  show(state.end||'play')
}
$('savePhoto').onclick=()=>Traveler.save($('paper'),$('seal'),Game.lastStop(state).name)
$('souvenir').onclick=()=>Traveler.save($('paper'),$('seal'),Game.level.meta.title+'散步手账',{trail,arrivals,ids:state.visited,stamps:engine.stamps})
function walkTo(goal){
  if(!goal)return
  release()
  path=Game.route(Game.position(state),goal,engine.visible)
  map.focus({preventScroll:true})
}
map.addEventListener?.('webglcontextlost',e=>{
  e.preventDefault()
  contextLost=true
  release()
  if(modeScreen==='play')show('paused')
  notice('街景暂存被后台收起，稍等或点继续恢复。')
})
map.addEventListener?.('webglcontextrestored',()=>{
  contextLost=false
  if(state&&Game&&!['home','contents','loading'].includes(modeScreen))draw(state)
  notice('街景重新铺好了，继续散步吧。')
})
map.oncontextmenu=e=>e.preventDefault()
map.onpointerdown=e=>{
  if(modeScreen!=='play'||e.button!==0)return
  touch=e.pointerType!=='mouse'
  if(!e.isPrimary&&(!gesture||!engine))return
  if(e.isPrimary)clearTimeout(holdTimer)
  fingers.set(e.pointerId,e.clientX)
  if(e.isPrimary){
    gesture={id:e.pointerId,x:e.clientX,y:e.clientY,orbit:false,drag:false,held:false}
    const target=engine.pick(e.clientX,e.clientY,state)
    holdTimer=setTimeout(()=>{
      if(!target||modeScreen!=='play'||!gesture||gesture.drag||gesture.orbit)return
      gesture.held=true
      path=Game.route(Game.position(state),target,engine.visible)
      sprintPath=path.length>0
    },330)
  }else{
    clearTimeout(holdTimer)
    path=[]
    sprintPath=false
    gesture.orbit=true
    stick=null
    $('stick').hidden=true
  }
  map.setPointerCapture(e.pointerId)
}
map.onpointermove=e=>{
  if(!gesture||!fingers.has(e.pointerId))return
  const last=fingers.get(e.pointerId)
  fingers.set(e.pointerId,e.clientX)
  const dx=e.clientX-gesture.x,dy=e.clientY-gesture.y,d=Math.hypot(dx,dy)
  if(d>6){
    clearTimeout(holdTimer)
    if(gesture.held){path=[];sprintPath=false}
    if(e.pointerType==='mouse'){
      gesture.orbit=true
      sprintPath=false
      path=[]
    }
  }
  if(gesture.orbit){engine?.orbit((e.clientX-last)/fingers.size);return}
  if(d<=9&&!gesture.drag)return
  gesture.drag=true
  sprintPath=false
  keys.clear()
  path=[]
  const scale=d>42?42/d:1
  const x=dx*scale,y=dy*scale
  // Let the origin follow long swipes so that reversing never requires
  // dragging all the way back to the initial contact point.
  gesture.x=e.clientX-x;gesture.y=e.clientY-y
  stick=d>7?[x,y]:null
  $('stick').hidden=false
  $('stick').style.left=gesture.x+'px'
  $('stick').style.top=gesture.y+'px'
  $('thumb').style.transform='translate('+x*.78+'px,'+y*.78+'px)'
}
function lift(e){
  fingers.delete(e.pointerId)
  if(gesture?.id!==e.pointerId)return
  clearTimeout(holdTimer)
  const tap=!gesture.orbit&&!gesture.drag&&!gesture.held&&Math.hypot(e.clientX-gesture.x,e.clientY-gesture.y)<10
  gesture=stick=null
  $('stick').hidden=true
  return tap
}
map.onpointercancel=map.onlostpointercapture=e=>{
  if(gesture?.id===e.pointerId&&gesture.held){path=[];sprintPath=false}
  lift(e)
}
map.onpointerup=e=>{
  if(lift(e)&&modeScreen==='play')walkTo(engine.pick(e.clientX,e.clientY,state))
}
window.addEventListener('pointerdown',()=>document.documentElement.classList.toggle('keyboard',false),true)
window.addEventListener('keydown',e=>{
  if(e.key==='Tab')document.documentElement.classList.toggle('keyboard',true)
  if($('options').open||e.ctrlKey||e.altKey||e.metaKey)return
  if(modeScreen==='play'&&e.key==='Shift')shift=true
  if(e.key==='Escape'&&!e.repeat){
    if(modeScreen==='paused')show('play')
    else if(modeScreen==='play')$('pause').onclick()
    return
  }
  const key=e.key.toLowerCase()
  if(modeScreen!=='play'||!Object.hasOwn(bindings,key))return
  e.preventDefault()
  if(e.repeat)return
  touch=false
  clearTimeout(holdTimer)
  sprintPath=false
  path=[]
  stick=gesture=null
  fingers.clear()
  $('stick').hidden=true
  if(!keys.size)lastFrame=Math.max(lastFrame,performance.now())
  keys.add(key)
},true)
window.addEventListener('keyup',e=>{
  if(e.key==='Shift')shift=false
  const key=e.key.toLowerCase()
  if(!keys.has(key))return
  // A short tap can begin and end between two animation frames.
  if(modeScreen==='play'&&performance.now()>lastFrame){
    cancelAnimationFrame(frame)
    tick(performance.now())
  }
  keys.delete(key)
})
window.addEventListener('blur',release)
if(location.protocol==='file:'){
  failed('请从本地预览打开手账。\n启动预览后，点下方的地址就能出发。')
  $('preview').hidden=false
}else if(engine){
  record()
  if(params.has('chapter'))enter(params.get('chapter'))
  else show('home')
}
else failed('街景需要 WebGL 2。请开启浏览器硬件加速，或换一台支持的设备。')
function failed(message){
  $('panel').dataset.kind='failed'
  $('record').hidden=true
  $('game').classList.toggle('cover',true)
  $('hud').hidden=$('settings').hidden=$('back').hidden=true
  $('layer').hidden=false
  $('headline').textContent='踩影子'
  $('copy').textContent=message
  $('action').hidden=true
}
