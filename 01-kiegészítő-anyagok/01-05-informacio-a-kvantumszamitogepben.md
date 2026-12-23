# I.1-05. Információ a kvantumszámítógépben

### 1. Két üzenet, azonos mérési statisztika

Egy adó véletlenszerűen kiválaszt egy $b$ bitet. A vevő egyetlen kvantumbitet kap, amelyet az adó a következő két állapot valamelyikében készített elő. A feladat a bit megőrzése egy zajos memóriában, majd kiolvasása. Az adó és a vevő előre ismeri a kódolási szabályt.

$$
|\psi_b\rangle=\frac{|0\rangle+(-1)^b|1\rangle}{\sqrt{2}},
\qquad |\psi_0\rangle=|+\rangle,\quad |\psi_1\rangle=|-\rangle.
$$

A $|0\rangle$ és $|1\rangle$ jelölés két egymásra merőleges egységvektort jelent. Ezek alkotják a számítási bázist. A Born-szabály szerint az $x$ mérési eredmény valószínűsége $|\langle x|\psi_b\rangle|^2$. A két előkészítésből így pontosan ugyanaz a táblázat adódik.

| Elküldött bit | A 0 eredmény esélye | Az 1 eredmény esélye |
|---|---:|---:|
| 0 | 1/2 | 1/2 |
| 1 | 1/2 | 1/2 |

Ha $B$ egyenletes eloszlású és $Z$ a mérési eredmény, akkor $I_2(B;Z)=0$. A mérés kimenete teljesen véletlen, miközben a feladathoz szükséges információt a két állapot **relatív fázisa** hordozza. A vevő egy Hadamard-kapuval még a mérés előtt megváltoztathatja, mely amplitúdók erősítsék vagy oltsák ki egymást.

$$
H=\frac{1}{\sqrt 2}\begin{pmatrix}1&1\\1&-1\end{pmatrix},
\qquad H|\psi_b\rangle=|b\rangle.
$$

A kapu után a számítási bázisú mérés hibátlanul megadja az elküldött bitet. Az így kapott $Y$ eredményre $I_2(B;Y)=1$ bit. A kapu mindkét bemenetre ugyanaz. Hatása abban áll, hogy az állapotok közötti különbség a rendelkezésre álló méréssel hozzáférhetővé válik.

**Miért ne olvassuk ki rögtön?** Ennél a két ismert, ortogonális állapotnál valóban tárolhatnánk a választ klasszikus bitként. Egy általános kvantummemóriától többet várunk. Ismeretlen szuperpozíciót és egy másik rendszerrel fennálló összefonódást is meg kell őriznie. Ez a szigorúbb követelmény vezeti végig a következő példákat.

### 2. Mennyi információ fér el egy kvantumbitben?

Egy tiszta kvantumbit állapota közös fázistól eltekintve két folytonos paraméterrel adható meg. A Bloch-gömbön $\vartheta$ a pólustól mért szög, $\varphi$ az azimut.

$$
|\psi\rangle=\cos\frac{\vartheta}{2}|0\rangle
+e^{i\varphi}\sin\frac{\vartheta}{2}|1\rangle.
$$

Ha a teljes állapotot megszorozzuk $e^{i\gamma}$ tényezővel, minden mérési valószínűség változatlan. A két tag közötti $\varphi$ fázis viszont befolyásolja az interferenciát. Az egyenlítőn, ahol $\vartheta=\pi/2$, a Hadamard-kapu után a 0 eredmény valószínűsége $(1+\cos\varphi)/2$. Emiatt $\varphi$ és $-\varphi$ ezzel az egyetlen mérési beállítással megkülönböztethetetlen.

