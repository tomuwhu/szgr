# I.1-07. CT-képalkotás és inverz problémák

### 1. Mit mér a tomográf, és mit számít ki a számítógép?

Egy tárgy belsejében két apró, eltérő sűrűségű zárvány van. Ha az egyik éppen a másik mögé kerül, egyetlen röntgenfelvételen a hatásuk összeadódik. A számítógépes tomográfia (CT) sok irányból mér, majd a vetületekből következtet a belső eloszlásra. A feladat központi kérdése, hogy **két különböző belső szerkezet adhat-e azonos mérési adatokat**.

![Öt körlapból álló mesterséges metszet és rekonstrukciója. Tizenkét irányból csíkok látszanak, száznyolcvan irányból a körlapok jobban elkülönülnek.](abrak/01-07-ct.svg)

*1. ábra. Saját numerikus kísérlet párhuzamos sugarakkal, hozzáadott zaj nélkül. Mindhárom kép azonos szürkeskálát használ. A 8. részben megadjuk az algoritmust és a mért hibát.*

Egy adott energiájú fotonokra vonatkozó egyszerű modellben $\mu(\mathbf r)$ a helyfüggő lineáris gyengítési együttható. Vékony $\mathrm ds$ rétegben az intenzitás változása $\mathrm dI=-\mu I\,\mathrm ds$. A változók szétválasztása és a sugár menti integrálás után

$$
I_i=I_{0,i}\exp\!\left(-\int_{L_i}\mu(\mathbf r)\,\mathrm ds\right),
\qquad b_i=-\ln\frac{I_i}{I_{0,i}}=\int_{L_i}\mu(\mathbf r)\,\mathrm ds.
$$

Az $I_{0,i}$ a tárgy nélkül várható intenzitás, $I_i$ az áthaladás utáni érték. Ha az intenzitás negyedére csökken, a vetületi adat $\ln 4\approx1{,}386$. A logaritmus az egymás utáni rétegek szorzódó áteresztését összeadható mennyiségekké alakítja.

Osszuk a metszetet pixelekre. Az $x_j$ érték a $j$-edik pixelen belül állandónak tekintett gyengítési együttható, az $a_{ij}$ hosszúságot az $i$-edik sugár ebben a pixelben teszi meg. Így $b_i=\sum_j a_{ij}x_j$. Ha a hossz cm, a gyengítés egysége $\mathrm{cm}^{-1}$, a szorzat dimenziótlan.

