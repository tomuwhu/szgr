# I.3-08. Beviteli és kiviteli perifériák

### 1. Mennyi idő alatt jelenik meg egy leütött betű?

[Interaktív periférialabor](03-08-labor.html) · [A számítógép részei](../03-eszkozok.md) · [Interfészek és DMA](03-07-alaplap.md)

Nyomj le egy betűt egy szövegszerkesztőben. A kapcsoló záródása és a képernyőn megjelenő betű között több eszköz dolgozik. Az egyik elektromos állapotot mér, a másik adatot továbbít, egy harmadik képpontokat számol, végül a kijelző fényt állít elő. Mindegyiknek saját időzítése van.

| Állomás | Mi változik? | Milyen adat keletkezik? |
|---|---|---|
| Billentyűkapcsoló | érintkezés vagy érzékelőjel | helyi kapcsolóállapot |
| Billentyűzetvezérlő | az állapotot elfogadja | lenyomott billentyűk jelentése |
| Operációs rendszer | kiosztást és módosítókat alkalmaz | billentyűesemény, szövegbevitel |
| Alkalmazás | módosítja a dokumentumot | új megjelenítési feladat |
| Grafikus rendszer | kirajzolja a karakter alakját | kép a megjelenítéshez |
| Monitor | megváltoztatja a fénykibocsátást | látható betű |

**Bemenet és kimenet.** Az irányt a számítógéphez viszonyítjuk. Az egér elmozdulást küld a gépnek, a nyomtató megkapja a dokumentumot. Ugyanakkor egy billentyűzeten a gép visszajelző LED-et kapcsolhat, a nyomtató pedig papírhiányt jelenthet. A besorolás a fő feladatot írja le.

**Kezdő kísérlet.** A labor Monitor lapján nézd meg az alapbeállítást. Az alkalmazás 6 ms alatt elkészíti a következő képet, a kijelölt pixel változása mégis csak 33 ms után fejeződik be. Jegyezd fel, miből áll össze az idő. A nyolcadik oldalon kézzel is kiszámoljuk.

A szimulációk egy-egy jelenséget különítenek el. A böngésző nem rögzíti a tényleges billentyűleütéseidet, nem kér mikrofon-hozzáférést, és nem mér fizikai kijelzőkésést.

### 2. A billentyűzet belseje – kapcsolók és vezetékek

Ha mind a 104 billentyűhöz saját bemeneti lábat rendelnénk, a vezérlőnek sok külön vezetéket kellene kezelnie. A billentyűmátrixban minden kapcsoló egy sor- és egy oszlopvezeték között helyezkedik el. Nyolc sor és tizenhárom oszlop $8\cdot13=104$ pozíciót kínál mindössze $8+13=21$ közös jelvezetékkel.

**Egy pásztázási ciklus.** A vezérlő sorban kiválasztja a sorokat, és minden kiválasztás után beolvassa az oszlopokat. Egy lehetséges megvalósításban a bemeneteket ellenállás tartja magas szinten, az aktív sort a vezérlő alacsony szintre húzza, a többi sor nagy impedanciájú. Zárt kapcsolónál a megfelelő oszlop alacsony szintre kerül. A program ezt lenyomásként értelmezi.

A labor kilenc kapcsolójának elrendezése az alábbi. A fizikai billentyűzet nyomtatott áramköri lapján a villamos sorok eltérhetnek a kézzel érzékelhető elrendezéstől.

| Sor | O0 | O1 | O2 |
|---|---|---|---|
| S0 | Q | W | E |
| S1 | A | S | D |
| S2 | Y | X | C |

**Próba.** A Billentyűzet lapon válaszd a Felengedés gombot, majd kattints a W és a D billentyűre. A Következő sor gombbal olvasd végig a mátrixot. Az S0 sorban O1, az S1 sorban O2 aktív, az S2 sorban nincs találat.

Egy teljes pásztázás végén a vezérlő összehasonlíthatja az eredményt az előző állapottal. Ha a bitek sorrendje balról jobbra O0, O1, O2, akkor a W lenyomásakor az S0 sor `000` értéke `010`-re változik. A két állapot bitenkénti XOR művelete megmutatja, hol történt változás.

