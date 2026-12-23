# III.5. Képek digitalizálása és képformátumok

### III.5.1. Mit őrzünk meg egy képből?

A világítótorony tetején vékony korlát fut, mögötte az ég színe fokozatosan változik. A kép alján nyolc színmező, sűrű vonalrács és egy lapos háromszög látható. Mindegyik részlet más kérdésre ad választ, amikor a kép méretét vagy tárolási módját megváltoztatjuk.

![Világítótorony naplementében, alul színmezőkkel, vonalrácscsal és ferde élekkel.](19-mintak/torony.png)

A [vektoros eredetiben](19-mintak/torony.svg) a Nap egy kör, amelyet a középpontja, a sugara és a kitöltése ír le. A [raszteres változatban](19-mintak/torony.png) a helyén sárgás képpontok találhatók. A képfájl olvasója ebből már nem kap közvetlen információt arról, hogy a látható ív egy részben takart körhöz tartozik.

A **digitalizálás** során a folytonos képi információból véges adatsort állítunk elő. A részletességet két külön döntés befolyásolja. A térbeli mintavétel meghatározza, hol veszünk mintát. A kvantálás megszabja, milyen finom különbséget tudunk rögzíteni a minták értékei között.

A [III.4. fejezetben](18-video.md) a képek időbeli sorozatát vizsgáltuk. Most egyetlen állókép segítségével követjük végig, mi történik a felvétel, az átméretezés, a színkezelés és a fájlba mentés során.

### III.5.2. A fényképezőgéptől a képpontmátrixig

A fényképezőgép objektívje az érzékelőre vetíti a jelenet képét. Egy érzékelőelem az expozíció alatt a felületére érkező fény hatását összegzi. Az eredmény függ a megvilágítástól, az expozíciós időtől és az érzékelő érzékenységétől. A kiolvasott elektromos jelet analóg–digitális átalakító számszerűsíti.

Sok színes érzékelőn egy-egy mérőhely előtt vörös, zöld vagy kék színszűrő van. A Bayer-elrendezés egyik lehetséges ismétlődő mintája a következő.

| | 1. oszlop | 2. oszlop | 3. oszlop | 4. oszlop |
| --- | --- | --- | --- | --- |
| 1. sor | Vörös | Zöld | Vörös | Zöld |
| 2. sor | Zöld | Kék | Zöld | Kék |
| 3. sor | Vörös | Zöld | Vörös | Zöld |
| 4. sor | Zöld | Kék | Zöld | Kék |

Egy vörös szűrő alatti helyen a feldolgozó a hiányzó zöld és kék értéket a szomszédos mérésekből becsüli. Ezt a műveletet demosaic eljárásnak nevezzük. A feldolgozáshoz fehéregyensúly-beállítás, zajcsökkentés és tónusleképezés is tartozhat.

A **szkenner** saját fényforrással világítja meg a dokumentumot, majd rendszerint soronként haladva méri a visszavert fényt. A lap apró betűinek felismerhetőségét az optika és a mintavétel együtt határozza meg.

A kész raszter egy kétdimenziós tömb. A világítótornyos kép 480 sorának mindegyikében 960 képpont található. Bal felső origó és nullától induló számozás esetén a jobb alsó képpont koordinátája (959, 479). Egy programban az adott hely színét gyakran a `kep[y][x]` kifejezés éri el, mert először a sort választjuk ki.

### III.5.3. Felbontás, megapixel, PPI és DPI

A képpontok száma a szélesség és a magasság szorzata. A 4000 × 3000-es fénykép 12 millió képpontot, azaz 12 megapixelt tartalmaz. Ebből még nem derül ki, mekkora papírképet készítünk belőle.

A **PPI** (*pixels per inch*) az egy hüvelykre jutó képpontok száma. Egy hüvelyk pontosan 2,54 cm. Ha a kép szélessége W képpont, és hüvelykenként p képpontot használunk, a nyomat szélessége centiméterben

