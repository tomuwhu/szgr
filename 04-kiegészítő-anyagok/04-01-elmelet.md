# I.4-01. Elméleti informatika

### 1. Két jegy, két áthaladás, két szabály

Egy kapu két eseményt naplóz. A $j$ érvényes jegy bemutatását jelenti, az $a$ egy áthaladást. A naplóban ez áll: `jjaa`. Történt szabálysértés?

**Egyéni kapu.** Minden jegy után rögtön át kell haladni. A második jegy már hibát jelez. **Csoportos kapu.** A csoportvezető előbb bemutatja az összes jegyet, utána a csoport tagjai egyenként áthaladnak. Ugyanez a napló most szabályos.

| Napló | Egyéni | Csoportos | Indok |
|---|---|---|---|
| $\varepsilon$ | igen | igen | Nem történt esemény. |
| `ja` | igen | igen | Egyetlen pár. |
| `jaja` | igen | nem | Új jegy az első áthaladás után. |
| `jjaa` | nem | igen | Két jegy előre. |
| `ajja` | nem | nem | Jegy nélküli kezdés. |
| `jja` | nem | nem | Egy jegy felhasználatlan. |

Az elméleti informatika három egymásra épülő kérdést tesz fel. Hogyan írható le pontosan a megengedett naplók halmaza? Milyen gép képes egy tetszőleges naplóról eldönteni, hogy beletartozik-e? Hogyan nő az idő- és memóriaigény a napló hosszával?

**Első kísérlet.** Az [interaktív laborban](04-01-labor.html) válaszd a 2. kísérletet, majd a `jjaa` szót. Két lépés után állj meg. Ismételd meg a 3. kísérlettel. Figyeld meg, mit őrzött meg a két gép ugyanabból az előtagból.

[Vissza az I.4. fejezethez](../04-teruletek.md) · [Labor](04-01-labor.html)

### 2. Ábécé, szó, nyelv és műveletek

Az **ábécé** véges, nem üres jelhalmaz, most $\Sigma=\{j,a\}$. Egy szó véges jelsorozat. Hosszát $|w|$ jelöli, a $j$ előfordulásainak számát $|w|_j$. Például $|jjaa|=4$, míg $|jjaa|_j=2$.

Az összefűzés sorrendje számít. Ha $u=ja$ és $v=j$, akkor $uv=jaj$, de $vu=jja$. Az üres szó az összefűzés egységeleme, tehát $w\varepsilon=\varepsilon w=w$.

$$\Sigma^0=\{\varepsilon\},\qquad \Sigma^2=\{jj,ja,aj,aa\},\qquad
\Sigma^*=\bigcup_{n\ge0}\Sigma^n.$$

Egy **formális nyelv** a $\Sigma^*$ bármely részhalmaza. Az üres nyelv $\varnothing$ egyetlen szót sem tartalmaz. A $\{\varepsilon\}$ nyelvnek pontosan egy eleme van.

| Művelet | Definíció | Példa $A=\{j,ja\}$ esetén |
|---|---|---|
| Unió | legalább az egyikben szerepel | $A\cup\{a\}=\{j,ja,a\}$ |
| Szorzat | $AB=\{uv:u\in A,v\in B\}$ | $A\{a\}=\{ja,jaa\}$ |
| Kleene-csillag | $A^*=\bigcup_{k\ge0}A^k$ | $\varepsilon,j,ja,jj,jaj,\ldots$ |

A két szabály nyelve legyen $L_1=(ja)^*$ és $L_2=\{j^na^n:n\ge0\}$. A csillag az egész zárójeles blokk ismétlését engedi meg. A $j^*a^*$ kifejezésben viszont két független ismétlésszám szerepel.

**Próba.** Mi a két kapunyelv metszete? Az üres szó és a `ja`. Kettő vagy több pár esetén a második jel az első nyelvben $a$, a másodikban $j$.

### 3. Nyelvtan és levezetés

A nyelvtan szabályokat ad a szavak előállításához. Legyen $G=(N,\Sigma,P,S)$, ahol $N$ a nemterminálisok halmaza, $\Sigma$ a terminális ábécé, $P$ a szabályhalmaz és $S$ a kezdőszimbólum. A két jelhalmaz diszjunkt. A kész szóban már csak terminálisok állnak.

A csoportos kapuhoz egyetlen nemterminális elegendő.

$$S\to jSa\mid\varepsilon.$$

