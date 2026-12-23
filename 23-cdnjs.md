# IV.4. Külső JavaScript-könyvtárak a cdnjs-ről

### IV.4.1. Egy feladat, három megjelenítés

A város egyik pontjából egy másikba két út vezet. Az első út rövid szakaszán torlódás alakul ki. Hány perc késés után éri meg kerülni? A [mintaprojektben](23-labor/index.html) egyetlen csúszkával változtatható a menetidő. A változás egyszerre látszik az úthálózaton, az oszlopdiagramon és a képletben.

![A felső út 4 és 6 perces, az alsó 7 és 5 perces szakaszokból áll. A két oszlop 10 és 12 percet mutat.](23-utvonal.png)

| Könyvtár | Feladat | A program által átadott adat |
| --- | --- | --- |
| Vis.js – vis-network | Úthálózat rajzolása | Csomópontok, élek és szakaszidők |
| Chart.js | A két út összehasonlítása | Útvonalnevek és összesített idők |
| KaTeX | Matematikai képlet megjelenítése | TeX-jelölésű szöveg |

A döntést a saját JavaScript-programunk hozza meg. A könyvtárakhoz az eredményt és a kirajzolás módját adjuk át. Ezt a kapcsolatot nevezzük a könyvtár **programozási felületének** (API).

### IV.4.2. Mit jelent a CDN és a cdnjs?

