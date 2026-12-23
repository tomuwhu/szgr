# I.1-03. Információ az emberi agyban

### 1. Egy elfordított rács útja a látórendszerben

Egy képernyőn rövid időre világos és sötét csíkok jelennek meg. A csíkok a függőlegestől néhány fokkal balra vagy jobbra dőlnek. A megfigyelőnek el kell döntenie, merre dőlt a rács. Ha ugyanazt a halvány mintát többször megmutatjuk, a válasz próbáról próbára változhat. Hol vész el a különbség két közeli dőlésszög között, és hogyan mérhetjük meg, mennyi maradt belőle?

A **kódolás** kérdése, hogy az inger változásával hogyan változik az idegi válaszok eloszlása. A **továbbítás** vizsgálatakor azt kérdezzük, hogy ebből a különbségből mi jut el más idegsejtekhez. A **feldolgozás** egyik mérhető eredménye, hogy a megfigyelő a változékony jelekből mennyire pontosan és milyen gyorsan választ a két lehetőség közül.

| Állomás | Fizikailag megfigyelhető jel | A modell változója |
|---|---|---|
| Retina | A ganglionsejtek kisülési időpontjai | Eseménysorozat |
| Szinapszis | A fogadó sejt feszültségváltozása | Időfüggő válasz |
| Látókéreg | Sok sejt együttes aktivitása | Populációs válaszvektor |
| Viselkedés | Gombnyomás és időpontja | Választás és reakcióidő |

