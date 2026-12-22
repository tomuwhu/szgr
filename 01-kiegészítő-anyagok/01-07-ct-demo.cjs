// Futtatás: node 01-07-ct-demo.cjs (csak a Node.js beépített moduljait használja)
const fs = require('node:fs'), path = require('node:path')
const N=128, pi=Math.PI, grid=fn=>Array.from({length:N},(_,i)=>fn(i-63.5))
const disks=[[0,0,51,0.5],[-19,-12,16,0.4],[19,-10,11,-0.35],[5,23,8,0.25],[-14,25,4,-0.3]]
const truth=grid(y=>grid(x=>disks.reduce((s,[a,b,r,v])=>s+v*((x-a)**2+(y-b)**2<r*r),0)))
function reconstruct(count){
  const out=grid(()=>grid(()=>0))
  for(let m=0;m<count;m++){
    const c=Math.cos(pi*m/count), s=Math.sin(pi*m/count)
    // Párhuzamos sugarak. A körlapok húrhosszai adják a pontos vetületet.
    const proj=grid(t=>disks.reduce((sum,[a,b,r,v])=>
      sum+2*v*Math.sqrt(Math.max(0,r*r-(t-a*c-b*s)**2)),0))
    // Ram–Lak-szűrés, egységnyi detektorköz, zérus kiterjesztés
    const filt=proj.map((_,i)=>proj.reduce((sum,v,j)=>{
      const k=i-j
      return sum+v*(k===0?0.25:k%2?-1/(pi*k)**2:0)
    },0))
    out.forEach((row,i)=>row.forEach((_,j)=>{
      const u=(j-63.5)*c+(i-63.5)*s+63.5, k=Math.floor(u), w=u-k
      row[j]+=pi/count*((1-w)*(filt[k]??0)+w*(filt[k+1]??0))
    }))
  }
  const mse=out.reduce((v,row,i)=>v+row.reduce((u,x,j)=>u+(x-truth[i][j])**2,0),0)/(N*N)
  console.log(count,Math.sqrt(mse))
  return out
}
const plots=[truth,reconstruct(12),reconstruct(180)]
let svg='<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 960 360"><rect width="960" height="360" fill="#eff4f7"/>'
plots.forEach((A,n)=>{
  const paths=Array(64).fill('')
  A.forEach((row,i)=>row.forEach((v,j)=>{
    paths[Math.round(63*Math.max(0,Math.min(1,v)))]+='M'+j+' '+i+'h1v1h-1z'
  }))
  svg+='<g shape-rendering="crispEdges" transform="translate('+(12+n*320)+' 10) scale(2.3125)">'
  paths.forEach((p,i)=>{const a=Math.round(i*255/63);svg+='<path fill="rgb('+[a,a,a].join(',')+')" d="'+p+'"/>'})
  svg+='</g><text text-anchor="middle" x="'+(160+n*320)+'" y="340" font-family="Arial" font-size="24" fill="#163048">'+['Eredeti metszet','12 vetületi irány','180 vetületi irány'][n]+'</text>'
})
fs.writeFileSync(path.join(__dirname,'abrak','01-07-ct.svg'),svg+'</svg>')