**A leírás pontossága és a kiolvasható adat.** Legyen $X$ az előkészítés klasszikus címkéje, $\rho_x$ a hozzá tartozó sűrűségmátrix és $p_x$ az előfordulási valószínűség. Az átlagállapot $\bar\rho=\sum_x p_x\rho_x$. A von Neumann-entrópiát most bitben mérjük, $S_2(\rho)=-\mathrm{Tr}(\rho\log_2\rho)$. A [Holevo-korlát](https://arxiv.org/abs/1103.1972) szerint a fogadott rendszeren végzett bármely mérés $Y$ kimenetére

$$
I_2(X;Y)\leq\chi
=S_2(\bar\rho)-\sum_xp_x S_2(\rho_x)
\leq\log_2 d,
$$

ahol $d$ a mért rendszer Hilbert-terének dimenziója. Egy önmagában átadott kvantumbitnél $d=2$. A két folytonos koordináta ellenére a kiolvasható klasszikus információ legfeljebb egy bit. A vevőnél előzetesen meglévő, összefonódott segédrendszerrel a közösen mért rendszer dimenziója már más.

**Számoljuk ki a korlátot két nem ortogonális állapotra!** Az adó azonos eséllyel küld $|0\rangle$ vagy $|+\rangle$ állapotot. Mindkét állapot tiszta, így saját entrópiájuk nulla. Az átlagállapot és sajátértékei

$$
\bar\rho=\frac14\begin{pmatrix}3&1\\1&1\end{pmatrix},
\qquad \lambda_\pm=\frac{1\pm1/\sqrt 2}{2}.
$$

Ebből $\chi=-\sum_\pm\lambda_\pm\log_2\lambda_\pm\approx0{,}601$ bit. A címke egy bitnyi kezdeti bizonytalansága egyetlen példányból nem oldható fel teljesen. A kapott érték felső korlát, elérhetőségét külön kell vizsgálni.

### 3. Mit veszít el a fizikai memória?

Szupravezető kvantumprocesszorban egy nemlineáris elektromos áramkör két kiválasztott energiaszintje képviselheti a számítási bázist. A magasabb szintek is léteznek, így a kétszintű leírás közelítés. A környezet a gerjesztés energiáját és a két amplitúdó közötti fázisviszonyt eltérő módon befolyásolhatja. [Krantz és munkatársai áttekintése](https://arxiv.org/abs/1904.06560)

A jelenségek szétválasztásához írjuk fel a sűrűségmátrix időbeli fejlődését. Elhanyagoljuk a termikus felgerjesztést, a magasabb szintekre való kilépést és a környezet emlékezetét. A szabályos fázisforgást együtt forgó koordináta-rendszerben kivonjuk. Exponenciális lecsengést feltételezve

$$
\rho(t)=\begin{pmatrix}
1-\rho_{11}(0)e^{-t/T_1} & \rho_{01}(0)e^{-t/T_2}\\
\rho_{10}(0)e^{-t/T_2} & \rho_{11}(0)e^{-t/T_1}
\end{pmatrix},
\qquad
\frac1{T_2}=\frac1{2T_1}+\frac1{T_\varphi}.
$$

A $T_1$ a gerjesztett állapot populációjának relaxációs ideje. A $T_2$ a koherencia lecsengési ideje, $T_\varphi$ pedig a tiszta fázisvesztésé. Ebben a modellben még végtelen $T_\varphi$ mellett is $T_2=2T_1$ adódik.

**Térjünk vissza az első üzenethez.** A két kezdeti állapotban a főátlón kívüli elem $\rho_{01}(0)=(-1)^b/2$. A Hadamard-kapu utáni 0 eredmény valószínűsége $1/2+\mathrm{Re}\,\rho_{01}(t)$. A bit hibás kiolvasásának esélye tehát mindkét bemenetre

$$
p_{\rm hiba}(t)=\frac{1-e^{-t/T_2}}2,\qquad
I_2(B;Y_t)=1-h_2(p_{\rm hiba}(t)),
$$

ahol $h_2(p)=-p\log_2p-(1-p)\log_2(1-p)$ a bináris entrópia. A $t=T_2\ln 2$ időpontban a koherencia fele marad meg. A hibaarány 25%, a mérésből nyert információ pedig körülbelül 0,189 bit. A koherencia és a kiolvasható információ eltérő ütemben csökken.

Ha csak a 0 és 1 állapotok tárolását ellenőriznénk, a tiszta fázisvesztés észrevétlen maradna. Egy ilyen memória klasszikus adatok tesztjén hibátlanul teljesíthetne, miközben a fázisba írt üzenet már olvashatatlan.

### 4. Hogyan észlelhető a hiba az üzenet kiolvasása nélkül?

Kézenfekvő volna három példányt készíteni az ismeretlen állapotból. Tegyük fel, hogy egy unitér művelet két különböző bemenetet is képes másolni egy üres regiszter felhasználásával. A skalárszorzat megmaradása miatt az eredeti állapotok $c=\langle\psi|\phi\rangle$ átfedésére $c=c^2$ teljesülne. Ez lehetetlen, ha $0<|c|<1$. A **klónozhatatlanság** mellett is lehetséges azonban egyetlen logikai állapotot több fizikai kvantumbit közös állapotába ágyazni.

A háromkvantumbites ismétlőkód kódolási leképezése

$$
\alpha|0\rangle+\beta|1\rangle
\longmapsto
|\psi_L\rangle=\alpha|000\rangle+\beta|111\rangle.
$$

Az $X$ Pauli-operátor felcseréli a két bázisállapotot, a $Z$ az 1 állapot előjelét fordítja meg. Az alsó index az érintett fizikai kvantumbit sorszáma. Mérjük meg a $Z_1Z_2$ és $Z_2Z_3$ megfigyelhető mennyiségeket. Mindkettő azt jelzi, hogy az adott két bit azonos vagy eltérő. Az eredménypár a **hibaszindróma**.

| Feltételezett hiba | $Z_1Z_2$ | $Z_2Z_3$ | Javítás |
|---|---:|---:|---|
| Nincs | +1 | +1 | Az állapot változatlan |
| $X_1$ | −1 | +1 | $X_1$ |
| $X_2$ | −1 | −1 | $X_2$ |
| $X_3$ | +1 | −1 | $X_3$ |

Például $X_2|\psi_L\rangle=\alpha|010\rangle+\beta|101\rangle$. Mindkét tag ugyanazt a két negatív sajátértéket adja. Az ideális paritásmérés így megőrzi a két tag közötti koherenciát. A három bit külön leolvasása és az eredmények utólagos összevetése viszont megkülönböztetné a két tagot, megszüntetve a szuperpozíciót.

**Mi történik az első feladat fázisbitjével?** Egyetlen $Z_1$ hiba az állapotot $\alpha|000\rangle-\beta|111\rangle$ alakra változtatja. Mindkét ellenőrzés továbbra is pozitív. A kódolt $|+\rangle$ és $|-\rangle$ felcserélődik, így az üzenet hibás lesz. A példakód egyetlen bitátfordulást javít, tetszőleges egykvantumbites hibához további ellenőrzések kellenek. [Gottesman a stabilizátorkódokról](https://arxiv.org/abs/quant-ph/9705052)

### 5. Egy logikai kvantumbit hét fizikai kvantumbiten

A [Steane-kód](https://arxiv.org/abs/quant-ph/9601029) jelölése $[[7,1,3]]$. Hét fizikai kvantumbit hordoz egy logikai kvantumbitet, a kódtávolság három. Ez azt jelenti, hogy a kódteret önmagába vivő, azon nemtriviális logikai hatást kifejtő Pauli-operátorok közül a legkisebb súlyú három pozíción hat. A kód tetszőleges egyetlen fizikai kvantumbitet érintő hibát képes javítani.

Induljunk ki egy bináris mátrixból, amelynek oszlopai az 1-től 7-ig terjedő számok háromjegyű kettes számrendszerbeli alakjai. Az összeadás és a skalárszorzat most modulo kettő értendő.

$$
M=\begin{pmatrix}
0&0&0&1&1&1&1\\
0&1&1&0&0&1&1\\
1&0&1&0&1&0&1
\end{pmatrix}.
$$

Minden $r$ sorhoz készítsünk két ellenőrzőt, $X(r)=\prod_{j:r_j=1}X_j$ és $Z(r)=\prod_{j:r_j=1}Z_j$ alakban. Így például a második sorhoz $X_2X_3X_6X_7$ és $Z_2Z_3Z_6Z_7$ tartozik. A kódtér a hat operátor közös $+1$ sajáttere.

**Miért mérhetők együtt?** Egy helyen $XZ=-ZX$. Két operátorszorzat felcserélésekor minden közös X–Z pozíció egy mínuszjelet ad. Egy sor súlya négy, két különböző sor átfedése kettő, ezért $MM^\top=0$ a bináris test felett. A hat ellenőrző páronként felcserélhető. Mind a hat független feltétel felezi a dimenziót, így $2^7/2^6=2$ dimenzió marad.

**Hibakeresés.** Jelölje 1 a negatív, 0 a pozitív mérési eredményt. Egy $Z_5$ hiba az X típusú ellenőrzők közül az elsővel és a harmadikkal antikommutál. A kapott 101 pontosan az ötödik oszlop. Egy $X_5$ hiba ugyanígy a Z típusú mérésben ad 101-et. Az $Y_5=iX_5Z_5$ hiba mindkét csoportban megjelenik.

A távolságot is ellenőrizhetjük. Nincs nulla vagy ismétlődő oszlop, így egy vagy két különböző oszlop összege sosem nulla. Az első három összege viszont nulla. A $Z_1Z_2Z_3$ ezért minden ellenőrzővel felcserélhető, de a Z típusú generátorokból nem állítható elő, mert azok minden nem nulla bináris sorkombinációja négyes súlyú.

### 6. Miért elég diszkrét hibákat javítani folytonos zaj esetén?

Egy fizikai hiba lehet tetszőlegesen kis elfordulás. Például az ötödik kvantumbit Z tengely körüli elforgatása az alábbi koherens szuperpozíciót hozza létre.

$$
e^{-i\epsilon Z_5/2}|\psi_L\rangle
=\cos(\epsilon/2)|\psi_L\rangle
-i\sin(\epsilon/2)Z_5|\psi_L\rangle.
$$

Az első tag az X típusú ellenőrzők 000, a második a 101 szindrómájához tartozik. Az ideális mérés az első eredményt $\cos^2(\epsilon/2)$, a másodikat $\sin^2(\epsilon/2)$ valószínűséggel adja. Az utóbbi esetben $Z_5$ alkalmazásával helyreáll a kódolt állapot, a közös fázistól eltekintve. Sem az elfordulás szögét, sem az ismeretlen logikai amplitúdókat nem kellett megbecsülnünk.

**Az általános javíthatósági feltétel.** Legyen $P$ a kódtér ortogonális projektora, $\{E_a\}$ pedig a zajcsatorna Kraus-operátorainak halmaza. A [Knill–Laflamme-tétel](https://arxiv.org/abs/quant-ph/9604034) szerint tökéletes helyreállító csatorna pontosan akkor létezik, ha valamely $c_{ab}$ skalárokra

$$
P E_a^\dagger E_b P=c_{ab}P
\quad\text{minden }a,b\text{ esetén}.
$$

Vegyük a mátrixelemeket a logikai bázisban. Ekkor $\langle i_L|E_a^\dagger E_b|j_L\rangle=c_{ab}\delta_{ij}$. A különböző logikai bázisállapotok hibás képei ortogonálisak maradnak. Ugyanazon logikai állapot különböző hibás képeinek átfedése pedig független attól, hogy 0 vagy 1 volt a logikai érték.

Ennek fizikai tartalma látszik, ha a környezetet is bevonjuk. A csatorna egyik izometrikus megvalósítása $|\psi_L\rangle\mapsto\sum_a E_a|\psi_L\rangle|a\rangle_E$. A környezet sűrűségmátrixának elemei

$$
(\rho_E)_{ab}=\langle\psi_L|E_b^\dagger E_a|\psi_L\rangle=c_{ba}.
$$

A környezet állapota tehát semmit sem árul el a tárolt logikai állapotról. Mivel minden egykvantumbites operátor az $I,X,Y,Z$ operátorok lineáris kombinációja, a feltétel ezekre és páronkénti kereszttagjaikra való ellenőrzése elegendő. Ez magyarázza, hogyan fedhet le véges hibabázis folytonosan sok lehetséges zavart.

### 7. Számítás a kódolt állapot közvetlen kiolvasása nélkül

Hogyan végezheti el a vevő az első oldalon használt Hadamard-műveletet, ha az üzenetet már a Steane-kód védi? Egy lehetséges logikai operátorpár $\bar X=X^{\otimes7}$ és $\bar Z=Z^{\otimes7}$. Mindkettő felcserélhető a hat ellenőrzővel, egymással viszont antikommutálnak, mert hét helyen találkozik X és Z.

Az egykvantumbites azonosságok $HXH=Z$ és $HZH=X$. Ha mind a hét fizikai kvantumbiten külön-külön Hadamard-kaput alkalmazunk, minden X típusú ellenőrző a megfelelő Z típusúba megy át, és viszont. Így a kódtér megmarad, miközben a logikai operátorok felcserélődnek.

$$
H^{\otimes7}\bar X H^{\otimes7}=\bar Z,\qquad
H^{\otimes7}\bar Z H^{\otimes7}=\bar X.
$$

A szokásos logikai bázisválasztással ez éppen a logikai Hadamard-kapu, közös fázis erejéig. A vevő tehát a $|+\rangle_L$ és $|-\rangle_L$ állapotot a kód elhagyása nélkül alakíthatja $|0\rangle_L$ és $|1\rangle_L$ állapottá.

**Két regiszter és a fázis visszahatása.** Vegyünk egy vezérlő és egy célregisztert. A vezérelt X-kapu a vezérlő 1 komponensénél alkalmazza az X műveletet a célra. Ha a cél $|-\rangle$, akkor $X|-\rangle=-|-\rangle$. A cél sajátértéke relatív fázisként jelenik meg a vezérlőn.

$$
\begin{aligned}
\mathrm{CNOT}\bigl[(\alpha|0\rangle+\beta|1\rangle)|-\rangle\bigr]
&=\alpha|0\rangle|-\rangle+\beta|1\rangle X|-\rangle\\
&=(\alpha|0\rangle-\beta|1\rangle)|-\rangle.
\end{aligned}
$$

A Steane-kód két blokkján a megfelelő sorszámú fizikai kvantumbitek között végzett hét CNOT valósítja meg a logikai CNOT-ot. Az ilyen **transzverzális** műveletben egyetlen hibás kapu blokkonként legfeljebb egy helyet érinthet közvetlenül. Ez a tulajdonság a hibaterjedés korlátozásában értékes.

Az [Eastin–Knill-tétel](https://arxiv.org/abs/0811.4262) szerint egy véges dimenziós, tetszőleges egyedi alrendszerhibát detektáló kódon pusztán transzverzális logikai kapukból nem állhat össze univerzális kapukészlet. Az általános számításhoz ezért további eljárásra, például speciálisan előkészített segédállapotok felhasználására van szükség.

### 8. Mit bizonyít egy működő kvantummemória?

Az eddigi levezetésekben az ellenőrzők mérése ideális volt. Egy processzoron a méréshez használt segédkvantumbitek, a kapuk és a kiolvasás is hibázhatnak. Egyetlen negatív eredmény jelenthet adathibát vagy hibás mérést. Emiatt a dekódernek több egymást követő ciklus mérési eredményeiből kell következtetnie arra, hogy mely hibák történhettek.

A [Google Quantum AI és munkatársai által közölt kísérlet](https://www.nature.com/articles/s41586-024-08449-y) szupravezető processzoron **felületi kódot** használt. Ez eltér az előző részek hétkvantumbites Steane-kódjától. A közös elv a logikai információ elosztása és az ellenőrzők ismételt mérése. A következő adatok ugyanazon tanulmány nagyobb memóriájára vonatkoznak.

| Mért vagy beállított mennyiség | Közölt érték |
|---|---:|
| A legnagyobb vizsgált kód távolsága | 7 |
| A megvalósításhoz használt fizikai kvantumbitek száma | 101 |
| Logikai hibaarány hibajavítási ciklusonként | $(0{,}143\pm0{,}003)\%$ |
| A hibaarány csökkenési tényezője a távolság kettővel növelésekor | $2{,}14\pm0{,}02$ |
| Az élettartam aránya a legjobb fizikai kvantumbitéhoz képest | $2{,}4\pm0{,}3$ |

**Mit jelent a ciklusonkénti hibaarány?** Szemléltetésül tegyük fel, hogy minden ciklus egymástól függetlenül $p=0{,}00143$ valószínűséggel fordítja át a megfigyelt logikai bitet. Ekkor $n$ ciklus alatt legalább egy átfordulás valószínűsége $1-(1-p)^n$. A végén azonban csak páratlan számú átfordulás esetén olvasunk hibás bitet. A binomiális tételből

$$
P_{\text{hibás}}(n)=\sum_{k\ \text{páratlan}}\binom nk p^k(1-p)^{n-k}
=\frac{1-(1-2p)^n}{2}.
$$

Száz ciklusra a két valószínűség rendre 13,33% és 12,45% körüli. Ez a különbség a feltételezett modell következménye. A kísérletben fellépő időbeli korrelációkat és az általános kvantumállapot megőrzését egyetlen klasszikus átfordulási paraméter nem írja le.

**Kutatási kérdés.** Milyen további mérés különítené el a jó klasszikus memóriát a jó kvantummemóriától? Az egyik lehetőség egy összefonódott pár egyik felének tárolása. A visszanyert rendszer és az érintetlen referencia közös állapotát kell összevetni a kezdeti párral. Így a helyes bázisértékek mellett a közöttük fennmaradó koherenciát is vizsgáljuk.

Legyen $|\Phi^+\rangle=(|00\rangle+|11\rangle)/\sqrt2$. Az ideális memória után a visszakapott párra $F_e=\langle\Phi^+|\rho_{\rm ki}|\Phi^+\rangle=1$. Ha a memória az egyik felet a számítási bázisban megméri, majd a leolvasott állapotot újra előkészíti, akkor

$$
\rho_{\rm ki}=\tfrac12(|00\rangle\langle00|+|11\rangle\langle11|),
\qquad F_e=\tfrac12.
$$

A két bit együttes leolvasásakor mindkét memória mindig egyező eredményeket ad. Ha viszont mérés előtt mindkét félre Hadamard-kaput alkalmazunk, az ideális pár eredményei továbbra is egyeznek, a keveréké csak az esetek felében.

**Kapcsolódó jegyzetek** · [Az információ fizikája](01-01-informacio-es-fizika.md) · [Mesterséges neurális hálózatok](01-04-informacio-a-neuralis-halozatokban.md)

