# I.1-12. Hibajavító kódolás – QR és Reed–Solomon

### 1. Mikor könnyebb 24 hibát javítani, mint négyet?

A három QR-ábra ugyanabból az üzenetből készült. A középsőn 24, a jobb szélsőn mindössze négy fekete vagy fehér négyzet színét fordítottuk meg. Ezeket a legkisebb négyzeteket **moduloknak** nevezzük. Próbáljuk meg leolvasni mindhárom ábrát, majd hasonlítsuk össze az eredményt a méréssel.

| Eredeti | 24 megfordított modul | 4 megfordított modul |
|---|---|---|
| ![Az ép QR-kód](abrak/01-12-ep.svg) | ![Három bájt összes bitje hibás](abrak/01-12-harom.svg) | ![Négy bájtban egy-egy bit hibás](abrak/01-12-negy.svg) |
| INFORMATIKA | INFORMATIKA | Nincs találat |

*1. ábra. A feliratok a jsQR olvasó eredményei az SVG-kből előállított 290×290 képpontos rasztereken. Más olvasóval vagy fényképezéskor a mintavétel is befolyásolhatja a kimenetet.*

A különbség kulcsa a **hiba mértékegysége**. A bemutatott Reed–Solomon-kód nyolcbites szimbólumokkal dolgozik. Ha ugyanazon bájt mind a nyolc bitje megváltozik, egy szimbólum hibás. Ha négy különböző bájtban egyetlen bit fordul át, négy szimbólum hibás. A középső ábra az első eset háromszorosát mutatja.

Az I.1-11. jegyzetben az ismétlődés csökkentésével rövidítettük a leírást. Most tudatosan meghosszabbítjuk. A cél olyan ellenőrző összefüggések létrehozása, amelyek alapján a vevő a hibák helyét és értékét is meg tudja határozni.

Jelölje $M$ az üzenetet, $C=f(M)$ a hibamentes kódszót. Ha a kódoló determinisztikus és injektív, akkor $H_2(C)=H_2(M)$. A kódszó hosszabb lett, az üzenet Shannon-entrópiája változatlan. A többlet abból ered, hogy a lehetséges jelsorozatoknak csak egy kis része érvényes kódszó.

A továbbiakban azt vezetjük le, hogyan találhatja meg a vevő a három hibás bájtot az eredeti szöveg ismerete nélkül. Az ábrákon a helymeghatározó és formátumjeleket szándékosan érintetlenül hagytuk.

### 2. A szövegtől a 21×21-es modulmátrixig

