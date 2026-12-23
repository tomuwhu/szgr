# I.5-02. A megállási probléma és az eldönthetőség

### 1. Mikor állíthatjuk le a programot?

Két program fut egy gépen. Mindkettő egyetlen számot tárol, és egyik sem írt még ki semmit. Tíz lépés után a kezelő azt kérdezi, érdemes-e tovább várni. Nézzük meg a két programot természetes számokon, túlcsordulás nélkül.

```text
A:  x ← 12                  B:  x ← 12
    amíg x > 0:                 amíg x > 0:
        x ← x − 1                   x ← x + 1
    írd ki: kész                írd ki: kész
```

| Elvégzett cikluslépések | A értéke | B értéke |
|---:|---:|---:|
| 0 | 12 | 12 |
| 1 | 11 | 13 |
| 10 | 2 | 22 |
| 12 | 0 | 24 |

Az A program két további cikluslépés után kilép. A B programra a $k$-adik lépés után $x=12+k$, így a ciklusfeltétel mindig igaz. Mindkét választ meg tudtuk indokolni anélkül, hogy végigvártuk volna a futást.

**A nagyobb kérdés.** Írható-e olyan elemzőprogram, amelynek átadhatunk tetszőleges programot és hozzá egy bemenetet, és az elemző minden esetben véges idő alatt helyesen eldönti, befejeződik-e a futás?

Az [I.5-01. részben](05-01-kiszamithatosag.md) a programokat saját sorszámukon vizsgáltuk. Most a program és a bemenet egymástól függetlenül választható. A megállás mellett az elfogadást, a kiírást és két program viselkedésének azonosságát is megvizsgáljuk.

**1. kísérlet.** A [megállási laborban](05-02-labor.html) válaszd a csökkentést, és kérj tíz lépést. A megfigyelés eredményét hasonlítsd össze a lenyitható matematikai indoklással.

### 2. Eldöntő, felismerő és a válasz hiánya

Egy **döntési probléma** minden megengedett bemenethez igen vagy nem választ rendel. Az igen példányok halmaza egy $L$ nyelv. A bemeneteket véges szavakkal kódoljuk, a hibás kódokat egyezmény szerint elutasítjuk.

Egy $M$ gép **eldönti** az $L$ nyelvet, ha minden bemeneten megáll, és pontosan az $L$ szavait fogadja el. Egy **felismerőnek** az igen esetekben véges idő alatt el kell fogadnia a bemenetet. A nem esetekben elutasíthat vagy örökké futhat.

| A bemenet | Eldöntő | Felismerő |
|---|---|---|
| $w\in L$ | megáll és elfogad | megáll és elfogad |
| $w\notin L$ | megáll és elutasít | elutasít vagy nem áll meg |

A felismerhető nyelvet félig eldönthetőnek is nevezzük. Az elnevezés a két válasz közötti aszimmetriára utal. A gép a pozitív állításra mindig képes véges idő alatt bizonyítékot adni.

**Példa.** A „van-e 1-es a bemeneti bitsorban?” kérdésre eldöntőt kapunk, ha az első egyesnél elfogadunk, a szó végén pedig elutasítunk. Ha a szó végén szándékosan végtelen ciklusba lépünk, ugyanezt a nyelvet továbbra is felismerjük.

Egy rosszul megírt program tehát örökké futhat akkor is, ha a feladata eldönthető. Egy probléma eldönthetetlenségéhez azt kell bizonyítani, hogy **egyetlen lehetséges algoritmus sem** teljesítheti egyszerre a helyesség és a minden bemenetre garantált megállás követelményét.

**Ellenőrzés.** A felismerő tíz perc után még fut. Következik-e ebből, hogy a bemenet kívül esik a nyelven? Nem. Elképzelhető, hogy a következő lépésben elfogad.

### 3. A HALT nyelv pontos definíciója

Rögzítsünk egy általános, determinisztikus számítási modellt, például az [I.4-01. rész Turing-gépeit](../04-kiegészítő-anyagok/04-01-elmelet.md). A program és a bemenet véges leírása egyértelműen szétválasztható párrá kódolható. A $\langle P,x\rangle$ jelölés ezt a kódot jelenti.

$$\mathrm{HALT}=\{\langle P,x\rangle\mid P\text{ megáll az }x\text{ bemeneten}\}.$$

A megállás tényét vizsgáljuk. Elfogadó és elutasító végállapotban egyaránt véget ér a futás. A válasz minőségéről külön kérdést kell feltennünk.

| $P$ viselkedése $x$-en | Megáll? | Elfogad? |
|---|---|---|
| öt lépés után elfogad | igen | igen |
| két lépés után elutasít | igen | nem |
| örökké jobbra lép | nem | nem |

