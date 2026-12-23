# I.4-04. Láncolt listák, vermek, sorok és rendezett halmazok

### 1. Mit nyerünk a rendezéssel?

Egy nyilvántartásban a 2, 4, 6, 8, 10, 12 és 14 azonosítók szerepelnek. Keressük a 10-est. Ha az első elemtől indulva mindig csak a következőt érjük el, öt kulcsot vizsgálunk meg. Ha közvetlenül elérjük a középsőt, a 8-as vizsgálata után az első négyet egyszerre kizárhatjuk.

A **rendezett halmaz** ebben a fejezetben különböző kulcsokból áll. Bármely kettőről eldönthető, melyik a kisebb, és a rendezés tranzitív. A tárolási módot a leggyakoribb műveletek alapján választjuk meg.

| Kérdés | Példa | Művelet |
|---|---|---|
| Van ilyen azonosító? | szerepel-e a 10? | tagság |
| Mi következik a 9 után? | 10 | szigorú rákövetkező |
| Melyik az első legalább 8? | 8 | alsó határ |
| Mi tartozik az 5–11 tartományba? | 6, 8, 10 | intervallumlekérdezés |

Az utolsó két kérdésnél akkor is van értelmes teendő, ha a megadott határérték nincs a halmazban. A verem és a sor más feladatot old meg. Ott az érkezési sorrend számít, és ismétlődő adatok is előfordulhatnak.

**Jelölés.** A tömbindexek nullától indulnak. A költségeket állandó idejű kulcs-összehasonlítással és gépi szó méretű címekkel elemezzük. A csomópont foglalását és felszabadítását az alapmodell egy-egy műveletnek tekinti.

[Interaktív labor](04-04-labor.html) · [C17-forráskód](04-04-adatszerkezetek.c) · [Előzmény – futási idő és kupac](04-03-rendezes.md)

### 2. A pointer és az egyszeresen láncolt lista

A tömbben az egymást követő elemek folytonos memóriaterületen találhatók. Láncolt listában a szomszédos csomópontok távol is lehetnek egymástól. A következő elem helyét minden csomópont külön tárolja.

```c
typedef struct Elem {
    int kulcs;
    struct Elem *kov;
} Elem;

Elem c = {8, NULL};
Elem b = {4, &c};
Elem a = {2, &b};
Elem *fej = &a;
```

![A fej a 40-es jelű csomópontra mutat, onnan a 12-es, majd a 71-es következik.](04-04-nodes.png)

A rajz szimbolikus címeket használ. A 40, 12 és 71 a csomópontok azonosítói, a tárolt kulcsok 2, 4 és 8. A fejmutató az első csomópont címét tartalmazza. Üres listánál `fej == NULL`.

| C-kifejezés | Jelentés | Érték a példában |
|---|---|---|
| `&a` | az a objektum címe | a fejben tárolt cím |
| `*fej` | a címzett objektum | maga az a csomópont |
| `fej->kulcs` | az első elem kulcsa | 2 |
| `fej->kov->kulcs` | a második elem kulcsa | 4 |

A `p->kulcs` rövidebb írásmódja a `(*p).kulcs` kifejezésnek. Csak élő objektumra mutató, érvényes pointeren érhetünk el mezőt. Az utolsó elem `kov` mezője `NULL`, azon keresztül további kulcs nem olvasható.

A fenti három objektum helyi változó. Ezeket nem szabad `free`-vel felszabadítani. A következő oldalon már dinamikusan foglalt csomópontokat használunk.

### 3. Beszúrás a lista elejére, közepére és végére

A `2 → 4 → 8` láncba szúrjuk be a 6-ot. Az új csomópont először a 8-asra mutasson. Ezután a 4-es következő mutatóját átállíthatjuk az új elemre. Ha a 8-as címét előbb felülírjuk, elveszíthetjük a lista végét.

A fej módosítása különlegesnek látszik, mert előtte nincs csomópont. A C-ben ezt egységesen kezelhetjük, ha a módosítandó mutató **címét** tartjuk nyilván.