| Lépés | Mondatforma | Mit rögzítettünk? |
|---:|---|---|
| 0 | $S$ | még nincs jegy |
| 1 | $jSa$ | az első és utolsó jel |
| 2 | $jjSaa$ | a második pár |
| 3 | $jjjSaaa$ | a harmadik pár |
| 4 | $jjjaaa$ | az $S$ helyére üres szó került |

**Helyesség.** Minden bővítés egy jegyet tesz balra és egy áthaladást jobbra. Indukcióval a $k$-adik bővítés után a mondatforma $j^kSa^k$. A lezárás után minden előállított szó az $L_2$ nyelvben van.

**Teljesség.** Vegyünk tetszőleges $j^na^n$ szót. Pontosan $n$ bővítést és egy lezárást választva megkapjuk. A két irány együtt igazolja, hogy $L(G)=L_2$.

**Kísérlet 1.** A [laborban](04-01-labor.html) állíts be nulla párt, majd hármat. A lezárás is lépés. Ha a szabályt $S\to jaS\mid\varepsilon$ alakra módosítanánk, a második bővítés után $jajaS$ állna a munkaterületen. Ez az egyéni kapu nyelvét generálná.

### 4. Determinisztikus véges automata

A véges automata egyetlen állapotba sűríti a múlt releváns részét. Formálisan $M=(Q,\Sigma,\delta,q_0,F)$, ahol $Q$ véges állapothalmaz, $q_0$ a kezdőállapot, $F\subseteq Q$ az elfogadó állapotok halmaza. A $\delta:Q\times\Sigma\to Q$ átmenetfüggvény minden állapothoz és jelhez egyetlen utódot rendel.

Az egyéni kapunál $Q=\{Z,N,H\}$, $q_0=Z$, $F=\{Z\}$. A zárt kapu készen áll, a nyitott áthaladást vár, a hibaállapot korábbi szabálysértést jelez.

| Állapot | $j$ | $a$ | Ha itt ér véget a szó |
|---|---|---|---|
| $Z$ | $N$ | $H$ | elfogad |
| $N$ | $H$ | $Z$ | elutasít |
| $H$ | $H$ | $H$ | elutasít |

A kiterjesztett átmenetfüggvény egész szót dolgoz fel. Az üres szó helyben hagy, hosszabb szónál az utolsó jelet külön kezeljük.

$$\delta^*(q,\varepsilon)=q,\qquad
\delta^*(q,wx)=\delta(\delta^*(q,w),x).$$

A `jaj` futása $Z\xrightarrow{j}N\xrightarrow{a}Z\xrightarrow{j}N$. A gép a második jel után elfogadó állapotban volt, de a teljes szó végén elutasít. A `jaja` utolsó jele újra zárja a kaput.

**Kísérlet 2.** Próbáld ki a `jaaj` szót. A harmadik jel után a gép $H$-ban van. Mivel mindkét kimenő él önmagába vezet, semmilyen folytatás nem javíthatja ki a hibát. Az ilyen állapotot nyelőállapotnak nevezzük.

### 5. Nemdeterminizmus és az állapotok összevonása

Legyen most a feladat annak felismerése, hogy a szó `ja` végű-e. Egy nemdeterminisztikus véges automata (NFA) egyszerre több lehetséges folytatást enged. A kezdő $p$ állapot minden jelre önmagába léphet, $j$ esetén pedig $r$-be is. Az $r$ állapotból $a$ jelre az elfogadó $f$ következik. Más él nincs.

Egy teljes bemenetet elfogyasztó elfogadó út elegendő. A lehetőségeket determinisztikusan is követhetjük az éppen elérhető állapotok halmazával.

| Halmaz | $j$ után | $a$ után | Elfogad? |
|---|---|---|---|
| $\{p\}$ | $\{p,r\}$ | $\{p\}$ | nem |
| $\{p,r\}$ | $\{p,r\}$ | $\{p,f\}$ | nem |
| $\{p,f\}$ | $\{p,r\}$ | $\{p\}$ | igen |

A `jja` bemeneten a második $j$ után az első tipphez tartozó ág megszűnik, de egy új indul. A végén $f$ elérhető. A részhalmaz-konstrukció $n$ állapotból legfeljebb $2^n$ halmazt képez. Itt nyolcból három érhető el. A klasszikus reguláris kifejezések, az NFA-k és a DFA-k ugyanazt a nyelvosztályt írják le.

**Minimalitás.** Visszatérve az egyéni kapuhoz, összevonható-e két állapot? $Z$ az üres folytatással megkülönböztethető mindkét másiktól. $N$ és $H$ között az $a$ folytatás dönt. Mindhárom elérhető az $\varepsilon$, $j$, illetve $a$ előtaggal. Ezért a teljes determinisztikus automatához legalább három állapot kell.

