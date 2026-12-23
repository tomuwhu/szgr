# I.3. Informatikai eszközök, működésük és jellemzőik

### I.3.1. Mi történik, amikor megnyomjuk az exponálógombot?

Egy telefonon már látszik az elkészült fénykép, a galériában azonban még forog a mentést jelző karika. A másik készüléken csak fél perccel később jelenik meg a kép. Mikor készült el a fénykép? A válasz attól függ, hogy a képernyőn megjelenő előnézetet, a helyi fájlt vagy a távoli másolatot keressük.

![A fény útja a szenzortól a memórián át a kijelzőig, a tárhelyig és a hálózatig](abrak/03-eszkozok-ut.svg)

*1. ábra. A feldolgozott képnek több útja van. Az előnézethez elegendő lehet egy kisebb felbontású változat is.*

Az **informatikai eszköz** adatot fogad, alakít át, tárol vagy továbbít. Egy telefonban ezekhez a feladatokhoz többféle áramkör dolgozik együtt. Az érintőképernyő például egyszerre két feladatot lát el. A kijelző képet ad, az érintésérzékelő koordinátákat szolgáltat.

| Kérdés | Mit vizsgálunk? | Példa |
|---|---|---|
| Mi végzi a műveletet? | hardver | érzékelő, processzor |
| Mi írja elő a műveletsort? | szoftver | kameraalkalmazás |
| Hogyan vezérelhető az eszköz? | illesztőfelület | képkocka kérése |
| Mi kerül át a határon? | adat és formátum | képpontok, időbélyeg |

Az előző fejezetben egy bitminta értelmezését a formátum határozta meg. Most azt követjük végig, **melyik eszköz állítja elő a bitmintát, hol található, és mennyi idő alatt jut el a következő eszközhöz**.

[Interaktív műhely](03-kepmuhely.html) · [Vissza a tartalomjegyzékhez](jegyzet.md)

### I.3.2. Bemeneti eszközök és a fizikai jel

Egy képpont száma mögött fizikai mérés áll. Az objektív a jelenet fényét a képérzékelőre vetíti. Az érzékelő fényérzékeny elemeiben a megvilágítás alatt elektromos töltés gyűlik össze. A kiolvasó áramkör ebből mérhető jelet állít elő, az analóg–digitális átalakító pedig véges számú kód egyikéhez rendeli a mért értéket.

**Három külön beállítás.** A térbeli mintavétel meghatározza, hol mérünk. Az expozíciós idő azt szabja meg, meddig gyűjtjük a fényt. A kvantálás határozza meg, hány különböző digitális kódot rendelhetünk a mérésekhez. Egy mozgó tárgy hosszú expozíció alatt több érzékelőelem fölött haladhat el. Az így keletkező elmosódást több tárolt bit önmagában nem szünteti meg.

Egy 12 bites átalakító $2^{12}=4096$ kódot használhat. Ha minden érzékelőhelyről egy mintát olvasunk, a szorosan csomagolt adatmennyiség

$$
4000\cdot3000\cdot12/8=18\,000\,000\ \mathrm{B}.
$$

Ha a vezérlő mintánként egy 16 bites szóba ír, már 24 MB hely szükséges. A mérési pontosság ugyanaz marad. A 16 bites szavak címzése viszont egyszerűbb lehet.

| Eszköz | Fizikai bemenet | A program által kapott adat |
|---|---|---|
| Billentyűzet | kapcsoló állapota | lenyomás vagy felengedés kódja |
| Optikai egér | felület képeinek változása | relatív elmozdulás |
| Mikrofon | hangnyomás változása | időben rendezett minták |
| Kamera | eloszló fény | kétdimenziós mintarács |

A billentyűzet példája jól mutatja a szoftver szerepét. Ugyanaz a fizikai billentyű más betűt eredményezhet eltérő kiosztással. A kamera esetén egy gyakori színszűrős érzékelőhely is csak egy színtartományra érzékeny. A hiányzó színösszetevőket a képfeldolgozó a környező mintákból becsüli. A továbbiakban már előállított, csatornánként 8 bites RGB-képpel dolgozunk.

### I.3.3. A tárolt program és a processzor

