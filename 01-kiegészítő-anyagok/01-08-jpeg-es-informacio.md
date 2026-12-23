# I.1-08. Képtömörítés és információ – JPEG

### 1. Hogyan lesz 64 képpontból 71 bit?

Vegyünk egy szürkeárnyalatos képet, amelyen két éles határvonal keresztezi egymást. A bal oldal világosabb a jobbnál, a felső rész kissé világosabb az alsónál. A képet egyetlen $8\times8$ méretű mátrix írja le. Az első négy sor azonos, akárcsak az utolsó négy.

$$
P=\begin{pmatrix}
180&180&180&180&116&116&116&116\\
180&180&180&180&116&116&116&116\\
180&180&180&180&116&116&116&116\\
180&180&180&180&116&116&116&116\\
164&164&164&164&100&100&100&100\\
164&164&164&164&100&100&100&100\\
164&164&164&164&100&100&100&100\\
164&164&164&164&100&100&100&100
\end{pmatrix}.
$$

Képpontonként nyolc bittel a nyers adatmennyiség 512 bit. A mellékelt program a blokkot 71 biten kódolja, a [teljes JPEG-fájl](abrak/01-08-blokk.jpg) mérete mégis 335 bájt. A látszólagos ellentmondás feloldásához három különböző feladatot kell nyomon követnünk.

| Művelet | Mit változtat meg? | Mit lehet pontosan visszaállítani? |
|---|---|---|
| Báziscsere | A képpontokat frekvencia-együtthatókra cseréli | Ideális aritmetikával az eredeti képet |
| Kvantálás | Az együtthatókat véges lépésekre kerekíti | A kvantálási tartományt |
| Entrópiakódolás | A gyakori mintázatokat rövid bitsorozatokkal írja le | A kvantált egész számokat |

