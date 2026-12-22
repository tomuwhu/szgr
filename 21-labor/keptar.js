const lista = document.querySelector("#lista");
const osszeg = document.querySelector("#osszeg");
const hatar = document.querySelector("#hatar");
const uzenet = document.querySelector("#uzenet");
const kulcs = "keptar21.hatar";
const formatum = new Intl.NumberFormat("hu-HU");
let kepek = [];

function kirajzol() {
  const limit = Number(hatar.value);
  const lathato = kepek.filter(k => !limit || k.bajt < limit);
  const meret = lathato.reduce((s, k) => s + k.bajt, 0);
  osszeg.textContent = lathato.length + " kép · " + formatum.format(meret) + " bájt";
  lista.replaceChildren();
  for (const kep of lathato) {
    const sor = document.createElement("li");
    const sav = document.createElement("i");
    sav.style.width = (kep.bajt / 40000 * 100) + "%";
    sor.append(kep.nev, sav, formatum.format(kep.bajt) + " B");
    lista.append(sor);
  }
  console.table(lathato);
}

async function betolt(fajl) {
  try {
    const valasz = await fetch(fajl);
    if (!valasz.ok) throw new Error("HTTP " + valasz.status);
    kepek = await valasz.json();
    kirajzol();
    uzenet.textContent = "Az adatok megérkeztek.";
  } catch (hiba) {
    console.error(fajl, hiba);
    uzenet.textContent = "Sikertelen kérés (" + hiba.message + "). A lista változatlan.";
  }
}

function meres() {
  const adatok = Array.from({length: 60000}, (_, i) => (i * 7919) % 60013);
  performance.mark("kezdet");
  adatok.sort((a, b) => a - b);
  const ido = performance.measure("Képtár – rendezés", "kezdet").duration;
  performance.clearMarks("kezdet");
  performance.clearMeasures("Képtár – rendezés");
  uzenet.textContent = "60 000 szám rendezése " + ido.toFixed(2) + " ms alatt.";
}

function ment(ertek) {
  try {
    if (ertek === null) localStorage.removeItem(kulcs);
    else localStorage.setItem(kulcs, ertek);
    uzenet.textContent = ertek === null ? "A szűrőt töröltük." : "A szűrőt mentettük.";
  } catch {
    uzenet.textContent = "A böngésző nem engedi a beállítás mentését.";
  }
  kirajzol();
}

hatar.onchange = () => ment(hatar.value);
document.querySelector("#torol").onclick = () => { hatar.value = "0"; ment(null); };
document.querySelector("#meres").onclick = meres;
document.querySelector("#betolt").onclick = () => betolt("kepek.json");
document.querySelector("#hiba").onclick = () => betolt("hianyzo.json");
if (location.protocol === "file:") {
  osszeg.textContent = "Indítsd el a helyi kiszolgálót";
  uzenet.textContent = "A 21-labor mappában futtasd a node szerver.cjs parancsot, majd nyisd meg a http://127.0.0.1:8121/ címet.";
  document.querySelectorAll("button, select").forEach(elem => elem.disabled = true);
} else {
  try {
    const regi = localStorage.getItem(kulcs);
    if (["30000","40000"].includes(regi)) hatar.value = regi;
  } catch {}
  betolt("kepek.json");
}
