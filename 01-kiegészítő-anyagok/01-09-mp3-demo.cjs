// node 01-09-mp3-demo.cjs — FFmpeg + libmp3lame szükséges. Az FFMPEG változóval adható meg az exe útja.
const fs=require('node:fs'),path=require('node:path'),assert=require('node:assert/strict')
const F=44100,N=6*F,pi=Math.PI,seq=(n,f)=>Array.from({length:n},(_,i)=>f(i))
process.chdir(__dirname)
fs.mkdirSync('hangok',{recursive:true});fs.mkdirSync('abrak',{recursive:true})
const run=(...args)=>require('node:child_process').execFileSync(process.env.FFMPEG||'ffmpeg',
 ['-hide_banner','-loglevel','error','-y',...args],{maxBuffer:4000000})
// Saját dallam rövid zajütésekkel és felhangokkal
let seed=1729
const pcm=Buffer.alloc(2*N)
const x=seq(N,i=>{
 const t=i/F,j=Math.floor(t*2),u=t-j/2
 const f=440*2**([0,3,7,10,7,3,-2,5,8,7,3,0][j]/12)
 let v=0
 for(let k=1;k<=20;k++) v+=Math.sin(2*pi*f*k*u)*Math.exp(-u*(3+k/4))/k
 seed=(Math.imul(seed,1664525)+1013904223)>>>0
 const click=(seed/2147483648-1)*Math.exp(-u*65)
 const z=(0.24*v*(1-Math.exp(-u*400))+0.32*click)*Math.min(1,(0.5-u)*40)
 pcm.writeInt16LE(Math.round(z*32767),i*2)
 return pcm.readInt16LE(i*2)/32768
})
const wav='hangok/01-09-eredeti.wav',header=Buffer.alloc(44)
header.write('RIFF');header.writeUInt32LE(36+pcm.length,4);header.write('WAVEfmt ',8)
for(const [i,v] of [[16,16],[24,F],[28,2*F],[40,pcm.length]]) header.writeUInt32LE(v,i)
for(const [i,v] of [[20,1],[22,1],[32,2],[34,16]])header.writeUInt16LE(v,i)
header.write('data',36);fs.writeFileSync(wav,Buffer.concat([header,pcm]))
function inspect(b){
 let p=0,frames=0,maxBack=0,padded=0,types=[0,0,0,0],sample
 while(p<b.length){
   assert.equal(b.readUInt16BE(p),0xfffb);assert.equal(b[p+3]>>6,3)
   const h=b[p+2],rate=[0,32,40,48,56,64,80,96,112,128,160,192,224,256,320][h>>4]
   assert.equal((h>>2)&3,0)
   const pad=(h>>1)&1,len=Math.floor(144000*rate/F)+pad
   if(frames===0) assert.equal(b.toString('ascii',p+21,p+25),'Info')
   else{
     const back=b.readUInt16BE(p+4)>>7
     maxBack=Math.max(maxBack,back);padded+=pad
     const side=seq(17,i=>b[p+4+i].toString(2).padStart(8,'0')).join('')
     for(const pos of [18,77]){
       const type=side[pos+33]==='1'?parseInt(side.slice(pos+34,pos+36),2):0
       types[type]++
     }
     if(frames===5)sample=[p,b.subarray(p,p+6).toString('hex'),back]
   }
   frames++;p+=len
 }
 assert.equal(p,b.length);return {audio:frames-1,padded,maxBack,types,sample}
}
const signals=[x]
for(const r of [32,128]){
 const file='hangok/01-09-'+r+'.mp3'
 run('-i',wav,'-c:a','libmp3lame','-b:a',r+'k','-ar','44100','-id3v2_version','0','-write_xing','1',file)
 const b=fs.readFileSync(file),out=run('-i',file,'-f','f32le','pipe:1')
 assert.equal(out.length,N*4)
 const y=seq(N,i=>out.readFloatLE(i*4));signals.push(y)
 const energy=a=>a.reduce((s,v)=>s+v*v,0)
 console.log(r,b.length,inspect(b),'SNR',10*Math.log10(energy(x)/energy(x.map((v,i)=>v-y[i]))))
}
// Radix-2 FFT, periódusos Hann-ablak, 1,0 s-nál kezdődő keret
function fft(a){
 if(a.length===1)return [[a[0],0]]
 const n=a.length/2,l=fft(a.filter((_,i)=>!(i%2))),r=fft(a.filter((_,i)=>i%2))
 return seq(2*n,k=>{
   const t=-pi*k/n,[x,y]=r[k%n],[u,v]=l[k%n]
   return [u+x*Math.cos(t)-y*Math.sin(t),v+x*Math.sin(t)+y*Math.cos(t)]
 })
}
const M=1024,db=a=>fft(seq(M,i=>a[F+i]*(1-Math.cos(2*pi*i/M))/2)).slice(0,512).map(v=>20*Math.log10(Math.max(1e-8,4*Math.hypot(...v)/M)))
const colors=['#142e4c','#ca4918','#008477']
let svg='<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 960 332" font-family="Arial" font-size="21"><rect width="960" height="332" fill="#f3f6fa"/>'
for(let j=0;j<=5;j++)svg+='<path stroke="#c1ccda" d="M75 '+(50+j*46)+'h860"/><text x="15" y="'+(57+j*46)+'">'+(-20*j)+'</text>'
for(let j=0;j<=4;j++)svg+='<text x="'+(70+j*195)+'" y="313">'+5*j+'</text>'
svg+='<text x="880" y="313">kHz</text><text x="12" y="28">dBFS</text>'
signals.forEach((a,i)=>{
 svg+='<text x="'+(165+i*260)+'" y="28" fill="'+colors[i]+'">'+['Eredeti','32 kbit/s','128 kbit/s'][i]+'</text>'
 svg+='<polyline stroke="'+colors[i]+'" stroke-width="1.8" fill="none" points="'+db(a).map((v,k)=>(75+860*k/512).toFixed(2)+','+(50-2.3*Math.max(-100,v)).toFixed(2)).join(' ')+'"/>'
})
fs.writeFileSync('abrak/01-09-spektrum.svg',svg+'</svg>')

// Önálló MDCT-ellenőrzés, normál hosszú szinuszablak. Nem az MP3 teljes szűrőbankja.
const m=18,w=seq(2*m,n=>Math.sin(pi*(n+0.5)/(2*m)))
const basis=seq(m,k=>seq(2*m,n=>Math.cos(pi*(n+0.5+m/2)*(k+0.5)/m)))
const z=Array(20*m).fill(0)
for(let t=0;t<=z.length-2*m;t+=m){
 const c=basis.map(row=>row.reduce((s,v,n)=>s+v*w[n]*x[t+n],0))
 for(let n=0;n<2*m;n++)z[t+n]+=2/m*w[n]*c.reduce((s,v,k)=>s+v*basis[k][n],0)
}
const e=Math.max(...z.slice(m,-m).map((v,i)=>Math.abs(v-x[i+m])))
assert(e<1e-12);console.log('MDCT max abs',e)
console.log('10–20 kHz csúcsok (dBFS)',signals.map(a=>Math.max(...db(a).slice(233,465))))

