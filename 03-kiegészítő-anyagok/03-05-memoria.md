# I.3-05. Memóriahierarchia, RAM és cache

### 1. Honnan érkezik a következő bájt?

[Memórialabor megnyitása](03-05-labor.html) · [A számítógép részei](../03-eszkozok.md)

A [rendezési feladatban](03-03-rendezesek.md) a processzor két egymás melletti elemet olvasott ki. A második olvasás ugyanúgy nézett ki az assemblyprogramban, mint az első. Egy gyorsítótárral felszerelt gépen mégis előfordulhat, hogy az elsőért a memóriavezérlőhöz kell fordulni, a második pedig már a processzormag közelében vár.

![A regiszterektől a tartós tárig növekvő tipikus kapacitás](03-05-szintek.svg)

*1. ábra. Egy lehetséges memóriahierarchia. A sávok szélessége a kapacitások sorrendjét szemlélteti, méretarányt nem jelöl.*

A gép többféle tárolót használ. A regisztert az utasítás nevezi meg. A **cache**, vagyis gyorsítótár a memóriatartományok másolatait kezeli. Az operatív memória tartja a futó programok adatainak jelentős részét. A háttértárról az operációs rendszer közreműködésével kerülhetnek adatok a RAM-ba. Egy közönséges cache-tévesztés önmagában nem indít SSD-olvasást.

**Első kísérlet.** A labor első lapján hagyd meg a Vegyes sorozatot. Nyomd meg kétszer a Lépés gombot. A 0. bájt olvasása négy bájtot hozott be. Az 1. bájt még egyszer sem szerepelt kérésként, a második lépés mégis találat. Melyik két másik cím adna most szintén találatot?

A négy kísérletben külön vizsgáljuk a címzést, a mátrix bejárását, a DRAM belsejét és az átlagos elérési időt. A számok ellenőrizhető oktatási modellekből származnak. A saját géped fizikai gyorsítótárainak méretét és késleltetését a labor nem méri.

### 2. Miért működik a gyorsítótár?

Tegyük fel, hogy egy szürkeárnyalatos fénykép minden képpontját egyszer elolvassuk, és megszámoljuk, hány képpont tartozik az egyes fényességértékekhez. A kép egyetlen összefüggő bájttömb. A hisztogram 256 darab, egyenként négybájtos számlálóból áll.

```js
const gyakorisag = new Uint32Array(256)
for (let i = 0; i < kep.length; i++) {
    const arnyalat = kep[i]
    gyakorisag[arnyalat]++
}
```

A kép egymás után beolvasott mintái szomszédos címekről érkeznek. Ez a **térbeli lokalitás**. Egy egyenletes égboltot ábrázoló területen sok képpont ugyanazt a néhány számlálót növeli. Ez az **időbeli lokalitás**. A két jelenség ugyanabban a ciklusban, két különböző adatszerkezeten figyelhető meg.

**Munkakészlet.** Egy adott időablakban ténylegesen használt adatok összessége gyakran sokkal kisebb a program teljes memóriaigényénél. A számlálók összesen 1024 bájtot igényelnek. Egy 12 millió bájtos kép feldolgozásához is elegendő lehet ezek mellett a kép aktuális részét a gyorsítótárban tartani. A kép végigpásztázott korábbi soraira a számláláshoz már nincs szükség.

| Hozzáférés | Mire számíthatunk? |
|---|---|
| Ugyanaz a cím tízszer | Egy betöltés után kilenc találat, ha a sor bent marad |
| Tíz egymás melletti bájt | Több adat érkezhet egyetlen betöltésben |
| Tíz egymástól távoli új blokk | Minden kérés új betöltést igényelhet |

**Számpélda.** Egy 64 bájtos határra igazított, 1024 bájtos tömbön egyetlen sorfolytonos olvasás 16 különböző 64 bájtos blokkot érint. Kezdetben üres gyorsítótárral, előbetöltés és zavaró hozzáférés nélkül 16 tévesztés és 1008 találat várható. A találati arány $1008/1024=98{,}4375\%$. Ha minden blokkból csak az első bájtot olvassuk, ugyanennyi betöltéshez mindössze 16 kérés tartozik.

### 3. Egy bit tárolása – SRAM és DRAM

A RAM elnevezés a közvetlenül címezhető hozzáférésre utal. A gép kiválaszthat egy helyet anélkül, hogy az összes korábbi címet sorban végigolvasná. Ettől még egy adott cím kiszolgálásának ideje függhet a megelőző műveletektől.

