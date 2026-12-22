const api = "http://127.0.0.1:8127";
const ut = "/api/feladatok";
const elem = id => document.getElementById(id);
function naplo(cim,szoveg,hiba) {
  const panel = document.createElement("details");
  const fej = document.createElement("summary");
  const test = document.createElement("pre");
  fej.textContent = cim;
  if (hiba) fej.className = "hiba";
  test.textContent = szoveg;
  const lista = elem("naplo");
  if (lista.firstChild) lista.firstChild.open = false;
  panel.open = true;
  panel.append(fej,test);
  lista.prepend(panel);
  if (lista.children.length > 12) lista.lastChild.remove();
  lista.scrollTop = 0;
}
async function keres(mod, cim, adat) {
  const op = {method:mod};
  if (adat !== undefined) {
    op.headers = {"Content-Type":"application/json"};
    op.body = typeof adat === "string" ? adat : JSON.stringify(adat);
  }
  const nev = mod + " " + cim;
  let valasz;
  try { valasz = await fetch(api + cim, op); }
  catch {
    naplo(nev + " · nincs olvasható válasz", "Vizsgáld meg a Network és Console panelt.", true);
    throw new Error("Hálózati vagy CORS-hiba. A kérés eredménye nem olvasható.");
  }
  const tartalom = valasz.status === 204 ? null : await valasz.json();
  naplo(nev + " · " + valasz.status, "Kérés törzse\n" + (op.body ?? "—") +
    "\n\nVálasz törzse\n" + (tartalom === null ? "—" : JSON.stringify(tartalom,null,2)), !valasz.ok);
  if (!valasz.ok) throw new Error(valasz.status + " · " + tartalom.hiba);
  return tartalom;
}
let lista = [];
function rajzol() {
  elem("lista").replaceChildren();
  for (const t of lista) {
    const sor = document.createElement("div");
    sor.className = "tetel";
    const felirat = document.createElement("label");
    const jel = document.createElement("input");
    jel.type = "checkbox"; jel.checked = t.kesz;
    jel.onchange = () => fut(async()=>{
      const uj = await keres("PATCH",ut+"/"+t.id,{kesz:jel.checked});
      Object.assign(t,uj);
    });
    felirat.append(jel," " + t.cim);
    const gomb = document.createElement("button");
    gomb.textContent = "Törlés";
    gomb.onclick = () => fut(async()=>{
      await keres("DELETE",ut+"/"+t.id);
      lista = lista.filter(x => x.id !== t.id);
    });
    sor.append(felirat,gomb);elem("lista").append(sor);
  }
  elem("db").textContent = lista.filter(t=>t.kesz).length + " kész / " + lista.length + " feladat";
}
let foglalt = false;
async function fut(muvelet) {
  if (foglalt) return;
  foglalt = true;
  document.querySelectorAll("button,input").forEach(e=>e.disabled=true);
  elem("uzenet").textContent="Kérés folyamatban…";
  try { await muvelet(); elem("uzenet").textContent="A művelet sikerült."; }
  catch (e) { elem("uzenet").textContent=e.message; }
  finally {
    rajzol();
    document.querySelectorAll("button,input").forEach(e=>e.disabled=false);
    foglalt=false;
  }
}
function frissit(){return fut(async()=>{ lista=await keres("GET",ut); });}
document.querySelector("form").onsubmit=e=>{
  e.preventDefault();
  fut(async()=>{
    lista.push(await keres("POST",ut,{cim:elem("cim").value}));
    elem("cim").value="";
  });
};
elem("frissit").onclick=frissit;
elem("rossz").onclick=()=>fut(()=>keres("POST",ut,'{"cim":}'));
elem("ures").onclick=()=>fut(()=>keres("POST",ut,{cim:"   "}));
elem("nincs").onclick=()=>fut(()=>keres("GET",ut+"/0"));
elem("cors").onclick=()=>fut(()=>keres("GET","/cors-proba"));
if (location.protocol === "file:") {
  document.querySelectorAll("button,input").forEach(e=>e.disabled=true);
  elem("uzenet").textContent="A 26-labor mappában indítsd el a node szerver.cjs parancsot, majd nyisd meg a http://127.0.0.1:8126/ címet.";
} else frissit();
