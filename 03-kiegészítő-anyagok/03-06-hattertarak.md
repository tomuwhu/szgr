# I.3-06. Háttértárak – a HDD és az SSD működése

### 1. Mit jelent az, hogy elmentettünk egy fájlt?

[Interaktív háttértárlabor](03-06-labor.html) · [Memóriahierarchia](03-05-memoria.md) · [Alapfejezet](../03-eszkozok.md)

Egy fénykép két példányát mentjük el. Az egyik külső merevlemezre kerül, a másik egy félvezetős meghajtóra. A fájl tartalma bájtról bájtra azonos. Ha később módosítunk rajta négy kilobájtot, a két eszköz belsejében egészen eltérő események játszódhatnak le.

A **háttértár** tápellátás nélkül is megőrzi az adatokat. A merevlemez (HDD) forgó felületen kialakított mágneses állapotokat használ. A mai SSD-kben jellemzően NAND flash memória tárolja az adatot. A két technológia közös vonása a vezérlő, amely a számítógép kéréseit az eszköz saját műveleteire fordítja le.

| Réteg | Milyen egységet lát? | Milyen kérdésre válaszol? |
|---|---|---|
| Alkalmazás | fájl és bájtpozíció | Melyik képrész változott? |
| Fájlrendszer | fájlhoz rendelt területek | Hol vannak a fájl adatai? |
| Blokkeszköz | logikai blokkok | Milyen címtől hány blokk kell? |
| HDD | sáv és szektor | Mikor ér a fej alá a megfelelő hely? |
| SSD | lap és törlési blokk | Hova írható az új változat? |

**Első kísérlet.** A labor első lapján válaszd az Egymás mellett sorozatot, majd a Végig gombot. A második lapon ugyanolyan méretű olvasásokat rendezhetsz át. A harmadikon írd be a `W0 R0 W0 R0` sorozatot. Ugyanazt a logikai címet olvasod kétszer. Vajon ugyanazt a fizikai lapot kapod vissza?

A negyedik lapon azonos mennyiségű adatot olvasunk vagy írunk mindkét meghajtón. A labor számított modellidőket ad. A szimuláció a böngésző memóriájában fut, és a gép valódi meghajtóin sem olvasási, sem írási teljesítménytesztet nem végez.

### 2. Bájtok, szektorok és logikai címek

A logikai blokkokat nullától kezdve számozzuk. Az **LBA** az angol *Logical Block Address* rövidítése. A számítógép például a 120-as címtől nyolc blokk olvasását kérheti. A meghajtó belső címkiosztását a kérés elküldéséhez nem kell ismernie.

Legyen a logikai blokk mérete $B$ bájt, a keresett bájt sorszáma $x$. A blokk sorszámát egész osztással, a blokkon belüli helyet maradékképzéssel kapjuk.

$$
q=\left\lfloor x/B\right\rfloor,\qquad r=x\bmod B.
$$

Ha $B=4096$ és $x=10000$, akkor $q=2$ és $r=1808$. Az adat a harmadik blokkban található. Egy innen induló 4096 bájtos olvasás az első érintett blokkból 2288, a következőből 1808 bájtot kér. Egy pontosan ugyanekkora, de a 8192. bájton induló olvasás elfér egyetlen blokkban.

**Miért számít az igazítás?** Egy 512 bájtos logikai szektorokat mutató meghajtó használhat 4096 bájtos fizikai szektorokat. Ha egyetlen kisebb rész változik, és a többi adat nincs a vezérlőnél, szükséges lehet a régi fizikai szektor beolvasása, a módosítás beillesztése és az egész szektor visszaírása. Ezt olvasás–módosítás–írás műveletnek nevezzük.

| Mennyiség | Bájtban |
|---|---:|
| 4 KiB | 4096 |
| 1 MiB | 1 048 576 |
| 1 GiB | 1 073 741 824 |
| 1 TB | 1 000 000 000 000 |

Egy 1 TB névleges kapacitású eszköz bájtjainak száma $2^{30}$-nal osztva körülbelül 931,32 GiB. Az átváltás önmagában megmagyarázza a két szám különbségét. A fájlrendszer saját nyilvántartása ezen felül is foglalhat helyet.

