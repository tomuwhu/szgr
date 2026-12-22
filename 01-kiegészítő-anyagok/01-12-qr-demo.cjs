// node 01-12-qr-demo.cjs — QR 1-L, bájtmód, rögzített 0. maszk, PGZ-dekóder
const fs=require('node:fs'),assert=require('node:assert/strict')
process.chdir(__dirname);fs.mkdirSync('abrak',{recursive:true})
const seq=(n,f)=>Array.from({length:n},(_,i)=>f(i))
function mul(a,b){
 let c=0
 while(b){if(b&1)c^=a;b>>=1;a<<=1;if(a&256)a^=0x11d}
 return c
}
function pow(a,n){let x=1;while(n-->0)x=mul(x,a);return x}
const alpha=n=>pow(2,n),xor=(a,b)=>a^b
assert.equal(new Set(seq(255,alpha)).size,255)
const evalPoly=(p,x)=>p.reduce((v,c)=>mul(v,x)^c,0)
const syn=r=>seq(7,j=>evalPoly(r,alpha(j)))
const zero=a=>a.every(x=>x===0)
let g=[1]
for(let i=0;i<7;i++)g=seq(g.length+1,j=>(g[j]||0)^mul(g[j-1]||0,alpha(i)))
const bits=(x,n)=>x.toString(2).padStart(n,'0')
const text='INFORMATIKA'
const stream='0100'+bits(text.length,8)+Array.from(Buffer.from(text),v=>bits(v,8)).join('')+'0000'
const data=stream.match(/.{8}/g).map(s=>parseInt(s,2))
for(let i=0;data.length<19;i++)data.push(i%2?17:236)
function encode(d){
 const p=d.concat(Array(7).fill(0))
 for(let i=0;i<19;i++){
   const k=p[i];g.forEach((v,j)=>p[i+j]^=mul(k,v))
 }
 return d.concat(p.slice(19))
}
const code=encode(data)
assert(zero(syn(code)))
console.log({g,code})
// Gauss–Jordan-elimináció GF(256) felett
function solve(A,b){
 const n=b.length,M=A.map((row,i)=>row.concat(b[i]))
 for(let j=0;j<n;j++){
   const k=M.findIndex((r,i)=>i>=j&&r[j]!==0)
   if(k<0)return null
   ;[M[j],M[k]]=[M[k],M[j]]
   const inv=pow(M[j][j],254)
   M[j]=M[j].map(v=>mul(v,inv))
   for(let i=0;i<n;i++)if(i!==j){
     const f=M[i][j];M[i]=M[i].map((v,h)=>v^mul(f,M[j][h]))
   }
 }
 return M.map(r=>r[n])
}
// A bemenet kizárólag a vett 26 bájt. A hibahelyeket a dekóder nem kapja meg.
function decode(r,quiet=false){
 const s=syn(r)
 if(zero(s))return r.slice()
 for(let t=1;t<=3;t++){
   const c=solve(seq(t,i=>seq(t,j=>s[i+j])),s.slice(t,2*t))
   if(!c)continue
   const poly=[1,...c.slice().reverse()]
   const idx=seq(26,i=>i).filter(i=>evalPoly(poly,alpha(25-i))===0)
   if(idx.length!==t)continue
   const err=solve(seq(t,j=>idx.map(i=>alpha(j*(25-i)))),s.slice(0,t))
   const out=r.slice();idx.forEach((p,i)=>out[p]^=err[i])
   if(zero(syn(out))){if(!quiet)console.log({poly,idx,err});return out}
 }
 return null
}
// A funkciómodulokat külön jelöljük. Az (x,y) origó a bal felső sarok.
const template=seq(21,()=>Array(21).fill(null))
function set(x,y,v){if(x>=0&&y>=0&&x<21&&y<21)template[y][x]=Number(v)}
for(let i=0;i<21;i++){set(6,i,1-i%2);set(i,6,1-i%2)}
for(const [x,y] of [[3,3],[17,3],[3,17]])for(let i=-4;i<=4;i++)for(let j=-4;j<=4;j++){
 const d=Math.max(Math.abs(i),Math.abs(j));set(x+i,y+j,d!==2&&d!==4)
}
const fmt=0x77c4,bit=i=>(fmt>>i)&1
for(let i=0;i<6;i++)set(8,i,bit(i))
set(8,7,bit(6));set(8,8,bit(7));set(7,8,bit(8))
for(let i=9;i<15;i++)set(14-i,8,bit(i))
for(let i=0;i<8;i++)set(20-i,8,bit(i))
for(let i=8;i<15;i++)set(8,6+i,bit(i))
set(8,13,1)
const cells=[]
for(let x=20,up=true;x>0;x-=2,up=!up){
 if(x===6)x--
 for(let i=0;i<21;i++)for(const u of [x,x-1]){
   const y=up?20-i:i
   if(template[y][u]===null)cells.push([u,y])
 }
}
assert.equal(cells.length,208)
function render(r,name){
 const a=template.map(row=>row.slice())
 cells.forEach(([x,y],i)=>a[y][x]=((r[i>>3]>>(7-i%8))&1)^Number((x+y)%2===0))
 let d=''
 a.forEach((row,y)=>row.forEach((v,x)=>{if(v)d+='M'+(x+4)+' '+(y+4)+'h1v1h-1z'}))
 fs.writeFileSync('abrak/01-12-'+name+'.svg','<svg xmlns="http://www.w3.org/2000/svg" width="290" height="290" viewBox="0 0 29 29" shape-rendering="crispEdges"><rect width="29" height="29" fill="white"/><path d="'+d+'"/></svg>')
}
for(const [label,errors] of [['ep',[]],['egy',[[3,128]]],['harom',[[3,255],[11,255],[22,255]]],['negy',[[3,128],[11,128],[15,128],[22,128]]]]){
 const r=code.slice();for(const [i,e] of errors)r[i]^=e
 console.log(label,syn(r));render(r,label)
 const fixed=decode(r)
 if(errors.length<=3)assert.deepEqual(fixed,code)
 else assert.equal(fixed,null)
}
// Teljes egyhibás teszt
for(let i=0;i<26;i++)for(let v=1;v<256;v++){
 const r=code.slice();r[i]^=v;assert.deepEqual(decode(r,true),code)
}
console.log('6630 egyhibás eset rendben')

// Hét ismert helyű törlés. A törölt pozíciók átmeneti helyettesítője nulla.
const lost=[0,3,7,11,15,19,25],temp=code.slice()
lost.forEach(i=>temp[i]=0)
const fill=solve(seq(7,j=>lost.map(i=>alpha(j*(25-i)))),syn(temp))
lost.forEach((v,j)=>temp[v]=fill[j]);assert.deepEqual(temp,code)
// Két kódszó 8 helyen tér el. Öt ellenőrző bájt átírásával a másik kerül közelebb.
const other=data.slice();other[12]=32 // utolsó A (0x41) helyett B (0x42)
const second=encode(other),wrong=code.slice()
assert.equal(second.filter((v,i)=>v!==code[i]).length,8)
for(let i=19;i<24;i++)wrong[i]=second[i]
assert.deepEqual(decode(wrong,true),second)
console.log('Törlés és félrejavítás ellenőrizve',fill,alpha(22),alpha(14),alpha(3))