A processzor (CPU) utasításokat hajt végre. A tárolt program elve szerint a műveleteket leíró utasítások is kódolt adatokként helyezkednek el a memóriában. A vezérlőegység az utasítás helyét az utasításszámláló alapján határozza meg. A dekódolás során kiválasztja a műveletet és az operandusokat. A végrehajtó egység kiszámítja az eredményt.

A **regiszter** a processzorban közvetlenül elérhető kis tároló. Az **aritmetikai és logikai egység** (ALU) többek között összeadást, összehasonlítást és bitműveleteket végez. Az összeadás belsejét a [teljes összeadó modelljében](02-kiegészítő-anyagok/02-02-osszeado.html) láthattuk.

**Egy képminta világosítása.** A 240 értékű vörös csatornát növeljük 30-cal. A következő egyszerűsített gépen a regiszter legalább 16 bites. A szögletes zárójel memóriacímet jelöl.

```text
LOAD8 R1, [1000]    ; R1 = 240, előjel nélküli olvasás
ADD   R1, 30        ; R1 = 270
MIN   R1, 255       ; R1 = 255
STORE8 [1000], R1   ; a tárolt bájt 255
```

Ezek szemléltető utasítások. A tényleges gépi kódot a processzor utasításkészlete határozza meg. A program egyetlen bájtot ír vissza. Ha a minimumképzést elhagyjuk, az alsó nyolc bit a $270\bmod256=14$ értéket adja. A világos képpont így váratlanul besötétedik.

A **telítés** az ábrázolható tartomány szélén megállítja a változást. Előjeles fényerő-korrekcióhoz mindkét határra szükségünk van.

$$
y=\min(255,\max(0,x+\Delta)).
$$

**Próba.** A [képműhelyben](03-kepmuhely.html) válts a telítés és az alsó nyolc bit megtartása között. Figyeld meg a világos sávot, majd adj meg negatív korrekciót. Melyik szélen jelenik meg most az ugrás?

### I.3.4. Órajel, utasítások és párhuzamosság

Egy 3 GHz-es mag órajele másodpercenként hárommilliárd periódust jelent. Egy periódus körülbelül 0,333 ns. Egyes utasítások eredményére több perióduson át kell várni, miközben más, független utasítások már végrehajthatók. Hogyan becsülhető így egy program futásideje?

Legyen $I$ a befejezett gépi utasítások száma, CPI az utasításonkénti átlagos ciklusszám, $f$ az órajel. Egy magon, állandó órajelnél a vizsgált végrehajtási idő

$$
t=\frac{I\cdot\mathrm{CPI}}{f}.
$$

| Modell | Utasítások | CPI | Órajel | Idő |
|---|---:|---:|---:|---:|
| A | 120 millió | 1,5 | 3 GHz | 60 ms |
| B | 100 millió | 1,0 | 2,5 GHz | 40 ms |

A két gép ugyanazt a feladatot végezte. A B gépen a program kevesebb utasítást igényelt, és átlagosan kevesebb ciklus jutott egy utasításra. Az órajel szerinti sorrend így megfordult. A példa feltételezett adatokkal számol.

**Futószalag.** Osszuk a munkát három egyciklusos szakaszra. A második utasítás beolvasása átfedheti az első dekódolását.

![Négy utasítás beolvasása, dekódolása és végrehajtása hat ciklusban](abrak/03-eszkozok-ciklus.svg)

*2. ábra. Egy utasítás három ciklus alatt halad át a modellen. A feltöltés után ideális esetben ciklusonként egy eredmény készül.*

Átfedés nélkül négy utasítás 12 ciklusig tartana. A rajzon hat ciklus elegendő. Ha a második utasításnak szüksége van az első eredményére, várakozás léphet fel. Az egymástól független képpontok feldolgozása ezért kedvezőbb lehet, mint egyetlen hosszú, egymásra épülő számítás.

### I.3.5. Regiszter, gyorsítótár és operatív memória

A processzor sokkal gyakrabban használja egy kép aktuális sorát, mint egy órákkal korábban megnyitott dokumentumot. A memóriahierarchia ezt az egyenlőtlenséget használja ki. A leggyakrabban szükséges adatok másolatai a végrehajtó egységek közelében maradhatnak.

