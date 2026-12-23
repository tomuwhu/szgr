# I.2-02. Egy teljes összeadó, két számértelmezés

### 1. Mit tud az áramkör az előjelről?

[Interaktív bitlabor](02-02-osszeado.html) · [Kimerítő ellenőrzés JavaScriptben](02-02-ellenorzes.cjs)

Állítsuk a bitlabort négy bitre, és adjuk össze a `1111` és `0001` szavakat. A négy eredménybit nulla, a bal szélen kilép egy egyes. Az előjel nélküli olvasatban $15+1=16$, amelyhez öt bit kellene. Kettes komplemensben $-1+1=0$, ami pontosan belefér négy bitbe. A két művelethez **ugyanaz a négy teljes összeadó** elegendő.

Egy teljes összeadó az $a_i,b_i$ operandusbiteket és az alacsonyabb helyi értékről érkező $c_i$ átvitelt kapja. Az összegbit $s_i$, a továbbadott átvitel $c_{i+1}$. A bemeneti egyesek számát két bináris számjeggyel írjuk fel.

| $a_i$ | $b_i$ | $c_i$ | $s_i$ | $c_{i+1}$ |
|---|---|---|---|---|
|0|0|0|0|0|
|0|0|1|1|0|
|0|1|0|1|0|
|0|1|1|0|1|
|1|0|0|1|0|
|1|0|1|0|1|
|1|1|0|0|1|
|1|1|1|1|1|

Az összegbit a paritás, a kimenő átvitel a többségi függvény. A kizáró VAGY jele $\oplus$, az ÉS jele $\land$, a VAGY jele $\lor$. Vezessük be az átvitel továbbítását és létrehozását jelző biteket.

$$
p_i=a_i\oplus b_i,\qquad g_i=a_i\land b_i,
$$
$$
s_i=p_i\oplus c_i,\qquad c_{i+1}=g_i\lor(p_i\land c_i).
$$

A legfelső bit ugyanazt az igazságtáblát használja. A különbség akkor jelenik meg, amikor az elkészült szót számként olvassuk, és eldöntjük, hogy az eredmény belefért-e a választott tartományba.

### 2. A lokális azonosságtól a moduláris bizonyításig

Legyen $M=2^n$, $H=M/2$. Egy $x$ szó előjel nélküli értéke $U(x)$, kettes komplemensű értéke $T(x)$. A legfelső bitet jelölje $x_{n-1}$. A két olvasat között pontosan egy teljes modulusnyi eltérés lehet.

$$
U(x)=\sum_{i=0}^{n-1}2^i x_i,\qquad
T(x)=U(x)-Mx_{n-1}.
$$

Az utóbbi képletben a legfelső bit súlya $H-M=-H$. Ezért például `1011` esetén $U=8+2+1=11$, míg $T=-8+2+1=-5$.

**Kapuszintű bizonyítás.** Az igazságtábla mind a nyolc sorában egész számok közötti egyenlőség áll fenn.

$$
a_i+b_i+c_i=s_i+2c_{i+1}.
$$

Szorozzuk az $i$-edik egyenletet $2^i$-nel, majd adjuk össze az egyenleteket. Minden belső átvitel azonos súllyal szerepel mindkét oldalon, így kiesik. Pontosan a két szélső átvitel marad.

$$
U(a)+U(b)+c_0=U(s)+Mc_n.
$$

Közönséges összeadásnál $c_0=0$. Mivel $T(x)\equiv U(x)\pmod M$, közvetlenül következik

$$
T(a)+T(b)\equiv U(a)+U(b)\equiv T(s)\pmod M.
$$

A $0,\ldots,M-1$ és a $-H,\ldots,H-1$ tartomány is minden maradékosztályból pontosan egy képviselőt tartalmaz. Ez az oka annak, hogy az alsó $n$ bit egyezik. A pontos egész összegek egyenlősége ennél erősebb állítás lenne, és általában hamis.

**Hol törik el az érv?** Előjel–nagyság kódolással `1001` jelentése $-1$. Ha `0001`-et adunk hozzá ugyanazzal a hálózattal, `1010` keletkezik, amely így $-2$ volna. Ebben a kódban a dekódolás nem őrzi meg a maradékosztályt. Az előjeles kódolás megválasztásának tehát közvetlen áramköri következménye van.

### 3. Két külön jelzőbit és négy lehetséges eset

A végső átvitel legyen $C=c_n$. A kettes komplemensű túlcsordulás jelzője legyen $V$. Az előző levezetésből az előjeles hiba nagysága is kiszámítható. Jelöljük a legfelső operandus- és eredménybiteket rendre $\alpha,\beta,\sigma$ betűvel.

