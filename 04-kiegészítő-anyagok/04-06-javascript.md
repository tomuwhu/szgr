# I.4-06. JavaScript az alapoktól a hálózati adatokig

### 1. Az első program

A megálló kijelzőjén ez álljon: „12-es járat, 7 perc múlva”. A járat azonosítóját és a várakozási időt külön tároljuk, mert az egyik szövegként jelenik meg, a másikkal számolunk.

```js
// A járatszám akár "12A" is lehet.
const jarat = "12";
let perc = 8;
perc = perc - 1;
console.log(jarat + "-es járat, " + perc + " perc múlva");
```

A `const` és a `let` nevet ad egy értéknek. A `let` után létrehozott változó új értéket kaphat. A `const` kötéshez nem rendelhetünk másikat. Az értékadás jobb oldalát a gép előbb kiszámítja, majd az eredményt a bal oldali változóba írja. A `//` után a sor végéig megjegyzés áll. A nyelv megkülönbözteti a kis- és nagybetűket.

**Kipróbálás.** Nyisd meg a [JavaScript-labort](04-06-labor.html). Minden számozott példához szerkeszthető program tartozik. A Futtatás új környezetben indítja a kódot, a `console.log` eredménye az alsó panelen jelenik meg. Írd át a járatot `"7A"` értékre, majd változtasd meg a kiírás szövegét is.

