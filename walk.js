const $=id=>document.getElementById(id)
const {prefs,play,ambient,clock}=Journal
Journal.setup()
let trail=[],lastLit,warned=false,stepNumber=0
const {point,shadows,stops,names,adjacent,hp,initial}=Game
let state,frame,busy=false
const {project,at,dot,line,rect}=City
let engine,weight=0,view=0,viewFrame
let map=$('map')
if(typeof District!=='undefined'){
  const canvas=document.createElement('canvas')
  canvas.id='map'
  canvas.tabIndex=0
  canvas.setAttribute('aria-label',map.getAttribute('aria-label'))
  if(canvas.getContext('webgl2',{antialias:false})){
    engine=District.create(canvas,Game)
    map.replaceWith(canvas)
    map=canvas
  }
}
if(!engine)map.innerHTML=City.world
const stats=engine&&new URLSearchParams(location.search).has('stats')?document.createElement('output'):null
if(stats){
  stats.style.cssText='position:absolute;left:8px;top:90px;background:#163944;color:white;padding:6px'
  $('hud').append(stats)
}
let walkAngle=0,modeScreen='home'
let touch=matchMedia('(any-pointer: coarse)').matches||navigator.maxTouchPoints>0
let lastSprite='',gesture=null,path=[],yaw=.78

const roads=Array.from({length:18},(_,i)=>adjacent(i).filter(j=>j>i).map(j=>
  line('M'+point(i)+'L'+point(j),'#95b6ab',10)).join('')).join('')
