const lista = [
  {id: 1, cim: "Az adatmodell megtervezése", kesz: true},
  {id: 2, cim: "Az API válaszának ellenőrzése", kesz: false},
  {id: 3, cim: "A felület tesztelése", kesz: false}
];
let kovetkezo = 4;
function uj(cim) {
  if (typeof cim !== "string" || !cim.trim() || cim.trim().length > 80) return null;
  const elem = {id: kovetkezo++, cim: cim.trim(), kesz: false};
  lista.push(elem);
  return elem;
}
function keres(id) { return lista.find(t => t.id === id); }
function allit(elem, kesz) {
  if (typeof kesz !== "boolean") return null;
  elem.kesz = kesz;
  return elem;
}
function torol(elem) {
  const i = lista.indexOf(elem);
  if (i >= 0) lista.splice(i, 1);
}
module.exports = {lista, uj, keres, allit, torol};