$$
w_{\mathrm{cm}}=\frac{W}{p}\cdot 2{,}54.
$$

| Képméret | Sűrűség | Nyomtatott méret |
| --- | ---: | ---: |
| 960 × 480 | 300 PPI | 8,13 × 4,06 cm |
| 960 × 480 | 150 PPI | 16,26 × 8,13 cm |
| 4000 × 3000 | 300 PPI | 33,87 × 25,40 cm |
| 4000 × 3000 | 150 PPI | 67,73 × 50,80 cm |

Ha az illusztráció PPI-metaadatát 150-ről 300-ra írjuk át, újramintavételezés nélkül továbbra is 960 × 480 képpontunk lesz. A méretadatot figyelembe vevő nyomtatóprogram feleakkora szélességet és magasságot javasolhat.

A **DPI** (*dots per inch*) a nyomtató által elhelyezhető pontok sűrűségére utal. Egyetlen képpont tónusának előállításához több apró festékpont is szükséges lehet. A nyomtató 1200 DPI-s felbontásából ezért nem következik, hogy csak 1200 PPI-s fényképpel érhető el jó eredmény.

**Fordított számítás.** Egy 15 × 10 cm-es képhez 300 PPI mellett körülbelül 1772 × 1181 képpont szükséges. A papír 3∶2 képarányú. A fenti 4∶3 arányú fényképből teljes kitöltés esetén vágni kell, ha az alakok arányait meg akarjuk őrizni.

### III.5.4. Átméretezés és a részletek határa

A tesztábra alján két képpont széles sötét és két képpont széles világos csíkok váltakoznak. Egy teljes periódus négy képpont. Ha a képet negyedére kicsinyítjük mindkét irányban, egy teljes periódusra mindössze egy új képpont jut.

```text
Eredeti fényesség       0   0 255 255   0   0 255 255
Minden negyedik, első   0               0
Minden negyedik, harmadik     255             255
Négyes átlag, kerekítve   128             128
```

A számpéldában a csíkokat feketének és fehérnek tekintjük. Az induló oszloptól függően a ritkítás teljesen fekete vagy teljesen fehér területet adhat. A finom mintázat így hamis, nagy léptékű képi információvá válik. Ez a **térbeli aliasing**. Sűrű szövetek fényképezésekor hullámos moaré is megjelenhet.

A kicsinyítés előtti szűrés csökkenti a kisebb rácson már nem ábrázolható részletek hatását. A példában a négy szám számtani közepe 127,5. Fizikailag pontos fényátlagoláshoz a kódolt értékeket előbb lineáris fényintenzitássá kell alakítani.

| Nagyítási eljárás | Honnan származik az új érték? | Jellemző hatás |
| --- | --- | --- |
| Legközelebbi szomszéd | A legközelebbi eredeti képpontból | Élesen látszanak a négyzetes képpontok. |
| Bilineáris | Négy közeli érték súlyozott átlagából | Sima átmenet, lágyabb kontúr. |
| Bikubikus | Jellemzően 4 × 4-es környezetből | Részletesebbnek ható él, esetenként túllövés. |

Képpontgrafikánál cél lehet a négyzetes építőelemek megőrzése. Fényképnél általában a folytonosabb átmenetet keressük. Egyik módszer sem tudja egyértelműen visszafejteni, milyen eredeti csíkozásból származott az egyetlen szürke érték.

### III.5.5. Színmélység, paletta és tárigény

Egy b bites kód 2ᵇ különböző értéket vehet fel. A színmélység értelmezéséhez mindig tisztázni kell, hogy a megadott bitszám egy csatornára vagy az egész képpontra vonatkozik.