Az **előrehaladó feladat** az ismert képből vetületet számít. Az **inverz feladat** az ismert vetületekből képet becsül. A modell egyszínű sugárzást feltételez és elhanyagolja a szórt fotonokat. [Kak és Slaney tomográfiai alapműve](https://engineering.purdue.edu/~malcolm/pct/)

### 2. Négy mérés, négy ismeretlen, végtelen sok kép

Egy $2\times2$ képen a pixeleket sorfolytonosan számozzuk. Minden vízszintes és függőleges sugár két egységnyi oldalhosszú pixelen halad át, a középpontjukon keresztül. A számokat választott egységekben adjuk meg. Legyen az eredeti kép $X$, a mérőprogram által használt oszlopvektor pedig $\mathbf x$.

$$
X=\begin{pmatrix}4&2\\1&3\end{pmatrix},\qquad
\mathbf x=\begin{pmatrix}4\\2\\1\\3\end{pmatrix},\qquad
A\mathbf x=
\begin{pmatrix}
1&1&0&0\\0&0&1&1\\1&0&1&0\\0&1&0&1
\end{pmatrix}\mathbf x
=\begin{pmatrix}6\\4\\5\\5\end{pmatrix}.
$$

Az első két mérés a sorösszegeket, a második kettő az oszlopösszegeket adja. Az első két sor összege megegyezik az utolsó két sor összegével. Az első három sor független, így $\mathrm{rank}(A)=3$, $\det A=0$. Az $A^{-1}$ inverz nem létezik.

**Melyik képrészlet hiányzik?** Tegyük az első pixel helyére a $t$ számot. Az első sor összege 6, ezért a jobb felső pixel $6-t$. Az első oszlopból a bal alsó $5-t$, a második sorból a jobb alsó $t-1$. A második oszlop összege ekkor minden $t$ mellett 5.

$$
X(t)=\begin{pmatrix}t&6-t\\5-t&t-1\end{pmatrix}
=\begin{pmatrix}3&3\\2&2\end{pmatrix}
+(t-3)\begin{pmatrix}1&-1\\-1&1\end{pmatrix}.
$$

A nemnegativitás mindössze az $1\leq t\leq5$ megszorítást adja. A $t=3$ kép vízszintes sávokat tartalmaz, a $t=4$ az eredeti kép, a $t=5$ képen pedig az egyik pixel nulla. Mindegyik pontosan ugyanazokat a vetületeket adja.

A sakktáblaminta vektora $\mathbf v=(1,-1,-1,1)^\top$ az $A$ **nullterében** van, vagyis $A\mathbf v=\mathbf 0$. Minden mérősugár éppen annyi növekedést lát, amennyi csökkenést. A mérések tetszőlegesen pontos ismétlése sem különíti el az ilyen irányban eltérő képeket.

**Információelméleti következmény.** Válasszuk ki egyenlő eséllyel a $t=3$ és a $t=4$ képet. Ha a mérési zaj eloszlása csak a vetülettől függ, a két esetben az adatok eloszlása is azonos. A kép címkéje és a teljes mérési adatsor közötti kölcsönös információ pontosan nulla bit.

### 3. Sajátvektorok mint képi mintázatok

A CT rendszermátrixában általában több vagy kevesebb sugár van, mint pixel. A téglalap alakú $A$ a képtérből a mérési térbe visz. Ahhoz, hogy egy képet a saját transzformáltjával hasonlíthassunk össze, vetítsük vissza a méréseket az $A^\top$ transzponálttal. Az előző példában a **normálmátrix**

$$
G=A^\top A=
\begin{pmatrix}
2&1&1&0\\1&2&0&1\\1&0&2&1\\0&1&1&2
\end{pmatrix}.
$$

Az átlóban szereplő 2 azt jelenti, hogy minden pixelt két sugár érint. Az első és a negyedik pixel egyetlen közös sugáron sem szerepel, ezért $G_{14}=0$. A mátrix szimmetrikus és pozitív szemidefinit, hiszen $\mathbf z^\top G\mathbf z=\|A\mathbf z\|_2^2\geq0$. Ortonormált sajátvektorbázisa választható.

![Négy egységnyi normájú képmintázat. Az állandó kép sajátértéke négy, a sávoké kettő, a sakktábláé nulla.](abrak/01-07-modusok.svg)

*2. ábra. A négy sajátvektor képként, balról jobbra $\mathbf v_1,\ldots,\mathbf v_4$. A zöld és a rozsdabarna a pozitív és negatív előjelet jelöli. A mintázatok egy kép változásait írják le.*

Ha $G\mathbf v_i=\lambda_i\mathbf v_i$ és $\|\mathbf v_i\|_2=1$, akkor $\|A\mathbf v_i\|_2=\sqrt{\lambda_i}$. A sajátérték így közvetlenül megmondja, mekkora négyzetes változás keletkezik a mérési térben az adott egységnyi képi változás hatására.

Az eredeti kép koordinátáit skalárszorzatokkal kapjuk. Az utolsó például $(4-2-1+3)/2=2$. Az előrevetítés és a visszavetítés eredménye

$$
\mathbf x=5\mathbf v_1+\mathbf v_2+2\mathbf v_4,\qquad
G\mathbf x=20\mathbf v_1+2\mathbf v_2.
$$

A visszavetítés tehát az átlagot négyszeresére, a sávos összetevőt kétszeresére növeli, a sakktáblát teljesen elveszíti. A kétszeres sajátértékhez tartozó kétdimenziós altérben más ortonormált bázist is választhatnánk. A mérés érzékenysége az egész altérre azonos.

### 4. Mikor számíthatunk valódi mátrixinverzt?

Hagyjuk el a második oszlop redundáns mérését. Helyette vezessünk át egy sugarat a bal felső és a jobb alsó pixel középpontján. A főátló mentén mindkét szakasz hossza $\sqrt2$, ezért az új vonalintegrált elosztjuk $\sqrt2$-vel. Az így normalizált adat $d=x_1+x_4=7$. Jelölje a két sorösszeget $r_1,r_2$, az első oszlop összegét $c_1$.

$$
B=\begin{pmatrix}
1&1&0&0\\0&0&1&1\\1&0&1&0\\1&0&0&1
\end{pmatrix},\qquad
\mathbf y=(r_1,r_2,c_1,d)^\top=(6,4,5,7)^\top.
$$

Most $c_1+d-r_2=2x_1$. Az első pixel ismeretében a többi közvetlen kivonással adódik. Az így kapott négy lineáris kifejezés együtthatói alkotják az inverz sorait.

$$
B^{-1}=\frac12\begin{pmatrix}
0&-1&1&1\\
2&1&-1&-1\\
0&1&1&-1\\
0&1&-1&1
\end{pmatrix},\qquad
B^{-1}\mathbf y=\begin{pmatrix}4\\2\\1\\3\end{pmatrix}.
$$

**Ellenőrzés.** Az inverz első két sorát összeadva $(1,0,0,0)$ adódik. Ez pontosan a $BB^{-1}$ szorzat első sora. A következő három sor rendre a harmadik és negyedik, az első és harmadik, majd az első és negyedik sor összege. A szorzat az egységmátrix.

Mi történik, ha az átlós mérés 7 helyett 7,2? Az adathiba csak a negyedik koordinátát érinti, ezért az inverz negyedik oszlopát kell megszoroznunk 0,2-del.

$$
\Delta X=\begin{pmatrix}0{,}1&-0{,}1\\-0{,}1&0{,}1\end{pmatrix}.
$$

A hiba pontosan abban a sakktáblamintában jelenik meg, amelyről korábban nem volt információnk. Egyetlen sugár dönt a teljes mintázat amplitúdójáról. A mérési geometria így a rekonstruált kép hibáinak térbeli szerkezetét is meghatározza.

**Számítási lépték.** Egy $512\times512$ pixeles kép 262 144 ismeretlent tartalmaz. Egy ekkora négyzetes, minden elemével tárolt inverz 8 bájtos elemekkel $8\cdot(2^{18})^2=2^{39}$ bájtot, azaz 512 GiB-ot igényelne. Nagy rendszerekben ezért különösen értékesek azok az eljárások, amelyekhez csak $A$ és $A^\top$ vektorokra gyakorolt hatását kell kiszámítani.

### 5. Szinguláris értékek és a zaj felerősödése

Térjünk vissza a négy eredeti sugárhoz, és egészítsük ki őket mindkét normalizált átlóval. Az átlók mérési szórása legyen az eredeti sugarak szórásának $1/\varepsilon$-szorosa. A független hibák szórásának kiegyenlítéséhez az átlós egyenletek mindkét oldalát megszorozzuk $\varepsilon$-nal. A súlyozott rendszer mátrixa

$$
A_\varepsilon=\begin{pmatrix}A\\ \varepsilon D\end{pmatrix},
\qquad D=\begin{pmatrix}1&0&0&1\\0&1&1&0\end{pmatrix}.
$$

A 2. ábra sávos mintázataira $D\mathbf v_2=D\mathbf v_3=0$. Az állandó és sakktáblamintára $D\mathbf v_1=(1,1)^\top$ és $D\mathbf v_4=(1,-1)^\top$. Így $A_\varepsilon^\top A_\varepsilon=G+\varepsilon^2D^\top D$ ugyanazokkal a sajátvektorokkal rendelkezik. A sajátértékek négyzetgyökei a **szinguláris értékek**.

$$
\sigma_1=\sqrt{4+2\varepsilon^2},\qquad
\sigma_2=\sigma_3=\sqrt2,\qquad
\sigma_4=\sqrt2\,\varepsilon.
$$

A szingulárisérték-felbontás (SVD) bal oldali vektorai a mérési térben vannak. Pozitív szinguláris értékre $\mathbf u_i=A_\varepsilon\mathbf v_i/\sigma_i$. A felbontásból a Moore–Penrose-féle pszeudoinverz hatása is leolvasható. A súlyozott adatot jelölje $\mathbf y_\varepsilon$.

$$
A_\varepsilon=\sum_{\sigma_i>0}\sigma_i\mathbf u_i\mathbf v_i^\top,
\qquad
\hat{\mathbf x}=\sum_{\sigma_i>0}
\frac{\mathbf u_i^\top\mathbf y_\varepsilon}{\sigma_i}\mathbf v_i.
$$

Ha az átlók teljesen hiányoznak, a negyedik tag kimarad. A minimális normájú megoldás $5\mathbf v_1+\mathbf v_2$, a 2. rész $t=3$ képe. A nullára állított együttható a megoldásválasztás következménye. Az eredeti képen ez az együttható 2 volt.

Ha $\varepsilon=0{,}01$, akkor $\sigma_4\approx0{,}01414$. A $\mathbf u_4$ irányú 0,02 nagyságú adathiba a képen $0{,}02/\sigma_4\approx1{,}414$ normájú hibát okoz. Pixelenként ez körülbelül $\pm0{,}707$. A rendszer már teljes oszloprangú, de az inverz feladat rosszul kondicionált. A kettes normához tartozó kondíciószám $\sigma_1/\sigma_4\approx141{,}4$.

### 6. Regularizáció – mennyit higgyünk a mérésnek?

A gyengén mért komponens visszaállítása könnyen több hibát vihet a képbe, mint amennyit megszüntet. A Tikhonov-regularizáció a mérési eltérés mellett a megoldás méretét is bünteti. Az áttekinthetőség kedvéért most $K=A_\varepsilon$ és $\mathbf y=\mathbf y_\varepsilon$. Legyen $\lambda>0$.

$$
\hat{\mathbf x}_\lambda=\arg\min_{\mathbf x}
\left(\|K\mathbf x-\mathbf y\|_2^2+\lambda^2\|\mathbf x\|_2^2\right).
$$

A gradiens $2K^\top(K\mathbf x-\mathbf y)+2\lambda^2\mathbf x$. A nullahelyen kapott normálegyenlet mátrixának minden sajátértéke legalább $\lambda^2$. A megoldás ezért a nulltér jelenlétében is egyértelmű. Az inverzt sajátvektorbázisban felírva

$$
\hat{\mathbf x}_\lambda
=(K^\top K+\lambda^2 I)^{-1}K^\top\mathbf y
=\sum_{\sigma_i>0}
\underbrace{\frac{\sigma_i^2}{\sigma_i^2+\lambda^2}}_{f_i}
\frac{\mathbf u_i^\top\mathbf y}{\sigma_i}\mathbf v_i.
$$

Az $f_i$ szűrőtényező megmutatja, mennyit tartunk meg az adott komponens regularizálatlan becsléséből. Az előző példában $\sigma_4^2=0{,}0002$. Válasszuk $\lambda=0{,}02$ értéket. Ekkor $f_4=1/3$, míg a függőleges és vízszintes sávokra $f_2=f_3\approx0{,}9998$. [Jensen és Hansen a spektrális szűrésről](https://www2.imm.dtu.dk/pubdb/edoc/imm4504.pdf)

**Mikor éri meg a torzítás?** Legyen a valódi képi együttható $c_i$, a vetített adatzaj nulla átlagú, szórása $\tau$. A négyzetes hiba várható értéke a torzítás négyzetére és a varianciára bomlik.

$$
\mathbb E(\hat c_i-c_i)^2=(1-f_i)^2c_i^2+
\frac{f_i^2\tau^2}{\sigma_i^2}.
$$

A sakktáblára $c_4=2$. Ha $\tau=0{,}02$, szűrés nélkül a hiba várható négyzete 2, a választott szűréssel $16/9+2/9=2$. A látható zaj csökkenése itt éppen annyiba kerül, amennyit a torzítással veszítünk. Ha a zajszórás kétszeresére nő, a két érték már 8 és $24/9$.

Az ismeretlen $c_i$ miatt a legjobb szűrés közvetlenül nem számítható ki a képletből. A regularizáció erősségét ezért például független ellenőrző méréseken becsült hibával lehet megválasztani.

### 7. Hány bitet ér egy új mérési irány?

A 2. részben egyetlen bitet próbáltunk kiolvasni két lehetséges képből. Most engedjük meg, hogy a sakktáblaminta $C$ együtthatója folytonosan változzon. Tegyük fel, hogy az eddigi adatok mellett $C$ normális eloszlású, varianciája $v$. Az új mérés legyen $Y=gC+N$, ahol $N$ független, nulla átlagú, $\tau^2$ varianciájú normális zaj.

A mérés előtti $Y$ varianciája $g^2v+\tau^2$. Ha $C$ ismert, csak a zaj varianciája marad. A normális eloszlás differenciális entrópiája $h_2(Y)=\frac12\log_2(2\pi e\,\mathrm{Var}(Y))$. A különbségben a mértékegységtől függő tag kiesik.

$$
I_2(C;Y)=h_2(Y)-h_2(Y\mid C)
=\frac12\log_2\left(1+\frac{g^2v}{\tau^2}\right).
$$

Válasszuk $v=3$, $\tau^2=1$ értékeket, és tekintsük az összes többi képi együtthatót ismertnek. Egy újabb vízszintes sugárra $g=0$, ezért a nyereség nulla bit. A normalizált főátlóra $g=1$, így a nyereség pontosan egy bit. A mérés után a variancia $(1/v+g^2/\tau^2)^{-1}=3/4$. A szórás felére csökkent.

**Többdimenziós tervezés.** Ha az aktuális képi bizonytalanságot a $\Gamma$ kovarianciamátrix írja le, az új mérések mátrixa $K$, a független Gauss-zaj kovarianciája $\tau^2 I$, akkor a várható információnyereség

$$
I_2(\mathbf X;\mathbf Y)=\frac12\log_2\det
\left(I+\tau^{-2}K\Gamma K^\top\right).
$$

A determináns a sajátértékek szorzata. A logaritmus ezt az egyes független mérési irányok hozzájárulásainak összegévé alakítja. Ez a [Bayes-féle D-optimalitás](https://arxiv.org/abs/2212.11466) alapja.

**A fotonszámlálás korrekciója.** A nyers [CT-adatok egyszerű Poisson-modelljében](https://pmc.ncbi.nlm.nih.gov/articles/PMC3971828/) $N_i$ várható értéke $\nu_i=N_{0,i}\exp(-\mathbf a_i^\top\mathbf x)$. Független számlálásokra a Fisher-információs mátrix

$$
J(\mathbf x)=\sum_i\frac{\nabla\nu_i\,\nabla\nu_i^\top}{\nu_i}
=A^\top\mathrm{diag}(\nu_i)A.
$$

A 3. rész normálmátrixa így a várható fotonszámokkal súlyozva tér vissza. Azonos geometriai érzékenység mellett a kevesebb átjutó foton kisebb statisztikai információt jelent.

### 8. A mátrixoktól a szűrt visszavetítésig

A folytonos, párhuzamos sugaras modellben $\mathbf n_\theta=(\cos\theta,\sin\theta)$ a sugárra merőleges egységvektor, $s$ a sugár előjeles távolsága az origótól. A vetületet a Radon-transzformáció adja. A Dirac-delta a megfelelő egyenesre korlátozza az integrálást.

$$
p_\theta(s)=\int_{\mathbb R^2}\mu(\mathbf r)
\delta(s-\mathbf r\cdot\mathbf n_\theta)\,\mathrm d^2\mathbf r.
$$

Vegyük a vetület egydimenziós Fourier-transzformáltját az $e^{-2\pi i\nu s}$ konvencióval. Először $s$ szerint integrálva a delta helyére a megfelelő exponenciális tényező kerül.

$$
\widehat p_\theta(\nu)
=\int_{\mathbb R^2}\mu(\mathbf r)e^{-2\pi i\nu\mathbf r\cdot\mathbf n_\theta}
\,\mathrm d^2\mathbf r
=\widehat\mu(\nu\mathbf n_\theta).
$$

Ez a **Fourier-szelettétel**. Egyetlen vetület a kép kétdimenziós frekvenciasíkjának egy origón átmenő egyenesét adja meg. A kétdimenziós inverz Fourier-integrálban áttérünk a $\boldsymbol\xi=\nu\mathbf n_\theta$ koordinátákra, ahol $0\leq\theta<\pi$ és $\nu$ mindkét előjelet felveheti. A Jacobi-determináns abszolút értéke $|\nu|$. Innen ered a rámpaszűrő.

$$
\mu(\mathbf r)=\int_0^\pi
\underbrace{\int_{-\infty}^\infty |\nu|\,\widehat p_\theta(\nu)
e^{2\pi i\nu\mathbf r\cdot\mathbf n_\theta}\,\mathrm d\nu}_{\text{szűrt vetület a megfelelő helyen}}
\,\mathrm d\theta.
$$

**Az 1. ábra reprodukálása.** A mellékelt [Node.js-program](01-07-ct-demo.cjs) öt körlap összegéből képez $128\times128$ pixeles referenciaábrát. Egy $r$ sugarú kör középpontjától $d<r$ távolságban futó egyenes húrja $2\sqrt{r^2-d^2}$. Így a vetületek analitikusan számíthatók. A program 128 detektorpozíciót, diszkrét Ram–Lak-szűrést és lineáris interpolációt használ.

| Irányok száma | Szögköz | Négyzetes középhiba gyöke (RMSE) |
|---:|---:|---:|
| 12 | 15° | 0,12063 |
| 180 | 1° | 0,04192 |

A hibát a teljes képen, a megjelenítéshez használt levágás előtt számoltuk. A sűrűbb szögmintavétel mellett is marad hiba a véges detektorköz és az interpoláció miatt. A két kísérlet a geometriai mintavételt hasonlítja össze. A fotonok véges számából származó zajt egyik sem modellezi.

A kiegészítések mappájában a `node 01-07-ct-demo.cjs` parancs újragenerálja az 1. ábrát és kiírja a két RMSE-értéket. Külön csomag telepítése nem szükséges.

**Kapcsolódó jegyzetek** · [Információ az emberi agyban](01-03-informacio-az-agyban.md) · [Jel, adat, információ](../01-bevezetes.md)