### 6. A véges memória határa és a verem

Tegyük fel, hogy egy $m$ állapotú DFA felismeri az $L_2$ nyelvet. Olvastassuk be vele külön-külön az $\varepsilon,j,j^2,\ldots,j^m$ előtagokat. Ez $m+1$ eset, így két különböző hosszúságú előtag ugyanabba az állapotba vezet. Legyen ezek hossza $r<s$.

Mindkét futást ugyanazzal az $a^r$ utótaggal folytatjuk. A gép azonos állapotból azonos bemenetre ugyanúgy dönt. Pedig $j^ra^r$ elfogadandó, $j^sa^r$ elutasítandó. Ellentmondásra jutottunk. A bizonyítás minden véges $m$-re működik.

**Veremautomata.** A veremhez a tetején férünk hozzá, így az utoljára betett jel kerül ki elsőként. A laborban $\bot$ jelöli az alját, minden $I$ egy felhasználatlan jegy. A $J$ szakaszban jegyet gyűjtünk, az első áthaladástól az Á szakaszban már csak fogyasztunk.

| Beolvasott előtag | Szakasz | Verem | Hátralévő szó |
|---|---|---|---|
| $\varepsilon$ | J | $\bot$ | `jjaa` |
| `j` | J | $\bot I$ | `jaa` |
| `jj` | J | $\bot II$ | `aa` |
| `jja` | Á | $\bot I$ | `a` |
| `jjaa` | Á | $\bot$ | $\varepsilon$ |

**Kísérlet 3.** A `jaja` második jegyénél a verem üres. Ha újra engednénk a betolást, tévesen elfogadnánk a szót. A szakasz és a veremtartalom együtt szükséges ehhez a megoldáshoz. Mivel csak egyféle jelet tárolunk, itt egy számláló is elég lenne.

### 7. A Turing-gép mint számítási modell

Egy vezérlő, egy írható szalag és egy mozgatható fej alkotja a gépet. A bemenet kezdetben egymás melletti cellákban áll. A többi cella üres. A fej az első jelen indul, üres szónál egy üres mezőn. Az elméleti szalag szükség szerint korlátlanul folytatódik.

$$M=(Q,\Sigma,\Gamma,\delta,q_0,q_{\mathrm{igen}},q_{\mathrm{nem}}).$$

A szalagábécé $\Gamma=\{j,a,X,Y,\square\}$ tartalmazza a bemeneti jeleket, a két munkajelet és az üres jelet. Az $X$ már párosított jegy, az $Y$ már párosított áthaladás. A két megállási állapot a laborban A és R.

Egy konfigurációt a vezérlő állapota, a szalag tartalma és a fej pozíciója határoz meg. Egy lépésben a gép az olvasott jel és az állapot alapján ír egy jelet, mozgatja a fejet és állapotot vált.

$$\delta(K,j)=(P,X,\mathrm{R}).$$

Az átmenet olvasata: a K állapotban talált jegyet jelöld X-szel, lépj jobbra, és P állapotban keress hozzá párt. A labor a jobb oldalt **írt jel, mozgás, új állapot** sorrendben mutatja, tehát itt `X · R · P` látható.

| Mozgás | Jelentés |
|---|---|
| L | egy mezővel balra |
| R | egy mezővel jobbra |
| S | a fej helyben marad |

Az R mozgás és az R elutasító állapot külön szerepet kap. A táblázat oszlopa alapján dönthető el, melyikről van szó.

### 8. A párosító gép teljes programja

A gép minden körben kijelöl egy jegyet, jobbra keres egy pár nélküli áthaladást, majd visszatér a legutóbb kijelölt jegyhez. A táblázatban például `XRP` jelentése X írása, jobbra lépés, P állapot. A gondolatjel változatlan szalag mellett azonnali elutasítást jelent.

| Állapot | $j$ | $a$ | $X$ | $Y$ | $\square$ |
|---|---|---|---|---|---|
| K · következő jegy | XRP | – | XRK | YRE | □SA |
| P · párkeresés | jRP | YLV | – | YRP | – |
| V · visszaút | jLV | – | XRK | YLV | – |
| E · végellenőrzés | – | – | – | YRE | □SA |

**Kísérlet 4.** Írd be a `jjaa` szót. A következő táblázatban a szögletes zárójel a fej helyét mutatja. A laborban ezt a mezőt sárga háttér jelöli.

