# V.4. API-k használata

### V.4.1. Mit kell tudnia a kliensnek?

Mekkora Pikachu? Ha a program a válaszban a `"height": 4` mezőt találja, könnyen kiírhatja, hogy négy méter. A kérés sikerült, a JSON érvényes, a program mégis tízszeresére növelte a szereplőt. A PokéAPI deciméterben adja meg a magasságot. Honnan tudhatja ezt a fejlesztő?

Az **API** (Application Programming Interface) egy program által más programok számára kínált felület. Az [V.3. fejezetben](26-internetes-rendszerek.md) mi írtuk a feladatkezelő mindkét oldalát. Most csak a klienst tervezzük. A szolgáltató dokumentációjából kell kiderítenünk, hogyan kérhetünk adatot, milyen alakban kapjuk meg, és pontosan mit jelent.

A böngésző `fetch` függvénye maga is egy API része. Ezen keresztül érünk el egy másik, HTTP-alapú API-t. A két felület külön változhat. Ha egy könyvtár új mezőt ad a keresési eredményhez, attól még ugyanúgy hívhatjuk a `fetch` függvényt.

[Interaktív műhely](27-labor/index.html) · [Letölthető mintaprojekt](27-labor.zip)

### V.4.2. A dokumentáció olvasása

Egy **végpontot** a HTTP-metódussal és a címmel együtt érdemes feljegyezni. A dokumentáció példaválasza egy lehetséges esetet mutat. A kötelező mezőket, az értéktartományokat és a hiányzó adatok jelentését a leírásból keressük ki.

| Szolgáltatás | Mit adunk meg? | Mit olvasunk ki? |
|---|---|---|
| Chuck Norris | A véletlen választás kategóriáját | Egy szöveget a `value` mezőből |
| Open Library | Keresőkifejezést és oldalszámot | A `docs` tömb rekordjait |
| PokéAPI | Az erőforrás nevét vagy sorszámát | Mennyiségeket és beágyazott típusokat |
| StockfishOnline | Sakkállást és keresési mélységet | Lépésjavaslatot és értékelést |
| Helyi nyelvi modell | Modellazonosítót és üzeneteket | A generált válasz szövegét |

A PokéAPI címében a `/pokemon/25/` útvonal egy konkrét erőforrást jelöl. Az Open Library címében a `?q=robot&page=2` a keresési feltételeket adja meg. A nyelvi modellnek küldött üzenetsorozatot a POST-kérés törzsébe tesszük. Ezek elhelyezését a szolgáltatás határozza meg.

### V.4.3. Egy közös JSON-olvasó

A következő függvényt a későbbi példákban is használjuk. Az `async` függvény hívásakor Promise-t kapunk. Az `await` az adott függvény folytatását függeszti fel, így a böngésző közben kezelheti a felhasználó műveleteit.

```js
async function jsonAdat(url, opciok = {}) {
  const valasz = await fetch(url, {
    signal: AbortSignal.timeout(15000),
    ...opciok
  });
  if (!valasz.ok) {
    throw new Error("HTTP " + valasz.status);
  }
  return await valasz.json();
}
```

A `fetch` már a válaszfejlécek megérkezésekor teljesülhet. A törzs beolvasása és JSON-ként értelmezése külön művelet. A 404-es HTTP-válasz is megérkezett válasz, ezért a státuszt nekünk kell ellenőriznünk. A fenti segédfüggvény olyan végpontokra készült, amelyek siker esetén JSON-t küldenek. Egy üres 204-es válasz értelmezése hibát okozna.

A terjedelmesebb válaszokból célszerű saját, kis adatobjektumot előállítani. Ettől a megjelenítő kódnak már csak az általunk választott mezőneveket és mértékegységeket kell ismernie. Ugyanezt az átalakítást egy előre eltárolt mintán is ellenőrizhetjük.

### V.4.4. Chuck Norris API – egyetlen mező

