# I.3-03. Három rendezés ugyanazon a nyolcbites gépen

### 1. Mit árul el egyetlen menet?

[Mini assembler](https://gyakg.es6.eu/ass/) · [Utasításjegyzék](https://schweigi.github.io/assembler-simulator/instruction-set.html) · [A szimulátor kezelése](03-01-mini-assembler.md)

Tegyél hat számozott kártyát az asztalra ebben a sorrendben: **5, 3, 5, 1, 4, 2**. A két ötös egyikére rajzolj egy pontot. A feladat növekvő, pontosabban nemcsökkenő sorrend előállítása. Hogyan kezdenél hozzá, ha egyszerre csak két kártyát hasonlíthatnál össze?

- A **buborékrendezés** szomszédokat vizsgál. Egy balról jobbra tartó menet végére a legnagyobb érték a jobb szélen van.
- A **minimumkiválasztásos rendezés** megkeresi a legkisebb értéket, majd az első helyre teszi. A következő körben már békén hagyja ezt a helyet.
- A **beszúró rendezés** az első kártyát önmagában rendezettnek tekinti. A másodikat beilleszti mellé, majd a harmadikat az első kettő közé vagy valamelyik szélre teszi.

![A három algoritmus tömbje a kezdőállapotban és az öt külső menet után](03-03-menetek.svg)

*1. ábra. A 0. sor a bemenet. A zöld rész azt jelöli, amit az adott menet végén már garantál az algoritmus. A beszúrásnál ez egy rendezett, de még bővülő szakasz. Az első két oszlopban a zöld helyek már véglegesek.*

**Próba.** Takard le az ábra utolsó négy sorát. Mindhárom első menetet játszd el a kártyákkal. Most nézd meg a megjelölt ötöst. A számok önmagukban nem árulják el, ha két egyenlő értékű kártya helyet cserélt. A hetedik oldalon ezt a tulajdonságot is megvizsgáljuk.

### 2. A tömb helye a RAM-ban

A három program önállóan fut. Nyisd meg az egyik forrást, és másold a teljes tartalmát a [szimulátor](https://gyakg.es6.eu/ass/) szerkesztőjébe. Válaszd a Reset és az Assemble gombot. Először a RAM első sorát olvasd le, csak utána indítsd a végrehajtást.

[Buborékrendezés](03-03-buborek.asm) · [Minimumkiválasztás](03-03-minimum.asm) · [Beszúró rendezés](03-03-beszuras.asm)

| Cím hexadecimálisan | `00` | `01` | `02` | `03` | `04` | `05` | `06` | `07` | `08` |
|---|---|---|---|---|---|---|---|---|---|
| Fordítás után | 1F | 08 | 05 | 03 | 05 | 01 | 04 | 02 | 06 |
| Rendezés után | 1F | 08 | 01 | 02 | 03 | 04 | 05 | 05 | 06 |

Az első két bájt a `JMP start` utasítás. Az első Step a `08` címre visz. Közben átugorjuk a hat `DB` direktívával elhelyezett adatot. A `08` címen a program első `MOV` utasításának műveleti kódja áll. Ha idáig írunk, már a programot módosítjuk. A kijelző üres marad, hiszen az eredményt a bemenet helyére írjuk.

**Index és cím.** Jelölje $x_i$ a nullától indexelt tömb $i$-edik elemét. Mivel egy elem egy bájt, a címe $2+i$. Az `arr` címke értéke 2. A `MOV B, arr` után B egy címet tartalmaz, míg a `MOV A, [B]` az első értéket, az 5-öt olvassa ki.

| Ha B = 5 | Cím | Eredeti érték | Mikor használjuk? |
|---|---:|---:|---|
| `[B-1]` | 4 | 5 | beszúrásnál a bal szomszéd |
| `[B]` | 5 | 1 | aktuális elem |
| `[B+1]` | 6 | 4 | buborékrendezésnél a jobb szomszéd |

**Ugrások.** A `CMP A, C` után `JB` akkor ugrik, ha $A<C$, `JBE` akkor, ha $A\le C$, `JAE` pedig akkor, ha $A\ge C$. Az összehasonlítás előjel nélküli. A `0xFF` ezért 255-öt jelent. Az [előző szitában](03-02-eratoszthenesz.md) ez különleges jelölő volt, itt szabályos adat.

A programok hat elemre készültek. A hat értéket szabadon átírhatod 0 és 255 között. Az elemszám módosításakor a ciklushatárokat is igazítani kell.

### 3. Buborékrendezés – hogyan jut jobbra a legnagyobb elem?

[Teljes forráskód](03-03-buborek.asm) · D az aktuális jobb szélső cím, B az összehasonlított pár bal oldali címe. A és C a két értéket őrzik.

```asm
        JMP start
arr:    DB 5
        DB 3
        DB 5
        DB 1
        DB 4
        DB 2
start:  MOV D, 7
pass:   MOV B, arr
pair:   MOV A, [B]
        MOV C, [B+1]
        CMP A, C
        JBE keep
        MOV [B], C
        MOV [B+1], A
keep:   INC B
        CMP B, D
        JB pair
        DEC D
        CMP D, arr
        JA pass
        HLT
```

Az első pár az 5 és a 3. Az `5 ≤ 3` állítás hamis, így a `JBE` nem ugrik. Először a 3 kerül a bal oldali helyre. Egy lépésig két 3 látszik a RAM-ban. Az eredeti 5 eközben biztonságban van A-ban, így a második írás után a pár `3, 5` lesz.

**Az első menet.** A következő pár két 5-ös, így mindkét írást átugorjuk. Az ezután következő 1, 4 és 2 mind kisebb a bal szomszédjánál. Három újabb csere után a tömb `3 5 1 4 2 5`. Öt összehasonlítással és négy cserével végeztünk.

**Miért csökkenthető D?** Minden pár feldolgozása után a jobb oldali helyen az addig bejárt rész legnagyobb értéke áll. Ez az első párra közvetlenül igaz. Minden új összehasonlítás a korábbi legnagyobbat veti össze a következő elemmel. Amikor B eléri D-t, a maximum a helyére került. B ekkor már nem használható bal oldali címként, mert a jobb szomszéd kívül esne az aktív részen.

A `DEC D` után eggyel rövidebb szakasz következik. Ez a változat akkor is mind az öt menetet elvégzi, ha az utolsóban már nincs csere.

### 4. Minimumkiválasztás – egyetlen csere menetenként

[Teljes forráskód](03-03-minimum.asm) · D a betöltendő hely címe, B a bejáró mutató, C az eddigi legkisebb elem címe. A az éppen vizsgált érték.

```asm
        JMP start
arr:    DB 5
        DB 3
        DB 5
        DB 1
        DB 4
        DB 2
start:  MOV D, arr
outer:  MOV C, D
        MOV B, D
        INC B
scan:   MOV A, [B]
        CMP A, [C]
        JAE keep
        MOV C, B
keep:   INC B
        CMP B, 8
        JB scan
        CMP C, D
        JE next
        MOV A, [D]
        MOV B, [C]
        MOV [D], B
        MOV [C], A
next:   INC D
        CMP D, 7
        JB outer
        HLT
```

Az első menetben a minimum feltételezett címe 2. A `scan` a 3-as címen található 3-mal indul. Mivel $3<5$, a `MOV C, B` eltárolja a 3-as címet. A következő 5 nem javítja a minimumot. Az 5-ös címen található 1 viszont igen. A 4 és a 2 vizsgálata után C továbbra is 5.

**Figyeld a RAM-ot.** A keresés közben egyetlen tömbelem sem változik. A belső ciklus végére B eléri a 8-at. Ekkor B szabadon felhasználható a minimum értékének ideiglenes tárolására. A két írás az első 5-öst és az 1-et cseréli fel. A tömb most `1 3 5 5 4 2`.

Ha C és D azonos, a minimum már a megfelelő helyen van. A `JE next` kihagyja az önmagával való cserét. Ellenkező esetben pontosan két tömbírás történik. A külső ciklus végén D előtt mindig a legkisebb elemek állnak végleges sorrendben. Hat elemnél öt hely kitöltése elég, mert az utolsóra már csak egy érték marad.

### 5. Beszúró rendezés – helyet készítünk az új elemnek

[Teljes forráskód](03-03-beszuras.asm) · D a következő feldolgozandó elem címe. A megőrzi a beszúrandó értéket, B a szabadnak tekintett hely címe, C a bal szomszéd értéke.

```asm
        JMP start
arr:    DB 5
        DB 3
        DB 5
        DB 1
        DB 4
        DB 2
start:  MOV D, arr
        INC D
outer:  MOV A, [D]
        MOV B, D
seek:   CMP B, arr
        JE put
        MOV C, [B-1]
        CMP C, A
        JBE put
        MOV [B], C
        DEC B
        JMP seek
put:    MOV [B], A
        INC D
        CMP D, 8
        JB outer
        HLT
```

A D előtti tömbrész minden külső menet elején rendezett. Az első ilyen rész egyetlen 5-ös. A 3 beszúrásakor az 5 jobbra tolódik. A második menetben az új 5 maradhat a helyén, hiszen a bal szomszédja is 5.

**A harmadik menetben** az 1-et kell beilleszteni a `3 5 5` részbe. A `MOV A, [D]` után A = 1. Képzelj el egy üres helyet az 1 helyén. Az aláhúzás ezt a helyet jelöli, a RAM-ban továbbra is szerepel ott egy bájt.

```text
3 5 5 _ 4 2    B = 5    az 1 az A regiszterben vár
3 5 _ 5 4 2    B = 4    az első eltolás után
3 _ 5 5 4 2    B = 3    a második eltolás után
_ 3 5 5 4 2    B = 2    elértük a tömb elejét
1 3 5 5 4 2             a put elhelyezte az 1-et
```

A `CMP B, arr` a bal szomszéd olvasása előtt áll. B = 2 esetén a `[B-1]` már az ugróutasítás második bájtja lenne. A másik megállási ok, hogy a bal szomszéd legfeljebb akkora, mint A. Ekkor minden tőle balra álló elem is megfelelő helyen van, mert a korábbi rész rendezett volt.

### 6. Hány összehasonlítást és memóriaírást végzünk?

Egy **kulcsösszehasonlítás** két rendezendő értéket hasonlít össze. A mutatók címvizsgálatait külön kezeljük. **Tömbírásnak** számít minden végrehajtott `MOV`, amelynek célja a hat adatbájt egyike. A fordításkori feltöltést kihagyjuk. A beszúrás végén a saját helyére visszaírt érték is egy írás.

| Menet | Buborék | Minimumkiválasztás | Beszúrás |
|---:|---:|---:|---:|
| 1. | 5 / 8 | 5 / 2 | 1 / 2 |
| 2. | 4 / 6 | 4 / 2 | 1 / 1 |
| 3. | 3 / 4 | 3 / 2 | 3 / 4 |
| 4. | 2 / 2 | 2 / 2 | 3 / 3 |
| 5. | 1 / 0 | 1 / 0 | 5 / 5 |
| **Összesen** | **15 / 20** | **15 / 8** | **13 / 15** |

*Minden cellában az első szám a kulcsösszehasonlítások, a második a tömbírások száma. A bemenet mindhárom esetben 5, 3, 5, 1, 4, 2.*

**Független ellenőrzés.** Inverziót alkot két különböző index, ha $i<j$, de $x_i>x_j$. Számold meg, hány kisebb elem áll az egyes számok jobb oldalán. Az első 5 után négy ilyen elem van, a 3 után kettő, a második 5 után három. Összesen

$$
I=4+2+3+0+1+0=10.
$$

Egy rossz sorrendű szomszédos pár cseréje pontosan egy inverziót szüntet meg. Más elemekhez viszonyítva a pár mindkét tagja ugyanazon az oldalon marad. Ezért a buborékrendezés $I$ cserét, azaz $2I=20$ írást végez. Beszúráskor minden nagyobb előd egyszer jobbra tolódik. A tíz eltoláshoz öt lezáró írás járul.

A minimumkiválasztás távoli elemeket cserélhet. Négy cserével végez, így nyolc írás elegendő. Ettől még 15 összehasonlítást végez az aktuális minimum és a soron következő jelölt között.

### 7. Stabilitás, időigény és bemeneti sorrend

Egy rendezés **stabil**, ha azonos kulcsú elemek egymáshoz viszonyított sorrendje megmarad. Gondolj egy névsorra, amelyet először név, majd pontszám szerint rendezel. Stabil második rendezés esetén az azonos pontszámú hallgatók továbbra is névsorban szerepelnek.

**Ellenpélda hat kártyával.** Legyen a sorrend $5_a,5_b,1,6,7,8$. A betű a kártya azonosítója. A programok csak a számot hasonlítják össze. A minimumkiválasztás első cseréje után $1,5_b,5_a,6,7,8$ áll előttünk. A két ötös megfordult. Ezen az sem segít, hogy a keresés mindig az első legkisebb értéket tartotta meg.

A buborékrendezés egyenlőségnél a `JBE keep` ágra lép. A beszúrás egyenlőségnél a `JBE put` utasítással megáll a korábbi azonos érték mögött. Így egyikük sem visz át két azonos kulcsot egymáson. A RAM puszta számértékeiből a stabilitás nem olvasható ki, ezért használtunk megjelölt kártyákat.

| Tulajdonság | Buborék | Minimumkiválasztás | Beszúrás |
|---|---|---|---|
| Stabil ebben a kódban | igen | nem | igen |
| Rendezett bemenet ideje | $\Theta(n^2)$ | $\Theta(n^2)$ | $\Theta(n)$ |
| Legrosszabb idő | $\Theta(n^2)$ | $\Theta(n^2)$ | $\Theta(n^2)$ |
| Tömbírások | $2I$ | legfeljebb $2(n-1)$ | $I+n-1$ |
| Többlettár | állandó | állandó | állandó |

Az időrendek az algoritmusok általános, $n$ elemű változataira vonatkoznak. A mini gépen a címtartomány véges. A $\Theta$ jelölés azt fejezi ki, hogy a műveletszám nagyságrendjét alulról és felülről is az adott függvény állandószorosai határolják.

A két első algoritmus összehasonlításainak száma $(n-1)+(n-2)+\ldots+1=n(n-1)/2$. Beszúráskor minden eltoláshoz egy olyan összehasonlítás, amelyben a bal szomszéd nagyobb tartozik, és menetenként legfeljebb egy további kulcsösszehasonlítás történik. A teljes munka így $\Theta(n+I)$. Ez magyarázza, miért kedvező a beszúrás majdnem rendezett adatokhoz.

### 8. Önálló labor – hogyan változik a program viselkedése?

**1. Mérj két szélső esetet.** Mindhárom programban csak a hat `DB` értéket írd át. Először az `1 2 3 4 5 6`, majd a `6 5 4 3 2 1` sorrendet próbáld ki. A Step gombbal számláld az alábbi sorok végrehajtásait. A menethatárokat a Labels táblázat és az IP segítségével azonosíthatod.

| Program | Kulcsösszehasonlítás | Melyik írást figyeld? |
|---|---|---|
| Buborék | `CMP A, C` | mindkét írás a csereágban |
| Minimum | `CMP A, [C]` | a két írás a `JE next` után |
| Beszúrás | `CMP C, A` | az eltolás és a `put` írása |

A várt eredmények a hatodik oldalon használt összehasonlítás / írás jelöléssel következnek.

| Bemenet | Buborék | Minimum | Beszúrás |
|---|---:|---:|---:|
| Növekvő | 15 / 0 | 15 / 0 | 5 / 5 |
| Csökkenő | 15 / 30 | 15 / 6 | 15 / 20 |

Miért elég három csere a csökkenő sorozat minimumkiválasztásos rendezéséhez? Az első csere egyszerre teszi helyére az 1-et és a 6-ot. A következő kettő a 2 és az 5, majd a 3 és a 4 végleges helyét állítja be.

**2. Építs be korai leállást.** A buborékrendezésben mind a négy regiszter foglalt. Használd a `0x80` memóriahelyet jelzőként. A `pass: MOV B, arr` sort cseréld a következő két sorra.

```asm
pass: MOV [0x80], 0
      MOV B, arr
```

Közvetlenül a `MOV [B+1], A` után, még a `keep` címke elé írd be a `MOV [0x80], 1` utasítást. A `JB pair` után, a `DEC D` elé illeszd a következő sorokat. A program végi `HLT` helyére kerüljön `done: HLT`.

```asm
MOV A, [0x80]
CMP A, 0
JE done
```

Ha egy teljes menetben nincs csere, minden szomszédos pár jó sorrendben áll. A rendezett bemeneten így öt kulcsösszehasonlítás elég. A jelző tárolása külön memóriaforgalmat okoz. **Leadandó** a módosított program és egy rövid indoklás arról, mely bemeneten éri meg ez a többlet.