| Ábrázolás | Bit képpontonként | Lehetséges értékek |
| --- | ---: | --- |
| Kétszínű kép | 1 | 2 |
| Szürkeárnyalatos | 8 | 256 szürkeszint |
| Indexelt szín | 8 | Legfeljebb 256 palettabejegyzés |
| RGB, 8 bit csatornánként | 24 | 16 777 216 RGB-hármas |
| RGBA, 8 bit csatornánként | 32 | Ugyanennyi RGB-hármas, 256 alfafokozattal |
| RGB, 16 bit csatornánként | 48 | Több mint 281 billió RGB-hármas |

Az **indexelt képben** a képpont egy táblázat sorára hivatkozik. Ha a paletta 3. bejegyzése vörös, minden 3-as indexű képpont vörösként jelenik meg. A bejegyzés átírásával valamennyi ilyen képpont színe egyszerre módosulhat.

A tömörítetlen képadat mérete W oszlop, H sor és képpontonként b bit esetén, a sorvégi kitöltést és a kísérő adatokat elhanyagolva

$$
M=\frac{W\cdot H\cdot b}{8}\quad\mathrm{bájt}.
$$

A 960 × 480-as tesztábra 24 bites RGB-változata 1 382 400 bájtot igényel. Nyolcbites indexekkel a képpontmátrix 460 800 bájt, ehhez egy 256 elemű, elemenként három bájtos RGB-paletta 768 bájtot ad.

A kiinduló képben 2151 különböző RGB-hármas szerepel. Ezért egyetlen 256 színű palettára áttérve biztosan elvesznek színkülönbségek, még mielőtt bármilyen fájltömörítést alkalmaznánk.

### III.5.6. RGB, fénykeverés és átlátszóság

Az RGB additív színmodell. A kijelző vörös, zöld és kék fényének együttes hatását érzékeljük. A tesztábra alsó sorának nyolc mezője balról jobbra az alábbi kódokat használja.

| Szín | R | G | B | Hexadecimális alak |
| --- | ---: | ---: | ---: | --- |
| Vörös | 255 | 0 | 0 | `#FF0000` |
| Zöld | 0 | 255 | 0 | `#00FF00` |
| Kék | 0 | 0 | 255 | `#0000FF` |
| Cián | 0 | 255 | 255 | `#00FFFF` |
| Bíbor | 255 | 0 | 255 | `#FF00FF` |
| Sárga | 255 | 255 | 0 | `#FFFF00` |
| Fekete | 0 | 0 | 0 | `#000000` |
| Fehér | 255 | 255 | 255 | `#FFFFFF` |

A világítótorony vörös sávjának kódja `#DF493A`. Az első bájt 13 · 16 + 15 = 223, a második 73, a harmadik 58. A festett sáv ezért a tiszta vörös mezőnél több zöld és kék összetevőt tartalmaz.

Az **alfacsatorna** az átlátszatlanságot írja le. Nyolc biten 0 a teljesen átlátszó, 255 a teljesen fedő érték. Átlátszatlan háttérre helyezett, előre nem szorzott színű réteg esetén a keverést csatornánként így írhatjuk fel, ha az alfa 0 és 1 között van.

$$
C=\alpha C_{\mathrm{előtér}}+(1-\alpha)C_{\mathrm{háttér}}
$$

Félig fedő fehér réteg fekete alapon a teljes fehér fényintenzitásának felét adja. A lineáris 0,5 érték sRGB-be kódolva körülbelül 188 a 0–255 skálán. A kódértékek közvetlen számtani átlaga 128 lenne. A különbség oka az sRGB nemlineáris átviteli görbéje.

### III.5.7. CMYK és színkezelés a nyomtatásban

A kijelző saját fényt bocsát ki, a nyomaton a papírról visszaverődő fényt látjuk. A festék bizonyos hullámhosszakon elnyeli a ráeső fény egy részét. Ez a **szubtraktív színkeverés** alapja. Ideális esetben a cián főként a vörös, a bíbor a zöld, a sárga a kék összetevőt gyengíti.

