# I.1-01. Kiegészítés – Az információ fizikája

### K.1. Milyen kérdésre válaszol az entrópia?

Két hűtő állapotjelzője a megfigyelési idő felében világít. Az első minden másodpercben szabályosan átbillen, a második állapotát másodpercenként egy független, szabályos pénzfeldobás dönti el. Egy véletlenül kiválasztott pillanatban mindkét jelző állapota egy bit bizonytalanságot hordoz. Egy napnyi felvételük leírásához mégis gyökeresen eltérő mennyiségű adat szükséges. Vajon melyik berendezés termel több hőt? Ehhez a két statisztikai leírás még kevés.

Az információelmélet egyik módszertani eredménye, hogy **mérhető teljesítményhatárokhoz** kapcsol absztrakt mennyiségeket. A forráskódolásban az átlagos kódhossz, a statisztikai fizikában a kinyerhető munka, az idősorok elemzésében az időirány felismerhetősége ad ilyen értelmezést. Mindegyikhez meg kell adni, milyen műveleteket engedünk meg és mihez fér hozzá a megfigyelő.

**Egy közös modell.** Legyen $X_t$ stacionárius, szimmetrikus kétállapotú Markov-lánc. Minden lépésben $a$ valószínűséggel vált állapotot. Az induló bit egyenletes eloszlású. Jelölje $H_2$ a bitben mért entrópiát és $h_2$ a bináris entrópiafüggvényt. A láncszabályból és a Markov-tulajdonságból

$$
\begin{aligned}
H_2(X_1,\ldots,X_n)
&=H_2(X_1)+\sum_{t=2}^n H_2(X_t\mid X_{t-1})\\
&=1+(n-1)h_2(a),\\
h_2(a)&=-a\log_2 a-(1-a)\log_2(1-a).
\end{aligned}
$$

Az entrópiaráta tehát $h_2(a)$ bit lépésenként. Itt $X_1^n$ az első $n$ változó együttesét jelöli. A szabályos váltakozásnál $a=1$, így csak a kezdőfázist kell közölni. Független biteknél $a=1/2$, így minden lépés újabb bitet igényel. A határokon a $0\log 0=0$ folytonos kiterjesztést használjuk.