| Szint | Mit tartalmazhat a példában? | Mi kezeli? |
|---|---|---|
| Regiszter | aktuális csatornaérték | gépi utasítás |
| L1, L2, L3 gyorsítótár | közeli memóriacímek tartalma | gyorsítótár-vezérlő |
| RAM | kép és munkaterületek | alkalmazás és operációs rendszer |
| SSD | elmentett fájl | fájlrendszer és meghajtóvezérlő |

Az **időbeli lokalitás** azt jelenti, hogy hamarosan újra ugyanahhoz az adathoz fordulunk. A **térbeli lokalitás** esetén a következő hozzáférés egy közeli címre esik. A gyorsítótár egyszerre több egymás melletti bájtot, egy gyorsítótársort hoz be.

![Sorfolytonos képtárolásban az egymás melletti és az egymás alatti minták címei](abrak/03-eszkozok-cim.svg)

*3. ábra. Egybájtos, nyolc oszlopos képen a jobbra lépés egy bájt, a lefelé lépés nyolc bájt. A számok a kezdőcímhez viszonyított eltolások.*

Egy 4000 képpont széles, sorvégi kitöltés nélküli RGB-képben az $(x,y)$ képpont első bájtjának címe nullától indexelve $B+3(4000y+x)$. A jobbra lépés 3, a lefelé lépés 12 000 bájt. Soronként haladva a behozott bájtokat hamar felhasználhatjuk.

**Találati arány.** Egy egyszerű modellben a keresés 1 ns, sikertelenség esetén a többlet 80 ns. Ha a hozzáférések 95%-a találat, az átlag $1+0{,}05\cdot80=5$ ns. A találati arány 99%-ra növelésekor már csak 1,8 ns. Ez egyetlen hozzáférés várható ideje. Egymással átfedő kérések esetén a teljes futásidő külön vizsgálatot igényel.

### I.3.6. Mennyi memória kell egy fényképhez?

A galériában egy kép mellett 6 MB olvasható. A szerkesztő megnyitás után akár több mint száz megabájttal is növelheti memóriahasználatát. Honnan származik a különbség?

Egy tömörítetlen, egyenletesen tárolt kép bájtigénye $W$ oszlop, $H$ sor, $k$ csatorna és csatornánként $b$ bit mellett, kitöltés nélkül

$$
D=\frac{WHkb}{8}.
$$

Egy 4000 × 3000 képpontos RGB-kép így 36 000 000 bájt. Ha az átlátszóságot is tároljuk, a negyedik, alfa nevű csatornával 48 000 000 bájtot kapunk. A program külön helyet tarthat fenn az eredetinek, az eredménynek és egy átmeneti képnek.

| Tárolt változat | Bájt | MB | MiB |
|---|---:|---:|---:|
| Tömörített fájl a példában | 6 000 000 | 6 | 5,72 |
| RGB | 36 000 000 | 36 | 34,33 |
| RGBA | 48 000 000 | 48 | 45,78 |
| Három RGBA-puffer | 144 000 000 | 144 | 137,33 |

A különbség oka, hogy $1\ \mathrm{MB}=10^6$ bájt, míg $1\ \mathrm{MiB}=2^{20}$ bájt. A tömörített fájl mérete a kép tartalmától és a kódoló beállításaitól függ. A példabeli RGB-adat és a fájl méretaránya $36/6=6$. A [JPEG-kiegészítés](01-kiegészítő-anyagok/01-08-jpeg-es-informacio.md) bemutatja, hogyan csökkenthető a tárolt adatmennyiség.

**Kapacitás és forgalom.** Két 36 MB-os puffer elférhet a RAM-ban. Ha másodpercenként 30 képet egyszer végigolvasunk és egyszer kiírunk, a hasznos adatforgalom $2\cdot36\cdot30=2160$ MB/s. A tényleges memóriaforgalmat a gyorsítótárak és a további másolatok módosíthatják.

**Próba.** Duplázd meg a képműhelyben a szélességet és a magasságot. Hány azonos kép fér el ezután ugyanabban a memóriában? A négyszeres képpontszám miatt nagyjából negyedannyi.

### I.3.7. Háttértárak és a mentés útja