A **CDN** (*Content Delivery Network*) tartalomelosztó hálózat. A böngésző egy URL alapján kéri a fájlt. A szolgáltató a rendelkezésre álló kiszolgálók és gyorsítótárak segítségével válaszol. A [cdnjs](https://cdnjs.com/) ilyen hálózaton teszi elérhetővé számos nyílt forrású könyvtár közzétett változatait.

A [letölthető projekt](23-labor.zip) három helyi fájlból áll. Kicsomagolás után nyissuk meg a `23-labor/index.html` fájlt Chrome-ban. A példához internetkapcsolat szükséges. Nincs külön telepítendő npm-csomag vagy helyi kiszolgáló.

```text
23-labor/
    index.html     az oldal és a külső hivatkozások
    stilus.css     elrendezés, színek, méretezés
    labor.js       adatok, események és számítás
```

Egy tényleges könyvtárcím a projektből

```text
https://cdnjs.cloudflare.com/ajax/libs/Chart.js/4.5.0/chart.umd.min.js
```

| Címrész | Mit határoz meg? |
| --- | --- |
| `cdnjs.cloudflare.com` | A fájlt kiszolgáló hálózati végpont. |
| `ajax/libs` | A könyvtárak közös elérési útja. |
| `Chart.js` | A könyvtár cdnjs-azonosítója. A betűméret számít. |
| `4.5.0` | A példában rögzített változat. |
| `chart.umd.min.js` | A böngészőből közvetlenül használható tömörített forrás. |

A `min` a fájlnévben itt minifikált kódot jelent. A fölösleges szóközök és megjegyzések elhagyása, valamint a helyi nevek rövidítése csökkentheti a méretet. A hálózaton alkalmazott gzip vagy Brotli tömörítés ettől külön lépés. A DevTools Network panelen ezért eltérhet az átvitt és a kibontott méret.

### IV.4.3. A megfelelő fájl kiválasztása

A cdnjs keresőjében nyissuk meg a könyvtár adatlapját, válasszuk ki a verziót, majd keressük meg a felhasználási módunkhoz tartozó fájlt. Az adatlap sokszor ugyanannak a programnak többféle összeállítását is felsorolja.

| Könyvtár és verzió | Kiválasztott fájl |
| --- | --- |
| [Chart.js 4.5.0](https://cdnjs.com/libraries/Chart.js/4.5.0) | `chart.umd.min.js` |
| [vis-network 10.1.0](https://cdnjs.com/libraries/vis-network/10.1.0) | `standalone/umd/vis-network.min.js` |
| [KaTeX 0.16.11](https://cdnjs.com/libraries/KaTeX/0.16.11) | `katex.min.js` és `katex.min.css` |

Az **UMD** az itt választott összeállításoknál lehetővé teszi, hogy a hagyományos `script` elemmel betöltött könyvtárat globális néven használjuk. Az oldal így eléri a `Chart` konstruktort és a `vis.Network` típust. A Vis.js könyvtárcsaládból a hálózatokat rajzoló vis-network önálló csomagját választottuk. Ez tartalmazza a példához szükséges `vis.DataSet` típust is.

Az **ES-modul** más használati mód. A modulból a szükséges neveket rendszerint `import` utasítással kérjük. Egy ESM-fájl hagyományos szkriptként betöltve szintaktikai hibát okozhat. A `.map` fájl a hibakereséshez segíti a tömörített kód és az eredeti forrás összerendelését. A `.d.ts` a TypeScript típusleírása. Egyik sem futtatható könyvtárpótlék.

A KaTeX két közvetlen erőforrásának szerepe eltér. A JavaScript a képlet szerkezetét állítja elő. A CSS az elrendezéshez és a szükséges betűkészletek eléréséhez ad szabályokat. Ezért a `katex` név létezése mellett is előfordulhat hibás képletmegjelenítés.

### IV.4.4. Betöltési sorrend és fájlellenőrzés

Az alábbi részlet a [minta HTML-fájljából](23-labor/index.html) származik. A Chart.js betöltése után a saját program már a `Chart` névre hivatkozhat. A teljes fájlban a két sor között a vis-network és a KaTeX hivatkozásai is szerepelnek.

```html
  <script defer src="https://cdnjs.cloudflare.com/ajax/libs/Chart.js/4.5.0/chart.umd.min.js"
    integrity="sha384-XcdcwHqIPULERb2yDEM4R0XaQKU3YnDsrTmjACBZyfdVVqjh6xQ4/DCMd7XLcA6Y" crossorigin="anonymous"></script>
  <script defer src="./labor.js"></script>
```

A `defer` használatával a böngésző a HTML feldolgozása közben elkezdheti az állományok letöltését. Az ilyen külső, klasszikus szkripteket a dokumentum feldolgozása után, a megadott sorrendben futtatja. Mire a `labor.js` elindul, a dokumentum elemei elérhetők, és a sikeresen betöltött könyvtárak már lefutottak.

Az `async` ezzel szemben nem biztosítja ezt a sorrendet. Gyors hálózaton egy hibás sorrendű program sokszor működőképesnek látszik. Ha a saját, kisebb fájl előbb fut le, a `Chart` még ismeretlen lehet.

**Mit ellenőriz az integrity attribútum?** A Subresource Integrity (SRI) segítségével a böngésző a letöltött fájl tartalmát a HTML-ben megadott ellenőrző értékhez hasonlítja. Eltérés esetén a fájlt elutasítja. A külső erőforrásokhoz a minta `crossorigin="anonymous"` beállítást használ. A CDN-nek is engedélyeznie kell a megfelelő eredetközi hozzáférést.

Verziócserekor az URL-t és a fájlhoz tartozó ellenőrző értéket együtt kell frissíteni. A régi érték egy új fájlhoz általában nem illeszkedik. A tartalmi egyezés igazolása mellett a program működését is újra ellenőrizni kell.

[MDN – a script elem](https://developer.mozilla.org/en-US/docs/Web/HTML/Reference/Elements/script) · [Subresource Integrity](https://developer.mozilla.org/en-US/docs/Web/Security/Defenses/Subresource_Integrity)

### IV.4.5. A közös adatmodell

Az úthálózat négy csomópontját A, B, C és D jelöli. A két lehetséges egyszerű út A-ból D-be az A–B–D és az A–C–D. Az élekhez rendelt pozitív számok az utazási időt jelentik percben. A rajzon két vonal azonos hosszú lehet akkor is, ha az egyik szakaszon tovább tart az út.

```javascript
const kezdet = {AB: 4, BD: 6, AC: 7, CD: 5};
const utak = {...kezdet};
const felso = utak.AB + utak.BD;
const also = utak.AC + utak.CD;
```

Az objektum tulajdonságainak neve a két végpontból áll. A `{...kezdet}` új objektumba másolja a kezdőértékeket. Mivel itt mind a négy adat szám, egy későbbi módosítás után is megmarad az alaphelyzethez szükséges négy eredeti érték.

**Mikor érdemes kerülni?** Az AB szakasz idejét jelölje x. Ha a többi érték változatlan, akkor a felső út x + 6, az alsó út 7 + 5 = 12 perc. Egyenlőség akkor van, amikor x + 6 = 12, tehát x = 6.

| AB szakasz | A–B–D | A–C–D | Döntés |
| ---: | ---: | ---: | --- |
| 4 perc | 10 | 12 | A felső út 2 perccel gyorsabb. |
| 6 perc | 12 | 12 | Azonos menetidő. |
| 9 perc | 15 | 12 | Az alsó út 3 perccel gyorsabb. |

A modellben a két út előre ismert. Ezért elegendő két összeadás és egy összehasonlítás. Ha új összeköttetést vezetnénk B és C között, további útvonalakat is figyelembe kellene venni. A vis-network attól még nem számítaná ki a legrövidebb utat, hogy kirajzoltuk az új élt.

### IV.4.6. Chart.js – az első oszlopdiagram

A két utazási idő összehasonlítására oszlopdiagramot használunk. A rajzfelület egy `canvas` elem. Az alábbi rövid változat külön HTML-oldalban, a Chart.js betöltése után próbálható ki. A mintaprojekt saját vásznán már van egy diagram.

```html
<canvas id="pelda"></canvas>
```

```javascript
const vaszon = document.getElementById("pelda");
const abra = new Chart(vaszon, {
  type: "bar",
  data: {
    labels: ["A – B – D", "A – C – D"],
    datasets: [{
      label: "Menetidő (perc)",
      data: [10, 12],
      backgroundColor: ["#00796b", "#415b91"]
    }]
  },
  options: {
    scales: { y: { beginAtZero: true } }
  }
});
```

A `type` adja meg a diagram típusát. A `labels` tömb első címkéjéhez az adatsor első értéke, a másodikhoz a második érték tartozik. Ha a számokat rendezzük, de a címkéket nem mozgatjuk velük együtt, a grafikon hihető, mégis hibás eredményt adhat.

A nulla kezdőérték különösen fontos az oszlopok hosszának összehasonlításakor. A 12 perces út 20 százalékkal hosszabb ideig tart a 10 percesnél. Ha a tengely 9 percnél kezdődne, a látható oszlopok hossza 1 és 3 egység lenne.

A mintaprojektben az oszlopok fölé mozgatott egérmutatóval előhívható a pontos érték. A számokat az ábra alatt szövegként is megadjuk, így a döntés az oszlopok színének felismerése nélkül is ellenőrizhető.

[Chart.js – oszlopdiagramok](https://www.chartjs.org/docs/latest/charts/bar.html)

### IV.4.7. Vis.js – a hálózat felépítése

A vis-network két adathalmazból dolgozik. A **csomópontok** azonosítóval rendelkeznek, az **élek** ezekre az azonosítókra hivatkoznak. A következő önálló részlet az első két csomópontot és egyetlen összeköttetést rajzol ki. A hozzá tartozó `halozat` azonosítójú elemnek látható magasságot kell adni.

```html
<div id="halozat" style="height: 240px"></div>
```

```javascript
const pontok = [
  {id: "A", label: "Indulás", x: -100, y: 0},
  {id: "B", label: "Megálló", x: 100, y: 0}
];
const szakaszok = new vis.DataSet([
  {id: "AB", from: "A", to: "B", label: "4"}
]);
const halo = new vis.Network(
  document.getElementById("halozat"),
  {nodes: pontok, edges: szakaszok},
  {physics: false}
);
```

Az `id` a programban használt kulcs, a `label` a megjelenő felirat. Az „Indulás” szöveg átírható „Pályaudvar” értékre anélkül, hogy az A pontra mutató éleket újra meg kellene adni. A `from` és `to` az él végpontjait jelöli. A nyíl megjelenítését külön lehet beállítani.

A `physics: false` kikapcsolja az automatikus fizikai elrendezést. A teljes példában a négy csomópont megadott koordinátákon marad, és a húzásukat is letiltottuk. A szakaszidők átírásakor ezért könnyű követni, melyik felirat változott meg.

A `szakaszok.update({id:"AB", label:"9"})` utasítás a már meglévő él feliratát módosítja. A könyvtár azonosító alapján találja meg a megfelelő elemet.

[vis-network – hálózatok és események](https://visjs.github.io/vis-network/docs/network/)

### IV.4.8. KaTeX – a számítás megjelenítése

A [III.2. fejezetben](16-formazott-szoveg.md) a képleteket egy dokumentum részeként írtuk le. A mintaprojektben a két összeg a felhasználó döntései szerint változik. A képletet ezért a program minden módosításkor újra összeállítja.

A kezdőállapotban ezt a TeX-kifejezést szeretnénk átadni a KaTeX-nek.

```tex
T_{\min}=\min(10,12)=10\;\mathrm{min}
```

A `\min` matematikai operátor a kisebb érték kiválasztását jelöli. A `\mathrm{min}` az eredmény után álló perc mértékegységet szedi álló betűkkel. A kettő alakja hasonló, de más szerepet tölt be.

```javascript
const felso = 10;
const also = 12;
const tex = "T_{\\min}=\\min(" + felso + "," + also + ")=" +
  Math.min(felso, also) + "\\;\\mathrm{min}";

katex.render(tex, document.getElementById("keplet"), {
  displayMode: true,
  throwOnError: true
});
```

A TeX és a JavaScript is használ fordított törtvonalat. A JavaScript idézőjeles karakterláncában a `\\` jelölés egyetlen fordított törtvonalat eredményez. A `katex.render` közvetlenül a matematikai kifejezést kapja, ezért a dokumentumokban megszokott dollárjelpárra itt nincs szükség.

A `displayMode` kiemelt képletet kér. A `throwOnError` hatására hibás TeX esetén kivétel keletkezhet. A labor `proba` függvénye ezt naplózza, így egy hibás képlet mellett az adatok még olvashatók maradnak.

A számszerű eredményt a JavaScript `Math.min` függvénye határozza meg. A KaTeX a neki átadott összeget jeleníti meg, így a képlet tördelésének és a számítás helyességének vizsgálata két külön ellenőrzés.

[KaTeX – a megjelenítő API](https://katex.org/docs/api)

### IV.4.9. Az interaktív mintaprojekt vezérlése

A [labor.js](23-labor/labor.js) az `utak` objektumban tartja a négy aktuális menetidőt. Az oldal kétféle kiválasztást támogat. A legördülő listában megadható a szakasz neve, vagy közvetlenül a gráf egyik összeköttetésére kattinthatunk.

```javascript
graf.on("click", e => {
  if (e.nodes.length || !e.edges.length) return;
  el.value = e.edges[0];
  kivalaszt();
});
```

A kattintási esemény adatainál az `e.nodes` és az `e.edges` a kijelölt elemek azonosítóit tartalmazza. A feltétel kiszűri az üres háttérre és a csomópontra érkező kattintást. Az él kiválasztása a csúszkát az adott szakasz korábban tárolt idejére állítja.

```javascript
ido.oninput = () => {
  utak[el.value] = Number(ido.value);
  frissit();
};
```

A `Number` azért lényeges, mert az űrlapmező `value` tulajdonsága szöveges. A [IV.3. fejezetben](22-debug.md) láttuk, hogy a `"4" + 6` eredménye `"46"`. Az átalakítás után a 4 + 6 már a kívánt 10 percet adja.

**Mi történik egy csúszkamozdulat után?**

1. A program módosítja a kiválasztott élhez tartozó időt.
2. A `frissit` kiszámítja a két összeget, majd megállapítja a különbséget vagy a döntetlent.
3. A két szám a diagram adatsorába kerül. Az élcímkék az `utak` objektumból frissülnek.
4. A KaTeX megkapja az új minimumot tartalmazó képletet. A szöveges sor ugyanazokból az adatokból készül.

A csúszka mozgatásához nincs szükség újabb cdnjs-kérésre. A betöltött függvények a látogató böngészőjében futnak.

### IV.4.10. Frissítés, méretezés és közös jelölések

Egy hosszabb húzás alatt a csúszka számos `input` eseményt küldhet. A mintaprogram a diagramot és a gráfot egyszer hozza létre. A további események során a meglévő objektumokat módosítja.

```javascript
diagram.data.datasets[0].data = [felso, also];
diagram.update("none");
```

A `datasets[0]` az első adatsor. A `"none"` mód az adott frissítéshez kikapcsolja az átmeneti animációt. A változó számokhoz így közvetlenül hozzáigazodik az oszlopok magassága. Ha egy másik diagramot szeretnénk ugyanarra a vászonra építeni, a régi példány `destroy()` metódusa felszabadítja a hozzá tartozó erőforrásokat.

A hálózaton minden élhez ugyanazt az azonosítót használjuk a teljes futás alatt. Az alábbi rövidített frissítés csak a címkéket állítja át.

```javascript
elek.update(Object.keys(utak).map(id => ({
  id: id,
  label: String(utak[id])
})));
```

A teljes változat a kiválasztott szakaszt vastagabb vonallal jelöli. A felső út és a hozzá tartozó oszlop zöld, az alsó út és az oszlopa kék. A szín az útvonalat azonosítja. Ha a felső út lassabbá válik, továbbra is zöld marad. A győztes útvonal nevét az eredménysáv közli.

**Keskeny képernyőn** a [stíluslap](23-labor/stilus.css) 720 CSS-képpontig egymás alá helyezi a két ábrát. A Chart.js a szülőelem méretét követi. A vis-network számára a `ResizeObserver` jelzi az elérhető hely változását, majd a `fit` a hálózatot a megváltozott területhez igazítja.

[Chart.js – diagramok frissítése](https://www.chartjs.org/docs/latest/developers/updates.html)

### IV.4.11. Könyvtárbetöltési hibák a Chrome DevToolsban

A [IV.2. fejezetben](21-devtools.md) megismert Network panelen töltsük újra az oldalt. A szűrőmezőbe írjuk be a `cdnjs.cloudflare.com` nevet. A három JavaScript-fájl és a KaTeX stíluslapja mellett a képlethez szükséges betűkészletek is megjelenhetnek.

A Console panelen az alábbi kifejezések egyenként ellenőrzik a belépési pontokat. A `globalThis` használatával a hiányzó név is vizsgálható.

```javascript
typeof globalThis.Chart
typeof globalThis.vis?.Network
typeof globalThis.vis?.DataSet
typeof globalThis.katex?.render
```

A mintában mind a négy eredmény `"function"`. Az `"undefined"` szűkíti a hibakeresést, de a pontos okhoz a Network és a Console üzeneteit együtt kell megvizsgálni.

| Tünet | Mit vizsgáljunk meg? |
| --- | --- |
| 404-es válasz | A könyvtár azonosítóját, a verziót, az alkönyvtárat és a fájl nevét. |
| A kérés sikeres, a böngésző integritási hibát jelez | Az URL és az SRI-érték ugyanahhoz a fájlhoz tartozik-e? |
| A Chart név hiányzik | A futási sorrendet, a kért összeállítást és a betöltési hibákat. |
| A gráf helye üres | A `vis.Network` elérhetőségét, a célpont azonosítóját és a doboz magasságát. |
| Szokatlan a képlet tördelése | A KaTeX stíluslapját és a Font típusú kéréseket. |

**Mi történik hálózat nélkül?** A ZIP a saját forrásfájlokat tartalmazza. Ha a külső könyvtárak nem érhetők el a gyorsítótárból sem, a labor állapotsora jelzi a hiányt. A szöveges összehasonlítás önállóan működik. Teljesen offline kiadáshoz a könyvtárak helyi példányai és a KaTeX CSS által hivatkozott betűkészletek is szükségesek.

### IV.4.12. Ellenőrzési példák és önálló továbbfejlesztés

Nyissuk meg a [mintaprojektet](23-labor/index.html), majd kattintsunk az **Alaphelyzet** gombra. A felső út 10 perc, az alsó 12 perc. A következő próbák egymásra épülnek.

| Művelet | Felső út | Alsó út | Minimum |
| --- | ---: | ---: | ---: |
| AB értékét 6-ra állítjuk. | 12 | 12 | 12 |
| AB értékét 9-re növeljük. | 15 | 12 | 12 |
| A gráfon AC-re kattintunk, idejét 11-re állítjuk. | 15 | 16 | 15 |
| BD idejét 7-re változtatjuk. | 16 | 16 | 16 |
| Alaphelyzetet kérünk. | 10 | 12 | 10 |

A második sor különösen hasznos ellenőrzés. A felső oszlop nő, a minimum továbbra is 12. Az eredmény helyességéhez tehát nem szükséges minden kijelzett számnak megváltoznia. Az utolsó sorban a kiválasztott szakasznak és a csúszkának is vissza kell állnia az AB, illetve a 4 értékre.

**Továbbfejlesztés – a két út közötti különbség.** A `frissit` függvényben az összesítések után képezzünk egy további mennyiséget.

```javascript
const kulonbseg = Math.abs(felso - also);
```

A két út idejének felcserélésekor ez a szám változatlan. Az előjeles különbség ezzel szemben megmutatná azt is, melyik út gyorsabb. A mintaprojekt a döntésben már használja az abszolút értéket. Önálló módosításként jelenítsük meg a levezetését még egy KaTeX-képletben. A döntetlen esetén nullát kell kapnunk.

Ha a projektet a [II.8-01. kiegészítő](13-kiegészítő-anyagok/13-01-git.md) szerint GitHub Pagesen publikáljuk, a három helyi fájl maradjon egy könyvtárban. A külső hivatkozások továbbra is a cdnjs HTTPS-címeire mutatnak.

[Mintaprojekt ZIP](23-labor.zip) · [IV.3. Hibakeresés](22-debug.md) · [Tartalomjegyzék](jegyzet.md) · [V.1. Hálózati topológiák](24-halozatok.md)