Az [ITU-T T.81 szabvány](https://www.itu.int/itu-t/recommendations/rec.aspx?id=2633&lang=en) több eljárást határoz meg. Itt a nyolcbites, szekvenciális, Huffman-kódolású **baseline JPEG** egykomponensű esetét vizsgáljuk. Színes képnél a világosság és a színkülönbségek külön komponensekbe kerülhetnek. A színfelbontás csökkentése további veszteséget okozhat, ezt most kizárjuk a kísérletből.

A CT-jegyzetben olyan sajátvektort találtunk, amelynek amplitúdóját a mérés egyáltalán nem érzékelte. A JPEG kiinduló helyzete más. A teljes kép ismert. Most mi döntjük el, mely összetevőit milyen pontossággal őrizzük meg.

### 2. A koszinuszbázis mint sajátvektorrendszer

Miért éppen koszinuszokkal érdemes egy rövid képsort felbontani? Legyen $\mathbf x$ nyolc szomszédos képpont oszlopvektora. Mérjük a sor egyenetlenségét a szomszédos értékek különbségének négyzetösszegével. Ha $D$ az első differenciákat képző $7\times8$ mátrix, akkor

$$
\|D\mathbf x\|_2^2=\sum_{j=0}^{6}(x_{j+1}-x_j)^2
=\mathbf x^\top L\mathbf x,\qquad
L=D^\top D=
\begin{pmatrix}
1&-1&&&\\
-1&2&-1&&\\
&\ddots&\ddots&\ddots&\\
&&-1&2&-1\\
&&&-1&1
\end{pmatrix}.
$$

Az első és utolsó átlóelem azért 1, mert a két szélső pixelnek csak egy-egy szomszédja van a blokkban. Ez az apró eltérés határozza meg a megfelelő peremfeltételt. Az $L$ mátrix ortonormált sajátvektorait soronként írjuk a $C$ mátrixba.

$$
C_{kj}=\alpha_k\cos\!\left[\frac{\pi k}{8}\left(j+\frac12\right)\right],
\quad \alpha_0=\frac1{\sqrt8},\quad
\alpha_k=\frac12\ (k>0),\qquad 0\leq k,j<8.
$$

**Sajátértékek levezetése.** Legyen $\omega=\pi k/8$ és $v_j=\cos[\omega(j+1/2)]$. A belső pontokon a koszinusz összeadási képlete szerint $v_{j-1}+v_{j+1}=2\cos\omega\,v_j$. A széleken a tükrözött folytatás $v_{-1}=v_0$ és $v_8=v_7$, ezért a szélső sorokban is ugyanazt a sajátértéket kapjuk.

$$
L\mathbf v_k=\lambda_k\mathbf v_k,\qquad
\lambda_k=2-2\cos\frac{\pi k}{8}
=4\sin^2\frac{\pi k}{16}.
$$

Az állandó sor sajátértéke nulla. A gyorsan váltakozó sorokhoz nagy sajátérték tartozik. Ha $\mathbf f=C\mathbf x$, akkor $\|D\mathbf x\|^2=\sum_k\lambda_k f_k^2$. Ebből közvetlenül következik, hogy $m\geq1$ esetén

$$
\sum_{k=m}^7 f_k^2\leq\frac{\|D\mathbf x\|^2}{\lambda_m}.
$$

Sima képsorban tehát korlátozott energia juthat a magas frekvenciákra. Ez az egyik matematikai indok a II. típusú diszkrét koszinusztranszformáció (DCT-II) használatára. [Gilbert Strang levezetése a peremfeltételekről](https://math.mit.edu/~gs/papers/dct-old.pdf)

### 3. Kétdimenziós DCT és mátrixinverz

Első lépésként minden képpontból kivonunk 128-at. Legyen $\mathbf 1$ a nyolc egyesből álló oszlopvektor és $X=P-128\mathbf 1\mathbf 1^\top$. A $C$ mátrix sorai ortonormáltak, így $CC^\top=C^\top C=I$. Az inverz közvetlenül a transzponáltból adódik.

$$
F=CXC^\top,\qquad C^{-1}=C^\top,\qquad X=C^\top FC.
$$

A jobb oldali szorzás az egyes sorokat, a bal oldali az oszlopokat transzformálja. A két egydimenziós művelet sorrendje felcserélhető. A $u$ sorindex a függőleges, a $v$ oszlopindex a vízszintes változás frekvenciáját jelöli.

![Öt koszinuszminta az állandó képtől a két irányban gyorsan váltakozó mintáig.](abrak/01-08-dct.svg)

*1. ábra. Öt báziskép a 64 közül. A középszürke a nullát jelöli, a kontraszt a mintázatok láthatóságát szolgálja. A (0, 1) minta balról jobbra, az (1, 0) fentről lefelé változik.*

Az első együttható az egyenáramú vagy **DC-összetevő**. A másik 63 az **AC-összetevő**. Mivel az első báziskép minden értéke $1/8$, a 140 átlagú példablokkra

$$
F_{00}=\frac18\sum_{i,j}X_{ij}=8(140-128)=96.
$$

**Miért marad üres a mátrix belseje?** Legyen $\mathbf s=(1,1,1,1,-1,-1,-1,-1)^\top$. A teljes eltolt blokk három egy rangú mátrix összegeként írható fel.

$$
X=12\mathbf 1\mathbf 1^\top
+32\mathbf 1\mathbf s^\top+8\mathbf s\mathbf 1^\top.
$$

Mivel $C\mathbf 1=\sqrt8\,\mathbf e_0$, minden tag transzformáltjában csak az első sor vagy az első oszlop lehet nem nulla. Az antiszimmetrikus $\mathbf s$ vetülete a páros indexű koszinuszokra nulla. Így a 64 számból legfeljebb kilenc marad.

A Frobenius-norma invariáns az ortogonális szorzásokra, tehát $\|F\|_F^2=\|X\|_F^2=78\,848$. A DCT eddig pusztán átrendezte az energiát. A pontosan nulla együtthatók elhagyása ennél a különleges képnél még veszteségmentes volna.

### 4. Kvantálás és az elvesző információ mérése

A JPEG minden frekvenciához pozitív egész $Q_{uv}$ lépésközt rendel. Az osztás és a visszaszorzás elemenként történik. A program a legközelebbi egészre, pontos félértéknél nullától távolodva kerekít.

$$
Z_{uv}=\operatorname{round}\!\left(\frac{F_{uv}}{Q_{uv}}\right),
\qquad \widehat F_{uv}=Q_{uv}Z_{uv}.
$$

A példában a T.81 szabvány K mellékletének világosságkomponenshez közölt K.1 mintatábláját használjuk. Az alábbi táblázat a DCT mind a kilenc nem nulla együtthatóját mutatja. A frekvenciaindexek nullától indulnak.

| $(u,v)$ | $F_{uv}$ | $Q_{uv}$ | $Z_{uv}$ | $\widehat F_{uv}$ |
|---|---:|---:|---:|---:|
| (0, 0) | 96,000 | 16 | 6 | 96 |
| (0, 1) | 231,969 | 11 | 21 | 231 |
| (1, 0) | 57,992 | 12 | 5 | 60 |
| (0, 3) | −81,457 | 16 | −5 | −80 |
| (3, 0) | −20,364 | 14 | −1 | −14 |
| (0, 5) | 54,428 | 40 | 1 | 40 |
| (5, 0) | 13,607 | 24 | 1 | 24 |
| (0, 7) | −46,141 | 61 | −1 | −61 |
| (7, 0) | −11,535 | 72 | 0 | 0 |

Az utolsó összetevő eltűnik. Az előző megmarad, de az amplitúdója túl nagy lesz. Ezért a rekonstrukcióban az él mellett túllövés is megjelenhet. Az inverz DCT, a 128 visszaadása és az egészre kerekítés után a példaprogram első sora

$$
(181,\ 186,\ 180,\ 183,\ 118,\ 122,\ 115,\ 121).
$$

**Hol mérhető a hiba?** A képtérben még a végső pixelkerekítés és a $[0,255]$ intervallumra korlátozás előtt pontosan teljesül a Parseval-azonosság.

$$
\frac1{64}\|X-C^\top\widehat FC\|_F^2
=\frac1{64}\sum_{u,v}(F_{uv}-\widehat F_{uv})^2.
$$

A teljes négyzetes torzítás ezért a frekvenciatérben is kiszámítható. A végső egész képpontokra a program 11,6875 átlagos négyzetes hibát mér. A különböző dekódolók egész aritmetikájú inverz DCT-je kis kerekítési eltérést okozhat.

### 5. A frekvenciamátrixból szimbólumsorozat lesz

A kvantált blokkban nyolc nem nulla szám maradt. Ha a 64 helyen külön-külön jeleznénk egy bittel, hogy az érték nulla-e, csak a pozíciók leírása 64 bitet foglalna el. A JPEG a szomszédos blokkok DC-értékeinek hasonlóságát és az AC-tartomány hosszú nullasorozatait használja ki.

**DC-előrejelzés.** A kódoló az azonos komponens előző kvantált DC-értékét vonja ki az aktuálisból. A vizsgált kép első blokkjánál a prediktor nulla, így a különbség $6-0=6$. Ha a következő blokk DC-értéke 7 lenne, már csak az 1 különbséget kellene kódolni. Újraindítási pontnál a prediktor ismét nulláról indul.

**Cikkcakkos bejárás.** A JPEG a mátrix ferde átlóin felváltva halad a két irányban. Az első négy sor és oszlop alábbi részletében a számok a bejárási sorszámot mutatják. A 0 a DC helye.

$$
\begin{pmatrix}
0&1&5&6&\cdots\\
2&4&7&13&\cdots\\
3&8&12&17&\cdots\\
9&11&18&24&\cdots\\
\vdots&\vdots&\vdots&\vdots&\ddots
\end{pmatrix}
$$

A példablokk nem nulla AC-értékei az 1., 2., 6., 9., 15., 20. és 28. helyre kerülnek. A 2. és 6. között három nulla van, ezért a 6. helyen álló $-5$ értéket három átugrott nullával együtt írjuk le.

| Bejárási hely | 1 | 2 | 6 | 9 | 15 | 20 | 28 |
|---|---:|---:|---:|---:|---:|---:|---:|
| Érték | 21 | 5 | −5 | −1 | 1 | 1 | −1 |
| Előtte álló nullák | 0 | 0 | 3 | 2 | 5 | 4 | 7 |
| Amplitúdóbitek száma | 5 | 3 | 3 | 1 | 1 | 1 | 1 |

A nem nulla $a$ érték méretkategóriája $s=\lfloor\log_2|a|\rfloor+1$. Az AC Huffman-szimbólum a nullák $r$ számából és az $s$ kategóriából áll. A két négybites mező együtt a $16r+s$ táblázatindexet adja.

Két különleges jel teszi teljessé a leírást. A $(15,0)$ jel 16 egymást követő nullát képvisel. A $(0,0)$ blokkzáró jel, az EOB azt közli, hogy az összes hátralévő együttható nulla. A példában az utolsó 35 helyet egyetlen EOB zárja le.

### 6. Huffman-kódolás bitről bitre

Egy bináris prefixkódban egyetlen kódszó sem kezdete másik kódszónak. A dekódoló így elválasztójelek nélkül, balról jobbra olvasva felismeri a következő szimbólumot. A Huffman-algoritmus az adott gyakoriságokra minimális várható hosszúságú bináris prefixkódot épít a két legkisebb súlyú csomópont ismételt összevonásával.

Legyen egy egyszerű forrás négy szimbólumának valószínűsége $1/2,1/4,1/8,1/8$. A 0, 10, 110, 111 kód használatával az átlaghossz $1{,}75$ bit, pontosan a Shannon-entrópia. Általános véges, legalább két pozitív valószínűségű szimbólumot tartalmazó forrásra a korlátozás nélküli optimális prefixkódra $H_2\leq\bar L<H_2+1$.

A JPEG-ben a kódhossz legfeljebb 16 bit, és a csupa egyes kódszó tiltott. A példaprogram előre megadott, kanonikus táblákat használ a [T.81 K mellékletéből](https://www.itu.int/itu-t/recommendations/rec.aspx?id=2633&lang=en). Ezek az egyetlen példablokk empirikus gyakoriságaira nem feltétlenül optimálisak.

**A negatív érték ábrázolása.** A Huffman-kód után pontosan $s$ további bit következik. Pozitív $a$ esetén ezek $a$ bináris számjegyei, negatív esetén a $2^s-1+a$ számot adjuk meg $s$ biten. Így $+5$ kódja 101, míg $-5$ esetén $7-5=2$, vagyis 010.

| Szimbólum | Érték | Huffman-kód | További bitek | Hossz |
|---|---:|---|---|---:|
| DC, 3. kategória | 6 | 100 | 110 | 6 |
| (0, 5) | 21 | 11010 | 10101 | 10 |
| (0, 3) | 5 | 100 | 101 | 6 |
| (3, 3) | −5 | 111111110101 | 010 | 15 |
| (2, 1) | −1 | 11100 | 0 | 6 |
| (5, 1) | 1 | 1111010 | 1 | 8 |
| (4, 1) | 1 | 111011 | 1 | 7 |
| (7, 1) | −1 | 11111010 | 0 | 9 |
| EOB | — | 1010 | — | 4 |

A kétféle táblában a 100 bitsorozat különböző feladatot lát el. A dekódoló tudja, hogy éppen a DC vagy az AC részt olvassa. A kilenc sor hossza összesen **71 bit**. A dekódolás után a 4. rész teljes kvantált mátrixa pontosan visszakapható.

### 7. Mennyi információt takarít meg a báziscsere?

Ha egy diszkrét véletlen képtömböt pontos, kölcsönösen egyértelmű transzformációnak vetünk alá, az együttes Shannon-entrópia változatlan. Folytonos modellben az invertálható lineáris leképezés a differenciális entrópiát a determináns abszolút értékének logaritmusával változtatja meg. A kétdimenziós DCT vektorizált mátrixa $U=C\otimes C$ ortogonális, ezért ez a tag is nulla.

$$
h_2(U\mathbf X)=h_2(\mathbf X)+\log_2|\det U|=h_2(\mathbf X).
$$

A nyereség ott jelentkezik, ahol a kódoló az egyes komponenseket külön kezeli. Két egységnyi varianciájú, közösen normális eloszlású szomszédos képpont korrelációja legyen $\rho$. A kovarianciamátrix és sajátértékei

$$
\Sigma=\begin{pmatrix}1&\rho\\\rho&1\end{pmatrix},
\qquad \lambda_+=1+\rho,\qquad \lambda_-=1-\rho.
$$

A két normalizált sajátvektor a képpontok összegét és különbségét képezi. Ez pontosan a kétpontos DCT. A két transzformált komponens korrelálatlan, és a Gauss-feltevés miatt független is. A külön kódolt változók differenciális entrópiáinak összegének csökkenése a báziscsere során a két pixel kölcsönös információjával egyezik meg.

$$
\Delta h=-\frac12\log_2(1-\rho^2).
$$

Ha $\rho=0{,}95$, a különbség körülbelül 1,68 bit képpontpáronként, vagyis 0,84 bit képpontonként. Ez finom, azonos lépésű skalárkvantálás és ideális külön entrópiakódolás mellett értelmezhető közelítő bitnyereség. A tényleges JPEG blokkra ezt az értéket nem vihetjük át közvetlenül.

**A bitráta és a torzítás kapcsolata.** Egy adott együttható finom, egyenletes kvantálásánál $D_i\approx Q_i^2/12$ és $R_i\approx h_2(F_i)-\log_2 Q_i$. Legyen $w_i>0$ a hiba érzékelési súlya és $\beta>0$ egy bit költsége. A súlyozott torzítás és a bitköltség összegét minimalizálva

$$
\frac{\partial}{\partial Q_i}(w_iD_i+\beta R_i)=0
\quad\Longrightarrow\quad Q_i^2\approx\frac{6\beta}{w_i\ln2}.
$$

Nagy érzékelési súlyhoz kisebb lépésköz tartozik. A közelítés durva kvantáláskor, különösen a nullára kerekített együtthatóknál pontatlanná válik. [Wiegand és Schwarz a transzformációs kódolásról](https://web.stanford.edu/class/ee398a/BookWiegandSchwarz.pdf)

### 8. Reprodukálható kísérlet valódi JPEG-fájlokkal

A mellékelt [Node.js-kódoló](01-08-jpeg-demo.cjs) a képmátrixból maga számítja a DCT-t, a kvantált értékeket, a kanonikus Huffman-kódokat és a JPEG-fájl bájtjait. A kiegészítések mappájában a `node 01-08-jpeg-demo.cjs` parancs külső csomagok nélkül újragenerálja a négy képet, és kiírja a kódolási adatokat.

**Az első blokk elszámolása.** A 71 bitet egy 1-es kitöltőbit zárja le. A kapott kilenc bájt hexadecimálisan `9B 55 97 FD 57 1E BD FE 95`. Ha a tömörített adatokban FF bájt fordulna elő, utána 00 bájtot kellene beszúrni, hogy a dekódoló megkülönböztesse a fájl vezérlőjelölőitől. Ebben a blokkban erre nincs szükség.

A kezdő- és végjelölő együtt 4 bájt, a JFIF alkalmazásszegmens 18, a kvantálási tábla szegmense 69, a keretfejléc 13, a két Huffman-tábla közös szegmense 212, a pásztázási fejléc 10 bájt. Ezek összege 326 bájt. A kilenc adatbájttal együtt a fájl **335 bájt**, míg a nyers képpontok mindössze 64 bájtot foglalnak el.

**Nagyobb kép.** A második kísérletben egy $128\times128$ méretű mesterséges képen világosságátmenet, kör alakú élek és változó frekvenciájú csíkok találhatók. A 256 blokk közös táblákat használ. A K.1 tábla elemeit a megadott számmal szorozzuk, kerekítjük és az 1–255 tartományra korlátozzuk.

| Finom, 0,25× | Alap, 1× | Durva, 4× |
|---|---|---|
| ![Finoman kvantált kép](abrak/01-08-finom.jpg) | ![Alapbeállítású kép](abrak/01-08-alap.jpg) | ![Durván kvantált kép](abrak/01-08-durva.jpg) |
| 3598 bájt | 1983 bájt | 1139 bájt |
| 3616 nem nulla AC | 1887 nem nulla AC | 823 nem nulla AC |
| 41,50 dB | 34,79 dB | 29,83 dB |

A csúcsjel–zaj-viszony $\mathrm{PSNR}=10\log_{10}(255^2/\mathrm{MSE})$, ahol az MSE az eredeti és a program által visszaállított egész képpontok átlagos négyzetes eltérése. A durva beállításnál a fájl a nyers 16 384 bájt körülbelül 7%-a. Az élek körüli hullámzás és a szomszédos blokkok eltérő hibái ugyanakkor láthatóbbá válnak.

**Kapcsolódó jegyzetek** · [CT és inverz problémák](01-07-ct-es-inverz-problemak.md) · [Jel, adat, információ](../01-bevezetes.md)