Ismert blokkeloszlás mellett az optimális bináris prefixkód várható hossza $H_2(X_1^n)$ és $H_2(X_1^n)+1$ közé esik, a felső határ szigorú. Az egy mintára jutó többlet így eltűnik. Ez az értelme annak, hogy az entrópiaráta tömörítési határ. [Shannon eredeti cikke](https://people.math.harvard.edu/~ctm/home/text/others/shannon/entropy/entropy.pdf) a forrás statisztikai szerkezetét ilyen mérnöki kérdésekhez kapcsolta.

### K.2. A relatív entrópiától a szabadenergiáig

A továbbiakban természetes logaritmust használunk. A dimenziótlan entrópia $H=(\ln 2)H_2$, egysége a nat. A fizikai entrópiát $S$ jelöli, mértékegysége J/K. Két eloszlás megkülönböztethetőségét a **Kullback–Leibler-divergenciával** mérjük. Ha $q_i>0$ mindenütt, ahol $p_i>0$, akkor

$$
D(p\Vert q)=\sum_{i:p_i>0}p_i\ln\frac{p_i}{q_i}
=\mathbb E_p[-\ln q_i]-H(p).
$$

Ez az ideális átlagos kódhossz többlete, ha a valódi $p$ helyett $q$ alapján kódolunk, natban kifejezve. A logaritmus konkávitása miatt $D\geq0$, egyenlőség pontosan azonos eloszlásoknál áll fenn. A sorrend lényeges, a divergencia általában aszimmetrikus.

**Mi teszi fizikává a képletet?** Adjuk meg a mikroállapotok $E_i$ energiáját és egy gyengén csatolt hőtartály $T$ abszolút hőmérsékletét. A kanonikus egyensúlyi eloszlás és a nemegyensúlyi szabadenergia-funkcionál

$$
\pi_i=\frac{e^{-\beta E_i}}{Z},\quad
Z=\sum_i e^{-\beta E_i},\quad \beta=(k_{\mathrm B}T)^{-1},
\qquad \mathcal F[p]=\sum_i p_iE_i-k_{\mathrm B}T H(p).
$$

Helyettesítsük be $\ln\pi_i=-\beta E_i-\ln Z$ értékét a divergenciába. A normalizálás miatt a $\ln Z$ tag egyszer szerepel. Ebből

$$
k_{\mathrm B}T D(p\Vert\pi)
=\mathcal F[p]+k_{\mathrm B}T\ln Z
=\mathcal F[p]-\mathcal F[\pi].
$$

Így ugyanaz a matematikai mennyiség, amely az előbb kódolási veszteséget adott, most az egyensúlyhoz képesti szabadenergia-többletet méri. Egyetlen hőtartály mellett, változatlan kezdő és végső energiaszintekkel, ez az egyensúlyig kinyerhető átlagos munka felső korlátja. Az eléréséhez az állapothoz illesztett vezérlés szükséges. Ha csak várjuk a relaxációt, a többlet munkavégzés nélkül is elveszhet.

**Ellenpélda az entrópia önálló használatára.** Egy kétállapotú rendszer biztos alapállapotának és biztos gerjesztett állapotának entrópiája egyaránt nulla. Szabadenergiájuk különbsége pontosan az energiarés. A fizikai értékeléshez tehát az eloszlás mellett a Hamilton-operátort vagy klasszikus energiafüggvényt is rögzíteni kell. [Parrondo, Horowitz és Sagawa áttekintése](https://www.nature.com/articles/nphys3230)

### K.3. Maxwell démona és a korreláció munkaértéke

Szilárd Leó gondolatkísérletében egyetlen molekula mozog egy $V$ térfogatú dobozban, amely $T$ hőmérsékletű hőtartállyal érintkezik. Középen válaszfalat helyezünk be. Az $X$ változó jelzi, melyik térfélre került a molekula, az $M$ változó a mérőeszköz memóriája. Hibátlan mérés után a két változó külön-külön egyenletes eloszlású, együttesen viszont csak két állapotuk lehetséges a négyből.

A **kölcsönös információ** azt méri, mennyivel csökken az egyik változó bizonytalansága a másik ismeretében. Kifejezhető a tényleges és a korrelációkat elhagyó eloszlás divergenciájaként is.

$$
I(X;M)=H(X)-H(X\mid M)=D(p_{XM}\Vert p_Xp_M).
$$

Ha a kölcsönhatási energia a vizsgált pillanatban elhanyagolható, az energiák összeadódnak. Az együttes entrópiára $H(X,M)=H(X)+H(M)-I(X;M)$ érvényes. A K.2. szabadenergia-képletébe helyettesítve

$$
\mathcal F_{XM}=\mathcal F_X+\mathcal F_M+k_{\mathrm B}T I(X;M).
$$

**Hibás méréssel működő motor.** A mérés szimmetrikusan $\varepsilon$ valószínűséggel téved, ahol $0<\varepsilon<1/2$. A jelzett oldal kezdeti térfogata $V/2$. A falat kvázisztatikusan úgy mozgatjuk, hogy ez a térfogat $rV$ legyen. A másik oldalnak $(1-r)V$ marad. Helyes méréskor a gáz tágul, tévedéskor összenyomjuk. Az izoterm munka a nyomás térfogat szerinti integrálja, így az átlagos kinyert munka

$$
\frac{\langle W_{\rm ki}\rangle}{k_{\mathrm B}T}
=(1-\varepsilon)\ln(2r)+\varepsilon\ln[2(1-r)].
$$

Az $r$ szerinti derivált $(1-\varepsilon)/r-\varepsilon/(1-r)$. A második derivált negatív, így a maximum $r=1-\varepsilon$ helyen van. A legjobb vezérlés a mérés utáni valószínűségek arányában osztja fel a térfogatot.

$$
\langle W_{\rm ki}\rangle_{\max}
=k_{\mathrm B}T\ln 2\,[1-h_2(\varepsilon)]=k_{\mathrm B}T I(X;M).
$$

Tízszázalékos hibánál az ideális munka 53,1%-a marad. A mérőmemória eközben továbbra is egy teljes bitnyi véletlen adatot tárol. A ciklus lezárásához a memória előkészítését is el kell számolni. [A visszacsatolás termodinamikája](https://arxiv.org/abs/2306.12447)

### K.4. Landauer elve véges hőtartállyal

Egy memória törlésekor a 0 és az 1 kezdeti logikai állapotot ugyanabba a 0 végállapotba visszük. A leképezés több-egy értelmű. Ha a teljes mikroszkopikus dinamika megfordítható, hol marad meg a kezdeti állapotok megkülönböztethetősége? A válaszhoz érdemes a memóriát és a környezetét együtt követni.

Legyen a memória $M$, a véges hőtartály $R$. Kezdetben állapotuk $\rho_M\otimes\tau_R$, ahol $\tau_R=e^{-\beta H_R}/Z_R$. A közös fejlődés unitér, a végállapotokat vesszővel jelöljük. Az entrópia most a dimenziótlan von Neumann-entrópia, $H(\rho)=-\mathrm{Tr}(\rho\ln\rho)$. A kvantumos relatív entrópia $D(\rho\Vert\sigma)=\mathrm{Tr}[\rho(\ln\rho-\ln\sigma)]$ a megfelelő tartón.

Jelölje $\Delta H_{\text{tör}}=H(\rho_M)-H(\rho'_M)$ a memória entrópiacsökkenését és $Q_R=\mathrm{Tr}[H_R(\rho'_R-\tau_R)]$ a tartály által felvett energiát. A közös entrópia megmaradása és a kezdeti függetlenség miatt

$$
H(\rho'_R)-H(\tau_R)=\Delta H_{\text{tör}}+I(M{:}R)'.
$$

Másrészt a Gibbs-állapot logaritmusának behelyettesítése közvetlenül adja, hogy $D(\rho'_R\Vert\tau_R)=\beta Q_R-H(\rho'_R)+H(\tau_R)$. A két összefüggésből következik [Reeb és Wolf egyenlősége](https://arxiv.org/abs/1306.4352).

$$
\boxed{\beta Q_R=\Delta H_{\text{tör}}+I(M{:}R)'
+D(\rho'_R\Vert\tau_R)}
$$

A két utolsó tag nemnegatív. Az egyik a visszamaradó korrelációt, a másik a tartály kezdeti termikus állapotától való eltérést méri. Véges tartálynál pozitív hőátadás esetén az utóbbi szigorúan pozitív. A szokásos alsó korlát így határesetként érthető meg.

Egy egyenletes bit tökéletes törlésének ideális hőkorlátja $k_{\mathrm B}T\ln 2$, ami 300 K-en körülbelül $2{,}87\cdot10^{-21}$ J. Teljes rangú kezdeti közös állapotból véges dimenzióban unitér művelettel pontosan tiszta memóriát sem kaphatunk, mert a rang megmarad. Ha a végső klasszikus hibavalószínűség $\delta$, a korlát $k_{\mathrm B}T\ln 2\,[1-h_2(\delta)]$. A hő és a befektetett munka azonosításához még a memória belső energiájának változását is vizsgálni kell.

### K.5. Az idő nyila egy mérési naplóban

Képzeljünk el egy molekuláris gépet három megfigyelhető állapottal. A gép az óramutató járásával egyező irányban $k_+$, fordítva $k_-$ rátával ugrik a szomszédos állapotba. Mindkét ráta pozitív, egységük $\mathrm{s}^{-1}$. A folyamat stacionárius eloszlása minden rátaarány mellett egyenletes. Egyetlen fénykép entrópiája mindig $\ln 3$, akkor is, ha a gépet erős kémiai hajtás tartja mozgásban.

**Kísérlet az időiránnyal.** Valaki véletlenszerűen előre vagy visszafelé játssza le a stacionárius felvételt. Jelölje $\mathbb P$ az előre haladó pályák eloszlását, $\mathbb P^\leftarrow$ az időtükrözött pályákét. Egy $\gamma$ pályán $N_+$ és $N_-$ a kétféle ugrás száma. Az induló valószínűségek azonosak, a várakozási tényezők kiesnek a hányadosból. Így a logaritmikus valószínűségi hányados

$$
\Lambda(\gamma)=\ln\frac{\mathrm d\mathbb P}
{\mathrm d\mathbb P^\leftarrow}(\gamma)
=(N_+-N_-)\ln\frac{k_+}{k_-}.
$$

Egyenlő előzetes esélyeknél $\Lambda>0$ esetén az előre lejátszás a valószínűbb. A $\tau$ hosszúságú időablakban $\langle N_\pm\rangle=k_\pm\tau$. Ha az ugrások fizikailag feloldott elemi átmenetek, és teljesül a lokális részletes egyensúly feltétele, a rátaarány logaritmusa a környezet entrópiaváltozása $k_{\mathrm B}$ egységekben. Ekkor

$$
\dot S_{\rm term}
=\frac{k_{\mathrm B}}{\tau}D(\mathbb P\Vert\mathbb P^\leftarrow)
=k_{\mathrm B}(k_+-k_-)\ln\frac{k_+}{k_-}\geq0.
$$

A $k_+=4\,\mathrm{s}^{-1}$, $k_-=1\,\mathrm{s}^{-1}$ választással másodpercenként $3\ln 4$ natnyi bizonyítékot gyűjtünk átlagosan a helyes időirány mellett. Egyensúlyban a két ráta megegyezik. Ekkor a pálya továbbra is véletlenszerű, de az időirány statisztikailag felismerhetetlen.

**Mit veszít egy érzékelő?** Ha csak azt látjuk, hogy a gép az első állapotban van-e, a másik két állapot felcserélése láthatatlan. Ez a felcserélés éppen megfordítja a körüljárást. A teljes megfigyelt bináris folyamat így időszimmetrikus, miközben a gép disszipál. [Roldán és Parrondo pályastatisztikai módszere](https://arxiv.org/abs/1201.5613)

Általánosabban legyen $Y$ a teljes pálya időtükrözéssel felcserélhető, diszkrét megfigyelése, és legyen $P,Q$ az előre és visszafelé lejátszott teljes pályák eloszlása. A relatív entrópia láncszabálya szerint

$$
D(P\Vert Q)-D(P_Y\Vert Q_Y)
=\sum_y P_Y(y)D(P_{\gamma\mid y}\Vert Q_{\gamma\mid y})\geq0.
$$

A jobb oldal pontosan a megfigyelés után rejtve maradó időirány-információ. Az alsó becslés akkor éles, ha ugyanazt a megfigyelést rögzítve a két feltételes pályaeloszlás azonos majdnem mindenütt.

### K.6. Negatív feltételes entrópia és kvantummemória

Az előző törlési feladat módosul, ha a törlendő $A$ regiszterhez korrelált $B$ segédmemória is hozzáférhető. Klasszikus esetben legyen $A$ egy szabályos véletlen bit, és legyen $B$ ennek pontos másolata. Az $(A,B)\mapsto(A\oplus B,B)$ művelet saját inverze. A ténylegesen előforduló 00 és 11 párból 00 és 01 lesz. Az első regiszter törlődött, a második megmaradt, és a közös entrópia sem változott.

Klasszikusan $H(A\mid B)$ a feltételes eloszlások entrópiáinak súlyozott átlaga, ezért nemnegatív. Kvantumrendszerekre az entrópiák különbségével általánosítjuk a fogalmat. Ezen az oldalon a számolás áttekinthetősége érdekében ismét bitben mérünk.

$$
H_2(A\mid B)=H_2(\rho_{AB})-H_2(\rho_B),
\qquad \rho_B=\mathrm{Tr}_A\,\rho_{AB}.
$$

Hasonlítsuk össze a klasszikus másolatot leíró keveréket és egy maximálisan összefonódott Bell-állapotot.

$$
\rho_{\rm kl}=\tfrac12\bigl(|00\rangle\langle00|+|11\rangle\langle11|\bigr),
\qquad |\Phi^+\rangle=\frac{|00\rangle+|11\rangle}{\sqrt2}.
$$

Mindkét esetben $\rho_A=\rho_B=\mathbf 1_2/2$. A közös klasszikus keveréknek két nem nulla sajátértéke van, mindkettő $1/2$. A Bell-állapot sűrűségmátrixa egydimenziós projektor. Egyetlen nem nulla sajátértéke 1.

| Állapot | $H_2(A)$ | $H_2(AB)$ | $H_2(A\mid B)$ | $I_2(A;B)$ |
|---|---:|---:|---:|---:|
| Független, egyenletes bitek | 1 | 2 | 1 | 0 |
| Klasszikus másolat | 1 | 1 | 0 | 1 |
| Bell-pár | 1 | 0 | −1 | 2 |

**A negatív érték műveleti jelentése.** [Del Rio és munkatársai](https://arxiv.org/abs/1009.1630) modelljében degenerált energiaszintek, közös kvantumos hozzáférés és sok független példány esetén az aszimptotikus törlési munkaköltség példányonként $k_{\mathrm B}T\ln 2\,H_2(A\mid B)$. A Bell-pár esetében munka nyerhető ki, miközben $A$ tiszta alaphelyzetbe kerül és $B$ redukált állapota megmarad. Az eredeti összefonódást közben felhasználjuk. Az újabb ciklushoz a párt újra elő kell állítani.

Ha előbb mindkét regisztert a számítási bázisban megmérjük, a két esetben azonos klasszikus gyakoriságokat kapunk. A puszta 00 és 11 napló alapján ezért a negatív feltételes entrópia nem igazolható.

### K.7. Kutatási példa – mit igazol egy törlési kísérlet?

[Bérut és munkatársai kísérletében](https://www.nature.com/articles/nature10872) egy folyadékban mozgó kolloid részecske helyzete képviselte a bitet. A két potenciálminimum a két logikai állapotnak felelt meg. Az optikai potenciál időbeli változtatásával a részecskét az egyik kijelölt tartományba terelték. Lassú protokolloknál az átlagosan leadott hő megközelítette a Landauer-határt. Hogyan lehetne egy hasonló kísérlet nyers pályáiból ellenőrizni ezt az állítást?

**1. A mérendő mennyiség meghatározása.** Legyen $U(x,\lambda)$ a kalibrált potenciál és $\lambda_t$ a külső vezérlés. A túlcsillapított, izoterm Langevin-modellben, kellően sima vezérlésre a részecskén végzett munka és a fürdőnek átadott hő egy pályán

$$
W=\int_0^\tau \partial_\lambda U(x_t,\lambda_t)\dot\lambda_t\,\mathrm dt,
\qquad Q_R=W-[U(x_\tau,\lambda_\tau)-U(x_0,\lambda_0)].
$$

A kezdeti és végső potenciál azonossága még nem garantálja, hogy egy adott pályán a szögletes zárójel nulla. Ha a két kút szimmetrikus és a részecske mindkét végponton kúton belüli termikus egyensúlyban van, az átlagos energiaváltozás eltűnhet.

**2. A logikai és a fizikai entrópia szétválasztása.** Jelölje $L$ a kút címkéjét, $X$ a részecske finoman felosztott helykoordinátáját. Mivel $L$ az $X$ függvénye, $H(X)=H(L)+H(X\mid L)$. A logikai entrópiacsökkenést csak akkor azonosíthatjuk a teljes helyzeti entrópiacsökkenéssel, ha a második tag változása elhanyagolható. Ezt a kutakon belüli hisztogramokkal külön ellenőrizhetjük.

**3. Hibás törlések elszámolása.** Egyenletes bemenet és 95%-os siker mellett a K.4. szerinti ideális hőkorlát $[1-h_2(0{,}05)]k_{\mathrm B}T\ln2\approx0{,}714\,k_{\mathrm B}T\ln2$. A sikeres pályák kiválogatása megváltoztatná az átlagot. A teljes mintán becsüljük a hőt és a hibaarányt, majd közös újramintavételezéssel adjunk bizonytalansági intervallumot a kettőből számolt többlethőre. Korrelált méréseknél egész mérési blokkokat mintázzunk újra.

**Nyitott vizsgálati feladat.** Ismételjük meg a kiértékelést minden második, majd minden negyedik helyminta megtartásával. A végállapotokból becsült hibaarány változatlan maradhat, miközben a munka integráljának numerikus becslése eltolódik. A kétféle becslés eltérő érzékenysége megmutatja, miért kell az információvesztést és az energiaátadást külön mérni.

