"use strict";
const assert = require("node:assert/strict");
const v = new DataView(new ArrayBuffer(8));
function units(x) {
  if (!Number.isFinite(x)) throw new RangeError("Véges Number szükséges");
  v.setFloat64(0, x, false);
  const w = v.getBigUint64(0, false);
  const E = (w >> 52n) & 2047n;
  const F = w & ((1n << 52n) - 1n);
  const N = E ? ((1n << 52n) + F) << (E - 1n) : F;
  return w >> 63n ? -N : N;
}
function round(N, scale = 1074) {
  const sign = N < 0n ? -1 : 1;
  if (N < 0n) N = -N;
  const s = BigInt(Math.max(scale - 1074, N.toString(2).length - 53, 0));
  let q = N >> s;
  const twice = 2n * (N - (q << s)), den = 1n << s;
  if (twice > den || (twice === den && q % 2n)) q++;
  return sign * (Number(q) * 2 ** (Number(s) - scale));
}
const total = a => a.reduce((s,x) => s + units(x), 0n);
const exact = a => round(total(a));
function dot(a,b) {
  assert.equal(a.length,b.length);
  return round(a.reduce((s,x,i) => s + units(x)*units(b[i]),0n),2148);
}
const naive = a => a.reduce((s,x) => s+x,0);
function tree(a,l=0,h=a.length) {
  if (h-l<2) return h===l ? 0 : a[l];
  const m = Math.floor((l+h)/2);
  return tree(a,l,m)+tree(a,m,h);
}
function kahan(a) {
  let s=0,c=0;
  for (const x of a) {
    const y=x-c,t=s+y;
    c=(t-s)-y;
    s=t;
  }
  return s;
}
function neumaier(a) {
  let s=0,c=0;
  for (const x of a) {
    const t=s+x;
    c += Math.abs(s)>=Math.abs(x) ? (s-t)+x : (x-t)+s;
    s=t;
  }
  return s+c;
}
function twoSum(a,b) {
  const s=a+b,z=s-a;
  return [s,(a-(s-z))+(b-z)];
}
module.exports={units,round,total,exact,dot,naive,tree,kahan,neumaier,twoSum};
if (require.main===module) {
  const M=Number.MAX_VALUE,m=Number.MIN_VALUE,A=2**54,B=2**108,d=2**27;
  assert.equal(exact([M,M,-M]),M);
  assert.equal(exact([M,2**970]),Infinity);
  assert.equal(exact([1,2**-53]),1);
  assert.equal(exact([1,3*2**-53]),1+2**-51);
  assert.equal(dot([-m],[0.5]),-0);
  assert.equal(dot([m],[1.5]),2*m);
  assert.equal(dot([d+1,-d],[d-1,d]),-1);
  assert.deepEqual(twoSum(A,1),[A,1]);
  assert.equal(exact([0.1,0.2,-0.3]),2**-55);
  assert.throws(()=>units(Infinity),RangeError);
  const methods={naive,tree,kahan,neumaier,exact};
  for(const a of [[A,1,-A],[B,A,1,-A,-B]])
    console.log(Object.values(methods).map(f=>f(a)));
  let state=42;
  function random() {
    state=(Math.imul(1664525,state)+1013904223)>>>0;
    return state/2**32;
  }
  const rows=Object.keys(methods).map(name=>({name,hits:0,max:0,sum:0}));
  for(let t=0;t<4096;t++) {
    const a=Array(16).fill([A,1,-A]).flat();
    for(let i=a.length-1;i>0;i--) {
      const j=Math.floor(random()*(i+1));
      [a[i],a[j]]=[a[j],a[i]];
    }
    assert.equal(total(a),units(16));
    for(const r of rows) {
      const error=Math.abs(methods[r.name](a)-16);
      r.hits+=Number(error===0);
      r.max=Math.max(r.max,error);
      r.sum+=error;
    }
  }
  console.table(rows.map(({name,hits,max,sum})=>({name,hits,max,MAE:sum/4096})));
}
