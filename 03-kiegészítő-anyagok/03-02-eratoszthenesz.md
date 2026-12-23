# I.3-02. Eratoszthenész szitája mini assemblerben

### 1. Mitől szita a szita?

[Mini assembler](https://gyakg.es6.eu/ass/) · [Utasításkészlet](https://schweigi.github.io/assembler-simulator/instruction-set.html) · [I.3-01. Kezelési útmutató](03-01-mini-assembler.md)

Írd fel a számokat 2-től 31-ig. Karikázd be a 2-t, majd húzd át a nála nagyobb páros számokat. A következő érintetlen szám a 3. Karikázd be ezt is. Ha most minden harmadik számot áthúzol 9-től kezdve, mit tudsz mondani a 15-ről anélkül, hogy elosztanád bármivel?

A 15-öt a 3 többszöröseit bejárva érted el. Már az előző, 12-es helyen tudtad, hogy a következő jelölés a 15-re fog esni. **A szita összeadással járja be egy prím többszöröseit.** A szimulátor beépített *Sieve of Eratosthenes* példája ezzel szemben egyenként választ jelölteket, és osztással, majd visszaszorzással keresi az osztóikat.

![A 2 és 31 közötti számok a 2, 3 és 5 többszöröseinek jelölése után](03-02-szita.svg)

*1. ábra. A zöld számok még versenyben vannak. A narancsszín az adott körben először kizárt, a szürke a már korábban kizárt számokat jelöli. Minden állapot két sorban folytatódik.*

Az 5 körében már csak a 25 esik ki újonnan. A 30-at újra megjelöljük, de az már a 2 körében kiesett. Miért maradhat abba a munka az 5 után? Mert a következő prím négyzete $7^2=49$, ami nagyobb a felső határnál.

**Első próba.** A harmadik oldal teljes programját másold a szerkesztőbe. Válaszd a Reset, Assemble, majd Run gombot. A 32 Hz-es beállítás gyorsítja a kísérletet. A kimenetet a RAM `0x60` címétől olvasd. A karakteres kijelző üres marad.

### 2. A szám és a memóriacíme

Tartsuk meg a beépített példa adatelrendezését. Egy számhoz egyetlen bájtot rendelünk. A cella kezdetben magát a számot tartalmazza. Ha kiderül, hogy összetett, `0xFF` kerül a helyére. A 255 kívül esik a vizsgált tartományon, ezért egyetlen jelölttel sem téveszthető össze.

A 2-es szám címe `0x60`, azaz 96. Az $n$ szám a kezdettől $n-2$ bájtnyira található, tehát

$$
\operatorname{cim}(n)=96+(n-2)=94+n.
$$

A 94 hexadecimálisan `0x5E`. Ezért szerepel a programban `ADD B, 0x5E` akkor is, ha a tömb csak `0x60`-nál kezdődik.

| Szám tízes alakban | Cím hexadecimálisan | Kezdeti bájt | Végső bájt |
|---:|---|---|---|
| 2 | `60` | `02` | `02` |
| 4 | `62` | `04` | `FF` |
| 9 | `67` | `09` | `FF` |
| 25 | `77` | `19` | `FF` |
| 31 | `7D` | `1F` | `1F` |

**A legfontosabb összefüggés** a címkülönbség. Ha B már az $n$ címét tartalmazza, akkor az $n+p$ címéhez elég B-t $p$-vel növelni.

$$
\operatorname{cim}(n+p)=94+n+p=\operatorname{cim}(n)+p.
$$

| Regiszter | Feltöltéskor | Szitáláskor |
|---|---|---|
| A | a következő szám | a vizsgált $p$ négyzete |
| B | az írás címe | előbb $p$, majd a többszörös címe |
| C | még szabad | a vizsgált $p$, egyben a lépésköz |
| D | még szabad | a $p$ helyéről kiolvasott bájt |

**Két különböző határ.** A 31 még érvényes szám, a 32 már kívül esik. Az utolsó érvényes cím `0x7D`, az első kihagyandó `0x7E`. Ezért a számot 31-gyel összevetve a nagyobb esetben lépünk ki, a címet `0x7E`-vel összevetve csak a kisebb esetben folytatjuk.

### 3. A teljes, futtatható program

[Szita forráskódja](03-02-szita.asm) · [Szimulátor megnyitása](https://gyakg.es6.eu/ass/)

A teljes blokkot illeszd be a korábbi program helyére. A sor elején álló címke ugrási célt nevez meg. A címkével egy sorban álló utasítás is végrehajtódik.

```asm
          MOV A, 2
          MOV B, 0x60
fill:     MOV [B], A
          INC B
          INC A
          CMP A, 32
          JB fill
          MOV C, 2
outer:    MOV A, C
          MUL C
          CMP A, 31
          JA done
          MOV B, C
          ADD B, 0x5E
          MOV D, [B]
          CMP D, 0xFF
          JE advance
          MOV B, A
          ADD B, 0x5E
mark:     MOV [B], 0xFF
          ADD B, C
          CMP B, 0x7E
          JB mark
advance:  INC C
          JMP outer
done:     HLT
```

**Feltöltés.** A `fill` minden körben kiírja A-t, majd előrelép a következő címre és a következő számra. Amikor A eléri a 32-t, B már `0x7E`. Ekkor mind a 30 cellában a saját száma van.

**Külső ciklus.** Az `outer` elején A megkapja C értékét. A `MUL C` eredménye A-ba kerül, C változatlan. A `JA done` leállítja a keresést, amint a négyzet túl nagy. Ha a vizsgált szám helyén D már `FF`-et olvasott, a `JE advance` kihagyja az összetett számot.

**Belső ciklus.** A `mark` a négyzet címén kezd. Minden írás után C-vel növeli a címet, amíg az a tömbben marad. Az `advance` eggyel növeli a jelöltet. A `done` címkén álló `HLT` megállítja a gépet.

### 4. Végrehajtási nyom és a helyesség indoklása

Léptetéshez hagyd a nézetet Hex állásban. A **Labels** táblázatban keresd meg a `mark` címét. Amikor az IP erre a címre mutat, B már a következő felülírandó cella címe. Az alábbi táblázatban a számok tízes, a címek tizenhatos alakúak.

| C értéke | A-ban tárolt $C^2$ | Első B | Megjelölt számok | Írások |
|---:|---:|---|---|---:|
| 2 | 4 | `62` | 4, 6, 8, …, 30 | 14 |
| 3 | 9 | `67` | 9, 12, 15, …, 30 | 8 |
| 4 | 16 | — | a 4 már kiesett | 0 |
| 5 | 25 | `77` | 25, 30 | 2 |
| 6 | 36 | — | kilépés a négyzet alapján | 0 |

A 3 körében B értéke `67`, `6A`, `6D`, `70`, `73`, `76`, `79`, `7C`, végül `7F`. Az utolsó címre már nincs írás. A pontos egyenlőséget kereső ciklus itt hibázna, mert a három bájtos lépés átugorja a `7E` határt.

**Miért indulhatunk a négyzettől?** A $2p,3p,\ldots,(p-1)p$ számok mindegyikének van $p$-nél kisebb prímosztója. Ezeket egy korábbi kör már megjelölte. Az első többszörös, amelyet az eddigi munka még nem zárt ki, a $p^2$.

**Miért marad meg minden prím?** Egy jelölés mindig két legalább 2 értékű egész szorzatát érinti. Prímet így nem írunk felül. Fordítva, egy összetett $n$ legkisebb prímosztója legyen $q$. Ekkor $n=qk$, ahol $k\ge q$, különben $k$ egyik prímosztója kisebb volna $q$-nál. Tehát $q^2\le n\le31$, így a $q$ körében a szita biztosan eléri $n$-et.

**Megfigyelés.** A kézi levezetésben az 5 utáni prím a 7. A program minden egész jelöltet sorra vesz, így a 6 négyzeténél már leáll. A végállapotban A = `24`, B = `81`, C = `06`, D = `05`. B ekkor kívül van a tömbön, de a program ezen a címen már nem ír.

### 5. Második program – hány prím maradt, és mennyi az összegük?

A szita lefutása után az alábbi bájtokat kell látnod. Az első sor `0x60`-tól `0x6F`-ig tart, a második `0x70`-től `0x7D`-ig. A sor elején a cím áll.

```text
60   02 03 FF 05 FF 07 FF FF FF 0B FF 0D FF FF FF 11
70   FF 13 FF FF FF 17 FF FF FF FF FF 1D FF 1F
```

Két program adhat azonos eredményt eltérő számítási úton. A beépített prímkeresővel összehasonlítva először ezt a 30 bájtot vizsgáld. A munkaregiszterek végértéke eltérhet.

A [teljes összegző változat](03-02-primosszeg.asm) önállóan futtatható. Ha kézzel építed tovább a harmadik oldal programját, **a teljes `done: HLT` sort cseréld le** az alábbi blokkra. A korábbi `JA done` ekkor az összesítésre adja át a vezérlést.

```asm
done:     MOV B, 0x60
          MOV C, 0
          MOV D, 0
read:     MOV A, [B]
          CMP A, 0xFF
          JE skip
          INC C
          ADD D, A
skip:     INC B
          CMP B, 0x7E
          JB read
          HLT
```

B sorban bejárja a címeket. C a darabszám, D az összeg. A `JE skip` gondoskodik róla, hogy a jelölőbájt egyik eredménybe se számítson bele. A `skip` címen mindkét ág előrelép. A 2, 3 és 4 vizsgálata után C = 2, D = 5, a következő olvasás az 5-ös számé.

A végén C = `0B`, D = `A0`, vagyis **11 prímet találtunk, összegük 160**. Az egyik ellenőrzés a darabszámot, a másik a megmaradt értékeket vizsgálja. Együttes egyezésük mellett is érdemes összevetni a tömböket.

**Memóriahatár.** Ebben a változatban a `HLT` címe `0x5F`. A tömb már a következő bájton indul. Ha további utasítást szúrsz be, a feltöltés felülírhatja a program végét. Bővítés előtt helyezd távolabb a tömböt, és módosítsd együtt a kezdőcímet, az eltolást és a végcímet.

### 6. Harmadik program – meddig fér el a Fibonacci-sorozat?

A szitában a címekre vigyáztunk. Most az értékek léphetik át a nyolcbites határt. A feladat az összes olyan Fibonacci-tag eltárolása, amely még belefér egy előjel nélküli bájtba. A nullától indulunk, és az 1 mindkét előfordulását megtartjuk.

$$
F_0=0,\qquad F_1=1,\qquad F_{k+2}=F_k+F_{k+1}.
$$

[Fibonacci-program](03-02-fibonacci.asm) · Ezt a kódot külön, üres szerkesztőbe másold.

```asm
          MOV A, 0
          MOV B, 1
          MOV D, 0x60
again:    MOV [D], A
          INC D
          MOV C, A
          ADD C, B
          JC last
          MOV A, B
          MOV B, C
          JMP again
last:     MOV [D], B
          HLT
```

A ciklus elején A és B két egymást követő tag. C-ben kipróbáljuk az összegüket. Az `ADD` után közvetlenül a `JC` áll. A jobb szélső C jelző mondja meg, hogy a pontos összeg meghaladta-e a 255-öt. A C regiszterben már csak a nyolc alsó bit látható.

| A | B | Pontos összeg | C regiszter | Átvitel |
|---:|---:|---:|---:|---|
| 55 | 89 | 144 | 144 | nincs |
| 89 | 144 | 233 | 233 | nincs |
| 144 | 233 | 377 | 121 | van |

**Miért kell a `last` ágban még egyszer írni?** A 377 kiszámításakor a ciklus elején csak a 144-et mentettük el. A 233 még B-ben van. Ha az átvitel után azonnal leállnánk, az utolsó érvényes tag hiányozna. A 121 már a túlcsordult összeg maradéka, ezért kimarad.

Ellenőrizd a `0x60–0x6D` tartományt. A 14 bájt hexadecimálisan `00 01 01 02 03 05 08 0D 15 22 37 59 90 E9`. Módosítsd a kezdőpárt 2-re és 1-re. Melyik lesz az utolsó tárolt tag? A kapott Lucas-sorozatban a 123 és 199 után már 322 következne, így a válasz 199.

### 7. Negyedik program – egy bájt kiírása binárisan

A szita utolsó prímje 31. A RAM hexadecimális nézetében `1F`, a Decimal nézetben `31` látható. Ugyanezt az értéket most nyolc karakterként írjuk ki a kijelzőre. A vezető nullákat is megőrizzük.

[Bináris kiíró](03-02-bitek.asm) · Az első sorban B kezdeti értékét cserélheted ki.

```asm
          MOV B, 31
          MOV D, 0xE8
          MOV C, 8
bit:      MOV A, B
          AND A, 128
          JZ zero
          MOV [D], '1'
          JMP shift
zero:     MOV [D], '0'
shift:    SHL B, 1
          INC D
          DEC C
          JNZ bit
          HLT
```

A 128 bitmintája `10000000`. Az `AND` ezt maszkként használja. Ha a vizsgált felső bit nulla, az eredmény nulla, így a `JZ` a `zero` ágra ugrik. Máskülönben a program az `'1'` karaktert írja ki, és átugorja a nulla kiírását. Mindkét ág a `shift` címkén folytatódik.

| Kör | B a kör elején | A maszkolás után | Kiírt karakter |
|---:|---|---:|---|
| 1 | `00011111` | 0 | `0` |
| 2 | `00111110` | 0 | `0` |
| 3 | `01111100` | 0 | `0` |
| 4 | `11111000` | 128 | `1` |

Az eredményt A-ban vizsgáljuk, így B alsó bitjei megmaradnak a következő lépésekhez. A balra tolás mindig új bitet visz a legfelső helyre. C nyolctól számol vissza. A `DEC C` utáni `JNZ` a számláló állapotát figyeli.

**Ellenőrzés.** A kijelző első nyolc helyén `00011111` jelenik meg. A `0xE8` címen `30`, a `0xEB` címen `31` áll, ezek a két számjegy ASCII-kódjai. Próbáld ki a 160-at, a prímek összegét. A várt bitsorozat `10100000`. Mire a program megáll, B nulla, így egy később is szükséges bemenetről előbb másolatot kell készíteni.

### 8. Önálló labor – a szita méretezése és mérése

**1. Mennyit dolgozik a belső ciklus?** Készíts táblázatot a 2, 3 és 5 köréről. Külön oszlopba írd az összes jelölő írást és az első alkalommal kizárt számok darabszámát. Egy $p$ prímhez a $p^2,p^2+p,\ldots$ sorozatból pontosan ennyi tag fér el $N$-ig, ha $p^2\le N$.

$$
W_p(N)=1+\left\lfloor\frac{N-p^2}{p}\right\rfloor
=\left\lfloor\frac{N}{p}\right\rfloor-p+1.
$$

A 31-es határnál $14+8+2=24$ jelölő írás történt, de csak $14+4+1=19$ különböző szám esett ki. A 12, 18 és 24 kétszer, a 30 háromszor kapott jelölést. A tömb feltöltésének 30 írása ezen felül értendő.

**2. Emeld a határt 49-re.** A harmadik oldal alapváltozatából indulj. A 49 jó próba, mert pontosan egy prím négyzete. A következő táblázatot csak az önálló módosítás után nézd meg.

| Szerep | Eredeti sor | Új sor |
|---|---|---|
| feltöltés kizáró határa | `CMP A, 32` | `CMP A, 50` |
| négyzet felső határa | `CMP A, 31` | `CMP A, 49` |
| első tiltott cím | `CMP B, 0x7E` | `CMP B, 0x90` |

A 49 címe $94+49=143$, azaz `0x8F`. A 7 körében erre a helyre `FF` kerül. Ha a négyzet ellenőrzésekor `JA` helyett `JAE` állna, a 49 tévesen megmaradna. Az eredmény 15 prím, az utolsó 47. Az összegző változatban mindkét címhatárt módosítani kellene. A pontos összeg 328, így D egyetlen bájtjában már csak 72 maradna.

**3. Mit mérjünk?** Hasonlítsd össze a [beépített programot](https://gyakg.es6.eu/ass/) és a saját szitát azonos végponttal. Rajzolj egy-egy nyilat a 25-ös számot kizáró utasításhoz. Az egyik programban keresd meg az 5-tel végzett osztást, a másikban az első írást az 5 négyzetére. Jegyezd fel, hol kell egyáltalán osztani. A böngésző futási ideje a szimuláció sebességét is tartalmazza, ezért az algoritmusok összevetéséhez külön számold a műveleteket.

**Leadandó.** A 49-ig működő forráskód, a `0x80–0x8F` címtartomány képe és két mondat arról, miért különbözik a jelölő írások és a kizárt számok száma.
