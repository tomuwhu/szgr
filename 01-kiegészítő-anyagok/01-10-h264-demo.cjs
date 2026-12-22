// node 01-10-h264-demo.cjs — FFmpeg + libx264, trace_headers
const fs=require('node:fs'),cp=require('node:child_process'),assert=require('node:assert/strict')
process.chdir(__dirname)
for(const dir of ['videok','abrak'])fs.mkdirSync(dir,{recursive:true})
const ff=process.env.FFMPEG||'ffmpeg'
const run=(input,args)=>cp.execFileSync(ff,['-loglevel','error','-y',...args],{input,maxBuffer:64000000})
const W=640,H=360,N=120,L=W*H,step=L*3/2
const input=['-f','rawvideo','-s','640x360','-pix_fmt','yuv420p','-r','24','-i','pipe:0']
const {sin,cos,sqrt,exp,hypot,max,min}=Math
let seed=1234567
const rand=()=>((seed=(1664525*seed+1013904223)>>>0)/4294967296)
function put(buf,x,y,col){
 if(x<0||y<0||x>=W||y>=H)return
 for(let c=0;c<3;c++)buf[3*(x+W*y)+c]=min(255,max(0,Math.round(col[c])))
}
// Csillagmező, gázóriás és gyűrűje
const sky=Buffer.alloc(3*L)
for(let y=0;y<H;y++)for(let x=0;x<W;x++){
 const d=exp(-((y-290+0.38*x)**2)/11000)*(1+0.14*cos(0.06*x+sin(y/10)))
 put(sky,x,y,[5+9*d,10+19*d,27+36*d])
}
for(let j=0;j<1250;j++){
 const x=Math.floor(W*rand()),y=Math.floor(H*rand()),a=rand()**3
 if(a>0.94)for(const d of [-1,1]){put(sky,x+d,y,[70,88,103]);put(sky,x,y+d,[70,88,103])}
 put(sky,x,y,[45+205*a,60+182*a,93+160*a])
}
for(let y=0;y<H;y++)for(let x=0;x<W;x++){
 const u=(x-418)/101,v=(y-153)/101,r=hypot(u,v),b=0.28*u+0.96*v,a=0.96*u-0.28*v
 const s=hypot(a,b/0.24)
 if(r<=1){
  const z=sqrt(1-r*r),l=0.11+0.89*max(0,-0.65*u-0.55*v+0.52*z)
  const t=b-0.24*z+0.014*sin(9*a+3*b),h=0.5+0.27*sin(23*t)+0.13*cos(67*t)+0.07*sin(164*t)
  put(sky,x,y,[(175+77*h)*l,(87+122*h)*l,(53+101*h)*l+12])
 }
 if(s>1.26&&s<1.96&&(s<1.64||s>1.71)&&(b>0||r>1)){
  const l=(0.74+0.14*sin(112*s)+0.08*cos(69*s))*(a>0.6&&b<0.24?0.31:1)
  put(sky,x,y,[238*l,196*l,150*l])
 }
}
// A hold merev képi eltolása (4,−1) pixel képenként
const moon=[]
for(let j=-54;j<=54;j++)for(let i=-54;i<=54;i++){
 const u=i/54,v=j/54,r=hypot(u,v)
 if(r>1)continue
 const z=sqrt(1-r*r),t=0.8+0.1*sin(18*u+cos(23*v))+0.08*cos(23*v+sin(25*z))+0.09*rand()
 const l=(0.10+0.90*max(0,-0.53*u-0.66*v+0.52*z))*t
 moon.push([i,j,[160*l+6,218*l+9,248*l+18]])
}
const rgb=Buffer.alloc(3*L*N)
for(let t=0;t<N;t++){
 const frame=rgb.subarray(3*L*t,3*L*(t+1));sky.copy(frame)
 for(const [i,j,c] of moon)put(frame,80+4*t+i,259-t+j,c)
}
const raw=run(rgb,[...input.map(s=>s==='yuv420p'?'rgb24':s),'-pix_fmt','yuv420p','-f','rawvideo','pipe:1'])
assert.equal(raw.length,N*step)
const Y=(t,x,y)=>raw[t*step+x+y*W]
function sad(t,x,y,dx,dy){
 let sum=0
 for(let j=0;j<16;j++)for(let i=0;i<16;i++)
  sum+=Math.abs(Y(t,x+i,y+j)-Y(t-1,x+i+dx,y+j+dy))
 return sum
}
const costs=[]
for(let dy=-8;dy<=8;dy++)for(let dx=-8;dx<=8;dx++)costs.push([sad(60,304,176,dx,dy),dx,dy])
console.log('SAD',sad(60,304,176,0,0),costs.sort((a,b)=>a[0]-b[0]).slice(0,3))
const diff=Buffer.alloc(3*L)
for(let y=0;y<H;y++)for(let x=0;x<W;x++){
 const v=Y(60,x,y)
 diff[x+3*W*y]=v
 diff[x+W+3*W*y]=min(255,4*Math.abs(v-Y(59,x,y)))
 const inside=hypot(x-320,y-199)<=54
 diff[x+2*W+3*W*y]=min(255,4*Math.abs(v-Y(59,x-(inside?4:0),y+(inside?1:0))))
}
run(diff,['-f','rawvideo','-s','1920x360','-pix_fmt','gray','-i','pipe:0','-frames:v','1','abrak/01-10-hiba.png'])
for(const [name,gop,cabac,b] of [['intra',1,1,0],['p-cavlc',120,0,0],['p-cabac',120,1,0],['b-cabac',120,1,2]]){
 const file='videok/01-10-'+name+'.mp4'
 const opts='keyint='+gop+':scenecut=0:bframes='+b+':b-adapt=0:b-pyramid=none:cabac='+cabac+':ipratio=1:pbratio=1:ref=1:8x8dct=0:threads=1'
 run(raw,[...input,'-c:v','libx264','-preset','medium','-qp','26','-x264-params',opts,'-movflags','+faststart',file])
 const out=run(null,['-i',file,'-f','rawvideo','-pix_fmt','yuv420p','pipe:1'])
 assert.equal(out.length,raw.length)
 let e=0
 for(let t=0;t<N;t++)for(let k=t*step;k<t*step+L;k++)e+=(raw[k]-out[k])**2
 const log=cp.spawnSync(ff,['-hide_banner','-i',file,'-c:v','copy','-bsf:v','trace_headers','-f','null','-'],{encoding:'utf8',maxBuffer:8000000}).stderr
 const flag=Number(log.match(/entropy_coding_mode_flag.*= (\d)/)[1]);assert.equal(flag,cabac)
 const types=[0,0,0]
 for(const m of log.matchAll(/\bslice_type\s+\d+\s+= (\d+)/g))types[Number(m[1])%5]++
 const packets=Array.from(log.matchAll(/Packet: (\d+) bytes/g),m=>Number(m[1]))
 console.log('Packets',packets.length,packets.reduce((a,b)=>a+b,0))
 console.log(name,fs.statSync(file).size,10*Math.log10(255**2*N*L/e),flag,types)
}