$$
T(a)+T(b)-T(s)=M(C-\alpha-\beta+\sigma).
$$

A legfelső teljes összeadóban $\alpha+\beta+c_{n-1}=\sigma+2C$. Behelyettesítve az előjeles hiba különösen egyszerű alakot ölt.

$$
T(a)+T(b)-T(s)=M(c_{n-1}-C),\qquad V=c_{n-1}\oplus C.
$$

Ha csak a belépő átvitel egyes, a pontos összeg $M$-mel nagyobb a kiolvasott értéknél. Ha csak a kilépő egyes, $M$-mel kisebb. Azonos átvitelek mellett az előjeles eredmény pontos.

| Bemenetek | Alsó 4 bit | $C,V$ | Előjel nélkül | Kettes komplemensben |
|---|---|---|---|---|
| `0010 + 0011` | `0101` | 0, 0 | $2+3=5$ | $2+3=5$ |
| `0111 + 0001` | `1000` | 0, 1 | $7+1=8$ | $7+1=8$ helyett $-8$ |
| `1111 + 0001` | `0000` | 1, 0 | $16$ helyett 0 | $-1+1=0$ |
| `1000 + 1000` | `0000` | 1, 1 | $16$ helyett 0 | $-16$ helyett 0 |

**Egy konkrét átviteli lánc.** A második sorban jobbról indulunk. Az első oszlop egyest generál, a következő kettő továbbítja. A legfelső oszlop két nulla mellett kap egyest, ezért egyest ír ki és nullát ad tovább.

| Bitindex | $a_i$ | $b_i$ | $c_i$ | $s_i$ | $c_{i+1}$ |
|---|---|---|---|---|---|
|0|1|1|0|0|1|
|1|1|0|1|0|1|
|2|1|0|1|0|1|
|3|0|0|1|1|0|

Egy másik ellenőrzés az előjelekből indul. Különböző előjelek esetén az összeg a két operandus közé esik. Azonos előjeleknél az eredmény előjelváltása pontosan a túlcsordulást jelzi. Ez ugyanazt a $V$ bitet adja.

### 4. Kivonás, szélesítés és a legkisebb negatív szám

Egyetlen $m$ vezérlőbit elegendő a két művelet kiválasztásához. Minden második operandusbit elé egy XOR kaput teszünk, a legalsó átvitelre ugyanazt a vezérlőjelet kötjük.

$$
b'_i=b_i\oplus m,\qquad c_0=m.
$$

Ha $m=0$, minden változatlan. Ha $m=1$, az invertált szó előjel nélküli értéke $M-1-U(b)$. A kezdő egyessel együtt