**SRAM.** Egy tipikus hattranzisztoros cellában két visszacsatolt inverter tartja fenn a két lehetséges állapot egyikét. Két további hozzáférési tranzisztor kapcsolja a cellát a bitvezetékekhez. A szóvezeték választja ki, hogy a cella részt vesz-e az olvasásban vagy írásban. Amíg megfelelő tápfeszültséget kap, az állapotot nem kell időszakosan újraírni.

**DRAM.** Az egyszerű cellamodell egy kondenzátort és egy hozzáférési tranzisztort tartalmaz. A tárolt töltés állapota egy bitet képvisel. Kiválasztáskor a cella és az előkészített bitvezeték között töltés oszlik meg. Az érzékelőerősítő a kis feszültségkülönbséget megbízható logikai szintté erősíti, és közben helyreállítja a cella töltését.

A különbség nagyságát egy idealizált töltésmegosztási modell szemlélteti. Legyen $C_c$ a cella, $C_b$ a bitvezeték kapacitása. A két kezdeti feszültség $V_c$ és $V_b$. Töltésmegmaradásból

$$
V_{\rm kozos}=\frac{C_cV_c+C_bV_b}{C_c+C_b},\qquad
\Delta V=\frac{C_c}{C_c+C_b}(V_c-V_b).
$$

Ha a vezeték kapacitása a celláénak kilencszerese, az eredeti 0,5 V eltérésből csupán 0,05 V marad. Ez indokolja az érzékeny kiolvasó áramkört. A számok szemléltető értékek.

| Tulajdonság | SRAM | DRAM |
|---|---|---|
| Megőrzés tápellátás mellett | visszacsatolás | töltés és frissítés |
| Tipikus szerep | processzor-cache | nagy kapacitású főmemória |
| Fő kompromisszum | nagyobb cellaterület | összetettebb sorvezérlés |

Mindkettő felejtő tár. A „statikus” szó az SRAM esetében az állapot fenntartásának módját írja le.

### 4. A gyorsítótársor és a cím három része

A labor első lapja 256 bájtos címteret használ. Az alapbeállításban négy tárolóhely van, egyenként négy adatbájttal. Minden memóriablokknak egyetlen lehetséges helye van. Ezt **közvetlen leképezésnek** nevezzük.

Jelölje $a$ a bájtcímet, $B$ a sor hosszát bájtban, $S$ a halmazok számát, $W$ a halmazonkénti helyek, vagyis utak számát. A hasznos adatkapacitás $C=BSW$. A cím dekódolása egész osztással és maradékképzéssel történhet.

$$
q=\lfloor a/B\rfloor,\quad o=a\bmod B,\quad
s=q\bmod S,\quad t=\lfloor q/S\rfloor.
$$

A $q$ blokkszám, $o$ a blokkon belüli eltolás, $s$ a halmazindex, $t$ a címke. Ha $B$ és $S$ kettőhatvány, a mezők közvetlenül leolvashatók a bináris címről.

![A 13-as cím nyolc bitje címkére, halmazra és eltolásra bontva](03-05-cim.svg)

*2. ábra. A 13-as címnél az utolsó két bit értéke 1. A négybájtos blokk második bájtját kérjük, mert az első eltolása nulla.*

**Próba.** Válaszd a Sorhatár sorozatot. A 13-as címmel együtt a 12–15 tartomány érkezik. A 14 és a 15 találat, a 16 viszont már új blokkot kér. A záró 13 ismét találat, mert a 16-os cím másik halmazba került.