**A HALT felismerhető.** Egy univerzális szimulátor lépésről lépésre elő tudja állítani a kódolt gép következő konfigurációját. A konfigurációhoz hozzátartozik a vezérlő állapota, a szalag tartalma és a fej helye.

```text
Felismerő(P, x):
    C ← P kezdőkonfigurációja x bemenettel
    amíg C nem végállapotú:
        C ← a C utáni konfiguráció
    fogadd el a párt
```

Ha $P$ elutasítja $x$-et, a szimulátor **elfogadja** a párt, mert éppen arra kapott bizonyítékot, hogy a vizsgált gép megállt. Ha $P$ örökké fut, a szimulátor is örökké fut.

Ebből elsőként csak az következik, hogy ez a konkrét szimuláció nem eldöntő. Talán egy ügyesebb elemző megoldhatná a feladatot a program szövegéből? A következő bizonyítás ezt a lehetőséget is vizsgálja.

### 4. A megállási probléma eldönthetetlensége

**Tétel.** Nem létezik olyan $H$ algoritmus, amely minden $\langle P,x\rangle$ bemeneten megáll, és pontosan akkor ad 1-et, ha $P(x)$ megáll.

**1. Tegyük fel, hogy mégis létezik.** A feltételezett $H$ belső működéséről semmit sem kötünk ki. Használhat szimulációt, matematikai bizonyítást vagy bármilyen más algoritmikus módszert.

**2. Építsünk egy programot a válasza köré.** Az $e$ változó egy program kódja. A $H(e,e)$ hívás első argumentuma az elemzendő programot jelöli, a második ugyanazt a jelsorozatot adja át adatként.

```text
D(e):
    ha H(e,e) = 1:
        ismételj örökké
    különben:
        állj meg
```

**3. Legyen $d$ a most elkészített $D$ kódja.** Ha $H$ valóban program, a fenti néhány sorral együtt a $D$ program is kódolható. Adjuk át neki kívülről a $d$ kódot. Ehhez a programnak nem kell saját forráskódját előállítania.

| $H(d,d)$ | A jóslat jelentése | A $D(d)$ tényleges viselkedése |
|---|---|---|
| 1 | megáll | örökké ismétel |
| 0 | örökké fut | megáll |

Mindkét válasz hibás. Ha $H$ maga sem tér vissza, akkor már a minden bemenetre előírt megállást megsérti. A feltételezett eldöntő tehát nem létezhet.

**2. kísérlet.** A laborban próbáld ki mindkét jóslatot. A két gomb két feltételezés következményét mutatja. A bizonyításban a jóslat megfordítása a lényeg, az önmagunknak átadott programkód önmagában még nem okozna ellentmondást.

### 5. Miért nem ismerhető fel az örök futás?

A HALT komplementere azokat a párokat tartalmazza, amelyekre a program örökké fut. Ezen az oldalon a helyesen kódolt párok körében vesszük a komplementert.

**Tétel.** Egy nyelv pontosan akkor eldönthető, ha a nyelv és a komplementere is felismerhető.

Az egyik irány egyszerű. Ha van eldöntőnk, használhatjuk felismerőként, majd a két végső választ felcserélve a komplementerhez is kapunk felismerőt.

A másik irányban legyen $R_1$ az $L$ felismerője és $R_0$ a komplementeré. Mindkettőt ugyanazon a $w$ bemeneten indítjuk el. Külön tároljuk a konfigurációikat.

```text
ismételd:
    ha R₁ elfogadott: válaszolj igennel
    ha R₀ elfogadott: válaszolj nemmel
    léptesd R₁-et, ha még fut
    léptesd R₀-t, ha még fut
```

Minden szó pontosan az egyik halmazba tartozik, ezért a megfelelő felismerő véges sok saját lépés után elfogad. A felváltva történő léptetés garantálja, hogy ezt a lépésszámot el is éri. Egy elutasítással megállt ágat félretehetünk.

**Alkalmazás.** A HALT felismerőjét már megírtuk. Ha az örök futásnak is lenne általános felismerője, a kettő együtt eldöntené a HALT problémát. Ez ellentmond a bizonyított tételnek.

$$\mathrm{HALT}\text{ felismerhető},\qquad
\overline{\mathrm{HALT}}\text{ nem felismerhető}.$$

Egyes végtelen futásokat természetesen felismerhetünk. Ha a teljes konfiguráció megismétlődik egy determinisztikus gépen, a köztes lépések újra és újra lejátszódnak. A folyamatosan növekvő számlálónál azonban egyetlen érték sem ismétlődik.

### 6. Mikor dönthető el mégis a megállás?

**Időkorlátos változat.** Adott $P$, $x$ és egy természetes $t$ szám. Megáll-e $P(x)$ legfeljebb $t$ lépés alatt? Vizsgáljuk meg a kezdőállapotot, majd legfeljebb $t$ átmenetet. Ha egyik ellenőrzéskor sem állt meg, a korlátos kérdésre a helyes válasz nem. A korlátlan kérdés nyitva maradhat.

