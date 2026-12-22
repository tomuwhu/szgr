const adat = require("./modell.cjs");
async function olvas(req) {
  if (req.headers["content-type"]?.split(";")[0].trim() !== "application/json")
    throw {kod:415, hiba:"JSON-t várunk."};
  let szoveg = "";
  req.setEncoding("utf8");
  for await (const darab of req) {
    szoveg += darab;
    if (szoveg.length > 4096) throw {kod:413, hiba:"Túl hosszú kérés."};
  }
  try { return JSON.parse(szoveg); }
  catch { throw {kod:400, hiba:"Hibás JSON-szintaxis."}; }
}
module.exports = async function vezerlo(req, res) {
  const mod = req.method;
  function valasz(kod, adat) {
    res.statusCode = kod;
    if (kod === 204) return res.end();
    res.setHeader("Content-Type","application/json; charset=utf-8");
    res.end(JSON.stringify(adat));
  }
  function hiba(kod, uzenet) { valasz(kod, {hiba:uzenet}); }
  const talalat = /^\/api\/feladatok(?:\/(\d+))?$/.exec(req.url);
  if (!talalat) return hiba(404,"Ismeretlen útvonal.");
  const egy = !!talalat[1];
  const engedely = egy ? ["GET","PATCH","DELETE"] : ["GET","POST"];
  if (!engedely.includes(mod)) {
    res.setHeader("Allow",engedely.join(", ") + ", OPTIONS");
    return hiba(405,"Nem támogatott művelet.");
  }
  try {
    const test = ["POST","PATCH"].includes(mod) ? await olvas(req) : null;
    if (!egy && mod === "GET") return valasz(200, adat.lista);
    if (mod === "POST") {
      const uj = adat.uj(test?.cim);
      if (!uj) return hiba(422,"A cím 1–80 karakter legyen.");
      res.setHeader("Location","/api/feladatok/" + uj.id);
      return valasz(201,uj);
    }
    const elem = adat.keres(Number(talalat[1]));
    if (!elem) return hiba(404,"Nincs ilyen feladat.");
    if (mod === "GET") return valasz(200,elem);
    if (mod === "PATCH") {
      const friss = adat.allit(elem,test?.kesz);
      if (!friss) return hiba(422,"A kesz mező logikai értéket vár.");
      return valasz(200,friss);
    }
    adat.torol(elem);
    return valasz(204);
  } catch (e) { hiba(e.kod || 500,e.hiba || "Kiszolgálási hiba."); }
};
