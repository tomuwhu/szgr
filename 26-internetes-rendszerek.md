# V.3. Internetes rendszerek működése

### V.3.1. Egy kattintás útja

Egy hallgató beírja az „A jegyzet átolvasása” címet, majd a Hozzáadás gombra kattint. A feladat megjelenik a listában. A lap újratöltése után is ott marad. Hol tárolódott az új sor, és kitől kapta a 4-es azonosítót?

![A feladatlista bal oldalán az új tétel, jobb oldalán a POST kérés és a 201-es válasz látható.](26-feladatlista.png)

A [mintaprojektben](26-labor.zip) a böngésző csak a címet küldi el. Az azonosítót és a kezdőállapotot a szerver rendeli hozzá. A jobb oldali naplóban ezért a válasz több adatot tartalmaz, mint a kérés. A felület a szerver által elfogadott változatot jeleníti meg.

A **frontend** kezeli a felhasználóval való párbeszédet. A **backend** fogadja a kéréseket, érvényesíti a szolgáltatás szabályait és kezeli a közös adatokat. A **fullstack** kifejezés a kliensoldaltól a szerveroldalig terjedő teljes alkalmazásra, illetve az ezeket átfogó fejlesztési munkára utal.

Az [V.2. fejezetben](25-protokollok.md) a HTTP üzeneteit vizsgáltuk. Most azt követjük végig, hogyan lesz ezekből az üzenetekből egy működő alkalmazás.

### V.3.2. Hol fut a program, és hol él az adat?

A webalkalmazás két oldalán akár ugyanaz a programozási nyelv is használható. A mintában a JavaScript a Chrome-ban és a Node.js környezetében is fut. A két program külön memóriát használ. A böngészőből elérhető `document` a megnyitott oldalhoz tartozik, a szerver pedig egymástól független böngészőablakok kéréseit is fogadhatja.

```text
Böngésző                         Node.js
┌────────────────────┐           ┌────────────────────────┐
│ Felület és űrlap   │  HTTP     │ A felület fájljai     │
│ index.html         │ ◀──────── │ 127.0.0.1:8126         │
│ nezet.js           │           └────────────────────────┘
│                    │  kérés    ┌────────────────────────┐
│ A lista másolata   │ ────────▶ │ API a 8127-es porton  │
│                    │ ◀──────── │ Vezérlő és modell     │
└────────────────────┘  JSON     └────────────────────────┘
```

A két portot ugyanaz a Node.js-folyamat nyitja meg. A 8126-os kiszolgáló a felület fájljait szolgáltatja, a 8127-es az adatokat kezeli. Éles rendszerben ezek külön gépeken is működhetnek, vagy közös webcím mögött is elérhetők lehetnek.

**Három különböző élettartam.** A beviteli mező még el nem küldött tartalma a felület állapotához tartozik. A sikeresen létrehozott feladat a szerver memóriájában lévő listába kerül. Az oldal újratöltésekor a kliens új példányt kér erről a listáról. A Node.js-folyamat újraindítása viszont visszaállítja a három eredeti mintafeladatot.

Tartós rendszerben a modell például adatbázist használhat. A tartós tárolás, az adatokhoz való hozzáférés szabályozása és a több felhasználótól érkező egyidejű módosítások összehangolása külön tervezési feladat.

### V.3.3. MVC – modell, nézet és vezérlő

Az MVC (*Model–View–Controller*) a program részeinek felelősségét választja szét. A feladatlistában három különböző kérdést kell megválaszolni. Mi számít érvényes feladatnak? Hogyan jelenjen meg? Mit tegyen a rendszer, amikor új feladat érkezik?

| Szerep | Felelősség a példában | Fájl |
| --- | --- | --- |
| Modell | Azonosító kiosztása, cím ellenőrzése, adatok módosítása | [modell.cjs](26-labor/modell.cjs) |
| Nézet | Űrlap, jelölőnégyzetek, számláló és üzenetek | [index.html](26-labor/index.html), [nezet.js](26-labor/nezet.js) |
| Vezérlő | A HTTP-művelet értelmezése, modellhívás és válasz | [vezerlo.cjs](26-labor/vezerlo.cjs) |