A QR Code Model 2 első verziója oldalanként 21 modult tartalmaz. Az L hibajavítási szintet választjuk. A [verzióhoz tartozó blokktáblázat](https://www.thonky.com/qr-code-tutorial/error-correction-table) szerint itt egyetlen Reed–Solomon-blokk van. A 19 adatbájthoz 7 ellenőrző bájt tartozik, vagyis összesen 208 bit kerül az adatpozíciókra.

**Mit jelent a 19 adatbájt?** A példában bájtmódot választunk, hogy a szöveg és a bitek közötti kapcsolat könnyen ellenőrizhető legyen. A nagybetűs szóhoz az alfanumerikus mód is használható lenne. A táblázat a választott kódolás lépéseit mutatja.

| Mező | Tartalom | Hossz |
|---|---|---:|
| Módjelző | 0100, bájtmód | 4 bit |
| Hossz | 00001011, azaz 11 bájt | 8 bit |
| Üzenet | INFORMATIKA, ASCII-bájtokkal | 88 bit |
| Lezárás | 0000 | 4 bit |
| Kitöltés | EC és 11 hexadecimális bájtok felváltva | 48 bit |

A lezárás után 104 bitnél járunk, ami már bájthatár. A fennmaradó hat helyre kerül a kitöltés. A 19 tízes számrendszerbeli adatérték két sorba tördelve

$$
\begin{aligned}
&(64,180,148,228,100,245,36,212,21,68,\\
&\qquad 148,180,16,236,17,236,17,236,17).
\end{aligned}
$$

Az első bájt 01000000, tehát 64. A következő a hosszmező alsó négy bitjéből és az I betű felső négy bitjéből áll. A 10110100 értéke 180. A karakterhatárok és a hibajavítás bájthatárai így négy bittel eltolódnak.

**Elhelyezés.** A három nagy sarokjel, az elválasztók, az időzítő minták, a formátumadatok és a rögzített sötét modul együtt $441-208=233$ helyet foglalnak el. Az adatbitek a jobb alsó saroktól indulva oszloppárokban, váltakozó irányban járják be a szabad helyeket.

A program az összehasonlíthatóság érdekében a 0. maszkot rögzíti. Ahol a sor- és oszlopindex összege páros, az adatbitet megfordítja. A vevő ugyanezzel a művelettel távolítja el a maszkot. A teljes kódolási eljárásban a nyolc maszkjelölt mintázati büntetése alapján lehet választani. [Nayuki QR-kódolója és dokumentációja](https://www.nayuki.io/page/qr-code-generator-library)

### 3. Egy bájt mint a 256 elemű véges test eleme

A hibajavításhoz olyan számrendszert keresünk, amelyben a bájtok összeadhatók, szorozhatók, és minden nem nulla elemmel oszthatunk. A maradékos számolás modulo 256 erre alkalmatlan. Például $2\cdot128\equiv0\pmod{256}$, holott egyik tényező sem nulla. A 2-nek ebben a gyűrűben nincs multiplikatív inverze.

A QR-kód Reed–Solomon-eljárása a két elemű test feletti polinomokból építkezik. A bájt bitjei a polinom együtthatói. A 0x83 binárisan 10000011, tehát $u^7+u+1$. A számításokat az alábbi irreducibilis polinom szerinti maradékosztályokban végezzük.

$$
\mathbb F_{256}=\mathbb F_2[u]/(p(u)),\qquad
p(u)=u^8+u^4+u^3+u^2+1.
$$

A modulus hexadecimális alakja 0x11D. Az összeadás és kivonás egyaránt bitenkénti kizáró vagy, mert $1+1=0$ a két elemű testben. Ezért minden elem saját additív inverze. Például $228\oplus128=100$, majd $100\oplus128=228$.

**Szorzás kézzel.** Jelölje $\alpha$ az $u$ maradékosztályát, amelynek bájtértéke 2. Az $\alpha$-val szorzás egy balra léptetést jelent, szükség esetén redukcióval. A 128 értéket képviselő $u^7$ esetében

$$
\alpha\cdot u^7=u^8\equiv u^4+u^3+u^2+1
\pmod{p(u)}.
$$

Az eredmény $16+8+4+1=29$. A programban ugyanez a kilencbites 0x100 és 0x11D kizáró vagy műveletével 0x1D. A számítás során soha nincs szükség lebegőpontos kerekítésre.

**Osztás és diszkrét logaritmus.** Ennél a modulusnál $\alpha$ primitív elem. A program ellenőrzi, hogy $\alpha^0,\ldots,\alpha^{254}$ mind különböző. Ezzel mind a 255 nem nulla elem előáll, és $\alpha^{255}=1$. Következésképp

$$
a^{-1}=a^{254}\quad(a\ne0),\qquad
\frac{\alpha^i}{\alpha^j}=\alpha^{(i-j)\bmod255}.
$$

A következő részekben két különböző polinomváltozó szerepel. Az $u$ egyetlen bájt belső szerkezetét írja le. A $z$ hatványai már a teljes kódszón belüli pozíciókat jelölik. [A QR-kód véges testbeli aritmetikája](https://www.thonky.com/qr-code-tutorial/error-correction-coding)

### 4. Hét ellenőrző bájt előállítása polinomosztással

Olvassuk a 19 adatbájtot egy polinom együtthatóiként, legelöl a legmagasabb fokú taggal. A 2. rész számaival $m(z)=64z^{18}+180z^{17}+\cdots+236z+17$. Hét helyet kell fenntartanunk a végén, ezért először megszorozzuk a polinomot $z^7$-nel.

A QR-példa generátorpolinomja az egymást követő $\alpha^0,\ldots,\alpha^6$ elemeket választja gyöknek. A [generátorpolinom](https://www.thonky.com/qr-code-tutorial/generator-polynomial-tool) együtthatóit itt a bájtok tízes számrendszerbeli értékével adjuk meg, nem az $\alpha$ hatványkitevőivel.

$$
\begin{aligned}
g(z)&=\prod_{j=0}^{6}(z-\alpha^j)\\
&=z^7+127z^6+122z^5+154z^4\\
&\quad+164z^3+11z^2+68z+117.
\end{aligned}
$$

Az első két tényezőből $(z+1)(z+2)=z^2+3z+2$ adódik. A harmadik tényező $z+4$. A szorzatban a lineáris tag együtthatója $(3\cdot4)\oplus2=14$. Innen ugyanígy haladunk a hetedik tényezőig.

**Szisztematikus kódolás.** Osszuk el az eltolt üzenetet a generátorral. A maradék foka legfeljebb hat. A maradék kivonása ugyanaz a művelet, mint a hozzáadása.

$$
z^7m(z)=q(z)g(z)+r(z),\qquad
c(z)=z^7m(z)+r(z)=q(z)g(z).
$$

A konkrét maradék együtthatói a hatodfokú tagtól kezdve **41, 100, 67, 27, 230, 29, 151**. A kódszó első 19 bájtja változatlanul az adat, a másik hét a maradék. A kódolási ráta $19/26\approx0{,}731$. Ebben a számban a 19 adatbájt kitöltése is benne van.

**Ellenőrzés a vevőnél.** A $g$ minden gyöke a $c$ gyöke is. Ha $y(z)$ a vett polinom, a hét szindróma $S_j=y(\alpha^j)$, ahol $j=0,\ldots,6$. Hibátlanul mind nulla. Az első ellenőrzés különösen egyszerű, mert $\alpha^0=1$, ezért $S_0$ a 26 bájt bitenkénti kizáró vagy összege.

A hét nulla szindróma az érvényes kódszó feltétele. Azt még nem bizonyítja, hogy éppen a feladó által választott kódszót kaptuk. A különbség a javítási határon túl válik fontossá.

### 5. Egyetlen hiba helye két szindrómából

Az [egyhibás ábrán](abrak/01-12-egy.svg) a nullától számozott 3. bájt legmagasabb helyi értékű bitjét fordítottuk meg. A helyes 228 így 100-ra változott. A vevő mindössze a kapott 26 bájtot látja. Honnan tudja, hogy melyik helyen kell beavatkoznia?

Tegyük fel egyelőre, hogy pontosan egy szimbólum hibás. A bájt indexe $i$, a hiba nem nulla értéke $e$. A legelső bájt a $z^{25}$ együtthatója, ezért a hibapolinom $ez^{25-i}$. A rövidebb írás kedvéért legyen $X=\alpha^{25-i}$.

$$
y(z)=c(z)+ez^{25-i},\qquad
S_j=y(\alpha^j)=eX^j.
$$

A helyes üzenet minden tagja kiesett az ellenőrzésből. A nulladik szindróma maga a hibaérték, az első a hibaérték és a helyet képviselő testelem szorzata. A program által kiszámított teljes sorozat

$$
(S_0,\ldots,S_6)=(128,48,10,202,226,237,66).
$$

A véges testbeli osztás a 3. részben megadott inverzzel számítható. A szokásos valós osztás itt értelmetlen lenne.

$$
e=S_0=128,\qquad
X=S_1 S_0^{-1}=48\cdot128^{254}=234=\alpha^{22}.
$$

Így $25-i=22$, tehát $i=3$. A javítás $100\oplus128=228$. Az újraértékelt hét szindróma nulla. A 234 és 128 testbeli szorzata valóban 48, így visszakapjuk a második mérési adatot is.

**Miért számítjuk ki a többi öt szindrómát?** Két adatból mindig képezhetünk egy jelöltet, ha $S_0\ne0$. Több hiba esetén ez könnyen hamis nyom lehet. Egyetlen hibánál minden egymást követő szindrómapárra teljesülnie kell az $S_{j+1}=XS_j$ összefüggésnek, a kapott helynek pedig a 26 használt pozíció egyikére kell mutatnia.

A program a teljes egyhibás esetkört kipróbálja. A 26 pozíció mindegyikén 255 nem nulla hibaérték lehetséges, összesen **6630 eset**. A dekóder minden alkalommal az eredeti kódszót adta vissza. A teszt a 26 bájton dolgozik. Az optikai felismerés ellenőrzése külön kísérlet.

### 6. Három ismeretlen hiba és egy Hankel-mátrix

Legyen $t$ a ténylegesen hibás szimbólumok száma, $X_a$ a helyeket képviselő különböző testelemek és $e_a$ a nem nulla hibák. A szindrómasorozat $t$ geometriai sorozat összege. Olyan monikus polinomot keresünk, amelynek gyökei közvetlenül a helyelemek.

$$
S_j=\sum_{a=1}^t e_aX_a^j,\qquad
L(z)=\prod_{a=1}^t(z-X_a)=z^t+\sum_{k=0}^{t-1}l_kz^k.
$$

Mivel $L(X_a)=0$, szorozzuk meg ezt az egyenletet $e_aX_a^j$-vel, majd összegezzünk $a$ szerint. A kettes karakterisztika miatt $\sum_{k=0}^{t-1}l_kS_{j+k}=S_{j+t}$. A nemlineáris helykeresés így az $l_k$ együtthatókra vonatkozó lineáris feladattá alakult.

**A középső QR-ábra mérése.** A háromhibás mintában a szindrómák rendre $255,113,135,86,52,39,29$. A $t=3$ feltevéssel kapott rendszer és megoldása

$$
\begin{pmatrix}
255&113&135\\
113&135&86\\
135&86&52
\end{pmatrix}
\begin{pmatrix}l_0\\l_1\\l_2\end{pmatrix}
=\begin{pmatrix}86\\52\\39\end{pmatrix},
\qquad
\begin{pmatrix}l_0\\l_1\\l_2\end{pmatrix}
=\begin{pmatrix}53\\190\\241\end{pmatrix}.
$$

A mátrix Hankel-szerkezetű, vagyis az ellenátlókkal párhuzamos vonalakon állandó. Ha $V_{ja}=X_a^j$ a négyzetes Vandermonde-mátrix $j=0,\ldots,t-1$ sorokkal, akkor

$$
H=V\,\mathrm{diag}(e_1,\ldots,e_t)V^\top,\qquad
\det H=\left(\prod_a e_a\right)\prod_{a<b}(X_b-X_a)^2\ne0.
$$

Ez bizonyítja az invertálhatóságot a tényleges hibaszámnál. A program véges test feletti Gauss–Jordan-eliminációt használ. A $z^3+241z^2+190z+53$ polinomot a 26 lehetséges helyelemen kiértékelve a gyökök $234,19,8$, azaz $\alpha^{22},\alpha^{14},\alpha^3$. A hibás bájtindexek tehát 3, 11 és 22.

Végül a $V\mathbf e=(S_0,S_1,S_2)^\top$ rendszerből mindhárom hibaérték 255. Ez pontosan nyolc bit megfordítása bájtonként. A [Peterson–Gorenstein–Zierler-eljárást](https://citeseerx.ist.psu.edu/document?doi=e51bbbfca25e814665d15346c8c4ef545456e404&repid=rep1&type=pdf) követő program egytől háromig próbálja a hibaszámokat, és a javított szót mind a hét szindrómával ellenőrzi.

### 7. A javítás határa és a félrejavítás veszélye

A szimbólumok szerinti Hamming-távolság két szó eltérő bájtpozícióinak száma. A használt rövidített Reed–Solomon-kód paraméterei $[n,k,d_{\min}]=[26,19,8]$. Miért éppen nyolc a legkisebb távolság?

Tegyük fel, hogy két különböző kódszó legfeljebb hét helyen tér el. Különbségük szintén kódszó, ezért minden szindrómája nulla. Ha $w\leq7$ az eltérő pozíciók száma, az első $w$ szindróma egy négyzetes Vandermonde-rendszert ad az eltérésekre. Az eltérő helyekhez különböző testelemek tartoznak, így a mátrix invertálható. A nulla jobb oldal miatt minden eltérés nulla volna. Ez ellentmondás.

Másfelől a generátorpolinom maga is érvényes kódszó, ha elöl nullákkal egészítjük ki 26 helyre. Mind a nyolc együtthatója nem nulla. A legkisebb távolság tehát pontosan nyolc. A kód eléri a Singleton-korlátot, $d_{\min}=n-k+1$. [A Reed–Solomon-kódok távolsága és törlésjavítása](https://homes.cs.washington.edu/~anuprao/pubs/codingtheory/lecture4.pdf)

**Ismert és ismeretlen hibahelyek.** Egy törlésnél a vevő tudja, melyik szimbólum értéke hiányzik. Ha $s$ helyet törlünk, a megmaradt pozíciókon két kódszó távolsága legalább $d_{\min}-s$. További $e$ ismeretlen helyű hiba esetén az egyértelmű helyreállítás garanciája

$$
2e<d_{\min}-s,\qquad\text{vagyis}\qquad 2e+s\leq7.
$$

Így három ismeretlen hiba mellett még egy törlés megengedett. Ismeretlen hiba nélkül hét ismert hely is pótolható. A program külön tesztben a 0., 3., 7., 11., 15., 19. és 25. bájt eltávolítása után egyetlen $7\times7$ lineáris rendszerből állítja vissza a hiányzó értékeket.

**A félrejavítás konkrét példája.** Az INFORMATIKA és az INFORMATIKB szavak kódszavai az utolsó karaktert hordozó 12. adatbájtban és mind a hét ellenőrző bájtban eltérnek. Írjuk át az első szó öt ellenőrző bájtját a második megfelelő értékeire. A vett szó az eredetitől öt, a másodiktól három helyre van. A dekóder ezért a másodikat adja vissza, hibátlan szindrómákkal.

A háromhibás javítási határ átlépése tehát nem mindig vezet észlelhető kudarchoz. A hibajavító kód önmagában az üzenet hitelességét sem igazolja.

### 8. Reprodukálható QR-kísérlet és az eredmény értelmezése

A [saját Node.js-program](01-12-qr-demo.cjs) a kiegészítések mappájában a `node 01-12-qr-demo.cjs` paranccsal futtatható. Külső csomagot nem igényel. A program előállítja a generátorpolinomot, kódolja a szöveget, hibákat visz a bájtokba, majd külön átadja a vett szót a dekódernek és a QR-ábrát készítő függvénynek.

**Két egymástól független ellenőrzés.** A saját algebrai dekóder a 26 vett bájtból indul ki. A második ellenőrzéshez a négy SVG-t böngészővel raszterizáltuk. A [jsQR képi dekóder](https://github.com/cozmo/jsQR) csak a képpontok színértékeit és a szélességet, magasságot kapta meg. Az eredeti szöveget és a hibahelyeket egyik dekódernek sem adtuk meg.

| Megnyitható ábra | Hibás bájtindexek | Fordított bitek | Saját dekóder | jsQR |
|---|---|---:|---|---|
| [Ép](abrak/01-12-ep.svg) | Nincs | 0 | Helyes | Helyes |
| [Egy hiba](abrak/01-12-egy.svg) | 3 | 1 | Helyes | Helyes |
| [Három hiba](abrak/01-12-harom.svg) | 3, 11, 22 | 24 | Helyes | Helyes |
| [Négy hiba](abrak/01-12-negy.svg) | 3, 11, 15, 22 | 4 | Nincs megoldás 3 hibán belül | Nincs találat |

A négyhibás esetben minden hibás bájtban ugyanazt a 128 értékű bitet fordítottuk meg. Az első szindróma így $128\oplus128\oplus128\oplus128=0$. A második viszont 169. Ez konkrét példa arra, hogy az első paritásellenőrzés önmagában miért félrevezető.

**Mit jelent a százalékos hibajavítási szint?** A [DENSO WAVE összefoglalója](https://www.qrcode.com/en/about/error_correction.html) az L, M, Q és H szintekhez rendre körülbelül 7%, 15%, 25% és 30% helyreállítható kódszóarányt társít. A QR terminológiájában itt egy kódszó egy bájt, míg az algebrai levezetésben a teljes 26 bájtos vektort neveztük kódszónak. A konkrét 1-L blokkra a három bájt a 26-nak mintegy 11,54%-a.

A százalékokból nem számolható ki, mekkora összefüggő területet takarhatunk le. A geometriai helymeghatározás, a formátummező és nagyobb QR-verzióknál a több blokk közötti hibamegoszlás is számít. Az olvasás sikere így az optikai felismerés és az algebrai dekódolás közös eredménye.

**Kapcsolódó jegyzetek** · [ZIP és információ](01-11-zip-es-informacio.md) · [Kvantumhibajavítás](01-05-informacio-a-kvantumszamitogepben.md)

