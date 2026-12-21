// Artwork shared by the journal, souvenir print and route review.
const Traveler=(()=>{
  const at=(x,y,s)=>`<g transform="translate(${x} ${y})">${s}</g>`
  const ink='#173d39',red='#b63d2a'
  const pen='Diary,"Kaiti SC",KaiTi,serif'
  // A page follows the actual visit order, including a subset of the stops.
  const visited=ids=>ids.map(id=>Game.stops.find(stop=>stop.id===id))
  function poster(kind,ids){
    const portraits={paused:'pause',tired:'tired',late:'late'}
    if(portraits[kind])return '<img class="portrait" alt="" src="./art/'+portraits[kind]+'.webp">'
    if(kind!=='won')return ''
    return '<div class="stamps">'+visited(ids).map(stop=>
      '<img src="./art/'+stop.stampAsset+'.webp" alt="'+stop.name+'纪念邮票">').join('')+'</div>'
  }
  function mark(canvas,stop,arrival){
    canvas.width=canvas.height=440
    const c=canvas.getContext('2d')
    c.translate(199,218);c.rotate(-.21)
    c.strokeStyle=c.fillStyle=red;c.lineCap='round'
    const circle=(r,w)=>{c.lineWidth=w;c.beginPath();c.arc(0,0,r,0,Math.PI*2);c.stroke()}
    circle(164,6);circle(154,2.5);circle(106,3.5)
    function arc(text,top,r){
      const dir=top?1:-1
      c.textAlign='center'
      const step=Math.PI*.77/(text.length-1)
      for(let i=0;i<text.length;i++){
        c.save()
        c.rotate((i-(text.length-1)/2)*step*dir)
        c.fillText(text[i],0,-dir*r)
        c.restore()
      }
    }
    c.font='bold 33px Georgia,serif'
    arc('SINGAPORE',true,119)
    arc(Game.level.meta.postmark,false,143)
    c.font='bold 34px Georgia,serif'
    for(const x of [-133,133])c.fillText('✦',x,12)
    c.font='bold 42px Georgia,serif'
    c.fillText(arrival,0,59)
    c.beginPath();c.moveTo(-96,13);c.lineTo(96,13);c.stroke()
    c.save();c.scale(2.58,2.58)
    c.stroke(new Path2D(stop.postcard.seal))
    c.restore()
    // Broken ink leaves soft, irregular flecks in the cancellation.
    c.globalCompositeOperation='destination-out'
    for(let i=0;i<3900;i++)c.fillRect(Math.sin(i*297.61)*168,Math.sin(i*413.178)*168,1.5,1)
  }
  function paper(canvas,seal,photo,stamp,state,clock){
    canvas.width=1800;canvas.height=1560
    const s=state.stage,stop=Game.lastStop(state)
    const arrive=clock(Game.solarMinute(state.startMinute,state.t))
    const c=canvas.getContext('2d')
    const finish=c.createLinearGradient(0,0,1800,1560)
    finish.addColorStop(0,'#fff9e7');finish.addColorStop(.57,'#fffdf2');finish.addColorStop(1,'#faedcf')
    c.fillStyle=finish;c.fillRect(0,0,1800,1560)
    let seed=19
    for(let i=0;i<69000;i++){
      seed=seed*16807%2147483647
      const x=seed%1800
      seed=seed*16807%2147483647
      c.fillStyle=i%2?'#ab783c16':'#73522e13'
      c.fillRect(x,seed%1560,i%3?2:5,1)
    }
    c.imageSmoothingQuality='high'
    c.drawImage(photo,58,58,1684,1160)
    c.strokeStyle='#3d291e32';c.lineWidth=3
    c.strokeRect(58,58,1684,1160)
    c.fillStyle=red
    c.font='italic 73px Georgia,serif'
    c.fillText(String(s).padStart(2,'0'),78,1337)
    c.strokeStyle='#ad684c';c.lineWidth=2.5
    c.beginPath();c.moveTo(199,1278);c.lineTo(181,1347);c.stroke()
    c.fillStyle=ink;c.font='bold 82px '+pen
    c.fillText(stop.name,230,1343,870)
    c.fillStyle='#3b665b';c.font='italic 48px Georgia,serif'
    c.fillText(stop.english,83,1416,1010)
    c.strokeStyle='#bd966b87';c.lineWidth=2
    c.beginPath();c.moveTo(80,1441);c.lineTo(1090,1441);c.stroke()
    c.fillStyle='#41524a';c.font='49px '+pen
    c.fillText(stop.postcard.note,77,1511,1030)
    c.save()
    c.shadowBlur=11;c.shadowColor='#3627144a';c.shadowOffsetY=6
    c.translate(1579,1278);c.rotate(.104)
    c.drawImage(stamp,-115,-171,230,342)
    c.restore()
    c.save()
    c.translate(1342,1317);c.rotate(-.085)
    c.strokeStyle='#a33127ac';c.lineWidth=4
    for(let j=-2;j<=2;j++){
      c.beginPath()
      for(let x=142;x<335;x++)c.lineTo(x,j*19+Math.sin(x*.058)*5)
      c.stroke()
    }
    c.restore()
    c.fillStyle=ink;c.font='34px '+pen
    c.fillText(clock(state.startMinute)+' 出发  ·  '+arrive+' 抵达',1190,1503)
    c.fillStyle='#6e553b';c.font='28px '+pen
    c.fillText('踩影子 · Borrowing Shade',1190,1541)
    mark(seal,stop,arrive)
  }
  const shade='#155e84',sun='#c8442d'
  // Both paper sizes and the diary spread use one projection and one trace.
  function mapData(trail){
    const paths=Game.level.walkables.filter(r=>!r.hiddenOnMinimap).map(({a,b,points,x,y,radius:r,center})=>{
      if(points)return 'M'+points.join('L')+'Z'
      if(!r)return 'M'+a+'L'+b
      if(center)[x,y]=center
      const arc='A'+r+','+r+' 0 0 1 '
      return 'M'+[x-r,y]+arc+[x+r,y]+arc+[x-r,y]+'Z'
    })
    const {minX,minY,maxX,maxY}=Game.level.bounds
    const x=minX-14,y=minY-14,w=maxX-minX+28,h=maxY-minY+28
    const segments=[],heat=new Map()
    let prev=Game.point(Game.level.start),total=0,exposed=0
    for(const p of trail){
      if(p.lit){
        heat.set(p.street,(heat.get(p.street)||0)+p.duration)
        exposed+=p.duration
      }
      total+=p.duration
      const color=p.lit?sun:shade
      if(segments.at(-1)?.color!==color)segments.push({color,d:'M'+prev})
      const next=[Math.round(p.x),Math.round(p.y)]
      if(next[0]!==prev[0]||next[1]!==prev[1])segments.at(-1).d+='L'+next
      prev=next
    }
    const hot=[...heat].sort((a,b)=>b[1]-a[1])[0]?.[0]
    const note=!hot||exposed<total*.08?'一路踩着影子，风吹过来真舒服。':
      hot+'那一段真晒，下次早点拐进阴凉里。'
    return {paths,segments,bounds:[x,y,w,h],prev,note}
  }
  function itinerary(c,{trail,arrivals,stamps,ids}){
    const stops=visited(ids)
    const {paths,segments,bounds:[x,y,w,h],note}=mapData(trail)
    c.save()
    c.translate(0,1560)
    c.fillStyle='#faf2d9';c.fillRect(0,0,1800,688)
    c.strokeStyle='#a5704777';c.lineWidth=2.5
    c.setLineDash([13,11]);c.beginPath();c.moveTo(0,1);c.lineTo(1800,1);c.stroke();c.setLineDash([])
    c.save()
    const factor=Math.min(610/w,535/h)
    c.translate(350-w*factor/2,305-h*factor/2)
    c.scale(factor,factor);c.translate(-x,-y)
    c.lineJoin=c.lineCap='round'
    const lines=(d,color,width)=>{c.strokeStyle=color;c.lineWidth=width;c.stroke(new Path2D(d))}
    for(const d of paths)lines(d,'#d3b98a',8)
    for(const {color,d} of segments)lines(d,color,12)
    c.font='bold 26px Georgia';c.textAlign='center'
    stops.forEach((goal,i)=>{
      const [x,y]=Game.point(goal)
      c.fillStyle=ink;c.beginPath();c.arc(x,y,22,0,Math.PI*2);c.fill()
      c.fillStyle='#fff7e1';c.fillText(i+1,x,y+9)
    })
    c.restore()
    c.font='38px '+pen
    for(const [i,label] of ['阴凉处','太阳下'].entries()){
      c.fillStyle=i?sun:shade;c.fillText('● '+label,146+i*233,625)
    }
    c.fillStyle=ink;c.font='bold 55px '+pen;c.fillText('阿晴的散步手账',714,100)
    c.fillStyle=red;c.font='68px Signature, cursive';c.fillText('Borrowing Shade',1240,103)
    c.fillStyle='#465c4f';c.font='39px '+pen;c.fillText(note,715,169,1000)
    const spacing=Math.min(342,1030/stops.length),scale=Math.min(1,spacing/324)
    for(const [i,stop] of stops.entries()){
      const stamp=stamps.get(stop.id)
      const cx=1204+spacing*(i-(stops.length-1)/2)
      c.save()
      c.translate(cx,371);c.scale(scale,scale);c.rotate([-.073,.053,-.06][i%3])
      c.shadowColor='#46281555';c.shadowBlur=17;c.shadowOffsetY=6
      c.drawImage(stamp,-96,-144,192,288)
      c.restore()
      const seal=document.createElement('canvas')
      mark(seal,stop,arrivals[i])
      c.drawImage(seal,cx+7,379,167*scale,167*scale)
      c.save()
      c.fillStyle=ink;c.font='36px '+pen;c.textAlign='center'
      c.fillText(stop.name,cx,585,spacing-19)
      c.font='italic 33px Georgia';c.fillText(arrivals[i],cx,637)
      c.restore()
    }
    c.restore()
  }
  function showSheet(full,title){
    const sheet=document.getElementById('photoSheet'),img=document.getElementById('photoPreview')
    if(!sheet||!img)return
    img.src=full.toDataURL('image/png')
    img.alt=title
    sheet.onclick=e=>{if(e.target===sheet)sheet.close()}
    sheet.showModal()
  }
  function save(canvas,seal,name,trip){
    const full=document.createElement('canvas')
    full.width=canvas.width;full.height=canvas.height+(trip?688:0)
    const c=full.getContext('2d')
    c.drawImage(canvas,0,0)
    c.drawImage(seal,1135,1098)
    if(trip)itinerary(c,trip)
    const filename='踩影子 · '+name+'.png'
    full.toBlob(blob=>{
      if(!blob){notice('这张照片没洗好，再试一次吧。');return}
      const ua=typeof navigator!=='undefined'?navigator.userAgent||'':''
      if(/MicroMessenger|Xiaohongshu|Weibo|QQ\/|Bytedance|Instagram|FBAN|FBAV/i.test(ua)){
        showSheet(full,filename)
        return
      }
      const ios=/iPad|iPhone|iPod/.test(ua)||(/Macintosh/.test(ua)&&navigator.maxTouchPoints>1)
      if(ios){
        try{
          const file=new File([blob],filename,{type:'image/png'})
          if(navigator.canShare?.({files:[file]})){
            navigator.share({files:[file],title:'踩影子 · '+name}).catch(err=>{
              if(err?.name!=='AbortError')showSheet(full,filename)
            })
            return
          }
        }catch{}
        showSheet(full,filename)
        return
      }
      const link=document.createElement('a')
      link.href=URL.createObjectURL(blob)
      link.download=filename
      link.click()
      setTimeout(()=>URL.revokeObjectURL(link.href),30000)
    })
  }
  return {at,poster,paper,save,mapData,visited}
})()