A [szerver.cjs](26-labor/szerver.cjs) a kiszolgálásért, a portokért és az eredet szerinti válaszfejlécekért felel. A [stilus.css](26-labor/stilus.css) a megjelenés részleteit határozza meg.

**Egy szabály helye.** Ha a feladatcím legfeljebb 80 karakteres lehet, az űrlap már gépelés közben korlátozhatja a bevitelt. A modellnek is ellenőriznie kell a kérést, hiszen az API-t másik kliens is használhatja. Az üres, szóközökből álló cím elutasítása így minden kliensre érvényes.

Klasszikus szerveroldali MVC-ben a vezérlő a modell eredményét egy nézetsablonnak adhatja át, és a szerver kész HTML-t küld. A mintában a szerver JSON-t ad vissza, a böngésző építi fel a megjelenítést. Az eseménykezelők kliensoldali vezérlési feladatokat is végeznek.

A frontend és backend a végrehajtás helyét, az MVC a felelősségeket írja le. Ugyanabban a rendszerben mindkét felosztás hasznos lehet.

### V.3.4. JSON – a közös adatformátum

A JSON (*JavaScript Object Notation*) szöveges adatcsere-formátum. A szerver által visszaküldött feladatot más programnyelven írt kliens is feldolgozhatja, ha ismeri az egyes mezők jelentését.

```json
{
  "id": 4,
  "cim": "A jegyzet átolvasása",
  "kesz": false
}
```

A fenti adat egy objektum. A tulajdonságnevek dupla idézőjelek között állnak. A teljes feladatlista szögletes zárójelekkel határolt tömb, amelynek minden eleme egy ilyen objektum.

| JSON-típus | Példa | Jelentés |
| --- | --- | --- |
| String | `"4"` | Egy karakterből álló szöveg |
| Number | `4` | Szám |
| Boolean | `false` | Logikai hamis |
| Null | `null` | Kifejezetten megadott üres érték |
| Array | `[4, 7]` | Rendezett értéksorozat |
| Object | `{"id":4}` | Név–érték párok |

Az `{"kesz":"false"}` és az `{"kesz":false}` egyaránt szabályos JSON. Az elsőben a mező szöveg. A mintaprojektben a modell csak logikai értéket fogad el az állapot módosításakor. A szintaktikai helyesség és az alkalmazás által elvárt adatszerkezet két külön követelmény.

A JSON-ban nincs megjegyzés, záró vessző, függvény vagy `undefined` érték. A dátum formájáról külön megállapodás szükséges. A `null` mező és a hiányzó mező jelentése is eltérhet, különösen részleges módosításkor.