Az operatív memória tipikus DRAM-cellája elektromos töltést tárol, amelyet időnként frissíteni kell. Tápellátás nélkül az adat elvész. A háttértár feladata, hogy a gép kikapcsolása után is megőrizze a fájlt. A kétféle tárolás közti különbség akkor válik látványossá, amikor egy alkalmazásban visszavonhatunk egy módosítást, miközben az eredeti fájl még érintetlen.

**Merevlemez (HDD).** A forgó lemez felületén mágneses állapotok hordozzák az adatot. Olvasáskor a fejnek a megfelelő sáv fölé kell kerülnie, majd meg kell várni a keresett szektort. Percenként 7200 fordulatnál egy fordulat $60/7200$ másodperc. Véletlen kezdőhelyzetben az átlagos forgási várakozás ennek fele, körülbelül 4,17 ms. Ehhez járul a fej mozgatása és az adatátvitel.

**Félvezetős meghajtó (SSD).** A NAND flash cellák állapotát elektromosan lehet megkülönböztetni. Az adatok programozása lapokban, törlése nagyobb blokkokban történik. Egy módosított adat új helyre kerülhet. A vezérlő nyilvántartja, melyik fizikai hely tartozik egy logikai címhez, és idővel összegyűjti a felszabadítható helyeket. Ezért a tartós írás sebessége eltérhet egy rövid másolás kezdeti sebességétől.

**Egy nagy fájl vagy sok kis fájl?** Számoljunk 500 MB/s átvitellel és kérésenként 0,2 ms többlettel. A kérések sorban követik egymást.

| 100 MB kiolvasása | Adatmozgatás | Kérések többlete | Összesen |
|---|---:|---:|---:|
| 1 kérés | 200 ms | 0,2 ms | 200,2 ms |
| 1000 kérés | 200 ms | 200 ms | 400 ms |

Ez egyszerűsített modell. Egy fájl több kérést is igényelhet, a rendszer pedig összevonhat vagy párhuzamosíthat kéréseket. A mentéskor az alkalmazás, az operációs rendszer és a meghajtó is pufferelhet. Külső tárolónál a biztonságos eltávolítás lehetőséget ad a függőben lévő írások befejezésére.

### I.3.8. Alaplap, vezérlők és az adatátvitel

Az alaplap mechanikai rögzítést, tápellátási útvonalakat és elektromos összeköttetéseket biztosít. Egy asztali számítógépben a processzorhoz közvetlenül kapcsolódhat a memória és a grafikus kártya. További eszközök kapcsolókon vagy más vezérlőkön keresztül érhetők el. Telefonban sok vezérlő ugyanarra a rendszerchipre kerül.

**Hogyan jut a kép a memóriába?** A processzor előkészít egy puffert, és az illesztőprogramon keresztül megadja az eszköznek az átvitel paramétereit. A közvetlen memória-hozzáférésre (DMA) képes vezérlő önállóan mozgatja az adatblokkokat. A kész állapotot az eszköz megszakítással jelezheti. A processzor közben más munkát is végezhet.

![DMA-átvitel. A CPU beállítja a vezérlőt, az adat a memóriába kerül, majd értesítés érkezik](abrak/03-eszkozok-dma.svg)

*4. ábra. Az idő lefelé halad. A vastag vonal a képadat útja. A két vékony vonal vezérlési információt jelöl.*

| Megnevezés | Mit ír le? |
|---|---|
| USB-C | a csatlakozó kialakítását |
| USB | az eszközök közti kommunikáció szabályait is |
| PCI Express | nagy sebességű, sávokból felépülő kapcsolatot |
| NVMe | nem felejtő tárolók parancsait és kezelését |
| M.2 | többek között a modul méretét és csatlakozását |

**Vásárlási helyzet.** Egy külső SSD-hez formailag illeszkedik a kábel, mégis lassú a másolás. Az elérhető üzemmódot a gép portja, a kábel, a ház vezérlője és a meghajtó együtt határozza meg. Először ugyanazzal a nagy fájllal, azonos gépen csak a kábelt cseréljük ki. Ha egyszerre portot és meghajtót is cserélünk, az eltérés okát nehéz lesz megállapítani.

### I.3.9. Grafikus processzor és képfeldolgozás