A [közvetlen leképezés](https://notes.cs61c.org/content/caches-ii/direct-mapped/) hardverében az index kijelöli a vizsgált helyet. A címke egyezése csak érvényes sor esetén jelent találatot. Induláskor egy nullás címkemező még nem bizonyítja, hogy a 0. blokkot már betöltöttük. Az érvényességi bit különbözteti meg a két állapotot.

### 5. Mit nyerünk több úttal?

Állítsd be az **Ütközés** sorozatot. A kérések a 0 és a 16 bájtcím között ingáznak. A négybájtos blokkok sorszáma 0 és 4. Négy halmaz esetén mindkettő nullát ad néggyel osztva maradékul. Minden új kérés kiszorítja az előző blokkot, miközben három tárolóhely végig üres.

![Egyutas és kétutas gyorsítótár azonos adatkapacitással](03-05-utak.svg)

*3. ábra. Állapot a 0, 16, 0 sorozat után. A bal oldali cache-ben a 16–19 blokk már nincs jelen. Jobbra a két blokk elfér ugyanabban a halmazban.*

Válts két útra, de hagyd változatlanul a sorhosszt. A négy tárolóhely most két halmazba rendeződik. A két érintett blokk továbbra is ugyanabba a halmazba kerül, de külön utat kap. A két első kérés után mindkettő elérhető.

| Utak | Halmazok | Címke / index / eltolás bitben | Találat a hat kérésből |
|---:|---:|---|---:|
| 1 | 4 | 4 / 2 / 2 | 0 |
| 2 | 2 | 5 / 1 / 2 | 4 |
| 4 | 1 | 6 / 0 / 2 | 4 |

Négy útnál minden blokk bármelyik helyre kerülhet. A teljesen asszociatív cache-ben nincs szükség halmazindexre. A nagyobb választási szabadság ára az összehasonlítás és a megfelelő adat kiválasztásának összetettebb logikája.

**Kapacitásszámítás.** Egy 32 KiB-os, nyolcutas, 64 bájtos sorokat használó cache-ben $32768/(8\cdot64)=64$ halmaz van. Ha a modell 48 bites fizikai címeket használ, akkor az eltolás 6, az index 6, a címke 36 bit. Az 512 sor címkéi önmagukban $512\cdot36/8=2304$ bájtot tesznek ki. Ehhez jönnek az állapotbitek, a cseréhez szükséges információ és esetleg a hibavédelem.

### 6. Tévesztések és a kiszorítási szabály

Egy tévesztés okának azonosításához gondolj egy második, azonos sorhosszú és kapacitású, teljesen asszociatív LRU-cache-re. Ugyanazokat a kéréseket kapja, mint a megfigyelt tár. Az alábbi klasszikus felosztásban üresen indulunk, és eltekintünk a más magok miatti érvénytelenítésektől.

| Kérdés a tévesztéskor | Besorolás |
|---|---|
| Először kérjük ezt a blokkot? | kötelező vagy hideg tévesztés |
| Már láttuk, de a teljesen asszociatív LRU-tárból is hiányzik? | kapacitástévesztés |
| A referencia megtartotta, a közvetlen leképezés kiszorította? | ütközési tévesztés |

A **Kapacitás** sorozatban válassz négy utat és négybájtos sorokat. A `0 4 8 12 16 0` hat kérés öt különböző blokkot érint. Az ötödik új blokk érkezésekor egyet ki kell szorítani. Az utolsó kérés már ismert blokkot keres, mégis tévesztés.

**LRU és FIFO.** Az LRU a legrégebben használt helyet választja áldozatnak. A FIFO a legrégebben betöltöttet. A találat az elsőnél frissíti a sorrendet, a másodiknál változatlanul hagyja.

Válaszd az **LRU vagy FIFO** sorozatot, két utat és 4 B sorhosszt. A táblázatban a blokkok száma szerepel a következő kiszorítandótól az utoljára sorra kerülőig.

| Cím | LRU-sorrend | FIFO-sorrend | Mi változott? |
|---:|---|---|---|
| 0 | 0 | 0 | első betöltés |
| 8 | 0, 2 | 0, 2 | megtelt a halmaz |
| 0 | 2, 0 | 0, 2 | csak az LRU rendez át |
| 16 | 0, 4 | 2, 4 | más blokk esik ki |
| 0 | 4, 0 | 4, 0 | LRU-találat, FIFO-tévesztés |

A végső tartalom egyezése tehát nem árulja el a korábbi költséget. A laborban LRU mellett 12, FIFO mellett 16 bájt érkezik. A különbség itt a csereszabályból származik. Egy valós gyorsítótár közelítő LRU-t is használhat a nyilvántartási költség csökkentésére.

### 7. Írás, módosított sor és visszaírás

Tegyük fel, hogy egy számláló értéke a cache-ben és a következő szinten is 7. A program 8-ra módosítja. Mikor kell a változást a következő szintnek is megkapnia?

**Átíró működésnél** (write-through, WT) az írás továbbmegy az alsóbb szintre. Egy írópuffer elfedheti a várakozás egy részét. **Visszaíró működésnél** (write-back, WB) a példány módosított, vagyis dirty jelzést kap. A laborban kiszorításkor a teljes módosított sort továbbítjuk.

Külön döntés, hogy írási tévesztéskor bekerüljön-e a hiányzó blokk a gyorsítótárba. A labor mindkét esetben betölti, vagyis write-allocate szabályt követ. Egy W előtagú kérés egyetlen bájtot módosít. Az érték helyett annak helyét és a forgalmat követjük.

**Kísérlet.** Válaszd az Írás és kiszorítás sorozatot, egy utat és 4 B sorhosszt. A két jobb oldali oszlop az adott lépés többletforgalmát mutatja.

| Kérés | Mi történik? | WB | WT |
|---|---|---:|---:|
| `W0` | betöltés és első módosítás | 4 B | 5 B |
| `1` | ugyanaz a blokk | 0 B | 0 B |
| `W1` | újabb írás a sorba | 0 B | 1 B |
| `16` | a 0. blokk kiszorul | 8 B | 4 B |
| `0` | visszatér az eredeti blokk | 4 B | 4 B |
| **Összesen** | | **16 B** | **14 B** |

A két rövid írás itt kevesebb forgalmat jelentett, mint egy teljes sor visszaírása. Most írd be a `W0 W1 W2 W3 W0 16` sorozatot. Öt írás után a WB-forgalom 12 B, a WT-forgalom 13 B. A különbséget az egy soron összegyűlő módosítások száma magyarázza.

**Mérési határ.** Ha az utolsó kérés után módosított sor marad bent, a labor nem üríti ki automatikusan. Valós gépen a továbbítási egység, az írások összevonása és a koherenciaforgalom is módosíthatja a bájtok számát.

### 8. Mátrixbejárás és a gyorsítótár

A [GPU-műhelyben](03-04-gpu.md) csempékre bontottunk egy mátrixszorzást. Most egy egyszerűbb kérdést teszünk fel. Ha a mátrix minden elemét pontosan egyszer olvassuk, mit nyerhetünk a bejárás átrendezésével?

A **Lokalitás** lapon maradj a 16 × 16-os mátrixnál. Egy elem négy bájt, egy gyorsítótársor 16 bájt. Nyolc tárolóhelyet, két utat, négyes csempeoldalt és nulla kitöltést válassz. Egy sorba négy egymást követő elem fér.

![A teljes mátrix bejárása három sorrendben, a találatok és tévesztések helyével](03-05-matrix.svg)

*4. ábra. Zöld a találat, narancsszín a tévesztés. A négyzetek a mátrixban elfoglalt helyükön maradnak, a bejárás időrendje változik.*

| Bejárás | Találat | Tévesztés | Betöltött bájt |
|---|---:|---:|---:|
| Soronként | 192 | 64 | 1024 |
| Oszloponként | 0 | 256 | 4096 |
| 4 × 4-es csempékben | 192 | 64 | 1024 |

Soronként haladva az első olvasás behozza a következő három elemet is. Oszloponként a címkülönbség 64 bájt, azaz négy blokk. A négy halmaz miatt az első oszlop mind a 16 blokkja ugyanazért a két helyért versenyez. Mire visszaérünk a következő oszlop tetejére, a korábban behozott sor már nincs bent.

A csempés változat balról jobbra járja be egy csempe sorait, majd a következő csempére lép. Ennél az egyszeri olvasásnál a sorfolytonos bejárás már eléri a 64 különböző blokk által megszabott minimumot. A csempézés előnye összetettebb műveletnél jelentkezhet, amikor ugyanazokat az adatokat többször használjuk.

### 9. Amikor a nagyobb tömb gyorsabban járható be

Válts az előző példában 16 cache-sorra és egy útra. Az adatkapacitás most 256 bájt. A mátrix továbbra is 16 × 16-os, egy elem négy bájt. A **Sorvégi kitöltés** beállítás hozzáad néhány, a számításban nem használt helyet minden mátrixsor végéhez. Az aktív elemek száma változatlan.

Legyen $p$ a kihagyott elemek száma. A nullától indexelt $i$ sor és $j$ oszlop címe, majd a hozzá tartozó halmaz

$$
a_{ij}=4((16+p)i+j),\qquad
s_{ij}=\left\lfloor a_{ij}/16\right\rfloor\bmod16.
$$

Kitöltés nélkül az első oszlop halmazai rendre 0, 4, 8, 12, majd ismét 0, 4, 8, 12. A 16 helyből csak négyet használunk. Egyetlen oszlop végigolvasása során ugyanazt a helyet négyszer foglalják el különböző blokkok.

Négy elemnyi kitöltéssel a sorok kezdete öt blokkonként következik. A sorozat ekkor 0, 5, 10, 15, 4, 9, 14, 3, 8, 13, 2, 7, 12, 1, 6, 11. Mind a 16 különböző. Az első oszlop végén mindegyik mátrixsor első négy eleme elérhető. A következő három oszlophoz nincs szükség új betöltésre.

| Kitöltés | Fizikai sorhossz | Oszlopos tévesztés | Soros tévesztés |
|---:|---:|---:|---:|
| 0 elem | 64 B | 256 | 64 |
| 1 elem | 68 B | 92 | 68 |
| 4 elem | 80 B | 64 | 64 |

**Általánosítás.** Ha a lépésköz egész számú blokk, és lépésenként $k$ blokkot haladunk, akkor $S/\gcd(S,k)$ különböző halmazt érintünk egy periódusban. Az első ismétléshez azt a legkisebb pozitív $r$ értéket keressük, amelyre $S$ osztja $rk$-t.

**Ellenpróba.** Állíts vissza nyolc helyet, két utat és négy elemnyi kitöltést. Az első oszlop 16 blokkja ekkor sem fér el egyszerre. Az oszlopos bejárás újra 256 tévesztést okoz. A kitöltés a leképezést módosítja, a tár méretét nem növeli.

### 10. A DRAM szervezése a memóriavezérlőtől a celláig

Ha a kért blokk a vizsgált gyorsítótárak egyikében sincs meg, és máshonnan sem kapható frissebb példány, a kérés eljuthat a főmemóriához. A memóriavezérlő az érkező címekhez fizikai erőforrásokat rendel, időzíti a parancsokat, majd továbbítja az adatokat.

| Fogalom | Feladat |
|---|---|
| Csatorna | adat- és parancskapcsolat a vezérlő és a memória között |
| Modul | a memóriachipek fizikai hordozója, például DIMM |
| Rank | a vezérlő által együtt kiválasztott chipek csoportja |
| Bank | külön sorállapottal rendelkező memóriarész |
| Sor | az aktiváláskor együtt érzékelt cellák tartománya |
| Oszlop | a megnyitott soron belüli adatrész kiválasztása |

Egy modulon több rank is lehet. Egy csatorna több bankot szolgálhat ki. A bankok részben függetlenül dolgozhatnak, miközben az adatkapcsolaton osztoznak. Ezért a bankok számának megduplázásából nem következik automatikusan kétszeres adatsebesség.

**A labor címkiosztása.** A harmadik lap két bankot modellez. Egy bank négy sorból áll, soronként 32 bájttal. A címtér így $2\cdot4\cdot32=256$ bájt. A legalacsonyabb öt bit az oszlopon belüli bájthelyet, a következő bit a bankot, a két felső bit a sort választja ki.

$$
\text{bank}=\lfloor a/32\rfloor\bmod2,\qquad
\text{sor}=\lfloor a/64\rfloor,\qquad
\text{oszlop}=a\bmod32.
$$

Például $a=100$ esetén a bank 1, a sor 1, az oszlop 4. A 96-os és a 100-as cím ugyanabban a nyitott sorban lehet. A 64-es címnek ugyanaz a sorszáma, de másik bankhoz tartozik.

Ez oktatási leképezés. Egy tényleges vezérlő a címbitek kombinálásával is eloszthatja a forgalmat. A cache sorhossza és a DRAM aktivált sorának mérete két külön paraméter. A labor első és harmadik lapja önálló kísérlet.

### 11. Mi történik a sor megnyitásakor?

A DRAM-ban az adott bank érzékelőerősítői az aktivált sor értékeit tartják. Ezt a szerepet **sorpuffernek** nevezzük. Amíg a megfelelő sor nyitva van, újabb oszlopok kérhetők belőle. Egy másik sor eléréséhez ugyanabban a bankban előbb elő kell készíteni a bitvezetékeket.

- **ACT – aktiválás.** A bank kiválasztja a sort. A kis feszültségkülönbségek felerősödnek, és megkezdődik a cellák helyreállítása.
- **RD – olvasás.** A kiválasztott adatrész a nyitott sorból a kimenet felé indul.
- **PRE – előtöltés.** A bank lezárja a sort és előkészíti a vezetékeket a következő aktiválásra.

![A háromféle DRAM-olvasás egyszerűsített idődiagramja](03-05-dram.svg)

*5. ábra. Alapbeállításban az előtöltés 15 ns, az aktiválás utáni várakozás 15 ns, az olvasási késleltetés 10 ns. A téglalapok az időjárulékokat ábrázolják.*

Ha minden korábbi időzítési feltétel már teljesült, a következő kérés előtt háromféle állapotot különböztethetünk meg.

| Kiindulás | Szükséges lépések | Modellidő |
|---|---|---:|
| A kívánt sor nyitva van | RD | 10 ns |
| Nincs nyitott sor | ACT, RD | 25 ns |
| Másik sor van nyitva | PRE, ACT, RD | 40 ns |

A következő időtartamokat gyakran $t_{\rm RP}$, $t_{\rm RCD}$ és $t_{\rm CL}$ jelöli. A laborban ezekkel közelítjük az előtöltés, az aktiválást követő várakozás és az olvasás költségét. Tényleges eszközben a minimális aktív idő, a buszfoglaltság, a frissítés és a többi parancs is számít. A [DRAM-sorpuffer részletes ismertetése](https://www-old.cs.utah.edu/docs/techreports/2000/pdf/UUCS-00-002.pdf#page=8) a cellák és a vezérlő kapcsolatát is bemutatja.

### 12. Ugyanaz a hat olvasás két sorrendben

A **DRAM** lapon válaszd a Váltakozó sorok sorozatot. Maradjon nyitva az utoljára használt sor, az időparaméterek legyenek 15, 15 és 10 ns. A címek két különböző sort érintenek ugyanabban a bankban. Nézd meg minden lépés után, melyik sor maradt nyitva.

| Lépés | Váltakozó cím | Költség | Csoportosított cím | Költség |
|---:|---:|---:|---:|---:|
| 1 | 0 | 25 ns | 0 | 25 ns |
| 2 | 64 | 40 ns | 4 | 10 ns |
| 3 | 4 | 40 ns | 8 | 10 ns |
| 4 | 68 | 40 ns | 64 | 40 ns |
| 5 | 8 | 40 ns | 68 | 10 ns |
| 6 | 72 | 40 ns | 72 | 10 ns |
| **Összesen** | | **225 ns** | | **105 ns** |

Az első sorrendben a nyitott sor minden alkalommal útban van. A második sorrendben négy sortalálatot kapunk. A hat hozzáférés átlagköltsége 37,5 ns-ról 17,5 ns-ra csökken. Valódi programban a kérések átrendezése csak az adatfüggőségek és a memória sorrendi szabályainak betartásával lehetséges.

**Érdemes minden olvasás után lezárni a sort?** Válaszd a Lezárás olvasás után lehetőséget. A modell most minden kéréshez 15 + 10 + 15 ns időt számol. Mindkét sorozat 240 ns. Az utolsó előtöltést is elszámoljuk. A nyitva tartó változat ezzel szemben nyitott bankkal fejezte be a mérést.

Azonos végállapothoz adjunk a nyitva tartó változatokhoz egy utolsó 15 ns-os lezárást. A két idő így 240 és 120 ns. A váltakozó sorozatnál megszűnik a különbség. Ez jó példa arra, hogyan változtathatja meg az összehasonlítást a mérési határ.

**Kutatási kérdés.** Ha a vezérlő előre tudja, hogy egy sorra hamarosan nem érkezik új kérés, az üres időben megkezdheti a lezárást. A labor sorosan számol, ezért az ilyen átfedésből eredő megtakarítást külön idődiagramon kellene vizsgálni.

### 13. Frissítés, adatsebesség és késleltetés

A kondenzátor töltése idővel szivárog. A DRAM sorait ezért rendszeresen helyre kell állítani akkor is, ha a program éppen nem olvassa őket. **Frissítéskor** a memória belső műveleteket végez, amelyek bizonyos erőforrásokat egy ideig lefoglalnak. A sorok kiolvasásakor történő helyreállítás önmagában kevés lenne, hiszen egy ritkán használt sorhoz hosszú ideig nem érkezhet kérés.

**Egyszerű becslés.** Tegyük fel, hogy egy idealizált erőforrás minden 8000 ns hosszú időablakban 320 ns-ig kizárólag frissítéssel foglalkozik. Az így lefoglalt idő hányada $320/8000=4\%$. Ez a foglaltság aránya. A program futásideje attól függ, hogy a kérései érintik-e ezt az időablakot, és van-e más elvégezhető munka.

**Mit jelent az MT/s?** Millió adatátvitelt másodpercenként. A DDR megoldások az órajel mindkét élén képesek adatot továbbítani. Egy feltételezett 3200 MT/s sebességű, összesen 64 adatbites kapcsolat elméleti áteresztőképessége

$$
3{,}2\cdot10^9\cdot64/8=25{,}6\cdot10^9\ \mathrm{B/s}.
$$

Ez 25,6 GB/s. Egy 64 bájtos adatmennyiséghez folyamatos, teljesen kihasznált továbbításkor $64/(25{,}6\cdot10^9)=2{,}5$ ns buszidő jut. Az első bájt megérkezéséig tartó várakozás ennél lényegesen hosszabb lehet.

| Modell | Adatsebesség | I/O órajel | CL ciklus | CL idő |
|---|---:|---:|---:|---:|
| A | 3200 MT/s | 1600 MHz | 16 | 10 ns |
| B | 6400 MT/s | 3200 MHz | 32 | 10 ns |

A CL idő az órajelperiódus és a megadott ciklusszám szorzata. A táblázatban azonos idő mellett kétszeres adatsebességet látunk. Hosszú, egymástól független olvasásoknál az áteresztőképesség, egymásra épülő mutatókövetésnél az egyes olvasások késleltetése válhat döntővé.

### 14. Az átlagos memóriaelérési idő levezetése

A **Memórialabor → Átlagidő** lapján egy kérés először L1-ben keres. Ha nem találja a blokkot, továbblép L2-re, majd szükség esetén L3-ra és a RAM-hoz. Minden időérték az előző szinteken eltöltött időn felüli többlet. A tévesztési arány mindig az adott szintre eljutó kéréseken belüli hányad.

Legyen $t_i$ az adott szint ideje, $m_i$ a helyi tévesztési arány. Az angol *average memory access time* rövidítése AMAT. Egymás után vizsgált szintekre

$$
T=t_1+m_1\bigl(t_2+m_2(t_3+m_3t_{\rm RAM})\bigr).
$$

Az alapbeállításokkal L1 keresése 1 ns, L2 további 5 ns, L3 további 15 ns, a RAM pedig további 80 ns. A három helyi tévesztési arány 5%, 20% és 40%. Képzeljünk el tízezer olvasást pontosan ilyen arányokkal.

| Szint | Eléri | Itt teljesül | Időjárulék olvasásonként |
|---|---:|---:|---:|
| L1 | 10 000 | 9500 | 1 ns |
| L2 | 500 | 400 | 0,25 ns |
| L3 | 100 | 60 | 0,15 ns |
| RAM | 40 | 40 | 0,32 ns |

A RAM-ig jutó kérések aránya $0{,}05\cdot0{,}20\cdot0{,}40=0{,}004$, azaz 0,4%. Az átlag **1,72 ns**. Azonos eredményt ad a teljes utak idejének súlyozása is.

$$
T=0{,}95\cdot1+0{,}04\cdot6+0{,}006\cdot21+0{,}004\cdot101.
$$

**Melyik fejlesztés éri meg?** Csökkentsd a RAM többletét 80-ról 40 ns-ra. A javulás $0{,}004\cdot40=0{,}16$ ns. Állítsd vissza az alapértékeket, majd csökkentsd az L1 tévesztését 5%-ról 3%-ra. A teljes idő $1+0{,}03\cdot14{,}4=1{,}432$ ns. Ha ezért az L1 keresése 0,5 ns-mal hosszabb lenne, az új átlag 1,932 ns-ra nőne.

Ez várható kérésidő. Párhuzamos memóriahozzáférések esetén a teljes futásidőt nem kaphatjuk meg pusztán a kérésszám és az AMAT összeszorzásával.

### 15. Virtuális címek, lapok és a TLB

A programban használt mutató általában virtuális címet tartalmaz. Az operációs rendszer laptáblákat tart fenn, amelyek többek között azt írják le, melyik virtuális laphoz melyik fizikai lapkeret tartozik, és milyen hozzáférések engedélyezettek. A processzor memóriakezelő egysége a címfordításhoz használja ezeket az információkat.

**Számoljunk 4 KiB-os lapokkal.** A lapméret 4096 bájt, ezért az alsó 12 bit a lapon belüli eltolás. A `0x12345` virtuális cím lapszáma `0x12`, eltolása `0x345`. Ha a laptábla a `0x2A` fizikai keretet rendeli hozzá, a fizikai cím `0x2A345`.

A **TLB** (*translation lookaside buffer*) a közelmúltban használt címfordításokat gyorsítótárazza. Egyetlen bejegyzés egy egész lap számos adatblokkjához lehet hasznos. A [címfordítás részletes példáit](https://pages.cs.wisc.edu/~remzi/OSTEP/vm-tlbs.pdf) az OSTEP virtuális memóriáról szóló fejezete tárgyalja.

| Esemény | Mi hiányzik vagy mi akad el? | Lehetséges folytatás |
|---|---|---|
| TLB-tévesztés | a gyors címfordítás | laptábla bejárása |
| Adatcache-tévesztés | a kért adatblokk | keresés másik szinten |
| Laphiba | a leképezés vagy hozzáférés külön kezelést igényel | operációs rendszer beavatkozása |

Egy TLB-tévesztés után kiderülhet, hogy a lap rég a RAM-ban van. Laphibánál új, nullázott keret kiosztása is elég lehet, de fájlból történő beolvasásra vagy jogosultsági hiba kezelésére is szükség lehet.

**Kapcsolat a cache-sel.** A negyedik oldal példáitól függetlenül vegyünk egy 64 bájtos blokkot használó, 64 halmazos cache-t. Az eltolás és a halmazindex együtt 12 bit, pontosan belefér a 4 KiB-os lap eltolásába. Ezeket a biteket a címfordítás változatlanul hagyja. Ez lehetővé teszi, hogy egy virtuálisan indexelt, fizikailag címkézett gyorsítótárban a halmaz kiolvasása és a TLB keresése részben átfedje egymást. A címke ellenőrzéséhez már kell a fizikai cím.

### 16. Több mag, közös adatok és önálló labor

Két processzormag két egymás melletti számlálót növel. Az első kizárólag az elsőt, a második kizárólag a másodikat használja. Ha a két számláló ugyanabban a gyorsítótársorban van, az egyik mag írása mégis befolyásolhatja a másik mag gyorsítótárát.

Egy érvénytelenítésen alapuló [cache-koherencia-protokollban](https://www.cs.cornell.edu/courses/cs3410/2025sp/notes/cachecoherency.html) az íráshoz egy magnak megfelelő jogosultságot kell szereznie a sorra. A más magoknál lévő példányokat ilyenkor érvényteleníteni lehet. Ha a két mag felváltva ír, a jogosultság ismételten átkerülhet egyiküktől a másikhoz. Ezt a különböző adatok közös sora miatt fellépő jelenséget **hamis megosztásnak** nevezzük.

**Címpróba.** Tegyünk két nyolcbájtos számlálót a `0x1000` és `0x1008` címre. Hatvannégy bájtos soroknál mindkettő a `0x1000–0x103F` tartományban van. A második számláló `0x1040` címre helyezése külön sorba viszi. A többlethely ára nagyobb munkakészlet. Ha mindkét mag ugyanazt a számlálót növeli, már valódi adatmegosztás történik. Ilyenkor a helyes programhoz megfelelő szinkronizálás is kell.

**Zárófeladat.** Nyisd meg a [memórialabort](03-05-labor.html). Minden mérés előtt írd le a várt eredményt, majd azt a lépést, amelyik megerősítette vagy megcáfolta a jóslatodat.

1. **Cache.** Egy út és négybájtos sor mellett vizsgáld a `0 16 0 16` sorozatot. Válts két útra. Miért csökken a forgalom 16-ról 8 bájtra változatlan adatkapacitás mellett?
2. **Lokalitás.** A kilencedik oldal beállításaival rajzold fel az első nyolc oszlopirányú hozzáférés halmazindexét kitöltés nélkül és négy elemnyi kitöltéssel.
3. **DRAM.** A Vegyes sorozatban keresd meg a két sortalálatot. A 4 és a 36 című kérés talál. Miért kerül mégis 40 ns-ba az utolsó 0-s kérés?
4. **Átlagidő.** Állítsd az L2 helyi tévesztési arányát nullára. Az alapbeállítás többi értéke mellett 1,25 ns marad. Indokold, hogy a RAM gyorsítása miért hatástalan ebben az esetben.

**Leadandó** egy négysoros eredménytáblázat a beállításokkal, a várt és kapott eredménnyel, valamint egy-egy mondattal az eltérések okáról. A többmagos példát címek alapján elemezd. A labor egyetlen kérésfolyamot kezel, koherenciaüzeneteket nem szimulál.