A laborban a HDD szektora és az SSD lapja szemléltető egység. A negyedik kísérletben a bájtban kifejezett adatmennyiség alapján hasonlítjuk össze az átvitelt.

### 3. A merevlemez belseje

A HDD-ben egy motor közös tengely körül forgatja a mágneses bevonatú lemeztányérokat. Az adatok a felületeken közel koncentrikus sávokban helyezkednek el. A sávok szektorokra tagolódnak. A fejeket tartó kar mozgatásával választható ki a kívánt sugár, a szektor pedig a forgással érkezik a fej alá.

![A labor merevlemeze a 6-os szektor kiolvasása után](03-06-lemez.png)

*1. ábra. A külső sáv sorszáma 0. A sötét sugár a fej helyét, a narancsszín az utoljára kiolvasott szektort jelöli. A fej már a következő szektor határán van.*

**Íráskor** a fej mágneses tere megváltoztatja az adathordozó apró tartományainak mágneses állapotát. **Olvasáskor** az érzékelő a mágneses tér változásait elektromos jellé alakítja. A jelfeldolgozás és a hibajavító kódolás eredménye az a bájtsorozat, amelyet a gazdagép megkap. A [hibajavító kódokról szóló kiegészítés](../01-kiegészítő-anyagok/01-12-qr-es-hibajavitas.md) más alkalmazáson keresztül mutatja be a redundancia szerepét.

**A modell geometriája.** Nyolc sáv van, sávonként tizenkét szektor. A 0–95 közötti $a$ címhez a sáv $\lfloor a/12\rfloor$, a szektor $a\bmod12$. Így a 47-es cím a 3. sáv 11. szektora, a 48-as már a 4. sáv 0. szektora.

A külső sáv kerülete nagyobb. Valódi meghajtón a különböző sávzónák eltérő számú szektort tartalmazhatnak. A szimulátorban azonos darabszámot választottunk, hogy a forgás és a keresés külön is kiszámolható legyen.

### 4. A keresés, a forgás és az adatátvitel ideje

Egyetlen olvasás idejét három egymást követő részre bontjuk. Először a megfelelő sávra kell állni. Ezután meg kell várni a keresett szektor elejét. Végül a teljes szektornak el kell haladnia a fej alatt.

$$
T_{\rm olvas}=T_{\rm keres}+T_{\rm var}+T_{\rm atvitel}.
$$

Ha a fordulatszám percenként $r$, akkor egy teljes fordulat ideje milliszekundumban $60000/r$. Az átlagos forgási várakozás ennek fele, ha a keresés befejezésekor a kívánt szektor kezdete egyenletesen oszlik el a körön.

| Fordulat/perc | Teljes fordulat | Átlagos várakozás | A modell egy szektora |
|---:|---:|---:|---:|
| 5400 | 11,111 ms | 5,556 ms | 0,926 ms |
| 7200 | 8,333 ms | 4,167 ms | 0,694 ms |
| 10 000 | 6 ms | 3 ms | 0,5 ms |

A laborban azonos sáv esetén nulla a keresés. Ha $d>0$ sávot kell megtenni, a választott közelítés $1+0{,}5d$ ms. A valós fejmozgatás gyorsítási, lassítási és beállási szakaszokat is tartalmaz. A lineáris szabály a példák kézi ellenőrzését szolgálja.

**A lemez keresés közben is forog.** Legyen $p$ a fej alatti szektorpozíció, $\tau$ egy szektor ideje és $s$ a kívánt szektor. A keresés végén a pozíció $p'= (p+T_{\rm keres}/\tau)\bmod12$. A hátralévő várakozás

