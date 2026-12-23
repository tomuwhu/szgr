# IV.3. HTML-, CSS- és JavaScript-hibakeresés

### IV.3.1. A tünettől a bizonyítékig

Két csoport érkezik a planetáriumba, az egyikben ketten, a másikban hárman vannak. A belépő fejenként 1200 Ft. A pénztár 27 600 Ft-ot kér. A böngésző nem jelez hibát, a program még üzenetet is ír arról, hogy a számítás lefutott. Hol kezdjük a vizsgálatot?

Az összegből visszaszámolhatunk. A 27 600 / 1200 eredménye 23. Ez feltűnően hasonlít a két mező egymás mellé írt tartalmára. Már van ellenőrizhető feltevésünk, de a képernyő alapján még nem tudjuk, hol keletkezett a 23.

| A vizsgálat lépése | A pénztár példája |
| --- | --- |
| Reprodukció | A két mezőbe 2 és 3 kerül, majd megnyomjuk a Számítás gombot. |
| Elvárt viselkedés | 5 × 1200 = 6000 Ft. |
| Megfigyelt viselkedés | A felirat 23 főt és 27 600 Ft-ot mutat. |
| Feltevés | A program szövegként kapcsolja össze a két értéket. |
| Bizonyíték | A művelet előtt megnézzük mindkét változó típusát. |
| Ellenőrzés | A javítás után más bemenettel is próbálkozunk. |

A [IV.2. fejezet](21-devtools.md) a Chrome DevTools paneljeit mutatta be. Itt egy-egy jelenségből indulunk ki. Ha rossz mező kap fókuszt, a HTML-kapcsolatokat vizsgáljuk. Ha jó az érték, de kilóg a keretből, a kiszámított méretekhez fordulunk. Ha egy pillanatra helyes, majd megváltozik, megkeressük, melyik programrész írja felül.

A fejezet hét példája ugyanannak a jegypénztárnak különböző állapotait használja. Az egyes hibákat egymástól függetlenül lehet vizsgálni.

### IV.3.2. Az interaktív jegypénztár használata

Nyissuk meg a [jegypénztárat](22-labor/index.html) Chrome-ban. A [ZIP-csomag](22-labor.zip) külön is letölthető. Kicsomagolás után a `22-labor` mappa `index.html` fájlját kell megnyitni. A négy fájl maradjon egy könyvtárban. A futtatáshoz nem kell hálózati kapcsolat vagy külön kiszolgáló.

![A jegypénztár ötödik hibája. A két mezőben 2 és 3 áll, a program 23 fővel számol.](22-laborproba.png)

A **Vizsgálat** listából válasszuk ki az adott esetet. A világos mező alatti utasítás megadja a próbát. A sötét naplósávban látható, mi történt. A **Javított változat** gomb után ismételjük meg ugyanazt a műveletet. Az **Alaphelyzet** az adott eset hibás változatát és a 2, 3 bemenetet állítja vissza.

A DevTools Windows és Linux alatt a Ctrl+Shift+I, Macen a Command+Option+I kombinációval nyitható meg. A Sources panelen a Ctrl+P vagy Command+P fájlkeresővel keressük meg a [penztar.js](22-labor/penztar.js) fájlt. A hibákat a [labor.js](22-labor/labor.js) kapcsolja be, a megjelenést a [stilus.css](22-labor/stilus.css) szabályozza. Az élő DOM ezért szándékosan eltérhet az eredeti HTML-től.

### IV.3.3. HTML – a felirat a másik mezőt aktiválja

**01 · A címke.** Kattintsunk a „Második csoport” szövegre, közvetlenül a mező fölött. A kurzor a bal oldali mezőbe kerül. Ha közvetlenül a jobb mezőbe kattintunk, az rendben szerkeszthető. Ezzel máris szűkítettük a lehetséges okokat.

A jobb egérgombbal válasszuk a feliraton a Vizsgálat (*Inspect*) műveletet. Az Elements panelen a jobb oldali címke és mező hibás állapota a lényeges attribútumokra rövidítve így néz ki.

```html
<label id="cimke" for="elso">Második csoport</label>
<input id="masodik" type="number" value="3">
```

A `for` értéke az összekapcsolt mező `id` értékét nevezi meg. A két elem közelsége és a felirat magyar szövege nem határozza meg ezt a kapcsolatot. A hibás azonosító létező mezőt jelöl, ezért a böngésző pontosan végre tudja hajtani a rossz utasítást.

A címke kijelölése után az Esc billentyűvel nyissuk meg a konzolfiókot. A `$0` a kijelölt DOM-elemre utal.

