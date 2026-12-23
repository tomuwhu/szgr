# I.3-01. Mini assembler – a processzor lépésről lépésre

### 1. Első kísérlet a szimulátorban

[Mini assembler megnyitása](https://gyakg.es6.eu/ass/) · [Eredeti utasításjegyzék](https://schweigi.github.io/assembler-simulator/instruction-set.html) · [Alapfejezet](../03-eszkozok.md)

Nyisd meg a szimulátort. A szerkesztőben két szám, 105 és 60 szerepel. A program meghatározza a legnagyobb közös osztójukat. Mielőtt elindítod, írd fel, mit vársz a kijelző első két helyén. Vajon ugyanazt a számot látod majd az A regiszterben is?

1. Kattints az **Assemble** gombra. A fordító a forrásszövegből gépi kódot készít. Nézd meg a RAM elejét és a **Labels** táblázatot. A program már a memóriában van, de az első utasítást még nem hajtottad végre.
2. Válaszd a **Step** gombot kétszer. Az A és B regiszterben hexadecimálisan `69` és `3C` jelenik meg. A **View** mellett a **Decimal** hivatkozással ellenőrizd a tízes értékeket.
3. A harmadik lépés egy `CALL`. Figyeld meg, hogyan változik egyszerre az IP és az SP. Írd fel az SP értékét a hívás előtt és után.
4. A **Run** folytatja a végrehajtást. A **Clock speed** mezőben gyorsíthatsz, a **Stop** gombbal megállhatsz. A kijelző elején `15` jelenik meg. A hatodik oldalon kiderül, miért változik meg közben A.
5. Új futás előtt használd a **Reset** gombot. Módosítás után fordíts újra. A példaváltás lecseréli a szerkesztő tartalmát, ezért saját kódodat előbb másold ki.

| Mit figyelj? | Hol keresd? |
|---|---|
| A következő utasítás címe | IP a CPU állapotában |
| A verem mozgása | SP, induláskor `E7` hexadecimálisan |
| Egy művelet eredménye | A, B, C vagy D regiszter, illetve RAM |
| Az elágazás feltétele | a jobb szélső Z és C oszlop |
| A kiírt karakterek | Output Display |

**Munkamódszer.** Minden Step előtt jósolj meg egyetlen változást. Ha mást látsz, keresd meg az első eltérő lépést. A további oldalakon a `0x` előtag hexadecimális számot jelöl.

### 2. Hogyan lesz a forrásszövegből két betű?

Az **assembly** a gépi utasítások szöveges jelölése. Az **assembler** ezt a szöveget bájtokra fordítja. A [szimulátor](https://gyakg.es6.eu/ass/) egy egyszerű, nyolcbites oktatási gépet modellez. Az x86-ra emlékeztető utasításnevek ellenére a programok ehhez a géphez készültek.

Másold be az alábbi öt sort a teljes korábbi program helyére. Reset és Assemble után léptesd végig. Maradj hexadecimális nézetben.

```asm
MOV A, 'A'
MOV [0xE8], A
INC A
MOV [0xE9], A
HLT
```

| Cím | Művelet | Mit látsz utána? | IP utána |
|---|---|---|---|
| `00` | karakterkód betöltése | A = `41` | `03` |
| `03` | első bájt kiírása | az első helyen A betű | `06` |
| `06` | növelés eggyel | A = `42`, a kijelző még A | `08` |
| `08` | második bájt kiírása | a kijelző elején AB | `0B` |
| `0B` | megállás | a két betű megmarad | `0B` |

**Miért ugrik az IP néha hármat, máskor kettőt?** Ezen a gépen a műveleti kód egy bájt, és minden megadott operandus további egy bájt. A `MOV` két operandussal három bájtot kér, az `INC` kettőt foglal, a `HLT` egyet. A teljes program $3+3+2+3+1=12$ bájt hosszú.

A RAM címei `0x00` és `0xFF` közé esnek. A felső 24 bájt, `0xE8`–`0xFF`, egyben a kijelző tartalma. Ez a **memóriába leképezett kimenet** egyszerű példája. Az első kiíráskor az A regiszter értékének másolata kerül a memóriába. A regiszter későbbi módosítása ezért nem változtatja meg az első betűt.

**Feladat.** Írd át a második célcímet is `0xE8`-ra. A második írás ekkor az A betű helyére teszi a B-t. Próbáld ki az `'A'` helyett a `65`, a `0x41` és a `1000001b` alakot is. Mindhárom ugyanazt a bájtot adja.

### 3. Címzés, adatmozgatás és nyolcbites aritmetika

A kétoperandusú utasításokban elöl áll a cél. A `MOV A, B` a B tartalmát másolja A-ba, B változatlan marad. A szögletes zárójel azt kéri, hogy a megadott címen található bájthoz férjünk hozzá. Legyen kezdetben B = 100, a 100-as címen 42, a 101-esen 17.

| Utasítás | Címzési mód | A új értéke |
|---|---|---:|
| `MOV A, 100` | közvetlenül megadott érték | 100 |
| `MOV A, B` | regiszter | 100 |
| `MOV A, [100]` | közvetlen memóriacím | 42 |
| `MOV A, [B]` | regiszterben tárolt cím | 42 |
| `MOV A, [B+1]` | cím eltolással | 17 |

A regiszterhez adható eltolás −16 és +15 közötti egész. Az eltolás kiszámítása B-t változatlanul hagyja. Két memóriacím közötti másoláshoz iktass közbe regisztert. Az `SP` az [utasításjegyzék](https://schweigi.github.io/assembler-simulator/instruction-set.html) szerint a MOV, ADD, SUB, CMP, INC és DEC műveletekben használható közvetlen regiszteroperandusként.

**Világosítsunk egy képpontot.** Az alapfejezetben a 240-es értéket 30-cal növeltük. A mini gép regisztere már az összeadáskor elveszíti a kilencedik bitet. A megoldáshoz figyeljük az átvitelt.

```asm
MOV A, 240
ADD A, 30
JNC store
MOV A, 255
store: MOV [0x80], A
HLT
```

Az `ADD` után A értéke $270\bmod256=14$, a jobb szélső C jelző igaz. A `JNC` csak átvitel hiányában ugrik, így most végrehajtjuk a 255 betöltését. A `0x80` címen `FF` jelenik meg. Ismételd meg 200-zal. Ekkor az ugrás átvisz a korrekción, az eredmény 230.

A `SUB` kivon, az `INC` és `DEC` eggyel növel vagy csökkent. A `MUL B` az A regisztert szorozza B-vel, a `DIV B` az A és B egész hányadosát írja A-ba. Az osztó legyen pozitív. A maradék kiszámításához mentsd el az eredeti osztandót is.

### 4. A Loop példa és a feltételes ugrások

Válaszd a **Loop** gombot. A program az A regiszterben egy karakterkódot, B-ben egy kijelzőcímet tart. Az első két utasítás után A = `0x41`, B = `0xE8`. A `START` címke annak a műveletnek a helyét nevezi meg, amely a karaktert az aktuális címre írja.

Egy körben először megtörténik az írás. Utána mindkét regiszter nő, végül a program összehasonlítja az új karaktert az Y kódjával. A `CMP` úgy állítja be a jelzőket, hogy a két operandus értéke megmarad. A `JNZ` akkor visz vissza a ciklus elejére, ha az összehasonlítás különbsége nem nulla.

| Kör | Kiírt betű | Írás címe | A növelés után | Visszaugrik? |
|---:|---|---|---|---|
| 1 | A | `E8` | B | igen |
| 2 | B | `E9` | C | igen |
| 23 | W | `FE` | X | igen |
| 24 | X | `FF` | Y | nem |

Az Y már a kilépéskor szerepel A-ban. A kijelzőn **A-tól X-ig** látunk 24 betűt. B ekkor 255-ről nullára fordult. Ha az Y-t is ki szeretnénk írni ugyanebben a ciklusban, a következő írás a program első bájtját érintené. A beépített példát egészítsd ki a végén egy explicit `HLT` sorral.

**Ugrási segédlet.** Az alábbi relációk előjel nélküli értékekre, közvetlenül a `CMP A, B` után érvényesek. A C oszlop itt a jelzőbitet jelenti. A harmadik általános regiszter neve szintén C.

| Feltétel | Ugrás és azonos jelentésű alakjai | Jelzők |
|---|---|---|
| $A=B$ | `JZ`, `JE` | Z igaz |
| $A\ne B$ | `JNZ`, `JNE` | Z hamis |
| $A<B$ | `JB`, `JC`, `JNAE` | C igaz |
| $A\ge B$ | `JAE`, `JNC`, `JNB` | C hamis |
| $A>B$ | `JA`, `JNBE` | C és Z is hamis |
| $A\le B$ | `JBE`, `JNA` | C vagy Z igaz |

A `JMP` feltétel nélkül ugrik. Ha a `CMP` és az ugrás közé egy `INC` kerül, az ugrás már a növelés jelzőit vizsgálja. **Próba.** Cseréld a határbetűt `'F'`-re. Futás előtt írd fel az öt várt karaktert és az utolsó írás címét.

### 5. Hello World – szöveg, mutatók és a verem

Válaszd a **Hello World** példát. Fordítás után keresd meg a `hello` és a `start` sorokat a Labels táblázatban. Az első utasítás rögtön ugrik. Miért kerülünk meg bájtokat, amelyeket épp most töltöttünk be?

A `DB` fordítási direktíva. A fordító a megadott adatokat helyezi el a memóriában. A `DB "Hello World!"` tizenkét karakterkódot ad, az utána álló `DB 0` pedig egy lezáró nullát. A kezdő ugrás nélkül a processzor szövegbájtokat próbálna utasításként értelmezni.

| Címtartomány | Szerep | Hossz |
|---|---|---:|
| `00–01` | ugrás a kezdő utasításra | 2 bájt |
| `02–0D` | a szöveg a felkiáltójelig | 12 bájt |
| `0E` | lezáró nulla | 1 bájt |
| `0F`-től | a főprogram, majd a kiíró eljárás | változó |
| `E8–F3` | a kiírt szöveg | 12 bájt |

A `MOV C, hello` a szöveg **címét** adja C-nek. A `MOV A, [C]` már a címhez tartozó karaktert olvassa. D a kimenet aktuális címe. Az első másolás után a két mutató rendre `03` és `E9`. A tizenkettedik után C = `0E` és D = `F4`. B értéke nulla, így a következő forrásbájttal végzett összehasonlítás egyenlőséget jelez.

**Hogyan talál vissza az eljárás?** A `CALL` a következő utasítás címét a verembe teszi, majd az eljárásra ugrik. A verem az alacsonyabb címek felé nő. Az SP a híváskor `E7`-ről `E6`-ra változik. A `RET` visszaveszi a címet, így az IP a főprogram `17` című megállító utasítására kerül, az SP ismét `E7`.

A `PUSH A` megőrzi A pillanatnyi értékét, a `POP A` visszatölti a verem tetejét. Ha két regisztert A, majd B sorrendben mentettél, először B-t, utána A-t állítsd helyre. Ellenkező esetben felcseréled az értékeket.

**Határeset.** A példa az első másolás után vizsgálja a következő bájtot. Üres szöveghez célszerű már az olvasás után, az írás előtt ellenőrizni a nullát. A nyolcadik oldalon ezt a változatot próbálhatod ki.

### 6. Euklideszi algoritmus – miért éppen 15?

Az induló **LNKO** példához nyisd meg a [szimulátort új lapon](https://gyakg.es6.eu/ass/). A feladat két pozitív szám legnagyobb közös osztójának meghatározása. Ha $a=qb+r$, akkor $a$ és $b$ minden közös osztója osztja az $a-qb$ különbséget is. Fordítva, $b$ és $r$ közös osztója osztja $qb+r$-t. Így a közös osztók halmaza megmarad.

$$
\gcd(a,b)=\gcd(b,a\bmod b),\qquad 0\le r<b.
$$

A szimulátorban nincs külön maradékképző utasítás. Az eljárás C-be menti az eredeti A-t, majd A-ban egész osztással előállítja a hányadost. A visszaszorzás után C-ből kivonja a szorzatot. Az első hívásban ez $105-\lfloor105/60\rfloor\cdot60=45$. A szorzat legfeljebb az eredeti osztandó, így ebben a lépésben nem kell túlcsordulástól tartani.

| Hívás | A, B belépéskor | Hányados | Szorzat | C maradék | Új A, B |
|---:|---|---:|---:|---:|---|
| 1 | 105, 60 | 1 | 60 | 45 | 60, 45 |
| 2 | 60, 45 | 1 | 45 | 15 | 45, 15 |
| 3 | 45, 15 | 3 | 45 | 0 | 15, 0 |

**Léptetési pont.** Az utolsó kivonás után Z igaz. A két következő `MOV` megőrzi ezt a jelzőt. A `JZ NULL` ezért a visszatérésre ugrik. Pozitív maradéknál az eljárás önmagát hívja. A három aktív hívásnál SP rendre `E6`, `E5` és `E4`, majd három visszatérés után ismét `E7`. A szigorúan csökkenő pozitív osztók biztosítják a befejezést.

**A szám és a szöveg.** A DISPLAY eljárásba belépve A = 15. A tízesek száma 1, az egyeseké 5. A `'0'` karakter kódját hozzáadva a két számjegyhez 49-et és 53-at kapunk. A kijelző két címe így `31` és `35` hexadecimális bájtot tartalmaz. A végén A-ban a visszaszorzás eredménye, 10 marad.

**Próba.** A 84 és 30 bemenethez `06` várható. A kiíró két számjegyet kezel. A 105 és 0 esetében már az első osztás hibás lenne, ezért általános megoldásban a nulla osztót belépéskor kell kezelni.

### 7. Prímkeresés – mit csinál a Sieve of Eratosthenes példa?

A menüben válaszd a **Sieve of Eratosthenes** gombot. Az eredményt a RAM-ban keresd. A program a `0x60` címtől kezdve a 2 és 31 közötti egész számokat írja egymás mellé. A 4 helye ezért `0x62`, a 31-é `0x7D`. A `0x7E` már a tartomány utáni első cím.

**Gyors kísérlet.** Első alkalommal dolgozz csak a 2–7 tartományon. A szerkesztőben két összehasonlítást módosíts, majd Reset és Assemble után indítsd a programot. Az első határt A értékére, a másodikat a B-ben lévő címre alkalmazzuk.

| Keresett utasítás | Helyette |
|---|---|
| `CMP A, 0x20` | `CMP A, 0x08` |
| `CMP B, 0x7E` | `CMP B, 0x66` |

| RAM-cím | `60` | `61` | `62` | `63` | `64` | `65` |
|---|---:|---:|---:|---:|---:|---:|
| Feltöltés után | 02 | 03 | 04 | 05 | 06 | 07 |
| Leálláskor | 02 | 03 | FF | 05 | FF | 07 |

**Az oszthatóság vizsgálata.** B a jelölt címét, C a lehetséges osztó címét tartalmazza. D megőrzi a jelölt eredeti értékét. A program A-ban oszt, majd ugyanazzal a számmal visszaszoroz. A két eredmény egyezésekor a jelölt összetett.

$$
d\mid n\quad\Longleftrightarrow\quad\lfloor n/d\rfloor d=n.
$$

Az `NP` eljárás `FF`-et ír a jelölt helyére, B-t továbblépteti, C-t pedig `5F`-re állítja. Visszatérés után az `INC C` így éppen `60`-ra viszi az osztó mutatóját. A korábbi `FF` jelölőket is osztóként olvashatja a gép. A 255 minden jelöltnél nagyobb, így a hányados nulla, a próba pedig sikertelen.

**Szita vagy próbaosztás?** A klasszikus szita egy prímből indul, és sorban megjelöli a többszöröseit. Itt egy jelölthöz próbálunk ki osztókat. A két módszer ugyanazokat a prímeket hagyja meg, de a memória bejárása és a végrehajtott műveletek eltérnek.

**Ellenőrzés.** Az eredeti tartomány várt prímjei tízes alakban 2, 3, 5, 7, 11, 13, 17, 19, 23, 29 és 31. A rövid próbában szándékosan prím az utolsó szám. Összetett utolsó jelöltnél az NP-ben növelt B határát is ellenőrizni kellene.

### 8. Önálló labor – saját karakterlánc-feldolgozó

Írj programot, amely egy nullával lezárt szöveget legfeljebb 24 karakterig másol a kijelzőre. A kisbetűk közül csak az angol ábécé `a`–`z` tartományát alakítsa nagybetűvé. Először próbáld megjósolni a `Cpu 8-bit!` bemenet eredményét.

```asm
JMP begin
msg: DB "Cpu 8-bit!"
     DB 0
begin: MOV C, msg
       MOV D, 0xE8
next:  MOV A, [C]
       CMP A, 0
       JZ done
       CMP A, 'a'
       JB emit
       CMP A, 'z'
       JA emit
       AND A, 0xDF
emit:  MOV [D], A
       INC C
       INC D
       CMP D, 0
       JNZ next
done:  HLT
```

**Miért működik?** Az ASCII `a` kódja `01100001`, az `A` kódja `01000001`. A `0xDF` maszk binárisan `11011111`. Az AND a 0-tól számozott 5. bitet törli. A két határvizsgálat védi a szóközt, a számjegyet és az írásjeleket. Az `INC D` után a `CMP D, 0` külön ellenőrzi a cím átfordulását. A szimulátorban az `INC` jelzőire hagyatkozva a 25. karakter már a 0. címre kerülne.

| Művelet | Mit próbálj ki külön, A = 5 kezdőértékkel? | Eredmény |
|---|---|---:|
| `OR A, 2` | állítsd egyre az 1. bitet | 7 |
| `XOR A, 1` | fordítsd meg a legalsó bitet | 4 |
| `NOT A` | fordítsd meg mind a nyolc bitet | 250 |
| `SHL A, 1` vagy `SAL A, 1` | told balra egy hellyel | 10 |
| `SHR A, 1` vagy `SAR A, 1` | told jobbra egy hellyel | 2 |

A gép előjel nélküli jobbra tolást végez mindkét néven. **Ellenőrzésként** a fenti program kimenete `CPU 8-BIT!`. Töröld a teljes `msg: DB "Cpu 8-bit!"` sort, majd a következő sort írd át `msg: DB 0` alakra. A programnak az első írás előtt meg kell állnia. Végül próbálj 25 betűt. Jegyezd fel, melyik feltétel állította meg a programot, és hogyan változott D.

*Gyakorlófelület – [Dr. Németh Tamás szimulátora](https://gyakg.es6.eu/ass/). Utasításreferencia – [Marco Schweighauser, Simple 8-bit Assembler](https://schweigi.github.io/assembler-simulator/instruction-set.html).*
