# I.1-06. Fekete lyukak és információ

### 1. Mi marad meg az összeomló csillagból?

Képzeljünk el két összeomló anyagfelhőt. Tömegük azonos, egyiknek sincs össztöltése vagy perdülete. Egyetlen különbséget követünk nyomon. Az egyik felhőben egy kvantumbitet $|+\rangle$, a másikban $|-\rangle$ állapotban készítettünk elő. A két állapot ortogonális, energiájukat azonosnak választjuk. A kialakuló fekete lyukak nyugalmi külső geometriája a klasszikus elméletben azonos lehet. Ha mindkét fekete lyuk teljesen elpárolog, milyen mérés különböztetheti meg a két történetet?

Az összeomlás során távozó közönséges sugárzást is számításba kell venni. A gondolatkísérletben feltesszük, hogy ez a korai jel a kiválasztott bitről semmit sem árul el. A kérdést így a fekete lyuk későbbi kvantumos sugárzására szűkíthetjük.

**A horizont mint termodinamikai rendszer.** Egy nem forgó, töltetlen, négy téridő-dimenziós Schwarzschild-fekete lyuk horizontjának sugara $r_s=2GM/c^2$, területe $A=4\pi r_s^2$. A Bekenstein–Hawking-entrópia és a Planck-hossz kapcsolata

$$
S_{\rm BH}=k_{\rm B}\frac{A}{4\ell_{\rm P}^2}
=\frac{4\pi k_{\rm B}GM^2}{\hbar c},
\qquad \ell_{\rm P}^2=\frac{G\hbar}{c^3}.
$$

A továbbiakban $s=S/k_{\rm B}$ a dimenziótlan entrópia természetes logaritmussal. Bitben mérve $s/\ln 2$ az értéke. Egy naptömegű fekete lyuk sugara körülbelül 2,95 km, entrópiája pedig mintegy $1{,}51\cdot10^{77}$ bit. Ez a makroszkopikus paraméterekkel összeegyeztethető állapotok számának logaritmusaként értelmezhető. Egyetlen konkrét tiszta mikroállapot von Neumann-entrópiája ettől még nulla lehet.

Az első főtétel szerint töltés és forgás hiányában $\mathrm d(Mc^2)=T_{\rm H}\mathrm dS_{\rm BH}$. A tömeg szerinti deriválás eredménye

$$
T_{\rm H}=\frac{\hbar c^3}{8\pi G k_{\rm B}M}
\approx6{,}17\cdot10^{-8}\ \mathrm K\,\frac{M_\odot}{M}.
$$