```c
static Elem **hely(Elem **pp, int x) {
    while (*pp && (*pp)->kulcs < x)
        pp = &(*pp)->kov;
    return pp;
}

static bool beszur(Elem **fej, int x) {
    Elem **pp = hely(fej, x);
    if (*pp && (*pp)->kulcs == x) return false;
    *pp = uj(x, *pp);
    return true;
}
```

A `beszur(&fej, 6)` hívásnál a `pp` kezdetben a fejmutatót címzi. A ciklusban előbb a 2-es, majd a 4-es `kov` mezőjének címére lép. Ekkor `*pp` már a 8-as csomópontra mutat. Az `uj` segédfüggvény dinamikusan lefoglalja a 6-os csomópontot, beállítja a következő címet, és visszaadja az új pointert.

**1. kísérlet.** A [listalaborban](04-04-labor.html#list) szúrd be a 6-ot, majd az 1-et és a 9-et. Figyeld meg, mikor változik a fej, és mikor lesz az új elem következő címe `NULL`. A második 6-ost a halmaz visszautasítja.

A hely megkeresése legrosszabb esetben $\Theta(n)$. Ismert beillesztési ponton már csak állandó számú mutatóművelet szükséges.

### 4. Törlés, bejárás és kétirányú láncolás

Törléskor előbb ki kell kapcsolni a kiválasztott csomópontot a láncból. A mutatóját addig őrizzük meg, amíg a foglalt memóriát fel nem szabadítottuk.

```c
static bool torol(Elem **fej, int x) {
    Elem **pp = hely(fej, x);
    Elem *p = *pp;
    if (!p || p->kulcs != x) return false;
    *pp = p->kov;
    free(p);
    return true;
}
```

Ha a lista `2 → 4 → 6 → 8`, akkor a 4 törlésekor a 2-es `kov` mezője közvetlenül a 6-osra mutat. Az első elem törlése a fejmutatót írja át. Az egyetlen csomópont eltávolítása után a fej `NULL`.

**Miért ebben a sorrendben?** A `free(p)` után a `p->kov` mező olvasása már nem megengedett. Más változóban is maradhat a felszabadított címre mutató érvénytelen hivatkozás. Ezt lógó mutatónak nevezzük.

**Bejárás** során a fejet változatlanul hagyjuk, és egy külön mutatót léptetünk.

```c
for (Elem *p = fej; p != NULL; p = p->kov)
    printf("%d ", p->kulcs);
```

**Kétszeresen láncolt listában** minden elem a megelőző csúcsra is mutat. Ha egy belső `p` elem címe ismert, a két kapcsolat a `p->elozo->kov = p->kov` és a `p->kov->elozo = p->elozo` értékadásokkal javítható. A két szélen a fej vagy a végmutató is módosulhat.

Az új mező csomópontonként egy mutatónyi többlet. Cserébe visszafelé is haladhatunk, és ismert csúcs törléséhez nem kell az elődjét a fejtől kezdve keresni.

### 5. Verem tömbbel és láncolt listával

A **verem** LIFO-elvet követ. Az utoljára betett elem kerül ki először. A `push` új elemet helyez a tetőre, a `pop` eltávolítja a tetőt, a `peek` csak megtekinti azt.

| Művelet | Tömb az aljától | Lánc a tetőtől | Kiadott elem |
|---|---|---|---|
| push(2) | 2 | 2 | – |
| push(4) | 2, 4 | 4 → 2 | – |
| push(6) | 2, 4, 6 | 6 → 4 → 2 | – |
| pop() | 2, 4 | 4 → 2 | 6 |

A tömbös megoldásban `n` az elemszám. Ha a verem nem üres, a tető indexe `n-1`. Az alábbi rövid részletek előtt már ellenőriztük, hogy van hely, illetve van kivehető elem.

```c
v->a[v->n++] = x;       // betesz a regi n indexre
*out = v->a[--v->n];    // elobb csokkent, majd olvas
```

A láncolt változatban a fej a tető. A betétel új csomópontot hoz létre, amelynek következő mutatója a korábbi fej. Kivételkor a régi fej értékét és következő címét még a felszabadítás előtt olvassuk ki.

```c
static bool pop(Elem **v, int *out) {
    Elem *p = *v;
    if (!p) return false;
    *out = p->kulcs;
    *v = p->kov;
    free(p);
    return true;
}
```

A logikai visszatérési érték külön jelzi a sikert. Így a 0 és a −1 is szabályos adat maradhat. Rögzített kapacitású tömbbel és lánccal a két alapművelet a modellben $\Theta(1)$.

### 6. Sor láncolt listával

A közönséges **sor** FIFO-elven működik. A legrégebben érkezett, még várakozó elem következik. Ez különbözik a [prioritási sortól](04-03-rendezes.md), ahol egy később érkező, sürgősebb munka előre kerülhet.

A láncolt sor elején veszünk ki és a végén szúrunk be. Mindkét vég címét eltároljuk. Ha csak a fej lenne meg, a végére történő beszúráshoz be kellene járni a listát.

```c
typedef struct { Elem *elso, *utolso; } Sor;

static void betesz(Sor *s, int x) {
    Elem *p = uj(x, NULL);
    if (s->utolso) s->utolso->kov = p;
    else s->elso = p;
    s->utolso = p;
}

static bool kivesz(Sor *s, int *out) {
    if (!pop(&s->elso, out)) return false;
    if (!s->elso) s->utolso = NULL;
    return true;
}
```

**Három ellenőrzendő állapot**

- Üres sorban mindkét mutató `NULL`.
- Egyetlen elemnél az első és az utolsó ugyanarra az objektumra mutat.
- Nem üres sorban az utolsó csomópont `kov` mezője `NULL`.

Az utolsó elem kivétele után mindkét végmutatót rendezni kell. Ha az `utolso` mezőben a felszabadított cím marad, a következő beszúrás érvénytelen helyre próbál írni.

**Próba.** Tedd sorba a 2, 4 és 6 értéket. Három kivétel után a 2, 4, 6 sorrendet kapod. Egy újabb kivétel sikertelen, de ezután a 8 betétele ismét működik. A mellékelt C-program ezt az üresből újra nem üresbe vezető átmenetet is ellenőrzi.

### 7. Sor tömbbel – a körkörös puffer

Ha minden kivételnél balra tolnánk a többi elemet, egyetlen kivétel $\Theta(n)$ munkába is kerülhetne. Ehelyett elég feljegyezni, melyik indexen kezdődik a sor. A tömb utolsó helye után ismét a nulladik következik.

Legyen a kapacitás $K=4$, a fej indexe $f$, az elemszám $n$. A következő beszúrás helye, feltéve, hogy $n<K$,

$$i=(f+n)\bmod K.$$

**2. kísérlet.** A [sor és verem laborjában](04-04-labor.html#store) tedd be az 1, 2, 3, 4 értékeket, majd vegyél ki kettőt. A fej indexe 2 lesz. Az 5 a $(2+2)\bmod4=0$ helyre, a 6 az 1-es indexre kerül.

![A tömbben 5, 6, 3, 4 látható, miközben a kiadási sorrend 3, 4, 5, 6.](04-04-storage.png)

```c
if (s->n == KAP) return false;
s->a[(s->fej + s->n) % KAP] = x;
s->n++;
```

Kivételnél először ellenőrizzük, hogy `s->n` pozitív-e, majd kiolvassuk az `s->a[s->fej]` értéket. A fejet `(s->fej + 1) % KAP` értékre állítjuk, az elemszámot pedig csökkentjük.

Az üres és a tele sorban is ugyanaz lehet a fej és a következőnek számolt beírási index. Az elemszám különbözteti meg a két esetet. Így mind a négy cellát felhasználhatjuk. A labor a két ábrázolás összevetéséhez a láncba is csak a tömb által elfogadott elemeket teszi be.

### 8. Logaritmikus keresés rendezett tömbben

A keresett $x$ kulcshoz először azt a legkisebb $i$ indexet keressük, amelyre $a[i]\ge x$. Ha ilyen nincs, a tömb hosszát kapjuk. Ez az alsó határ, angolul *lower bound*. A tagság külön tesztelhető az `i < n && a[i] == x` feltétellel.

```c
static size_t also(const int *a, size_t n, int x) {
    size_t bal = 0, jobb = n;
    while (bal < jobb) {
        size_t m = bal + (jobb - bal) / 2;
        if (a[m] < x) bal = m + 1;
        else jobb = m;
    }
    return bal;
}
```

A `[bal, jobb)` intervallum balról zárt és jobbról nyílt. A `bal` előtti elemek biztosan kisebbek a célnál. A `jobb` indextől kezdve minden létező elem legalább akkora. A középső indexet különbségből számítjuk, így elkerüljük a határok összeadásakor fellépő túlcsordulást.

| Keresett érték 10 | Középindex | Kulcs | Új intervallum |
|---|---:|---:|---|
| [0, 7) | 3 | 8 | [4, 7) |
| [4, 7) | 5 | 12 | [4, 5) |
| [4, 5) | 4 | 10 | [4, 4) |

A válasz 4. A 9 keresése ugyanezt az indexet adná, de az egyezésvizsgálat hamis lenne. A 9-et éppen a 10 elé lehetne beszúrni.

Minden lépés legalább felére csökkenti a még vizsgálandó tartomány hosszát. A ciklus legfeljebb $\lceil\log_2(n+1)\rceil$ kulcsvizsgálatot végez. Az iteratív megoldás segédtára $\Theta(1)$. A beszúráshoz ezt követően akár az összes elemet el kell tolni.

### 9. Miért kevés önmagában a rendezettség?

Rendezett listán a 9 keresésekor a 10-esnél megállhatunk. A későbbi elemek mind nagyobbak. Ha viszont a cél 15, a hetedik csomópontig végig kell mennünk.

Próbáljunk ugyanazon a listán bináris keresést végezni. A középső, 8-as elemhez először három kapcsolaton kell áthaladni. A tömbnél az indexből közvetlenül elérhető cím a láncolt listából hiányzik.

| Művelet | Rendezett tömb | Rendezett, egyszeresen láncolt lista |
|---|---|---|
| Adott index elérése | $\Theta(1)$ | legrosszabb esetben $\Theta(n)$ |
| Tagság legrosszabb időigénye | $\Theta(\log n)$ felezéssel | $\Theta(n)$ |
| Beszúrás ismert helyen | akár $\Theta(n)$ | $\Theta(1)$ ismert előddel |

Ha a felezéshez minden alkalommal a megmaradt rész elejétől lépkedünk, a középpontok elérése összesen nagyságrendileg

$$\frac n2+\frac n4+\frac n8+\ldots < n$$

lépést igényelhet a véges összegben. Már az első középpont elérése lineáris. A kulcs-összehasonlítások száma lehet logaritmikus, miközben a mutatók követése miatt a teljes idő lineáris marad.

**3. kísérlet.** A [keresési laborban](04-04-labor.html#search) keresd meg a 14-et először listán, majd felezéssel. A listán hét kulcsot érintünk. A tömbben a 8, 12, 14 sorozat után megvan az alsó határ.

**Tervezési kérdés.** Mi volna, ha bizonyos csomópontokból több elemet is átugorhatnánk? Ezt az ötletet valósítja meg az ugrólista.

### 10. Ugrólista – ritkább szintek, hosszabb ugrások

Az ugrólista (*skip list*) legalsó szintje a teljes rendezett lista. A magasabb szinteken csak néhány csomópont jelenik meg. A csomópont minden elért szinthez külön következő mutatót tárol. A fejelem minden szintről indít keresést.

![Az alsó szinten minden páros kulcs szerepel. A középsőn 4, 8 és 12, a felsőn csak 8.](04-04-levels.png)

**4. kísérlet.** A [mintában](04-04-labor.html#skip) keresd a 10-est. A felső szinten a 8 még kisebb, ezért jobbra lépünk. Ott már nincs következő csúcs, így leereszkedünk. A középső szint 12-es eleme túl nagy. Ismét lejjebb lépünk. A legalsó szinten a 8 után a 10 következik.

**Beszúrás.** Keresés közben minden szinten megjegyezzük az utolsó, új kulcsnál kisebb csomópontot. Ha például a 9-est két szinten kell beilleszteni, akkor alul a 8 és a 10, középen a 8 és a 12 közé kerül. Törléskor csak az érintett szinteken kapcsoljuk ki a csúcsot.

**Mennyi tárat igényel?** Minden elem indul egy szinttel. Minden sikeres, független, fele valószínűségű pénzfeldobás újabb szintet ad. Egy csomópont várható mutatószáma a korlátlan modellben

$$1+\tfrac12+\tfrac14+\ldots=2.$$

Így a várható tárigény lineáris. A szinteken felfelé haladva az elemek várható száma feleződik. A keresési utat visszafelé nézve szintenként átlagosan állandó számú lépés kell a következő magasabb toronyig. Elegendő szinttel a keresés, beszúrás és törlés várható ideje $O(\log n)$, a keresés legrosszabb esetben lineáris.

A labor négy, a C-példa tizenkét szintet enged. Rögzített szintkorlát mellett tetszőlegesen nagy bemenetre már nem érvényes a logaritmikus garancia.

### 11. Bináris keresőfa és a fa magassága

Minden csomópont bal részfájában kizárólag kisebb, jobb részfájában kizárólag nagyobb kulcsok vannak. Ez a teljes részfára vonatkozik. A gyökér kiválasztása és a beszúrás sorrendje meghatározhatja a keresési út hosszát.

![Keresés a 8 gyökerű fában. A 10-hez a 8 és 12 kulcsokon át vezet az út.](04-04-chart.png)

A `8, 4, 12, 2, 6, 10, 14` beszúrási sorrend a fenti fát eredményezi. A 10 nagyobb 8-nál, így jobbra lépünk. Kisebb 12-nél, tehát balra fordulunk. A harmadik csúcson egyezést találunk. A 9 keresése innen még a bal oldali üres kapcsolatig folytatódna.

```c
static Fa **fa_hely(Fa **pp, int x) {
    while (*pp && (*pp)->kulcs != x)
        pp = x < (*pp)->kulcs
           ? &(*pp)->bal : &(*pp)->jobb;
    return pp;
}
```

A visszakapott cím vagy a keresett csúcsra mutató mezőt, vagy egy üres mutatóhelyet jelöl. Ide illeszthető az új levél. A keresés költsége $O(h+1)$, ahol $h$ az élekben mért magasság.

**Ellenpróba.** Kapcsold be a növekvően épített fát a laborban. Minden új kulcs a jobb szélre kerül. A 14 kereséséhez hét vizsgálat kell három helyett. A keresőfa önmagában nem garantál logaritmikus időt.

### 12. Törlés a keresőfából és kiegyensúlyozás

**Levél.** Ha a 2-est töröljük az előző fából, a 4-es bal mutatója üres lesz. **Egy gyermek.** Ha ezután a 4-est is töröljük, a 8-as bal mutatóját közvetlenül a 6-osra állítjuk.

**Két gyermek.** Induljunk újra az eredeti fából, és töröljük a 8-as gyökeret. A jobb részfa legkisebb kulcsa 10. Ez a 8 közvetlen rákövetkezője a rendezett sorrendben. A gyökérbe másoljuk a 10-et, majd eltávolítjuk a 10 eredeti csomópontját. Ennek már nem lehet bal gyermeke, hiszen akkor volna nála kisebb kulcs a jobb részfában.

**Mi őrzi meg a kis magasságot?** Az AVL-fa minden csúcson legfeljebb egy egységnyi különbséget enged meg a két részfa magassága között. A legkevesebb csúcsot tartalmazó $h$ magasságú AVL-fa méretére

$$N(-1)=0,\quad N(0)=1,\quad
N(h)=1+N(h-1)+N(h-2).$$

A minimális méretek 1, 2, 4, 7, 12, 20. A sorozat legalább két szintenként megduplázódik, ezért a magasság $O(\log n)$.

**Forgatás kézzel.** Szúrjuk be a 2, 4, 6 kulcsokat. A 2-esnek jobb gyermeke a 4, annak jobb gyermeke a 6. A 2-es körüli balra forgatás után a 4 kerül felülre, balra a 2, jobbra a 6. A bal részfa, gyökér, jobb részfa sorrendű bejárás mindkét esetben 2, 4, 6.

A mellékelt C-kód a közönséges keresőfát valósítja meg. Ezen jól látható a beszúrási sorrend hatása. Az AVL-fa és a piros-fekete fa kiegyensúlyozási szabályokkal biztosítja a logaritmikus magasságot.

### 13. Melyik szerkezet illik a feladathoz?

A táblázat egy kulcs szerinti teljes műveletet mér. Beszúrásnál és törlésnél a hely megkeresése is része a költségnek. Az ugrólistánál a szintek száma a feladathoz igazodik.

| Rendezett halmaz | Keresés | Beszúrás, törlés | Megjegyzés |
|---|---|---|---|
| Tömb | $O(\log n)$ | $O(n)$ | elemek eltolása |
| Láncolt lista | $O(n)$ | $O(n)$ | ismert elődnél gyors átkötés |
| Ugrólista | várható $O(\log n)$ | várható $O(\log n)$ | véletlen szintek |
| Egyszerű keresőfa | $O(h+1)$ | $O(h+1)$ | akár lánccá nyúlhat |
| AVL-fa | $O(\log n)$ | $O(\log n)$ | legrosszabb esetben is |

**Feladat 1.** Egy címtárat éjszakánként egyszer építenek újra. Napközben egymillió különböző kulcson keresnek. A rendezett tömb jó kiindulás. Mivel $2^{19}<10^6<2^{20}$, az alsó határ kereséséhez legfeljebb húsz cikluslépés kell, utána külön ellenőrizhető az egyezés.

**Feladat 2.** Egy szerkesztőben a legutóbbi műveletet kell visszavonni. A verem tetejére kerül az új művelet. Visszavonáskor a kivett műveletet egy második, ismétlést szolgáló verembe tehetjük. Új módosításkor rendszerint töröljük az ismétlési ágat.

**Feladat 3.** A szerver a beérkezés sorrendjében dolgozik, a váróterületen négy hely van. A körkörös sor alkalmas a sorrend tartására. Külön dönteni kell arról, hogy telítettségkor várakoztatunk, elutasítunk vagy felülírunk. A mellékelt program elutasítja az új elemet.

### 14. C17-műhely és ellenőrző feladatok

A [04-04-adatszerkezetek.c](04-04-adatszerkezetek.c) egyetlen önálló forrásfájl. A rövid kódrészletekhez szükséges típusokat, segédfüggvényeket és a teszteket is tartalmazza. A memóriafoglalás sikertelenségekor a mintaprogram hibaüzenettel leáll.

**GCC-vel, a kiegészítő anyagok mappájában**

```sh
gcc -std=c17 -Wall -Wextra 04-04-adatszerkezetek.c -o teszt
./teszt
```

**Windows alatt, Visual Studio Developer Command Promptban**

```text
cl /std:c17 /utf-8 /W4 04-04-adatszerkezetek.c
04-04-adatszerkezetek.exe
```

A verem tesztjének kimenete `4 3 2 1`, a soré `1 2 3 4 5 6 7 8`. A halmazteszt ellenőrzi az ismételt beszúrás elutasítását, a hiányzó kulcs törlését, a legkisebb és legnagyobb `int` értéket, valamint a teljes kiürítést.

**Önálló módosítás.** Készíts olyan függvényt, amely bejárja az ugrólista alsó szintjét, és kiírja a zárt $[4,10]$ intervallumba eső kulcsokat. Az első jelöltet a már létező `keres` függvény adja.

```c
Torony *p = keres(fej, 4, NULL);
while (p && p->kulcs <= 10) {
    printf("%d ", p->kulcs);
    p = p->kov[0];
}
```

A részletet a törléseket végző ciklus elé illeszd. Az elvárt eredmény `4 6 8 10`. Ha $k$ elemet írunk ki, megfelelően méretezett ugrólistán a várható költség $O(\log n+k)$. A kimenet előállítása önmagában legalább $k$ elem feldolgozását igényli.

[Interaktív labor](04-04-labor.html) · [I.4. fejezet](../04-teruletek.md) · [Tartalomjegyzék](../jegyzet.md)
