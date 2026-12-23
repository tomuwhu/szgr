# I.1-09. Hangtömörítés és információ – MP3

### 1. Mit érdemes megőrizni egy hangból?

Hallgassuk meg ugyanazt a hat másodperces dallamot három változatban. A fél másodpercenként megszólaló hangok elején rövid, zajszerű ütés hallható, utána a felhangok különböző sebességgel csengenek le. Először az ütések kezdetére figyeljünk, másodszor arra, mennyire fényes a kitartott hang. A három változatot azonos lejátszási beállításokkal érdemes összevetni.

| Hangminta | Fájlméret | Mit vizsgálunk? |
|---|---:|---|
| [Eredeti, 16 bites PCM](hangok/01-09-eredeti.wav) | 529 244 bájt | A szintetizált referenciajel |
| [MP3, 32 kbit/s](hangok/01-09-32.mp3) | 24 319 bájt | Erősen korlátozott bitkeret |
| [MP3, 128 kbit/s](hangok/01-09-128.mp3) | 96 965 bájt | Négyszeres névleges bitráta |

Mindhárom felvétel egycsatornás, mintavételi frekvenciája $f_s=44\,100$ Hz. Az eredetiben 264 600 minta van. A PCM minden mintára ugyanannyi helyet foglal, akár csend, akár összetett hang szerepel az adott időpontban. Az eredeti adatsebesség és a fejléc nélküli adatmennyiség

$$
R_{\rm PCM}=44\,100\cdot16=705\,600\ \mathrm{bit/s},
\qquad D_{\rm PCM}=6R_{\rm PCM}/8=529\,200\ \text{bájt}.
$$

A 32 kbit/s-os fájlban egy eredeti mintára a teljes fájlméret alapján átlagosan $8\cdot24\,319/264\,600\approx0{,}735$ bit jut. Hogyan lehet egy mintát egy bitnél rövidebben ábrázolni? A kódoló minták csoportjairól közöl adatokat, és megengedi, hogy a visszaállított hullámforma eltérjen az eredetitől.

