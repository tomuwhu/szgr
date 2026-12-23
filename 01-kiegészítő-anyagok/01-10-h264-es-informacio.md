# I.1-10. Videótömörítés és információ – H.264

### 1. Mit kell közölni a következő képkockáról?

Egy hold elhalad egy gyűrűs bolygó előtt. A csillagok és a bolygó a kép ugyanazon pontjain maradnak, a hold minden képkockán négy képponttal jobbra és eggyel felfelé mozdul. Ha a vevő már látta az előző képet, mit érdemes átküldeni neki a következőből?

A [saját készítésű animáció](videok/01-10-p-cabac.mp4) öt másodperc hosszú, másodpercenként 24 képkockából áll. A jelenetben szándékosan merev az eltolás. Így a becsült elmozdulást összevethetjük az előre ismert értékkel. A jelenet a képkódolást szemlélteti, a mozgás nem égitestek pályaszámításából származik.

![Balra a 60-as indexű kép, középen az előző képtől vett eltérés, jobbra az ismert elmozdulással korrigált eltérés.](abrak/01-10-hiba.png)

*1. ábra. Balról jobbra a világosságjel, az abszolút képkülönbség és a mozgáskompenzáció utáni abszolút hiba. A két hibaképet négyszeres erősítéssel jelenítettük meg. A világos sarló a hold mögül előbukkanó háttér.*

A videó 640×360 képpontos, nyolcbites, 4:2:0 mintavételű. Minden négy világosságmintához egy-egy minta tartozik a két színkülönbségi csatornából. A 120 képkocka tömörítetlen adatmennyisége így

$$
D=120\left(640\cdot360+2\cdot320\cdot180\right)
=41\,472\,000\ \text{bájt}.
$$

A kísérletben ugyanazt a nyers jelsorozatot négyféleképpen kódoljuk. A képen belüli előrejelzést használó változat 1 671 436 bájt, az előző képre is támaszkodó egyik változat 53 493 bájt. A különbség megértéséhez először azt kell megvizsgálnunk, miért ad kevés új információt a legtöbb képkocka.