Egy 12 millió képpontos fénykép világosításakor minden kimeneti képpont kiszámítható a saját bemeneti értékéből. Osszuk fel a képet kis téglalapokra. Két különböző téglalap feldolgozása között ilyenkor nincs adatfüggőség. A grafikus processzor (GPU) sok ilyen egyszerű számítást képes párhuzamosan ütemezni.

**Mi változik elmosáskor?** Egy egyszerű szűrő a középső értéket kilenc minta átlagával helyettesíti. A kép belsejében egyetlen csatornára

$$
y_{i,j}=\frac{1}{9}\sum_{u=-1}^{1}\sum_{v=-1}^{1}x_{i+u,j+v}.
$$

Ha a középső minta 180 és minden szomszédja nulla, az új érték 20. Ha rögtön felülírjuk a 180-at, a mellette lévő képpont már 20-at olvashat ugyanarról a címről. Az eredmény függhet a bejárás sorrendjétől. Külön bemeneti és kimeneti pufferrel minden számítás ugyanazt az eredeti képet látja. A széleken külön szabály kell, például a legközelebbi érvényes képpont megismétlése.

**Megéri-e a gyorsítás?** Egy külön memóriával rendelkező GPU esetében mérjük a másolást is. Az alábbi értékek egy feltételezett feldolgozás idői.

| Művelet | CPU | Különálló GPU |
|---|---:|---:|
| Bemenet másolása | 0 ms | 5 ms |
| Szűrés | 10 ms | 2 ms |
| Eredmény visszahozása | 0 ms | 5 ms |
| Teljes idő | 10 ms | 12 ms |

Ha öt szűrőt alkalmazunk egymás után, és a köztes képeket a grafikus memóriában tartjuk, az összidő $5+5\cdot2+5=20$ ms. A CPU-n ugyanez 50 ms lenne. A következtetés függ az adat helyétől. Közös fizikai memóriát használó rendszerben a másolási költségek eltérhetnek.

A képfeldolgozó áramkör (ISP) a kamera gyakori műveleteire, például színrekonstrukcióra specializálódhat. Egy készülékben tehát a CPU, a GPU és az ISP egyaránt részt vehet egyetlen fénykép előállításában.

### I.3.10. Kimeneti eszközök és az érzékelhető eredmény

A kijelzővezérlő a megjelenítendő képet tartalmazó memóriaterületről olvassa ki a képpontokat. Egy LCD-panelben a folyadékkristályos réteg és a polarizátorok a háttérvilágításból átjutó fényt szabályozzák. OLED-kijelzőben a világító képelemek maguk bocsátanak ki fényt. Mindkét esetben a digitális kódokból térben változó fényeloszlás keletkezik.

**Mekkora lesz a fénykép?** A 4000 × 3000-es kép oldalaránya 4:3. Egy 1920 × 1080-as képernyő 16:9 arányú. Ha a teljes képnek látszania kell, és nem torzíthatunk, mindkét tengelyen ugyanazzal a tényezővel kicsinyítünk.

$$
s=\min\left(\frac{1920}{4000},\frac{1080}{3000}\right)=0{,}36.
$$

A megjelenő kép 1440 × 1080 képpontos lesz. Középre igazítva oldalanként 240 képpontnyi hely marad. Teljes képernyős kitöltéshez viszont 0,48-as szorzó kell. Ekkor a kép magassága 1440 képpont, így felül és alul 180–180 képpontot levágunk.

![Ugyanaz a négy a háromhoz kép egy tizenhat a kilenchez képernyőn illesztve és kitöltve](abrak/03-eszkozok-kijelzo.svg)

*5. ábra. Balra a teljes jelenet látható, jobbra a kép kitölti a kijelzőt. Figyeld meg a kör és a hegycsúcs helyzetét.*

**Frissítés és válaszidő.** 60 Hz-en két frissítés kezdete között körülbelül 16,7 ms telik el. A képpont válaszideje azt írja le, milyen gyorsan változik a fizikai állapota. Az érintéstől a látható reakcióig az érzékelés és a képfeldolgozás ideje is hozzáadódik.

