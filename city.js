// All paths use the same ground coordinates as the simulation.
const City=(()=>{
  const project=(x,y)=>[x-.56*y,.30*x+.60*y]
  const unproject=(u,v)=>[(.6*u+.56*v)/.768,(v-.3*u)/.768]
  const many=(n,f)=>Array.from({length:n},(_,i)=>f(i)).join('')
  const group=(transform,body)=>`<g transform="${transform}">${body}</g>`
  const at=(x,y,body)=>group(`translate(${x} ${y})`,body)
  const plane=body=>group('matrix(1 .3 -.56 .6 0 0)',body)
  const rect=(x,y,w,h,c)=>`<rect x="${x}" y="${y}" width="${w}" height="${h}" fill="${c}"/>`
  const dot=(x,y,r,c)=>`<circle cx="${x}" cy="${y}" r="${r}" fill="${c}"/>`
  const line=(d,c,w=1)=>`<path d="${d}" stroke="${c}" stroke-width="${w}" fill="none"/>`
  const white='#fff1c9',ink='#213f46'
  const defs=`<defs>
    <pattern id="paving" width="106" height="106" patternUnits="userSpaceOnUse">
      <rect width="106" height="106" fill="#fff0c9"/>
      <image href="./art/paving.webp" width="106" height="106" opacity=".63"/>
    </pattern>
    <radialGradient id="silk" cx=".35" cy=".26" r=".77"><stop stop-color="#ffbc56"/><stop offset=".5" stop-color="#ed4323"/><stop offset="1" stop-color="#8f1421"/></radialGradient>
    <linearGradient id="awningShade" x2="0" y2="1"><stop stop-color="#522340" stop-opacity=".54"/><stop offset="1" stop-color="#522340" stop-opacity="0"/></linearGradient>
    <linearGradient id="road"><stop stop-color="#806c65"/><stop offset=".45" stop-color="#b0957e"/><stop offset="1" stop-color="#836e65"/></linearGradient>
    <radialGradient id="fade"><stop stop-color="#111"/><stop offset=".42" stop-color="#262626"/><stop offset="1" stop-color="#fff"/></radialGradient>
    <mask id="sight" maskUnits="userSpaceOnUse" x="-950" y="-600" width="1900" height="1600">
      <rect x="-950" y="-600" width="1900" height="1600" fill="white"/>
      <circle id="cutout" r="20" fill="url(#fade)"/>
    </mask>
    <image id="qingAtlas" href="./art/qing.webp" width="1254" height="1254"/>
    <image id="shopsAtlas" href="./art/shops.webp" width="1363" height="1154"/>
    <image id="placesAtlas" href="./art/places.webp" width="1254" height="1254"/>
    <g id="lamp">
      <path d="M0 -4V6" stroke="#53253a" stroke-width=".45"/>
      <ellipse rx="2.5" ry="2.9" fill="url(#silk)"/>
      <ellipse rx="1.4" ry="2.9" stroke="#ffbd5c80" stroke-width=".2" fill="none"/>
      <path d="M-1 -2.7H1M-1 2.7H1M0 3V5" stroke="#ffd55c" stroke-width=".8"/>
    </g>
  </defs>`
  const use=(id,x,y)=>`<use href="#${id}" x="${x}" y="${y}"/>`
  const ground=plane(rect(-420,-370,1200,1200,'url(#paving)')+
    [0,360].map(x=>rect(x-14,-250,28,1050,'url(#road)')+line(`M${x} -250v1050`,white,.6)+
      many(80,i=>rect(x-7,i*11-200,.6,5,white)+rect(x+7,i*11-200,.6,5,white))+
      [39,142,235,327,427,555].map(y=>many(9,i=>rect(x-13+i*3,y-5,1.7,10,white))).join('')).join('')+
    [39,142,235,327,427].map(y=>line(`M18 ${y-14}h324 M18 ${y+14}h324`,'#dfaf7b',.7)).join(''))
  // Cropping in SVG keeps the original alpha and shares one decoded image per sheet.
  const shops=[
    [23,7,399,368],[446,10,426,365],[915,5,419,371],
    [22,379,396,384],[456,380,417,381],[916,378,424,381],
    [14,770,427,378],[455,766,420,383],[907,760,432,389]
  ]
  const places=[
    [14,0,408,423],[429,9,430,405],[866,9,388,413],
    [0,429,413,370],[415,435,439,358],[858,436,396,363],
    [26,800,362,445],[410,821,413,414],[832,838,422,393]
  ]
  function sprite(sheet,id,x,y,w,h){
    const region=(sheet==='shops'?shops:places)[id].join(' ')
    return `<svg x="${x}" y="${y}" width="${w}" height="${h}" viewBox="${region}" preserveAspectRatio="none" overflow="hidden"><use href="#${sheet}Atlas"/></svg>`
  }
  const rows=[
    [2,0,1,4,5],null,[3,1],[7,2],null,[6,0],[8,5,4],null,[2,7,6],null,
    [5,1],[4,0,8]
  ]
  const landmarks={1:2,4:1,7:3,9:0}
  const volumes=[]
  function building([x,y,w,h],i){
    const front=y+h,landmark=landmarks[i]
    const [u,v]=project(x,front)
    const palette=rows[i]||[i%9,(i+2)%9,(i+5)%9]
    const pitch=w/palette.length
    const art=[]
    // Place far assets before their neighbours. A slight shear aligns the
    // shopfront bases to the street; the landmark renders already have perspective.
    function add(sheet,id,left,bottom,W,H,skew){
      art.push(group(`matrix(1 ${skew} 0 1 ${left} ${bottom})`,
        sprite(sheet,id,0,-H,W,H)))
      return {left,right:left+W,top:bottom-H,bottom:bottom+skew*W}
    }
    const faces=[]
    if(i===9||i===7||i===1){
      for(const edge of [0,w]){
        const [a,b]=project(x+edge,front-8)
        art.push(at(a,b,sprite('places',edge?6:5,-15,-32,32,34)))
      }
    }
    if(landmark!==undefined){
      if(i===7){
        const [a,b]=project(x,front-70)
        add('shops',6,a,b,65,53,.23)
      }
      const W=[132,65,67,103][landmark]
      const H=[109,60,60,85][landmark]
      faces.push(add('places',landmark,u+(w-W*.75)/2,v+w*.24,W,H,.03))
    }else{
      for(let k=palette.length-1;k>=0;k--){
        const id=palette[k],W=pitch*1.33,H=W*[.89,.85,.97,.9,.94,.96,.81,.94,.91][id]
        faces.push(add('shops',id,u+k*pitch-1,v+.3*k*pitch+1,W,H,.255))
      }
    }
    volumes.push({i,x,y,w,h,faces})
    const threshold=plane(rect(x-1,front-14,w+2,16,'#b08359')+rect(x-1,front-14,w+2,14,'#eed0a1')+rect(x-2,front,w+6,9,'url(#awningShade)'))
    return '<g id="house'+i+'">'+threshold+art.join('')+'</g>'
  }
  const extras=[[60,496,78,75,1],[182,580,119,48,1]]
  for(let row=-2;row<7;row++){
    for(const x of [-124,382]) extras.push([x,60+row*94,101,66,1])
    if(row<0||row>5) for(const x of [60,181]) extras.push([x,60+row*94,101,60,1])
  }
  const buildings=[...Game.blocks,...extras].map((box,i)=>({box,i})).sort((a,b)=>a.box[1]-b.box[1]||a.box[0]-b.box[0])
  const treeLine=[[-20,0],[20,1],[342,2],[382,3]]
  const streetLife=[]
  function ornament(x,y,id,w,h){
    const [a,b]=project(x,y)
    streetLife.push({z:b,art:at(a,b,`<ellipse cy="-.4" rx="${w*.28}" ry="${w*.105}" fill="#45222f40"/>`+
      sprite('places',id,-w/2,-h,w,h))})
  }
  for(const [x,row] of treeLine){
    for(let k=0;k<21;k++){
      const y=k*39-109+row*5+(k%3)*4
      if([39,142,235,327,427,555].some(j=>Math.abs(j-y)<13))continue
      const id=[4,6,4,5,4,4,6][(row*2+k)%7]
      const size=28+((k+row)*7%12)
      ornament(x,y,id,id===6?size*.7:size,id===6?size*1.15:size*.83)
    }
  }
  for(const [x,y,id] of [[66,129,8],[143,131,7],[300,128,8],[62,220,8],[245,220,7],[134,313,7],[205,313,8],[67,478,7],[193,411,7],[294,414,8],[100,66,5],[240,564,6]]){
    ornament(x,y,id,id===8?14:21,id===8?12:20)
  }
  const trees=streetLife.sort((a,b)=>a.z-b.z).map(o=>o.art).join('')
  const festoons=[142,327,427].map(y=>{
    const [a,b]=project(y===427?180:60,y-10)
    const w=y===427?115:235
    return group(`matrix(1 .3 0 1 ${a} ${b-22})`,line(`M0 0Q${w/2} 10 ${w} 0`,ink,.32)+
      many(Math.floor(w/13),k=>{const t=(k*13+6)/w;return use('lamp',t*w,3+20*t*(1-t))}))
  }).join('')
  const contact=plane(buildings.map(({box:[x,y,w,h]})=>rect(x-1,y+8,w+3,h-5,'#72362720')+
    rect(x-2,y+h-1,w+4,6,'#78372222')).join(''))
  const world=defs+ground+contact+plane('<g id="shade" fill="#4c6992" opacity=".76"></g>')+
    buildings.map(({box,i})=>building(box,i)).join('')+trees+festoons+
    '<g id="landing"></g><g id="markers"></g><g id="walker"></g>'
  function occludes({faces},p){
    const [x,y]=project(...p)
    return faces.some(f=>x>f.left-4&&x<f.right+4&&y>f.top-4&&y<f.bottom)
  }
  function entrance(id,p){
    const box=volumes.find(b=>b.i===id)
    if(!box)return p
    const {x,y,w,h}=box
    return [Math.max(x,Math.min(x+w,p[0]+12)),y+h+14]
  }
  return {world,volumes,occludes,entrance,project,unproject,at,dot,line,rect,use}
})()
