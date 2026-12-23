# I.4-03. Függvények növekedése, rendezések és prioritási sorok

### 1. Mitől függ egy algoritmus költsége?

Egy nyomtató négy feladat közül választ. Egy egyetemi kiszolgáló több ezer várakozó munkát kezelhet. Mindig szükség van a teljes lista rendezésére, ha csak a következő munkát akarjuk elindítani? A válaszhoz külön mérjük az adatfelvétel, a keresés és a kivétel költségét.

A bemenet méretét $n$ jelöli. Rendezéskor most $n$ az elemek száma. A kulcsokat egy gépi szóban tárolható egésznek tekintjük, így két kulcs összehasonlítása állandó idejű. Hosszú szövegek összevetésekor a megvizsgált karakterek száma is fontos lehet.

| Költség | Mit számolunk? |
|---|---|
| Futási idő | Egy választott számítási modell elemi lépéseit |
| Kulcs-összehasonlítás | Két rendezési kulcs összevetését |
| Csere | Két tömbelem helyének felcserélését |
| Tárigény | Az egyszerre szükséges memória maximumát |
| Segédtár | A bemeneti tárolón felül használt munkaterületet |

Egy csere átmeneti változóval három értékadást igényelhet. Ha az algoritmus négy cserét végzett, abból még nem következik, hogy összesen tizenkét utasítást hajtott végre. Az indexelés, a ciklusvezérlés és a feltételek is munkát jelentenek.

**Tanulási útvonal.** A növekedési rend után egy olyan rendezést vizsgálunk, amelynek csereszáma pontosan meghatározható. Ezután a kupac segítségével ugyanazt a rendezési feladatot és a folyamatosan változó nyomtatási sor kezelését is megoldjuk.

[Interaktív labor](04-03-labor.html) · [Futtatható JavaScript](04-03-algoritmusok.js) · [Bonyolultságelmélet](04-02-bonyolultsag.md)

### 2. Függvények növekedése és az O jelölés

Ha a bemenet kétszeresére nő, egy lineáris függvény értéke kétszeresére, egy négyzetesé négyszeresére változik. A számítást egyszerűsíti, ha $n$ kettőhatvány.

| $n$ | $\log_2 n$ | $n$ | $n\log_2 n$ | $n^2$ |
|---:|---:|---:|---:|---:|
| 16 | 4 | 16 | 64 | 256 |
| 256 | 8 | 256 | 2 048 | 65 536 |
| 1 024 | 10 | 1 024 | 10 240 | 1 048 576 |
| 2 048 | 11 | 2 048 | 22 528 | 4 194 304 |

Nemnegatív függvényekre $f(n)=O(g(n))$, ha létezik $c>0$ és $n_0$, hogy minden $n\ge n_0$ esetén $f(n)\le c\,g(n)$. Ez aszimptotikus felső korlát. Az $\Omega$ alsó korlátot ad, a $\Theta$ mindkét irányt megköveteli.

**Bizonyítás konkrét konstansokkal.** Legyen $T(n)=3n^2+5n+7$. Ha $n\ge1$, akkor $n\le n^2$ és $1\le n^2$. Ezért

$$3n^2\le T(n)\le 3n^2+5n^2+7n^2=15n^2.$$

A két korlátból $T(n)=\Theta(n^2)$. Az $O(n^3)$ állítás szintén igaz, csak kevésbé pontos. Az O jelölés önmagában nem mondja meg, hogy legjobb, átlagos vagy legrosszabb esetet elemeztünk.