$$
T_{\rm var}=((s-p')\bmod12)\tau,
$$

ahol a maradék 0 és 12 közé esik, a 12-t kizárva. A szektor végigolvasása után a következő kérés kezdőpozíciója $(s+1)\bmod12$.

**Próba.** A 0. sávon, 0. szektornál indulva a `0 1 2 3 4 5` sorozat pontosan fél fordulatot vesz igénybe. Egyik olvasáshoz sem kell kivárni az átlagos fél fordulatot. A 7200-as beállításnál mind a hat együtt 4,167 ms alatt készül el.

### 5. Egy ötlépéses olvasás kézi ellenőrzése

A **HDD és forgás** lapon válaszd a Vegyes sorozatot. A kezdősáv és a kezdő szektor egyaránt 0, a fordulatszám 7200. Minden lépés előtt írd fel, hogy vársz-e fejmozgást. A táblázat időértékei milliszekundumban szerepelnek.

| LBA | Sáv | Szektor | Keresés | Várakozás | Teljes kérés |
|---:|---:|---:|---:|---:|---:|
| 0 | 0 | 0 | 0 | 0 | 0,694 |
| 6 | 0 | 6 | 0 | 3,472 | 4,167 |
| 12 | 1 | 0 | 1,500 | 1,972 | 4,167 |
| 13 | 1 | 1 | 0 | 0 | 0,694 |
| 0 | 0 | 0 | 1,500 | 5,444 | 7,639 |

Az első lépés után a fej az 1-es szektor elejénél áll. A 6-osig öt szektornyi várakozás következik. A második kérés végére a 7-es szektor elejéhez érünk. Innen indul a harmadik kérés.

**Számoljuk ki a harmadik sort.** A 12-es LBA az 1. sáv első szektora. Az egy sávnyi keresés 1,5 ms. Ez alatt $1{,}5/(8{,}333\ldots/12)=2{,}16$ szektort fordul a lemez. A fej így a 9,16-os pozíciónál érkezik meg. A 0-s szektor kezdetéig 2,84 szektor, azaz 1,972 ms van hátra. Az olvasással együtt 4,167 ms telik el.

A negyedik kérés éppen a következő szektorra irányul. Az ötödik kérésben visszatérünk a kiinduló sávra, de most a forgás kedvezőtlenebb. A teljes sorozatban a fej kétszer lép egy sávot, a keresés összesen 3 ms, a forgásra várakozás 10,889 ms, az öt átvitel együtt 3,472 ms. A végösszeg **17,361 ms**.

**Önálló változat.** Állítsd a kezdő szektort 1-re. A 0-s szektor elejéről éppen lemaradtál. Az első olvasás most tizenegy szektor várakozásból és egy szektor átviteléből áll. A második kérés már ugyanarról a pozícióról indul, mint korábban.

### 6. Melyik kérés következzen?

Az **Ütemezés** lapon minden kérés egyszerre áll rendelkezésre. Csak olvasásokat rendezünk át, így a sorrend megváltoztatása az olvasott értékeket nem módosítja. A kezdősáv 3, a kezdő szektor 0. A sorozat `84 13 62 25 47 5`.

| Eljárás | Milyen szempont alapján dönt? |
|---|---|
| FCFS | Az érkezési sorrendet követi. |
| SSTF | A legkevesebb sávmozgást igénylő kérést választja. |
| LOOK | Az aktuális irányban a legközelebbi kéréshez megy. Az utolsó után fordul. |
| SATF | A keresést, forgást és átvitelt együtt becsüli, és a legkisebb következő időt választja. |

![A négy ütemezés címsorrendje, sávmozgása és teljes ideje](03-06-sor.png)

*2. ábra. A Szórt kérések minta 7200 fordulat/perc mellett. A labor a teljes sorrendet előre kiszámítja, a Lépés gombbal az egyes döntések is követhetők.*

**Miért tér el már az első választás?** A 47-es cím ugyanazon a sávon van, mint a fej, de a 11-es szektorra várni kell. Az SSTF ezt választja. Az 5-ös címért három sávot kell mozogni. Az út 2,5 ms, közben a lemez 3,6 szektort fordul. Az 5-ös szektor kiolvasása így az indulástól számítva hat szektoridő, azaz 4,167 ms alatt kész. Ezért indul az SATF az 5-össel.

A legkevesebb mozgást itt az SSTF adja, 10 sávval. A 21 sávot bejáró FCFS és a 11 sávot bejáró LOOK egyaránt 45,833 ms alatt végez. A lokálisan leggyorsabb választásokból építkező SATF sem garantál globális optimumot.

Folyamatosan érkező kéréseknél a közeli címek ismételt előnyben részesítése hosszú várakozást okozhat egy távoli kérésnek. A [lemezütemezés részletes tárgyalása](https://pages.cs.wisc.edu/~remzi/OSTEP/file-disks.pdf) a teljesítmény mellett a kiszolgálás sorrendjét is vizsgálja.

### 7. A NAND flash cellától a törlési blokkig

Az SSD-ben nincs forgó tányér. A NAND flash cellában tárolt töltés befolyásolja, milyen vezérlőfeszültség mellett kezd vezetni a tranzisztor. Olvasáskor az érzékelő áramkör a küszöbfeszültség tartományát próbálja azonosítani.

Ha egy cellához $b$ bitet rendelünk, $2^b$ megkülönböztethető állapot szükséges. Ugyanazon feszültségtartomány felosztásakor több állapothoz keskenyebb döntési tartományok tartoznak. A töltés változása, az elhasználódás és a szomszédos cellák hatása ezért lényeges tervezési szempont.

| Elnevezés | Bit cellánként | Megkülönböztetett állapot |
|---|---:|---:|
| SLC | 1 | 2 |
| MLC, a szokásos kétbites értelemben | 2 | 4 |
| TLC | 3 | 8 |
| QLC | 4 | 16 |

**Három különböző művelet.** Az olvasás adatot kér egy lapról. A programozás a vezérlő által kiválasztott, megfelelő állapotú lapba ír. A törlés egy nagyobb egységet, a törlési blokkot készíti elő újabb programozásra. A lap és a blokk mérete az eszköz felépítésétől függ.

Tegyük fel, hogy egy szemléltető blokk 256 darab 16 KiB-os lapból áll. A teljes törlési egység 4 MiB. Ha egy lap tartalma megváltozik, a másik 255 lap még szükséges lehet. A vezérlő ezért új helyet választhat az új változatnak, a régi példányt pedig elavultként tarthatja nyilván.

**Fontos fogalmi különbség.** A gazdagép logikai blokkja, a NAND programozási lapja és a NAND törlési blokkja három különböző egység. A következő kísérletben az első kettőt az egyszerű követhetőség kedvéért azonos méretűnek vesszük. A törlési blokk a laborban mindössze négy lapból áll.

A [flashalapú háttértárakról szóló OSTEP-fejezet](https://pages.cs.wisc.edu/~remzi/OSTEP/file-ssd.pdf) a nyers flash műveleteitől a vezérlő leképezési feladataiig követi végig az adat útját.

### 8. Az FTL és az adatok új helyre írása

Az **FTL** (*Flash Translation Layer*) a meghajtó azon vezérlési rétege, amely kapcsolatot tart a gazdagép logikai címei és a flash tényleges tárolóhelyei között. A laborban nyolc logikai cím van, L0-tól L7-ig. A tizenhat fizikai lap P0-tól P15-ig terjed. A négy törlési blokk neve B0, B1, B2 és B3.

Az **SSD és TRIM** lapon válaszd az Írás és olvasás példát. A W írást, az R olvasást, a T a logikai terület felszabadítását jelöli. Maradjon bekapcsolva a TRIM továbbítása.

| Kérés | L0 leképezése | P0 állapota | P1 állapota |
|---|---|---|---|
| `W0` | P0 | élő | szabad |
| `R0` | P0 | élő | szabad |
| `W0` | P1 | elavult | élő |
| `R0` | P1 | elavult | élő |
| `T0` | nincs | elavult | elavult |
| `R0` | nincs | elavult | elavult |

**Mi történt a második íráskor?** Az új változat P1-re került. Az L0-hoz tartozó bejegyzés ezt követően P1-re mutat. P0 már nem tartalmaz szükséges adatot, de azonnal újraírható üres lapként sem használható. Ehhez a B0 blokkot előbb törölni kell.

**A leképezés ára.** Egy elképzelt 1 TiB-os meghajtó 4 KiB-os logikai lapjaihoz $2^{40}/2^{12}=2^{28}$ bejegyzés tartozna. Ha minden bejegyzés négy bájt, a teljes közvetlen tábla egy GiB. Ez indokolja a többszintű leképezést, a gyorsítótárazást és más tömör megoldásokat.

A laborban az írást egyetlen állapotátmenetként látjuk. Valódi eszközön az új adatok és a leképezési információk tartós rögzítésének sorrendje is számít. Áramkimaradás után a vezérlőnek meg kell találnia a helyes, befejezett változatot. A modell ezt a helyreállítási folyamatot nem szimulálja.

### 9. Szemétgyűjtés – hogyan lesz újra szabad lap?

A **Szórt frissítés** első nyolc írása feltölti a B0 és B1 blokkot. Ezután az L0, L4, L1 és L5 logikai lap kap új változatot. A friss adatok a B2 blokkba kerülnek. A tizenkettedik lépés végén a B3 blokk négy szabad lapja marad. A következő írás előtt a labor szemétgyűjtést végez.

| Tizenkét írás után | A tizenharmadik írás után |
|---|---|
| ![Az első két blokkban két-két érvényes lap maradt](03-06-elotte.png) | ![A B0 törlése után P0 tartalmazza L2 új változatát](03-06-utana.png) |

*3. ábra. A zöld lap élő, az áthúzott elavult, a szürke szabad. A sárga keret a legutóbbi gazdaírást jelzi. A laborban a Vissza gombbal összevethető a két állapot.*

A **garbage collection**, röviden GC, a még szükséges adatok megőrzésével készít elő újraírható területet. A labor a legtöbb elavult lapot tartalmazó blokkot választja. Egyenlőségnél a kisebb sorszámú kerül sorra.

1. B0 és B1 két-két elavult lapot tartalmaz. A vezérlő B0-t választja.
2. Az L2 és L3 élő változatát P12-re és P13-ra másolja, majd frissíti a leképezést.
3. Törli B0-t. Négy lap felszabadult, de a másoláshoz kettőt felhasználtunk. A nettó nyereség két lap.
4. A várakozó `W2` kérés P0-ra ír. A frissen másolt P12 máris elavul. Öt szabad lap marad.

**Miért másoltuk át az L2-t, ha rögtön felülírjuk?** A modell külön végzi a helyfelszabadítást és a következő kérést. A várakozó írás ismeretében optimalizálható lenne a lépéssor, ha az új érték és a leképezés biztonságos rögzítéséről is gondoskodunk.

### 10. Íráserősítés és a módosítások eloszlása

A gazdagép által küldött írások mellett a vezérlő saját adatmozgatása is használja a flash memóriát. A **write amplification factor** (WAF) azt fejezi ki, hogy egységnyi gazdaíráshoz mekkora fizikai írás társul.

$$
\mathrm{WAF}=\frac{\text{NAND-ba programozott adatmennyiség}}
{\text{gazdagép által írt adatmennyiség}}.
$$

A szimulátor egyforma méretű lapokat kezel, ezért a bájtok helyett a programozott lapok számával is számolhatunk. A belső másolatokat hozzáadjuk a gazdaírásokhoz. A blokktörléseket külön számláljuk. A leképezési táblák írásait a modell elhagyja.

**Kísérlet.** Futtasd végig a Szórt frissítés, majd az Egy blokk frissítése példát. Mindkét esetben ugyanannyi adatot kapott a meghajtó. A két mintában az első nyolc kérés azonos.

| Jellemző | Szórt frissítés | Egy blokk frissítése |
|---|---:|---:|
| Gazda által írt lap | 13 | 13 |
| Belső másolat | 2 | 0 |
| Összes programozás | 15 | 13 |
| Törölt blokk | 1 | 1 |
| Szabad lap a végén | 5 | 7 |
| WAF | 1,154 | 1 |

A második esetben a négy módosítás B0 valamennyi régi lapját érvényteleníti. A vezérlő törölheti az egész blokkot másolás nélkül. A példák közti különbséget így a még élő lapok eloszlása magyarázza.

**Általánosítás.** Ha egy $P$ lapos blokkban $v$ érvényes lapot kell átmásolni, akkor $P-v$ nettó szabad hely keletkezik. Ismétlődő, azonos összetételű ciklusokban, egyéb írások nélkül az arány $(v+P-v)/(P-v)=P/(P-v)$. Egy 256 lapos blokkban 192 élő lap esetén ez 4. A rövid laborfutásban a kezdeti üres terület miatt más arányt kapunk.

### 11. TRIM, tartalékterület és kopáskiegyenlítés

Amikor egy fájlt törlünk, a fájlrendszer már tudja, hogy mely területekre nincs szüksége. A meghajtó korábban csak logikai címeket és írásokat látott. Külön jelzés nélkül a vezérlő továbbra is megőrizheti az ilyen címekhez tartozó lapokat.

A **TRIM** segítségével a gazdagép jelezheti az érintett területek felszabadítását. A labor a jelzést azonnali logikai érvénytelenítéssel modellezi. Az eredeti fizikai blokk törlése későbbi művelet. A felszabadított címre adott olvasási választ a modell fájlrendszeri nézőpontból mutatja, és nem jósolja meg a nyers eszköz által visszaadott bájtokat.

**Próba.** Válaszd a Törlési jelzés mintát. Az első tizenkét írás után két felszabadítás, `T2` és `T3` következik. Ekkor a fájlrendszer szempontjából B0 egyik régi adata sem szükséges. A következő kérés `W6`.

| TRIM továbbítása | B0 mentendő lapjai | Másolatok | WAF |
|---|---|---:|---:|
| Igen | nincs | 0 | 1 |
| Nem | L2 és L3 | 2 | 1,154 |

A tartalékterület, más néven *over-provisioning*, mozgásteret ad a vezérlőnek. A laborban nyolc logikai címhez tizenhat fizikai lap tartozik. A nagy többlet a műveletek szemléltetését szolgálja. Egy valódi meghajtó fizikai tartalékára ebből nem vonhatunk le következtetést.

**Kopáskiegyenlítés.** A programozási és törlési ciklusok terhelik a cellákat. Ha ugyanazokat a blokkokat törölnénk minden alkalommal, egy részük gyorsan elhasználódna. A vezérlő ezért figyelembe veheti a blokkok törlésszámait, és időnként ritkán módosuló adatokat is áthelyezhet.

A labor megmutatja a törlésszámokat, de az áldozat kiválasztásakor kizárólag az elavult lapok számát, majd a blokk sorszámát használja. **Önálló feladatként** javasolj olyan döntetlenfeloldást, amely a kisebb törlésszámú blokkot részesíti előnyben. Melyik cél kerülhet konfliktusba a másolások minimalizálásával?

### 12. Mi határozza meg a tényleges adatsebességet?

A háttértár teljesítményét legalább három mennyiséggel érdemes jellemezni. A késleltetés egy kérés kiszolgálásának ideje. Az IOPS a másodpercenként befejezett be- és kimeneti műveletek száma. Az adatsebesség azt mutatja, hogy egy másodperc alatt mennyi hasznos adat érkezik meg.

Azonos $Q$ bájtos kéréseknél az adatsebesség $Q\cdot\mathrm{IOPS}$. Ha egyszerre egyetlen kérés lehet folyamatban, és az új kérés az előző után azonnal indul, 100 µs átlagidőhöz 10 000 IOPS tartozik. Ez 4 KiB-os kérésekkel körülbelül 39,06 MiB/s.

**Párhuzamosság.** Az SSD vezérlője több flashcsatornát és több önállóan működtethető memóriaegységet kezelhet. Ha az egyik programozással foglalt, egy másik adatot adhat vissza. A sorban álló kérések száma, azaz a *queue depth* befolyásolja, mennyire használható ki ez a lehetőség.

Egyensúlyi állapotban a Little-összefüggés szerint az átlagosan folyamatban lévő kérések száma $L=\lambda T$, ahol $\lambda$ az átlagos befejezési ráta és $T$ az átlagos rendszerben töltött idő. Ha átlagosan nyolc kérés van folyamatban és másodpercenként 40 000 teljesül, az átlagos idő $8/40000=0{,}2$ ms. A nagyobb IOPS tehát hosszabb egyedi várakozással is együtt járhat.

| Megnevezés | Mit azonosít? |
|---|---|
| HDD, SSD | a meghajtó adattárolási technológiáját |
| SATA | tárolóeszközök csatlakozási és átviteli rendszerét |
| PCI Express | általános nagy sebességű adatkapcsolatot |
| NVMe | nem felejtő tárolók parancs- és sorkezelési rendszerét |
| M.2 | egy modul- és csatlakozókialakítást |

Egy M.2 foglalatnál külön ellenőrizni kell a támogatott elektromos kapcsolatot. Egyetlen nagy fájl másolásakor a forrás, a cél és a köztes kapcsolat sebessége egyaránt számít. A labor utolsó lapja a meghajtókat külön, egyszerre egy kérés mellett hasonlítja össze.

### 13. Egy GiB átvitele négy KiB-os kérésekkel

Nyisd meg a **HDD vagy SSD?** lapot. A megadott hasznos adatmennyiség $D=1024$ MiB. A kérésméret $Q=4$ KiB. A kérések száma $N=1024\cdot1024/4=262144$. Azonos terhelést feltételezünk a két meghajtóra.

A HDD-nél szórt eléréskor kérésenként 5 ms kereséssel és 7200-as fordulatszám mellett átlagosan fél fordulattal számolunk. Az átviteli sebesség 150 MiB/s. Az SSD-nél a műveleti többlet 80 µs, a beállított átviteli sebesség 500 MiB/s.

$$
T_{\rm HDD}=1024/150+262144\cdot(0{,}005+30/7200),
$$
$$
T_{\rm SSD}=1024/500+262144\cdot0{,}000080.
$$

![A két meghajtó modellideje és az írási forgalom becslése](03-06-ido.png)

*4. ábra. A negyedik kísérlet írás módban. A vízszintes sávok az egyes meghajtókon belüli időarányt mutatják. Mindkét sáv saját teljes ideje a 100%.*

A HDD ideje körülbelül 2409,81 másodperc, az SSD-é 23,02 másodperc. A különbség fő oka a sok, egymástól független pozicionálás. A HDD átviteli ideje önmagában csak 6,83 másodperc lenne. Ezek a feltételezett paraméterekből származó modellértékek.

**Írási kísérlet.** Válts Írás módra. A WAF csúszka 1,5-ös állásában egy GiB gazdaíráshoz 1,5 GiB belső programozást becsülünk. Az időszámítás külön beállított effektív sebességet használ. A WAF önmagában kevés annak megállapításához, hogy a belső műveletek mekkora része futhat párhuzamosan.

### 14. Sok kis kérés vagy egyetlen adatfolyam?

A negyedik kísérletben emeld a kérés méretét 1024 KiB-ra. Az átvitt adatmennyiség ugyanaz marad, de 262 144 helyett már csak 1024 műveletet kell elvégezni. Utána válaszd a Folytonos adatfolyam beállítást.

| Kérés | HDD hozzáférése | HDD idő | SSD idő |
|---|---|---:|---:|
| 4 KiB | szórt | 2409,813 s | 23,020 s |
| 1 MiB | szórt | 16,213 s | 2,130 s |
| 1 MiB | folytonos | 6,836 s | 2,130 s |

Folytonos esetben a HDD egyszer fizeti meg az induló keresést és a fél fordulatot. A további mechanikai költségek a feltételezett folyamatos átviteli sebességben szerepelnek. Az SSD modellje kizárólag a kérésméretet, a megadott sebességet és a kérésenkénti többletet veszi figyelembe. Ez magyarázza a két azonos SSD-időt.

**Hol válik fontossá a kérésméret?** Legyen az állandó többletidő $t_0$, az adatsebesség $R$. Keressük azt a $Q$ kérésméretet, amelynél a többletidő és az átvitel egyformán hosszú.

$$
t_0=Q/R\quad\Longrightarrow\quad Q=Rt_0.
$$

A példabeli SSD-nél $500\cdot0{,}00008=0{,}04$ MiB, vagyis körülbelül 41 KiB a határ. Ekkor a hasznos adatsebesség éppen a feltételezett átviteli érték fele. A szórt HDD-terhelésnél a határ $150\cdot(0{,}005+30/7200)=1{,}375$ MiB.

**Mit hagy ki a modell?** Egy fájl több kérést is igényelhet, a fájlrendszer pedig több szomszédos kérést összevonhat. Sok apró fájlnál a könyvtárak, jogosultságok és egyéb metaadatok kezelése is időt igényel. Egyetlen tömörített archívum átvitele ezért akkor is eltérő idejű lehet, ha a tömörítés alig csökkenti a bájtok számát.

### 15. Mikor tekinthető tartósnak egy írás?

Egy alkalmazás mentéskor átadhatja az adatot az operációs rendszernek. A módosított lap ekkor még a RAM-ban várhat kiírásra. Továbbítás után a meghajtó saját gyorsítótára is fogadhatja. Egy második program már olvashatja az új tartalmat, miközben áramkimaradáskor még elveszhetne a változás.

| Állapot | Mit tudunk? | Melyik kérdés marad nyitva? |
|---|---|---|
| Az alkalmazás átadta a bájtokat | a rendszer átvette az írást | Mikor jut el az eszközig? |
| A meghajtó visszaigazolta az írást | a kérés az érvényes szabályok szerint teljesült | Engedélyezett-e felejtő írópuffer? |
| Tartóssági kérés teljesült | a rendszer az adott művelet garanciáit vállalja | A teljes fájlmódosítás konzisztens-e? |

A tárolási rendszer külön parancsot használhat a korábbi írások tartós rögzítésére. Egyes eszközök adott kéréshez is kaphatnak olyan előírást, hogy annak adata tartósan kerüljön a tárolóra a teljesítés visszaigazolása előtt. A [Linux blokkos írási gyorsítótárának dokumentációja](https://docs.kernel.org/block/writeback_cache_control.html) a flush és a FUA működését részletezi.

**Miért nem elég egyetlen adatblokk?** Ha egy képfájl mérete is változik, az új képtartalom mellett a fájl hosszát és területfoglalását is rögzíteni kell. Hiba esetén számít a sorrend. Egy naplózó fájlrendszer a naplózott változtatások következetes helyreállítását segíti, de a felhasználói adatokra vonatkozó garancia a konkrét üzemmódtól függ.

**Vissza a memórialaborhoz.** A [visszaíró cache](03-05-memoria.md) egy módosított sort később továbbíthat. A háttértáraknál is találkozunk késleltetett írással, itt azonban a tápellátás elvesztését is figyelembe kell venni. A DRAM-ba visszaírt adat még felejtő tárolóban van.

A tartósság és a biztonsági másolat eltérő problémát old meg. Ha egy alkalmazás hibás adatot ment el sikeresen, a korábbi változatot egy külön megőrzött példányból lehet helyreállítani.

### 16. Önálló labor – a háttértár viselkedésének előrejelzése

Nyisd meg a [háttértárlabort](03-06-labor.html). Minden feladathoz előbb írd fel a jóslatodat. A beállítások módosításakor a lépésszámláló nullázódik. Az első három lapon az Elejére gomb a kiválasztott sorozatot kezdi újra, a lap újbóli kiválasztása az alapértékeket is visszaállítja.

**1. Verseny a szektorral.** Indulj a 0. sáv 0. szektorától. A `0 1 2 3 4 5` sorozatot futtasd le mindhárom fordulatszámmal. Ezután azonos fordulatszám mellett írd át `5 4 3 2 1 0` sorrendre. A fej egyik esetben sem vált sávot. Miért jelent mégis nagy különbséget az irány?

**2. Ütemezés.** A Szórt kérések mintában rögzítsd mind a négy eljárás sávmozgását és idejét. Változtasd a kezdő szektort 0-ról 5-re. Melyik eljárás használja közvetlenül a szektorpozíciót a következő kérés kiválasztásakor?

**3. Helyfelszabadítás.** Lépj a Szórt frissítés tizenkettedik írásához. Rajzold fel a négy blokkot, és jelöld be a mentendő lapokat. Ismételd meg a Törlési jelzés sorozatot a TRIM két állásában. Hány fizikai lap programozását takarítod meg?

**4. Teljesítménybecslés.** Válassz 64 KiB-os szórt olvasásokat. Az alapértékekkel számold ki a kérések számát és a két modellidőt. Adj meg egy olyan munkaterhelést, ahol az első kérés késleltetése, és egy másikat, ahol a tartós adatsebesség a fontosabb.

**Ellenőrző értékek**

| Feladat | Várt megfigyelés |
|---|---|
| 1. | 7200 fordulat/percnél előre 6, visszafelé 61 szektoridő |
| 2. | A forgási helyzet az SATF döntését befolyásolhatja |
| 3. | A TRIM-mel két belső másolás marad el |
| 4. | 16 384 kérés, HDD körülbelül 157,013 s, SSD 3,359 s |

**Leadandó** egy rövid jegyzőkönyv a mért modellértékekkel, egy kézzel levezetett időszámítással, valamint egy olyan feltételezés megnevezésével, amelynek megváltoztatása módosítaná az eredményt.
