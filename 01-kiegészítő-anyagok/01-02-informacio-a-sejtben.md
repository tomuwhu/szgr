# I.1-02. Információ a sejtben

### 1. Mit olvas ki egy fehérje a DNS-ből?

Egy fejlődő ecetmuslica-embrióban az egymástól néhány sejtmagnyira elhelyezkedő magok lényegében ugyanazt a DNS-t tartalmazzák. Mégis eltérhet, hogy mennyi RNS íródik át bennük egy adott génről. Ha a genetikai szöveg azonos, honnan származik a különbséghez szükséges információ?

A korai embrió egyik végén nagyobb a Bicoid nevű szabályozó fehérje koncentrációja, majd a másik vég felé fokozatosan csökken. A Bicoid a DNS meghatározott szakaszaihoz kötődve befolyásolja többek között a *hunchback* gén átírását. A koncentráció térbeli változása így helyzetről szóló információt hordozhat. A gén szabályozó régiója részt vesz annak meghatározásában, hogy egy adott koncentráció milyen válasszá alakul. [Tkačik, Callan és Bialek modellje](https://arxiv.org/abs/0705.0313)

**Három különböző valószínűségi kísérlet** rejlik ebben a leírásban. Mindhárom eredményét kifejezhetjük bitben, de a mintavétel tárgya mindegyikben más.

| Mit választunk véletlenszerűen? | Mit figyelünk meg? | Mit mérünk? |
|---|---|---|
| Egy bázist egy DNS-szakaszból | A, C, G vagy T | Bázisentrópia |
| Egy szakaszt a kötőhelyek közül | A teljes betűsort | Eltérés a háttéreloszlástól |
| Egy sejtmagot az embrióból | Bemeneti és kimeneti koncentrációt | Kölcsönös információ |

A DNS egy szálán négyféle bázist különböztetünk meg. Egyetlen bázis rögzítéséhez elég két bináris számjegy. Ha azonban a kiválasztott régióban az adenin gyakorisága 70%, a másik három bázisé egyenként 10%, akkor az egybetűs entrópia

$$
H_2(B)=-0{,}7\log_2 0{,}7-3\cdot0{,}1\log_2 0{,}1
\approx1{,}357\ \text{bit}.
$$

A szomszédos bázisok függései tovább csökkenthetik az egy bázisra jutó entrópiarátát. Ebből még semmit sem tudunk arról, hogy egy adott bázis megváltozása érinti-e egy gén működését. Ahhoz olyan viszonyítási alap kell, amelyben a kötődés szerepel.

A következő négy rész egy **szemléltető matematikai modellt** épít fel. A számok kitalált eloszlásokból származnak. A záró részben visszatérünk az embrióban mért koncentrációkhoz.

### 2. Miért informatív egy kis entrópiájú kötőhely?

Vegyünk sok, azonos irányba rendezett, azonos hosszúságú kötőhelyet. Minden sor egy DNS-szakasz, minden oszlop egy adott hely a szakaszon belül. Legyen $p_i(b)$ annak valószínűsége, hogy az $i$-edik oszlopban $b$ bázis áll. A $q(b)$ háttéreloszlás azt mutatja meg, milyen gyakran számítanánk ugyanarra a bázisra a viszonyításul választott DNS-régióban.

Az oszlop **megkülönböztető információját** a két eloszlás relatív entrópiájával mérjük. Az I.1-01. kiegészítésben tárgyalt divergenciát most kettes alapú logaritmussal számítjuk.

$$
R_i=D_2(p_i\Vert q)
=\sum_{b\in\{\mathrm A,\mathrm C,\mathrm G,\mathrm T\}}
p_i(b)\log_2\frac{p_i(b)}{q(b)}.
$$

Egyenletes háttérnél $q(b)=1/4$. Mivel $\log_2(1/4)=-2$, a kifejezés $R_i=2-H_2(p_i)$ alakra egyszerűsödik. Három elképzelt oszlopban a következő értékeket kapjuk.

| Oszlop | A | C | G | T | Entrópia (bit) | $R_i$ (bit) |
|---|---:|---:|---:|---:|---:|---:|
| 1. | 1 | 0 | 0 | 0 | 0 | 2 |
| 2. | 1/2 | 0 | 1/2 | 0 | 1 | 1 |
| 3. | 1/4 | 1/4 | 1/4 | 1/4 | 2 | 0 |

Az első oszlop értékét a kötőhely ismeretében biztosan megjósoljuk. A háttérben viszont csak minden negyedik helyen várunk A-t. Az A megfigyelése így négyszeresére növeli a kötőhely javára szóló esélyhányadost. A harmadik oszlopban a legnagyobb a változatosság, de egyik betű sem segít a két modell megkülönböztetésében.

**Mi történik A-ban gazdag háttérnél?** Ha $q(\mathrm A)=0{,}7$, az első oszlop hozzájárulása már csak $\log_2(1/0{,}7)\approx0{,}515$ bit. A kötőhelyek változatlanok. A kérdés változott meg, mert más szakaszoktól kell megkülönböztetnünk őket.

A klasszikus szekvencialogó egyenletes háttér mellett az oszlop információját a betűhalom magasságával, a gyakoriságokat a betűk relatív méretével mutatja. Kis mintából a látszólagos állandóság könnyen túlbecsülhető. [Schneider és munkatársai](https://pubmed.ncbi.nlm.nih.gov/3525846/) és [Schneider és Stephens](https://pubmed.ncbi.nlm.nih.gov/2172928/)

### 3. A betűsorrendben rejlő információ

Tegyük fel, hogy az előző táblázat három oszlopa egymástól független. Egyenletes háttérben a lehetséges $4^3=64$ hárombetűs szó egyformán valószínű. A kötőhelymodell az első pozícióban egy, a másodikban kettő, a harmadikban négy betűt enged meg. Így nyolc szó marad, mindegyik $1/8$ valószínűséggel. Egy megengedett szó nyolcszor valószínűbb a kötőhelymodellben, mint a háttérben. Ennek kettes alapú logaritmusa három bit, pontosan az oszlopértékek összege.

**Mikor hibázik ez az összeadás?** Vizsgáljunk két helyet, ahol kizárólag az AA, CC, GG és TT párok fordulnak elő, egyenlő gyakorisággal. Külön-külön mindkét oszlop eloszlása egyenletes. A második betű azonban az első ismeretében biztosan megmondható. A független, egyenletes háttér tizenhat párjából mindössze négy marad.

$$
D_2(P_{12}\Vert q_1q_2)
=4\cdot\frac14\log_2\frac{1/4}{1/16}=2\ \text{bit}.
$$

A két oszlop külön vizsgálva nulla bitet adna. A hiányzó két bit teljes egészében a betűk kapcsolatában van. Ez az eltérés tetszőleges hosszúságú szakaszra felbontható. Legyen $P$ a szavak tényleges eloszlása, $p_i$ az egyes oszlopok peremeloszlása, a háttér pedig $Q=\prod_i q_i$. A törtet bővítsük a peremeloszlások szorzatával, majd vegyünk várható értéket $P$ szerint.

$$
\begin{aligned}
\log_2\frac{P(s)}{Q(s)}
&=\log_2\frac{P(s)}{\prod_i p_i(s_i)}
+\sum_i\log_2\frac{p_i(s_i)}{q_i(s_i)},\\
D_2(P\Vert Q)&=
\underbrace{\sum_i H_2(p_i)-H_2(P)}_{\text{teljes korreláció}}
+\sum_i D_2(p_i\Vert q_i).
\end{aligned}
$$

A teljes korreláció nemnegatív, hiszen maga is relatív entrópia. Két oszlop esetén éppen a kölcsönös információ. A független háttér feltevése döntő. Ha a háttérben is kizárólag azonos betűpárok szerepelnek ugyanilyen arányban, a megkülönböztető információ ismét nulla.

**Biológiai következtetés.** A két bázis közötti statisztikai kapcsolat önmagában még nem bizonyít közvetlen molekuláris kölcsönhatást. Két eltérő eredetű szekvenciacsalád összekeverése is létrehozhat függést az oszlopok között.

### 4. Hogyan jelenik meg a kötési szabadenergia a statisztikában?

Egy fehérje és a DNS érintkezésekor a bázisok kémiai csoportjai, a DNS térbeli alakja, a környező vízmolekulák és ionok egyaránt befolyásolják a komplex stabilitását. A kötés szabadenergiája ezeket a hatásokat egyetlen termodinamikai mennyiségben összegzi. Az információelmélethez vezető kapcsolat megértéséhez különítsük el a kötődés előtti és utáni mintavételt.

Legyen $Q(s)$ az $s$ szekvencia aránya a hozzáférhető DNS-szakaszok között. Képzeljünk el egyensúlyi rendszert, amelyben a szakaszok egymástól függetlenül köthetnek egy-egy fehérjét. Ha $\theta(s)$ a foglaltság valószínűsége, akkor a kötött szakaszok között megfigyelt eloszlás Bayes tétele alapján

$$
P(s\mid\text{kötött})=\frac{Q(s)\theta(s)}
{\sum_u Q(u)\theta(u)}.
$$

Az egyszerű kétállapotú modellben a szabad fehérje kémiai potenciálját $\mu$, az egy molekulára jutó kötött állapot szabadenergia-paraméterét $E(s)$ jelöli, közös referenciával. Legyen $\beta=1/(k_{\mathrm B}T)$. A foglaltság és annak kis foglaltságú közelítése

$$
\theta(s)=\frac{1}{1+\exp[\beta(E(s)-\mu)]}
\approx e^{\beta(\mu-E(s))}\quad\text{ha }\theta(s)\ll1.
$$

Ha a közelítés az összes releváns szekvenciára érvényes, a közös kémiai potenciál kiesik a normalizáláskor. A kötött mintát $P$-vel jelölve két szekvencia logaritmikus dúsulásának különbsége

$$
\log_2\frac{P(s)}{Q(s)}-\log_2\frac{P(u)}{Q(u)}
\approx-\frac{E(s)-E(u)}{k_{\mathrm B}T\ln 2}.
$$

**A telítés próbája.** Ha mindkét szakasz szinte mindig foglalt, a foglaltságok aránya egyhez tart. A két dúsulás különbsége ekkor eltűnik, miközben a szabadenergiák különbsége változatlan maradhat. A bitek és az energia közötti átváltás tehát a mintavételi modelltől függ.

Az I.1-01. jegyzet Landauer-korlátjában ugyancsak $k_{\mathrm B}T\ln 2$ szerepelt. Ott a memória entrópiacsökkenésének hőkövetkezményét vizsgáltuk. Itt a tényező a Boltzmann-súly természetes logaritmusának kettes alapra váltásából ered. [Stormo és Fields a specificitás és a szabadenergia kapcsolatáról](https://pubmed.ncbi.nlm.nih.gov/9581503/)

### 5. Egyetlen kötőhely mennyit árul el a sejtről?

Rögzítsük most a DNS szekvenciáját. A sejtmagban a szabályozó fehérje koncentrációja lehet alacsony vagy magas. Mindkét érték egyformán gyakori. Véletlenszerűen kiválasztunk egy sejtmagot, és egyetlen pillanatban megfigyeljük, foglalt-e a kötőhely. Jelölje $C$ a koncentráció kategóriáját és $B$ a foglaltságot.

| Bemenet | $P(B=0\mid C)$ | $P(B=1\mid C)$ |
|---|---:|---:|
| Alacsony koncentráció | 0,8 | 0,2 |
| Magas koncentráció | 0,2 | 0,8 |

A foglaltság teljes valószínűsége $0{,}5\cdot0{,}2+0{,}5\cdot0{,}8=0{,}5$. A megfigyelés előtt tehát a foglaltság bizonytalansága egy bit. A koncentráció ismeretében is marad bizonytalanság, mert a molekulák kötődése és leválása véletlenszerű. A különbség a kölcsönös információ.

$$
\begin{aligned}
I_2(C;B)&=H_2(B)-H_2(B\mid C)\\
&=1-\tfrac12 h_2(0{,}2)-\tfrac12 h_2(0{,}8)\\
&\approx 0{,}278\ \text{bit}.
\end{aligned}
$$

Itt $h_2(p)=-p\log_2p-(1-p)\log_2(1-p)$. A foglalt állapot megfigyelése után a magas koncentráció valószínűsége 80%. A 0,278 bit az előzetes bizonytalanság átlagos csökkenését adja meg. A 80% és a 0,278 bit ugyanahhoz a kísérlethez tartozik, eltérő jelentéssel.

**Miért számít az idő?** Ha ugyanazt a még le nem vált molekulát látjuk két egymást követő pillanatban, a második leolvasás keveset tesz hozzá az elsőhöz. A láncszabály a többletet feltételes kölcsönös információként azonosítja.

$$
I_2(C;B_1,B_2)=I_2(C;B_1)+I_2(C;B_2\mid B_1).
$$

Tökéletesen azonos leolvasásoknál a második tag nulla. Ha a két leolvasás a rögzített koncentráció mellett független, két foglalt állapot után a magas koncentráció valószínűsége $0{,}8^2/(0{,}8^2+0{,}2^2)=16/17$. Egy foglalt és egy szabad állapot után visszakapjuk az eredeti 50%-ot. A megfigyelések értékét közös eloszlásuk határozza meg.

### 6. Hány bit jut át egy fejlődő embrióban?

Térjünk vissza a Bicoid és a Hunchback fehérjékhez. Egy véletlenszerűen kiválasztott sejtmagban legyen $C$ a Bicoid koncentrációja, $G$ a Hunchback mennyiségét jellemző folytonos kimenet. A közös eloszlásból számítható kölcsönös információ

$$
I_2(C;G)=\int\!\!\int p(c,g)
\log_2\frac{p(g\mid c)}{p(g)}\,\mathrm dc\,\mathrm dg.
$$

A kifejezés azt méri, mennyivel jobban jelezhető előre a kimenet eloszlása, ha ismerjük a bemenetet. A mért érték függ attól is, hogy az embrió mely tartományaiból milyen gyakran választunk sejtmagokat. Ha csak egy keskeny, közel azonos koncentrációjú sávból veszünk mintát, eleve kevés bemeneti változatosságot figyelhetünk meg.

A **csatornakapacitás** egy másik kérdésre válaszol. A feltételes választ és a megengedett bemenetek tartományát rögzítve mekkora lehet a kölcsönös információ, ha a bemenet eloszlását szabadon választhatjuk?

$$
\mathcal C=\sup_{p(c)} I_2(C;G).
$$

[Tkačik, Callan és Bialek tanulmányának első változatában, a 3. ábrán](https://arxiv.org/pdf/0705.0313v1) a mért adatokból becsült érték $1{,}5\pm0{,}15$ bit, a modellben optimalizált érték körülbelül $1{,}7$ bit volt. A kettő aránya nagyjából 88%. Ez az adott bemeneti és kimeneti változókra vonatkozó összehasonlítás. A fejlődés egészének hatékonyságáról nem ad százalékos minősítést.

**Hogyan lehet az eredmény nagyobb egy bitnél?** Egyetlen kötőhely egyetlen pillanatban két állapotú. A fehérjemennyiség viszont sok molekula és korábbi esemény hatását összegezheti. Ha a teljes folyamat valóban a $C\to B\to G$ Markov-láncon át zajlana, ahol $B$ egyetlen bináris leolvasás, az adatfeldolgozási egyenlőtlenség szerint

$$
I_2(C;G)\leq I_2(C;B)\leq H_2(B)\leq1\ \text{bit}.
$$

A közölt becslés ezért érdekes modellkritika. Egyetlen pillanatnyi kapcsoló önmagában kevés a kapcsolat leírásához. Az adatokból viszont még nem dönthető el, mekkora szerepet játszik az időbeli összegzés, a több kötőhely vagy más közös szabályozó hatás. A kölcsönös információ szimmetrikus, így az oksági irányt külön biológiai bizonyítékoknak kell alátámasztani.

**Kapcsolódó jegyzetek** · [Jel, adat, információ](../01-bevezetes.md) · [Az információ fizikája](01-01-informacio-es-fizika.md)