**Nyomtatás.** 300 képpont/hüvelyk képsűrűségnél 3000 képpont 10 hüvelyket, azaz 25,4 cm-t fed le. A nyomtató festékpontjainak sűrűsége (DPI) ettől eltérhet, mert egy képpont árnyalatát több festékpont együttese is létrehozhatja.

### I.3.11. Hálózati eszközök és a távoli másolat

A telefonon már megnyitható a fénykép, a laptop galériájában még hiányzik. Kövessük az adat útját egy olyan szolgáltatásban, amely a képet először távoli szerverre tölti fel. A telefon hálózati adaptere kereteket továbbít a vezeték nélküli hozzáférési pontnak. Az útválasztó a célhálózat felé továbbítja az IP-csomagokat. A szerver feldolgozza és tárolja a képet. A laptop külön kérésben töltheti le.

| Eszköz | Milyen döntést hoz? |
|---|---|
| Hálózati adapter | hogyan küldje és fogadja a helyi jeleket |
| Hozzáférési pont | hogyan kapcsolódjanak a vezeték nélküli állomások a helyi hálózathoz |
| Kapcsoló | mely portokra továbbítsa az Ethernet-keretet |
| Útválasztó | melyik következő hálózati irányba küldje a csomagot |

Egy otthoni készülék az utolsó három feladatot együtt is elláthatja. A helyi rádiós kapcsolat jelzett sebessége ezért még kevés a távoli mentés idejének kiszámításához.

**A kis b és a nagy B.** Egy 6 MB-os fájl 48 megabit. Ha a feltöltés hasznos adatsebessége 12 Mbit/s, a letöltésé 80 Mbit/s, akkor

$$
t_{\rm fel}=48/12=4\ \mathrm{s},\qquad
t_{\rm le}=48/80=0{,}6\ \mathrm{s}.
$$

Ha a letöltés csak a teljes feltöltés után indul, az adatmozgatás együtt 4,6 másodpercet igényel. Ehhez járulhat a kapcsolat felépítése, a szolgáltatás feldolgozási ideje és a következő szinkronizációig tartó várakozás. A **késleltetés** egy eseményre adott válasz idejét jellemzi, az **áteresztőképesség** a tartósan továbbított adatmennyiséget időegységenként.

**Hibakeresés.** Ha a helyi fájl repülő üzemmódban is teljes felbontásban megnyílik, azt már a telefon is eléri. Ha a szerver webes felületén is megvan, de a laptopon hiányzik, érdemes a laptop szinkronizációját és a kiválasztott fiókot ellenőrizni. A szinkronizált törlés a másolatokra is átterjedhet, ezért az önálló biztonsági mentésnek külön szerepe van.

### I.3.12. Teljesítmény, energia és eszközválasztás

Egy iskolai fotóműhely három gépet próbál ki. Az egyik gyorsan nyit meg egyetlen képet, a másik percenként több képet dolgoz fel, a harmadik akkumulátorról működik a legtovább. A döntéshez először minden gépen ugyanazt a képsorozatot, szűrőt és mentési minőséget kell kiválasztani.

**Egy kép ideje és a képsorozat sebessége.** Tegyük fel, hogy a beolvasás 8 ms, a feldolgozás 20 ms, a mentés 12 ms. Egyetlen kép sorosan 40 ms alatt készül el. Ha a három szakasz független erőforrásokat és külön puffereket kap, a következő kép beolvasása átfedheti az előző feldolgozását. Ideális esetben $n$ képre

$$
T(n)=8+20+12+(n-1)\max(8,20,12)\ \mathrm{ms}.
$$

Száz kép 2020 ms alatt készül el a soros 4000 ms helyett. A beolvasás megfelezése a sorozat idejéből mindössze 4 ms-ot farag le. A feldolgozás megfelezésével a mentés lesz a leglassabb szakasz, az új idő $30+99\cdot12=1218$ ms.

**Energia.** Az átlagos teljesítmény és az idő szorzata adja az energiát. Ha egy gép 30 W mellett 4 másodpercig dolgozik, 120 J energiát használ. Egy másik 45 W mellett 2 másodperc alatt végez, vagyis 90 J-t igényel. Az összehasonlításhoz azonos rendszerhatáron mérjünk, például mindkét esetben a teljes készüléken. Tartós terheléskor a hűtés korlátozhatja az órajelet, ezért az első képet és a hosszú sorozatot is mérjük meg.

