# I.4-02. Bonyolultságelmélet

### 1. Mennyi munkát ér egyetlen bit?

Az [I.4-01. részben](04-01-elmelet.md) megmutattuk, hogy egy gép eldönti, szabályos-e egy jegysorozat. Most két olyan programot hasonlítunk össze, amelyek minden bemeneten megállnak és ugyanazt a helyes választ adják. Az egyiknél egyetlen újabb bemeneti bit akár meg is kétszerezheti a vizsgálandó esetek számát.

Tegyük fel, hogy egy másodperc alatt egymillió lehetőséget tudunk kipróbálni. Egy $n$ kapcsolóból álló vezérlő minden kapcsolója kétállású. A teljes keresés $2^n$ beállítást jár be.

| Kapcsoló | Lehetőség | Teljes bejárás ideje |
|---:|---:|---:|
| 20 | 1 048 576 | 1,05 másodperc |
| 30 | 1 073 741 824 | 17,9 perc |
| 40 | 1 099 511 627 776 | 12,7 nap |
| 50 | 1 125 899 906 842 624 | 35,7 év |

Egy ezerszer gyorsabb gép ugyanannyi idő alatt még tíz további kapcsolót sem tud teljesen átvizsgálni, mert $2^{10}=1024$. Ezzel szemben négyzetes idő esetén az ezerszeres gyorsulás a bemenet méretét körülbelül $\sqrt{1000}\approx31{,}6$-szorosára engedi növelni.

**A döntő különbség.** Ezzel a teljes felsorolás költségét számoltuk ki. Annak bizonyításához, hogy maga a feladat ennyire nehéz, minden lehetséges megoldási módszert figyelembe kellene venni.

**Kísérlet.** Az [interaktív labor](04-02-labor.html) első csúszkáján növeld 30-ról 40-re a méretet. Melyik görbének megfelelő sáv nő tíz egységgel a logaritmikus skálán?

### 2. Mit mérünk, és mihez képest?

Egy algoritmus legrosszabb futásideje az azonos hosszúságú bemeneteken mért legnagyobb lépésszám. Tárigényként az egyszerre használt munkaterület maximumát számoljuk. Egy cellát akár milliószor felülírhatunk, attól még egyetlen cella marad.

$$T_A(n)=\max_{|x|=n}\{\text{az }A\text{ lépéseinek száma }x\text{-en}\}.$$

| Jelölés | Mit állít elég nagy $n$ esetén? |
|---|---|
| $T(n)=O(f(n))$ | $T(n)\le C f(n)$ valamely pozitív $C$-vel |
| $T(n)=\Omega(f(n))$ | $T(n)\ge c f(n)$ valamely pozitív $c$-vel |
| $T(n)=\Theta(f(n))$ | mindkét korlát teljesül |

Az előző rész párosító gépe $k$ párra $2k^2+2k+1$ lépést végzett. A teljes szó hossza $n=2k$, így a helyes szavakon a költség $n^2/2+n+1$. Ezzel szemben egy veremmel lineáris számú bemeneti lépés elég.

**A kódolás csapdája.** A buszjegy ára legyen $B$ egész pénzegység. Egy program minden összeget végigpróbál nullától $B$-ig. Ha $B=2^{30}$, az érték leírása 31 bit, a ciklus mégis több mint egymilliárdszor fut. Egy $b$ bites pozitív szám akár $2^b-1$ is lehet.

Az értékben polinomiális futásidőt ezért pszeudopolinomiálisnak nevezzük, ha a kódolt hosszban már nem polinomiális. Ez a különbség a hátizsákprobléma dinamikus programozásánál is előkerül.

### 3. P, NP és az ellenőrizhető tanú

A P osztályba azok az igen–nem kérdések tartoznak, amelyekre determinisztikus algoritmus a bemenet hosszában polinomiális időben válaszol. Például két megálló között létezik-e út? A kezdőpontból bejárjuk az elérhető megállókat, és megnézzük, köztük van-e a cél.

Változtassunk a kérdésen. Létezik-e olyan körút, amely minden megállót pontosan egyszer érint, majd visszatér a kiindulópontra? Ez a Hamilton-kör problémája. Ha valaki átad egy javasolt sorrendet, könnyen ellenőrizhetjük.

| Vizsgálat | A → C → B → D → A |
|---|---|
| Minden csúcs megvan? | A, B, C és D szerepel. |
| Van ismétlődés? | Csak a záró A ismétlődik. |
| Léteznek az élek? | AC, CB, BD és DA külön ellenőrzendő. |

Az NP osztályban minden igen példányhoz van polinomiális hosszúságú, polinomiális időben ellenőrizhető **tanú**. Egyetlen nem példányhoz sem fogadhat el tanút az ellenőrző.

$$x\in L\iff \exists y:\ |y|\le p(|x|)\ \land\ V(x,y)=1.$$