**1. kísérlet.** A [növekedési laborban](04-03-labor.html#growth) állíts be $n=1024$ értéket. Miért 2,2 a harmadik sor szorzója? A kétszeres elemszámhoz a logaritmus 10-ről 11-re nő, így az arány $2\cdot11/10$.

### 3. Melyik bemenetet mérjük? Mennyi tárat használunk?

Jelölje $t(x)$ az algoritmus költségét az $x$ bemeneten, és legyen $I_n$ az összes vizsgált, $n$ méretű bemenet véges halmaza. Az azonos méretű bemenetek futása jelentősen különbözhet.

$$T_{\min}(n)=\min_{x\in I_n}t(x),\qquad
T_{\max}(n)=\max_{x\in I_n}t(x).$$

Az átlaghoz valószínűségi modellt választunk. Ha $p(x)$ az adott bemenet valószínűsége, az átlagos költség

$$T_{\text{átlag}}(n)=\sum_{x\in I_n}p(x)t(x).$$

**Példa.** Egy nyolcelemű listában az első találatig keresünk. A keresett elem pontosan egyszer szerepel. Ha minden hely egyformán valószínű, átlagosan $(1+2+\dots+8)/8=4{,}5$ összehasonlítás szükséges. Ha az esetek 90%-ában az első, 10%-ában az utolsó helyen áll, az átlag $0{,}9\cdot1+0{,}1\cdot8=1{,}7$. A két szélsőérték mindkét modellben 1 és 8.

**Memóriamérleg.** Egy helyben rendező algoritmus megkapja az eredeti tömböt, és annak elemeit rendezi át. Ha csak néhány indexet és egy ideiglenes értéket tárol, a segédtár $\Theta(1)$ gépi szó. A bemenettel együtt a tárigény $\Theta(n)$. Egy második teljes tömb használatakor már a segédtár is $\Theta(n)$.

A rekurzív hívások vermét is számolni kell. Ha egyszerre $\log_2 n$ aktív hívás van, és mindegyik állandó méretű helyi adatot őriz, a verem $\Theta(\log n)$ szót foglal. A következő rendezések iteratívak.

### 4. Buborékrendezés – egy menet jelentése

Balról jobbra összehasonlítjuk a szomszédos elemeket. Ha a bal oldali nagyobb, felcseréljük őket. Egy teljes menet végére a vizsgált rész legnagyobb eleme a jobb szélre jut. Ezt a helyet a következő menetben már kihagyhatjuk.

```js
function buborek(a) {
  for (let veg = a.length; veg > 1; veg--) {
    let volt = false;
    for (let i = 1; i < veg; i++) {
      if (a[i - 1] > a[i]) {
        const x = a[i - 1];
        a[i - 1] = a[i];
        a[i] = x;
        volt = true;
      }
    }
    if (!volt) break;
  }
}
```

| Első menet | Tömb | Eddigi cserék |
|---|---|---:|
| Kezdet | 4, 1, 3, 2 | 0 |
| 4 és 1 | 1, 4, 3, 2 | 1 |
| 4 és 3 | 1, 3, 4, 2 | 2 |
| 4 és 2 | 1, 3, 2, 4 | 3 |

**Miért helyes?** Az $i$ indexig eljutva az addig vizsgált rész maximuma az $i$ helyen áll. A következő összehasonlítás ezt a maximumot versenyezteti az új elemmel. A külső ciklus minden menetben egy további végleges helyet állít elő.

Ha egyetlen csere sem történt, minden szomszédos pár jó sorrendben van, így leállhatunk. A szigorú `>` feltétel miatt az egyenlő kulcsú elemek egymáson nem lépnek át. Ez a **stabilitás** például akkor fontos, ha az azonos pontszámú hallgatók eredeti névsorrendjét meg kell őrizni.

### 5. Legjobb és legrosszabb eset

**Legjobb eset.** A bemenet már növekvő vagy azonos elemeket is megengedve nemcsökkenő. Ha $n\ge2$, az első menet $n-1$ összehasonlítást végez, csere nélkül. A jelző hamis marad, így a futásidő $\Theta(n)$. Nulla vagy egy elemnél egyetlen kulcspárt sem vizsgálunk.

**Legrosszabb eset.** Szigorúan csökkenő bemeneten minden vizsgált pár fordított sorrendben áll. A menetek hossza egyesével csökken, ezért az összehasonlítások és a cserék száma egyaránt

$$C_{\max}(n)=\sum_{k=1}^{n-1} k
=\frac{n(n-1)}{2}=\Theta(n^2).$$

| Bemenet nyolc elemre | Összehasonlítás | Csere |
|---|---:|---:|
| 1, 2, 3, 4, 5, 6, 7, 8 | 7 | 0 |
| 8, 7, 6, 5, 4, 3, 2, 1 | 28 | 28 |
| 2, 3, 4, 5, 6, 7, 8, 1 | 28 | 7 |

**Miért drága a harmadik sor?** A balról jobbra haladó menetben a legkisebb elem legfeljebb egy helyet tud balra mozdulni. Amikor megtörténik a csere, a következő vizsgálat már tőle jobbra lesz. Az utolsó pozícióból hét menet szükséges az első hely eléréséhez.

**2. kísérlet.** A [rendezési laborban](04-03-labor.html#sort) használd a „Kicsi a végén” gombot. Ezután írd be a `8 1 2 3 4 5 6 7` sorrendet. A nagy elem egyetlen menetben végigjut jobbra. A következő menet ellenőrzi a rendezettséget. A két esetben ugyanannyi a csere, de a másodikban csak $7+6=13$ az összehasonlítás.

### 6. Átlagos eset – az inverziók megszámolása

Az $i<j$ indexpár **inverzió**, ha $a_i>a_j$. A `4 1 3 2` sorozatban a kulcsértékekkel megadott fordított párok $(4,1),(4,3),(4,2),(3,2)$. Összesen négy van.

Két fordított szomszéd felcserélése pontosan egy inverziót szüntet meg. Harmadik elem nem áll közöttük, így ahhoz képest mindkettő ugyanazon az oldalon marad. A rendezett tömbben nulla inverzió van. A buborékrendezés csereszáma ezért pontosan a kezdeti inverziószám.

Tegyük fel, hogy $n$ különböző kulcs mind az $n!$ sorrendje egyformán valószínű. Egy rögzített indexpárnál a nagyobbik kulcs fele eséllyel áll balra. Legyen $X_{ij}$ egy, ha a pár inverzió, egyébként nulla. A várható érték linearitása alapján

$$\mathbb E[S]=\sum_{i<j}\mathbb E[X_{ij}]
=\binom n2\frac12=\frac{n(n-1)}4.$$

A párok függetlenségére ehhez nincs szükség. Minden cserét összehasonlítás előz meg, és a legrosszabb eset korlátja mindig érvényes. Így

$$\frac{n(n-1)}4\le\mathbb E[C]\le\frac{n(n-1)}2.$$

Az átlagos futásidő tehát $\Theta(n^2)$. A képlet a **cserék** pontos átlagát adja. Négy elem mind a 24 permutációján a korai leállításos változat összesen 72 cserét és 134 összehasonlítást végez. Az átlag 3, illetve $134/24\approx5{,}58$.

**Változat.** Ha elhagyjuk a `volt` jelzőt és a korai kilépést, a rövidülő menetek minden bemeneten pontosan $n(n-1)/2$ összehasonlítást végeznek. A legjobb idő ekkor is négyzetes.

### 7. A bináris kupac alakja és rendezési feltétele

A **maximumkupac** két feltételt teljesít. Minden szintje tele van az utolsó esetleges kivételével, az utolsó szintet balról jobbra, hézagmentesen töltjük fel. Emellett minden szülő kulcsa legalább akkora, mint bármelyik gyermekéé. Minimumkupacnál az egyenlőtlenség iránya fordított.

![A 10, 7, 9, 2, 4, 5, 8 tömb és a megfelelő maximumkupac. A kiemelés a gyökértől a 7. csomópontig vezet.](04-03-kupac.png)

A fa gyökeréből bármely levélig haladva az értékek nem nőhetnek. Ezért a gyökérben biztosan maximum áll. A két testvér egymáshoz képest tetszőleges sorrendben lehet. A 7 kisebb a 9-nél, ez mégis szabályos kupac.

**Magasság.** A gyökér szintje nulla. A $h$ magasságú kupacban legalább $2^h$ és legfeljebb $2^{h+1}-1$ csomópont van. Így nem üres kupacra $h=\lfloor\log_2 n\rfloor$. A hétcsúcsú fa magassága kettő, a nyolcadik elem új szintet kezd.

**Keresési próba.** Hol van az 5? A gyökérből nézve mindkét részfában előfordulhatna. A kupac gyorsan megmutatja a legnagyobb elemet, de egy tetszőleges kulcs keresése legrosszabb esetben $\Theta(n)$. A bináris keresőfa más sorrendi feltételt használ.

### 8. Megvalósítás tömbbel

A fa alakját az elemszám meghatározza. Ha a csúcsokat szintenként balról jobbra tároljuk, a kapcsolatokat indexekből számíthatjuk ki. A tömb első indexe nulla.

| Kapcsolat | Index | Példa az $i=2$ csúcsra |
|---|---|---|
| Szülő, ha $i>0$ | $\lfloor(i-1)/2\rfloor$ | 0 |
| Bal gyermek | $2i+1$ | 5 |
| Jobb gyermek | $2i+2$ | 6 |

Egy gyermek csak akkor létezik, ha az indexe kisebb a kupac pillanatnyi méreténél. Az első levél indexe $\lfloor n/2\rfloor$. A gyökérnek nincs szülője.

**Beszúrás.** A `9 7 8 2 4 5` tömb végére bekerül a 10. A 6-os index szülője a 2-es, ott 8 áll. A 10 feljebb lép, majd a 9-et is megelőzi. A végeredmény `10 7 9 2 4 5 8`.

```js
function beszur(a, x) {
  let i = a.length;
  a.push(x);
  while (i > 0) {
    const p = Math.floor((i - 1) / 2);
    if (a[p] >= x) break;
    a[i] = a[p];
    i = p;
  }
  a[i] = x;
}
```

Az új értéket változóban őrizzük, a kisebb szülőket lefelé másoljuk. Legfeljebb a fa magasságának megfelelő számú szintet járunk be. Elegendő tömbkapacitás mellett a legrosszabb idő $\Theta(\log n)$. Dinamikus tömb átméretezése egyetlen beszúrásnál lineáris másolást is okozhat. Geometriai kapacitásnövelésnél a bővítés amortizált többlete állandó.

### 9. Pointeres kupac – hogyan találjuk meg az utolsó csúcsot?

A kapcsolatok közvetlenül is tárolhatók. C-ben minden csomópont tartalmazza a kulcsot, a szülő és a két gyermek címét. A hiányzó kapcsolatot `NULL` jelöli. A gyökér címét és a csomópontok számát a kupac tartja nyilván.

```c
typedef struct Csucs {
    int kulcs;
    struct Csucs *szulo, *bal, *jobb;
} Csucs;

typedef struct {
    Csucs *gyoker;
    unsigned long meret;
} Kupac;
```

A teljes fa bejárását elkerülhetjük. A csúcsokat most **egytől** számozzuk. Egy $k$ sorszámú csúcs bal gyermeke $2k$, a jobb $2k+1$. Kettes számrendszerben ez egy 0, illetve egy 1 hozzáírását jelenti.

A 13. csúcs sorszáma binárisan `1101`. Az első 1 a gyökér, a további bitek rendre jobb, bal, jobb lépést írnak elő. Az út $1\to3\to6\to13$. A megfelelő nullától induló tömbindex 12.

```js
function hely(gyoker, k) {
  let p = gyoker;
  for (const bit of k.toString(2).slice(1)) {
    p = bit === "0" ? p.bal : p.jobb;
  }
  return p;
}
```

A függvény létező csúcsot feltételez. Az [algoritmusfájl](04-03-algoritmusok.js) `LancoltKupac` osztálya a határokat is ellenőrzi. JavaScriptben objektumhivatkozások töltik be a C-mutatók szerepét. A kupac nem tart fenn segédtömböt. A bináris útvonalszöveg ideiglenesen $\Theta(\log n)$ karaktert használ.

### 10. A maximum eltávolítása mindkét ábrázolásban

A gyökér kiolvasása $\Theta(1)$. Az eltávolítás után a fa alakját és a kupactulajdonságot is helyre kell állítani. Az utolsó levél kulcsát a gyökérbe tesszük, a levelet leválasztjuk, majd az új gyökeret lefelé mozgatjuk.

| Lépés | Aktív kulcsok szintenként |
|---|---|
| Kiindulás | 10, 7, 9, 2, 4, 5, 8 |
| 10 kiadása, utolsó kulcs előre | 8, 7, 9, 2, 4, 5 |
| A nagyobb gyermek feljebb kerül | 9, 7, 8, 2, 4, 5 |
| Ellenőrzés | A 8 egyetlen gyermeke 5, kész. |

**Miért a nagyobb gyermeket választjuk?** Ha a 8 helyére a 7 kerülne, a 9 továbbra is nagyobb lenne a szülőjénél. A nagyobb gyermek felmozgatásával a felső csúcs mindkét gyermekével szabályos viszonyba kerül. Legfeljebb az alatta folytatódó egyetlen útvonal sérülhet.

A tömbben az utolsó kulcs közvetlenül elérhető. A láncolt kupacban a méretből kiszámított úton jutunk el az utolsó levélhez. A szülő megfelelő gyermekhivatkozását törölni kell. Az utolsó elem kivételekor a gyökér is üressé válik.

**3. kísérlet.** A [kupaclaborban](04-03-labor.html#heap) szúrd be a 10-et, majd vedd ki a maximumot. Ellenőrizd a kapott hat értéket. A kupac ugyanazokat a kulcsokat tartalmazza, mint induláskor. Ugyanahhoz a kulcshalmazhoz több helyes kupac is tartozhat.

A két ábrázolás tárigénye egyaránt $\Theta(n)$. A pointeres változat csúcsonként három további hivatkozást tárol. A tömbben a szomszédos helyek közelsége a gyorsítótár kihasználását is segítheti.

### 11. Kupacépítés alulról – miért lineáris?

A tömb elemeit egyenként beszúrva legrosszabb esetben $\Theta(n\log n)$ időt használunk. Ha az egész tömb már rendelkezésre áll, induljunk az utolsó belső csúcstól, és haladjunk visszafelé a gyökér felé.

```js
function le(a, i, veg) {
  while (2*i + 1 < veg) {
    let j = 2*i + 1;
    if (j + 1 < veg && a[j + 1] > a[j]) j++;
    if (a[i] >= a[j]) break;
    const x = a[i]; a[i] = a[j]; a[j] = x;
    i = j;
  }
}

function epit(a) {
  for (let i = Math.floor(a.length / 2) - 1; i >= 0; i--)
    le(a, i, a.length);
}
```

Egy levél önmagában kupac. Mire az $i$ csúcs sorra kerül, mindkét gyermekének részfája már kupac, így a lesüllyesztés előfeltétele teljesül.

**A költségek összeadása.** Legalább egy szintet legfeljebb $\lfloor n/2\rfloor$ csúcs tud süllyedni. Legalább kettőt legfeljebb $\lfloor n/4\rfloor$, legalább hármat legfeljebb $\lfloor n/8\rfloor$. A lehetséges lefelé lépések száma összesen

$$\sum_{k\ge1}\left\lfloor\frac{n}{2^k}\right\rfloor
\le n\sum_{k\ge1}2^{-k}=n.$$

Például 15 elemnél a felső korlát $7+3+1=11$ lefelé lépés. Szintenként állandó munkát végzünk, és minden belső csúcsot meglátogatunk. Az építés ideje tehát $\Theta(n)$. A gyökérhez tartozó legnagyobb lehetséges költséget minden csúcsra felszámítva túlbecsülnénk az összeget.

### 12. Kupacrendezés helyben

Egy maximumkupacban az első elem a legnagyobb. Cseréljük fel az aktív rész utolsó elemével. A maximum ezzel a végleges helyére kerül. Rövidítsük meg a kupacot egy elemmel, és süllyesszük le az új gyökeret.

```js
function kupacrendezes(a) {
  epit(a);
  for (let veg = a.length - 1; veg > 0; veg--) {
    const x = a[0]; a[0] = a[veg]; a[veg] = x;
    le(a, 0, veg);
  }
}
```

A `veg` az első olyan index, amelyre a `le` már nem léphet. Az előző oldali függvényekkel együtt a program a bemeneti tömbben dolgozik.

| Állapot | Aktív kupac | Végleges jobb oldal |
|---|---|---|
| Építés után | 4, 2, 3, 1 | üres |
| 4 kiemelése és javítás | 3, 2, 1 | 4 |
| 3 kiemelése és javítás | 2, 1 | 3, 4 |
| 2 kiemelése után | 1 | 2, 3, 4 |

**Ciklusinvariáns.** Minden kiemelés előtt a bal oldali rész maximumkupac. A jobb oldali rész növekvően rendezett, és minden ottani elem legalább akkora, mint a bal rész bármely eleme. Az új maximum éppen a rendezett rész elé kerül. A lesüllyesztés helyreállítja a bal rész tulajdonságát.

**Stabil marad-e a sorrend?** Legyen a bemenet $2_A,2_B,1$, ahol a betű csak az eredeti sorrendet jelzi. A gyökér a végére kerül, majd a másik kettes is a helyére jut. Az eredmény $1,2_B,2_A$. A kupacrendezés ebben a megvalósításban nem stabil.

### 13. A kupacrendezés idő- és tárigénye

Az építés lineáris. Az ezt követő $n-1$ kiemelés mindegyike egy cseréből és egy legfeljebb a megmaradt kupac magasságáig tartó javításból áll. A teljes időre

$$T(n)\le c_1 n+c_2\sum_{m=1}^{n-1}(1+\log_2 m)
=O(n\log n).$$

**Miért szoros a legrosszabb eset korlátja?** Különböző kulcsoknak $n!$ lehetséges bemeneti sorrendje van. Egy összehasonlításon alapuló rendezés döntési fájában egy összehasonlításnak ekkor két lehetséges kimenetele van. Egy $h$ magasságú bináris fa legfeljebb $2^h$ levelet tartalmazhat. Minden sorrendhez megfelelő rendező permutációt kell kiválasztani, tehát

$$2^h\ge n!,\qquad h\ge\log_2(n!)=\Omega(n\log n).$$

Az utolsó becsléshez elég figyelembe venni a faktoriális legalább $n/2$ nagyságú tényezőit. Az egyenletes eloszlású különböző kulcsoknál az átlagra is kapunk alsó korlátot. A $\lfloor\log_2(n!)\rfloor-1$ mélységig legfeljebb a sorrendek fele juthat levélig. A másik fele legalább ennyi összehasonlítást igényel.

**Mi történik azonos kulcsokkal?** A bemutatott `le` egyenlőség esetén azonnal leáll. Ha minden érték azonos, az építés és az összes kiemelés együtt $\Theta(n)$ idejű. Az előző alsó korlát a különböző kulcsok sorrendjeiből indult ki.

Az iteratív kupacrendezés segédtára $\Theta(1)$. A labor külön eltárolja a megjelenített lépéseket a visszalépéshez. A pillanatképek memóriaigénye a szemléltetés költsége, a rendezés önmagában ezek nélkül is fut.

### 14. Prioritási sor – melyik dokumentum következik?

A prioritási sor olyan absztrakt adatszerkezet, amelyből a legmagasabb rangú elem vehető ki. A bináris kupac ennek egyik megvalósítása. A sor belsejében nincs szükség minden elem teljes rendezésére.

| Művelet | Rendezetlen tömb | Bináris maximumkupac |
|---|---:|---:|
| Beszúrás, ha van hely | $\Theta(1)$ | $O(\log n)$ |
| Maximum megtekintése | $\Theta(n)$ | $\Theta(1)$ |
| Maximum kivétele | $\Theta(n)$ | $O(\log n)$ |
| Felépítés meglévő adatokból | másolással $\Theta(n)$ | alulról $\Theta(n)$ |

A rendezetlen tömb itt külön maximumindex nélkül működik. A kupacnál a legrosszabb eseti felső korlátokat tüntettük fel.

**Nyomtatási feladatok.** A nagyobb prioritásszám előnyt jelent. Azonos prioritásnál a kisebb érkezési sorszámot választjuk. Ezt külön be kell építeni az összehasonlításba, mert a kupac magától nem őrzi meg az egyenlő kulcsok sorrendjét.

```js
const sor = new TombKupac((x, y) =>
  x.prioritas > y.prioritas ||
  (x.prioritas === y.prioritas && x.sorszam < y.sorszam)
);
```

**4. kísérlet.** A [nyomtatólaborban](04-03-labor.html#printer) A prioritása 1, B és C prioritása 3. B korábban érkezett, ezért a sorrend B, C, A. Indítsd el B-t, majd vegyél fel egy D munkát 4-es prioritással. Most D, C, A következik.

Ha folyamatosan sürgős dokumentumok érkeznek, A korlátlan ideig várhat. Az egyik megoldás a régóta várakozó munkák rangjának növelése. Ha a kulcsok egymáshoz viszonyított sorrendje megváltozik, a kupacot is frissíteni kell.

### 15. Melyik algoritmust válasszuk?

| Tulajdonság | Buborék, korai kilépéssel | Iteratív kupacrendezés |
|---|---|---|
| Már rendezett, csupa azonos elem | $\Theta(n)$ | $\Theta(n)$ |
| Átlag, egyenletes véletlen permutáció | $\Theta(n^2)$ | $\Theta(n\log n)$ |
| Legrosszabb idő | $\Theta(n^2)$ | $\Theta(n\log n)$ |
| Segédtár | $\Theta(1)$ | $\Theta(1)$ |
| Stabil | igen | nem |

**1. Sok adatból csak a tíz legnagyobb kell.** Tartsunk fenn tízelemű minimumkupacot. A gyökér a megtartott elemek legkisebbike. Ha az új érték ennél nagyobb, lecseréljük a gyökeret, és lesüllyesztjük az új értéket. A többit elengedhetjük. Általánosan $2\le k\le n$ esetén $O(n\log k)$ idő és $O(k)$ tár elegendő. Rögzített tízes méretnél az idő lineáris.

**2. A legrövidebb út keresése.** Az [I.4.02. alfejezetben](../04-teruletek.md) Dijkstra algoritmusa mindig a legkisebb ideiglenes távolságot választotta. Most minimumkupacot érdemes használni. Javuló távolságnál új bejegyzést is beszúrhatunk. Kivételkor a már elavult, nagyobb értéket kihagyjuk. Így ugyanaz a csúcs többször szerepelhet a sorban.

**3. Reprodukálható mérés.** A mellékelt [JavaScript-fájl](04-03-algoritmusok.js) a kiegészítő anyagok mappájában Node.js segítségével indítható.

```sh
node 04-03-algoritmusok.js
```

A `4 1 3 2` mintán mindkét rendezés hat kulcs-összehasonlítást végez. A buborékrendezés négy, a kupacrendezés hat cserét hajt végre. Egy ilyen kis példa jól szemlélteti a műveleteket, de nem dönti el, hogyan nő a költség nagy bemeneteken.

[Labor](04-03-labor.html) · [I.4. fejezet](../04-teruletek.md) · [Tartalomjegyzék](../jegyzet.md)
