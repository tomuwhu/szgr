"use strict";
const elem = id => document.getElementById(id);
const el = elem("el");
const ido = elem("ido");
const kezdet = {AB:4, BD:6, AC:7, CD:5};
const utak = {...kezdet};
const zold = "#00796b", kek = "#415b91";
const hiany = [];
let diagram, graf, elek;
function proba(nev, muvelet) {
  try { muvelet(); }
  catch (hiba) {
    if (!hiany.includes(nev)) hiany.push(nev);
    console.error(nev, hiba);
  }
}

proba("Chart.js", () => {
  diagram = new Chart(elem("diagram"), {
    type: "bar",
    data: {labels:["A – B – D", "A – C – D"],
      datasets:[{data:[0,0], backgroundColor:[zold,kek], borderRadius:6}]},
    options:{responsive:true, maintainAspectRatio:false, animation:false,
      plugins:{legend:{display:false}},
      scales:{y:{beginAtZero:true, suggestedMax:15, ticks:{stepSize:5}}}}
  });
  elem("chartInfo").textContent = "Chart.js · Oszlopra mutatva leolvasható az idő.";
});

proba("vis-network", () => {
  const nodes = [["A",-150,0],["B",0,-83],["C",0,83],["D",150,0]]
    .map(([id,x,y]) => ({id,label:id,x,y}));
  elek = new vis.DataSet();
  graf = new vis.Network(elem("graf"), {nodes, edges:elek}, {
    physics:false, nodes:{shape:"circle",margin:12,color:"#eaf3f4",
      font:{size:19,color:"#17364b"}},
    edges:{smooth:false,font:{size:17,background:"white"}},
    interaction:{dragNodes:false,dragView:false,zoomView:false,hover:true}
  });
  graf.on("click", e => {
    if (e.nodes.length || !e.edges.length) return;
    el.value = e.edges[0];
    kivalaszt();
  });
  elem("visInfo").textContent = "vis-network · A vastagabb él a kiválasztott szakasz.";
  new ResizeObserver(() => graf.fit({animation:false})).observe(elem("graf"));
});

function frissit() {
  const felso = utak.AB + utak.BD;
  const also = utak.AC + utak.CD;
  elem("perc").textContent = ido.value + " perc";
  elem("dontes").textContent = felso === also ? "Azonos menetidő" :
    (felso < also ? "A – B – D" : "A – C – D") + " gyorsabb " + Math.abs(felso-also) + " perccel";
  elem("adatok").textContent = "A–B–D: " + utak.AB + " + " + utak.BD + " = " + felso +
    " perc. A–C–D: " + utak.AC + " + " + utak.CD + " = " + also + " perc.";
  if (diagram) {
    diagram.data.datasets[0].data = [felso,also];
    diagram.update("none");
  }
  if (graf) {
    elek.update(Object.keys(utak).map(id => ({
      id, from:id[0], to:id[1], label: String(utak[id]),
      width: id === el.value ? 6 : 3,
      color: {color:["AB","BD"].includes(id) ? zold : kek, inherit:false}
    })));
    graf.unselectAll();
  }
  proba("KaTeX", () => {
    const tex = "T_{\\min}=\\min(" + felso + "," + also + ")=" +
      Math.min(felso,also) + "\\;\\mathrm{min}";
    katex.render(tex,elem("keplet"),{displayMode:true,throwOnError:true});
    elem("texInfo").textContent = "KaTeX · A két út közül a rövidebb menetideje.";
  });
  if (!document.querySelector('link[href*="katex"]').sheet && !hiany.includes("KaTeX CSS")) hiany.push("KaTeX CSS");
  elem("allapot").textContent = hiany.length ?
    "Betöltési hiba: " + hiany.join(", ") + ". Ellenőrizd a Network panelt, majd töltsd újra az oldalt." :
    "Mindhárom könyvtár elindult.";
}
function kivalaszt() {
  ido.value = utak[el.value];
  frissit();
}
el.onchange = kivalaszt;
ido.oninput = () => {
  utak[el.value] = Number(ido.value);
  frissit();
};
elem("alap").onclick = () => {
  Object.assign(utak,kezdet);
  el.value = "AB";
  kivalaszt();
};
kivalaszt();
