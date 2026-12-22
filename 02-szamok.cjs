"use strict"
// 2. Szöveg, bináris adat és hexadecimális jelölés
const utf8 = new TextEncoder();
const olvas = new TextDecoder("utf-8", { fatal: true });
console.log(0b01000001, 0x41, 65);       // 65 65 65
console.log([...utf8.encode("65")]);    // [54, 53]
console.log(olvas.decode(Uint8Array.of(65))); // A
console.log([...utf8.encode("ő")]);     // [197, 145]
console.log("😀".length, utf8.encode("😀").length); // 2 4

// 3. Mit olvasunk ki egy JavaScript-számból?
function tar(formatum, ertek, kis = false) {
  const meret = Number(formatum.match(/\d+/)[0]) / 8;
  const nezet = new DataView(new ArrayBuffer(meret));
  nezet["set" + formatum](0, ertek, kis);
  return nezet;
}
function bajtok(v) {
  return new Uint8Array(v.buffer, v.byteOffset, v.byteLength);
}
function kiir(v, alap = 2) {
  return Array.from(bajtok(v), b =>
    b.toString(alap).padStart(alap === 2 ? 8 : 2, "0")
  ).join(" ");
}
const pelda = tar("Float64", 42);
console.log(kiir(pelda, 16)); // 40 45 00 00 00 00 00 00
console.log(kiir(tar("Uint8", 42))); // 00101010

// 4. Előjel nélküli 8 bites egész – Uint8
const u8 = tar("Uint8", 173);
console.log(kiir(u8), u8.getUint8(0)); // 10101101 173
console.log(kiir(tar("Uint8", 256)));  // 00000000
console.log(kiir(tar("Uint8", -1)));   // 11111111
console.log(tar("Uint8", 12.9).getUint8(0)); // 12
console.log(new Uint8ClampedArray([300, -1, 2.5, 3.5]));
// [255, 0, 2, 4]

// 5. Előjeles 8 bites egész – kettes komplemens
const i8 = tar("Int8", -37);
console.log(kiir(i8));               // 11011011
console.log(i8.getInt8(0));          // -37
console.log(i8.getUint8(0));         // 219
console.log((~37 + 1) & 255);        // 219
console.log(tar("Int8", 127 + 1).getInt8(0)); // -128

// 6. 16 és 32 bit – tartomány és előjelkiterjesztés
for (const f of ["Int8", "Int16", "Int32"]) {
  const v = tar(f, -37);
  console.log(f, kiir(v, 16), v["get" + f](0));
}
// Int8  db          -37
// Int16 ff db       -37
// Int32 ff ff ff db -37
const a16 = tar("Uint16", 50_000);
console.log(kiir(a16), a16.getInt16(0)); // 11000011 01010000 -15536
const a32 = tar("Uint32", 4_000_000_000);
console.log(kiir(a32, 16), a32.getInt32(0)); // ee 6b 28 00 -294967296

// 7. Bájtsorrend és ugyanazon tár többféle olvasata
const sorrend = tar("Uint32", 0x12345678, true);
console.log(kiir(sorrend, 16));              // 78 56 34 12
console.log(sorrend.getUint32(0, true).toString(16));  // 12345678
console.log(sorrend.getUint32(0, false).toString(16)); // 78563412
const ketBajt = tar("Uint16", 0x1234, false);
console.log(ketBajt.getUint16(0, true));   // 13330
bajtok(ketBajt)[1] = 0xff;
console.log(ketBajt.getUint16(0, false));  // 4863

// 8. Bitek kiválasztása, átírása és eltolása
let allapot = 0b00010101;
console.log((allapot & 1) !== 0);   // true
console.log((allapot >>> 2) & 7);   // 5
allapot |= 1 << 1;                 // hibajelzés be
console.log(kiir(tar("Uint8", allapot))); // 00010111
allapot &= ~(1 << 1);              // hibajelzés ki
allapot ^= 1;                      // üzemkész bit váltása
console.log(kiir(tar("Uint8", allapot))); // 00010100
console.log(-8 >> 1, -8 >>> 1);    // -4 2147483644
console.log(1 << 32, 2 ** 32);     // 1 4294967296

// 9. Fixpontos törtek – a bináris pont helye
function fix16(x, f = 8) {
  if (!Number.isInteger(f) || f < 0 || f > 15)
    throw new RangeError("Érvénytelen törtbitszám");
  const k = Math.round(x * 2 ** f);
  if (!Number.isFinite(k) || k < -32768 || k > 32767)
    throw new RangeError("Nem fér el 16 biten");
  return tar("Int16", k);
}
const fx = fix16(-13.25);
console.log(kiir(fx), fx.getInt16(0) / 256); // 11110010 11000000 -13.25
console.log(fix16(0.1).getInt16(0) / 256);   // 0.1015625

// 10. IEEE 754 – a 32 bites lebegőpontos szám
const f32 = tar("Float32", -13.25);
const w32 = f32.getUint32(0, false);
console.log(kiir(f32, 16));            // c1 54 00 00
console.log(w32 >>> 31);              // 1
console.log((w32 >>> 23) & 255);       // 130
console.log((w32 & 0x7fffff) / 2**23); // 0.65625
console.log(f32.getFloat32(0));        // -13.25
console.log(Math.fround(0.1));         // 0.10000000149011612