**Verzió.** Az ES-17 itt az [ECMA-262 17. kiadását](https://ecma-international.org/publications-and-standards/standards/ecma-262/), az ECMAScript 2026-ot jelenti. Az ES2017 a korábbi, nyolcadik kiadás. A példák többsége korábbi böngészőkben is ismert nyelvi elemeket használ. A konzolt, az időzítőt és a hálózati hozzáférést a futtatókörnyezet adja.

### 2. Értékek, típusok és operátorok

A felhasználó által beírt perc gyakran szövegként érkezik. A pluszjel számokat összead, szövegeket összefűz. Ha a két operandus egyike szöveg, meglepő lehet az eredmény.

```js
const adat = "7";
console.log(typeof adat, adat + 2);  // string 72
const perc = Number(adat);
console.log(typeof perc, perc + 2);  // number 9
console.log(adat === 7);             // false
console.log(perc === 7);             // true
console.log(67 % 60, Math.floor(67 / 60)); // 7 1
```

| Érték | Szerep |
|---|---|
| `7`, `2.5` | Number, a szokásos számok |
| `42n` | BigInt, tetszőleges pontosságú egész |
| `"12A"` | String, karakterlánc |
| `true`, `false` | Boolean, logikai érték |
| `undefined` | például hiányzó tulajdonság értéke |
| `null` | szándékosan jelzett hiány |
| `Symbol("id")` | egyedi azonosítóként használható érték |

A `===` típusátalakítás nélkül vizsgál egyenlőséget. A `!==` az ellenkező feltétel. A `%` maradékot képez, a `**` hatványoz. A `Number("késik")` eredménye `NaN`. A `Number.isFinite` kiszűri ezt és a végtelen értékeket is.

**Próba.** Az üres szöveg számmá alakítva nulla. Ha az üres mező hiányzó adatot jelent, még az átalakítás előtt vizsgáld meg az `adat.trim() === ""` feltételt.

### 3. Elágazás és hatókör

A nulla perc érvényes adat. Ha egyszerűen az `if (perc)` feltételt használnánk, a nulla ugyanúgy kimaradna, mint a hiányzó érték. Fogalmazzuk meg külön a tartományt és a határeseteket.

```js
const perc = 0;
let uzenet;
if (!Number.isInteger(perc) || perc < 0) {
  uzenet = "Hibás adat";
} else if (perc === 0) {
  uzenet = "Most indul";
} else {
  const egyseg = " perc múlva";
  uzenet = perc + egyseg;
}
console.log(uzenet);
const kozeli = perc >= 0 && perc <= 5;
console.log(kozeli ? "Közel" : "Távol vagy hibás");
```

A `!` tagadás, a `||` logikai VAGY, az `&&` logikai ÉS. A kiértékelés balról jobbra halad, és megáll, ha az eredményt már az első operandus eldönti. Az `if` blokkjai közül az első teljesülő ág fut le. A háromoperandusú `feltétel ? igen : nem` kifejezés értéket ad.

A kapcsos zárójelek blokkot határolnak. Az `egyseg` csak az utolsó ágban érhető el. Az `uzenet` az elágazás előtt jött létre, ezért utána is olvasható.

**Feladat.** Próbáld ki a `-1`, `0`, `5` és `2.5` értéket. Miért ír az utolsó esetben a második sor mégis „Közel” üzenetet? A második ellenőrzésből hiányzik az egészértékűség. Egészítsd ki a feltételt a `Number.isInteger(perc) &&` előtaggal.

### 4. Tömbök és ismétlés

Egy tömbben sorrendben tárolhatjuk a következő indulásokig hátralévő perceket. A legelső elem indexe nulla, az utolsóé a hossz mínusz egy.

```js
const idok = [12, 4, 17];
idok.push(0);
console.log(idok[0], idok.length); // 12 4

let minimum = Infinity;
for (const perc of idok) {
  if (perc < minimum) minimum = perc;
}
console.log("Minimum:", minimum);

for (let i = 0; i < idok.length; i++) {
  console.log(i, idok[i]);
}
```

A `push` módosítja a tömb tartalmát. A `const` miatt az `idok` nevet nem rendelhetjük új tömbhöz, de a meglévő tömb elemei módosíthatók. A `for...of` az értékeket adja, a második ciklusban az index is rendelkezésre áll. Az `i++` eggyel növeli a számlálót.

| Feldolgozott érték | Minimum előtte | Minimum utána |
|---:|---:|---:|
| 12 | ∞ | 12 |
| 4 | 12 | 4 |
| 17 | 4 | 4 |
| 0 | 4 | 0 |

Minden kör után a már látott értékek legkisebbikét őrizzük. Ha törlöd a kezdeti elemeket és a `push` sort, a ciklus egyszer sem fut le. Az eredmény `Infinity` marad. Kijelzés előtt külön kezeld az üres listát, például az `idok.length === 0` feltétellel.

### 5. Függvények és visszatérési értékek

Egyetlen helyen szeretnénk megadni, hogyan kell az éjfélen átnyúló várakozást kiszámítani. A függvény paraméterei helyi nevek. A híváskor megadott argumentumok lesznek az értékeik.

```js
function varakozas(most, indulas) {
  return (indulas - most + 1440) % 1440;
}

const felirat = (perc) =>
  perc === 0 ? "Most indul" : `${perc} perc múlva`;

const eredmeny = varakozas(1438, 7);
console.log(eredmeny);           // 9
console.log(felirat(eredmeny));  // 9 perc múlva
console.log(felirat(0));        // Most indul
```

Az első függvény a `return` utáni értékkel tér vissza. A második nyílfüggvény egyetlen kifejezésből áll, így annak eredményét adja vissza. Ha a nyíl után kapcsos zárójeles blokkot írunk, az értéket külön `return` utasítással kell visszaadni.

A sablonszöveget fordított idézőjel határolja. A dollárjel után kapcsos zárójelbe tett kifejezés helyére annak kiszámított értéke kerül.

**Miért 1440?** A 23.58-kor mért 1438 perc és a 0.07-kor mért 7 perc különbsége negatív lenne. Egy nap hozzáadásával a maradékképzés pozitív tartományban történik. A példa egész, 0 és 1439 közötti perceket és naponta azonos indulást feltételez.

**Próba.** Cseréld a `return` szót a számítás kiírására. Az első függvény ekkor kiírhatja a kilencet, de a hívás eredménye `undefined` lesz.

### 6. Objektumok és hiányzó adatok

Egy indulást több összetartozó tulajdonság ír le. Az objektum a mezőkhöz neveket rendel. A tömb ezzel szemben a sorrendet is nyilvántartja. A két szerkezet egymásba ágyazható.

```js
const sor = {
  jarat: "12A",
  perc: 0,
  megallo: { nev: "Fő tér" }
};
const kulcs = "jarat";
console.log(sor[kulcs], sor.megallo.nev);
console.log(sor.perc ?? "nincs adat"); // 0
console.log(sor.perc || "nincs adat"); // nincs adat
console.log(sor.jarmu?.tipus ?? "ismeretlen");

const { jarat, perc } = sor;
const friss = { ...sor, perc: perc + 3 };
console.log(jarat, sor.perc, friss.perc); // 12A 0 3
```

A pont után egy konkrét tulajdonságnév áll. A szögletes zárójelben kifejezés is használható. A `?.` megáll, ha a bal oldal `null` vagy `undefined`. A `??` csak e két érték esetén választja a jobb oldalát. Ezért megmarad a nulla perc is.

A destrukturálás kiemeli a név szerint megadott mezőket. A `...sor` az objektum saját felsorolható tulajdonságait másolja át. Az ezután megadott `perc` felülírja a másolat korábbi mezőjét.

**Kísérlet.** Írd a program végére, hogy `friss.megallo.nev = "Piac";`, majd írasd ki az eredeti megállót. Mindkét objektum ugyanarra a belső objektumra hivatkozik. A másolat sekély.

### 7. Callback – függvény átadása értékként

A függvényt eltárolhatjuk változóban, és átadhatjuk másik függvénynek. Ha az átvevő meghívja, visszahívási függvényként, angolul callbackként használja. Az átvevő dönti el, mikor, milyen adatokkal és hányszor hívja meg.

```js
function bejar(lista, muvelet) {
  for (const elem of lista) {
    muvelet(elem);
  }
}
function kiir(perc) {
  console.log(perc + " perc");
}

console.log("Kezdés");
bejar([4, 7], kiir);
bejar([4, 7], p => console.log(p * 60, "másodperc"));
console.log("Vége");
```

| Kifejezés | Mi történik? |
|---|---|
| `kiir` | a függvény értékét kapjuk |
| `kiir(4)` | azonnali hívás, kiírja a 4 percet |
| `bejar([4, 7], kiir)` | a bejárás kétszer hívja meg a függvényt |

A program először a két percértéket, majd a 240 és 420 másodpercet írja ki a két határoló üzenet között. Mindkét visszahívás szinkron. A `bejar` csak az összes művelet elvégzése után tér vissza.

**Hibakeresés.** Mi történik a `bejar([4, 7], kiir(4))` esetén? Előbb lefut a `kiir(4)`. Mivel nincs benne értéket adó `return`, a `muvelet` helyére `undefined` kerül. Az első meghívási kísérlet `TypeError` hibával leáll.

### 8. Szűrés, átalakítás, összegzés

A bejárást a tömbök beépített metódusaira is bízhatjuk. A callbackben azt mondjuk meg, milyen feltételt vizsgálunk, vagy milyen új értéket számolunk egy elemből.

```js
const lista = [
  { jarat: "12A", perc: 7 },
  { jarat: "5", perc: 0 },
  { jarat: "8", perc: 14 }
];
const kozeli = lista.filter(s => s.perc <= 10);
const sorok = kozeli.map(s => s.jarat + ": " + s.perc);
sorok.forEach(s => console.log(s));
const osszeg = kozeli.reduce((acc, s) => acc + s.perc, 0);
console.log("Összeg:", osszeg);
console.log(lista.find(s => s.jarat === "8")?.perc);
```

| Metódus | Callback eredménye | A hívás eredménye |
|---|---|---|
| `filter` | maradjon-e az elem? | a két közeli indulás |
| `map` | az új elem | két felirat |
| `forEach` | figyelmen kívül marad | `undefined` |
| `reduce` | következő részösszeg | 7 |
| `find` | megfelel-e az elem? | első találat vagy `undefined` |

Az összegzés nulláról indul. Az első elem után 7, a második után ismét 7 az eredmény. A kezdőérték miatt üres tömbön is értelmezett a művelet.

**Feladat.** Írd ki a közeli járatok átlagos várakozási idejét. Az `osszeg / kozeli.length` eredménye itt 3,5. Ha a szűrés egyetlen elemet sem hagy meg, az osztás előtt külön jelezd, hogy nincs találat.

### 9. Mikor fut le a callback?

A böngésző egy időzítőhöz is átvehet függvényt. A `setTimeout` későbbi végrehajtást kér. A hívó program közben folytatódik, és az időzítő visszatérési értéke egy azonosító.

```js
function ertesites(jarat, kesz) {
  setTimeout(() => {
    kesz(jarat + " megérkezett");
  }, 100);
}

console.log("1. Lekérés");
ertesites("12A", szoveg => console.log("3.", szoveg));
console.log("2. A kijelző még használható");
```

A `jarat` és a `kesz` az `ertesites` helyi paraméterei. A belső nyílfüggvény továbbra is hozzáfér ezekhez a kötésekhez, amikor az `ertesites` már visszatért. Ezt a függvény és a hozzá tartozó lexikális környezet alkotta együttest lezárásnak, angolul closure-nek hívjuk.

**Időrend.** Először az első üzenet jelenik meg. A regisztráció után a második, majd az időzítő callbackje meghívja az átadott függvényt, így kiíródik a harmadik is. A 100 ms a kért késleltetés. A tényleges futás később is elkezdődhet.

**Próba.** Állítsd a késleltetést nullára. A sorrend továbbra is 1, 2, 3. Az időzítő a már futó szinkron kódot nem szakítja félbe.

Ha több lépés egymás eredményére vár, a következő lépést újabb callbackbe ágyazhatnánk. A Promise lehetővé teszi, hogy egymás után írjuk le a függő műveleteket és közös hibakezelést adjunk hozzájuk.

### 10. Promise – egy későbbi eredmény kezelése

A Promise kezdetben függőben lehet (pending). Később teljesülhet egy értékkel (fulfilled), vagy elutasítással zárulhat egy ok miatt (rejected). A két végállapot valamelyikébe jutott Promise eredménye többé nem változik.

```js
function meres(perc) {
  return new Promise((resolve, reject) => {
    setTimeout(() => {
      if (Number.isInteger(perc) && perc >= 0) {
        resolve(perc);
      } else {
        reject(new Error("Érvénytelen mérés"));
      }
    }, 100);
  });
}

meres(7)
  .then(perc => perc * 60)
  .then(mp => console.log(mp, "másodperc"))
  .catch(hiba => console.log("Hiba:", hiba.message))
  .finally(() => console.log("Mérés vége"));
```

A konstruktor azonnal meghívja a neki adott függvényt. Az beállít egy időzítőt. A `meres` visszaadja a Promise-t, a mérési eredmény később érkezik meg. Az első `then` visszatérési értéke 420, ezt kapja meg a következő sikeres ág.

**Próba.** A `meres(-1)` átugorja mindkét sikeres ágat. A `catch` kiírja a hiba okát, a `finally` pedig mindkét esetben lefut. Ha a hibakezelő értékkel tér vissza, a lánc onnan sikeresen folytatódhat. Ha a hibát tovább akarjuk adni, használható a `throw hiba`.

A saját Promise itt egy callbackes időzítőt kapcsol a lánchoz. A `fetch` már eleve Promise-t ad, ezért külön konstruktor nélkül használhatjuk.

### 11. A then lánca és a mikrotaszkok

Minden `then` új Promise-t ad. A sikeres callback visszaadhat egyszerű értéket, visszaadhat másik Promise-t, vagy hibát dobhat. A következő lépés ennek megfelelően kap értéket, várakozik vagy a hibás ágra kerül.

```js
console.log("A");
setTimeout(() => console.log("B"), 0);

Promise.resolve(7)
  .then(perc => {
    console.log("C", perc);
    return Promise.resolve(perc + 1);
  })
  .then(perc => console.log("D", perc));

console.log("E");
```

**Jóslás futtatás előtt.** Írd le az öt betű sorrendjét. A szinkron kód először A-t és E-t ír. A Promise-hoz tartozó reakciók mikrotaszkokként futnak. A böngésző a következő időzítőfeladat előtt feldolgozza az ekkor sorra kerülő mikrotaszkokat, az újonnan felvetteket is. A kimenet A, E, C 7, D 8, B.

**A hiányzó return.** Töröld a `return` szót, de a `Promise.resolve(perc + 1);` sort hagyd meg. A belső Promise létrejön, viszont a callback `undefined` értékkel tér vissza. A következő kiírás D undefined lesz.

Ez különösen fontos a válasz feldolgozásakor. A `.then(r => r.json())` visszaadja a feldolgozás Promise-át. A `.then(r => { r.json(); })` elindítja a feldolgozást, de az eredményt nem kapcsolja a lánchoz. A belső hiba is kikerülhet a közös hibakezelésből.

### 12. JSON – szöveg és JavaScript-érték

A JSON szöveges adatcsere-formátum. Egy JSON-dokumentum egyetlen értéket ír le. Ez lehet objektum, tömb, karakterlánc, szám, logikai érték vagy `null`. A tulajdonságneveket és a szövegeket kettős idézőjel határolja. Megjegyzés és záró vessző nem használható.

```js
const szoveg = '{"jarat":"12A","perc":0,"aktiv":true}';
try {
  const adat = JSON.parse(szoveg);
  console.log(typeof szoveg, typeof adat);
  console.log(adat.jarat, adat.perc);
  if (!Number.isInteger(adat.perc) || adat.perc < 0) {
    throw new TypeError("Hibás perc");
  }
  const uj = { ...adat, perc: adat.perc + 1 };
  console.log(JSON.stringify(uj, null, 2));
} catch (hiba) {
  console.log(hiba.name, hiba.message);
}
```

A `parse` szövegből JavaScript-értéket készít. A `stringify` az ellenkező irányban dolgozik, a harmadik argumentum két szóköznyi behúzást kér. A `try` blokkban keletkező kivétel a `catch` ágra viszi a vezérlést.

**Két eltérő hiba.** A `"perc":0,}` végződés szintaktikai hiba, ezért már az elemzés meghiúsul. A `"perc":"0"` szabályos JSON, de a program számot vár, ezért az ellenőrzés utasítja el. Egy sikeres feldolgozás után az adatok szerkezetét még ellenőrizni kell.

Az `undefined` és a függvény nem JSON-érték. Objektummezőként alapesetben kimaradnak a sorosításból. A nagy pontosságot igénylő hosszú azonosítókat érdemes szövegként átadni.

### 13. A fetch().then() lépésről lépésre

A `fetch(url)` kérést indít. A kapott Promise sikeres értéke egy `Response` objektum. Ekkor már elérhető a státuszkód, de a válasz törzsét még külön el kell olvasni. A labor az alábbi példához helyben előállított adatcímet használ, így internet nélkül is valódi `fetch` fut.

```js
const szoveg = '[{"jarat":"12A","perc":7}]';
const url = "data:application/json," +
  encodeURIComponent(szoveg);

fetch(url)
  .then(valasz => {
    console.log("Státusz:", valasz.status);
    if (!valasz.ok) {
      throw new Error("HTTP " + valasz.status);
    }
    return valasz.json();
  })
  .then(lista => console.log(lista[0].jarat, lista[0].perc))
  .catch(hiba => console.log("Hiba:", hiba.message));
```

| Hol történik a hiba? | Hogyan észlelhető? |
|---|---|
| Nincs kapcsolat a kiszolgálóval | a fetch Promise-a elutasítódhat |
| A szerver 404-et vagy 500-at küld | a válasz megérkezett, `ok` hamis |
| A törzs sérült JSON | a `json()` Promise-a elutasítódik |
| A tartalom más szerkezetű | saját ellenőrzés szükséges |

A `Response.ok` a 200–299 közötti státuszt jelzi. A `json()` feldolgozott értéket szolgáltat, ezért arra már ne hívd meg újra a `JSON.parse` függvényt. A választörzs rendszerint csak egyszer olvasható.

**Próba.** Töröld a szövegből a záró szögletes zárójelet. A státusz továbbra is 200 lehet, de a következő lépés hibát jelez. [MDN – Fetch használata](https://developer.mozilla.org/en-US/docs/Web/API/Fetch_API/Using_Fetch)

### 14. Önálló mini projekt – indulási kijelző

A [mintaállomány](04-06-jaratok.json) alapján készítsük el a következő tíz percben induló járatok listáját. A labor `forras` változója fájlból megnyitva beágyazott mintára, HTTP-kiszolgálóról indítva a mellékelt JSON-fájlra mutat. A forrásválasztóval hibás válaszok is kérhetők.

```js
function ellenoriz(lista) {
  if (!Array.isArray(lista) || !lista.every(s =>
    typeof s?.jarat === "string" && s.jarat.trim() !== "" &&
    Number.isInteger(s.perc) && s.perc >= 0
  )) throw new TypeError("Hibás menetrend");
  return lista;
}

fetch(forras)
  .then(r => {
    if (!r.ok) throw new Error("HTTP " + r.status);
    return r.json();
  })
  .then(ellenoriz)
  .then(lista => lista.filter(s => s.perc <= 10))
  .then(lista => {
    if (!lista.length) console.log("Nincs közeli indulás");
    lista.sort((a, b) => a.perc - b.perc);
    for (const s of lista) {
      const ido = s.perc === 0 ? "most" : s.perc + " perc";
      console.log(s.jarat, ido);
    }
  })
  .catch(e => console.log("Hiba:", e.message))
  .finally(() => console.log("Betöltés vége"));
```

**Ellenőrzés.** A minta eredménye `5 most`, majd `12A 7 perc`. A 14 perces járat kimarad. A `sort` módosítja a szűréskor készült új tömböt. A kivonás előjele határozza meg a számszerű sorrendet.

**Saját weboldalon** a `forras` helyett használd a `"./04-06-jaratok.json"` útvonalat, ha az oldal és az adat ugyanabban a kiszolgált mappában van. A `file:` címről történő fájlbetöltést a böngésző korlátozhatja.

[Labor](04-06-labor.html) · [I.4. fejezet](../04-teruletek.md) · [Tartalomjegyzék](../jegyzet.md)