**Véges konfigurációtér.** Tegyük fel, hogy egy determinisztikus gépnek négy futó állapota van, nincs más memóriája, és nem kap új bemenetet. A következő állapotot az aktuális betű teljesen meghatározza.

| Állapot | I. gép következő állapota | II. gép következő állapota |
|---|---|---|
| A | B | B |
| B | C | C |
| C | D | D |
| D | B | STOP |

Az első útja A → B → C → D → B. A második B után ugyanaz következik, mint az első után, mert minden adat megegyezik. A másik gép a negyedik átmenettel megáll.

**3. kísérlet.** A laborban módosítsd a C utáni állapotot A-ra. A D állapot elérhetetlenné válik. Most mindegy, mit írunk a D sorába. Állítsd C utódját STOP-ra is, és figyeld meg a lépésszámot.

Általánosan $N$ lehetséges futó konfiguráció mellett legfeljebb $N$ átmenet után megállást vagy ismétlést látunk. Az induló konfigurációval együtt ekkor már $N+1$ megfigyelésünk van.

**Gyakori tévedés.** Egy Turing-gép vezérlőjének lehet négy állapota, miközben a teljes konfigurációk száma végtelen. A fej másik cellán állhat, és a szalag is változhat. Az önmagában ismétlődő utasításszám tehát kevés.

### 7. Visszavezetés – kiírja-e valaha a 42-t?

Egy fejlesztő olyan ellenőrző eszközt kínál, amely bármely programról és bemenetről eldönti, megjelenik-e valaha a kimenetén a 42 szám. Az eszköz akkor is véges idő alatt válaszolna, ha a vizsgált program örökké futna.

Mutassuk meg, hogyan tudnánk ezzel eldönteni a HALT problémát. Kapunk egy tetszőleges $\langle P,x\rangle$ párt. Elkészítünk egy új $Q$ programot, amelynek szövegébe beépítjük $P$ és $x$ kódját.

```text
Q(y):
    hagyd figyelmen kívül y értékét
    szimuláld P-t az x bemeneten
    a szimulált program kimenetét ne továbbítsd
    ha a szimuláció befejeződött:
        írd ki a 42 számot
        állj meg
```

A szimuláció belső kimenetének elrejtése fontos. A vizsgált $P$ akár rögtön kiírhatna 42-t, majd örökké futhatna. A külső világ csak $Q$ saját kiírását láthatja.

| $P(x)$ | $Q$ eljut a saját kiírásáig? |
|---|---|
| megáll, bármilyen eredménnyel | igen |
| örökké fut | nem |

$$\langle P,x\rangle\in\mathrm{HALT}
\iff \langle Q,0\rangle\in\mathrm{PRINT}_{42}.$$

Az átalakítás véges szöveget készít. A $P(x)$ futás végét csak a létrehozott $Q$ várja meg. Ha már az átalakítás is megvárná, a visszavezetés nem lenne teljes algoritmus.

**4. kísérlet.** Válts a nullával és az eggyel visszatérő belső program között. A külső kiírás azonos. Ezután válaszd az ismétlődő állapotot, és próbálj másik $y$ bemenetet adni.

### 8. További eldönthetetlen problémák

Az $A\le_m B$ jelölés azt fejezi ki, hogy van egy minden bemeneten megálló, kiszámítható $f$ átalakítás, amelyre $w\in A$ pontosan akkor igaz, ha $f(w)\in B$. Ha $B$ eldönthető volna, az átalakítás után meghívhatnánk az eldöntőjét, és ezzel $A$-t is eldöntenénk.

A [bonyolultságelméleti részben](../04-kiegészítő-anyagok/04-02-bonyolultsag.md) polinomiális időt is előírtunk az átalakításra. Az eldönthetetlenség bizonyításához itt elegendő a teljes kiszámíthatóság.

**Elfogadás.** Elfogadja-e $M$ a $w$ szót? A HALT egy példányából építsünk gépet, amely bármilyen bemeneten szimulálja $P(x)$-et, majd annak bármely megállásakor elfogad. Az új gép pontosan akkor fogadja el az üres szót, ha $P(x)$ megáll.

**Üresség.** Létezik-e egyáltalán olyan szó, amelyet az új gép elfogad? Megálláskor minden szót elfogad, végtelen futáskor egyet sem. Így a nemüresség eldöntője megoldaná a HALT problémát. Az üresség eldöntője is elég lenne, hiszen a válaszát megfordíthatnánk.

**Ekvivalencia.** Ugyanazt a nyelvet fogadja-e el két gép? Hasonlítsuk az előző gépet egy olyanhoz, amely minden szót azonnal elutasít. Pontosan akkor egyezik az elfogadott nyelvük, ha az elsőé üres.