// 11. A JavaScript Number 64 bitjének kiolvasása
function mezo64(x) {
  const v = tar("Float64", x);
  const w = v.getBigUint64(0, false);
  const s = Number(w >> 63n);
  const E = Number((w >> 52n) & 0x7ffn);
  const F = w & ((1n << 52n) - 1n);
  return { s, E, F, hex: kiir(v, 16) };
}
const m = mezo64(-13.25);
console.log(m.hex); // c0 2a 80 00 00 00 00 00
console.log(m.s, m.E, m.F); // 1 1026 2955487255461888n
console.log((-1)**m.s * (1 + Number(m.F)/2**52)
            * 2**(m.E - 1023)); // -13.25
console.log(mezo64(0.1).hex); // 3f b9 99 99 99 99 99 9a

// 12. Nulla, szubnormális szám, végtelen és NaN
for (const x of [0, -0, Number.MIN_VALUE, 2**-1022,
                 Infinity, -Infinity, NaN]) {
  const { s, E, F, hex } = mezo64(x);
  console.log(x, s, E, F, hex);
}
console.log(0 === -0, Object.is(0, -0)); // true false
console.log(1 / -0, 0 / 0);             // -Infinity NaN
console.log(Number.isNaN(0 / 0));       // true
console.log(Number.MIN_VALUE / 2);      // 0

// 13. Kerekítési hiba és az egész számok pontossági határa
console.log((0.1).toPrecision(20)); // 0.10000000000000000555
console.log(0.1 + 0.2);             // 0.30000000000000004
console.log(mezo64(0.3).hex);       // 3f d3 33 33 33 33 33 33
console.log(mezo64(0.1 + 0.2).hex); // 3f d3 33 33 33 33 33 34
console.log(Number.EPSILON === 2**-52); // true
console.log(2**53 === 2**53 + 1);       // true
console.log(Number.isSafeInteger(2**53)); // false

// 14. BigInt és a 64 bites egészek
const id = BigInt("9007199254740993");
console.log(id === 9007199254740993n); // true
console.log(BigInt(Number(id)));       // 9007199254740992n
const u64 = tar("BigUint64", id);
console.log(kiir(u64, 16));            // 00 20 00 00 00 00 00 01
console.log(u64.getBigUint64(0));      // 9007199254740993n
const i64 = tar("BigInt64", -3n);
console.log(kiir(i64, 16));            // ff ff ff ff ff ff ff fd
console.log(i64.getBigUint64(0));      // 18446744073709551613n
console.log(BigInt.asIntN(8, 253n));   // -3n
console.log(BigInt.asUintN(8, -3n));   // 253n
console.log(-7n / 3n);                 // -2n

// 15. Nagy egészek bájtonkénti tárolása
function nagyBajtok(n) {
  if (typeof n !== "bigint" || n < 0n)
    throw new RangeError("Nemnegatív BigInt kell");
  const a = [];
  do {
    a.push(Number(n & 255n));
    n >>= 8n;
  } while (n !== 0n);
  return Uint8Array.from(a.reverse());
}
function nagyErtek(a) {
  let n = 0n;
  for (const b of a) n = (n << 8n) | BigInt(b);
  return n;
}
const nagy = (1n << 100n) + 3n;
const sor = nagyBajtok(nagy);
console.log(sor.length, nagyErtek(sor) === nagy); // 13 true
console.log(kiir(sor, 16)); // 10 00 00 00 00 00 00 00 00 00 00 00 03
console.log(kiir(sor));     // az összes tárolt bit

// 16. Összetett adatformátum – egy mérési rekord
const rekord = new DataView(new ArrayBuffer(10));
rekord.setUint8(0, 1);
rekord.setUint16(1, 4660, true);
rekord.setInt16(3, fix16(-13.25).getInt16(0), true);
rekord.setUint32(5, 3600, true);
rekord.setUint8(9, 1);
console.log(kiir(rekord, 16)); // 01 34 12 c0 f2 10 0e 00 00 01
if (rekord.byteLength !== 10 || rekord.getUint8(0) !== 1)
  throw new Error("Ismeretlen rekord");
const meres = {
  id: rekord.getUint16(1, true),
  homerseklet: rekord.getInt16(3, true) / 256,
  masodperc: rekord.getUint32(5, true),
  ervenyes: Boolean(rekord.getUint8(9) & 1)
};
console.log(meres);

// Visszaolvasási próbák
const assert = require("node:assert/strict");
for (let i=0; i<256; i++) {
  const x = tar("Uint8",i);
  assert.equal(x.getInt8(0),i<128?i:i-256);
}
for (const n of [0n, 1n, 128n, 255n, 256n, nagy, 2n**1024n-1n])
  assert.equal(nagyErtek(nagyBajtok(n)),n);
assert.equal(m.F,2955487255461888n);
assert.equal(kiir(rekord,16),"01 34 12 c0 f2 10 0e 00 00 01");
assert.equal(rekord.getInt16(3)/256,-63.0546875);
assert.equal(meres.homerseklet,-13.25);
assert.throws(()=>fix16(128),RangeError);
assert.equal(fix16(-128).getInt16(0),-32768);
assert.equal(mezo64(-0).s,1);
assert.equal(mezo64(Number.MIN_VALUE).F,1n);
console.log("Minden ellenőrzés sikerült.");