$$
U(a)+U(b')+1=M+U(a)-U(b).
$$

A kivonásnál ezért $C=1$ pontosan akkor, ha $U(a)\ge U(b)$. Ebben a kapcsolásban a kölcsönbit $1-C$. A szimulátor a nyers átvitelt mutatja. Az előjeles túlcsordulás továbbra is a két utolsó átvitel XOR-ja, mert $T(b')=-1-T(b)$.

**A negatív szélsőérték.** Négy biten `0000 − 1000` eredménye `1000`. Az előjeles számítás $0-(-8)=8$ lenne. A $+8$ kívül esik a tartományon, ezért $V=1$. A jelenség algebrai oka, hogy $H\equiv-H\pmod{2H}$. A nullán kívül ez az egyetlen önmaga additív inverzével egyező maradékosztály.

**Mikor kell szélesíteni?** Vegyük újra a `0111 + 0001` példát. Ha előbb négy biten összeadunk, majd az eredmény előjelbitjét másoljuk, `11000` keletkezik, azaz $-8$. Ha előbb öt bitre szélesítjük a tagokat, `00111 + 00001 = 01000`, azaz $+8$ lesz az eredmény.

| Négy bit | Nullákkal bővítve | Előjelbittel bővítve |
|---|---|---|
| `0111` | `00111` = 7 | `00111` = 7 |
| `1000` | `01000` = 8 | `11000` = −8 |
| `1111` | `01111` = 15 | `11111` = −1 |

A szélesítés tehát értelmezésfüggő. A keskenyítés alsó bitek megtartásával viszont mindkét olvasatban ugyanaz a moduláris leképezés. Ugyanez a kérdés merül fel fixpontos adatoknál, ahol minden egész értéket közös skálatényezővel szorzunk.

### 5. Párhuzamos előtagok és áramköri ekvivalencia

A soros átvitelnél egyetlen alsó bit megváltozása végigfuthat a teljes szón. Például `01111111 + 00000001` esetén a legfelső bithez hét egymásra épülő átviteli döntés vezet. Lehetséges-e rövidebb logikai úttal ugyanazt az eredményt előállítani?

Egy összefüggő blokkot az átvitelre gyakorolt hatásával jellemzünk. Legyen $f(c)=G\lor(P\land c)$. A blokk az átvitelt törölheti, továbbíthatja vagy feltétel nélkül létrehozhatja. A felső blokkot $H$, az alsót $L$ index jelöli. A két függvény kompozíciója

$$
(G_H,P_H)\circ(G_L,P_L)=
(G_H\lor(P_H\land G_L),\ P_H\land P_L).
$$

A művelet asszociatív, mert a függvénykompozíció asszociatív, és az XOR-os továbbítás mellett a három lehetséges függvény kódja egyértelmű. Az egységelem $(0,1)$. A sorrend lényeges. Ha az alsó blokk generál, a felső töröl, a kimenet nulla. Felcserélve egyet kapunk.

**Párhuzamos konstrukció.** Kezdetben minden pozíció egyetlen bitet fog át. Az első körben az eggyel alacsonyabb pozíció blokkját kapcsoljuk hozzá, a másodikban a kettővel, majd a néggyel alacsonyabbét. Minden kör az előző kör változatlan adatait olvassa. A $k$-adik kör után az $i$ pozíció a $\max(0,i-2^k+1),\ldots,i$ intervallumot írja le. Ezt az intervallumok összefűzésével indukcióval igazolhatjuk.

Így $\lceil\log_2 n\rceil$ kör után minden prefix rendelkezésre áll. Az összeghez az eredeti $p_i$ bitet használjuk az adott pozícióba érkező átvitellel. A teljes prefixhálózat $O(n\log n)$ összekapcsolást használhat a soros lánc $O(n)$ műveletével szemben.

**Kutatási kérdés.** A kisebb logikai mélység mekkora fizikai gyorsulást ad? Azonos cellakönyvtár és terhelés mellett külön mérjük a kritikus út késését, a huzalhosszt és a kapcsolási aktivitást. Az algebrai ekvivalencia minden bemenetre bizonyítható, az időzítés a megvalósítástól függ.

### 6. Kimerítő ellenőrzés és a túlcsordulások eloszlása

A [tesztprogram](02-02-ellenorzes.cjs) a bitlabor tényleges kapumodelljét olvassa be. A könyvtárban futtassuk a `node 02-02-ellenorzes.cjs` parancsot. A referencia egész aritmetikából, maradékképzésből és tartományvizsgálatból számol. Így a tesztben a túlcsordulás ellenőrzése független a két átvitel XOR-jától.

| Bitek | Művelet | $C,V=00$ | $01$ | $10$ | $11$ |
|---|---|---:|---:|---:|---:|
| 4 | összeadás | 108 | 28 | 84 | 36 |
| 4 | kivonás | 84 | 36 | 108 | 28 |
| 8 | összeadás | 24 768 | 8 128 | 24 384 | 8 256 |
| 8 | kivonás | 24 384 | 8 256 | 24 768 | 8 128 |

**Levezethető-e a táblázat futtatás nélkül?** Tekintsük az összes rendezett párt összeadásnál. Két nemnegatív szám esetén $C=0$. Rögzített $a\in\{0,\ldots,H-1\}$ mellett pontosan $a$ olyan $b$ van, amelyre $a+b\ge H$. Két negatív számnál írjuk az értékeket $-i,-j$ alakban, ahol $1\le i,j\le H$. Ekkor $C=1$, és pontosan $i$ választásra lesz $i+j>H$. Ezért

$$
N_{01}=\frac{H(H-1)}2,\qquad N_{11}=\frac{H(H+1)}2.
$$

Összesen $H^2$ előjeles túlcsordulást kapunk a $4H^2$ párból. Független, egyenletes szóeloszlás mellett tehát a valószínűség minden szóhosszon pontosan $1/4$. Az előjel nélküli átvitelek száma $\sum_{a=0}^{M-1}a=M(M-1)/2$. Ebből kivonva $N_{11}$-et kapjuk $N_{10}$-et, a többi pár $N_{00}$-hoz tartozik.

**Továbbgondolás.** Kivonáskor cseréljük fel a két operandust. Eltérő szavaknál a kölcsönbit megfordul. Mi történik $V$-vel, ha a pontos különbség éppen $-H$? Az ellentett $+H$ már kívül esik a tartományon. Ez mutatja, miért kell az egyenlőségi eseteket külön számolni. A teljes vizsgálat 131 584 műveletet fed le. A tetszőleges szóhosszra érvényes állítást a második és harmadik rész bizonyítása adja.
