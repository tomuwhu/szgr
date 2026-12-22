"use strict";
// Node.js: node 04-03-algoritmusok.js
// A rendezések helyben dolgoznak. A figyelő opcionális.
function rendez(a, tipus = "kupac", figyel = null) {
  let hasonlitas = 0, csere = 0, veg = a.length;
  function jelez(esemeny, i = -1, j = -1) {
    if (figyel) figyel({ a: a.slice(), esemeny, i, j, veg, hasonlitas, csere });
  }
  function nagyobb(i, j) {
    hasonlitas++;
    jelez("Összehasonlítás", i, j);
    return a[i] > a[j];
  }
  function cserel(i, j) {
    const x = a[i]; a[i] = a[j]; a[j] = x;
    csere++;
    jelez("Csere után", i, j);
  }
  function le(i) {
    while (2*i+1 < veg) {
      let j = 2*i+1;
      if (j+1 < veg && nagyobb(j+1, j)) j++;
      if (!nagyobb(j, i)) break;
      cserel(i, j);
      i = j;
    }
  }
  jelez("Kezdet");
  if (tipus === "buborek") {
    while (veg > 1) {
      let volt = false;
      for (let i=1; i<veg; i++) {
        if (nagyobb(i-1, i)) {
          cserel(i-1, i);
          volt = true;
        }
      }
      veg--;
      jelez("Menet vége");
      if (!volt) break;
    }
  } else {
    for (let i=Math.floor(veg/2)-1; i>=0; i--) le(i);
    jelez("A maximumkupac elkészült");
    while (veg > 1) {
      veg--;
      cserel(0, veg);
      le(0);
      jelez("A kupac helyreállt");
    }
  }
  veg = 0;
  jelez("Rendezett");
  return { hasonlitas, csere };
}

class TombKupac {
  constructor(elobb = (x,y) => x > y) {
    this.a = [];
    this.elobb = elobb;
  }
  get meret() { return this.a.length; }
  elso() { return this.a[0]; }
  betesz(x) {
    const a = this.a;
    let i = a.length;
    a.push(x);
    while (i > 0) {
      const p = Math.floor((i-1)/2);
      if (!this.elobb(x,a[p])) break;
      a[i] = a[p]; i = p;
    }
    a[i] = x;
  }
  kivesz() {
    const a = this.a, eredmeny = a[0], x = a.pop();
    if (!a.length) return eredmeny;
    let i = 0;
    while (2*i+1 < a.length) {
      let j = 2*i+1;
      if (j+1 < a.length && this.elobb(a[j+1],a[j])) j++;
      if (!this.elobb(a[j],x)) break;
      a[i] = a[j]; i = j;
    }
    a[i] = x;
    return eredmeny;
  }
}

class Csomopont {
  constructor(kulcs, szulo = null) {
    this.kulcs = kulcs;
    this.szulo = szulo;
    this.bal = this.jobb = null;
  }
}
class LancoltKupac {
  constructor() { this.gyoker = null; this.meret = 0; }
  elso() { return this.gyoker?.kulcs; }
  // Az 1-től számozott hely elérése a kezdő 1 utáni bitekkel.
  hely(k) {
    if (!Number.isSafeInteger(k) || k < 1 || k > this.meret)
      throw new RangeError("Érvénytelen csomópont");
    let p = this.gyoker;
    for (const bit of k.toString(2).slice(1))
      p = bit === "0" ? p.bal : p.jobb;
    return p;
  }
  betesz(x) {
    const k = this.meret + 1;
    if (k === 1) {
      this.gyoker = new Csomopont(x);
    } else {
      const apa = this.hely(Math.floor(k/2));
      let p = new Csomopont(x, apa);
      if (k%2) apa.jobb = p; else apa.bal = p;
      while (p.szulo && p.szulo.kulcs < x) {
        p.kulcs = p.szulo.kulcs;
        p = p.szulo;
      }
      p.kulcs = x;
    }
    this.meret++;
  }
  kivesz() {
    if (!this.meret) return undefined;
    const max = this.gyoker.kulcs, utolso = this.hely(this.meret);
    if (--this.meret === 0) { this.gyoker = null; return max; }
    const apa = utolso.szulo;
    if (apa.bal === utolso) apa.bal = null; else apa.jobb = null;
    let p = this.gyoker;
    while (p.bal) {
      let q = p.bal;
      if (p.jobb && p.jobb.kulcs > q.kulcs) q = p.jobb;
      if (q.kulcs <= utolso.kulcs) break;
      p.kulcs = q.kulcs; p = q;
    }
    p.kulcs = utolso.kulcs;
    return max;
  }
}
function nyomtato() {
  const sor = new TombKupac((x,y) => x.prioritas > y.prioritas ||
    (x.prioritas === y.prioritas && x.sorszam < y.sorszam));
  let sorszam = 0;
  return {
    felvesz(nev, prioritas) { sor.betesz({nev, prioritas, sorszam:sorszam++}); },
    kovetkezo: () => sor.elso(),
    indit: () => sor.kivesz(),
    get meret() { return sor.meret; }
  };
}

if (typeof module !== "undefined" && module.exports) {
  module.exports = {rendez, TombKupac, LancoltKupac, nyomtato};
  if (require.main === module) {
    for (const t of ["buborek","kupac"]) {
      const a = [4,1,3,2];
      console.log(t, rendez(a,t), a);
    }
    for (const K of [TombKupac,LancoltKupac]) {
      const h = new K();
      for (const x of [9,7,8,2,4,5,10]) h.betesz(x);
      const ki = [];
      while(h.meret) ki.push(h.kivesz());
      console.log(K.name, ki.join(" "));
    }
    const q = nyomtato();
    q.felvesz("A",1); q.felvesz("B",3); q.felvesz("C",3);
    while(q.meret) console.log(q.indit());
  }
}
