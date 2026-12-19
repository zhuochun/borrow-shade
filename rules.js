const Game = (() => {
  const stops = [13,5,14], names = ['牛车水大厦','马里安曼兴都庙','佛牙寺']
  const point = i => [[38,161,322][i%3],[39,142,235,327,427,555][Math.floor(i/3)]]
  const blocks = [[60,59,184,62,1],[249,59,52,62,1.3],
    [60,163,81,51,1.2],[181,163,64,51,.9],[250,163,51,51,1.2],
    [60,256,81,50,.8],[181,256,120,50,1.1],
    [60,348,81,122,1.5],[181,348,120,58,.8],[181,449,120,85,1.6]]
  const adjacent = i => [i-3,i+3,i%3?i-1:-1,i%3<2?i+1:-1]
    .filter(j=>j>=0&&j<18&&j!==12&&i!==12&&j!==15&&i!==15&&!(i+j===5&&Math.abs(i-j)===3))
  const limit=1410, idleRate=8, speed=31
  function parseClock(value){
    if(!/^([01]\d|2[0-3]):[0-5]\d$/.test(value))return null
    const [h,m]=value.split(':').map(Number)
    return h*60+m
  }
  const validStart=m=>Number.isInteger(m)&&m>=600&&m<=720
  const solarMinute=(start,t)=>start+(900-start)*Math.min(1,t/limit)
  function solar(start,t){
    const u=(solarMinute(start,t)-600)/300
    const high=Math.sin(Math.PI*u)
    return {u,high,damage:.054+.008*high}
  }
  function light(start,t){
    const k=(solarMinute(start,t)-750)/150
    return [-42*Math.sin(k*1.35),23+6*k*k]
  }
  function shadow([x,y,w,h,z],[dx,dy]) {
    const a=dx*z,b=dy*z
    return a<0 ? [[x,y],[x+w,y],[x+w,y+h],[x+w+a,y+h+b],[x+a,y+h+b],[x+a,y+b]]
      : [[x,y],[x+w,y],[x+w+a,y+b],[x+w+a,y+h+b],[x+a,y+h+b],[x,y+h]]
  }
  const covers=[],landmarks=[7,4,9],unitHeight=36
  function cover(kind,x,y,w,d,height){
    covers.push({kind,x,y,w,d,height})
  }
  // Normalised radius and height of each ring in the crown and trunk meshes.
  const profiles={
    trunk:[[0,0],[1,0],[.76,1],[0,1]],
    crown:[[0,-1],[.71,-.72],[1,-.12],[.92,.4],[.59,.82],[0,1]]
  }
  const ring=Array.from({length:10},(_,i)=>[Math.sin(i*Math.PI/5),Math.cos(i*Math.PI/5)])
  function tree(x,y,size){
    const r=Math.min(size,17)
    covers.push({kind:'trunk',x,y,r:1.18,h:17,height:0})
    for(let j=0;j<5;j++){
      const a=j*Math.PI/2+x,radius=j===4?0:r*.44
      covers.push({kind:'crown',x:x+Math.cos(a)*radius,y:y+Math.sin(a)*radius,
        r:r*(j===4?.7:.64),h:r*.58,height:j===4?21:15+j%2*1.5,tone:j})
    }
  }
  function frontage(x,y,span,id,side,reverse=false){
    const count=Math.max(2,Math.round(span/25)),w=span/count
    const dir=reverse?-1:1
    return Array.from({length:count},(_,k)=>{
      const u=(k+.5)*w
      const depth=(id+k+Number(reverse))%3===0?0:((id+k)%2?9:6)
      return {u,w,depth,x:x+dir*(side?depth/2:u),y:y+dir*(side?-u:depth/2)}
    })
  }
  const rows=[]
  blocks.forEach(([x,y,w,d],i)=>{
    if(!landmarks.includes(i)&&i!==1){
      rows.push([x,y+d,w,i,false],[x+w,y+d,d,i,true],[x+w,y,w,i,false,true],[x,y,d,i,true,true])
    }
    tree(x+w+2,y+d-6,10+i%4)
    tree(x+6,y+d+1,11)
  })
  for(let j=0;j<10;j++)rows.push([11,j*60+60,60,j,true])
  for(let j=0;j<10;j++)rows.push([363,j*60,60,j,true,true])
  for(const row of rows){
    const side=row[4]
    for(const {x,y,w,depth} of frontage(...row)){
      if(depth)cover('awning',x,y,side?depth:w,side?w:depth,17)
    }
  }
  for(const x of [183,215,247,279])tree(x,408,14)
  for(let j=0;j<32;j++)tree(353,j*19,17+(j%4)*2)
  for(let j=0;j<12;j++)tree(16,25+j*50,15)
  for(let j=0;j<20;j++)for(const y of [10,584])tree(j*19,y,20)
  function projection(c,[dx,dy]){
    const x=c.x+dx*c.height/unitHeight,y=c.y+dy*c.height/unitHeight
    if(c.kind==='awning'){
      const a=c.w/2,b=c.d/2
      return [[x-a,y-b],[x+a,y-b],[x+a,y+b],[x-a,y+b]]
    }
    const points=[]
    for(const [radius,h] of profiles[c.kind]){
      const a=x+dx*h*c.h/unitHeight,b=y+dy*h*c.h/unitHeight
      if(!radius)points.push([a,b])
      else for(const [u,v] of ring)points.push([a+u*radius*c.r,b+v*radius*c.r])
    }
    points.sort(([a,b],[u,v])=>a-u||b-v)
    function chain(){
      const out=[]
      for(const p of points){
        while(out.length>=2){
          const a=out[out.length-2],b=out[out.length-1]
          if((b[0]-a[0])*(p[1]-a[1])>(b[1]-a[1])*(p[0]-a[0]))break
          out.pop()
        }
        out.push(p)
      }
      out.pop()
      return out
    }
    const lower=chain()
    points.reverse()
    return lower.concat(chain())
  }
  const shadows=(startMinute,t)=>{
    const sun=light(startMinute,t)
    return blocks.map(box=>shadow(box,sun)).concat(covers.map(c=>projection(c,sun)))
  }
  const inside = (p,x,y)=>p.every(([a,b],i)=>{
    const [c,d]=p[(i+1)%p.length]
    return (c-a)*(y-b)>=(d-b)*(x-a)
  })
  function exposed(startMinute,t,x,y){
    const sun=light(startMinute,t)
    if(blocks.some(b=>inside(shadow(b,sun),x,y)))return false
    for(const c of covers){
      const u=Math.abs(x-c.x-sun[0]*c.height/unitHeight),v=Math.abs(y-c.y-sun[1]*c.height/unitHeight)
      if(c.kind==='awning'){
        if(u<=c.w/2&&v<=c.d/2)return false
      }else if(u<=c.r+Math.abs(sun[0])*c.h/unitHeight&&v<=c.r+Math.abs(sun[1])*c.h/unitHeight&&inside(projection(c,sun),x,y))return false
    }
    return true
  }
  const initial=startMinute=>({startMinute,node:3,x:38,y:142,t:0,sun:0,heat:0,burn:0,meters:0,stage:0,end:''})
  const hp=s=>100-.017*s.meters-s.burn
  const position=s=>[s.x,s.y]
  const nodes=Array.from({length:18},(_,i)=>i).filter(i=>adjacent(i).length)
  const gap=([x,y],[u,v])=>Math.hypot(x-u,y-v)
  const nearestNode=p=>nodes.reduce((i,j)=>gap(point(i),p)<gap(point(j),p)?i:j)
  // The union of full-width walking strips includes both pavements and the junctions.
  const strips=nodes.flatMap(i=>adjacent(i).filter(j=>j>i).map(j=>{
    const [x,y]=point(i),[a,b]=point(j)
    return [x-16,y-16,a+16,b+16]
  }))
  const contains=([x,y],[l,t,r,b])=>x>=l&&x<=r&&y>=t&&y<=b
  const walkable=p=>strips.some(rect=>contains(p,rect))
  function destination(p){
    if(walkable(p))return p
    const [x,y]=p
    const candidates=strips.map(([l,t,r,b])=>[Math.max(l,Math.min(r,x)),Math.max(t,Math.min(b,y))])
    return candidates.reduce((a,b)=>gap(p,a)<gap(p,b)?a:b)
  }
  // Check every interval between street boundaries, including corners cut diagonally.
  function clear(p,q){
    const [x,y]=p,dx=q[0]-x,dy=q[1]-y
    const cuts=[0,1]
    for(const rect of strips){
      if(contains(p,rect)&&contains(q,rect))return true
      for(let i=0;i<4;i++){
        const t=i%2?(rect[i]-y)/dy:(rect[i]-x)/dx
        if(t>0&&t<1)cuts.push(t)
      }
    }
    cuts.sort((a,b)=>a-b)
    for(let i=1;i<cuts.length;i++){
      const t=(cuts[i-1]+cuts[i])/2
      if(!walkable([x+t*dx,y+t*dy]))return false
    }
    return true
  }
  function route(p,target){
    const q=destination(target)
    if(gap(p,q)<.001)return []
    if(clear(p,q))return [q]
    // Route around buildings without taking light or future shade into account.
    const points=[...nodes.map(point),p,q],start=points.length-2,end=start+1
    const dist=points.map(()=>Infinity),prev=[],open=new Set(points.keys())
    dist[start]=0
    while(open.size){
      const i=[...open].reduce((a,b)=>dist[a]<dist[b]?a:b)
      if(i===end||!Number.isFinite(dist[i]))break
      open.delete(i)
      for(const j of open){
        const d=dist[i]+gap(points[i],points[j])
        if(d<dist[j]&&clear(points[i],points[j])){dist[j]=d;prev[j]=i}
      }
    }
    const legs=[]
    for(let i=end;prev[i]!==undefined;i=prev[i])legs.unshift(points[i])
    return legs
  }
  function charge(r,dt,meters){
    r.t=Math.min(limit,r.t+dt)
    r.meters+=meters
    r.lit=exposed(r.startMinute,r.t,r.x,r.y)
    r.heat=Math.max(0,Math.min(60,r.heat+(r.lit?dt:-2*dt)))
    if(r.lit){
      r.sun+=dt
      r.burn+=dt*(solar(r.startMinute,r.t).damage+.098*r.heat/60)
    }
    if(hp(r)<=0)r.end='体力耗尽'
    else{
      if(gap(position(r),point(stops[r.stage]))<=10)r.stage++
      if(r.stage===stops.length)r.end='旅行完成'
      else if(r.t>=limit)r.end='时间到了'
    }
  }
  function wait(s,time){
    if(s.end)return s
    const r={...s}
    for(let t=time;t>0&&!r.end;t--)charge(r,Math.min(1,t),0)
    return r
  }
  // Bounded substeps keep small patches of shade, stamp zones and wall collisions
  // detectable even on a slow frame. A blocked diagonal slides along the wall.
  function move(s,dx,dy){
    const d=Math.hypot(dx,dy)
    if(s.end||!d)return s
    const r={...s},n=Math.ceil(d)
    const a=dx/n,b=dy/n
    for(let i=1;i<=n&&!r.end&&s.stage===r.stage;i++){
      let x=r.x+a,y=r.y+b
      if(!walkable([x,y])){
        if(Math.abs(a)>.00001&&walkable([x,r.y])){
          y=r.y
          if(Math.abs(a)>.3*d/n&&walkable([r.x+Math.sign(a)*d/n,y]))x=r.x+Math.sign(a)*d/n
        }else if(Math.abs(b)>.00001&&walkable([r.x,y])){
          x=r.x
          if(Math.abs(b)>.3*d/n&&walkable([x,r.y+Math.sign(b)*d/n]))y=r.y+Math.sign(b)*d/n
        }else break
      }
      const step=Math.hypot(x-r.x,y-r.y)
      if(step<1e-8)break
      r.x=x;r.y=y
      charge(r,step,step)
    }
    r.node=nearestNode(position(r))
    return r
  }
  return {parseClock,validStart,solar,solarMinute,wait,idleRate,speed,move,walkable,frontage,covers,landmarks,exposed,light,profiles,unitHeight,nearestNode,position,route,destination,initial,hp,point,blocks,adjacent,shadows,stops,names,limit}
})()
if(typeof module!=='undefined') module.exports=Game