A P-beli feladatoknál az ellenőrző figyelmen kívül hagyhatja a tanút, és maga dönthet. Ezért $\mathrm P\subseteq\mathrm{NP}$. Az NP a nemdeterminisztikus polinomiális idő rövidítése. A P és NP egyenlősége [nyitott kérdés](https://www.claymath.org/millennium/p-vs-np/).

**Gondolatkísérlet.** Egy rossz útvonal csak az adott tanú hibáját bizonyítja. Annak igazolásához, hogy nincs megfelelő körút, minden jelöltet ki kell zárnunk, akár egyetlen általános érvvel.

### 4. SAT – amikor a feltételek ütköznek

Három kapcsoló, $x,y,z$ értéke igaz vagy hamis. A literál egy változó vagy annak tagadása. A klóz literálok közötti VAGY kapcsolat, a teljes formula a klózok ÉS kapcsolata. A SAT kérdése, hogy létezik-e a formulát igazzá tevő értékadás.

$$\begin{aligned}
C_1&=(x\lor y\lor z),\\
C_2&=(\neg x\lor y\lor\neg z),\\
C_3&=(x\lor\neg y\lor\neg z),\\
F&=C_1\land C_2\land C_3.
\end{aligned}$$

| $xyz$ | $C_1$ | $C_2$ | $C_3$ | $F$ |
|---|---:|---:|---:|---:|
| 000 | 0 | 1 | 1 | 0 |
| 001 | 1 | 1 | 1 | 1 |
| 011 | 1 | 1 | 0 | 0 |
| 101 | 1 | 0 | 1 | 0 |
| 111 | 1 | 1 | 1 | 1 |

**Kísérlet.** A labor második részében keresd meg a táblázatból hiányzó három sort. A 010, 100 és 110 értékelés mind kielégítő. Összesen öt megoldás van. A SAT eldöntéséhez már az első megtalált megoldás elegendő.

**Hogyan hagyhatunk ki ágakat?** Ha $x=1$ és $y=0$, a második klózban egyedül $\neg z$ teheti igazzá a feltételt. Így $z=0$ kényszerített. Ezt az egyszerű következtetést egységpropagációnak nevezzük. Nagy formulákon egyetlen döntés következtetések hosszú láncát indíthatja el.

A kielégíthetetlenség legegyszerűbb példája $x\land\neg x$. Mindkét érték kizárható. Általános formulákon sokkal nehezebb lehet rövid kizáró érvet találni.

### 5. Hogyan lesz egy formulából gráf?

Egy gráfban **klikknek** nevezünk egy csúcshalmazt, ha bármely két különböző eleme között van él. A CLIQUE döntési feladat bemenete egy gráf és egy $k$ szám. Található-e benne legalább $k$ csúcsú klikk?

Az előző formulából kilenc csúcsot készítünk. Minden literálelőfordulás külön csúcsot kap, ezért az első és a harmadik klózban szereplő $x$ két külön csúcs. Két csúcsot pontosan akkor kötünk össze, ha különböző klózokból származnak, és egyik sem a másik tagadása.

| Első választás | Második választás | Van él? |
|---|---|---|
| $x$ az első sorból | $y$ az elsőből | nincs, azonos klóz |
| $x$ az elsőből | $\neg x$ a másodikból | nincs, ellentmondás |
| $x$ az elsőből | $x$ a harmadikból | van, összeférnek |

**Formulából klikk.** Ha a formula igaz, minden klózból kiválasztunk egy igaz literált. Egymás tagadásai nem lehetnek egyszerre igazak. A kiválasztott csúcsok tehát páronként szomszédosak.

**Klikkből formula.** Három páronként szomszédos csúcs három különböző sorból érkezik. A kiválasztott literálokat egyszerre igazzá tehetjük, mert nincs közöttük ellentmondás. A többi változó tetszőleges értéket kaphat.

**Kísérlet.** Válaszd sorban a $z,\neg x,\neg y$ csúcsokat. A három él akkor is megmarad, ha minden változót nullára állítasz. A klikkhez illő tanú a 001. A gráf a lehetséges megoldásokat kódolja, a kapcsolók egy konkrét megoldási javaslatot mutatnak.

### 6. Miért elég egyetlen gyors algoritmus?

Az $A\le_p B$ jelölés azt jelenti, hogy van olyan polinomiális időben kiszámítható $f$ átalakítás, amelyre

$$x\in A\iff f(x)\in B.$$

Ha a $B$ feladatra van gyors algoritmusunk, először átalakítjuk az $A$ bemenetét, majd meghívjuk a $B$ algoritmusát. Az irány lényeges. Az $A$ feladat gyors megoldása önmagában még nem ad módszert $B$ összes lehetséges bemenetére.

A [3SAT és CLIQUE közötti redukcióban](https://hardness.mit.edu/drafts/2023-10-15.pdf#page=54) $m$ háromliterálos klózból $3m$ csúcs lesz, és $k=m$. Legfeljebb $\binom{3m}{2}$ csúcspárt kell ellenőrizni. A gráf polinomiális méretű, és a kétirányú bizonyítás tetszőleges számú klózra működik.

| Fogalom | Feltétel |
|---|---|
| NP-nehéz | Az NP minden feladata visszavezethető rá polinomiális időben. |
| NP-teljes | NP-nehéz, és maga is NP-beli. |

A Cook–Levin-tétel szerint a SAT NP-teljes. A háromliterálos 3SAT is NP-teljes. Az előző átalakítás bizonyítja a CLIQUE NP-nehézségét. Egy $k$ csúcsból álló tanúhoz elegendő ellenőrizni a csúcsok különbözőségét és az összes szükséges élt. Így a CLIQUE az NP-ben is benne van.

**Csapda.** Háromcsúcsú klikket minden csúcshármas kipróbálásával polinomiális időben találhatunk. A teljes redukcióban $k$ a bemenettel együtt nő. Az $n^k$ lépésszám ekkor már nem rögzített fokú polinom.

### 7. Újraszámolás vagy tárolás?

Egy teljes felsorolással működő SAT-megoldónak elég egy $n$ bites számláló az aktuális értékadás tárolásához. Kiértékeli a formulát, növeli a számlálót, és ugyanazt a tárterületet használja újra. Így exponenciálisan sok esetet vizsgálhat meg polinomiális munkaterületen.

A PSPACE az összes olyan döntési probléma osztálya, amely determinisztikus gépen polinomiális tárban eldönthető. Egy polinomiális idejű ellenőrzőhöz az összes megengedett hosszúságú tanút sorban előállíthatjuk. Ezzel megkapjuk a második tartalmazást is.

$$\mathrm P\subseteq\mathrm{NP}\subseteq\mathrm{PSPACE}.$$

**Egy kicsi döntési fa.** Válasszon az első játékos egy $x$ bitet. A második ezt látva válassza meg $y$-t. A második akkor nyer, ha $x=y$. Van-e biztos nyerő stratégiája?

$$\forall x\ \exists y:\ x=y.$$

Ha $x=0$, a válasz nulla, ha $x=1$, a válasz egy. Mindkét ág sikeres. A két ágat egymás után értékelhetjük ki, az elsőből csak az eredményt kell megőrizni. Ha megfordítjuk a kvantorokat, $\exists y\ \forall x:\ x=y$ hamis. Egy előre rögzített bit nem lehet mindkét értékkel azonos.

**Kapcsolat a következő oldallal.** Egy számítás köztes eredményeit gyakran újra előállíthatjuk ahelyett, hogy végig tárolnánk őket. Ez időbe kerülhet. A kutatási kérdés az, mekkora tármegtakarítás garantálható tetszőleges időkorlátos programnál.

### 8. Kutatási kitekintés – Ryan Williams eredménye

R. Ryan Williams 2025-ös [Simulating Time With Square-Root Space](https://arxiv.org/abs/2502.17779) című munkája determinisztikus, többszalagos Turing-gépeket vizsgál. Ha $t(n)\ge n$, akkor a $t(n)$ időben futó számítás szimulálható az alábbi munkatárkorláttal.

$$\mathrm{DTIME}(t)\subseteq
\mathrm{DSPACE}\!\left(O\!\left(\sqrt{t\log t}\right)\right).$$

A korábbi általános korlát $O(t/\log t)$ volt. A [labor harmadik kísérletében](04-02-labor.html) a két függvényt hasonlíthatod össze. A logaritmus alapja itt kettő.

| $t$ | $t/\log_2 t$ | $\sqrt{t\log_2 t}$ |
|---|---:|---:|
| $2^{20}$ | 52 429 | 4 579 |
| $2^{40}$ | 27 487 790 694 | 6 631 777 |

**A bizonyítás ötlete.** A szimulátor a futást blokkokra bontja. Egy blokkhoz szükség lehet korábban írt szalagrészekre. Ezek függőségeit faértékelési feladatokkal írja le. A fák implicit módon adottak, így nem kell előre felépíteni és tárolni az egész fát. Kulcsszerepet kap Cook és Mertz tárhatékony faértékelési módszere.

**Miért érdekes?** Helyettesítsünk be $t=n^{2-\varepsilon}$ értéket, ahol $0<\varepsilon<1$ rögzített. A tárkorlát $O(n^{1-\varepsilon/2}\sqrt{\log n})=o(n)$. A tárhierarchia segítségével ebből közel négyzetes időbeli alsó korlát adódik bizonyos lineáris tárban megoldható problémákra. A cikk [kiadói összefoglalója](https://dspace.mit.edu/entities/publication/e86e8aa5-c6b0-43d9-9b28-fb9cf9fe9c42) ezt a következményt is ismerteti.

A táblázat függvényértékeket mutat. A rejtett konstansok és a szimuláció futásideje miatt ebből konkrét programra nem számíthatunk garantált gyorsulást. A P és NP, valamint a P és PSPACE viszonya továbbra is nyitott.

[Labor](04-02-labor.html) · [I.4. fejezet](../04-teruletek.md) · [Tartalomjegyzék](../jegyzet.md)