```javascript
$0.htmlFor
$0.control?.id
document.querySelectorAll("#masodik").length
```

Az első két eredmény `"elso"`, a harmadik 1. A jobb mező létezik, az azonosítója egyedi. Az Elements panelen kattintsunk duplán a `for` értékére, és írjuk át `masodik` értékre. A címkére kattintva most a jobb mező kap fókuszt.

**Tartós javítás.** Egy statikus oldalon a HTML-ben javítanánk a címkét. A laborban a `beallit` függvény írja át a `htmlFor` tulajdonságot. Az Alaphelyzet ezért újra előidézi a hibát. A Javított változatban a `$0.control?.id` eredménye a címke újbóli kijelölése után `"masodik"`.

### IV.3.4. HTML – miért akar adatot küldeni a gomb?

**02 · A gomb.** A Számítás gombra kattintva megjelenik a 6000 Ft, de az alsó sáv beküldési eseményt jelez. A labor megakadályozza az oldal elhagyását. Egy másik alkalmazásban ugyanilyen hiba miatt látszólag azonnal eltűnhetne a kiszámított összeg.

Az Elements panelben keressük meg az `urlap` azonosítójú űrlapot és benne a `szamol` gombot. A hibás állapotban a gomb típusa `submit`. Egy szokásos űrlapban a típus nélküli gomb is beküldőként viselkedhet.

```html
<button id="szamol" type="submit">Számítás</button>
```

**Az események sorrendje.** A Console panelen kapcsoljuk be a Chrome saját eseményfigyelőjét, majd kattintsunk egyszer a Számítás gombra.

```javascript
monitorEvents(document.querySelector("#urlap"), ["click", "submit"])
```

A kattintást az űrlap is érzékeli az esemény felbuborékolása miatt. A gomb eseménykezelője kiszámítja az összeget, majd érvényes bemenetnél az űrlaphoz `submit` esemény érkezik. A labor `onsubmit` kezelője meghívja a `preventDefault()` metódust, és a naplóba új üzenetet ír.

Az Elements panelben a típus értékét állítsuk `button` értékre. Ismét kattintsunk. A számítás lefut, az automatikus beküldés elmarad. A próba után kapcsoljuk ki a figyelést.

```javascript
unmonitorEvents(document.querySelector("#urlap"))
```

Ha a feladat valóban adatbeküldés lenne, érdemes volna a számítást az űrlap beküldési eseményéhez kapcsolni. A mintában kizárólag helyi számítást kérünk, ezért a `type="button"` fejezi ki a kívánt működést.