A kisebb tömeghez magasabb hőmérséklet tartozik. Egy naptömegű fekete lyuk ennélfogva sokkal hidegebb a mai, mintegy 2,7 K-es kozmikus mikrohullámú háttérnél. A következő párolgási modellben a beérkező sugárzást elhanyagoljuk. [A fekete lyukak entrópiájának áttekintése](https://arxiv.org/abs/2006.06872)

### 2. Miért sugároz egy fekete lyuk?

Egy összeomló csillag mellett elhaladó, későn kijutó fénysugár visszafelé követve rendkívül közel kerül a kialakuló horizonthoz. A távoli megfigyelő időkoordinátája és a horizonton szabályos időparaméter között ekkor közel exponenciális kapcsolat alakul ki. Ez a geometriai összefüggés áll [Hawking eredeti számításának](https://www.ift.uam-csic.es/sites/default/files/Hawking%20Particle%20Creation.pdf) középpontjában.

Legyen $u$ a távoli megfigyelő retardált ideje, $U$ pedig a bejövő fénysugarakat címkéző affin paraméter. Késői időkre, a hullámok szórását leíró potenciált egyelőre elhanyagolva,

$$
U\simeq U_0-Ce^{-\kappa u},\qquad
\kappa=\frac{c^3}{4GM},\qquad C>0.
$$

Itt $\kappa$ a felületi gravitáció fénysebességgel osztott értéke, egysége inverz másodperc. A távolban pozitív frekvenciájú $e^{-i\omega u}$ módus visszakövetve $(U_0-U)^{i\omega/\kappa}$ alakú tényezőt kap. Ennek Fourier-felbontásában az $U$ szerinti pozitív és negatív frekvenciák egyaránt megjelennek.

**A részecskeszám eredete.** A két módusbázis közötti Bogoljubov-transzformáció a megsemmisítő és keltő operátorokat keveri. A hatványfüggvény Fourier-integráljában a két frekvenciaelőjelhez tartozó kontúrelforgatás eltérő valós exponenciális tényezőt ad. A megfelelő együtthatók abszolút négyzetének aránya

$$
\frac{|\beta_{\omega\omega'}|^2}{|\alpha_{\omega\omega'}|^2}
=e^{-2\pi\omega/\kappa}.
$$

Egy normált, ideális bozonos móduspárra $|\alpha|^2-|\beta|^2=1$. Az arányból így a bejövő vákuumban mért kimenő átlagos részecskeszám

$$
\langle N_\omega\rangle=|\beta|^2
=\frac{1}{e^{2\pi\omega/\kappa}-1}
=\frac{1}{e^{\hbar\omega/(k_{\rm B}T_{\rm H})}-1}.
$$

A valódi, távoli spektrumot a görbült téridő szórási potenciálja módosítja. Az egyes frekvenciákhoz és impulzusmomentumokhoz tartozó áteresztési tényezők a szürketestfaktorok. A horizont közelében meghatározott hőmérsékletből ezért önmagában még nem olvasható ki a teljes sugárzási teljesítmény.

### 3. Hol keletkezik az információs paradoxon?

A termikus részecskeszám és az információvesztés közötti különbség egyetlen bozonos móduspáron látható. Jelölje $B$ a kijutó módust, $A$ a belső partnerét. Az ideális kétmódusú közelítésben az együttes állapot tiszta. Legyen $q=\exp[-\hbar\omega/(k_{\rm B}T_{\rm H})]$.

$$
|\Psi\rangle_{AB}=\sqrt{1-q}\sum_{n=0}^{\infty}
q^{n/2}|n\rangle_A|n\rangle_B.
$$

A külső megfigyelő számára elérhető állapotot az $A$ rendszer szerinti részleges nyom adja. Mivel $\langle m|n\rangle=\delta_{mn}$, a különböző részecskeszámokat összekötő tagok kiesnek.

$$
\rho_B=(1-q)\sum_{n=0}^\infty q^n|n\rangle\langle n|,
\qquad \bar n=\frac{q}{1-q}.
$$

A geometriai eloszlásból közvetlenül kiszámíthatjuk a külső módus entrópiáját. A $-\ln(1-q)-n\ln q$ mennyiség várható értékét kell venni.

$$
s(B)=-\mathrm{Tr}(\rho_B\ln\rho_B)
=(1+\bar n)\ln(1+\bar n)-\bar n\ln\bar n.
$$

Ha $q=1/2$, akkor $\bar n=1$ és $s(B)=2\ln 2$, azaz két bit. Egyetlen bozonos módus tetszőleges számú gerjesztést tartalmazhat, ezért itt nem érvényes az egyetlen kvantumbitre vonatkozó egybites felső korlát. Eközben $s(AB)=0$. A külső entrópia teljes egészében az összefonódásból ered.

**A konfliktus a párolgás végén jelenik meg.** Tegyük fel, hogy a teljes kezdeti állapot tiszta, a fejlődés unitér, és a fekete lyuk maradvány nélkül eltűnik. Ha végül minden szabadsági fok a sugárzásban van, annak együttes állapota is tiszta. Az egymástól független Hawking-párok közelítésében viszont minden újabb külső módus pozitív entrópiát ad az addigi sugárzáshoz. A belső partnerek eltűnése után mi tisztítaná meg ezt az állapotot?

Az egyes módusok termikus jellege önmagában megengedi a tiszta végállapotot. Már két összefonódott kvantumbit is lehet külön-külön maximálisan kevert és együtt tiszta. A paradoxon feloldásához azt kell megérteni, hogyan alakulnak a különböző időpontokban kibocsátott módusok **együttes korrelációi**.

### 4. A Page-görbe és a fordulópont kiszámítása

Legyen $R$ az összegyűjtött sugárzás, $F$ a megmaradt fekete lyuk. Ha az $RF$ rendszer tiszta és a két rész Hilbert-tere faktorizálható, a Schmidt-felbontás miatt $s(R)=s(F)$. A kisebbik tér dimenziója korlátozza az összefonódást. Ha $m\leq n$ a két dimenzió, a Haar-mérték szerint véletlen tiszta állapot kisebbik részének [Page-féle átlagos entrópiája](https://arxiv.org/abs/gr-qc/9305007)

$$
\mathbb E\,s(R)=\sum_{k=n+1}^{mn}\frac1k-\frac{m-1}{2n}
\simeq\ln m-\frac{m}{2n}.
$$

Nagy dimenzióknál a vezető tag a kisebbik rész maximális entrópiája. A következő közelítés ezt alkalmazza egy gyorsan keveredő fekete lyukra. A sugárzás termodinamikai entrópiája a fekete lyuk entrópiaveszteségének $\eta$-szorosa. Fotonok és gravitonok emissziójára [Page számításában](https://arxiv.org/abs/1301.4995) $\eta\simeq1{,}4847$.

![A sugárzás entrópiája eleinte nő, majd a teljes párolgási idő 53,8 százalékánál a csökkenő fekete lyuk entrópiáját kezdi követni.](abrak/01-06-page-gorbe.svg)

*1. ábra. A zöld görbe a két szaggatott ág minimuma. Az entrópia egysége a kezdeti fekete lyuk entrópiája. A töréspont a vezető rendű közelítés sajátossága.*

Állandó emissziós együtthatóval $\dot M=-a/M^2$. Integrálva $M^3=M_0^3-3at$, így a teljes párolgási idő $t_{\rm ev}=M_0^3/(3a)$. Legyen $x=t/t_{\rm ev}$ és $f=s_{\rm BH}(t)/s_0=(1-x)^{2/3}$. A két ág ott találkozik, ahol $f=\eta(1-f)$. Ebből

$$
\frac{t_{\rm Page}}{t_{\rm ev}}
=1-\left(\frac{\eta}{1+\eta}\right)^{3/2}\simeq0{,}5381.
$$

Ekkor az eredeti horizontentrópia 59,75%-a maradt meg. A fordulópont helye az emissziós modelltől és a kezdeti állapottól függ. A görbe egy unitér párolgási folyamat statisztikai becslése. A téridő dinamikájából való levezetése külön feladat.

### 5. Egy késői foton és két összefonódási partner

Képzeljük el, hogy a Page-idő után már összegyűjtöttük a korai sugárzást. Jelölje ezt $R$, egy újabb kifelé haladó hullámcsomagot $B$, annak horizonton belüli partnerét pedig $A$. Az érveléshez olyan kibocsátási lépést választunk, amelyben a sugárzás finomfelbontású entrópiája csökken. Szükség esetén $B$ több módust is tartalmazhat.

A csökkenés az I.1-01. jegyzetben tárgyalt összefonódás nyelvén azt jelenti, hogy az új sugárzás **feltételes kvantumentrópiája negatív**.

$$
s(B\mid R)=s(BR)-s(R)<0.
$$

Másrészt egy nagy tömegű fekete lyuk horizontján áthaladó, szabadon eső megfigyelő közel vákuumállapotot vár a rövid hullámhosszú módusokra. A 3. rész ideális móduspárjára $s(AB)=0$ és $s(A)=s(B)>0$. Következésképp

$$
s(B\mid A)=s(AB)-s(A)=-s(B)<0.
$$

Három független tenzortényező esetén ez a két állítás összeegyeztethetetlen. Az erős szubadditivitással ekvivalens gyenge monotonitás ugyanis megköveteli, hogy

$$
s(AB)+s(BR)\geq s(A)+s(R),
\qquad s(B\mid A)+s(B\mid R)\geq0.
$$

**Levezetés.** Egészítsük ki az $ABR$ rendszert egy $C$ segédrendszerrel úgy, hogy $ABRC$ tiszta legyen. A feltételes kölcsönös információ nemnegatív, ezért $s(AB)+s(AC)\geq s(A)+s(ABC)$. A teljes állapot tisztaságából $s(AC)=s(BR)$ és $s(ABC)=s(R)$, ami éppen a kívánt egyenlőtlenség.

Ha a belső partnerrel való összefonódás miatt $s(B\mid A)\leq-\delta$ valamely pozitív $\delta$ mellett, akkor a korai sugárzás entrópiája legalább $\delta$ értékkel nő. Az ellentmondás tehát a tökéletes móduspár kis zavarása mellett is fennmarad.

Ez az [Almheiri–Marolf–Polchinski–Sully-féle tűzfalérv](https://arxiv.org/abs/1207.3123) információelméleti magja. A „tűzfal” a horizont menti vákuumszerkezet radikális sérülésének hipotézise. Az egyenlőtlenség önmagában nem jósol ilyen fizikai objektumot. Az érvelés másik vizsgálható pontja, hogy $A$ és $R$ valóban egymástól független kvantumrendszerként kezelhető-e.

### 6. A holografikus elv és a tér geometriája

Ha egy doboz minden élét kétszeresére növeljük, az azonos sűrűségű rácspontok száma nyolcszorosára nő. Egy Schwarzschild-horizont sugarának megkétszerezése viszont négyszeresére növeli az entrópiát. Mi akadályozza meg, hogy tetszőlegesen sok független adatot zsúfoljunk egy véges térrészbe? A gravitációs leírásban a tároláshoz szükséges energia magát a geometriát is megváltoztatja.

A **holografikus elv** szerint bizonyos gravitációs rendszerek fizikai szabadsági fokai alacsonyabb dimenziós leírásban is kódolhatók. Általános téridőben már annak megadása is gondot okoz, hogy egy felület mely térfogathoz tartozik. [Bousso kovariáns entrópiakorlátja](https://arxiv.org/abs/hep-th/9911002) ezért a felületről merőlegesen induló, nem növekvő keresztmetszetű fénysugárnyalábok által kifeszített fényfelületen áthaladó entrópiára fogalmaz meg területarányos korlátot.

**Egy konkrét megvalósulás.** [Maldacena AdS/CFT-dualitásában](https://arxiv.org/abs/hep-th/9711200) egy aszimptotikusan anti-de Sitter-térbeli gravitációs elmélet és a peremén értelmezett konform térelmélet ugyanazon fizika két leírását adja a dualitási feltevés szerint. A peremelmélet unitér időfejlődése erős érv amellett, hogy a vele duális gravitációs folyamatok is megőrzik a kvantuminformációt.

A kapcsolatot a [Ryu–Takayanagi-formula](https://arxiv.org/abs/hep-th/0603001) teszi számszerűvé. Statikus, klasszikus Einstein-gravitációval leírható esetben a perem $D$ tartományának összefonódási entrópiája vezető rendben, $\hbar=c=1$ egységekben

$$
s(D)=\frac{\mathrm{Area}(\gamma_D)}{4G_N}.
$$

A $\gamma_D$ minimális területű felület a peremtartomány széléhez illeszkedik, és $D$-vel együtt egy térbeli tartományt határol. A két oldalt egymásnak megfelelő rövidtávú levágással kell értelmezni. Három téridő-dimenziós gravitációban a „terület” egy görbe hossza. A peremállapot összefonódásának változását így geometriai hosszváltozás írhatja le.

Az anti-de Sitter-tér szokásos visszaverő peremfeltételei mellett a sugárzás visszatérhet. Párolgás vizsgálatához ezért gyakran külső, gravitáció nélküli sugárzásgyűjtőt csatolnak a rendszerhez. A modell határfeltételei lényegesen eltérnek egy csillag összeomlásával kialakult, közel izolált fekete lyuk környezetétől.

### 7. A szigetformula és a Page-görbe geometriai eredete

A külső gyűjtőben felhalmozódott sugárzás legyen $R$. A félklasszikus térelméletben kézenfekvő az $R$ tartomány mezőinek entrópiáját kiszámítani. A gravitációs entrópiaszámításban azonban megjelenhet egy további, a gyűjtőtől térben elkülönülő $I$ tartomány, az úgynevezett **sziget**. A sugárzás entrópiájára alkalmazott formula természetes egységekben

$$
s(R)=\min_I\left\{
\underset{\partial I}{\operatorname{ext}}
\left[\frac{\mathrm{Area}(\partial I)}{4G_N}
+s_{\text{mező}}(R\cup I)\right]\right\}.
$$

A két tag együtt adja az általánosított entrópiát. A mezőentrópia rövidtávú divergenciáit és a gravitációs együtthatók renormálását közösen kell kezelni. Első lépésben a felület helyzetét változtatjuk, és azokat a jelölteket keressük, ahol az első variáció eltűnik. Ez az [Engelhardt–Wall-féle kvantumextremális felület](https://arxiv.org/abs/1408.3203) feltétele. Ezután az engedélyezett jelöltek közül a legkisebb általánosított entrópiájút választjuk, az üres sziget lehetőségét is beleértve.

| Jelölt | A számításba bevont mezők | Jellemző időfüggés |
|---|---|---|
| Üres sziget | A külső sugárzás | A belső partnerek hiánya miatt növekvő entrópia |
| Nem üres sziget | A sugárzás és számos belső partner | A csökkenő területtag dominálhat |

Korai időben a nagy terület miatt a második jelölt költséges. Később a szigetbe kerülő partnerek és a korábbi külső módusok együtt már kis entrópiájúak lehetnek. Az ágak sorrendje felcserélődik. A 4. részben statisztikai megfontolásból választott minimum így egyes modellekben gravitációs számításból is előáll.

**Honnan származik a második ág?** A replikamódszer egész $n$ értékekre $n$ példány segítségével számítja a $\mathrm{Tr}\rho_R^n$ mennyiséget. A von Neumann-entrópiát analitikus folytatással kapjuk.

$$
s(R)=-\left.\partial_n\ln\mathrm{Tr}\rho_R^n\right|_{n=1}.
$$

A [replikaféregjáratokat vizsgáló számításokban](https://arxiv.org/abs/1911.12333) a gravitációs útintegrál olyan nyeregpontokat is tartalmazhat, amelyek különböző példányokat kapcsolnak össze. Ezek matematikai szerepe az entrópia meghatározása. A számításból nem következik, hogy egy megfigyelő átjárható csatornán üzenetet küldhetne kifelé a horizont mögül.

### 8. Megtalálható-e az eredeti kvantumbit a sugárzásban?

Az első oldalon két ortogonális állapot megkülönböztetését kértük. Az általános kvantuminformáció megőrzésére ennél erősebb próbát ad az I.1-05. jegyzetben használt referencia. Készítsünk elő egy Bell-párt. A $Q$ referencia kívül marad, az $M$ kvantumbit beleesik a fekete lyukba. Jelölje $R$ az összegyűjtött sugárzást, $F$ pedig az összes többi szabadsági fokot. A teljes $QRF$ állapotot tisztának vesszük.

Bitben mérve a kölcsönös információ $I_2(Q;R)=S_2(Q)+S_2(R)-S_2(QR)$. Tisztaság esetén $S_2(QR)=S_2(F)$ és $S_2(QF)=S_2(R)$. A két kölcsönös információt összeadva

$$
I_2(Q;R)+I_2(Q;F)=2S_2(Q)=2\ \text{bit}.
$$

Ezúttal a fekete lyukba jutó rendszer már kezdetben összefonódott a referenciával. Ha a párolgás végén $F$ triviális, akkor $S_2(R)=S_2(Q)=1$ bit. A 4. rész nullához visszatérő görbéje a külső referenciával nem összefonódott kezdeti állapotra vonatkozott.

**A helyreállítás kritériuma.** Ha $\rho_{QF}=\rho_Q\otimes\rho_F$, akkor $I_2(Q;F)=0$. Az azonos kevert állapotot előállító tiszta kiterjesztések (purifikációk) izometrikus ekvivalenciája miatt létezik olyan, a sugárzáson végzett izometria, amely egy kimeneti kvantumbit és $Q$ között helyreállítja a Bell-párt. Ez a [Hayden–Preskill-féle gondolatkísérlet](https://arxiv.org/abs/0708.4025) alapjául szolgáló leválasztási elv. A dekódoló létezéséből a szükséges számítási idő még nem következik.

**Mi lett a belső partnerrel?** A [holografikus kvantumhibajavítás](https://arxiv.org/abs/1411.7041) nyelvén egy belső megfigyelhető mennyiségnek lehet a külső szabadsági fokokon ható reprezentációja. A [sugárzásból rekonstruálható tartomány](https://arxiv.org/abs/1905.08255) a Page-idő után belső régiót is tartalmazhat. Ilyenkor ugyanazt a logikai szabadsági fokot kétszer számolnánk, ha a belső partnert és annak sugárzásbeli reprezentációját független példányokként kezelnénk.

A holografikus modellekben tehát kiszámítható az unitér fejlődéssel összeegyeztethető entrópiagörbe. Egy valós, négy dimenzióban párolgó csillagtömegű fekete lyuk teljes mikroszkopikus leképezését és a konkrét üzenet gyakorlati visszanyerését ezek a számítások még nem adják meg.

**Kapcsolódó jegyzetek** · [Az információ fizikája](01-01-informacio-es-fizika.md) · [Kvantuminformatika](01-05-informacio-a-kvantumszamitogepben.md)