**A kapcsoló típusa.** Egy mechanikus érintkező és egy membrános kapcsoló is zárhat elektromos utat. Más billentyűzetek fényút vagy mágneses tér változásából következtetnek a billentyű helyzetére. Az érzékelési elv és a számítógépnek továbbított üzenet két külön tervezési döntés.

### 3. Három ujj, négy jel – a szellembillentyű

Kattints az Alapértékek gombra. A Q, W és A zárva van, az S nyitva. A diódák nélküli modell mégis négy lenyomást jelez. Hagyd aktívan az S1 sort, és kövesd végig a zárt kapcsolókból álló utat.

![A három fizikailag zárt kapcsoló mellett az S is érzékelhető](03-08-0.png)

*1. ábra. A zöld gombok valóban zártak. A szaggatott keretű S a közvetett összeköttetés miatt látszik aktívnak.*

Az S1 sor az A kapcsolón keresztül összeköttetésbe kerül az O0 oszloppal. Onnan a Q kapcsolón át elérhető az S0 sor, majd a W kapcsolón át az O1 oszlop. A vezető út a kiválasztott sorból indulva

$$
S1\longleftrightarrow A\longleftrightarrow O0
\longleftrightarrow Q\longleftrightarrow S0
\longleftrightarrow W\longleftrightarrow O1.
$$

Az O1 bemeneten ugyanaz az aktív szint jelenhet meg, mint ha az S kapcsoló zárva lenne. A fenti út az összeköttetést szemlélteti. A tényleges áramirány a meghajtás polaritásától függ.