const streetNames=['Mosque St','Pagoda St','Temple St','Smith St','Sago St','Sago Lane']
function camera(s,x,y){
  const street=streetNames[Math.floor(s.node/3)]
  if($('place').textContent!==street)$('place').textContent=street
  const goal=stops[s.stage]
  if($('mini').dataset.stage!==String(s.stage)){
    $('mini').dataset.stage=String(s.stage)
    $('mini').innerHTML='<g transform="matrix(.65 .21 -.35 .42 175 14)">'+roads+(goal===undefined?'':at(...point(goal),dot(0,0,35,'#fff3dd')+dot(0,0,26,'#fa5233')))+
      '<g id="you">'+dot(0,0,31,'#183c40')+dot(0,0,24,'#ffdf57')+'</g></g>'
  }
  $('you').setAttribute('transform','translate('+x+' '+y+')')
  if(engine){
    if(modeScreen!=='home')engine.draw(s,x,y,yaw,walkAngle,weight,path.at(-1),view)
    return
  }
  const [cx,cy]=project(x,y)
  const aspect=$('map').clientHeight/Math.max(1,$('map').clientWidth)
  const width=Math.max(192,173/Math.max(.5,aspect)),height=width*aspect
  const bias=Math.min(23,Math.max(0,(x-205)*.26))
  $('map').setAttribute('viewBox',[cx-width/2-bias,cy-height*.54,width,height].join(' '))
  $('walker').setAttribute('transform',`translate(${cx} ${cy})`)
  const sprite=Traveler.pose(Math.sin(yaw),Math.cos(yaw),walkAngle,busy)
  if(sprite!==lastSprite){
    $('walker').innerHTML=sprite
    lastSprite=sprite
  }
  if($('shade').dataset.time!==String(Math.floor(s.t))){
    $('shade').dataset.time=String(Math.floor(s.t))
    $('shade').innerHTML=shadows(s.startMinute,s.t).map(p=>`<polygon points="${p.join(' ')}"/>`).join('')
  }
  $('markers').innerHTML=stops.map((j,i)=>{
    const [a,b]=project(...point(j))
    const active=i===s.stage
    return at(a,b,`<g data-stop="${j}">
      <ellipse rx="7.5" ry="3.2" fill="#fff7dd88" stroke="${active?'#c03420':'#135450'}" stroke-width="1"/>
      <path d="M0 -2V-35" stroke="#fffbdf" stroke-dasharray="1.8 2.4" stroke-width="1.2"/>
      <path d="M0 -35C-2 -38 -9 -42 -9 -48A9 9 0 1 1 9 -48C9 -42 2 -38 0 -35Z"
        stroke="#fff7dc" stroke-width="1.1" fill="${active?'#db3c23':'#1b5254'}"/>
      <text y="-45" fill="white" font-size="9" text-anchor="middle" font-weight="bold">${i<s.stage?'✓':i+1}</text></g>`)
  }).join('')
  const goalPoint=path.at(-1)
  $('cutout').setAttribute('cx',cx)
  $('cutout').setAttribute('cy',cy-4)
  for(const box of City.volumes){
    const house=$('house'+box.i)
    const mask=City.occludes(box,[x,y])?'url(#sight)':'none'
    if(house.style.mask!==mask)house.style.mask=mask
  }
  $('landing').innerHTML=goalPoint?at(...project(...goalPoint),
    '<ellipse rx="6" ry="3.5" fill="#fff5cd77" stroke="#134b53" stroke-width="1.8"/><ellipse rx="6" ry="3.5" fill="none" stroke="white" stroke-width=".9"/>'):''
}
new ResizeObserver(()=>{if(!busy&&state)draw(state)}).observe($('map'))
function label(id,value){
  const el=$(id)
  if(el.textContent!==value)el.textContent=value
}
function draw(s){
  const health=Math.max(0,hp(s))
  $('fill').style.width=health+'%'
  label('stamp',s.stage+' / '+stops.length)
  const [x,y]=s.x===undefined?point(s.node):[s.x,s.y]
  camera(s,x,y)
  label('status',s.end||`下一站 · ${names[s.stage]}`)
  const lit=s.lit??Game.exposed(s.startMinute,s.t,x,y)
  const playing=modeScreen==='play'
  const urgent=s.t>=Game.limit*.78
  const burning=lit&&s.heat>=32
  $('hud').classList.toggle('hot',playing&&lit)
  $('hud').classList.toggle('burning',playing&&burning)
  $('hud').classList.toggle('effects',prefs.heat)
  $('hud').classList.toggle('cooling',!lit&&s.heat>0)
  $('hud').classList.toggle('critical',health<22)
  $('weather').hidden=!playing||(!lit&&!s.heat)
  label('heatMark',lit?'☀':'❄')
  $('heatFill').style.width=(s.heat*100/60)+'%'
  $('dial').classList.toggle('urgent',urgent)
  $('lateNote').hidden=!urgent
  const f=s.t/Game.limit
  $('sun').setAttribute('cx',10+134*f)
  $('sun').setAttribute('cy',28-74*f*(1-f))
  $('numbers').hidden=!prefs.data
  if(prefs.data)label('numbers','♥ '+Math.ceil(health)+' · ☀ '+clock(Game.solarMinute(s.startMinute,s.t))+' · 已用 '+clock(s.t))
  if(playing&&urgent&&!warned){play('warn-late');warned=true}
  if(playing&&lit!==lastLit){
    ambient(true,lit)
    if(lastLit!==undefined)play(lit?'sun-enter':'shade-enter',.68)
    lastLit=lit
  }
  const hint=touch?'按住拖动方向，松手停下':'点击街面 · 方向键 / WASD'
  label('tip',!prefs.hints?'':lit?(burning?'太烫了！快进阴影':'☀ 正在暴晒'):s.heat?'阴凉处 · 降温中':s.meters===0?hint:'')
}
function record(){
  const key='in-shadow:v3:sg'
  try{
    let best=Number(localStorage.getItem(key))
    if(!(best>0&&best<=100)) best=0
    if(state.stage===3&&hp(state)>best){
      best=hp(state)
      localStorage.setItem(key,String(best))
    }
    $('record').textContent=best?'牛车水 · 已集齐三枚印章':'牛车水 · 等你收集三枚印章'
  }catch{$('record').textContent='存储不可用 · 本局不保存'}
}
const screens={
  home:['IN SHADOW','躲太阳','牛车水 · 散步手账','开始旅行'],
  mission:['今日任务','','','出发！'],
  paused:['中途歇脚','暂停旅行','沿着小地图的红点，继续找印章。','继续走'],
  stamp:['印章入册','','','继续旅行'],
  tired:['旅途暂停','体力耗尽','阳光太烈了！下次试试贴着店屋的阴影走。','再走一次'],
  late:['错过约定','来晚了一步','下次少绕几条街，给最后一站留点时间。','再走一次'],
  won:['最后一枚印章入册','旅行完成','从牛车水大厦走到佛牙寺，三枚章集齐了！','再逛一次']
}
const keys=new Set(),fingers=new Map()
const bindings={arrowup:[0,-1],w:[0,-1],arrowdown:[0,1],s:[0,1],arrowleft:[-1,0],a:[-1,0],arrowright:[1,0],d:[1,0]}
let stick=null,lastFrame=0,foot=0,lastStreet='',intervals=[],lastSample,lastReport=0
function release(){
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
  const [x,y]=engine?engine.direction(dx,dy):City.unproject(dx,dy)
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
    let budget=Game.speed*dt
    if(dir){
      state=Game.move(state,dir[0]*budget,dir[1]*budget)
    }else while(path.length&&budget>0&&!state.end&&state.stage===before.stage){
      const [x,y]=path[0],dx=x-state.x,dy=y-state.y,d=Math.hypot(dx,dy)
      if(d<.001){path.shift();continue}
      const step=Math.min(d,budget)
      state=Game.move(state,dx*step/d,dy*step/d)
      budget-=step
      if(step===d)path.shift()
    }
    const distance=state.meters-before.meters
    busy=distance>1e-7
    if(busy){
      const dx=state.x-before.x,dy=state.y-before.y
      const [x,y]=engine?[dx,dy]:project(dx,dy)
      const turn=Math.atan2(x,y)
      if(engine&&!prefs.fixed&&!dir)engine.follow(turn)
      const da=turn-yaw
      yaw+=Math.atan2(Math.sin(da),Math.cos(da))*(1-Math.exp(-dt*22))
      walkAngle+=distance*2*Math.PI/(engine?10.2:27)
      foot+=distance
      if(foot>=5.1){
        foot%=5.1
        play('step-'+(1+stepNumber++%4),state.lit?.29:.46)
      }
      lastStreet=Journal.street(state.x,state.y,Math.abs(dx)<Math.abs(dy))
    }
    // Standing, pushing against a wall and fine steering still cost time.
    const rest=Game.idleRate*Math.max(0,dt-distance/Game.speed)
    if(!state.end&&state.stage===before.stage&&rest>1e-6)state=Game.wait(state,rest)
    weight=Math.max(0,Math.min(1,weight+(busy?1:-1)*dt*9))
    const previous=trail.at(-1),street=lastStreet||'宝塔街'
    if(previous&&previous.lit===state.lit&&previous.street===street&&
       Math.round(state.x)===Math.round(previous.x)&&Math.round(state.y)===Math.round(previous.y)){
      previous.duration+=state.t-before.t
    }else trail.push({x:state.x,y:state.y,lit:state.lit,street,duration:state.t-before.t})
    sample(now)
    if(state.stage!==before.stage||state.end){
      if(state.end)record()
      if(engine&&state.stage!==before.stage)arrive()
      else show(state.stage===3?'won':state.end==='时间到了'?'late':state.end?'tired':'stamp')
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
  view=0
  cancelAnimationFrame(frame)
  $('postcard').hidden=$('collect').hidden=true
  modeScreen=kind
  const home=kind==='home'
  const end=['won','tired','late'].includes(kind)
  if(kind!=='play'){ambient(false);lastLit=undefined}
  if(end)play(kind==='won'?'win':'fail')
  $('settings').hidden=!home&&kind!=='paused'
  $('review').hidden=!end
  if(end)$('review').innerHTML=Journal.review(trail,roads)
  $('game').classList.toggle('cover',home)
  $('layer').hidden=kind==='play'
  $('hud').hidden=kind!=='play'
  draw(state)
  if(kind==='play'){startLoop();map.focus({preventScroll:true});return}
  const [tag,title,copy,action]=screens[kind]
  $('tag').textContent=tag
  $('headline').textContent=kind==='mission'?clock(state.startMinute)+' · 晴':title||names[state.stage-1]
  $('copy').textContent=kind==='stamp'?'下一站 · '+names[state.stage]:copy
  if(kind==='paused')$('copy').textContent=[
    '按红点集齐三枚印章，下午三点前到佛牙寺。',
    '越晒越热，进阴影降温。停下也会耗时。',
    '自己选落脚点，沿树荫和雨篷走。',
    touch?'单指拖动，松开停下。轻点街面可前往。':'方向键或 WASD 自由走，点击街面前往。',
    engine?(prefs.fixed?'固定朝向':'点击行走时跟随')+' · '+(touch?'双指拖动环看':'拖动鼠标环看'):''
  ].filter(Boolean).join('\n')
  $('art').innerHTML=home||kind==='mission'?'':Traveler.poster(kind,state.stage)
  $('action').textContent=action
  $('back').hidden=home
  $('record').hidden=!home
  $('panel').dataset.kind=kind
  $('action').focus({preventScroll:true})
}
function reset(minute){
  lastStreet='';foot=0
  if(!engine)$('shade').dataset.time=''
  trail=[];warned=false;stepNumber=0
  cancelAnimationFrame(frame)
  engine?.reset()
  busy=false
  weight=walkAngle=0
  yaw=engine ? .51:.78
  path=[]
  state=initial(minute??Journal.departure())
  record()
  show('home')
}
$('action').onclick=()=>{
  play('ui-click')
  if(modeScreen==='home'||state.end){reset();show('mission')}
  else show('play')
}
$('back').onclick=()=>reset()
window.addEventListener('visibilitychange',()=>{
  lastFrame=performance.now()
  if(document.hidden){release();ambient(false);lastLit=undefined}
  else if(modeScreen==='play')draw(state)
})
$('pause').onclick=()=>{
  if(modeScreen!=='play')return
  show('paused')
}
function arrive(){
  release()
  cancelAnimationFrame(viewFrame)
  ambient(false);lastLit=undefined;play('landmark-chime')
  modeScreen='view'
  $('hud').hidden=true
  $('collect').innerHTML='<strong>'+names[state.stage-1]+'</strong>收下印章'
  $('postcard').hidden=$('collect').hidden=false
  $('caption').textContent=['01   /   Chinatown Complex','02   /   Sri Mariamman Temple','03   /   Buddha Tooth Relic Temple'][state.stage-1]
  $('collect').focus({preventScroll:true})
  const start=performance.now(),reduced=matchMedia('(prefers-reduced-motion: reduce)').matches
  function update(now){
    const t=reduced?1:Math.max(0,Math.min(1,(now-start)/1050))
    view=t*t*(3-2*t)
    draw(state)
    if(t<1)viewFrame=requestAnimationFrame(update)
  }
  viewFrame=requestAnimationFrame(update)
}
$('collect').onclick=()=>{play('stamp');show(state.stage===3?'won':'stamp')}
function walkTo(goal){
  release()
  path=Game.route(Game.position(state),goal)
  map.focus({preventScroll:true})
}
map.onpointerdown=e=>{
  if(modeScreen!=='play'||e.button!==0)return
  touch=e.pointerType!=='mouse'
  if(!e.isPrimary&&(!gesture||!engine))return
  fingers.set(e.pointerId,e.clientX)
  if(e.isPrimary){
    gesture={id:e.pointerId,x:e.clientX,y:e.clientY,orbit:false,drag:false}
  }else{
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
  if(e.pointerType==='mouse'&&d>6)gesture.orbit=true
  if(gesture.orbit){engine?.orbit((e.clientX-last)/fingers.size);return}
  if(d<=9&&!gesture.drag)return
  gesture.drag=true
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
  const tap=!gesture.orbit&&!gesture.drag
  gesture=stick=null
  $('stick').hidden=true
  return tap
}
map.onpointercancel=map.onlostpointercapture=lift
map.onpointerup=e=>{
  if(lift(e)&&modeScreen==='play')walkTo(engine?engine.pick(e.clientX,e.clientY,state.stage):svgGoal(e))
}
function svgGoal(e){
  const hit=document.elementFromPoint(e.clientX,e.clientY)
  const marker=hit?.closest('[data-stop]')
  const house=hit?.closest('g[id^="house"]')
  const {x,y}=new DOMPoint(e.clientX,e.clientY).matrixTransform(map.getScreenCTM().inverse())
  const ground=City.unproject(x,y)
  return marker?point(Number(marker.dataset.stop)):
    house?City.entrance(Number(house.id.slice(5)),ground):ground
}
window.addEventListener('keydown',e=>{
  if($('options').open||e.ctrlKey||e.altKey||e.metaKey)return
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
  path=[]
  stick=gesture=null
  fingers.clear()
  $('stick').hidden=true
  if(!keys.size)lastFrame=Math.max(lastFrame,performance.now())
  keys.add(key)
},true)
window.addEventListener('keyup',e=>{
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
reset()