[Chrome – a Console segédfüggvényei](https://developer.chrome.com/docs/devtools/console/utilities)

### IV.3.5. CSS – a helyes szabály mégsem érvényesül

**03 · Az ár színe.** A Számítás gomb után az ár piros, pedig a stíluslapban zöld szín szerepel az összeghez tartozó osztályban. Az eredmény összege helyes. Elsőként az eredményt megjelenítő `output#ar` elemet vizsgáljuk meg.

Az Elements → Styles nézet szűrőjébe írjuk be a `color` szót. A következő két szabály egyaránt illeszkedik az elemre.

```css
.osszeg { color: #006860; }
#jegy.szin #ar { color: #b42318; }
```

A Chrome a vesztes deklarációt áthúzva mutatja. A Computed nézetben a `color` tényleges értéke `rgb(180, 35, 24)`. A tulajdonság kibontásával megkereshető a nyertes deklaráció forrása.

| Szelektor | ID | Osztály | Elemtípus |
| --- | ---: | ---: | ---: |
| `.osszeg` | 0 | 1 | 0 |
| `#jegy.szin #ar` | 2 | 1 | 0 |

A példában mindkét szabály ugyanabból a szerzői stíluslapból jön, azonos fontossággal, külön rétegek nélkül. A specificitást balról jobbra hasonlítjuk össze. A két azonosító miatt a második szelektor erősebb. Az első szabály egyszerű áthelyezése a fájl végére ezért nem oldaná meg a hibát.

A Styles nézetben kapcsoljuk ki a piros színt megadó deklarációt. A számított szín ekkor `rgb(0, 104, 96)` lesz. A Javított változatban a `jegy` elemről lekerül a `szin` osztály, így a második szabály már nem illeszkedik.

A tartós javítás attól függ, miért került az elemre az osztály. Ha a piros szín valódi hibát jelezne, az állapotot kiosztó programrészt kellene javítani. Egy általános `!important` felülírás a valódi hibajelzést is elfedhetné.

### IV.3.6. CSS – 100 százalékos szélesség mellett is kilóg

**04 · A kilógó jegy.** A szaggatott vonal a rendelkezésre álló helyet mutatja. A fehér jegy jobb széle túlnyúlik rajta. Az Elements panelen jelöljük ki a `div#jegy` elemet, majd a Computed nézetben keressük meg a dobozmodell ábráját.

```css
#jegy {
    width: 100%;
    padding: 20px;
    border: 2px solid #16364c;
}
#jegy.meret { box-sizing: content-box; }
```

A `content-box` mellett a 100% a tartalom szélességét adja meg. Ha a szülő 490 CSS-képpont széles, a teljes doboz szélessége 490 + 2 · 20 + 2 · 2 = 534 képpont. A 44 képpontos eltérés akkor is megmarad, amikor a szülő keskenyebb lesz.

**Mérés a Console panelen**

```javascript
document.querySelector("#jegy").offsetWidth -
  document.querySelector("#keret").clientWidth
```

Az első tulajdonság a jegy szegélyét is tartalmazza. A második itt a keret rendelkezésre álló belső szélessége. A szaggatott `outline` nem növeli a helyigényt. A kifejezés eredménye a hibás változatban 44.

A Styles panelen írjuk át a `content-box` értéket `border-box` értékre. Így a megadott szélességen belül kell elférnie a két szegélynek és a két belső térköznek is. A 490 képpontos jegy tartalmára 446 képpont marad.

A Device Toolbar segítségével ismételjük meg a mérést 390 képpont széles nézetben is. A javítás után mindkét szélességnél nulla az eltérés. A puszta `overflow: hidden` levágna egy részt a tartalomból, a hibás dobozszámítást változatlanul hagyná.

[Chrome – CSS-eszközök](https://developer.chrome.com/docs/devtools/css/reference)

### IV.3.7. JavaScript – helyes utasítások, téves eredmény

**05 · A végösszeg.** A Sources panelen nyissuk meg a `penztar.js` fájlt. A `const letszam = a + b;` sor száma mellé kattintva állítsunk be töréspontot. A Számítás gomb után a program az összeadás végrehajtása előtt megáll.

A **Scope → Local** nézet a változók értékeit mutatja. A **Watch** listába adjuk hozzá a `typeof a`, `typeof b` és `a + b` kifejezéseket. Ezek a program módosítása nélkül megmutatják az operátor bemeneteit és várható eredményét.

| Kifejezés | Hibás változat | Javított változat |
| --- | --- | --- |
| `a` | `"2"` | `2` |
| `b` | `"3"` | `3` |
| `typeof a` | `"string"` | `"number"` |
| `a + b` | `"23"` | `5` |
| `(a + b) * 1200` | `27600` | `6000` |

A `type="number"` mező `value` tulajdonsága is szöveget szolgáltat. Két szöveg között a `+` összefűzést végez. A következő sorban a szorzás számmá alakítja a `"23"` értéket. A művelet így végrehajtható, és a konzolon nincs kivétel.

**A javított ág lényege**

```javascript
if (!urlap.reportValidity()) return;
const a = elso.valueAsNumber;
const b = masodik.valueAsNumber;
const letszam = a + b;
```

Az ellenőrzés itt azért fontos, mert üres számmezőnél a `valueAsNumber` eredménye `NaN` lehet. Lépjünk tovább az F10 (*Step over*) billentyűvel, figyeljük meg a létszámot, majd folytassuk a futást. A Javított változatra váltva ugyanazon a törésponton ellenőrizzük a szám típusú bemeneteket. Végül kapcsoljuk ki a töréspontot.

### IV.3.8. JavaScript – hol keletkezik a kivétel?

**06 · A kivétel.** A Számítás gomb után az ár helyén gondolatjel marad. A Console panelen az alábbihoz hasonló üzenet jelenik meg.

```text
TypeError: Cannot set properties of null (setting 'textContent')
```

A program egy érték `textContent` tulajdonságát próbálta beállítani, de az érték `null` volt. A hibaüzenet melletti fájlnév és sorszám a Sources panel érintett sorára vezet.

1. Kapcsoljuk be a **Pause on uncaught exceptions** lehetőséget. A korábbi manuális töréspontokat kapcsoljuk ki.
2. Ismét kattintsunk a Számítás gombra. A megálláskor a Scope nézetben ellenőrizzük a `fizetendo` és a `cel` változókat.
3. A konzolfiókban futtassuk az alábbi két lekérdezést.

```javascript
document.querySelector("#arr")
document.querySelector("#ar")
```

Az első keresés eredménye `null`, a másodiké a dokumentumban lévő `output` elem. Az ár ekkor már helyesen 6000. A hibát az elírt azonosító okozta, egy sorral azelőtt, hogy a program megpróbálta volna kiírni az összeget.

```javascript
const cel = document.querySelector("#ar");
cel.textContent = penz.format(fizetendo) + " Ft";
```

A Call Stack megmutatja, hogy a `szamol` eseménykezelőben állt meg a program. Ha az oldal több helyről hívná ugyanazt a függvényt, a hívási lánc alapján azonosíthatnánk az érintett útvonalat.

Az `if (cel)` feltétel önmagában eltüntethetné a hibajelzést, de az összeg továbbra sem jelenne meg. A javítás ellenőrzéséhez folytassuk a futást, váltsunk át a javított állapotra, és ellenőrizzük a kiírt árat is. A következő próba előtt kapcsoljuk ki a kivételnél történő megállást.

### IV.3.9. JavaScript – amikor a régi válasz érkezik utoljára

**07 · A késői válasz.** Indítsuk el a Két gyors kérés próbát. Az összeg először 6000 Ft lesz, majd körülbelül egy másodperc múlva 2400 Ft-ra változik. A legutoljára kért ajánlat ára 6000 Ft volt.

A labor a válaszidőket `setTimeout` segítségével szimulálja. A két összeg rögzített, a létszámmezők ezért le vannak tiltva. Ebben a példában nem indul HTTP-kérés. A Network panelen nem várunk új adatsort.

| Esemény | Azonosító | Összeg | Beállított késleltetés |
| --- | ---: | ---: | ---: |
| Korábban indított ajánlat | 1 | 2400 Ft | 1100 ms |
| Később indított ajánlat | 2 | 6000 Ft | 150 ms |

A késleltetés azt adja meg, hogy a visszahívás legkorábban mikor válhat futtathatóvá. A tényleges idő a böngésző terhelésétől is függ. A Console naplójában először a 2-es, majd az 1-es válasz látszik, miközben az utolsó kérés azonosítója mindkétszer 2.

Ez **versenyhelyzet**. A végeredmény a befejezések sorrendjétől függ. A javított változat minden indításkor új sorszámot készít. A válasz feldolgozása előtt összeveti a saját sorszámát a legutóbb kiadottal.

```javascript
const azonosito = ++utolso;
setTimeout(() => {
  if (azonosito !== utolso) return;
  document.querySelector("#ar").textContent =
    penz.format(ar) + " Ft";
}, keses);
```

Ez a javítás lényegére rövidített részlet. A teljes program a próbaváltást is figyeli, így egy előző feladat időzítője nem módosíthatja a következő példát. A javított esetben mindkét válasz megérkezik, de két másodperc után is 6000 Ft marad a kijelzőn.

### IV.3.10. Melyik utasítás írta át az oldalt?

Amikor egy felirat magától megváltozik, gyakran még a fájl nevét sem ismerjük. A **DOM-töréspontot** arra az elemre tehetjük, amelyen a változás látszik. A Chrome a módosítást végrehajtó JavaScript-utasításnál áll meg.

1. A 07-es hibás eset kiválasztása után az Elements panelen keressük meg az `output#ar` elemet.
2. Az elem helyi menüjében válasszuk a **Break on → Subtree modifications** lehetőséget. A `textContent` beállítása a benne lévő szövegcsomópontot cseréli ki.
3. Indítsuk el a két kérést. Az első megálláskor nézzük meg az `azonosito` és az `ar` értékét a visszahívás helyi változói között.
4. Folytassuk a futást. A második megállás ugyanahhoz a forrássorhoz vezet, de más sorszámú válasz írná felül az előzőt. A próba után távolítsuk el a DOM-töréspontot.

**Feltételes töréspont.** A Sources panelen a `ker` függvény `console.log` sorának számára jobb gombbal kattintva válasszuk az *Add conditional breakpoint* lehetőséget. Feltételként ezt adjuk meg.

```javascript
azonosito !== utolso
```

A következő indításkor csak a már elavult válasznál állunk meg. A sorszámok változhatnak, a feltétel újabb futtatáskor is működik.

**Naplózás megállás nélkül.** Időzítési hibánál a töréspont maga is befolyásolhatja a megfigyelést. A feltételes töréspont eltávolítása után ugyanott az *Add logpoint* művelettel például a `performance.now(), azonosito, utolso` kifejezéseket naplózhatjuk. A forrásfájl eközben változatlan marad.

[Chrome – a töréspontok típusai](https://developer.chrome.com/docs/devtools/javascript/breakpoints)

### IV.3.11. Ideiglenes kísérletből tartós javítás

Egy hibát először kis, visszafordítható módosítással érdemes ellenőrizni. Ha a Styles nézetben egy szabály kikapcsolásával megszűnik a túlnyúlás, az fontos bizonyíték. A lemezen tárolt stíluslapban ettől még szerepel a hibás sor.

| Módosítás helye | Mi marad meg? |
| --- | --- |
| Elements, élő DOM | Újrarajzoláskor vagy oldalbetöltéskor elveszhet a módosítás. |
| Styles, egyszerű helyi próba | A hatás azonnal látszik, újratöltés után a fájl szabályai érvényesülnek. |
| Console | Az utasítás hatása attól függ, mit módosított. A helyi tárolóba írt érték megmaradhat. |
| Forrásfájl szerkesztőben | Mentés után az újratöltött alkalmazás is a javított forrást használja. |

A DevTools parancsmenüjében a **Show Changes** paranccsal megvizsgálhatók a támogatott forrásokon végzett módosítások. A Styles panelen kipróbált CSS-változásokat így könnyebb átvezetni a projektbe. A közvetlen DOM-átírásokból ez a nézet nem állítja elő automatikusan a szükséges HTML- vagy JavaScript-javítást.

**Önálló módosítás egy másolaton.** Másoljuk le a teljes `22-labor` mappát. A másolat `penztar.js` fájljában a `szamol` függvény két feltételes értékadását cseréljük le az alábbi sorokra.

```javascript
const a = elso.valueAsNumber;
const b = masodik.valueAsNumber;
```

Nyissuk meg a másolatot, válasszuk a 05-ös próbát, és hagyjuk a kapcsolót hibás állásban. A számításnak ekkor is helyesnek kell lennie. A labor felirata a kiválasztott üzemmódot jelzi, a szerkesztett program helyességét a kapott eredménnyel ellenőrizzük.

A módosítást a [II.8-01. Git-kiegészítő](13-kiegészítő-anyagok/13-01-git.md) szerint külön ágon is rögzíthetjük.

### IV.3.12. Ellenőrzési jegyzőkönyv és regressziós próba

A **regresszió** olyan hiba, amely egy korábban működő viselkedést ront el. A javítás után ezért az eredeti hibapéldán túl más bemeneteket és kapcsolódó műveleteket is ellenőrzünk. Az alábbi táblázat minden sora az adott eset alaphelyzetéből indul.

| Próba | Hibás állapot | Elvárt állapot javítás után |
| --- | --- | --- |
| 01. Második címke | Az első mező aktív | A második mező aktív |
| 02. Számítás | Beküldés is történik | Csak a számítás fut le |
| 03. Ár színe | `#b42318` | `#006860` |
| 04. Szélességkülönbség | 44 px | 0 px |
| 05. Két és három fő | 27 600 Ft | 6000 Ft |
| 06. Eredmény kiírása | TypeError, az ár hiányzik | 6000 Ft kivétel nélkül |
| 07. Két ajánlat | Végül 2400 Ft | Végül 6000 Ft |

**További számítási próbák a javított 05-ös esetben**

| Első csoport | Második csoport | Ellenőrzés célja | Elvárt eredmény |
| ---: | ---: | --- | --- |
| 0 | 3 | Nulla létszám | 3600 Ft |
| 3 | 0 | A sorrend felcserélése | 3600 Ft |
| 12 | 8 | Többjegyű bemenet | 24 000 Ft |
| 99 | 99 | Felső határ | 237 600 Ft |
| Üres | 2 | Kötelező mező | A böngésző jelzi a hiányt. |
| 100 | 2 | Határ túllépése | Nem készül új számítás. |

A 0 és 3 különösen tanulságos. A hibás változatban a `"03"` szövegből a szorzás során 3 lesz, ezért az ár véletlenül helyes. Fordított sorrendben a `"30"` már 30 főt jelentene. Egyetlen sikeres teszt így könnyen elfedheti az eredeti hibát.

[Interaktív jegypénztár](22-labor/index.html) · [Mintaprojekt ZIP](22-labor.zip) · [IV.2. DevTools](21-devtools.md) · [Tartalomjegyzék](jegyzet.md) · [IV.4. Külső JavaScript-könyvtárak](23-cdnjs.md)