A hálózaton cserélt JSON szöveget UTF-8-ban továbbítjuk. Az ékezetes címek bájtszáma ezért eltérhet a látható betűk számától. A kódolást a [III.1. fejezet](15-szovegfajlok.md), a formátumot az [RFC 8259](https://www.rfc-editor.org/rfc/rfc8259.html) tárgyalja.

### V.3.5. Objektumból üzenet, üzenetből objektum

A böngészőben a feladat egy JavaScript-objektum. A szerver memóriájában egy másik objektum képviseli ugyanazt a feladatot. A két példány között az adat szöveges ábrázolása teremt kapcsolatot.

```javascript
const feladat = { id: 4, cim: "Olvasás", kesz: false };
const szoveg = JSON.stringify(feladat);
const masolat = JSON.parse(szoveg);

masolat.kesz = true;
console.log(feladat.kesz);  // false
console.log(masolat.kesz);  // true
```

A **szerializálás** az adatot tárolható vagy továbbítható alakra hozza. A `JSON.stringify` itt szöveget készít. A `JSON.parse` a szöveget értelmezve új adatstruktúrát hoz létre. A másolat megváltoztatása az eredeti objektumot érintetlenül hagyja.

A hálózaton ez a különbség a felhasználó számára is látható. Egy jelölőnégyzet állapotának megváltoztatása rögtön megjelenhet a képernyőn. A szerver állapota csak akkor változik meg, ha a kliens elküldi a műveletet, és a szerver végre is hajtja.

**Két eltérő hiba a kérés feldolgozásakor**

```text
{"cim":}          A kettőspont után hiányzik az érték.
{"cim":"   "}     A szöveg három szóközből áll.
```

Az első esetben a JSON-értelmező nem tudja felépíteni az objektumot. A második esetben a modellhez már szabályos objektum kerül, de a cím széleiről eltávolított szóközök után nem marad tartalom. A labor az első hibára 400-as, a másodikra 422-es HTTP-állapotot ad.

A `Content-Type: application/json` fejléc a küldött törzs típusát jelöli. Az `Accept` fejlécben a kliens azt jelezheti, milyen válaszformátumokat fogad el.

### V.3.6. REST és az erőforrások

Az API a programok közötti együttműködés felülete. A REST (*Representational State Transfer*) olyan architekturális stílus, amelyben a résztvevők azonosítható erőforrások reprezentációin keresztül kommunikálnak. A feladatlista egésze és egyetlen feladat is önálló erőforrás lehet.

| Kérés | Művelet a laborban | Sikeres válasz |
| --- | --- | --- |
| `GET /api/feladatok` | A gyűjtemény lekérése | 200 és egy tömb |
| `GET /api/feladatok/4` | A 4-es feladat lekérése | 200 és egy objektum |
| `POST /api/feladatok` | Új feladat létrehozása | 201 és az új objektum |
| `PATCH /api/feladatok/4` | A kész állapot módosítása | 200 és a friss objektum |
| `DELETE /api/feladatok/4` | A feladat törlése | 204, üres törzzsel |

A **CRUD** a létrehozás, olvasás, módosítás és törlés négy alapműveletét foglalja össze. A HTTP ennél pontosabb jelentéseket is megkülönböztet. A PUT a megadott cél erőforrásállapotának létrehozására vagy lecserélésére használható. A PATCH részleges változást írhat le. A mintában a PATCH csak a `kesz` mezőt állítja, a PUT nincs megvalósítva.

A REST állapotmentességi feltétele szerint a kérés értelmezéséhez szükséges információnak a kérésben kell rendelkezésre állnia. A szerver ettől még tárolhatja a feladatokat. A `/4` azonosítóból tudja, melyik feladatot módosítjuk, így nem kell megjegyeznie, hogy a felhasználó korábban melyik sorra kattintott.

A REST további elvei közé tartozik a gyorsítótárazhatóság, az egységes felület és a rétegezés. A labor REST-elveket használó HTTP API. A lehetséges következő műveleteket a kliens kódja ismeri, a válaszok nem tartalmaznak teljes hipermédiás vezérlést.

[Fielding – a REST architekturális stílus](https://ics.uci.edu/~fielding/pubs/dissertation/rest_arch_style.htm)

### V.3.7. Egy új feladat útja a szerveren

A felhasználó kitölti az űrlapot. Az eseménykezelő megakadályozza az oldal alapértelmezett újratöltését, és elküldi az új címet. A lényeges HTTP-mezőket az alábbi egyszerűsített üzenet mutatja.

```http
POST /api/feladatok HTTP/1.1
Host: 127.0.0.1:8127
Origin: http://127.0.0.1:8126
Content-Type: application/json

{"cim":"A jegyzet átolvasása"}
```

A kiszolgáló ellenőrzi a kérés eredetét. A vezérlő az útvonal és a metódus alapján kiválasztja a létrehozási műveletet, beolvassa a kérés törzsét és értelmezi a JSON-t. A modell ellenőrzi a címet, kiosztja a következő sorszámot, majd az új feladatot hozzáadja a listához.

Ha a szervert frissen indítottuk, és ez az első sikeres létrehozás, a válasz lényeges részei a következők.

```http
HTTP/1.1 201 Created
Content-Type: application/json; charset=utf-8
Location: /api/feladatok/4
Access-Control-Allow-Origin: http://127.0.0.1:8126

{"id":4,"cim":"A jegyzet átolvasása","kesz":false}
```

A `Location` fejléc az új erőforrás címét közli az API eredetéhez viszonyítva. A böngésző a válasz törzsében megkapja az új azonosítót, ezért külön lekérés nélkül is felveheti az új sort.

**Mi történik törlés után?** Ha a 4-es feladatot eltávolítjuk, az ötödik létrehozott feladat az 5-ös azonosítót kapja. Az azonosító így elkülönül a tömb aktuális pozíciójától. A törlés miatt a többi elem helye eltolódhat, az azonosítója azonban változatlan marad.

### V.3.8. AJAX, Fetch és az aszinkron végrehajtás

Az AJAX az *Asynchronous JavaScript and XML* rövidítése. A megnevezés olyan működésre utal, amelyben a böngésző egy már megnyitott oldalról kér további adatokat, majd azok alapján módosítja a dokumentum egy részét. A módszer XML mellett JSON-nal és más formátumokkal is használható.

A korábbi `XMLHttpRequest` mellett a böngészők a Fetch API-t is kínálják. A következő egyszerűsített függvény a futó labor felületéről kérdezi le a feladatokat.

```javascript
async function feladatok() {
  const cim = "http://127.0.0.1:8127/api/feladatok";
  const valasz = await fetch(cim);
  if (!valasz.ok) {
    throw new Error("HTTP " + valasz.status);
  }
  return valasz.json();
}

feladatok()
  .then(lista => console.table(lista))
  .catch(hiba => console.error(hiba.message));
```

Az `async` függvény Promise értéket ad vissza. Az első `await` felfüggeszti a függvény folytatását, amíg a válasz fejlécei elérhetővé válnak vagy hiba történik. A böngésző közben más eseményekkel is foglalkozhat. A `valasz.json()` külön aszinkron lépésben olvassa és értelmezi a választörzset.

Egy beérkezett 404-es válasz esetén a `fetch` ígérete teljesülhet. A `valasz.ok` vizsgálat teszi lehetővé, hogy a program ezt hibaként kezelje. Kapcsolati vagy CORS-hibánál viszont a program számára már maga a kérés is elutasított Promise eredményt adhat.

A laborban a DELETE művelet 204-es sikerrel zárul. A válaszban ilyenkor nincs JSON-törzs. A kliens ezt külön kezeli, különben a sikeres törlés után az üres szöveg értelmezése okozna hibát.

[MDN – a Fetch API használata](https://developer.mozilla.org/en-US/docs/Web/API/Fetch_API/Using_Fetch)

### V.3.9. CORS – ki olvashatja a választ?

A böngésző az eredetet (*origin*) a séma, a gépnév és a port alapján különbözteti meg. A laborban a felület és az API ugyanazon a számítógépen fut, mégis különböző eredethez tartozik.

| Cím | A felületével azonos eredetű? |
| --- | --- |
| `http://127.0.0.1:8126/index.html` | Igen |
| `http://127.0.0.1:8126/nezet.js` | Igen, az útvonal eltérhet. |
| `http://127.0.0.1:8127/api/feladatok` | Nem, más a port. |
| `http://localhost:8126/` | Nem, más a gépnév. |
| `https://127.0.0.1:8126/` | Nem, más a séma. |

Az azonos eredet szabálya (*same-origin policy*) korlátozza az egyik eredetről futó kód hozzáférését más eredetek adataihoz. A **CORS** (*Cross-Origin Resource Sharing*) HTTP-fejlécekkel teszi lehetővé, hogy a kiszolgáló bizonyos eredeteknek olvasási hozzáférést engedjen.

A feladatlista egyszerű GET-kérésében a böngésző közli a kezdeményező eredetet. Az API válaszában az alábbi fejléc engedi meg a hozzáférést.

```http
Access-Control-Allow-Origin: http://127.0.0.1:8126
```

A labor **CORS-próba** gombja egy másik címet kér le. A `/cors-proba` végpont 200-as állapottal válaszol, de szándékosan kihagyja a fenti engedélyt. A szerver naplójában így megjelenik a 200, miközben az oldal JavaScriptje nem kap olvasható választ. A Console panelen látható a részletesebb böngészőüzenet.

A CORS ellenőrzését a böngésző végzi. Az API-nak ettől függetlenül kell azonosítania a felhasználót és ellenőriznie az egyes műveletek jogosultságát. A labor nyilvános mintafeladatokat használ, felhasználói fiókok nélkül.

[MDN – CORS](https://developer.mozilla.org/en-US/docs/Web/HTTP/Guides/CORS)

### V.3.10. Miért jelenik meg egy OPTIONS kérés?

Egy új feladat felvételéhez egyszer kattintunk, a szerver naplójában mégis két kérés jelenhet meg. A böngésző bizonyos eredetközi műveletek előtt engedélyt kér a tervezett metódus és fejlécek használatára. Ezt nevezzük előzetes kérésnek (*preflight*).

A mintában a POST törzsének típusa `application/json`. Ez a típus nem tartozik az előzetes kérés nélkül használható Content-Type értékek közé. A Chrome ezért a tényleges létrehozás előtt a következőkhöz hasonló mezőket küld.

```http
OPTIONS /api/feladatok HTTP/1.1
Origin: http://127.0.0.1:8126
Access-Control-Request-Method: POST
Access-Control-Request-Headers: content-type
```

Az API a felület eredetéhez az alábbi engedélyeket adja.

```http
HTTP/1.1 204 No Content
Access-Control-Allow-Origin: http://127.0.0.1:8126
Access-Control-Allow-Methods: GET, POST, PATCH, DELETE
Access-Control-Allow-Headers: Content-Type
Access-Control-Max-Age: 0
```

A böngésző a válasz alapján küldheti el a tényleges POST kérést. Elutasított előzetes ellenőrzés esetén a valódi módosítás elmarad. Az OPTIONS önmagában nem hoz létre feladatot.

A PATCH és a DELETE a metódusuk miatt is előzetes ellenőrzést igényelnek ebben az eredetközi helyzetben. A szerver a bemutató kedvéért nulla másodperces engedélytárolási időt kér. Más beállítás mellett a böngésző korábbi sikeres ellenőrzést is felhasználhat.

A labor jobb oldali naplója az alkalmazás által indított műveleteket mutatja. Az automatikus OPTIONS kérést a [Chrome DevTools Network paneljén](21-devtools.md) vagy a szerver termináljában láthatjuk. A Network panelen az All nézetet válasszuk.

### V.3.11. Több kliens és részleges hibák

Anna és Béla külön ablakban ugyanazt a feladatlistát nézi. Mindkét ablakban három feladat látható. Anna létrehoz egy negyediket. A szerver és Anna böngészője már négy feladatról tud, Béla lapján továbbra is három sor marad.

**Az adatok frissessége.** Béla a Lista lekérése gombbal ismét GET-kérést indíthat. Az alkalmazás időközönként is kérhetne frissítést, vagy a szerver külön értesítést küldhetne. A mintában kézi frissítést használunk, így megfigyelhető a kliens és a szerver eltérő állapota.

**Elveszett válasz.** A szerver már létrehozta az új feladatot, de a kapcsolat megszakad, mielőtt a válasz elérné a klienst. A kliens hibát észlel. Ha ugyanazt a POST kérést ismét elküldi, újabb feladat keletkezhet. A laborban először érdemes újra lekérni a listát.

| Művelet | Mi történhet ismétléskor? |
| --- | --- |
| GET | A lekérés önmagában nem módosítja a feladatot. Közben más felhasználó átírhatta. |
| POST új címmel | Két sikeres kérés két külön feladatot hozhat létre. |
| PATCH a `kesz` mező true értékével | Ismételve is kész állapotot állít be, ha a feladat létezik. |
| DELETE ugyanarra az azonosítóra | Az első válasz 204, a következő lehet 404. Az elem továbbra is hiányzik. |

Az **idempotencia** az ismételt azonos kérések szándékolt szerveroldali hatására vonatkozik. A válaszok közben eltérhetnek. A PATCH általánosságban nem garantál idempotenciát. A „legyen kész” művelet ilyen, az „állítsd az ellenkezőjére” kétszer végrehajtva már más eredményt ad.

A labor egy ablakban a folyamatban lévő kérés idejére letiltja a vezérlőket. Ettől két külön ablak még küldhet egymással versengő módosításokat.

### V.3.12. Az interaktív mintaprojekt indítása

A [mintaprojekt ZIP](26-labor.zip) a kliens és a szerver teljes forrását tartalmazza. A futtatáshoz [Node.js](https://nodejs.org/) szükséges, például a 24-es LTS kiadás. A program beépített modulokat használ, így a kicsomagolás után külön csomagtelepítésre nincs szükség.

1. Nyissunk terminált a kicsomagolt `26-labor` könyvtárban, amelyben a `szerver.cjs` található.
2. Ellenőrizzük a Node.js elérhetőségét, majd indítsuk el a programot.

```bash
node --version
node szerver.cjs
```

3. A terminált hagyjuk nyitva. A böngészőben nyissuk meg a [feladatlistát a 8126-os porton](http://127.0.0.1:8126/).
4. Egy másik lapon megnyitható a [nyers JSON-lista a 8127-es porton](http://127.0.0.1:8127/api/feladatok). A böngésző itt közvetlenül az API dokumentumát mutatja.
5. A munka végén a terminálban a Ctrl+C leállítja mindkét kiszolgálót.

A szerver kizárólag a helyi gép `127.0.0.1` címén figyel. A minta ezt a pontos címet várja. A fájlkezelőből megnyitott HTML csak az indítási tájékoztatót mutatja. A `localhost` névvel megadott URL-t a mintaszerver elutasítja.

| Jelenség | Mit ellenőrizzünk? |
| --- | --- |
| A node parancs ismeretlen | A Node.js telepítését és a terminál keresési útját. |
| `EADDRINUSE` üzenet | Foglalt a 8126-os vagy a 8127-es port. Ellenőrizzük, fut-e már a projekt. |
| Csak a felület jelenik meg | Nézzük meg az API címét és a szerver terminálját. |
| Újraindításkor eltűnnek az adatok | A modell szándékosan memóriában tárolja a változtatásokat. |

### V.3.13. Ellenőrzési forgatókönyv a böngészőben

Frissen indított kiszolgálóval a kezdőállapot egy kész feladat a háromból. Nyissuk meg a Network panelt, majd töltsük újra az oldalt. A műveleteket azonos sorrendben végrehajtva a következő eredmények várhatók.

| Művelet | API-válasz | A felület állapota |
| --- | --- | --- |
| Lista lekérése | GET, 200 | 1 kész / 3 feladat |
| „A jegyzet átolvasása” hozzáadása | POST, 201 | 1 kész / 4 feladat |
| Az új sor megjelölése | PATCH, 200 | 2 kész / 4 feladat |
| Teljes oldal újratöltése | GET, 200 | 2 kész / 4 feladat |
| Az új sor törlése | DELETE, 204 | 1 kész / 3 feladat |

A jobb oldali üzenetnaplóban nyissuk ki a PATCH sort még az oldal újratöltése előtt. A kérés törzse csak a `{"kesz":true}` módosítást tartalmazza, a válasz viszont a teljes frissített feladat. A napló az utolsó tizenkét műveletet az aktuális oldal memóriájában tárolja, így az újratöltés törli a korábbi bejegyzéseket.

**Négy különböző hibajelenség**

- A **400** gomb szándékosan hiányos JSON-t küld. Az értelmezés meghiúsul.
- A **404** gomb a 0 azonosítójú feladatot keresi. A modell 1-től osztja ki a sorszámokat.
- A **422** gomb csak szóközöket tartalmazó címet ad át. A modell elutasítja a létrehozást.
- A **CORS-próba** esetén a szerver 200-at naplóz, a kliens nem olvashatja a választ.

Egyik hibapróba sem módosítja a feladatokat. A Lista lekérése gombbal ellenőrizhető a tényleges szerverállapot. A következő fejezetben ugyanezt a kérés–válasz modellt külső szolgáltatások adatainak lekérésére használjuk.

[Mintaprojekt](26-labor.zip) · [V.2. Hálózati protokollok](25-protokollok.md) · [Tartalomjegyzék](jegyzet.md) · [V.4. API-k használata](27-api.md)
