const elso = document.querySelector("#elso");
const masodik = document.querySelector("#masodik");
const urlap = document.querySelector("#urlap");
const naplo = document.querySelector("#naplo");
const penz = new Intl.NumberFormat("hu-HU");
let hiba = "";
let utolso = 0;
let menet = 0;

function szamol() {
  if (!urlap.reportValidity()) {
    document.querySelector("#ar").textContent = "—";
    naplo.textContent = "Mindkét csoport létszáma 0 és 99 közötti egész legyen.";
    return;
  }
  const a = hiba === "tipus" ? elso.value : elso.valueAsNumber;
  const b = hiba === "tipus" ? masodik.value : masodik.valueAsNumber;
  const letszam = a + b;
  const fizetendo = letszam * 1200;
  const cel = document.querySelector(hiba === "kivetel" ? "#arr" : "#ar");
  cel.textContent = penz.format(fizetendo) + " Ft";
  naplo.textContent = "Létszám " + letszam + " fő. A számítás lefutott.";
}

function ker(ar, keses) {
  const indulas = menet;
  const azonosito = ++utolso;
  setTimeout(() => {
    if (indulas !== menet) return;
    console.log("Válasz", azonosito, ar, "Legutóbbi kérés", utolso);
    if (hiba !== "ido" && azonosito !== utolso) return;
    document.querySelector("#ar").textContent = penz.format(ar) + " Ft";
    naplo.textContent = "Megjelenített válasz " + azonosito + ". Összeg " + ar + " Ft.";
  }, keses);
}

document.querySelector("#szamol").onclick = szamol;
urlap.onsubmit = esemeny => {
  esemeny.preventDefault();
  naplo.textContent = "Beküldési esemény történt. A labor leállította a navigációt.";
};
document.querySelector("#futas").onclick = () => {
  naplo.textContent = "Két kérés indult. A második ajánlat a mérvadó.";
  ker(2400, 1100);
  ker(6000, 150);
};
