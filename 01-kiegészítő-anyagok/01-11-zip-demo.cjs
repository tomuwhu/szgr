// node 01-11-zip-demo.cjs — önálló, egyfájlos ZIP-író, egyetlen fix DEFLATE-blokkal.
// A zlib csak független ellenőrzésre és összehasonlításra szolgál.
const fs=require('node:fs'),path=require('node:path'),zlib=require('node:zlib')
const assert=require('node:assert/strict')
process.chdir(__dirname);fs.mkdirSync('tomorites',{recursive:true})
const seq=(n,f)=>Array.from({length:n},(_,i)=>f(i))
const bits=(x,n)=>n?x.toString(2).padStart(n,'0'):''
const low=(x,n)=>bits(x,n).split('').reverse().join('')
function canonical(lengths){
 const count=Array(16).fill(0),next=[0]
 for(const n of lengths)if(n)count[n]++
 for(let i=1;i<=15;i++)next[i]=2*(next[i-1]+count[i-1])
 return lengths.map(n=>n?bits(next[n]++,n):'')
}
const lit=canonical(seq(288,i=>i<144?8:i<256?9:i<280?7:8))
const dist=canonical(Array(32).fill(5))
const lb=[3,4,5,6,7,8,9,10,11,13,15,17,19,23,27,31,35,43,51,59,67,83,99,115,131,163,195,227,258]
const db=[1,2,3,4,5,7,9,13,17,25,33,49,65,97,129,193,257,385,513,769,1025,1537,2049,3073,4097,6145,8193,12289,16385,24577]
function field(v,base,codes,offset,extra){
 let k=base.length-1
 while(base[k]>v)k--
 return codes[offset+k]+low(v-base[k],Math.max(0,extra(k)))
}
const lenCode=seq(259,i=>i<3?'':field(i,lb,lit,257,k=>k===28?0:(k>>2)-1))
const disCode=seq(32769,i=>i?field(i,db,dist,0,k=>(k>>1)-1):'')
// Pozíciógráf. Minden hosszhoz elég a legközelebbi egyezés a fix táblánál.
function compress(a,greedy=false){
 const n=a.length,prev=new Int32Array(n).fill(-1),last=new Map()
 for(let i=0;i+2<n;i++){
   const k=a.readUIntBE(i,3)
   prev[i]=last.get(k)??-1;last.set(k,i)
 }
 const cost=new Float64Array(n+1),choice=[]
 for(let i=n-1;i>=0;i--){
   cost[i]=lit[a[i]].length+cost[i+1];choice[i]=[1,0]
   const limit=Math.min(258,n-i);let best=2
   for(let j=prev[i];j>=0&&i-j<=32768&&best<limit;j=prev[j]){
     let m=3
     while(m<limit&&a[i+m]===a[j+m])m++
     for(let l=best+1;l<=m;l++){
       const c=lenCode[l].length+disCode[i-j].length+cost[i+l]
       if(greedy||c<cost[i]){cost[i]=c;choice[i]=[l,i-j]}
     }
     best=Math.max(m,best)
   }
 }
 let s='110',tokens=[]
 for(let i=0;i<n;){
   const [l,d]=choice[i]
   s+=d?lenCode[l]+disCode[d]:lit[a[i]]
   tokens.push(d?'('+l+','+d+')':String.fromCharCode(a[i]));i+=l
 }
 s+=lit[256];assert.equal(s.length,cost[0]+10)
 const data=Buffer.alloc(Math.ceil(s.length/8))
 for(let i=0;i<s.length;i++)if(s[i]==='1')data[i>>3]|=1<<(i&7)
 assert.deepEqual(zlib.inflateRawSync(data),a)
 return {data,s,tokens}
}
function crc32(a){
 let c=0xffffffff
 for(const v of a){
   c^=v
   for(let i=0;i<8;i++)c=(c>>>1)^((c&1)?0xedb88320:0)
 }
 return (~c)>>>0
}
const w=v=>{const b=Buffer.alloc(2);b.writeUInt16LE(v);return b}
const d=v=>{const b=Buffer.alloc(4);b.writeUInt32LE(v);return b}
function zip(a,data,name){
 const common=[w(20),w(0),w(8),w(0),w(33),d(crc32(a)),d(data.length),d(a.length),w(name.length),w(0)]
 const head=Buffer.concat([d(0x04034b50),...common,name])
 const dir=Buffer.concat([d(0x02014b50),w(20),...common,w(0),w(0),w(0),d(0),d(0),name])
 return Buffer.concat([head,data,dir,d(0x06054b50),w(0),w(0),w(1),w(1),d(dir.length),d(head.length+data.length),w(0)])
}
function demo(label,a,name='adat.bin'){
 const {data,s,tokens}=compress(a)
 const out=zip(a,data,Buffer.from(name))
 fs.writeFileSync('tomorites/'+label+'.zip',out)
 fs.writeFileSync('tomorites/'+label+path.extname(name),a)
 const z=zlib.deflateRawSync(a,{level:9})
 console.log(label,a.length,tokens.length,s.length,data.length,out.length,z.length,(z[0]>>1)&3)
 if(a.length<30)console.log(tokens,s,data.toString('hex'),crc32(a).toString(16))
}
demo('minta',Buffer.from('ABC'.repeat(7)),'abc.txt')
const periodic=Buffer.from(seq(8192,i=>i%256)),sorted=Buffer.from(periodic).sort(),mixed=Buffer.from(periodic)
let seed=1729
for(let i=mixed.length-1;i>0;i--){
 seed=(Math.imul(seed,1664525)+1013904223)>>>0
 const j=Math.floor((i+1)*seed/4294967296)
 ;[mixed[i],mixed[j]]=[mixed[j],mixed[i]]
}
demo('periodikus',periodic);demo('rendezett',sorted);demo('kevert',mixed)
for(let n=6;n<=14;n++){
 let found=false
 for(let k=0;k<2**n;k++){
   const a=Buffer.from(bits(k,n).replaceAll('0','A').replaceAll('1','B'))
   const g=compress(a,true),o=compress(a)
   if(g.s.length>o.s.length){
     console.log(a.toString(),g.tokens,g.s.length,o.tokens,o.s.length);found=true;break
   }
 }
 if(found)break
}