**Önálló mérési feladat.** A [képműhelyben](03-kepmuhely.html) állíts be 4000 × 3000-es RGB-képet, 6 MB-os fájlt és 12 Mbit/s feltöltést. Egyszerre egy paramétert változtass.

1. Mi történik a RAM-igénnyel és a feltöltési idővel, ha csak az alfa-csatornát kapcsolod be?
2. Mekkora feltöltési sebesség kell a fájl két másodperc alatti átviteléhez, egyéb késés nélkül?
3. Melyik szakaszt gyorsítanád először a fenti százképes sorozatban?

**Ellenőrzés.** A puffer 36-ról 48 MB-ra nő. A külön megadott fájlméret változatlan, így az átvitel továbbra is 4 s. Pontosan 2 s-hoz 24 Mbit/s szükséges. A sorozatnál a 20 ms-os feldolgozás adja a legnagyobb javítási lehetőséget.

**Gyakorlati kiegészítés**

[I.3-01. Mini assembler – a processzor lépésről lépésre](03-kiegészítő-anyagok/03-01-mini-assembler.md) · [8 oldalas PDF](03-kiegészítő-anyagok/03-01-mini-assembler.pdf) · [Szimulátor](https://gyakg.es6.eu/ass/) · [Utasításkészlet](https://schweigi.github.io/assembler-simulator/instruction-set.html)

[I.3-02. Eratoszthenész szitája és három további mintaprogram](03-kiegészítő-anyagok/03-02-eratoszthenesz.md) · [8 oldalas PDF](03-kiegészítő-anyagok/03-02-eratoszthenesz.pdf) · [Szita forráskódja](03-kiegészítő-anyagok/03-02-szita.asm)

[I.3-03. Buborékrendezés, minimumkiválasztás és beszúró rendezés](03-kiegészítő-anyagok/03-03-rendezesek.md) · [8 oldalas PDF](03-kiegészítő-anyagok/03-03-rendezesek.pdf) · [Buborék](03-kiegészítő-anyagok/03-03-buborek.asm) · [Minimum](03-kiegészítő-anyagok/03-03-minimum.asm) · [Beszúrás](03-kiegészítő-anyagok/03-03-beszuras.asm)

[I.3-04. A grafikus processzor működése](03-kiegészítő-anyagok/03-04-gpu.md) · [16 oldalas PDF](03-kiegészítő-anyagok/03-04-gpu.pdf) · [Interaktív GPU-műhely](03-kiegészítő-anyagok/03-04-labor.html)

[I.3-05. Memóriahierarchia, RAM és cache](03-kiegészítő-anyagok/03-05-memoria.md) · [16 oldalas PDF](03-kiegészítő-anyagok/03-05-memoria.pdf) · [Interaktív memórialabor](03-kiegészítő-anyagok/03-05-labor.html)

[I.3-06. Háttértárak – a HDD és az SSD működése](03-kiegészítő-anyagok/03-06-hattertarak.md) · [16 oldalas PDF](03-kiegészítő-anyagok/03-06-hattertarak.pdf) · [Interaktív háttértárlabor](03-kiegészítő-anyagok/03-06-labor.html)

[I.3-07. Az alaplap, a buszrendszerek és az interfészek](03-kiegészítő-anyagok/03-07-alaplap.md) · [16 oldalas PDF](03-kiegészítő-anyagok/03-07-alaplap.pdf) · [Interaktív alaplaplabor](03-kiegészítő-anyagok/03-07-labor.html)

[I.3-08. Beviteli és kiviteli perifériák](03-kiegészítő-anyagok/03-08-periferiak.md) · [16 oldalas PDF](03-kiegészítő-anyagok/03-08-periferiak.pdf) · [Interaktív periférialabor](03-kiegészítő-anyagok/03-08-labor.html)

[I.3-09. Hálózati eszközök és az adat útja](03-kiegészítő-anyagok/03-09-halozat.md) · [16 oldalas PDF](03-kiegészítő-anyagok/03-09-halozat.pdf) · [Interaktív hálózati labor](03-kiegészítő-anyagok/03-09-labor.html)
