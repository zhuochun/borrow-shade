const Traveler=(()=>{
  const {at}=City
  // Atlas coordinates are anchored at the feet, not the outer edges of each hat.
  const frames=[
    [[195,309],[479,309],[771,309],[1059,309]],
    [[191,624],[477,619],[769,624],[1050,621]],
    [[190,929],[478,924],[775,929],[1063,924]],
    [[191,1245],[476,1239],[765,1244],[1060,1239]]
  ]
  const tops=[0,314,626,933]
  function pose(dx,dy,phase,walking){
    const row=dy>.91?0:dy<-.91?3:dy>=0?1:2
    const col=walking?Math.floor(phase*2/Math.PI)%4:1
    const [cx,feet]=frames[row][col],top=tops[row]
    const flip=dx<0&&row!==0&&row!==3?-1:1
    const h=(feet-top+1)*.121
    return `<ellipse rx="8.4" ry="2.7" fill="#39203745"/>
      <g transform="scale(${flip} 1)">
        <svg x="-13.31" y="${1-h}" width="26.62" height="${h}" overflow="hidden"
          viewBox="${cx-110} ${top} 220 ${feet-top+1}">
          <use href="#qingAtlas"/>
        </svg>
      </g>`
  }
  function poster(kind,stage){
    if(!['stamp','won','mission'].includes(kind)){
      const left=kind==='late'||kind==='tired'?887:0
      return `<svg viewBox="${left} 0 887 887" overflow="hidden" aria-hidden="true">
        <image href="./art/portraits.webp" width="1774" height="887"/>
      </svg>`
    }
    const stamps=names.map((name,i)=>at(51+i*99,106,`<g transform="rotate(${[-9,6,-5][i]})" fill="none" stroke="${i<stage?'#d23f29':'#9f9174'}" stroke-width="3">
      <circle r="46" stroke-dasharray="5 2"/><circle r="40"/>
      <path d="${['M-23 6v-26h46V6Zm0-17h46M-23-2h46M-12-20V6M0-20V6M12-20V6','M-22 6h44L6-26H-6ZM-17-3h34M-12-12h24M-8-20H8','M0-29v7M-23-12Q0-16 0-24q0 8 23 12ZM-26 0Q0-5 0-12q0 7 26 12ZM-16 0v9h32V0'][i]}"/>
      <text stroke="none" fill="${i<stage?'#d23f29':'#78684c'}" text-anchor="middle" y="24" font-size="10" font-weight="900">${name}</text></g>`)).join('')
    return '<svg viewBox="0 53 300 106" role="img" aria-label="'+names.join('、')+'">'+stamps+'</svg>'
  }
  return {pose,poster}
})()