**Minden bemeneten megállás.** Az előbbi konstrukció figyelmen kívül hagyja a saját bemenetét. Ezért vagy minden bemeneten megáll, vagy egyiken sem. A minden bemenetre adott megállási garancia ellenőrzése is eldöntené az eredeti HALT példányt.

A módszer lényegét az [MIT visszavezetésekről szóló előadása](https://ocw.mit.edu/courses/18-404j-theory-of-computation-fall-2020/dae35894f6f5d5d09bb9fc225c664fff_MIT18_404f20_lec9.pdf#page=6) is tárgyalja.

### 9. Rice tétele – mit árulhat el egy program szövege?

Legyen $L(M)$ az $M$ gép által elfogadott szavak halmaza. Az egyik gép az üres szón kívül mindent elutasít, a másik az üres szón kívül minden bemeneten végtelenül fut. Ha mindkettő elfogadja az üres szót, akkor azonos nyelvet ismernek fel. A futásuk mégis eltér.

**Rice tétele a felismert nyelvekre.** Ha egy tulajdonság kizárólag $L(M)$-től függ, és van olyan felismerhető nyelv, amelyre igaz, valamint olyan is, amelyre hamis, akkor a gép leírásából általánosan eldönthetetlen, hogy a tulajdonság teljesül-e.

| Kérdés | Alkalmazható a tétel? |
|---|---|
| Elfogad legalább egy szót? | Igen, ez a nyelv nemüressége. |
| Véges az elfogadott nyelv? | Igen, létezik véges és végtelen példa. |
| Elfogadja a `ja` szót? | Igen, ez egy rögzített szó tagsága. |
| Van hét állapota a gépnek? | Nem, ez a leírásból megszámolható. |
| Minden bemeneten megáll? | Ebben a változatban nem, az elfogadott nyelv ezt nem határozza meg. |

**A bizonyítás váza.** Tegyük fel először, hogy az üres nyelvnek nincs meg a vizsgált tulajdonsága. Válasszunk egy $T$ gépet, amelynek nyelvére igaz. Az új gép $y$ bemeneten előbb $P(x)$-et szimulálja, majd annak megállása után $T(y)$-t futtatja. Így a nyelve vagy üres, vagy pontosan $L(T)$. A tulajdonság eldöntése megoldaná a HALT problémát. Ha az üres nyelvre igaz a tulajdonság, a tagadására alkalmazzuk az érvet.

[Rice tételének részletes bizonyítása – Torontói Egyetem](https://www.cs.toronto.edu/~vassos/teaching/c63/handouts/RicesThm.pdf)

### 10. Gyakorlófeladatok és megoldások

**1. Megáll-e a felezőgép?** A gép pozitív $x$ esetén az $x$ értékét $\lfloor x/2\rfloor$-re cseréli. Hány lépést igényel a 37 bemenet? Igazold a megállást minden természetes számra.

A futás $37\to18\to9\to4\to2\to1\to0$, tehát hat lépés. Pozitív egész esetén az új érték szigorúan kisebb és nemnegatív. Végtelenül csökkenő természetesszám-sorozat nincs. A nulláról induló program azonnal kész. Pozitív $x$ esetén a lépésszám $\lfloor\log_2 x\rfloor+1$, mert a felezés minden lépésben elhagyja az utolsó bináris számjegyet.

**2. Biztosan hibás-e a program, ha kétszer ugyanabba a sorba jut?** Nem. A felezőgép is ugyanazt az utasítást ismétli változó adatokkal. A végtelen futás bizonyításához a teljes, további működést meghatározó konfiguráció ismétlődése elegendő egy zárt, determinisztikus gépen.

**3. A vizsgáló egy perc után azt írja ki, hogy „nem tudom”. Megcáfolja ez a megállási tételt?** Nem. A vizsgáló maga megáll, de nem ad minden esetben igen–nem döntést. Ilyen elemző mégis hasznos lehet, ha a határozott válaszai megbízhatók.

**4. Javasolj eljárást annak felismerésére, hogy egy program legalább egy bemeneten megáll.** Soroljuk fel a bemeneteket. Az első körben az első futást léptetjük, a másodikban az első kettőt, és így tovább. Amint valamelyik befejeződik, elfogadunk. Ha egyik sem áll meg, a keresés folytatódik.

**Összegzés.** Az eldönthetőség a minden esetre érvényes algoritmusról szól. Egy konkrét program megállása bizonyítható például csökkenő mennyiséggel, végtelen futása pedig ismétlődéssel vagy megmaradó feltétellel. Ezek a módszerek külön-külön sok esetet megoldanak.

[Interaktív labor](05-02-labor.html) · [I.5. fejezet](../05-fuggvenyek.md) · [Tartalomjegyzék](../jegyzet.md)