Az [MPEG-1 Audio Layer III szabvány](https://www.iso.org/standard/22412.html) szerinti MP3 megértéséhez két párhuzamos számítást követünk. Az egyik megállapítja, hogy mely idő- és frekvenciatartományban mekkora hiba lehet kevéssé hallható. A másik előállítja a ténylegesen kvantálandó spektrális együtthatókat. A két út a rendelkezésre álló bitek elosztásánál találkozik.

A jegyzetben a fájladatok saját mérésből származnak. A hallási küszöbökre és a bitelosztásra használt egyszerű modellek szemléltető számítások. A konkrét kódoló belső döntéseit csak ott azonosítjuk, ahol azok a bitfolyamból kiolvashatók.

### 2. Fourier-elemzés egyetlen hangindítás körül

A teljes hat másodperc Fourier-spektrumából megtudhatnánk, mely frekvenciák vannak jelen a dallamban. Az ütések időpontját a puszta amplitúdóspektrum már nem őrizné meg egyértelműen. Ezért a jelből egymást követő rövid szakaszokat emelünk ki. Legyen $N$ az ablak hossza, $H$ a lépésköz, $m$ az ablak sorszáma. A rövid idejű Fourier-transzformáció

$$
X_m[k]=\sum_{n=0}^{N-1}x[mH+n]w[n]e^{-2\pi i kn/N}.
$$

Az FFT a diszkrét Fourier-transzformáció gyors kiszámítására szolgál. A radix-2 algoritmus a páros és páratlan indexű minták két félhosszú transzformációját kombinálja. A műveletszámra $T(N)=2T(N/2)+O(N)$ adódik, vagyis a közvetlen négyzetes költség $O(N\log N)$ nagyságrendre csökken.

![Az eredeti és két dekódolt jel spektruma az első másodpercnél induló ablakban. A 32 kbit/s-os jel magas frekvenciái erősen csillapodnak.](abrak/01-09-spektrum.svg)

*1. ábra. Saját FFT az 1,000 s-nál kezdődő 1024 mintán. Az amplitúdót a digitális teljes kivezérléshez viszonyítjuk. A görbéket −100 dBFS alatt levágtuk.*

A periódusos Hann-ablak $w[n]=(1-\cos(2\pi n/N))/2$ mérsékli a szakaszhatár okozta spektrális szivárgást. A belső pozitív frekvenciákon egy pontosan rácspontra eső szinusz amplitúdójának becslése $2|X[k]|/\sum_n w[n]=4|X[k]|/N$. Ezt alakítjuk decibellé a $20\log_{10}$ függvénnyel.

Az ablak 23,22 ms hosszú, a frekvenciarács osztása 43,07 Hz. A 10–20 kHz közötti legmagasabb rácsponti amplitúdó az eredetinél −31,95 dBFS, a 32 kbit/s-os változatnál −119,74 dBFS, a 128 kbit/s-osnál −33,21 dBFS. Ezek egyetlen időablak értékei. A rácspontok távolsága önmagában nem adja meg két közeli hang szétválaszthatóságát, amelyet az ablak főmaximumának szélessége is befolyásol.

### 3. Melyik transzformáció eredménye kerül a bitfolyamba?

A JPEG-ben egy képtömböt egyetlen koszinuszbázisban fejtettünk ki. Hangnál a szomszédos időszakaszok határa különösen kényes. Ha minden blokkot függetlenül módosítanánk, a blokkok találkozásánál mesterséges ugrások keletkezhetnének. Az MP3 **hibrid szűrőbankja** két lépcsőben állítja elő az átfedő spektrális reprezentációt.

Az első lépcső egy polifázisú szűrőbank, amely 32 részjelre bontja a bemenetet. Egy adott részsávban minden 32 eredeti mintára egy új minta jut. A második lépcső részsávonként módosított diszkrét koszinusztranszformációt (MDCT) végez. A szomszédos sávok közötti átlapolódás mérséklésére a hosszú blokkoknál további forgatások is szerepelnek. [Brandenburg áttekintése az MP3 és az AAC felépítéséről](https://www.iis.fraunhofer.de/content/dam/iis/de/doc/ame/conference/AES-17-Conference_mp3-and-AAC-explained_AES17.pdf)

| Mennyiség | Hosszú ablak | Rövid ablak |
|---|---:|---:|
| Bemeneti minták részsávonként és ablakonként | 36 | 12 |
| Egy ablak együtthatóinak száma | 18 | 6 |
| Ablakok száma részsávonként egy granulum alatt | 1 | 3 |
| Összes együttható csatornánként és granulumonként | 576 | 576 |

Az MPEG-1 Layer III egy kerete két granulumot tartalmaz. Egy granulum 576 új PCM-mintának felel meg csatornánként. A hosszú és rövid ablak eltérő időbeli felbontást ad ugyanazon együtthatószám mellett. A vegyes mód egy granulumon belül is kombinálhatja a kétféle felbontást.

Legyen egy részsávban az ablak hossza $2M$, az eltolás $M$, a helyi bemenet $x_n$. Az MDCT egyik szokásos normalizálása

$$
c_k=\sum_{n=0}^{2M-1}w_n x_n
\cos\!\left[\frac{\pi}{M}\left(n+\frac12+\frac M2\right)
\left(k+\frac12\right)\right],\qquad 0\leq k<M.
$$

A hosszú ablaknál $M=18$. A mátrix tehát 18 sorból és 36 oszlopból áll. A CT-jegyzetből tudjuk, hogy egy ilyen mátrixnak szükségképpen van nemtriviális nulltere. Hogyan állítható mégis vissza a jel, ha a kvantálást egyelőre kikapcsoljuk?

### 4. Egyetlen blokk nem invertálható, a teljes sorozat mégis az

Jelölje $C$ az előző képlet koszinuszaiból álló $M\times2M$ mátrixot, $W$ az ablakértékek diagonális mátrixát. A blokk elemzése $\mathbf c=CW\mathbf x$. A dekódoló a transzponáltat használja. Az egyetlen blokkból kapott hozzájárulás

$$
\mathbf y=\frac{2}{M}WC^\top\mathbf c
=\frac{2}{M}WC^\top CW\mathbf x.
$$

A teljes $2M$ dimenziós térben ez nem lehet az identitás. A megoldás az időtartománybeli átlapolási tagok kioltása, röviden TDAC. A mechanizmus a legkisebb szemléletes példán, $M=2$ mellett kézzel is ellenőrizhető. A koszinuszok behelyettesítése után

$$
C^\top C=\begin{pmatrix}
1&-1&0&0\\-1&1&0&0\\
0&0&1&1\\0&0&1&1
\end{pmatrix}.
$$

Válasszuk a szimmetrikus szinuszablakot, $w_n=\sin[\pi(n+1/2)/(2M)]$. Négy mintára ennek értékei $(a,b,b,a)$, ahol $a=\sin(\pi/8)$, $b=\cos(\pi/8)$. Az első blokk utolsó két mintája legyen $u,v$. A következő blokk első két mintája ugyanez az $u,v$ pár.

| Az átfedő helyekre jutó tag | Első hely | Második hely |
|---|---:|---:|
| Az első blokk vége | $b^2u+abv$ | $abu+a^2v$ |
| A második blokk eleje | $a^2u-abv$ | $-abu+b^2v$ |
| Összeg | $u$ | $v$ |

Az ellenkező előjelű kereszttagok pontosan kiesnek. A kívánt tagok súlyainak összege $a^2+b^2=1$. Általános $M$ mellett a szimmetrikus ablak megfelelő feltétele a Princen–Bradley-azonosság, $w_n^2+w_{n+M}^2=1$ az első félablakban.

**Numerikus ellenőrzés.** A mellékelt program $M=18$ mellett 360 mintán végzi el a transzformációt és az átfedő blokkok összeadását. A két hiányosan lefedett szélső félablakot kihagyva a legnagyobb abszolút eltérés $3{,}15\cdot10^{-15}$ alatt maradt. Ez az önálló, kvantálatlan MDCT ellenőrzése. A teljes MP3-szűrőbank és a veszteséges kódoló további műveleteket tartalmaz.

### 5. Pszichoakusztika – melyik hiba válik hallhatóvá?

Képzeljünk el egy halk síphangot. Csendben könnyen észrevehető, egy közeli frekvenciájú, erősebb hang mellett viszont eltűnhet. Az erősebb hang megemeli a gyengébb jel észlelési küszöbét. Ez a **szimultán maszkolás**. A hatás függ a két frekvencia távolságától, a hangszinttől és attól is, hogy keskeny sávú zajról vagy közel szinuszos hangról van-e szó.

Az emberi hallórendszer frekvenciafelbontása a frekvenciával változik. Egy pszichoakusztikai modell ezért a Fourier-együtthatókat a hallás frekvenciaszelektivitásához igazodó tartományokban is értékeli. Az így becsült küszöböket végül a kvantáló által használt skálafaktorsávokhoz kell rendelni. A hallási sávok és a kódoló sávhatárai különbözhetnek. [Painter és Spanias áttekintése a perceptuális hangkódolásról](https://www.cns.nyu.edu/~david/courses/perceptionGrad/Readings/PainterSpanias-ProcIEEE2000.pdf)

**Egyszerű teljesítménymodell.** Legyen $P_j$ a maszkoló összetevő teljesítménye, $a_{bj}$ a $b$ sávba jutó, maszkolást leíró súly, $T_{0,b}$ pedig a csendben érvényes küszöb. Szemléltetésül lineáris teljesítményskálán összegezzük a hozzájárulásokat, majd a $D_b$ kvantálási hiba energiáját a becsült küszöbhöz viszonyítjuk, azonos időablakra normalizálva.

$$
T_b=T_{0,b}+\sum_j a_{bj}P_j,\qquad
\mathrm{NMR}_b=10\log_{10}\frac{D_b}{T_b}.
$$

Tegyük fel, hogy két sávban ugyanakkora, $10^{-5}$ a hiba. Az egyik sávban a küszöb $10^{-4}$, a másikban $10^{-6}$. A zaj és a maszkolási küszöb aránya rendre −10 és +10 dB. A modell a második sáv pontosabb kódolását indokolja. A teljes négyzetes hiba önmagában nem különbözteti meg e két esetet.

**Időbeli maszkolás és elővisszhang.** Egy hirtelen ütés energiája egy hosszú ablak jelentős részére meghatározhatja a kvantálást. A spektrális hiba az inverz transzformáció után már az ütés előtti csendes szakaszban megjelenhet. A hallás az erős hangot megelőző zajt rövidebb ideig képes elfedni, mint az utána érkezőt. A rövid ablak szűkebb időtartományra korlátozza a hibát, cserébe ritkábban mintázza a frekvenciatengelyt.

Az 1. ábra dBFS-értékei digitális amplitúdók. A tényleges hangnyomásszinthez a lejátszási lánc kalibrációja is szükséges. A spektrumból ezért közvetlenül nem határozható meg, mit hallott egy adott személy.

### 6. Nemlineáris kvantálás és az optimális bitelosztás

A JPEG-példában minden együtthatót a hozzá tartozó lépésközzel osztottunk. Az MP3-ban a rekonstruált spektrális amplitúdó az egész kódérték abszolút értékének $4/3$-adik hatványával arányos. A skálázás részleteit egy pozitív $g_b$ tényezőbe foglalva a dekódolás alakja

$$
\hat x_k=g_b\,\mathrm{sgn}(q_k)|q_k|^{4/3}.
$$

A $g_b$ tényezőt többek között a granulum és csatorna globális erősítési paramétere, valamint a sáv skálafaktora határozza meg. A kódolás irányában ennek megfelelően a $(|x_k|/g_b)^{3/4}$ mennyiség környezetében keresünk egész értéket. A kódoló kerekítési döntését a torzítás és a bitköltség egyaránt befolyásolhatja.

Az egyszerű $g_b=1$ példában a 0 és 1 szint távolsága 1, a 8 és 9 kódhoz tartozó amplitúdóké már $9^{4/3}-16\approx2{,}72$. Nagy pozitív $q$ esetén a lokális lépésköz közelítőleg $(4/3)g_bq^{1/3}$. Az abszolút lépés nő, az amplitúdóhoz viszonyított lépés csökken.

**Hogyan osszunk el véges számú bitet?** Tekintsünk egy idealizált, folytonosan változtatható bitráta-modellt. A $b$ sávban $n_b$ együttható van, egyenként $r_b$ bitet kapnak. Finom kvantálásnál közelítsük a sáv teljes torzítását $D_b=A_b2^{-2r_b}$ alakban. Az $A_b$ a jelstatisztikát és a sáv méretét foglalja össze. A feladat

$$
\min_{r_b\geq0}\sum_b\frac{A_b}{T_b}2^{-2r_b},
\qquad \sum_b n_br_b\leq R.
$$

A Lagrange-függvényben a bitkorlát szorzója legyen $\lambda>0$. Pozitív bitkiosztásnál a derivált eltűnik, így $2\ln 2\cdot D_b/T_b=\lambda n_b$. A nemnegativitást is figyelembe véve

$$
r_b^*=\max\left(0,\frac12\log_2
\frac{2\ln 2\,A_b}{\lambda n_bT_b}\right).
$$

Azonos $A_b$ és $n_b$ mellett százszoros küszöbkülönbség körülbelül 3,32 bit eltérést jelent együtthatónként, ha mindkét sáv aktív. A valódi MP3-kódoló egész kódértékekkel és változó Huffman-kódhosszakkal dolgozik. A levezetés összehasonlítási alapot ad a diszkrét kereséshez.

### 7. Entrópiakódolás valódi MP3-kódszavakkal

A kvantálás után gyakoriak a nullák és az egységnyi abszolút értékek. Az MPEG-1 Layer III ezért a dekódolási sorrendbe rendezett 576 spektrális értéket három tartományként kezeli. Az elsőben számpárokat, a másodikban legfeljebb egységnyi abszolút értékű számnégyeseket kódol. A sorozat végén maradó nullákhoz már nem küld külön kódszavakat.

| Tartomány | Egység | A dekódolás alapja |
|---|---|---|
| big_values | Két együttható | Régiónként megválasztott Huffman-tábla |
| count1 | Négy együttható | A 0 és 1 abszolút értékek mintázata |
| rzero | A fennmaradó helyek | Nullával való feltöltés |

Nézzük meg az első tartományban használható **1. számú Huffman-táblát**. A [Layer III referenciatáblákat követő dekóder](https://9p.io/sources/contrib/rsc/mp3dec/huffman.c) a következő kódszavakat ismeri fel. Az előjelet a nem nulla értékekhez külön bit hordozza, pozitívnál 0, negatívnál 1.

| Abszolút értékek | Huffman-kód | Előjelbitek száma | Teljes hossz |
|---|---|---:|---:|
| (0, 0) | 1 | 0 | 1 |
| (1, 0) | 01 | 1 | 3 |
| (0, 1) | 001 | 1 | 4 |
| (1, 1) | 000 | 2 | 5 |

A $(0,0),(-1,0),(0,1),(1,-1)$ sorozat kódja a párok határait szóközzel jelölve **1 011 0010 00001**. A dekódoló az 01 után egy előjelbitet olvas. A 000 után kettőt. A 13 bitből mind a nyolc előjeles egész szám pontosan helyreáll. Más táblák nagy értékekhez további, úgynevezett linbits mezőket is használhatnak.

**Milyen eloszláshoz illik a tábla?** A kódszóhosszak $(1,2,3,3)$, így $q_i=2^{-\ell_i}$ összege 1. Ha a tényleges abszolútérték-párok eloszlása $p$, az előjelbitek nélküli várható hossz

$$
\bar L=\sum_i p_i\ell_i=H_2(p)+D_{\rm KL}^{(2)}(p\Vert q).
$$

A $q=(1/2,1/4,1/8,1/8)$ eloszlásnál az átlag 1,75 bit. Egyenletes bemenetnél 2,25 bit, vagyis páronként 0,25 bittel több a kétbites entrópiánál. A régiónkénti táblaválasztás ezt az illesztési veszteséget csökkentheti. A példasorozat szemléltető kódolás, a mellékelt fájlok teljes Huffman-adatfolyamát a program az FFmpeg dekóderével olvassa vissza.

### 8. Mit árul el egy MP3-keret hat bájtja?

A 128 kbit/s-os mintában a fájl elejétől nullával indexelve a 2088. bájtnál kezdődő keret első hat bájtja hexadecimálisan **FF FB 92 C4 1D 80**. Az első négy bájt a fejléc. Az utána következő két bájtban már a dekódoláshoz szükséges kísérőadatok kezdődnek.

Az FF FB eleje a keretszinkront, majd az MPEG-1 változatot, a III. réteget és a CRC hiányát jelöli. A 92 felső négy bitje 1001, a megfelelő táblázatban 128 kbit/s. A következő két bit 00, azaz 44,1 kHz, a kitöltőbit 1. A C4 első két bitje 11, tehát egycsatornás a felvétel.

Egy keret időtartama $1152/44\,100\approx26{,}12$ ms. Ha $R$ a másodpercenkénti bitszám, akkor az MPEG-1 Layer III keret bájtban mért hossza

$$
L=\left\lfloor\frac{1152R}{8f_s}\right\rfloor+p
=\left\lfloor\frac{144R}{f_s}\right\rfloor+p,
\qquad p\in\{0,1\}.
$$

A megvizsgált keret így $417+1=418$ bájt. A 4 bájt fejléc és a 17 bájt mono kísérőadat után 397 bájt marad. Az 1D 80 első kilenc bitje 000111011, értéke 59. A **main_data_begin** mező azt jelzi, hogy a kerethez tartozó főadatok 59 bájttal korábban indulnak a fejléceket és kísérőadatokat kihagyó adatfolyamban. Ez a [bittartalék mechanizmusa](https://fileformats.org/audio/lossy/mp3/main-data/). Egy összetett hangrészlet felhasználhatja a korábbi keretekben megmaradt helyet.

| A saját fájlokból kiolvasott adat | 32 kbit/s | 128 kbit/s |
|---|---:|---:|
| Hangkeretek száma az Info keret után | 231 | 231 |
| Ebből kitöltőbites keret | 113 | 221 |
| Legnagyobb visszamutatás | 419 bájt | 490 bájt |
| Normál / kezdő / rövid / záró ablaktípus | 276 / 49 / 88 / 49 | 276 / 49 / 88 / 49 |
| Visszafejtett hullámforma jel–zaj-viszonya | 11,52 dB | 19,66 dB |

A 128-as fájl mérete ellenőrizhető. A kezdő Info keret 417 bájt, a hangkeretek együtt $231\cdot417+221$ bájtot adnak. Az összeg 96 965 bájt. A dekódoláskor a késleltetés és végkitöltés eltávolítása után mindkét jel pontosan 264 600 mintából áll. A jel–zaj-viszony $10\log_{10}(\sum x_n^2/\sum(x_n-\hat x_n)^2)$. Ez hullámforma szerinti mérőszám, a hallási minőséghez külön meghallgatási vizsgálat szükséges.

**Reprodukció.** A [Node.js-program](01-09-mp3-demo.cjs) futtatása a kiegészítések mappájában a `node 01-09-mp3-demo.cjs` paranccsal történik. Szükséges a libmp3lame kódolót tartalmazó FFmpeg az elérési úton vagy az FFMPEG környezeti változóban. Más kódolóverzióval a konkrét keretadatok változhatnak.

**Kapcsolódó jegyzetek** · [JPEG](01-08-jpeg-es-informacio.md) · [Jel, adat, információ](../01-bevezetes.md)

