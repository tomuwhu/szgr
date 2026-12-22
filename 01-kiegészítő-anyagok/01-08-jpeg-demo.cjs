// node 01-08-jpeg-demo.cjs  —  8 bites, egyszínkomponensű baseline JPEG
const fs=require('node:fs'), path=require('node:path'), assert=require('node:assert/strict')
const save=(name,data)=>fs.writeFileSync(path.join(__dirname,'abrak','01-08-'+name),data)
const seq=(n,f)=>Array.from({length:n},(_,i)=>f(i))
const mat=f=>seq(8,i=>seq(8,j=>f(i,j)))
const C=mat((u,i)=>u?Math.cos(Math.PI*(2*i+1)*u/16)/2:1/Math.sqrt(8))
const tr=A=>mat((i,j)=>A[j][i])
const mul=(A,B)=>mat((i,j)=>A[i].reduce((s,a,k)=>s+a*B[k][j],0))
const dct=X=>mul(mul(C,X),tr(C)), idct=F=>mul(mul(tr(C),F),C)
const round=x=>Math.sign(x)*Math.floor(Math.abs(x)+0.500000000001)
const clip=x=>Math.min(255,Math.max(0,round(x)))
// T.81, K melléklet, világosságkomponenshez adott példatáblák
const Q=[16,11,10,16,24,40,51,61,12,12,14,19,26,58,60,55,14,13,16,24,40,57,69,56,14,17,22,29,51,87,80,62,18,22,37,56,68,109,103,77,24,35,55,64,81,104,113,92,49,64,78,87,103,121,120,101,72,92,95,98,112,100,103,99]
const zig=[]
for(let s=0;s<=14;s++){
  const row=seq(8,i=>i).filter(i=>s-i>=0&&s-i<8)
  for(const i of s%2?row:row.reverse()) zig.push(8*i+s-i)
}
const bits=(x,n)=>x.toString(2).padStart(n,'0')
function table(id,counts,values){
  const codes={}; let k=0,code=0
  counts.forEach((n,i)=>{
    for(let j=0;j<n;j++) codes[values[k++]]=bits(code++,i+1)
    assert(code<2**(i+1)); code*=2
  })
  assert.equal(k,values.length)
  return {codes,data:[id,...counts,...values]}
}
const dc=table(0,[0,1,5,1,1,1,1,1,1,0,0,0,0,0,0,0],seq(12,i=>i))
const ac=table(16,[0,2,1,3,3,2,4,3,5,5,4,4,0,0,1,125],Array.from(Buffer.from(
'01020300041105122131410613516107227114328191a1082342b1c11552d1f02433627282090a161718191a25262728292a3435363738393a434445464748494a535455565758595a636465666768696a737475767778797a838485868788898a92939495969798999aa2a3a4a5a6a7a8a9aab2b3b4b5b6b7b8b9bac2c3c4c5c6c7c8c9cad2d3d4d5d6d7d8d9dae1e2e3e4e5e6e7e8e9eaf1f2f3f4f5f6f7f8f9fa','hex')))
const word=x=>[x>>8,x&255]
const segment=(m,a)=>[255,m,...word(a.length+2),...a]
function jpeg(name,N,pixel,scale){
  const q=Q.map(v=>Math.max(1,clip(v*scale)))
  const data=[255,216,...segment(224,[74,70,73,70,0,1,1,0,0,1,0,1,0,0]),
    ...segment(219,[0,...zig.map(i=>q[i])]),...segment(192,[8,...word(N),...word(N),1,1,17,0]),
    ...segment(196,[...dc.data,...ac.data]),...segment(218,[1,1,0,0,63,0])]
  let prev=0,stream='',err=0,nz=0
  function send(t,run,v){
    const n=v?Math.floor(Math.log2(Math.abs(v)))+1:0
    const code=t.codes[run*16+n],amp=n?bits(v<0?v+2**n-1:v,n):''
    assert(code);stream+=code+amp
    if(N===8)console.log(run,v,code,amp)
  }
  for(let y=0;y<N;y+=8)for(let x=0;x<N;x+=8){
    const X=mat((i,j)=>pixel(x+j,y+i)-128),F=dct(X)
    const Z=F.flat().map((v,i)=>round(v/q[i]))
    const R=idct(mat((i,j)=>Z[8*i+j]*q[8*i+j]))
    const exact=idct(F)
    X.forEach((row,i)=>row.forEach((v,j)=>{
      assert(Math.abs(exact[i][j]-v)<1e-8)
      err+=(clip(128+R[i][j])-128-v)**2
    }))
    send(dc,0,Z[0]-prev); prev=Z[0];let run=0
    for(const k of zig.slice(1)){
      if(!Z[k]){run++;continue}
      while(run>=16){send(ac,15,0);run-=16}
      send(ac,run,Z[k]);run=0;nz++
    }
    if(run)send(ac,0,0)
    if(N===8){
      console.log(zig.map((k,i)=>Z[k]?[i,k,F.flat()[k].toFixed(3),Z[k]]:null).filter(Boolean))
      console.log('Első sor',R[0].map(v=>clip(128+v)),stream)
    }
  }
  const len=stream.length
  stream+='1'.repeat((8-len%8)%8)
  for(let i=0;i<stream.length;i+=8){
    const b=parseInt(stream.slice(i,i+8),2);data.push(b);if(b===255)data.push(0)
  }
  data.push(255,217);save(name+'.jpg',Buffer.from(data))
  console.log(name,{bits:len,bytes:data.length,AC:nz,MSE:err/N**2,PSNR:10*Math.log10(255**2*N**2/err)})
}
jpeg('blokk',8,(x,y)=>140+(x<4?32:-32)+(y<4?8:-8),1)
function test(x,y){
  const r=Math.hypot(x-64,y-64)
  return clip(45+0.9*x+0.3*y+(r<46?55:0)-(r<22?95:0)+22*Math.cos(0.007*x*x+0.13*y))
}
for(const [name,scale] of [['finom',0.25],['alap',1],['durva',4]])jpeg(name,128,test,scale)