A [szolgáltatás leírása](https://api.chucknorris.io/) szerint a `/jokes/categories` végpont felsorolja a kategóriákat. A `/jokes/random` használatakor ezek egyikével szűkíthetjük a választást. A műhely a fejlesztői témájú `dev` kategóriát használja.

```js
async function vicc(elem) {
  try {
    const url = new URL("https://api.chucknorris.io/jokes/random");
    url.searchParams.set("category", "dev");
    const adat = await jsonAdat(url);
    if (typeof adat.value !== "string") {
      throw new Error("A válaszból hiányzik a szöveg.");
    }
    elem.textContent = adat.value;
  } catch (hiba) {
    elem.textContent = hiba.message;
  }
}
```

Az `elem` lehet például egy bekezdés, amelyet a `document.querySelector("p")` kifejezéssel választunk ki. A `textContent` a kapott karaktereket szövegként jeleníti meg. Ha a válaszban HTML-jelölés szerepel, az is olvasható szöveg marad.

Két egymást követő GET eredménye eltérhet. A GET ismételhetősége az igényelt művelet szerveroldali hatására vonatkozik. A véletlen választás akár ugyanazt a találatot is adhatja kétszer. Ha az előző viccet szeretnénk visszamutatni, őrizzük meg a kapott objektumot. Tanórai bemutatáshoz érdemes előre kiválasztott szöveget használni, mert az élő tartalom változó.

### V.4.5. Open Library – keresés és lapozás

[A kereső dokumentációja](https://openlibrary.org/dev/docs/api/search) különbséget tesz a mű és a kiadás között. A Pál utcai fiúk több kiadása tartozhat egyetlen műhöz. A mű első megjelenési éve ezért önmagában nem árulja el, mikor nyomtatták a kezünkben lévő példányt.

```js
async function konyvek(kifejezes, oldal = 1) {
  const p = new URLSearchParams({
    q: kifejezes, page: oldal, limit: 5,
    fields: "key,title,author_name,first_publish_year"
  });
  const adat = await jsonAdat("https://openlibrary.org/search.json?" + p);
  if (!Array.isArray(adat.docs)) throw new Error("Hiányzó lista");
  return adat.docs.map(k => ({
    azonosito: k.key,
    cim: k.title,
    szerzok: k.author_name?.join(", ") || "Ismeretlen szerző",
    ev: k.first_publish_year ?? "év nélkül"
  }));
}
```

A `konyvek("C++ & Java", 2)` hívásban a két pluszjel és az és-jel a keresett szöveg része. A paraméterkódoló a `q=C%2B%2B+%26+Java` alakot készíti. A két `%2B` jelöli a valódi pluszjeleket, az önálló `+` szóközt jelent, a `%26` pedig megakadályozza, hogy az és-jellel új paraméter kezdődjön. A bemenetet egyszer kódoljuk.

Ötös lapméretnél az első oldal az 1–5., a második a 6–10. találatot kéri. A sorrend időközben változhat. Egy rekord későbbi megnyitásához a `key` jobb támpont, mint a sor száma.

**Három különböző eredmény** adódhat. A `{"docs":[]}` szabályos üres találati lista. A `{"docs":[{"title":"Napló"}]}` egy ismert című mű hiányos adatokkal. A `{}` esetében hiányzik maga a lista, így a program nem állíthatja, hogy nulla találat volt. Az opcionális láncolás (`?.`) a hiányzó szerzőtömb kezelését segíti, a `??` pedig csak `null` vagy `undefined` esetén ad alapértéket.

### V.4.6. PokéAPI – egységek és beágyazott tömbök

A [PokéAPI adatleírásában](https://pokeapi.co/docs/v2#pokemon) a magasság egysége deciméter, a tömegé hektogramm. Az alábbi részlet ugyanazokat az adatokat adja vissza felhasználói egységekben, akár a `25`, akár a `pikachu` azonosítót kapja.

```js
async function adatlap(nev) {
  const id = encodeURIComponent(String(nev).trim().toLowerCase());
  const p = await jsonAdat("https://pokeapi.co/api/v2/pokemon/" + id + "/");
  if (!Number.isFinite(p.height) || !Number.isFinite(p.weight)) {
    throw new Error("Hiányzó vagy hibás méret");
  }
  return {
    nev: p.name, meter: p.height / 10, kilogramm: p.weight / 10,
    tipusok: p.types.map(t => t.type.name)
  };
}
```

Pikachu esetében a 4 deciméter 0,4 méter, a 60 hektogramm 6 kilogramm. A `types` egyetlen típus esetén is tömb. A `types[0].type.name` csak az első típust mutatná. A különbség jól látszik a `bulbasaur` lekérésekor, amelynél a növény és a méreg típus is szerepel.

### V.4.7. StockfishOnline – hogyan írjunk le egy sakktáblát?

A sakkmotor számára fontos, hogy ki következik, és az is, hogy az állásban lehet-e még sáncolni. A puszta ábra ezekre nem mindig ad választ. A **Forsyth–Edwards-jelölés** (FEN) hat, szóközzel elválasztott mezőben írja le az állást.

```text
rnbqkbnr/pppppppp/8/8/8/8/PPPPPPPP/RNBQKBNR w KQkq - 0 1
```

| Mező | Kezdőérték | Jelentés |
|---|---|---|
| Bábuállás | A fenti első mező | A 8. sortól az 1. sorig, soronként a-tól h-ig |
| Lépő fél | `w` | Világos következik, `b` esetén sötét |
| Sáncolási jog | `KQkq` | Mindkét fél mindkét irányban megőrizte a jogot |
| En passant célmező | `-` | Nincs megadott célmező |
| Féllépésszámláló | `0` | Az utolsó ütés vagy gyaloglépés óta eltelt féllépések |
| Lépésszám | `1` | Sötét lépése után nő eggyel |

A nagybetű világos, a kisbetű sötét bábut jelöl. A betűk az angol nevekből származnak. A király K, a vezér Q, a bástya R, a futó B, a huszár N, a gyalog P. A szám az egymást követő üres mezők száma. A `4P3` négy üres mező után világos gyalogot, majd három üres mezőt ír le.

Világos e2-ről e4-re lép. A negyedik sor `4P3`, a második `PPPP1PPP` lesz. A hagyományos FEN rögzíti az átlépett e3 mezőt akkor is, ha nincs ott ütésre képes ellenfél. Egyes programok ilyen esetben kötőjelet írnak.

```text
rnbqkbnr/pppppppp/8/8/4P3/8/PPPP1PPP/RNBQKBNR b KQkq e3 0 1
```

A sáncolási jog megmaradt, bár a többi bábu még útban van. A gyaloglépés nullázta a féllépésszámlálót. Az állás ismétlődését egyetlen FEN-ből nem lehet megállapítani, ahhoz a korábbi állásokat is ismerni kell.

### V.4.8. A sakkmotor válaszának értelmezése

A [StockfishOnline REST API](https://stockfish.online/docs.php) a motorhoz biztosít webes hozzáférést. A műhely 10-es mélységet használ. A mélység a keresés paramétere, ezért sem a válaszidőt másodpercben, sem a kiírt lépések számát nem olvashatjuk ki belőle közvetlenül.

```js
async function elemzes(fen) {
  const p = new URLSearchParams({fen, depth: 10});
  const d = await jsonAdat("https://stockfish.online/api/s/v2.php?" + p);
  if (d.success !== true) throw new Error(d.data || "Sikertelen elemzés");
  return {
    lepes: d.bestmove?.split(" ")[1] ?? "Nincs lépés",
    ertek: d.mate != null ? "Mattmutató: " + d.mate : d.evaluation
  };
}
```

A `bestmove e2e4 ponder e7e5` mintában az első lépés a javaslat, a második az ellenfél feltételezett válasza. A koordinátapár az induló és az érkezési mezőt nevezi meg. Az `e7e8q` végén a q vezérré változást jelöl.

Az értékelés becslés. A 0,25 gyalogegység nem 25 százalékos győzelmi esély. Kényszerített matt esetén a szolgáltatás külön `mate` mezőt használ. Pozitív értéknél világos, negatívnál sötét ad mattot. A nulla már mattállást jelölhet, ezért az `if (d.mate)` vizsgálat hibás lenne. A `null` azt jelzi, hogy a válasz nem közöl kényszerített mattot.

Az [V.4-01. Sakkprogram a böngészőben](27-01-sakk.md) című kiegészítésben a helyben futó Stockfish rangsorolja a szabályos lépéseket. A [Sakkműhelyben](27-01-sakk/index.html) a kiválasztott bábu legjobb lépését is megmutatjuk.

### V.4.9. Bionic – helyi nyelvi modell megszólítása

Az [LM Studio Bionic](https://lmstudio.ai/docs/bionic) példájában helyi modellt választunk. A mellékelt kliens olyan helyi kiszolgálót feltételez, amely biztosítja az [OpenAI-kompatibilis LM Studio végpontokat](https://lmstudio.ai/docs/developer/openai-compat). Ellenőrizzük a kiszolgáló címét, portját és a kiválasztott modell futtatási helyét. Egy helyi cím mögött is működhet felhőbe továbbító szolgáltatás.

A modell betöltése és a helyi API indítása után a kicsomagolt `27-labor` könyvtárban, Node.js 22 vagy újabb verzióval kérjük le az elérhető azonosítókat. A kliens alapértelmezett címe `http://127.0.0.1:1234/v1`. Eltérő port esetén PowerShellben például a `$env:BIONIC_PORT = "8080"` beállítást használhatjuk.

```powershell
node bionic.cjs
```

Ez a `GET /v1/models` válaszában a `data` tömb elemeinek `id` mezőit írja ki. A következő parancsban a MODELL_ID helyére a listából választott szöveggeneráló modell azonosítója kerül.

```powershell
node bionic.cjs "MODELL_ID" "Magyarázd el két mondatban a FEN szerepét!"
```

A második hívás a `POST /v1/chat/completions` végpontra küld JSON-t. A következő törzs egy többfordulós beszélgetést szemléltet.

```json
{
  "model": "MODELL_ID",
  "messages": [
    {"role":"user","content":"Mi a FEN?"},
    {"role":"assistant","content":"Egy sakkállás szöveges leírása."},
    {"role":"user","content":"Hány mezőből áll?"}
  ],
  "stream": false
}
```

Ha csak az utolsó kérdést küldjük el, hiányzik a „mező” értelmezéséhez szükséges előzmény. A mellékelt parancssori kliens minden futáskor egy új kérdést küld. Beszélgetéshez a kliensnek meg kell őriznie és újra el kell küldenie a szükséges előzményeket. Ezek is helyet foglalnak a modell véges kontextusablakában.

A `stream: false` beállítással a teljes választ egyszerre olvassuk be. A szöveg tipikus elérési útja `data.choices[0].message.content`. A külső JSON sikeres feldolgozása még semmit sem mond a benne található állítások helyességéről. Ha a modell öt mezőt említ, az V.4.7. részben felsorolt hat mezővel közvetlenül ellenőrizhetjük a tévedést.

Ha a szerver hitelesítést kér, a kliens a `BIONIC_TOKEN` környezeti változóból veszi a Bearer tokent. A kulcsot hagyjuk ki a megosztott forrásból és a képernyőképekből. A böngészős műhely ehhez a példához kizárólag mintaválaszt használ.

### V.4.10. Hibák, időkorlátok és terhelés

| Megfigyelés | Elsőként ezt vizsgáljuk |
|---|---|
| A böngésző nem ad olvasható választ | Network és Console, kapcsolat, CORS vagy időkorlát |
| HTTP 401 vagy 403 | Hitelesítési adatok és hozzáférési jogosultság |
| HTTP 404 | Útvonal, verzió és erőforrás-azonosító |
| HTTP 429 | Kérésgyakoriság és a Retry-After fejléc, ha van |
| HTTP 503 | Átmeneti elérhetetlenség, későbbi újrapróbálás |
| HTTP 200, de a JSON feldolgozása hibás | Content-Type és a válasz tényleges törzse |
| HTTP 200 és érvényes JSON, de hibás eredmény | Alkalmazásszintű hibajelzés, mezők, egységek |

Tegyük fel, hogy harminc hallgató beír egy tízbetűs címet. Ha minden billentyűleütés kérést indít, akár háromszáz kérés érkezik a szolgáltatóhoz. Külön keresőgombbal egyetlen közös keresési kör harminc kérést jelent. Azonos tanpéldához elegendő lehet egy előre elkészített válasz is. A szolgáltató [használati feltételeit és korlátait](https://openlibrary.org/developers/api) élő bemutató előtt ellenőrizzük.

Két párhuzamos keresés válasza fordított sorrendben érkezhet meg. Ilyenkor a régi válasz felülírhatja az újabbat. A műhely a kérés idejére letiltja a vezérlőket. Gépelés közbeni keresésnél egy növekvő sorszám is használható. Csak akkor jelenítsük meg a választ, ha a hozzá tartozó sorszám még mindig a legújabb.

Időtúllépéskor a kliens abbahagyja a várakozást, de a kiszolgáló már elvégezhette a munkát. Egy újraküldött modellkérés ismét számítási kapacitást használhat, egy rendelést rögzítő POST pedig akár újabb rendelést hozhat létre. Automatikus ismétlés előtt tisztázni kell a művelet hatását.

### V.4.11. Interaktív műhely

A [ZIP-csomag](27-labor.zip) kibontása után nyissuk meg az [index.html](27-labor/index.html) fájlt. Az offline kísérletekhez elegendő egy böngésző. A tanminták rövidített, szemléltető adatok. A megjelenített kérés ebben az üzemmódban csak előnézet.

1. **Hiányos rekord.** Az Open Library mintájában két könyvcím szerepel. Keressük meg a másodikhoz tartozó JSON-objektumot. A felület két helyen is saját helyettesítő szöveget használ.
2. **Egységváltás.** A PokéAPI mintájában vessük össze a nyers 60-as értéket a kiírt tömeggel. Élő módban írjuk be a `bulbasaur` nevet, és figyeljük meg a típusok számát.
3. **Álláscsere.** A StockfishOnline élő módjában másoljuk be az V.4.7. rész második állását. Az URL-ben keressük meg a lépő felet jelző `b` mezőt. A javaslat most sötét lépése.
4. **Hibás szerkezet.** Az üres objektumot választva a JSON panelen `{}` látható. A megjelenítőnek jeleznie kell a hiányzó adatot. Ezt hasonlítsuk össze egy nem létező Pokémon élő lekérdezésével.
5. **Generált válasz.** A Bionic mintájában kövessük az utat a `choices` tömbtől a szövegig. A [parancssori kliensben](27-labor/bionic.cjs) keressük meg ugyanezt a kifejezést.

Élő lekéréshez internetkapcsolat és a külső szolgáltató részéről megfelelő böngészős hozzáférés szükséges. Ha a helyi fájl eredetét a szolgáltató elutasítja, a [DevTools](21-devtools.md) Network és Console panelje segít elkülöníteni a hibát. A műhely sikertelen élő kéréskor nem vált át észrevétlenül mintára.

A fejezet eleji kérdésre így kapunk választ. A hálózati réteg eljuttatja hozzánk a 4-es számot, a JSON-olvasó számként értelmezi, a dokumentáció meghatározza az egységét, a program pedig átváltja a felhasználónak megfelelő alakra. A helyes eredményhez mind a négy lépés szükséges.

[V.3. Internetes rendszerek működése](26-internetes-rendszerek.md) · [Tartalomjegyzék](jegyzet.md)
