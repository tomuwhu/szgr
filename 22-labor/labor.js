const eset = document.querySelector("#eset");
const valt = document.querySelector("#valt");
const jegy = document.querySelector("#jegy");
const szamitas = document.querySelector("#szamol");
const futas = document.querySelector("#futas");
const probak = {
  cimke:["Kattints a Második csoport feliratra. A jobb oldali mezőnek kell fókuszt kapnia.","Elements → label[for]. Ellenőrizd a célmező azonosítóját."],
  gomb:["Kattints a Számítás gombra. Csak számítást várunk, beküldést nem.","Elements → button[type]. A Console-ban figyeld a submit eseményt."],
  szin:["Kattints a Számítás gombra. Az árnak zöldnek kell lennie.","Elements → Computed → color. Melyik szabály a nyertes?"],
  meret:["A fehér jegynek a szaggatott kereten belül kell maradnia.","Computed → box-sizing. Hasonlítsd össze a két szélességet."],
  tipus:["Számolj 2 és 3 fővel. Az elvárt eredmény 5 fő és 6 000 Ft.","Sources → penztar.js → const letszam. Nézd meg az a és b típusát."],
  kivetel:["Nyisd meg a Console panelt és kattints a Számítás gombra. Hol szakad meg a futás?","Sources → Pause on uncaught exceptions. Ellenőrizd a cel értékét."],
  ido:["Kattints a Két gyors kérés gombra. Várj két másodpercet. Az újabb ajánlat 6 000 Ft.","Console → válaszok sorrendje. Sources → ker függvény. A kérés ideje és a válasz ideje eltér."]
};
function beallit(javitott) {
  ++menet;
  utolso = 0;
  const nev = eset.value;
  hiba = javitott ? "" : nev;
  valt.setAttribute("aria-pressed", String(javitott));
  valt.textContent = javitott ? "Hibás változat" : "Javított változat";
  document.querySelector("#utasitas").textContent = probak[nev][0];
  document.querySelector("#sugo").textContent = probak[nev][1];
  document.querySelector("details").open = false;
  document.querySelector("#cimke").htmlFor = hiba === "cimke" ? "elso" : "masodik";
  szamitas.type = hiba === "gomb" ? "submit" : "button";
  jegy.className = hiba;
  futas.hidden = nev !== "ido";
  szamitas.hidden = !futas.hidden;
  elso.disabled = masodik.disabled = !futas.hidden;
  urlap.reset();
  document.querySelector("#ar").textContent = "—";
  naplo.textContent = javitott ? "Javított állapot. Ismételd meg a próbát." : "Hibás állapot. Indítsd el a próbát.";
}
valt.onclick = () => beallit(Boolean(hiba));
eset.onchange = () => beallit(false);
document.querySelector("#alap").onclick = () => beallit(false);
beallit(false);
