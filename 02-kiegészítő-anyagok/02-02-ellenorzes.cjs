const fs=require('node:fs'),assert=require('node:assert/strict');
const html=fs.readFileSync(__dirname+'/02-02-osszeado.html','utf8');
const circuit=require('node:vm').runInNewContext('('+html.slice(html.indexOf('function circuit('),html.indexOf('function draw('))+')');
for(const n of [4,8]){
 const M=2**n,H=M/2,s=x=>x<H?x:x-M;
 for(const m of [0,1]){
  const bins=[0,0,0,0];
  for(let a=0;a<M;a++)for(let b=0;b<M;b++){
   const {r,C,V}=circuit(a,b,n,m);
   const u=m?a-b:a+b,t=m?s(a)-s(b):s(a)+s(b);
   assert.equal(r,(u+M)%M);
   assert.equal(C,Number(m?a>=b:u>=M));
   assert.equal(V,Number(t< -H||t>=H));
   assert.equal(s(r)===t,!V);
   bins[2*C+V]++;
  }
  console.log(n,m?'−':'+',bins);
 }
}