| Lépés | Állapot | Szalag | Történés |
|---:|---|---|---|
| 0 | K | `[j]jaa□` | indulás |
| 1 | P | `X[j]aa□` | első jegy kijelölve |
| 3 | V | `X[j]Ya□` | első pár kész |
| 5 | K | `X[j]Ya□` | visszaértünk |
| 8 | V | `XX[Y]Y□` | második pár kész |
| 10 | K | `XX[Y]Y□` | új kör |
| 12 | E | `XXYY[□]` | minden jel ellenőrizve |
| 13 | A | `XXYY[□]` | elfogadás |

A 3. és 5. sorban a szalag és a fejhelyzet megegyezik. A vezérlő állapota különbözik, ezért a következő lépés is eltér. Ezt a **Vissza** gombbal is ellenőrizheted.

### 9. Helyesség, megállás és költség

Legyen a bemenet $j^na^n$. A $k$-adik teljes kör után a szalag a következő alakú.

$$X^k j^{n-k}Y^k a^{n-k}.$$

Ez a **ciklusinvariáns** kezdetben $k=0$ mellett igaz. Ha $k<n$, a gép a következő $j$-t $X$-re, az első még szabad $a$-t $Y$-ra írja. Visszaérve éppen a következő jegy helyén áll. Az állítás így $k+1$-re is teljesül.

Elfogadáskor a szalagon csak X-ek, majd Y-ok lehetnek. Minden befejezett kör pontosan egyet írt mindkettőből, és az X csak jegyből, az Y csak áthaladásból keletkezhetett. Ez kizárja a hibás szavak elfogadását. A `jaja` szóban például a végellenőrzés egy újabb jegyet talál.

**Megállás.** Minden sikeres kör csökkenti a jelöletlen jegyek számát. A párkeresés legkésőbb az üres mezőn véget ér, a visszaút a megjelölt jegynél áll meg. A végellenőrzés csak jobbra mozog. Ez minden véges bemenetre véges futást ad.

**Időigény.** Helyes bemeneten egy körben a fej a kijelölt jegytől $n$ cellányira találja meg a párját. A kijelöléstől a következő K állapotig $2n+1$ lépés telik el. A végellenőrzés további $n+1$ lépés.

$$T(n)=n(2n+1)+n+1=2n^2+2n+1.$$

Három párra ez 25 lépés. A veremautomata ugyanezt a hat jelet hat bemeneti lépésben dolgozza fel. A négyzetes idő ennek a konkrét szalagprogramnak a tulajdonsága.

### 10. A nyelvek hierarchiája és az eldönthetőség

| Nyelvosztály | Felismerő modell | Példa |
|---|---|---|
| Reguláris | véges automata | $(ja)^*$ |
| Környezetfüggetlen | nemdeterminisztikus veremautomata | $j^na^n$ |
| Környezetfüggő | lineárisan korlátozott nemdeterminisztikus gép | $a^nb^nc^n$, $n\ge1$ |
| Rekurzívan felsorolható | Turing-gép | megálló program–bemenet párok |

A Chomsky-hierarchiában lefelé haladva minden sor tartalmazza a korábbi osztályokat. A környezetfüggetlen nyelvtanban egy szabály bal oldalán egyetlen nemterminális áll. A környezetfüggő nyelvtanok egyik egyenértékű alakjában a szabályok nem rövidítik a mondatformát, az üres szóhoz külön kivétel adható.

Egy **felismerő** a nyelv minden szavát véges időben elfogadja. A kívül eső szavakon elutasíthat vagy örökké futhat. Az **eldöntő** minden bemeneten megáll és helyesen dönt.

**Kísérlet 5.** A labor 30 lépésnél megállítja a megjelenítést. A gép végtelen futását a szabályából tudjuk bizonyítani. Minden jelre ugyanabban az állapotban jobbra lép, az üres mezőn is. Önmagában a harminc elvégzett lépés semmit sem bizonyítana.

**A megállási probléma.** Tegyük fel, hogy $H(P,x)$ mindig helyesen eldönti, megáll-e $P$ az $x$ bemeneten. Készítsünk $D$ programot, amely $H(P,P)$ igen válaszára végtelen ciklusba lép, nem válaszára megáll. A programokat itt saját kódjukkal adjuk át. Mi történik $D(D)$ esetén? Mindkét lehetséges jóslat ellentmond a program viselkedésének. Ilyen általános $H$ tehát nincs.

**Zárófeladat.** Kizárja-e ez a párosító gép megállásának bizonyítását? Nem. Annál a gépnél találtunk egy minden körben csökkenő mennyiséget. Az általános lehetetlenség ettől még érvényes.

[Interaktív labor](04-01-labor.html) · [Tartalomjegyzék](../jegyzet.md)
