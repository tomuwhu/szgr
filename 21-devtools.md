# IV.2. A Chrome fejlesztői eszközei

### IV.2.1. Melyik panelen keressük a választ?

A [képtár](21-labor/index.html) fejlécében „2 kép” olvasható, pedig az adatfájl négy bejegyzést tartalmaz. A szerver küldött kevesebb adatot? A program hagyott ki két sort? Esetleg a böngésző emlékszik egy korábbi szűrésre? A Chrome fejlesztői eszközeivel ugyanazt az oldalt több különböző nézőpontból vizsgálhatjuk meg.

| Kérdés | Panel vagy eszköz | Megfigyelhető adat |
| --- | --- | --- |
| Melyik elem látszik? | Elements | Élő dokumentumfa, stílusok, méretek |
| Mit ír ki a program? | Console | Üzenetek, hibák, kifejezések eredménye |
| Hol születik a döntés? | Sources | Forráskód, töréspontok, változók |
| Mit kapott a böngésző? | Network | Kérések, válaszok, időzítés |
| Mire ment el az idő? | Performance | A böngésző és a program időbeli tevékenysége |
| Mit őrzött meg az oldal? | Application | Webhelyadatok, tárolók, szolgáltatások |
| Mi maradt a memóriában? | Memory | Objektumok és hivatkozásaik |
| Mi változik keskeny képernyőn? | Device Toolbar | A megjelenítési terület szimulációja |

**Megnyitás.** Asztali Chrome-ban a menüből a További eszközök → Fejlesztői eszközök pontot válasszuk. Windows és Linux alatt a Ctrl+Shift+I, macOS-en a Command+Option+I billentyűkombináció használható. Egy konkrét elemhez jobb egérgombbal a Vizsgálat (*Inspect*) művelet is választható.

Az angol panelneveket használjuk. Ha egy panel nem fér el a felső sorban, keressük a `»` menüben. A DevToolsban a Ctrl+Shift+P, illetve Command+Shift+P megnyitja a parancsmenüt. A `Show Network` kereséssel például közvetlenül elérhető a hálózati nézet.

### IV.2.2. A vizsgálat előkészítése

A [letölthető mintaprojekt](21-labor.zip) a [III.5. fejezet](19-kepek.md) világítótornyos képének négy fájlméretét használja. A böngésző a méretadatokat külön HTTP-kérésben kapja meg. A példák ezért helyi webkiszolgálóról működnek.