**Kapcsold be a diódákat.** A helyesen tájolt dióda megengedi a kiválasztott kapcsoló érzékelését, de a kerülőút egyik kapcsolóján már fordított irányban kellene áthaladni. A téves jel eltűnik. A [QMK mátrixmagyarázata](https://docs.qmk.fm/how_a_matrix_works) kapcsolási rajzokkal is bemutatja a jelenséget.

**Ellenpróba.** Diódák nélkül zárd az S kapcsolót is. A fizikailag lenyomott gombok száma megváltozik, az érzékelt minta ugyanaz marad. Ezért pusztán ebből a mintából a két helyzet nem különböztethető meg biztosan. Egy vezérlő dönthet úgy, hogy bizonytalan esetben inkább elnyom egy új eseményt.

### 4. Pergésmentesítés, USB-jelentés és karakterkód

Egy mechanikus kapcsoló zárásakor az érintkezők rövid ideig többször szétválhatnak. Ha minden átmenetet önálló eseményként fogadnánk el, egyetlen mozdulatból több leütés keletkezhetne. A pergésmentesítés egyik módszere, hogy az új állapotot csak több egymást követő, azonos minta után fogadjuk el.

| Minta sorszáma | 1 | 2 | 3 | 4 | 5 | 6 | 7 | 8 |
|---|---|---|---|---|---|---|---|---|
| Mért állapot | 0 | 1 | 0 | 1 | 1 | 1 | 1 | 1 |
| Egymást követő egyesek | 0 | 1 | 0 | 1 | 2 | 3 | 4 | 5 |

Öt szükséges minta mellett a nyolcadik mintánál fogadjuk el a lenyomást. Ha a teljes pásztázás gyakorisága $f$, a mintaköz $T=1/f$. A már stabil állapot kezdetétől az első mintáig legfeljebb egy periódust várunk. Utána még $k-1$ periódus kell.

$$
(k-1)T\le t_{\rm elfogadas}\le kT.
$$

A laborban 1000 pásztázás/s és öt minta mellett 4–5 ms az eredmény. A kapcsoló tényleges pergési ideje ehhez még hozzáadódhat. A csúszka az elfogadási ablakot számolja, a mátrix gombjait azonnal átkapcsolhatod.

**Mi érkezik a géphez?** Egy USB-s billentyűzet a [HID eszközosztály](https://www.usb.org/hid) szabályai szerint közölheti az aktív billentyűket és módosítókat. A jelentés formáját a leíró határozza meg. A mátrix pásztázása és a jelentések továbbítása külön időzítéssel történhet.

A fizikai hely, a billentyű jelentése és a bevitt szöveg különbözhet. Böngészőben a [KeyboardEvent.code](https://developer.mozilla.org/en-US/docs/Web/API/UI_Events/Keyboard_event_code_values) a fizikai hely azonosítására szolgál. A `key` az aktuális kiosztást és módosítókat is tükrözi. Egy ékezetes karakterhez több leütés is tartozhat. A hosszan nyomva tartott gomb ismétlése pedig szándékos funkció, amelyet a pergésmentesítés után is elő lehet állítani.

### 5. Az optikai egér két képből becsül mozgást

Az optikai egér megvilágítja az alatta lévő felületet. Egy kis optikai rendszer a felület részleteit az érzékelőre vetíti. A mozgás becsléséhez egymás után készült felvételeket kell összeilleszteni. A laborban a kétdimenziós feladatból egyetlen sort választottunk ki.

![Az első intenzitássor öt középső mintája és az eltolt párja](03-08-1.png)

*2. ábra. A két narancsszínű keret a modellben előállított eltolást jelzi. Az alsó diagram hét lehetséges eltolás hibáját mutatja.*

Az első felvétel legyen $I$, a következő $J$. Ha egy mintázat $d$ cellával jobbra tolódott, az első kép $x$ helyén mért értékhez a második kép $x+d$ mintája tartozik. A labor az abszolút eltérések összegét számolja.

$$
E(d)=\sum_{x=3}^{7}|I(x)-J(x+d)|,\qquad d\in\{-3,\ldots,3\}.
$$

A szabálytalan mintánál a második képbe pontosan kétcellás eltolást építettünk be. Az $E(2)$ értéke nulla. A labor a felület képének elmozdulását jelzi. Ha a szenzor jobbra mozdul az álló asztal fölött, az asztal részletei a szenzor látómezejében jellemzően balra haladnak. A mutató vezérléséhez ezt az iránykapcsolatot is figyelembe kell venni.

**Próba.** Válts Csíkos felületre. A −2, 0 és +2 eltolásra is nulla hibát kapsz, mert a minta két cellánként ismétlődik. Egyszínű felületen mind a hét jelölt azonos eredményt ad. Az adatból ilyenkor az elmozdulás nem határozható meg egyértelműen. Valódi érzékelők több képpontot és összetettebb becslési eljárásokat használhatnak.

### 6. CPI, jelentési gyakoriság és a mutató helyzete

Az egér mozgási felbontását gyakran CPI-ben, azaz hüvelykenkénti számlálási egységekben adják meg. A kereskedelmi leírásokban erre a DPI megnevezés is gyakori. Egy hüvelyk 25,4 mm. Ha az egér $d$ millimétert halad és a névleges beállítás $c$ CPI, a várható lépésszám

$$
N=c\,d/25{,}4.
$$

| Kézmozgás | 400 CPI | 800 CPI | 1600 CPI |
|---|---:|---:|---:|
| 12,7 mm | 200 | 400 | 800 |
| 25,4 mm | 400 | 800 | 1600 |
| 50,8 mm | 800 | 1600 | 3200 |

**Egy lépés hány képpont?** A válasz a szoftveres feldolgozástól függ. Egy egyszerű leképezésben a mutató helye $x_{\rm uj}=x_{\rm regi}+g\Delta x$. Ha az erősítés $g=0{,}5$ képpont/lépés, az 800 lépésből 400 képpontnyi mozgás lesz. Gyorsítás esetén az erősítés függhet a mozdulat sebességétől is.

A jelentési gyakoriság azt szabja meg, milyen időközönként adódhat újabb továbbítási lehetőség. A labor ideális periódusokkal számol. A 125 Hz-es ütem 8 ms, az 1000 Hz-es 1 ms periódust jelent. Egyenletesen eloszló eseményidő esetén az átlagos várakozás 4, illetve 0,5 ms.

**Három külön időskála.** Az optikai érzékelő felvételeinek üteme, az egér jelentéseinek üteme és a monitor frissítési üteme egymástól eltérhet. Egy 60 Hz-es képernyő két frissítése között akár 16–17 darab 1000 Hz-es jelentési időköz is eltelhet.

**Feladat.** Állítsd az Egér lapon a mozgást 12,7 mm-re, az érzékenységet 1600 CPI-re és az ütemet 500 Hz-re. Ellenőrizd a 800 lépést és a 2 ms-os periódust. A felső képminta közben nem változik. Az illesztési feladat és a kézmozgás kalibrációja két önálló modell.

### 7. A monitor képe – felbontás, képsűrűség és fény

Egy monitor felbontása a vízszintesen és függőlegesen címezhető képpontok számát adja meg. A fizikai méret ismerete nélkül ebből még nem derül ki, milyen sűrűn helyezkednek el a képpontok. Négyzetes képpontokat feltételezve, $D$ hüvelykes képátló mellett a képsűrűség

$$
\mathrm{PPI}=\frac{\sqrt{W^2+H^2}}{D}.
$$

| Képátló | Felbontás | Képsűrűség | Egy képpont szélessége |
|---|---|---:|---:|
| 24 hüvelyk | 1920 × 1080 | 91,8 ppi | 0,277 mm |
| 27 hüvelyk | 2560 × 1440 | 108,8 ppi | 0,233 mm |
| 27 hüvelyk | 3840 × 2160 | 163,2 ppi | 0,156 mm |

Egy 100 képpont széles ikon az első kijelzőn körülbelül 27,7 mm, a harmadikon 15,6 mm széles lenne, ha egy képi minta pontosan egy kijelzőpixelnek felelne meg. A felület méretezése lehetővé teszi, hogy nagyobb képsűrűségnél több fizikai képpont rajzolja ki ugyanazt a kezelőelemet.

**LCD.** Egy tipikus folyadékkristályos kijelzőben a háttérvilágítás fénye optikai rétegeken halad át. A vezérlés a folyadékkristályos réteg állapotán keresztül szabályozza, mennyi fény jut át. Színszűrők segítségével különböző színösszetevők állíthatók elő.

**OLED.** Az aktív fénykibocsátó elemek elektromos meghajtás hatására maguk világítanak. A fekete területeken a kibocsátás nagymértékben csökkenthető. A fizikai alképpontok elrendezése paneltípusonként eltérhet.

A [grafikus processzor](03-04-gpu.md) által előállított RGB-értéket a kijelző elektronikája alakítja az adott panelhez szükséges meghajtássá. A digitális kód és a kibocsátott fény kapcsolata általában nem lineáris. A 128-as kód ezért nem feltétlenül jelenti a 255-ös kódhoz tartozó fény felét.

### 8. Képfrissítés, soronkénti kiolvasás és válaszidő

A Monitor lapon azt követjük, mikor válik láthatóvá egy alkalmazáshoz már megérkezett esemény hatása. A szimulátor rögzített frissítést feltételez. Az elkészült képet a következő frissítés kezdetén lehet átadni. Ha pontosan ekkor készül el, a modell még elfogadja.

![A feldolgozás, a következő frissítésig tartó várakozás, a kiolvasás és a pixelátmenet](03-08-2.png)

*3. ábra. A függőleges vonalak a képciklusok kezdetét jelölik. A felső skála milliszekundumban értendő.*

Legyen $T=1000/f$ ms a periódus, $t_0$ az esemény időpontja, $p$ a feldolgozási idő. Az új képet az alábbi időpontban kezdjük kiolvasni.

$$
t_s=T\left\lceil\frac{t_0+p}{T}\right\rceil.
$$

A 60 Hz-es alapbeállításnál $T=16{,}667$ ms. A 70%-os fázisú esemény 11,667 ms-nál érkezik. A képkészítés 6 ms, vagyis a kép 17,667 ms-nál kész. Éppen lekéstük az első határt. A következő 33,333 ms-nál van, így a várakozás 15,667 ms.

A képernyő közepéig még fél periódus, 8,333 ms telik el. A pixelátmenetre további 3 ms-ot számolunk. Az eseménytől mért idő tehát $6+15{,}667+8{,}333+3=33$ ms.

**Próba.** Csökkentsd a feldolgozást 4,5 ms-ra. Most a kép még belefér az első ciklusba. A teljes idő 16,333 ms-ra esik. Az 1,5 ms-os számítási megtakarítás egy teljes frissítési periódust nyert. Valódi kijelzőn a kiolvasás üteme, a pufferelés, a változó frissítés és a színátmenet is módosíthatja ezt az eredményt.

### 9. A gombnyomástól a megjelenésig

Az előző oldal órája az alkalmazásnál indult. Most tegyük elé a billentyűzetet és az átvitelt is. A következő számításban minden időpontot ugyanahhoz az órához viszonyítunk. Ez azért lényeges, mert az egyik szakasz befejezésének időpontja dönti el, hogy a következő szakasz melyik ciklusát érjük el.

Tegyük fel, hogy a kapcsoló a nulladik pillanatban már stabil. Az első minta 0,4 ms múlva készül, a pásztázási periódus 1 ms. Öt azonos minta szükséges. A továbbítási lehetőségek egész milliszekundumonként követik egymást. Az operációs rendszer feldolgozása 0,5 ms, az alkalmazás képkészítése 6 ms.

| Esemény | Abszolút időpont |
|---|---:|
| Első stabil minta | 0,4 ms |
| Ötödik stabil minta | 4,4 ms |
| Következő jelentés | 5,0 ms |
| Az alkalmazás megkapja az eseményt | 5,5 ms |
| A kép elkészül | 11,5 ms |
| A következő 60 Hz-es frissítés indul | 16,667 ms |
| A képernyő közepéhez ér a kiolvasás | 25,0 ms |
| A 3 ms-os pixelátmenet véget ér | 28,0 ms |

A Monitor lapon 60 Hz mellett állítsd a kezdőfázist 33%-ra. Ez éppen 5,5 ms. A labor az esemény beérkezésétől még 22,5 ms-ot számol. Az első 5,5 ms-ot hozzáadva újra 28 ms-ot kapunk. A két kísérlet beállításait kézzel kapcsoltuk össze.

**Mérési feladat.** Ha egy kamera másodpercenként 240 képet rögzít, két felvétel kezdete között körülbelül 4,17 ms telik el. Egyetlen felvételsorozatból ezért óvatosan következtess 1 ms körüli különbségekre. A látható gombmozgás és a villamos kapcsolás időpontja sem feltétlenül egyezik.

A frissítési periódus, a képfeldolgozás és a pixel fizikai válaszideje három külön mennyiség. Egyetlen, a dobozon feltüntetett válaszidőből a teljes bemeneti késés nem számolható ki.

### 10. A dokumentumtól a papírig

Egy oldal tartalmazhat karaktereket, vektoros görbéket és fényképeket. A nyomtatás során pontosan meg kell határozni, hogy a papír egyes területeire milyen színezőanyag kerüljön. A **raszterizálás** a geometriai és szöveges leírást térbeli mintarácsra képezi. A munkát a számítógép, a nyomtató vezérlője vagy a kettő együtt végezheti.

**A nyomtatási sor.** Az alkalmazás átadja a feladatot a rendszernek. A nyomtatási sor ideiglenesen tárolja és ütemezi a feladatokat. Az alkalmazás már visszaadhatja a vezérlést, miközben a nyomtató még az előző oldalt készíti. A sorban megjelenő állapot és az elkészült papírlap ezért eltérő időpontokat jelezhet.

**Tintasugaras eljárás.** A nyomtatófej fúvókáin keresztül apró cseppek jutnak a hordozóra. A csepp kilökését egyes rendszerekben hőhatással létrehozott buborék, más rendszerekben piezoelektromos alakváltozás segíti. A fej és a papír egymáshoz viszonyított mozgását a cseppek időzítésével kell összehangolni.

**Elektrofotografikus eljárás.** A rendszer feltölti a fényérzékeny felületet, majd a vezérelt megvilágítás térbeli töltésképet hoz létre. A festékpor a megfelelő területekhez tapad, átkerül a hordozóra, végül a rögzítőegység hővel és nyomással tartóssá teszi a képet. A megvilágítást lézer vagy LED-sor is végezheti.

| Megfigyelés | Első elkülönítő próba |
|---|---|
| A dokumentum sokáig várakozik | Nézd meg a nyomtatási sort és a korábbi feladatokat. |
| Csak egyetlen dokumentumban hibás a betűkép | Hasonlítsd össze a nyomtatási előnézettel. |
| Minden nyomaton azonos helyen látszik csík | Hasonlítsd össze a beépített tesztoldallal. |

**Miért számít az első oldal ideje?** Egy 30 oldal/perc folyamatos sebességű gép két elkészült oldal között átlagosan két másodpercet igényelhet. Ha az első oldal nyolc másodperc után kész, tíz oldal ideje ideális folyamatos üzemben $8+9\cdot2=26$ másodperc.

### 11. PPI, DPI és LPI – három különböző sűrűség

A PPI a képminták, a DPI a nyomtató címezhető pontjainak hüvelykenkénti számát jelöli. Az LPI a nyomtatási raszter vonalsűrűsége. A [nyomtatási felbontás és a rasztersűrűség](https://helpx.adobe.com/illustrator/desktop/save-and-export/export-files-to-different-formats/change-printer-resolution-and-screen-frequency.html) a nyomdai előkészítésben is külön beállítás lehet.

A Nyomtató lapon 3000 képpont széles fényképet 25,4 cm, azaz tíz hüvelyk szélességben nyomtatunk. A kép sűrűsége 300 ppi. A 600 dpi-s nyomtató eközben 6000 vízszintes ponthelyet címezhet. Egy képpont szélességére így átlagosan két nyomtatópont jut.

![Egy négyszer négyes rasztercella hat fekete ponttal és a minta ismétlődése](03-08-3.png)

*4. ábra. A kért 37%-os fedettséghez a legközelebbi megvalósítható érték 6/16, vagyis 37,5%. A labor rendezett küszöbmátrix alapján választja ki a pontokat.*

Egy idealizált, kétállapotú pontokból felépülő $n\times n$ cellában a fekete pontok száma 0 és $n^2$ között változhat. Így $n^2+1$ különböző területi fedettség áll rendelkezésre. A tengelyekkel párhuzamos modellben a cellasűrűség $\mathrm{DPI}/n$.

| Cella | Szintek | 600 dpi mellett |
|---|---:|---:|
| 2 × 2 | 5 | 300 cella/hüvelyk |
| 4 × 4 | 17 | 150 cella/hüvelyk |
| 8 × 8 | 65 | 75 cella/hüvelyk |
| 16 × 16 | 257 | 37,5 cella/hüvelyk |

A nagyobb cella több fedettségi értéket kínál, de ugyanazon a papírfelületen kevesebb önálló cella fér el. Valódi nyomaton a festék terülése, a papír és a pontok átfedése is befolyásolja a tónust.

### 12. Szkenner, kamera és színkezelés

A síkágyas szkenner megvilágítja az eredetit. Egy érzékelősor a visszavert fényt méri, miközben a letapogató egység végighalad az oldalon. Az egyik tengely mintáit az érzékelőelemek elhelyezése, a másikét a mozgatás és a kiolvasás ütemezése határozza meg.

**Egy A4-es oldal digitalizálása.** A 210 × 297 mm-es lap méretét hüvelykre váltjuk. Hüvelykenként 300 képmintával, a méreteket a legközelebbi egészre kerekítve

$$
W\approx(210/25{,}4)\cdot300\approx2480,\quad
H\approx(297/25{,}4)\cdot300\approx3508.
$$

Csatornánként 8 bites RGB esetén a tömörítetlen adatmennyiség $2480\cdot3508\cdot3=26\,099\,520$ bájt, körülbelül 24,89 MiB. Ha mindkét irányban kétszer sűrűbben mérünk, közel négyszeres adatmennyiség keletkezik. A szoftveres interpoláció növelheti a kép méretét, az eredeti mérésből hiányzó finom vonalakat azonban nem tudja garantáltan rekonstruálni.

**Miért jelenhet meg hullámos minta az újság beszkennelésekor?** Az eredeti nyomat periodikus pontrácsa és a szkenner mintarácsa együtt új, alacsonyabb térbeli frekvenciájú mintázatot hozhat létre. A moaré csökkentésének egyik útja a kellően sűrű beolvasás, majd a kicsinyítés előtti térbeli szűrés.

**A színek útja.** A monitor fényt bocsát ki, a papír a megvilágítás egy részét veri vissza. A kijelző RGB-csatornái és a nyomtató cián, bíbor, sárga és fekete színezőanyagai eltérő fizikai rendszert alkotnak. Az eszközprofilok segítenek számszerűen leírni a színválaszt, de a két eszköz megjeleníthető színtartománya eltérhet.

A kamera szintén térbeli mintákat állít elő. Mozgó tárgynál az expozíciós idő és a különböző sorok kiolvasási ideje is számít. Az [alapfejezet](../03-eszkozok.md) fényképezési példája a képadat további útját mutatja be.

### 13. Mikrofon és analóg–digitális átalakítás

A hang a levegő nyomásának időbeli változásaként érkezik a mikrofonhoz. A mikrofon az érzékeny elem elmozdulását elektromos jellé alakítja. Egy lehetséges bemeneti láncban az előerősítő beállítja a jelszintet, a szűrő korlátozza az átengedett frekvenciasávot, majd az átalakító digitális mintákat ad.

**Mintavételkor** az időt diszkrét pontokon vizsgáljuk. **Kvantáláskor** a mért amplitúdót a megengedett értékek valamelyikéhez rendeljük. A mintavételi frekvencia módosítása és a bitmélység növelése ezért eltérő problémát old meg.

| Paraméter | Jelentés | Példa |
|---|---|---|
| $f_s$ | minták száma másodpercenként, csatornánként | 48 000 Hz |
| $b$ | egy minta tárolási szélessége | 16 bit |
| $c$ | csatornák száma | 2 |
| $t$ | felvétel időtartama | 60 s |

Szorosan csomagolt, tömörítetlen PCM-adat esetén a fejléc nélküli méret $D=f_s b c t/8$ bájt. A fenti példában ez 11 520 000 bájt, azaz 11,52 MB. A labor Hang lapján válaszd a 48 000 Hz-es mintavételt, majd módosítsd csak a bitmélységet 24 bitre. A méret 17,28 MB-ra nő.

**Mi történik túlvezérléskor?** Ha az analóg bemenet meghaladja az átalakító tartományát, különböző csúcsértékek ugyanahhoz a szélső kódhoz kerülhetnek. A jel teteje ellaposodik. A későbbi digitális halkítás a már elveszett csúcsalakot nem állítja vissza.

A [számábrázolási fejezetben](../02-adatformátumok.md) tárgyalt előjeles kódolással 16 biten −32 768 és 32 767 közötti egész értékeket tárolhatunk. A kvantálási hiba a lépésköztől és a kerekítés szabályától függ. A labor hullámábrája a kvantálás előtti mintákat jelöli, ezért a felbontásválasztó csak a tárolási számítást módosítja.

### 14. Hogyan látszhat 6000 Hz helyett 2000 Hz?

A Hang lapon két folytonos idejű koszinuszt és a közös mintavételi pontokat látod. A bemenet 6000 Hz-es, a mintavétel 8000 Hz-es. Egy milliszekundumban a bemenet hat teljes rezgést végez. A mintavevő ugyanennyi idő alatt nyolc mintaközzel halad előre.

![A 6000 és a 2000 Hz-es koszinusz közös mintái 8000 Hz-es mintavételnél](03-08-4.png)

*5. ábra. A fekete pontokon a két görbe találkozik. A jobb szélső minta már a következő milliszekundum kezdete.*

A jelenség neve frekvenciaátlapolódás vagy aliasing. A mintavételi időpontok $t_n=n/f_s$. Mivel 6000 = 8000 − 2000, továbbá a koszinusz páros és $2\pi$ szerint periodikus, egész $n$ esetén

$$
\cos\left(2\pi\frac{6000n}{8000}\right)
=\cos\left(2\pi n-2\pi\frac{2000n}{8000}\right)
=\cos\left(2\pi\frac{2000n}{8000}\right).
$$

A két jelsorozat tehát matematikailag azonos. Ha csak a minták maradtak meg, további információ nélkül nem dönthető el, melyik jelből származnak. Hasonló bizonytalanságot láttunk az egér ismétlődő csíkjainál.

**Kísérlet.** Válts 12 000 Hz-es mintavételre. A 6000 Hz-es jel ekkor pontosan a Nyquist-határon van. A nulla kezdőfázisú koszinusz mintái +1 és −1 között váltakoznak. Egy azonos frekvenciájú szinusz mintái viszont mind nullák lennének. Most válts 16 000 Hz-re. A jel már a fél mintavételi frekvencia alatt van.

A [mintavételi feltétel](https://www.analog.com/en/resources/glossary/sampling-rate.html) gyakorlati alkalmazásához az analóg oldalon szűréssel kell korlátozni a sávot. A labor szándékosan szűrés nélküli jelet használ, hogy az átlapolódás jól látható legyen.

### 15. Hangkimenet, pufferek és folytonos lejátszás

A lejátszó egy sorozat számértéket ad át a hangrendszernek. A hangvezérlő a memória pufferéből a mintavételi ütem szerint továbbítja a mintákat. A digitális–analóg átalakítás és a rekonstrukciós szűrés után az erősítő a hangszóró meghajtásához szükséges jelet állítja elő. Dinamikus hangszóróban a tekercs és a mágneses tér kölcsönhatása mozgatja a membránt.

**Miért kell puffer?** A processzor munkavégzése időben ingadozhat. A hangkimenetnek viszont egyenletes ütemben van szüksége újabb mintákra. Egy sztereó mintakeret egy időponthoz tartozó bal és jobb csatornaértéket tartalmaz. Ha a puffer $N$ mintakeretes, akkor az általa lefedett idő $N/f_s$ másodperc.

| Keretek száma | Időtartam 48 kHz-en | Sztereó, 16 bit |
|---:|---:|---:|
| 64 | 1,333 ms | 256 B |
| 128 | 2,667 ms | 512 B |
| 256 | 5,333 ms | 1024 B |
| 512 | 10,667 ms | 2048 B |

Ha az utolsó feltöltés után 256 mintakeret áll rendelkezésre, de a program 7 ms-ig nem tud új adatot adni, a 48 kHz-es fogyasztás $0{,}007\cdot48000=336$ keretet igényel. Más tartalék hiányában 80 keret hiányzik. A puffer alulcsordulása hallható hibát okozhat.

Egy nagyobb puffer több időt ad a kiszolgálásra, viszont növelheti a meglévő adatok mögé kerülő új hang várakozását. Élő hangszernél a bemeneti és kimeneti út késése egyaránt számít. Zenelejátszásnál több tartalék férhet bele.

**Kapcsolat a DMA-val.** Az [alaplaplabor](03-07-labor.html) DMA lapján egy véges adatblokk átvitelét láttuk. Folyamatos hangnál körkörösen használt pufferrészeket is szervezhetünk. Miközben a vezérlő az egyik részt olvassa, a szoftver a következőt töltheti. A [hangtömörítési kiegészítés](../01-kiegészítő-anyagok/01-09-mp3-es-informacio.md) a tárolt hangfolyam előállítását részletezi.

### 16. Önálló labor – öt ellenőrizhető állítás

Nyisd meg a [periférialabort](03-08-labor.html). Minden lapra visszatérve az alapbeállítások fogadnak. Először számítsd ki a várt eredményt, azután ellenőrizd a modellben. A jegyzőkönyvben a számok mellé írd oda, hogy a valós eszköz mely tulajdonságát egyszerűsítettük.

**1. Billentyűzet.** Engedd fel a kapcsolókat, majd zárd a W, E és D billentyűket. Melyik negyedik billentyű látszik aktívnak? Írd le az összeköttetést a kiválasztott sortól az érintett oszlopig. Kapcsold be a diódákat, és jegyezd fel, mi változott.

**2. Egér.** Állítsd az eltolást +1-re, a felületet csíkosra. Hány lehetséges eltolás ad azonos hibát a −3 és +3 közötti keresési tartományban? Ismételd meg szabálytalan mintával. Indokold, hogy a nagyobb jelentési frekvencia miért nem oldja meg önmagában az ismétlődő képrészletek problémáját.

**3. Monitor.** Az alapértékek után állítsd a frissítést 120 Hz-re. A képen elfoglalt hely maradjon 50%. Az esemény fázisa továbbra is 70%, így az abszolút kezdőidő is megváltozik. Válts a képernyő tetejére, majd az aljára. Melyik időösszetevő változik?

**4. Nyomtató.** 600 dpi mellett válassz 8 × 8-as cellát és 37% fedettséget. Számold ki a fekete pontok számát, a kapott fedettséget és a cellasűrűséget. Hasonlítsd össze a 4 × 4-es változattal. A több lehetséges fokozat mindig pontosabb eredményt ad egy konkrét árnyalatra?

**5. Hang.** Válassz 8000 Hz-es mintavételt és 7000 Hz-es bemenetet. Az alapsávi pár meghatározása után számold ki egy 30 másodperces, 16 bites monó felvétel PCM-méretét.

| Ellenőrzés | Várt eredmény |
|---|---|
| Billentyűzet | S, a W–E–D téglalap hiányzó sarka |
| Egér | négy megoldás, −3, −1, +1 és +3 |
| Monitor | középen 18 ms, a két szélső hely között 8,333 ms |
| Nyomtató | 24/64 = 37,5%, 75 cella/hüvelyk, most azonos a fedettség |
| Hang | 1000 Hz, 480 000 bájt |