**A nevek pontosítása.** A [H.264](https://www.itu.int/rec/T-REC-H.264) és az MPEG-4 Part 10, más néven AVC, ugyanannak a videókódolási szabványnak a megnevezései. Az MP4 a mintákban használt tárolóformátum. A fájl a kódolt képeken kívül időzítési adatokat és más leíró információkat is tartalmaz. A négy fájlban nincs hangsáv.

### 2. Időbeli redundancia és feltételes entrópia

Jelölje $X$ az aktuális képrészletet és $Y$ a dekódolónál már rendelkezésre álló referenciát. Mindkettőt diszkrét véletlen változónak tekintjük, például véletlenszerűen kiválasztott képkockák és blokkpozíciók felett. Veszteségmentes kódolás elméleti határát vizsgálva az elérhető átlagos megtakarítás

$$
H_2(X)-H_2(X\mid Y)=I_2(X;Y).
$$

**Egy bináris képpont.** Egy fekete-fehér képen a pixel mindkét színe egyformán gyakori. A következő képen 99% valószínűséggel megmarad a színe, 1% valószínűséggel megfordul. Ha a váltás független a korábbi színtől, az új képpont önmagában egy bit bizonytalanságot hordoz. Az előző ismeretében azonban

$$
H_2(X\mid Y)=-0{,}99\log_2 0{,}99-0{,}01\log_2 0{,}01
\approx0{,}0808\ \text{bit}.
$$

A fennmaradó 0,9192 bit a két időpont közös információja. A mozgó holdon a megfelelő korábbi minta jellemzően máshol van. Ezért a kódoló a referencia kiválasztását és a mozgásvektort is figyelembe veszi.

Legyen $V$ az eltolás, $P(Y,V)$ az előrejelzés és $E=X-P(Y,V)$ a pontos maradék. Ismert $Y,V$ mellett az $X$ és $E$ közötti leképezés megfordítható. Következésképp $H_2(E\mid Y,V)=H_2(X\mid Y,V)$. Ha a kereső az $X,Y$ párból determinisztikusan választja ki $V$ értékét, akkor a láncszabály szerint

$$
H_2(V,E\mid Y)=H_2(X\mid Y)+H_2(V\mid X,Y)=H_2(X\mid Y).
$$

**Akkor mire jó a mozgásvektor?** Az ideális együttes entrópia változatlan. A gyakorlatban egy kis tartományban változó vektorkülönbséget és egy sok nullát tartalmazó kvantált maradékot könnyebb jól modellezni, mint a lehetséges teljes képek eloszlását. Veszteséges kódolásnál a maradék kis értékei ráadásul elhagyhatók.

Az 1. ábra jobb oldalán a hold helyzetét a program eleve ismeri. Az MP4-fájlok kódolója csak a képeket kapta meg. A geometriai maszkot kizárólag az ábra elkészítéséhez használtuk.

### 3. Mozgásbecslés egy valódi 16×16-os blokkon

A bal felső képpont koordinátája $(0,0)$, jobbra az első, lefelé a második koordináta nő. A hold középpontja a $t$ indexű képen $(80+4t,259-t)$. A 60-as képen a középpont $(320,199)$, az 59-esen $(316,200)$. Az előző képen tehát **balra négy, lefelé egy** képponttal kell keresni a most látható textúrát.

A program a 60-as kép $(304,176)$ pontjától kezdődő $16\times16$ méretű világosságblokkot választja. Legyen $\mathcal B$ az ide tartozó koordináták halmaza. Az abszolút eltérések összegét (SAD) minden egész $\mathbf d=(d_x,d_y)$ eltolásra kiszámítjuk a $[-8,8]^2$ keresési tartományban.

$$
\operatorname{SAD}(\mathbf d)=
\sum_{\mathbf p\in\mathcal B}
|Y_{60}(\mathbf p)-Y_{59}(\mathbf p+\mathbf d)|.
$$

| Referenciába mutató vektor | SAD | Átlagos abszolút eltérés |
|---|---:|---:|
| $(0,0)$ | 2866 | 11,195 |
| $(-3,1)$ | 1212 | 4,734 |
| $(-5,1)$ | 1237 | 4,832 |
| $(-4,1)$ | 0 | 0 |

A 289 jelölt közül egyetlen pontos egyezés van. A teljes keresés ehhez az egy blokkhoz $17^2\cdot16^2=73\,984$ pixelpár összehasonlítását igényli. A táblázat a saját kereső eredménye az eredeti képeken. Az x264 kódoló a korábban rekonstruált képeken keres, és a bitek árát is mérlegeli, így más vektort választhat.

**Mi történik egy él mentén?** Kis eltolásra a képváltozás elsőrendű közelítése $\nabla Y^\top\mathbf d$. Négyzetes eltérést minimalizálva a lokális normálmátrix

$$
G=\sum_{\mathbf p\in\mathcal B}
\nabla Y(\mathbf p)\nabla Y(\mathbf p)^\top.
$$

Függőleges, egyenes él esetén $Y_y=0$, ezért $G$ második sajátértéke nulla. A vízszintes mozgás mérhető, a függőleges az él mentén határozatlan. Ez az apertúraprobléma. Az I.1-07. CT-jegyzetben ugyanilyen nulltér miatt maradt észrevétlen a sakktáblaminta. A hold változatos textúrája itt mindkét irányban ad támpontot.

### 4. Mozgáskompenzáció és a dekódolóval közös referencia

Egyetlen eltolás kevés lehet olyan blokknál, amelynek egyik felén mozgó hold, másik felén álló gyűrű látható. A H.264 egy 16×16-os makroblokk világosságmintáit kisebb predikciós tartományokra oszthatja, egészen 4×4-ig. A finomabb felosztás pontosabb előrejelzést adhat, de a felosztást és a további mozgásadatokat is kódolni kell.

**Hogyan hivatkozhatunk két képpont közé?** A világosságjel mozgásvektora negyedképpontos felbontású lehet. Egy vízszintes félmintát a dekódoló hat egész helyű mintából képez. Nyolcbites jelre, a két középső minta között

$$
h=\operatorname{clip}_{[0,255]}
\left(\left\lfloor
\frac{a-5b+20c+20d-5e+f+16}{32}
\right\rfloor\right).
$$

A súlyok összege 32, így konstans bemeneten a féllépés nem változtatja meg az értéket. Ha a hat minta $(40,40,40,120,120,120)$, akkor $h=80$. A 40-es középső mintához közelebbi negyedhelyen a két szomszéd kerekített átlaga 60. A további térbeli eseteket a [H.264/AVC áttekintése](https://www.csd.uoc.gr/~hy474/bibliography/AVC_OverviewH.264.pdf) tárgyalja.

**Miért tartalmaz a kódoló is dekódolót?** Jelölje $\widehat X_{t-1}$ a már rekonstruált referenciát. A kódoló ebből állítja elő a predikciót, majd a maradékot transzformálja és kvantálja. A dekódolónál a visszaállított maradék $\widehat E_t$. A vágást és a blokkszűrést egy lépésre elhagyva

$$
P_t=\mathcal W_{\mathbf d_t}\widehat X_{t-1},\qquad
E_t=X_t-P_t,\qquad
\widehat X_t=P_t+\widehat E_t.
$$

Kivonva az eredeti képet, $\widehat X_t-X_t=\widehat E_t-E_t$. Ha viszont a kódoló az eredeti $X_{t-1}$ képet használná, lineáris $\mathcal W$ esetén további $\mathcal W_{\mathbf d_t}(\widehat X_{t-1}-X_{t-1})$ tag jelenne meg. A referenciaeltérés így képről képre továbbterjedhetne.

A H.264 hurokban végzett blokkszűrése is része a közös állapotnak. Ha a szűrés aktív, a későbbi predikcióhoz mindkét oldalnak a megfelelően szűrt referenciát kell tárolnia. A mozgáskeresés lehet kódolónként eltérő, de a közölt döntésekből a dekódolónak ugyanazt az előrejelzést kell kiszámítania.

### 5. A maradék transzformációja és a mozgás bitköltsége

Az 1. ábra világos sarlóján olyan háttérrészletek bukkannak elő, amelyeket a hold az előző képen eltakart. Az előző kép azonos helyéről ezeket tökéletes mozgásismeret mellett sem tudjuk átmásolni. A kódoló más referenciát vagy képen belüli előrejelzést választhat, illetve közölheti a hiányzó részletet a maradékban.

A [H.264 egész együtthatós transzformációjának](https://www.microsoft.com/en-us/research/publication/low-complexity-transform-and-quantization-in-h-264avc/) egyik alapművelete egy $4\times4$ méretű maradékblokk kétoldali mátrixszorzása. A skálázást külön kezelve

$$
F=CEC^\top,\qquad
C=\begin{pmatrix}
1&1&1&1\\
2&1&-1&-2\\
1&-1&-1&1\\
1&-2&2&-1
\end{pmatrix}.
$$

A sorok ortogonálisak, de a normájuk eltér. Közvetlen szorzással $CC^\top=\mathrm{diag}(4,10,4,10)=D$. Így $C^{-1}=C^\top D^{-1}$. A JPEG-jegyzet ortonormált DCT-jével szemben a puszta transzponálás itt hibás amplitúdókat adna. A gyakorlati eljárás a skálatényezőket részben a kvantálásba építi be.

Ha a blokk minden pontján 3 a predikciós hiba, akkor $F_{00}=48$, a fennmaradó 15 érték nulla. Egyetlen világosságeltolás tehát egyetlen együtthatóba sűrűsödik. A kvantálási paraméter, a QP hat egységgel való növelése az alaplépést kétszerezi. A fájlméret változása a maradék eloszlásától is függ.

**Érdemes-e a pontosabb vektort elküldeni?** Egy lehetséges döntési kritérium $J=D_{\rm torz}+\lambda R$, ahol $R$ a mód, a vektorkülönbségek, a referencia és a maradék együttes bitköltsége. A torzítást a rekonstrukción mérjük.

| Szemléltető jelölt | Torzítás | Bitköltség | $J$ ha $\lambda=3$ |
|---|---:|---:|---:|
| Egyetlen blokk | 120 | 20 | 180 |
| Négy kisebb blokk | 60 | 45 | 195 |

A finomabb felosztás 60 egység torzítást takarít meg 25 többletbitért. Akkor kedvezőbb, ha $\lambda<60/25=2{,}4$. A legkisebb predikciós hibájú jelölt ezért veszíthet a végső döntésben.

### 6. Miért kerülhet a jövő képe előbb a fájlba?

A H.264 képeket szeletekre bontja. Az I-szelet csak képen belüli predikciót használhat. A P-szelet blokkjai egy referencialistából is választhatnak, a B-szeletnél pedig két lista és két predikció kombinációja is rendelkezésre áll. Egy P- vagy B-szeletben képen belül kódolt blokkok is lehetnek. A kísérletben képenként egy szeletet találtunk.

Vegyünk egy négyképes részletet. A 0. és a 3. kép a két közbülső képhez referenciaként szolgál. Az egyszerű példában a B-képek egymásra nem hivatkoznak.

| Sorrend | Első | Második | Harmadik | Negyedik |
|---|---|---|---|---|
| Megjelenítés | I₀ | B₁ | B₂ | P₃ |
| Dekódolás | I₀ | P₃ | B₁ | B₂ |

A P₃ a néző számára későbbi pillanatot mutat, a dekódolónál azonban már rendelkezésre áll, amikor a B₁ készül. A referencia és az időrend szétválása pufferelést igényel. A mi jelenetünkben a hold mögül előbukkanó háttér a későbbi képen már látható lehet.

**Mit nyerhetünk két becslés kombinálásával?** Legyen az előző és a későbbi képből kapott becslés $P_0=X+e_0$ és $P_1=X+e_1$. Vegyünk zérus átlagú, egyaránt $\sigma^2$ varianciájú hibákat, $\rho$ korrelációval. Az egyenlő súlyú átlag hibavarianciája

$$
\mathrm{Var}\left(\frac{e_0+e_1}{2}\right)
=\frac14(\sigma^2+2\rho\sigma^2+\sigma^2)
=\frac{\sigma^2}{2}(1+\rho).
$$

Független hibáknál a variancia feleződik. Ha viszont mindkét referencia ugyanazt a hibát tartalmazza, az átlagolás semmit sem javít. Kitakarásnál a zérus átlag feltétele is sérülhet. Ilyenkor az egyik referencia önmagában jobb lehet a kettő átlagánál.

Az ideális változók szintjén a későbbi referencia többletértéke $I_2(X;P_1\mid P_0)$. A kódoló döntésénél ehhez még hozzátartozik a referenciák jelzésének, a mozgásadatoknak és az esetleges képsorrend-átrendezésnek az ára. A 8. részben látni fogjuk, hogy ennél a jelenetnél a B-képes változat több bájtot igényelt.

### 7. Entrópiakódolás – CAVLC és CABAC

A mozgásvektorokat sok esetben a szomszédos blokkok alapján jósoljuk meg. Ha egy adott tartományban a tényleges és az előre jelzett vektor egyaránt $(-16,4)$ negyedképpontos egységekben, a közlendő különbség $(0,0)$. A kódoló gyakori kis számokat, ritkább nagy eltéréseket és sok nulla transzformációs együtthatót kap.

**CAVLC.** A környezetfüggő változó hosszúságú kódolás a kvantált maradék együtthatóira szolgál. Egy már bejárt 4×4-es blokk kezdete legyen $(3,0,-2,0,0,1,-1)$, a további kilenc érték pedig nulla. A [H.264 szabvány szerinti leírásban](https://www.itu.int/rec/T-REC-H.264) az alábbi mennyiségeket kell elkülöníteni.

| Mező | Érték | Miért? |
|---|---:|---|
| TotalCoeff | 4 | Négy nem nulla együttható |
| TrailingOnes | 2 | Az utolsó két nem nulla érték abszolút értéke 1 |
| TotalZeros | 3 | Az utolsó nem nulla értékig három nulla áll |
| run_before | 0, 2, 1 | Visszafelé haladva az egyes értékeket megelőző nullák |

Az első két mennyiséget együtt kódolja a coeff_token. A táblaválasztást a szomszédos blokkok nem nulla együtthatóinak száma is befolyásolja. A záró egységek előjelei, a többi érték és a nullák elhelyezkedése külön lépésekben következnek.

**CABAC.** A [környezetfüggő adaptív bináris aritmetikai kódoló](https://iphome.hhi.de/marpe/download/cabac_ieee03.pdf) a szintaktikai elemeket bináris döntésekre bontja. A reguláris döntésekhez környezetet választ, majd a megfigyelt érték alapján frissíti annak valószínűségi állapotát. Bizonyos döntések egyszerűsített, egyenlő esélyű üzemmódban kódolhatók.

Az elv szemléltetésére legyen $P(0)=3/4$, és osszuk fel minden lépésben az aktuális intervallumot 3:1 arányban. A 001 sorozathoz tartozó intervallumok

$$
[0,1)\to[0,3/4)\to[0,9/16)\to[27/64,36/64).
$$

A szélesség $9/64$, az ideális információtartalom $-\log_2(9/64)\approx2{,}83$ bit. Ez az érték hosszú sorozatok kódhosszához ad hozzájárulást. A tényleges CABAC véges pontosságú intervallumokkal, állapottáblákkal és újranormalizálással működik. A fenti rögzített modell az aritmetikai elvet mutatja be.

### 8. Négy H.264-változat ugyanabból a jelenetből

A [futtatható program](01-10-h264-demo.cjs) először egyetlen közös, tömörítetlen 4:2:0 képsorozatot állít elő. Az FFmpeg libx264 kódolóját négy beállítással futtatja, visszadekódolja a videókat, majd a képparaméter-készletből olvassa ki az entropy_coding_mode_flag mezőt. A 0 CAVLC, az 1 CABAC használatát jelzi. A szelettípusok számát a bitfolyamból külön ellenőrzi.

| Lejátszható MP4 | I / P / B | Videócsomagok (bájt) | Teljes fájl (bájt) | Y-PSNR |
|---|---:|---:|---:|---:|
| [Csak I, CABAC](videok/01-10-intra.mp4) | 120 / 0 / 0 | 1 670 145 | 1 671 436 | 43,12 dB |
| [I és P, CAVLC](videok/01-10-p-cavlc.mp4) | 1 / 119 / 0 | 58 200 | 59 496 | 42,92 dB |
| [I és P, CABAC](videok/01-10-p-cabac.mp4) | 1 / 119 / 0 | 52 197 | 53 493 | 43,12 dB |
| [I, P és B, CABAC](videok/01-10-b-cabac.mp4) | 1 / 40 / 79 | 53 909 | 55 869 | 43,23 dB |

A program minden változatban a 120 teljes kép összes világosságmintáját összehasonlítja. A hibát az összes mintán együtt átlagoljuk a logaritmus alkalmazása előtt.

$$
\mathrm{MSE}_Y=\frac{\sum_{t,i,j}(Y_{tij}-\widehat Y_{tij})^2}{120\cdot640\cdot360},
\qquad \mathrm{PSNR}_Y=10\log_{10}\frac{255^2}{\mathrm{MSE}_Y}.
$$

**Az időbeli predikció hatása.** A csak I-képes és az I/P CABAC fájl méretaránya 31,25. A két Y-PSNR század decibelre azonos. A statikus háttér teszi különösen kedvezővé az időbeli előrejelzést. Egy erősen változó jelenetben más arányt várhatunk.

**Az entrópiakódoló hatása.** Az I/P változatok videócsomagjainál a megtakarítás $1-52\,197/58\,200\approx10{,}3\%$. A PSNR is változott, vagyis a két kódolás rekonstrukciója eltér. A kódoló módválasztása függhet a bitek becsült árától. A különbség ezért a teljes kódolási eljárás eredménye.

**A B-képek mérlege.** A teljes fájl 2376 bájttal nőtt, ebből 1712 bájt a videócsomagok növekménye. A fennmaradó 664 bájt a csomagokon kívül jelentkezik. A kerekítés előtti Y-PSNR 0,12 dB-lel nőtt. Azonos QP mellett ez két eltérő működési pont. Általános összevetéshez több QP-n mért bitráta–torzítás görbék szükségesek.

**Reprodukció.** A kiegészítések mappájában futtatható a `node 01-10-h264-demo.cjs` parancs. Az FFmpeg libx264 és trace_headers támogatással legyen elérhető a keresési útvonalon vagy az FFMPEG környezeti változóban. A program QP = 26 értéket használ. A kódolóverzió módosíthatja a bájtpontos eredményt.

**Kapcsolódó jegyzetek** · [JPEG](01-08-jpeg-es-informacio.md) · [MP3](01-09-mp3-es-informacio.md)