1. Csomagoljuk ki a ZIP-et, és nyissunk terminált abban a `21-labor` mappában, amelyben a `szerver.cjs` található.
2. A `node --version` paranccsal ellenőrizzük, hogy a [Node.js](https://nodejs.org/) elérhető-e. A projekt csak beépített modulokat használ.
3. Indítsuk el a kiszolgálót, és hagyjuk nyitva a terminált.

```bash
node szerver.cjs
```

4. Chrome-ban nyissuk meg a [helyi képtárat](http://127.0.0.1:8121/). A mérések után a terminálban a Ctrl+C állítja le a kiszolgálót.

![A képtár induló állapota négy formátummal és a fájlméretek összegével.](21-keptar.png)

A **Szűrő törlése** gombbal visszaállítható az ábrán látható alaphelyzet. Az oldal saját Újratöltés gombja csak a JSON-adatokat kéri le. A Chrome újratöltés gombja az egész dokumentumot ismét betölti.

A `127.0.0.1` a saját gépre mutat. A szerver csak ezen a címen figyel. A fájlkezelőből megnyitott `index.html` az indítási útmutatót mutatja, mert a `file:` és a HTTP alatti működés eltér.

### IV.2.3. Elements – az élő dokumentumfa

A Chrome a letöltött HTML alapján felépíti a DOM-ot, amelyet az oldal JavaScript-programja később módosíthat. A képtárban a forrásként kapott lista üres. A négy sort csak a [keptar.js](21-labor/keptar.js) program hozza létre, miután megérkeztek az adatok.

**Az eredeti és a pillanatnyi állapot összevetése**

1. Az oldalon válasszuk a Szűrő törlése gombot, majd az első fájlnéven a jobb gombos Vizsgálat műveletet.
2. Az **Elements** fában keressük meg a kijelölt `li` elem fölött a `ul#lista` szülőelemet. A bal oldali háromszöggel nyissuk ki.
3. Válasszuk ki a „30 000 bájt alatt” szűrőt. A lista most két közvetlen gyermeket tartalmaz.
4. A Network panelen az egész oldal újratöltése után válasszuk ki a dokumentum kérését. A Response nézetben az eredeti HTML-ben ez szerepel.

```html
<ul id="lista"></ul>
```

Az eltérés a működés része. A böngésző a `kepek.json` válasza alapján frissítette a dokumentumot. Ugyanez történik egy webáruházban is, amikor egy szűrő hatására megváltozik a terméklista.

**Helyi módosítás.** Az Elements fában keressük meg a `h2#osszeg` elemet. A szövegére duplán kattintva módosítsuk „Próba” értékre. A felirat azonnal megváltozik. Válasszunk másik szűrőt. A `kirajzol` függvény újra kiszámítja az összeget, és ezzel felülírja a kézi változtatást.

A módosítás a megnyitott oldal példányán történt. A lemezen lévő `index.html` érintetlen maradt. Ha a program rendszeresen újraír egy feliratot, a tartós változtatás helyét a szöveget előállító programban kell keresni.

### IV.2.4. Styles és Computed – melyik szabály érvényesül?

A képtár összesítő sávjának sötét háttere a [stilus.css](21-labor/stilus.css) fájlból érkezik. A Ctrl+Shift+C vagy macOS-en a Command+Shift+C bekapcsolja az elemválasztót. Kattintsunk az összesítő sáv szövegére.

A **Styles** nézet a kijelölt elemhez illeszkedő szabályokat és azok forráshelyét mutatja. Keressük meg a `#osszeg` szelektort. A hozzá tartozó beállítások közül három a következő.

```css
#osszeg {
    background: #15394a;
    color: white;
    padding: 16px;
}
```

A `padding` sor melletti jelölőnégyzettel kapcsoljuk ki a belső térközt. A háttér és a felirat megmarad, de a sáv alacsonyabb lesz. Kapcsoljuk vissza, majd a 16 értéket írjuk át 24-re. Ha a sorok száma nem változik, a felső és az alsó térköz egyaránt nyolc képponttal nő, így a sáv összesen 16 CSS-képponttal magasabb.

| Nézet | Mit érdemes ellenőrizni? |
| --- | --- |
| Styles | Mely szabályok illeszkednek, melyik fájlból jöttek, mely deklarációkat írta felül egy másik? |
| Computed | Milyen számított értéket használ az elem például a `padding-top` vagy a `color` tulajdonsághoz? |
| Box model | Mekkora a tartalom, a belső térköz, a szegély és a külső margó? |

Az áthúzott deklaráció lehet érvényes CSS, amely alulmaradt a szabályok közötti elsőbbségi sorrendben. A Computed nézetben szűrjünk a `color` szóra, és nyissuk ki a találatot a forrás megkereséséhez. A próba után töltsük újra az oldalt.

[Chrome – CSS vizsgálata és módosítása](https://developer.chrome.com/docs/devtools/css)

### IV.2.5. Console – kérdések az élő oldalhoz

A **Console** egyrészt megjeleníti a program és a böngésző üzeneteit, másrészt JavaScript-kifejezéseket értékel ki a kiválasztott végrehajtási környezetben. Az Esc billentyűvel más panelek alatt is megnyitható az alsó fiók. Így egyszerre látható a dokumentumfa és a konzol.

Állítsuk vissza a teljes listát. A következő kifejezéseket egyenként írjuk be a képtár oldalának konzoljába.

```javascript
document.title
document.querySelector("#osszeg").textContent
document.querySelectorAll("#lista li").length
Number(document.querySelector("#hatar").value)
```

| Kifejezés eredménye | Teljes lista | 30 000 bájt alatti szűrő |
| --- | --- | --- |
| Összesítő felirat | 4 kép · 110 588 bájt | 2 kép · 41 079 bájt |
| Listaelemek száma | 4 | 2 |
| A választó számértéke | 0 | 30 000 |

A nulla a mintaprogramban a korlátozás nélküli állapotot jelöli. A választó `value` tulajdonsága szöveges. A `Number` alakítja számmá, mielőtt a program a határértékkel dolgozna.

Az Elements panelen kiválasztott legutóbbi elem a konzolban a `$0` rövidítéssel is elérhető. Jelöljük ki az összesítőt, majd kérdezzük le a `getComputedStyle($0).paddingTop` értéket. Az eredeti stíluslappal `"16px"` az eredmény.

A program minden rajzoláskor `console.table` segítségével írja ki a látható tételeket. A napló ürítése csak az üzeneteket tünteti el. A táblázat és a mentett szűrő értéke változatlan marad. A konzolba írt kód az oldal adataihoz is hozzáférhet, ezért csak ismert és értett utasításokat futtassunk.

[Chrome – a Console áttekintése](https://developer.chrome.com/docs/devtools/console)

### IV.2.6. Sources – töréspont és lépésenkénti végrehajtás

A szűrt listában két fájlt látunk. A **Sources** panellel megállíthatjuk a futást abban a pillanatban, amikor a két elem már megvan, de a felirat még a korábbi összeget mutatja.

1. Állítsuk vissza az összes képet. A Sources panelen a Ctrl+P vagy Command+P gyorskeresővel nyissuk meg a `keptar.js` fájlt.
2. Keressük meg a `kirajzol` függvényben az `osszeg.textContent =` kezdetű sort. A sorszámra kattintva állítsunk be töréspontot.
3. Válasszuk a 30 000 bájtos korlátot. A Chrome az értékadás végrehajtása előtt megáll.
4. A **Scope → Local** részben vizsgáljuk meg a helyi változókat. A **Watch** listába adjuk hozzá a `lathato.length` és az `osszeg.textContent` kifejezést.

| Vizsgált érték a megálláskor | Várt állapot |
| --- | --- |
| `limit` | 30000 |
| `lathato.length` | 2 |
| `meret` | 41079 |
| `osszeg.textContent` | Még a korábbi négy kép összesítése |

A **Step over** egy utasítással továbblép. A Watch nézetben a felirat már az új 41 079 bájtot mutathatja, miközben a lista újraépítése még hátravan. A képernyő tényleges újrarajzolása a futás folytatásáig várhat.

A **Call Stack** megmutatja, hogyan jutottunk ide. A választó eseménykezelője meghívta a `ment` függvényt, az pedig a `kirajzol` függvényt. A **Step into** egy meghívott függvény belsejébe léphet, a **Step out** visszatér a hívóhoz.

A sorszámra ismét kattintva vegyük le a töréspontot, majd a **Resume script execution** gombbal folytassuk a programot. Az aktív töréspont a későbbi méréseket is megakasztaná.

[Chrome – JavaScript vizsgálata](https://developer.chrome.com/docs/devtools/javascript)

### IV.2.7. Network – a dokumentum és az adatkérés

A **Network** panel megnyitása után töltsük újra az egész oldalt. A bal felső rögzítőgomb legyen aktív. Az **All** nézetben a dokumentum, a stíluslap, a JavaScript és a JSON-fájl külön sorokban látszanak. A lista tartalmazhat további, a böngésző vagy egy bővítmény által indított kéréseket is.

A **Fetch/XHR** szűrővel keressük meg a `kepek.json` kérést. Kattintsunk a sorra, majd az alábbi nézetekben vizsgáljuk meg ugyanazt a tranzakciót.

| Nézet | Mit mutat a példán? |
| --- | --- |
| Headers | A teljes URL-t, a GET metódust, a 200-as állapotot és az `application/json` típust. |
| Preview | A négy objektumból álló tömböt kinyitható formában. |
| Response | A kiszolgáló által visszaadott JSON szövegét. |
| Initiator | A kérést indító programrészlethez vezető információt. |
| Timing | A várakozás, a válasz kezdetéig eltelt idő és az adatátvitel részleteit. |

**Mennyi adat érkezett a hálózaton?** Az oldal összesítőjében szereplő 110 588 bájt négy képfájl méretének összege. A kért JSON-fájl csupán a neveket és a méretértékeket tartalmazza. Az Img szűrő alatt ezért nem jelenik meg a négy világítótornyos kép. A Network Size oszlopa a ténylegesen kért erőforrásokról ad információt.

Töröljük a hálózati listát a Clear gombbal. A mérethatár módosításakor nem szükséges új kérés, mert mind a négy adat már a böngészőben van. Az oldal **Újratöltés** gombja viszont ismét lekéri a `kepek.json` fájlt. A két művelet eredménye így a képernyőn hasonló, a hálózaton jól megkülönböztethető.

[Chrome – a hálózati forgalom vizsgálata](https://developer.chrome.com/docs/devtools/network)

### IV.2.8. Network és Console – a 404-es próba

A képtár **404-es próba** gombja szándékosan egy hiányzó fájlt kér. A kísérlet közben a korábban betöltött adatok megmaradnak. A Network szűrőmezőben a `status-code:404` feltétellel elkülöníthetjük a hibás kérést.

```text
Újratöltés      GET /kepek.json     200   négy adatrekord
404-es próba    GET /hianyzo.json   404   szöveges hibaüzenet
```

A `hianyzo.json` sor Headers nézetében ellenőrizzük a címet és az állapotot. A Response megmutatja a helyi kiszolgáló válaszát. A Console panelen a program saját üzenetében a fájlnév mellett a `HTTP 404` hiba jelenik meg.

A [forráskód](21-labor/keptar.js) két lépésben ellenőrzi a kérést.

```javascript
const valasz = await fetch(fajl);
if (!valasz.ok) throw new Error("HTTP " + valasz.status);
kepek = await valasz.json();
```

A 404-es HTTP-válasz esetén a `fetch` ígérete teljesülhet, hiszen érkezett válasz. A program külön vizsgálja az `ok` értékét. A hiba miatt a harmadik sor kimarad, így a régi tömb megmarad.

**Hálózati hiba összehasonlításként.** A Network sebességválasztójában kapcsoljunk Offline módra, majd az oldal saját Újratöltés gombját használjuk. Az oldal már betöltődött, így a gomb működik, de az új kéréshez nem érkezik HTTP-válasz. A próba után állítsuk vissza a **No throttling** értéket, töröljük a szűrőmezőt, és ismét kérjük le az adatokat.

A **Preserve log** oldalváltáskor megőrzi a listát. A **Disable cache** nyitott DevTools mellett segít a gyorsítótár hatásának kizárásában. A mintaszerver eleve `Cache-Control: no-store` fejlécet küld, ezért a kapcsoló hatására itt nem várunk látványos változást.

### IV.2.9. Performance – egy művelet idejének elemzése

Az oldal **Rendezés mérése** gombja 60 000 egész számból álló külön tömböt készít és rendez. A képek sorrendje változatlan marad. A nagyobb tömb célja, hogy a művelet egy rövid teljesítményfelvételen is megtalálható legyen.

1. A Network panelen állítsuk vissza a normál hálózatot, a Sources panelen szüntessük meg a megmaradt töréspontokat.
2. A **Performance** panelen indítsunk kézi felvételt a Record gombbal. A teljes oldal újratöltését most hagyjuk ki.
3. Kattintsunk egyszer a Rendezés mérése gombra. Az eredmény megjelenése után állítsuk le a rögzítést.
4. A **Timings** sávban keressük a „Képtár – rendezés” mérést. Nagyítsunk a környezetére, majd a **Main** sávon vizsgáljuk meg a hozzá tartozó eseménykezelőt.

A kézi mérés a tömb létrehozása után indul. A három lényeges utasítás a következő.

```javascript
performance.mark("kezdet");
adatok.sort((a, b) => a - b);
const ido = performance.measure("Képtár – rendezés", "kezdet").duration;
```

A teljes kattintás feldolgozása hosszabb lehet a feliraton látható időnél. Az eseménykezelő előbb elkészíti a tömböt, majd a rendezés után szöveget ír a dokumentumba. A böngészőnek ezenfelül a módosított részt is meg kell jelenítenie.

A Main sáv egymásba ágyazott téglalapjai a hívásokat szemléltetik. A szélesség az időtartammal arányos. A **Total time** a meghívott függvények idejét is tartalmazza, a **Self time** a saját végrehajtási időt mutatja. Rövid műveletnél a mintavételezés pontossága korlátozott, ezért több azonos körülmények között készült felvételt hasonlítsunk össze.

[Chrome – futás közbeni teljesítmény elemzése](https://developer.chrome.com/docs/devtools/performance)

### IV.2.10. Application – miért marad meg a szűrő?

Válasszuk ki a 30 000 bájt alatti fájlokat, majd töltsük újra az egész oldalt. A kiszolgáló mind a négy rekordot ismét elküldi, a képtár mégis csak a WebP- és a PNG-sort jeleníti meg.

Az **Application → Storage → Local storage** fában válasszuk a `http://127.0.0.1:8121` eredetet. Az eredet (*origin*) a séma, a gépnév és a port együttese. A `localhost` és a `127.0.0.1` eltérő gépnév, így a böngésző külön tárolóként kezelheti őket akkor is, ha ugyanazt a gépet érik el.

| Művelet | A `keptar21.hatar` kulcs értéke |
| --- | --- |
| Szűrő törlése | A kulcs hiányzik. |
| 30 000 bájt alatti képek | `"30000"` |
| 40 000 bájt alatti képek | `"40000"` |
| Összes kép kiválasztása a listából | `"0"` |

A tároló értékei szövegek. A konzolban a `localStorage.getItem("keptar21.hatar")` kifejezés a mentett szöveget adja vissza. Ha nincs bejegyzés, az eredmény `null`. A táblázat nézetét szükség esetén a frissítőgombbal töltsük újra.

**A látható állapot és a mentett állapot különbsége.** Az Application panelen írjuk át a meglévő 30000 értéket 40000-re. A képtár ugyanazon a lapon nem olvassa folyamatosan a tárolót. Teljes újratöltéskor már a 40 000-es határt veszi át. Mind a négy fájl ennél kisebb.

A **Session storage** egy lap munkamenetéhez kötött tárolót, az **IndexedDB** strukturált adatok helyi adatbázisait, a **Cookies** a sütiket mutatja. A képtár ezekbe nem ír. A kísérlet végén a Szűrő törlése gomb csak a saját kulcsot távolítja el.

[Chrome – Application panel](https://developer.chrome.com/docs/devtools/application)

### IV.2.11. Memory – mi marad meg a művelet után?

A képtár minden szűréskor eltávolítja a korábbi listaelemeket és újakat hoz létre. A rendezési kísérlet közben pedig egy nagy tömb foglal helyet. Az egyik kérdés, hogy ezek mennyi memóriát igényelnek futás közben. Másik kérdés, hogy a művelet befejezése után mihez marad élő hivatkozás.

A JavaScript szemétgyűjtője felszabadíthatja az elérhetetlenné vált objektumokat. A pillanatnyi memóriahasználat emelkedése ezért még nem bizonyít memóriaszivárgást.

**Két állapot összevetése**

1. Töltsük újra az oldalt. A Console naplóját ürítsük ki, mert a kiírt objektumokat a fejlesztői eszközök is megtarthatják.
2. A **Memory** panelen válasszuk a **Heap snapshot** lehetőséget, majd a képtárhoz tartozó JavaScript-környezetet. Készítsünk pillanatképet a *Take snapshot* gombbal.
3. Futtassuk le többször a rendezést. Várjuk meg a műveletek végét, és készítsünk második pillanatképet.
4. A második felvételen a **Comparison** nézetben az elsőhöz viszonyítva vizsgáljuk meg az objektumok számát és a méretkülönbségeket.

A **Shallow size** az objektum saját helyigényét jelzi. A **Retained size** annak a memóriának a becslése, amely az objektum elérhetetlenné válásával együtt felszabadítható lenne. A **Retainers** nézetben a hivatkozási láncot követhetjük vissza.

A `meres` függvény a számtömböt helyi változóban tartja. Visszatérés után az oldal csak a mérés eredményét írja ki. Nem várjuk tehát, hogy minden kattintás újabb, tartósan elérhető 60 000 elemű tömböt hagyjon maga után. A rövid életű foglalások megfigyelésére az *Allocation instrumentation on timeline* felvétel alkalmasabb.

[Chrome – memóriapillanatképek](https://developer.chrome.com/docs/devtools/memory-problems/heap-snapshots)

### IV.2.12. Device Toolbar – keskeny képernyő vizsgálata

A DevTools bal felső részén található telefon és táblagép ikon kapcsolja a **Device Toolbar** nézetet. Megnyitott fejlesztői eszközök mellett Windows és Linux alatt a Ctrl+Shift+M, macOS-en a Command+Shift+M kombináció is használható.

Válasszuk a **Responsive** módot. A képtár teljes listáját megjelenítve először állítsuk a szélességet 800, majd 390 CSS-képpontra. Az oldal a keskeny nézetben elrejti a sávokat, a számok és fájltípusok viszont megmaradnak.

| Szélesség | A lista megjelenése |
| ---: | --- |
| 800 px | Három oszlop, a színes sáv látszik. |
| 481 px | A háromoszlopos szabály még érvényes. |
| 480 px | A kétoszlopos szabály lép életbe. |
| 390 px | A szűrő felirata külön sorba kerül. |

A jelenség oka a stíluslap végén található feltétel.

```css
@media (max-width: 480px) {
    li { grid-template-columns: 1fr auto; }
    i { display: none; }
    .vezerlo label { width: 100%; }
}
```

Az Elements panelen nyissunk ki egy listaelemet, és jelöljük ki a benne lévő `i` elemet. A keskeny változatban a Computed nézetben a `display` értéke `none`. Az elem továbbra is szerepel a DOM-ban, de a böngésző nem foglal neki helyet az elrendezésben.

A megadott szélesség a weboldal által érzékelt nézetre vonatkozik. A szimulátor nagyításának csökkentése csak azt változtathatja meg, hogy a teljes előnézet mekkorának látszik a monitoron. A valódi telefon processzora, érintéskezelése és böngészője eltérhet a szimulációtól.

[Chrome – mobileszközök szimulációja](https://developer.chrome.com/docs/devtools/device-mode)

### IV.2.13. További eszközök és összefoglaló vizsgálat

A DevTools parancsmenüjében a `Show` szó után az eszköz angol nevére kereshetünk. Az alábbi nézetek célzott kérdésekre adnak választ.

| Eszköz | Mit vizsgálhatunk vele? |
| --- | --- |
| Issues | A Chrome által felismert webhelyproblémákat és az érintett erőforrásokat. Egy sikertelen kérés részleteit továbbra is a Networkben keressük. |
| Lighthouse | Automatizált ellenőrzést indíthatunk például a teljesítményről és az akadálymentességről. Az eredmény a beállított körülményektől is függ. |
| Accessibility | Az Elements panelen megvizsgálhatjuk, milyen névvel és szereppel jelenik meg egy vezérlő az akadálymentességi fában. |
| Coverage | Mely JavaScript- és CSS-részeket használta a megfigyelt munkamenet? Egy ki nem próbált gomb kódja is tűnhet kihasználatlannak. |
| Rendering | A Paint flashing bekapcsolásával láthatóvá tehetjük az újrafestett területeket. |

**Miért látszik csak két kép?** A 30 000-es szűrő kiválasztása és az oldal újratöltése után négy megfigyelésből áll össze a magyarázat.

1. A Network válaszában négy objektum van. A szerver az összes adatot elküldte.
2. Az Application tárolójában a határérték `30000`. Ez magyarázza, miért marad meg a szűrő újratöltés után is.
3. A Sources töréspontján a `lathato` tömbben a WebP és a PNG marad. A két méret összege 16 370 + 24 709 = 41 079.
4. Az Elements fában két listaelem, a Console lekérdezésében ugyanennyi találat szerepel. A megjelenítés megfelel a program döntésének.

Ebben az esetben a szűrő törlése helyreállítja a teljes listát. A következő fejezetben azokat az eseteket vizsgáljuk, amikor a HTML, a CSS vagy a JavaScript ténylegesen javításra szorul.

[Chrome DevTools áttekintés](https://developer.chrome.com/docs/devtools/overview) · [Mintaprojekt](21-labor.zip) · [IV.1. A böngésző](20-bongeszo.md) · [Tartalomjegyzék](jegyzet.md) · [IV.3. Hibakeresés](22-debug.md)
