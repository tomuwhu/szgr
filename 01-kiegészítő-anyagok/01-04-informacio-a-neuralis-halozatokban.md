# I.1-04. Információ a mesterséges neurális hálózatokban

### 1. Mit kell megjegyeznie egy nyelvi modellnek?

> A borostyán doboz jele K. Az ezüst doboz jele M. Mi a borostyán doboz jele?

Cseréljük fel a két betűt, majd tegyük fel újra ugyanazt a kérdést. A helyes válasz megváltozik, pedig a nyelvi modell összes tanult paramétere változatlan. Ha viszont egy magyarul még soha nem tanított, véletlen súlyú hálózatot kapunk, hiába adjuk meg neki mindkét hozzárendelést. Hogyan működik együtt a tanulás során megszerzett képesség és a pillanatnyi szövegben közölt adat?

Egy **autoregresszív nyelvi modell** a már látott tokenekből következtet a következő token eloszlására. A teljes sorozat valószínűségét a feltételes valószínűségek szorzata adja. Jelölje $\theta$ a tanult paramétereket, $x_{<t}$ a $t$ előtti tokeneket.

$$
q_\theta(x_1,\ldots,x_T)=\prod_{t=1}^T q_\theta(x_t\mid x_{<t}).
$$

A tokenizáló a szöveget egy véges szótár elemeire bontja. Elem lehet egész szó, szórész vagy akár egyetlen bájt. A „doboz” és a „ doboz” a kezdő szóköz miatt eltérő azonosítót kaphat. A további számolásban feltesszük, hogy a két válasz a kérdés után egy-egy külön token. Valós modellnél ezt ellenőrizni kell. [Sennrich és munkatársai a szórészek kódolásáról](https://arxiv.org/abs/1508.07909)

**Az azonosítótól a vektorig.** Legyen a szótár mérete $V$, a belső vektorok dimenziója $d$, a tanult beágyazási mátrix $E\in\mathbb R^{V\times d}$. Az $x_t$ sorszámú tokenhez az $E$ megfelelő sorát olvassuk ki. Egy tanult, összeadással bevitt helyvektort használó modellben

$$
\mathbf h_t^{(0)}=E^\top\mathbf e_{x_t}+\mathbf p_t,
$$

ahol $\mathbf e_{x_t}$ egységvektor. Az azonosítók tetszőleges permutációja ugyanazt a működést adja, ha a beágyazás és a kimenet sorait is következetesen átrendezzük. A tokenek sorszámának közelsége tehát nem árul el jelentésbeli rokonságot.

A továbbiakban egy dekóder típusú Transformert vizsgálunk. A dobozfeladat számai szemléltető modellértékek. A kutatási eredményeket külön hivatkozások jelölik.

### 2. Hogyan kerül a megfelelő betű a kérdés helyére?

A „borostyán” szó kétszer szerepel. Első előfordulását követi a hozzárendelt jel, a második a keresett dobozt azonosítja. A megoldáshoz a hálózatnak össze kell kapcsolnia az egymástól távoli pozíciók adatait. A [Transformer önfigyelmi mechanizmusa](https://arxiv.org/abs/1706.03762) minden pozícióhoz három tanult vetületet képez. Az egyszerűség kedvéért a rétegnormalizálás utáni bemenetet jelölje $\mathbf u_i$.

$$
\mathbf q_t=W_Q\mathbf u_t,\qquad
\mathbf k_i=W_K\mathbf u_i,\qquad
\mathbf v_i=W_V\mathbf u_i.
$$

A lekérdezés és a kulcs skalárszorzata határozza meg, milyen súlyt kap az adott hely. A továbbított tartalmat az értékvektor hordozza. Az oksági maszk kizárja a későbbi pozíciókat, így a tanítás során sem válhat láthatóvá a megjósolandó token.

$$
s_{ti}=\frac{\mathbf q_t^\top\mathbf k_i}{\sqrt{d_k}},\qquad
\alpha_{ti}=\frac{\exp s_{ti}}{\sum_{j\le t}\exp s_{tj}},
\qquad \mathbf o_t=\sum_{i\le t}\alpha_{ti}\mathbf v_i.
$$

Miért osztunk a kulcs dimenziójának négyzetgyökével? Ha a két vektor összes koordinátája független, nulla átlagú és egységnyi varianciájú, a skalárszorzat varianciája $d_k$. Az osztás egységnyire állítja ezt a varianciát. Így a dimenzió növelése önmagában kevésbé tolja a softmaxot a telítési tartományba.

**Számoljunk ki egy figyelmi fejet!** Egy későbbi rétegben a K helyén lévő állapot már hordozhatja a korábban olvasott doboz nevét. Szűkítsük a modellt három elérhető pozícióra. A pontszámok legyenek $\ln 6,\ln 3,0$, az értékvektorok egy kiválasztott irányú komponensei rendre $1,-1,0$. Ekkor

$$
\boldsymbol\alpha=(0{,}6;\,0{,}3;\,0{,}1),\qquad
o=0{,}6\cdot1+0{,}3\cdot(-1)+0{,}1\cdot0=0{,}3.
$$

Ha a második értékkomponens $-3$, ugyanezekkel a figyelmi súlyokkal $o=-0{,}3$. A legnagyobb súlyú hely változatlan, az eredmény előjele mégis megfordul. A figyelmi térkép értelmezéséhez az értékvektorokat és a fejek kimenetét összekeverő vetületet is vizsgálnunk kell.

**Azonosíthatóság.** A fenti fejben legyen $A$ tetszőleges invertálható $d_k\times d_k$ mátrix. Cseréljük ki egyszerre a két vetületet úgy, hogy $W_Q'=AW_Q$ és $W_K'=A^{-\top}W_K$. Minden bemenetre

$$
(A\mathbf q_t)^\top(A^{-\top}\mathbf k_i)
=\mathbf q_t^\top A^\top A^{-\top}\mathbf k_i
=\mathbf q_t^\top\mathbf k_i.
$$

A figyelmi súlyok és a fej kimenete változatlanok, miközben az egyes koordináták jelentősen átrendeződhetnek. Ebben a modellben a megfigyelt viselkedésből még korlátlan számú példával sem rekonstruálható egyértelműen a két vetület külön-külön.

### 3. Mit tárolnak a tanult súlyok?

Egy réteg figyelmi fejei más pozíciókról gyűjtenek adatot. A következő, pozíciónként alkalmazott többrétegű perceptron (MLP) ugyanazzal a függvénnyel alakítja át az így létrejött vektorokat. Egy előnormalizált blokkban, a pozícióindexet elhagyva, a két részlépés

$$
\mathbf z=\mathbf h+\mathrm{Attn}(\mathrm{LN}(\mathbf h)),\qquad
\mathbf h'=\mathbf z+\mathrm{MLP}(\mathrm{LN}(\mathbf z)).
$$

Az $\mathrm{LN}$ a rétegnormalizálás. A két összeadás reziduális kapcsolatot hoz létre. A következő réteg egyszerre kapja meg az addigi vektort és az újonnan kiszámított módosítást. Egy hagyományos, egy rejtett rétegű MLP felbontható az alábbi összegre.

$$
W_2\sigma(W_1\mathbf u+\mathbf b)
=\sum_{j=1}^m \sigma(\mathbf a_j^\top\mathbf u+b_j)\,\mathbf c_j.
$$

Itt $\mathbf a_j^\top$ az első mátrix egyik sora, $\mathbf c_j$ a második egyik oszlopa. Az előbbi mintázatokra érzékeny, az utóbbi megadja, milyen irányban módosul a belső állapot aktiválódáskor. [Geva és munkatársai](https://arxiv.org/abs/2012.14913) e felbontás alapján vizsgálták a kulcs–érték memória értelmezést. Egyetlen mintázatra több egység is reagálhat, egy egység pedig különböző szövegkörnyezetekben aktiválódhat.

**Hogyan hagy nyomot egy tanítópélda?** Egy lineáris rétegben legyen $\mathbf y=W\mathbf u$, a veszteség $\ell$, a kimeneti gradiens $\mathbf g=\partial\ell/\partial\mathbf y$. Egyetlen alkalmazás hozzájárulása a gradienshez $\mathbf g\mathbf u^\top$. Egyszerű gradienslépés után, más bemeneten mérve a változást,

$$
\Delta W=-\eta\mathbf g\mathbf u^\top,\qquad
\Delta\mathbf y'=\Delta W\mathbf u'
=-\eta\mathbf g\,\langle\mathbf u,\mathbf u'\rangle.
$$

A tanítás hatása átterjedhet más példákra is. Ortogonális bemenetre ennek az egyetlen frissítésnek a közvetlen hatása nulla. Hasonló bemeneteknél az átvitel hasznos általánosítást és egymást zavaró társításokat egyaránt eredményezhet. A teljes hálózatban a közös súlyok sok pozícióból kapnak gradienst, és maguk a bemeneti reprezentációk is változnak.

A dobozfeladat megoldásakor rögzített súlyokat feltételezünk. A betűcsere ekkor a belső aktivitásokat változtatja meg. A hozzárendelés követését lehetővé tevő műveletek korábbi tanítás során alakultak ki.

### 4. A szöveg munkamemóriája és a KV-gyorsítótár

A kérdés feldolgozása után a modell előállít egy új tokent. Ha az egész sorozatot ismét az első rétegtől kezdve feldolgoznánk, a korábbi pozíciókhoz ugyanazokat a kulcsokat és értékeket számítanánk ki. Mi garantálja ezt? Az első rétegben egy korábbi pozíció bemenete nem függ a hozzáfűzött tokentől. Ha ez egy adott rétegben igaz, akkor az oksági maszk és a pozíciónkénti MLP miatt a következőben is igaz. Az állítás indukcióval az összes rétegre következik.

Rögzített pozíciók és determinisztikus kiértékelés mellett tehát elegendő eltárolni a korábbi kulcsokat és értékeket. Az új token lekérdezése ezekkel is összevethető. A korábbi lekérdezésekre a későbbi pozíciók kiszámításához már nincs szükség. Ez a **KV-gyorsítótár** működési elve. [Kwon és munkatársai a gyorsítótár memóriakezeléséről](https://arxiv.org/abs/2309.06180)

**Méretezés.** Egyetlen sorozatra legyen $L$ a rétegek száma, $T$ a tárolt pozíciók száma, $n_{\rm kv}$ a különböző kulcs–érték fejpárok száma rétegenként, $d_h$ egy fej dimenziója és $b$ egy skalár bájtban mért tárolási igénye. Azonos kulcs- és értékdimenzió mellett a nyers tárigény

$$
M_{\rm KV}=2LTn_{\rm kv}d_hb.
$$

Vegyünk 32 réteget, 8192 pozíciót, 8 kulcs–érték fejpárt, 128 dimenziót és 2 bájtos számábrázolást. A kettes szorzó a kulcs és az érték külön tárolásából ered.

$$
M_{\rm KV}=2\cdot32\cdot8192\cdot8\cdot128\cdot2
=1\,073\,741\,824\ \text{bájt}=1\ \mathrm{GiB}.
$$

Ez tokenenként 128 KiB. Ha 32 lekérdező fej mindegyikéhez saját kulcs és érték tartozna, 4 GiB kellene. A [csoportos lekérdezésű figyelemben](https://arxiv.org/abs/2305.13245) a példánkban nyolc csoportot alkotunk, csoportonként négy lekérdező fej osztozik egy kulcs–érték páron. A fenti becslés a modell súlyait és a memóriakezelés többletét nem tartalmazza.

**Mi marad meg törlés után?** Ha eldobjuk a gyorsítótárat, de megtartjuk a tokeneket, újraszámíthatjuk a K és az M korábbi reprezentációit. Ha a szöveget is elhagyjuk, és nincs más tárolt állapot, a rögzített modell nem tudhatja, melyik véletlenszerű hozzárendelést kapta. A gyorsítótár szerepe és a tanult paraméterek szerepe ezzel kísérletileg is elkülöníthető.

### 5. A következő token és a tömörítés határa

A legutolsó réteg normalizált állapotából egy lineáris leképezés szótárméretű pontszámvektort, úgynevezett logitvektort állít elő. A softmax ezeket valószínűségekké alakítja. Legyen $\mathbf h$ az utolsó pozíció állapota és $c$ az addigi szöveg.

$$
\mathbf z=W_U\mathbf h+\mathbf b,\qquad
q_\theta(v\mid c)=\frac{e^{z_v}}{\sum_{u=1}^{V} e^{z_u}}.
$$

Tegyük fel, hogy $z_K-z_M=\ln 4$. Ekkor a K négyszer olyan valószínű, mint az M. A kettő közül választva a K valószínűsége 80%. Ha a teljes szótárban a két betűre összesen csak 0,5 valószínűség jut, akkor $q(K\mid c)=0{,}4$ és $q(M\mid c)=0{,}1$. A kényszerválasztás pontossága elfedheti, mennyi valószínűséget kapnak az egyéb folytatások.

**Mit optimalizál a tanítás?** Legyen $P$ a szövegkörnyezet és a következő token valódi együttes eloszlása. A várható negatív kettes alapú logaritmikus valószínűség felbontásához adjuk hozzá és vonjuk ki a valódi feltételes eloszlás logaritmusát.

$$
\begin{aligned}
\mathcal L_2
&=\mathbb E_P[-\log_2 q_\theta(X\mid C)]\\
&=H_2(X\mid C)
+\mathbb E_C D_2\!\left(P(\cdot\mid C)\Vert q_\theta(\cdot\mid C)\right).
\end{aligned}
$$

Az első tag az adott kontextus mellett fennmaradó bizonytalanság. A második a modell eltéréséből eredő átlagos többlet. Ha a hozzárendelés szabály szerint egyértelmű, az ideális válasz entrópiája nulla, de a K-ra adott 0,4 valószínűség mégis $-\log_2 0{,}4\approx1{,}322$ bit veszteséget okoz.

A **perplexitás** $2^{\mathcal L_2}$. Egy bit átlagos javulás megfelezi ezt az értéket. Különböző tokenizálók esetén ugyanaz a szöveg eltérő számú lépésre bomlik. Veszteségmentesen visszaállítható és azonos bájtsorozatnál használható közös nevező a teljes veszteség osztva az eredeti bájtok számával.

A [nyelvi modellezés és a tömörítés kapcsolata](https://arxiv.org/abs/2309.10668) gyakorlati is. Azonos modellt használó kódoló és dekódoló aritmetikai kódolással megközelítheti a modell által kijelölt kódhosszt. Ha a modellt is továbbítani kell, ennek költségét külön hozzá kell adni.

### 6. Hogyan javulhat a válasz új információ nélkül?

Legyen $Y$ a helyes betű, $H_\ell$ pedig az összes pozíció teljes belső állapota a $\ell$-edik réteg után. A modell súlyai rögzítettek. Ha minden következő réteg az előző állapot determinisztikus függvénye, az adatfeldolgozási egyenlőtlenség szerint

$$
I_2(Y;H_{\ell+1})\leq I_2(Y;H_\ell).
$$

Mégis gyakran könnyebb a választ a későbbi rétegek egyetlen pozíciójáról kiolvasni. Két külön okot kell megvizsgálnunk. Egyrészt a kérdés végi vektor más pozíciókról kap adatokat. Másrészt az átalakítás megváltoztathatja, milyen egyszerű függvénnyel férünk hozzá a válaszhoz.

**A dobozfeladat mint XOR-művelet.** Jelölje $A=0$, ha a borostyán doboz jele K, és $A=1$, ha M. A másik doboz mindig a másik jelet kapja. Legyen $B=0$ a borostyán, $B=1$ az ezüst dobozra vonatkozó kérdés. A K választ 0-val, az M választ 1-gyel kódoljuk. Ekkor $Y=A\oplus B$. Válasszuk a két bemeneti bitet függetlenül és egyenletesen.

| $A$ | $B$ | $Y$ | $u=\max(0,A+B-1)$ |
|---:|---:|---:|---:|
| 0 | 0 | 0 | 0 |
| 0 | 1 | 1 | 0 |
| 1 | 0 | 1 | 0 |
| 1 | 1 | 0 | 1 |

Külön-külön $I_2(Y;A)=I_2(Y;B)=0$, együtt $I_2(Y;A,B)=1$ bit. A két válaszosztály a négyzet átellenes sarkait foglalja el, ezért egyetlen egyenes nem választja szét őket. Adjunk hozzá egyetlen ReLU-egységet a táblázat utolsó oszlopa szerint. Ekkor

$$
Y=A+B-2u,\qquad I_2(Y;A,B,u)=1\ \text{bit}.
$$

Az információ mennyisége változatlan maradt. A helyes betű most már lineáris kiolvasással is meghatározható. Ez a példa megmutatja, hogy egy rétegenként javuló lineáris osztályozó teljesítménye önmagában miért kevés az információ növekedésének igazolásához.

A teljes állapotra vonatkozó egyenlőtlenséget sem alkalmazhatjuk automatikusan egyetlen pozícióra. A figyelem miatt a következő réteg utolsó vektora az előző réteg többi vektorától is függ. A válaszra vonatkozó információ helyben növekedhet.

### 7. Honnan tudjuk, hogy a hálózat használja is az adatot?

Egy kutató sikeresen kiolvassa a borostyán doboz jelét a hálózat egyik belső vektorából. A modell mégis M-et válaszol, amikor K volna helyes. Az eredmény összeegyeztethető azzal, hogy a jel hozzáférhető, de a végső döntést más mechanizmus alakítja. Három egymásra épülő vizsgálattal választhatjuk szét ezeket a lehetőségeket.

**1. Viselkedés.** A két jel hozzárendelését és a kérdezett dobozt egymástól függetlenül változtatjuk. A mondatok sorrendjét kiegyensúlyozzuk, hogy a legutoljára látott betű megismétlése önmagában ne adjon előnyt. Külön vizsgáljuk a szöveg elejére, közepére és végére tett adatot. [Liu és munkatársai](https://arxiv.org/abs/2307.03172) hosszú szövegekben végzett visszakeresési vizsgálataiban több modell eredményessége romlott, amikor a szükséges adat középre került. A feldolgozható szöveghossz és a megbízhatóan felhasználható szöveghossz így eltérhet.

**2. Kiolvashatóság.** Rögzítjük a modellt, majd minden réteg utolsó pozíciójára azonos kapacitású lineáris osztályozót tanítunk. A tesztben új tárgyneveket és új mondatszerkezeteket használunk. A [kontrollfeladatok módszertana](https://arxiv.org/abs/1909.03368) alapján azt is mérjük, mennyire tud az osztályozó önkényes címkéket megtanulni. Így vizsgálható, hogy a kiolvasó maga tanulta-e meg a feladat jelentős részét.

**3. Oksági beavatkozás.** Két azonos hosszúságú, pozíciónként illesztett szövegben felcseréljük a jeleket. Az elsőben K a helyes, a másodikban M. A második futás egy kijelölt belső aktivációját az első futás megfelelő értékére cseréljük, majd újraszámítjuk a tőle függő kimeneteket. A [Meng és munkatársai által vizsgált oksági nyomkövetéshez](https://arxiv.org/abs/2202.05262) kapcsolódó próba mérőszáma legyen

$$
D=z_K-z_M,\qquad
r=\frac{D_{\rm csere}-D_2}{D_1-D_2}.
$$

Például $D_1=3$, $D_2=-2$ és $D_{\rm csere}=1$ esetén $r=0{,}6$. Az eredeti logitkülönbségek közötti távolság 60%-át állítottuk helyre. Ez az arány nem a tárolt információ hányada. Kiléphet a $[0,1]$ intervallumból, kis nevezőnél pedig instabil.

A beavatkozás hatását fordított irányú cserével és érdektelen pozíciók cseréjével is ellenőrizni kell. Az erős hatás az adott számításban való részvétel mellett szól. A tény kizárólagos tárolási helyét ebből még nem azonosítottuk.

**Kapcsolódó jegyzetek** · [Az információ fizikája](01-01-informacio-es-fizika.md) · [Információ az emberi agyban](01-03-informacio-az-agyban.md)