A fotoreceptorokban a fény megváltoztatja a membránpotenciált. A retina helyi hálózata térben és időben összeveti a bemeneteket. A ganglionsejtek axonjai alkotják a látóideget. A tudatos alaklátás fő felszálló pályáján a jelek a talamusz oldalsó térdestestén át jutnak a nyakszirti elsődleges látókéregbe. A látótér szomszédos pontjainak rendezett leképezését **retinotópiának** nevezzük. [Az emberi látópálya anatómiája](https://www.ncbi.nlm.nih.gov/books/NBK553189/)

Emberi donorretinákból a [Visual properties of human retinal ganglion cells](https://pmc.ncbi.nlm.nih.gov/articles/PMC7886124/) szerzői 342 ganglionsejt fényválaszát rögzítették. A sejtek eltérő térbeli és időbeli frekvenciákra válaszoltak erősen. Így ugyanazt a képet már a retina kimenetén többféle érzékenységű sejtcsoport képviseli.

**A bizonyíték határa.** Az izolált retina megmutatja, milyen jel indulhat el az agy felé. A donor észlelési döntésére ebből nem következtethetünk. A következő részekben a rács közös gondolatkísérletként köti össze a különböző emberi vizsgálatokat. A külön jelölt számpéldák modellértékek.

### 2. Mit közöl egy akciós potenciál időpontja?

Egy axonon az akciós potenciál a membrán feszültségfüggő ioncsatornáinak működése révén újratermelődő elektromos esemény. Ugyanazon axon hasonló alakú impulzusait gyakran elegendő az előfordulási idejükkel leírni. Egy $T$ hosszú megfigyelési ablakban legyen $R=(t_1,\ldots,t_N)$ a sorozat, $N$ pedig az események száma. Az $N/T$ arány a kisülési ráta becslése.

**Milyen feltétel mellett elég megszámolni az impulzusokat?** Tegyük fel, hogy adott $\theta$ dőlésszög mellett az események inhomogén Poisson-folyamatot alkotnak, $\lambda_\theta(t)$ intenzitással. Osszuk az ablakot rövid szakaszokra. Egyetlen esemény valószínűsége első rendben $\lambda_\theta(t)\,\mathrm dt$, az üres szakaszé $1-\lambda_\theta(t)\,\mathrm dt$. A független tényezők szorzatából az időpontok együttes sűrűsége

$$
p(R\mid\theta)=
\exp\!\left[-\int_0^T\lambda_\theta(t)\,\mathrm dt\right]
\prod_{j=1}^{N}\lambda_\theta(t_j).
$$

Ha $\lambda_\theta(t)=a_\theta h(t)$, ahol az időbeli alak közös és $\int_0^T h(t)\,\mathrm dt=1$, akkor a sűrűség $e^{-a_\theta}a_\theta^N\prod_j h(t_j)$. Két dőlésszög összehasonlításakor az utolsó tényező kiesik. Az impulzusszám ebben a modellben **elégséges statisztika** az ingerre nézve.

**Ellenpélda.** Két egyformán gyakori inger mindegyike pontosan egy impulzust vált ki. Az első ingernél az impulzus 90% eséllyel az ablak első felében érkezik, a másodiknál csak 10% eséllyel. Legyen $S$ az inger és $B$ a korai vagy késői érkezés jelzője. Ebben a különálló, egyimpulzusos modellben

$$
I_2(S;N)=0,\qquad
I_2(S;B)=1-h_2(0{,}1)\approx0{,}531\ \text{bit},
$$

ahol $h_2(p)=-p\log_2p-(1-p)\log_2(1-p)$. Az időzítésből származó teljes többlet általánosan $I_2(S;R\mid N)$, mert $N$ az $R$ függvénye.

A korai érkezés fogalmának használatához a fogadó hálózatnak időbeli viszonyítási pontra van szüksége. A laboratóriumi elemző ismeri a képernyő bekapcsolásának időpontját. A fogadó idegsejt számára egy másik sejtcsoport egyidejű aktivitása adhat hasonló támpontot. Ezért a dekódolás pontosságát az ingerkezdet ismeretében és anélkül is érdemes meghatározni.

### 3. Az impulzustól a következő sejt válaszáig

A kémiai szinapszisnál a beérkező akciós potenciál hatására kalciumionok lépnek be az idegvégződésbe. A felszabaduló ingerületátvivő anyag a fogadó membrán receptoraihoz kötődik. A megváltozott ionvezetés hatása függ a fogadó sejt pillanatnyi feszültségétől is. Ugyanaz az érkező impulzus ezért más hálózati állapotban eltérő feszültségváltozást okozhat.

Egyetlen elektromos rekesszel közelítve a sejtet, a membrán töltésmérlege

$$
C_m\frac{\mathrm dV}{\mathrm dt}
=g_L(E_L-V)+g_E(t)(E_E-V)+g_I(t)(E_I-V).
$$

Itt $C_m$ a membrán kapacitása, $g_L$ a szivárgási, $g_E$ a serkentő és $g_I$ a gátló vezetés. Az $E$ értékek a megfelelő megfordulási potenciálok. Rövid ideig állandó vezetéseknél a feszültség exponenciálisan közelíti a vezetésekkel súlyozott átlagot.

$$
V_\infty=\frac{g_LE_L+g_EE_E+g_IE_I}{g_L+g_E+g_I},
\qquad \tau_m=\frac{C_m}{g_L+g_E+g_I}.
$$

**Számpélda.** Legyen $C_m=200$ pF, $g_L=10$ nS, $E_L=E_I=-70$ mV és $E_E=0$ mV. Tartósan bekapcsolunk egy $g_E=2$ nS serkentő bemenetet. Gátlás nélkül $V_\infty=-58{,}3$ mV és $\tau_m=16{,}7$ ms. Ha egyidejűleg $g_I=8$ nS gátló vezetés is megjelenik, az értékek $-63$ mV-ra és 10 ms-ra változnak.

A gátló bemenet önmagában a kezdeti $-70$ mV-on semmilyen áramot nem hajt. Mégis csökkenti a serkentő válasz nagyságát, és rövidíti azt az időt, amely alatt az egymást követő bemenetek összeadódhatnak. Ez a söntölő gátlás egyik következménye.

**Emberi mérés.** [Felnőtt emberi agykéregből származó sejtpárok vizsgálatában](https://pmc.ncbi.nlm.nih.gov/articles/PMC10016070/) 29 kapcsolatnál a válasz elmaradásának medián gyakorisága 0% volt, az interkvartilis tartomány 0–4%. A műtéti minták a középső halántéki tekervényből származtak. Az eredmény erre a sejttípusra és mérési helyzetre vonatkozik. A kimutatható szinaptikus válasz még nem jelenti azt, hogy a fogadó sejt is akciós potenciált adott le.

### 4. Melyik idegsejt segít két közeli szög elkülönítésében?

Egy rács 180 fokos elfordítás után ugyanúgy néz ki. Az orientációt ezért $\pi$ periódusú változóként kezeljük. Ha két becslés 1° és 179°, a köztük lévő legkisebb különbség 2°. A szokásos számtani átlag 90°-ot adna, éppen a megfigyelt tengelyre merőleges irányt. A körstatisztikában ezt a problémát a szögek megkettőzésével kezelhetjük.

A látókéreg egy adott sejtcsoportjának átlagos válasza függhet a rács orientációjától. Ezt a kapcsolatot **hangolási görbének** nevezzük. Legyen az $i$-edik modellsejt várható impulzusszáma egy rögzített időablakban

$$
f_i(\theta)=b+a\cos[2(\theta-\phi_i)],\qquad b>a>0,
$$

ahol $\phi_i$ a legnagyobb választ kiváltó orientáció. Az emberi látókéreg orientációfüggő aktivitását [nagy felbontású fMRI-vizsgálatok](https://pmc.ncbi.nlm.nih.gov/articles/PMC3673175/) is kimutatták. A fenti koszinuszfüggvény szemléltető egysejtmodell.

Tegyük fel, hogy az $R_i$ impulzusszámok az inger ismeretében független Poisson-eloszlásúak. A logaritmikus valószínűségfüggvény deriváltja megadja, hogy egy kis szögváltozásra mennyire érzékeny a megfigyelt válasz valószínűsége. Ennek várható négyzete a **Fisher-információ**.

$$
\begin{aligned}
\partial_\theta\ln p(\mathbf R\mid\theta)
&=\sum_i (R_i-f_i)\frac{f_i'}{f_i},\\
J(\theta)&=\mathbb E_\theta[(\partial_\theta\ln p)^2]
=\sum_i\frac{[f_i'(\theta)]^2}{f_i(\theta)}.
\end{aligned}
$$

Az utolsó lépésben a kereszttagok a függetlenség miatt eltűnnek, a Poisson-variancia pedig $f_i$. A hangolási görbe csúcsán a derivált nulla. Az ott legerősebben válaszoló sejt a két oldalra történő kis elfordításokra azonos várható választ ad. A meredek szakaszon működő másik sejt különbséget tehet közöttük.

A Cramér–Rao-korlát szerint reguláris modellben egy lokálisan torzítatlan becslőre $\mathrm{Var}(\hat\theta)\geq1/J(\theta)$. Radiánban számolva $J=400\,\mathrm{rad}^{-2}$ esetén a szórás legalább $0{,}05$ radián, azaz körülbelül 2,86°. A Fisher-információ helyi érzékenységet mér, ezért egysége itt inverz radiánnégyzet.

### 5. Miért nem old meg mindent több idegsejt?

Képzeljünk el két szinte azonos rácsot. A dőlésszög növelése az egyik sejtcsoport aktivitását emeli, a másikét csökkenti. Ha valamilyen belső ingadozás ugyanezt a mintázatot hozza létre, akkor egyetlen populációs válaszból nehéz megállapítani, valóban megmozdult-e a rács.

Egy $\theta_0$ referencia körül használjunk lokálisan lineáris, Gauss-zajú modellt. Legyen $\mathbf d=\mathbf f'(\theta_0)$ az inger változását követő irány a válaszok terében. A válasz és a zaj kovarianciája legyen

$$
\mathbf R=\mathbf f(\theta_0)+\mathbf d(\theta-\theta_0)+\boldsymbol\eta,
\qquad \boldsymbol\eta\sim\mathcal N(\mathbf 0,\Sigma).
$$

A lineáris becslő $\hat\theta=\theta_0+\mathbf w^\top[\mathbf R-\mathbf f(\theta_0)]$. A torzítatlansághoz $\mathbf w^\top\mathbf d=1$ kell. A variancia $\mathbf w^\top\Sigma\mathbf w$. Pozitív definit $\Sigma$ esetén a feltételes minimumot Lagrange-szorzóval keresve $\Sigma\mathbf w$ arányos lesz $\mathbf d$-vel. A normalizálás után

$$
\mathbf w_*=\frac{\Sigma^{-1}\mathbf d}{\mathbf d^\top\Sigma^{-1}\mathbf d},
\qquad \mathrm{Var}(\hat\theta_*)=\frac{1}{\mathbf d^\top\Sigma^{-1}\mathbf d}.
$$

**A megkülönböztethetetlen zaj.** Legyen az alapzaj kovarianciája $\Sigma_0$, és adódjon hozzá egy független, zérus várható értékű $\xi\mathbf d$ ingadozás, ahol $\mathrm{Var}(\xi)=\varepsilon$. Minden torzítatlan becslőre $\mathbf w^\top(\xi\mathbf d)=\xi$. Ezt a zajt tehát az összes megengedett súlyozás változatlanul továbbítja. Ha $J_0=\mathbf d^\top\Sigma_0^{-1}\mathbf d$, akkor

$$
\mathrm{Var}(\hat\theta_*)=J_0^{-1}+\varepsilon,
\qquad J=\frac{J_0}{1+\varepsilon J_0}.
$$

Hiába nő $J_0$ korlátlanul az új sejtek bevonásával, $J$ legfeljebb $1/\varepsilon$ értékhez közelít. Ha a közös ingadozás szögben kifejezett szórása 1°, az optimális becslés szórása sem csökkenhet 1° alá.

[Moreno-Bote és munkatársai](https://www.nature.com/articles/nn.3807) ezt az információt korlátozó korrelációk elméletében vizsgálták. Az átlagos páronkénti korreláció önmagában kevés a pontosság megítéléséhez. Tudnunk kell, mennyire esik egybe a zaj térbeli mintázata az inger által kiváltott változással.

### 6. Kiolvasható-e a látókéregből a bizonytalanság?

A kódolási modell az ingerből indul ki, és az idegi válasz valószínűségét adja meg. A dekódolás iránya fordított. Ha egy adott válaszmintázatot látunk, mely szögek jöhetnek szóba? Bayes tétele szerint az előzetes $p(\theta)$ eloszlás és a megfigyelési modell együtt határozza meg az utólagos eloszlást.

$$
p(\theta\mid\mathbf r)=
\frac{p(\mathbf r\mid\theta)p(\theta)}
{\int_0^\pi p(\mathbf r\mid u)p(u)\,\mathrm du}.
$$

Azonos legvalószínűbb szög mellett is eltérhet az eloszlás szélessége. Ha mindössze egyetlen becsült szöget őrzünk meg, ezt a különbséget elveszítjük. A teljes eloszlásból viszont azt is megadhatjuk, mekkora az esélye, hogy a rács a referencia egyik vagy másik oldalára dőlt.

**Számpélda.** A függőleges környezetében bontsuk ki az orientációt előjeles szöggé. Két próbában a közelítő normális utóeloszlás átlaga egyaránt $+2°$, a szórás először 1°, majd 4°. Ha $\Phi$ a standard normális eloszlásfüggvény, akkor

$$
P(\theta>0\mid\mathbf r_1)=\Phi(2)\approx0{,}977,\qquad
P(\theta>0\mid\mathbf r_2)=\Phi(0{,}5)\approx0{,}691.
$$

Azonos hibaköltségek mellett mindkét esetben jobbra dőlést választanánk. Ha azonban egy téves jobbra döntés négyszer annyiba kerül, mint egy téves balra döntés, akkor $4(1-p)<p$ szükséges a jobbra választáshoz. A küszöb 80%. Ekkor ugyanaz a két szögbecslés már eltérő döntéshez vezet.

**Emberi vizsgálat.** [Van Bergen és munkatársai](https://pmc.ncbi.nlm.nih.gov/articles/PMC4670781/) funkcionális MR-felvételekből, generatív modellel becsülték a látott orientáció eloszlását. A nagyobb dekódolt bizonytalansághoz nagyobb viselkedéses szóródás társult. Az elemzésben az inger orientációjának és a résztvevők közötti különbségeknek a hatását is figyelembe vették.

A funkcionális MRI a vér oxigénellátottságával összefüggő jelet mér, sok sejt aktivitását összesítve. A kutató által becsült eloszlás szélességét a mérési zaj és a modell feltételezései is alakítják. A viselkedéssel való együttjárás fontos ellenőrzés, de nyitva hagyja, pontosan milyen idegi művelettel jut el az agy a választásig.

### 7. Mikor gyűlt össze elég bizonyíték a döntéshez?

Térjünk vissza a balra vagy jobbra dőlő rácshoz. A megfigyelő most maga választhatja meg, mikor nyomja meg a gombot. A gyors válasz kevés megfigyelésen alapulhat, a további várakozás időbe kerül. Hogyan kapcsolható össze a reakcióidő és a hibaarány ugyanabban a modellben?

Legyen $H_+$ és $H_-$ két rögzített dőlésszög hipotézise. Az egymást követő $x_k$ megfigyelések az adott hipotézis mellett legyenek függetlenek. A Bayes-szabály ismételt alkalmazásával az utólagos esély logaritmusa összeadódó tagokra bomlik.

$$
L_n=\ln\frac{P(H_+)}{P(H_-)}
+\sum_{k=1}^n\ln\frac{p(x_k\mid H_+)}{p(x_k\mid H_-)}.
$$

Egyetlen új megfigyelés átlagos hozzájárulása $H_+$ fennállásakor $D(p_+\Vert p_-)$ nat, míg $H_-$ mellett $-D(p_-\Vert p_+)$ nat. Az I.1-01. kiegészítés relatív entrópiája itt azt méri, milyen gyorsan gyűlik átlagosan a helyes hipotézis melletti bizonyíték megfigyelésenként.

**Kidolgozott döntési pálya.** Induljunk egyenlő esélyekkel. Minden jelzés 75% valószínűséggel a helyes oldalra mutat. Egy pozitív jelzés háromszorozza, egy negatív harmadolja a jobbra dőlés esélyét. Álljunk meg, amint valamelyik hipotézis utólagos valószínűsége eléri a 95%-ot.

| Lépés | Jelzés | Jobbra és balra dőlés esélyaránya | Jobbra dőlés valószínűsége |
|---|---|---:|---:|
| 1. | + | 3 : 1 | 75,0% |
| 2. | + | 9 : 1 | 90,0% |
| 3. | − | 3 : 1 | 75,0% |
| 4. | + | 9 : 1 | 90,0% |
| 5. | + | 27 : 1 | 96,4% |

A küszöböt az ötödik lépésben lépjük át. Ha az első három jelzés pozitív lett volna, ugyanaz a döntés két lépéssel korábban megszületik. Korrelált megfigyeléseknél a hányadosban az előzményekre feltételes sűrűségek szükségesek, különben ugyanazt a bizonyítékot többször beszámíthatjuk.

[O’Connell és munkatársai](https://www.nature.com/articles/nn.3248) emberi EEG-vizsgálatban, fokozatos célészlelési feladatban a döntésig felépülő jelet azonosítottak. Ez összhangban van a bizonyítékgyűjtéssel. A fenti pontos logaritmikus szabály a modell feltevése. A kettő közötti kapcsolatot a választások, reakcióidők és idegi jelek együttes előrejelzésével lehet vizsgálni.

**Kapcsolódó jegyzetek** · [Az információ fizikája](01-01-informacio-es-fizika.md) · [Információ a sejtben](01-02-informacio-a-sejtben.md)