A CMYK negyedik összetevője a fekete festék. A három színes festék valós keveréke gyakran nem ad tiszta, mély feketét. Egy vékony fekete betű három külön nyomólemez apró illesztési hibájától színes szegélyt kaphatna. A külön fekete csatorna ezért a szöveg élességét is segíti.

**Egyszerűsített átszámítás.** Legyen az RGB-hármas (51, 102, 153). A 255-tel osztott r, g, b értékek rendre 0,2, 0,4 és 0,6. Egy ideális modellben először a közös fekete részt választjuk le.

$$
K=1-\max(r,g,b)=0{,}4
$$

$$
C=\frac{1-r-K}{1-K},\quad M=\frac{1-g-K}{1-K},\quad
Y=\frac{1-b-K}{1-K}
$$

Az eredmény körülbelül 66,7% cián, 33,3% bíbor, 0% sárga és 40% fekete. Tiszta fekete bemenetnél K = 1, így a nevező nulla lenne. Ekkor külön szabállyal C = M = Y = 0 értéket választunk.

A képlet oktatási modell. A nyomdai átalakításhoz ismerni kell a forrás színterét, a festékeket és a papírt. Az [ICC-profil](https://www.color.org/iccprofile/) segít a számértékeket meghatározott színekhez rendelni. Ugyanaz az RGB-hármas sRGB és Display P3 színtérben eltérő színt jelölhet. A kijelző élénk zöldje kívül eshet a nyomtató reprodukálható színtartományán.

### III.5.8. BMP és PNG – hogyan kerül a raszter a fájlba?

A [BMP-mintában](19-mintak/torony.bmp) a képpontok tömörítés nélkül, 24 bites formában követik egymást. A fájl első két bájtja `42 4D`, vagyis ASCII szerint „BM”. A fejlécből kiolvasható, hol kezdődnek a képadatok, mekkora a kép és milyen módon tárolták a színeket.

| Bájtpozíció | Tartalom a mintában |
| ---: | --- |
| 10 | A képpontadatok az 54. bájtpozíción kezdődnek. |
| 18 | A szélesség 960 képpont. |
| 22 | A magasság pozitív 480, a tárolás alulról felfelé halad. |
| 28 | A képpontonkénti bitszám 24. |

A színösszetevők sorrendje itt B, G, R. A torony `#DF493A` színe három egymást követő bájtként `3A 49 DF`. Egy sor 960 · 3 = 2880 bájt, ami osztható néggyel. A fájlméret tehát 54 + 480 · 2880 = 1 382 454 bájt. Egy 961 képpontos sor 2883 adatbájtja után még egy kitöltőbájt kellene a négybájtos igazításhoz.

A [PNG-változat](19-mintak/torony.png) ugyanazokat az RGB-értékeket 24 709 bájton tárolja. A PNG soronként szűrőt alkalmazhat, majd a szűrt bájtokat DEFLATE eljárással tömöríti. A szűrés egyik módja a bal szomszéd megfelelő bájtjához képest vett különbség tárolása.

```text
Eredeti csatornaértékek      170 171 172 173 174
Bal szomszédhoz mért eltérés 170   1   1   1   1
```

Az ismétlődő különbségek jól tömöríthetők, az eredeti értékek pedig összeadással pontosan helyreállnak. A [PNG szabványa](https://www.w3.org/TR/png-3/) szürkeárnyalatos, palettás és közvetlen színű képeket, valamint átlátszóságot is támogat.

### III.5.9. GIF és JPEG – kétféle információvesztés

A [GIF-minta](19-mintak/torony.gif) egyetlen képkockájához legfeljebb 256 bejegyzésből álló színtábla tartozik. Az eredeti 2151 színből ezért reprezentatív színeket választunk, majd minden képponthoz egy palettaindexet rendelünk. A GIF az indexeket LZW-eljárással veszteségmentesen tömöríti. Az eredeti színeltérések egy része a paletta kialakításakor már elveszett.

A GIF több képkockát is kezelhet, képenként akár külön palettával. Egy kijelölt index átlátszó lehet, de a képpontonként fokozatosan változó fedettséghez például alfacsatornás PNG alkalmasabb.

![A torony ablakának négyszeres nagyítása. A JPEG-ben az élek körül új árnyalatok jelennek meg.](19-mintak/reszlet.png)

A [JPEG-mintában](19-mintak/torony.jpg) a sárga ablak sötét kerete mellett foltok jelennek meg. A példában használt JPEG-kódoló a színkülönbségi összetevőket ritkábban mintavételezte. A képi összetevőket 8 × 8-as blokkokban diszkrét koszinusztranszformációval (DCT) bontotta fel, majd az együtthatókat kvantálta.

Ha egy együttható 37, a kvantálási lépés pedig 10, a kerekített érték 4 lesz. Visszaállításkor 40-et kapunk. Egy 3 értékű együttható ugyanilyen lépéssel nullává válik. Sok nulla tömören leírható, de az éles határvonalak finom összetevői is eltűnhetnek.

Az [I.1-08. Képtömörítés és információ – JPEG](01-kiegészítő-anyagok/01-08-jpeg-es-informacio.md) kiegészítő 2–4. része a DCT mátrixát, az inverz transzformációt és a kvantálás hibáját vezeti le. Az 5–6. rész azt mutatja meg, hogyan lesz az együtthatókból tömör bitfolyam.

### III.5.10. Vektorgrafika és SVG

Egy 115 egység sugarú kör leírásához elegendő a középpont, a sugár és a megjelenés megadása. A [világítótornyos SVG](19-mintak/torony.svg) Napját a következő sor rajzolja ki.

```xml
<circle cx="615" cy="239" r="115" fill="#ffe5a7"/>
```

A `cx` és `cy` a középpont koordinátái, az `r` a sugár, a `fill` a kitöltés színe. Az [SVG](https://www.w3.org/TR/SVG2/) XML-alapú formátum, ezért a [III.2. fejezetben](16-formazott-szoveg.md) megismert elemek és attribútumok itt grafikai objektumokat írnak le.

A `viewBox="0 0 960 480"` a belső koordinátatartományt rögzíti. Ha a teljes rajzot 1920 × 960 képponton jelenítjük meg, egy rajzi egység két képpontnak felel meg. A Nap középpontja ekkor (1230, 478), sugara 230 képpont. A körvonalat a megjelenítő az új rácson számítja ki.

A kép alján látható sötét háromszög egyetlen útvonal.

```xml
<path fill="#122d46" d="M694 463L810 419 926 463Z"/>
```

Az `M` kijelöli a kezdőpontot. Az `L` a megadott pontokon át egyenes szakaszokat húz, a `Z` lezárja az alakzatot. A madarak szárnyait görbék, az égbolt színváltozását színátmenet írja le.

A vektoros leírásból képpontrácsot előállító művelet a **raszterizálás**. Ennek során többek között azt is el kell dönteni, milyen arányban fed egy ferde él egy képpontot. Az élsimítás köztes színeket hozhat létre.

A fordított irányú vektorizálás becslés. A látható napkorongból a programnak ki kellene találnia, hol folytatódik a kör a hegy mögött. A PNG egyszerű beágyazása egy SVG-be nem állítja helyre ezt a geometriát.

### III.5.11. További képformátumok és felhasználásuk

A fájlkiterjesztésből sokszor csak a lehetőségek egy része derül ki. Két azonos kiterjesztésű kép között a tömörítés, a csatornaszám, a színmélység és a beágyazott színprofil is eltérhet.

| Formátum | Jellemző tulajdonság | Mikor érdekes? |
| --- | --- | --- |
| TIFF | Többféle mintamélység, több oldal és különböző tömörítések | Szkennelés, nyomdai adatcsere, archiválás |
| WebP | Veszteséges és veszteségmentes mód, alfa és animáció | Webes fotók és illusztrációk |
| AVIF | AV1-alapú képkódolás, nagyobb bitmélység lehetősége | Kis méretű webes képek, HDR-tartalom |
| RAW | Fényképezőgéphez kötődő nyers mérési adatok és metaadatok | Utólagos fehéregyensúly- és tónusbeállítás |
| PDF | Szöveg, raszterek és vektoros elemek egy oldalon | Nyomtatható dokumentum, műszaki rajz |
| SVG | Alakzatok, görbék, szövegek és beágyazható képek | Logók, ikonok, diagramok |

A RAW többféle formátum gyűjtőneve. A nyers állományban tárolt szenzormérésekből különböző tónusú és színvilágú képeket dolgozhatunk ki. Ha viszont a felvételkor egy érzékelőhely telítődött, az ott elveszett fényességkülönbséget a RAW sem feltétlenül őrzi meg.

**Egy jegyzet illusztrációjának munkamenete.** A szerkeszthető mesterpéldány SVG maradhat. A jegyzetben közvetlenül használhatjuk, ha az olvasó támogatja. Egy rasztert váró rendszerhez a kívánt képméretben PNG-t vagy veszteségmentes WebP-t exportálhatunk. A PDF-ben a vektorgrafika megőrizhető, ha az exportálóprogram sem alakítja át idő előtt képpontokká.

### III.5.12. Ugyanaz az ábra hét képformátumban

Az SVG-ből 960 × 480 képpontos RGB-kép készült. Ezt tekintettük referenciának. A raszteres fájlokat visszaolvastuk, és mind a 460 800 helyen összehasonlítottuk a három színcsatornát. Egy képpontot akkor számoltunk eltérőnek, ha legalább egy csatorna értéke megváltozott.

| Mintafájl | Bájt | Különböző RGB-hármasok | Eltérő képpontok |
| --- | ---: | ---: | ---: |
| [SVG](19-mintak/torony.svg) | 2 551 | Megjelenítésfüggő | — |
| [BMP](19-mintak/torony.bmp) | 1 382 454 | 2 151 | 0 |
| [PNG](19-mintak/torony.png) | 24 709 | 2 151 | 0 |
| [GIF](19-mintak/torony.gif) | 37 975 | 256 | 146 360 |
| [JPEG](19-mintak/torony.jpg) | 31 534 | 39 177 | 450 412 |
| [TIFF, Deflate](19-mintak/torony.tif) | 24 778 | 2 151 | 0 |
| [WebP, veszteségmentes](19-mintak/torony.webp) | 16 370 | 2 151 | 0 |

**Hogyan lehet több szín a JPEG-ben?** Az eredetileg azonos színű pontok környezetében eltérő részletek lehetnek. A közelítő visszaállítás után egy egységes sárga mező szélén több hasonló sárga árnyalat jelenhet meg. A különböző kódértékek száma nőtt, miközben az eredeti színmező pontossága romlott.

**Miért kisebb itt a PNG?** A nagy egyszínű felületek és az ismétlődő mintázatok jól tömöríthetők. A JPEG-et 65-ös minőségi beállítással és 4:2:0 színmintavételezéssel mentettük. Egy részletgazdag fénykép vagy más kódolási beállítás megváltoztathatja a sorrendet. A számok erre a képre és ezekre a fájlokra vonatkoznak.

**Kapcsolódó levezetés és mérés** – [I.1-08. Képtömörítés és információ – JPEG](01-kiegészítő-anyagok/01-08-jpeg-es-informacio.md) · [PDF](01-kiegészítő-anyagok/01-08-jpeg-es-informacio.pdf) · [JavaScript-példa](01-kiegészítő-anyagok/01-08-jpeg-demo.cjs)

[III.4. A videó digitalizálása](18-video.md) · [Tartalomjegyzék](jegyzet.md) · [IV.1. A böngésző és funkciói](20-bongeszo.md)
