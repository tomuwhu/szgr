# I.1-00. Fogalmak – információ és kódolás

### <a id="f1"></a>1. Hogyan használd ezt a jegyzetet?

Mit jelent, hogy egy szövegben kevés az új információ, egy mérés sok információt ad, egy fekete lyuk pedig információt őrizhet? Mindhárom esetben azt kérdezzük, hogy **milyen lehetőségeket tudunk megkülönböztetni a rendelkezésünkre álló adatokból**. A válaszhoz pontosan meg kell neveznünk az adatot, a bizonytalanságot és a megengedett műveleteket.

**BSc-s olvasási út.** A 2–15. rész az alapfogalmakat építi fel. A 31. rész a tömörítés közös alapja. A számoláshoz elég papír és számológép. A táblázat Alapok oszlopa megadja, melyik részt érdemes átismételni egy alkalmazás előtt. A részek száma a PDF oldalszámával egyezik.

**MSc-s olvasási út.** A mélyítésekben mindig keress egy feltételt, amelyen a következtetés múlik. Mit változtat a függetlenség, a mérési zaj, a teljes rang vagy a megfigyelő hozzáférése? A jobb oldali hivatkozások a részletes kutatási jegyzetekhez vezetnek.

| Alkalmazás | Alapok | Magyarázat | Kiegészítés |
|---|---|---|---|
| Fizika | 5–9, 13 | [16–17](#f16) | [I.1-01](01-01-informacio-es-fizika.md) |
| Sejtbiológia | 3–7 | [18–19](#f18) | [I.1-02](01-02-informacio-a-sejtben.md) |
| Idegtudomány | 4, 9, 13 | [20–21](#f20) | [I.1-03](01-03-informacio-az-agyban.md) |
| Neurális hálózatok | 6–7, 10–13 | [22–23](#f22) | [I.1-04](01-04-informacio-a-neuralis-halozatokban.md) |
| Kvantuminformatika | 10–11, 15 | [24–26](#f24) | [I.1-05](01-05-informacio-a-kvantumszamitogepben.md) |
| Fekete lyukak | 16, 24–25 | [27–28](#f27) | [I.1-06](01-06-fekete-lyukak-es-informacio.md) |
| CT | 10–15 | [29–30](#f29) | [I.1-07](01-07-ct-es-inverz-problemak.md) |
| JPEG | 10–12, 14–15, 31 | [32](#f32) | [I.1-08](01-08-jpeg-es-informacio.md) |
| MP3 | 14–15, 31 | [33](#f33) | [I.1-09](01-09-mp3-es-informacio.md) |
| H.264 | 6, 12, 14, 31 | [34](#f34) | [I.1-10](01-10-h264-es-informacio.md) |
| ZIP | 5–8, 31 | [35](#f35) | [I.1-11](01-11-zip-es-informacio.md) |
| QR-kódok | 2, 11 | [36–37](#f36) | [I.1-12](01-12-qr-es-hibajavitas.md) |


A [38–39. oldalon](#f38) feladatok és részletes megoldások találhatók. A 40. oldaltól [betűrendes fogalommutató](#f40) segít a keresésben. A példákhoz az [alapjegyzet](../01-bevezetes.md) és a [programok jegyzéke](README.md) is elérhető.


### <a id="f2"></a>2. Bit, kód és logaritmus

Egy kijelzőn a 01000001 sorozat áll. Előjel nélküli kettes számrendszerben ez $2^6+2^0=65$. Az ASCII szövegkódban ugyanaz a bájt az A betű. A QR-jegyzetben pedig egy véges test elemeként fogunk vele számolni. A tárolt **adat** értelmezéséhez ismernünk kell a reprezentáció szabályát.

A **szimbólum** az a legkisebb egység, amelyet az adott modellben egyben kezelünk. Lehet bit, bájt, szó vagy egy kép színe. A **kódolás** a szimbólumokhoz vagy teljes sorozataikhoz másik ábrázolást rendel. Egy bájt nyolc bit, ezért $2^8=256$ mintázata lehet.

![A 22 kettes számrendszerben, a helyi értékekkel.](../abrak/04-bitek.svg)

**Miért logaritmus?** Minden további igen–nem kérdés legfeljebb kétszerezi a különválasztható esetek számát. A $\log_2 N$ azt a kitevőt jelenti, amelyre a 2-t emelve $N$-et kapunk. Nyolc esethez három kérdés elegendő. Tízhez három kevés, ezért egyenlő hosszúságú kódszavaknál négy bit kell.

$$
2^3<10\leq 2^4,\qquad \lceil\log_2 10\rceil=4.
$$

A felső egészrész felfelé kerekít. A 16 lehetséges kódból hat kihasználatlan marad. Ez önmagában még nem garantálja egy hibás bit felismerését. Az is számít, mely mintákat választottuk érvényesnek.

**MSc-mélyítés.** Ha az első választás után a második minden lehetősége elérhető, az esetszámok szorzódnak, a leírásukhoz tartozó logaritmusok összeadódnak. Nyolc szín és négy alakzat együtt 32 eset, vagyis öt bit. A természetes logaritmus alapja $e\approx2{,}718$. Az így kapott információ egysége a nat. Az átváltás $\log_2 x=\ln x/\ln2$, tehát egy bit $\ln2$ nat.


### <a id="f3"></a>3. Valószínűség és feltételes eloszlás

Egy érzékelő jelzését száz alkalommal hasonlítunk össze egy megbízható referenciával. Véletlenszerűen kiválasztunk egy sort a mérési naplóból. Legyen $X$ a tényleges állapot és $Y$ a kijelzett jelzés. A **valószínűségi változó** a véletlen kísérlet kimeneteléhez értéket rendel. Egy **esemény** például az, hogy a kiválasztott sorban a készülék jelzett.

| Valódi állapot | Jelzett | Nem jelzett | Összesen |
|---|---:|---:|---:|
| Hiba | 8 | 2 | 10 |
| Rendben | 9 | 81 | 90 |
| Összesen | 17 | 83 | 100 |

A négy belső cellát százzal osztva kapjuk a két változó együttes eloszlását. Például 0,08 annak valószínűsége, hogy hiba volt és a készülék jelzett. A sorok és oszlopok összegei a **peremeloszlásokat** adják. A jelzés teljes valószínűsége $17/100$.

**Mit változtat a feltétel?** Ha tudjuk, hogy hibás esetet választottunk, csak tíz sor jöhet szóba. Ebből nyolcban volt jelzés. Fordított kérdésnél már a 17 jelzésből indulunk ki.

$$
P(Y=1\mid X=1)=\frac8{10},\qquad
P(X=1\mid Y=1)=\frac8{17}.
$$

A függőleges vonal jobb oldalán álló információ szűkíti a vizsgált esetek körét. Két esemény akkor független, ha $P(A\cap B)=P(A)P(B)$. A példában $0{,}08\ne0{,}10\cdot0{,}17$, tehát a jelzés mond valamit az állapotról.

**MSc-mélyítés.** A táblázatból számolt arányok pontosak erre a száz sorra. A következő hónap hibaarányát már csak becsülik. Ha a következő naplóban több a hibás eszköz, megváltozhat a jelzés megbízhatósága akkor is, ha az érzékelő működése azonos marad.


### <a id="f4"></a>4. Bayes-tétel és döntés bizonytalan adatokból

A 3. oldal érzékelője a hibák 80%-át felismerte. Egy új jelzésnél mégis kevesebb mint 50% volt a hiba aránya. A magyarázat az, hogy kilencszer annyi hibátlan esetből érkezhetett téves jelzés. A **Bayes-tétel** a két irányú feltételes valószínűséget kapcsolja össze.

$$
P(A\mid B)=\frac{P(B\mid A)P(A)}{P(B)}.
$$

A **prior** a mérés előtti valószínűség. A **likelihood** azt fejezi ki, hogy egy adott feltevés mellett mennyire várható a ténylegesen látott adat. A **poszterior** a megfigyelés után frissített eloszlás. A nevező a lehetséges magyarázatok hozzájárulásait adja össze.

$$
P(\text{hiba}\mid\text{jelzés})=
\frac{0{,}8\cdot0{,}1}{0{,}8\cdot0{,}1+0{,}1\cdot0{,}9}
=\frac8{17}.
$$

**A döntésnek ára van.** Egy felesleges ellenőrzés költsége egy egység. Egy észrevétlen hiba öt egységbe kerül. Helyes döntésnél legyen nulla a költség. Ha a hiba valószínűsége $p$, az ellenőrzés várható vesztesége $1-p$, az elmaradásé $5p$. Akkor éri meg ellenőrizni, ha $p>1/6$. Az előző jelzés után tehát igen.

**MSc-mélyítés.** Az esély egy esemény és az ellentéte valószínűségének aránya. A kezdeti esély $1:9$. Jelzéskor a likelihoodok aránya $0{,}8/0{,}1=8$, így az új esély $8:9$. Két, az állapot ismeretében független jelzés után az esély $64:9$, a poszterior $64/73$. Ha ugyanazt a mérési sort másoltuk le kétszer, a második példány nem ad új bizonyítékot. Ez a különbség az idegi döntésmodellekben is fontos.

**Próba más hibaaránnyal.** Ha ezer esetből csak tíz hibás, azonos érzékelő mellett átlagosan nyolc valódi és 99 téves jelzést kapunk. A jelzés utáni hibavalószínűség már csak $8/107$, körülbelül 7,5%. Ez az előző költségek mellett a döntést is megfordítja.


### <a id="f5"></a>5. Meglepetés és Shannon-entrópia

Egy hűtő percenként kétféle állapotot közöl. Az esetek 99%-ában rendben működik. A ritka hibajelzés több újdonságot jelent, mint a megszokott állapot. Egy $p$ valószínűségű esemény **öninformációja** $-\log_2 p$. A negatív előjel azért kell, mert az egynél kisebb pozitív számok logaritmusa negatív.

| Közlés | Valószínűség | Öninformáció | Súlyozott hozzájárulás |
|---|---:|---:|---:|
| Rendben | 0,99 | 0,0145 bit | 0,0144 bit |
| Hiba | 0,01 | 6,6439 bit | 0,0664 bit |

Az átlaghoz minden értéket az előfordulási valószínűségével súlyozunk. Ezt az eljárást nevezzük **várható értéknek**. Az öninformáció várható értéke a forrás Shannon-entrópiája.

$$
H(X)=-\sum_x p(x)\log_2p(x).
$$

Az $x$ egy konkrét kimenet, $X$ a véletlen változó. A szumma azt kéri, hogy minden lehetséges $x$ értékre számoljuk ki a tagot és adjuk össze őket. A nulla valószínűségű eset hozzájárulása a határérték alapján nulla. A példában $H(X)\approx0{,}0808$ bit jelzésenként.

**Hogyan lehet ez kisebb egy bitnél?** Egyetlen jelzés közvetlen tárolására használhatunk egy bitet. Ha sok független jelzést együtt kódolunk, a gyakori sorozatoknak rövidebb leírást adhatunk. A tört bit a sok közlésre jutó átlagot jelenti.

**MSc-mélyítés.** Két kimenetelnél $h_2(p)=-p\log_2p-(1-p)\log_2(1-p)$. A függvény szimmetrikus $p=1/2$ körül, ott éri el az egybites maximumát. Ha $p=0$ vagy $p=1$, nincs bizonytalanság. Ezzel együtt egy biztosan bekövetkező eseménynek is lehet súlyos gyakorlati következménye. Az entrópia önmagában nem költségfüggvény.


### <a id="f6"></a>6. Közös információ és zajos csatorna

Egy adó azonos eséllyel küld nullát vagy egyest. A vevő az esetek 10%-ában az ellenkező bitet kapja, mindkét irányban azonos eséllyel. Legyen $X$ a küldött és $Y$ a kapott bit. A vevő a jel megérkezése előtt egy bitnyi bizonytalansággal számol.

![Az átvitt bitsorozat egyik számjegye megváltozik.](../abrak/05-csatorna.svg)

Ha egyes érkezett, 90% az esélye, hogy egyest küldtek. Nulla esetén ugyanez fordítva igaz. A megfigyelés után mindkét esetben $h_2(0{,}1)\approx0{,}469$ bit marad. A **feltételes entrópia** ezeket a fennmaradó bizonytalanságokat átlagolja a megfigyelések szerint.

$$
I(X;Y)=H(X)-H(X\mid Y)=1-0{,}469=0{,}531\ \text{bit}.
$$

A **kölcsönös információ** megadja, hogy az egyik változó ismerete átlagosan mennyivel csökkenti a másik bizonytalanságát. A láncszabály szerint $H(X,Y)=H(X)+H(Y\mid X)$. A két változót fordított sorrendben is leírhatjuk. Ebből $I(X;Y)=H(X)+H(Y)-H(X,Y)$, tehát a mennyiség szimmetrikus. Az okság irányát önmagában nem árulja el.

**MSc-mélyítés.** Ha a csatorna hibaviselkedése adott, a bemenet eloszlását viszont megválaszthatjuk, a legnagyobb elérhető kölcsönös információ a csatornakapacitás egy használatra. A fenti szimmetrikus, emlékezet nélküli csatornában az egyenletes bemenet optimális, mert a kimeneti entrópiát maximalizálja, a feltételes zajentrópia pedig állandó.

Ha $Z$ csak $Y$ feldolgozásával keletkezik, és az eredeti $X$-ről nincs más adatunk, akkor $I(X;Z)\leq I(X;Y)$. A kép élesítése javíthatja egy él láthatóságát, de az adatokból végleg kiesett részlet pontos eredetijét nem tudja garantálni.


### <a id="f7"></a>7. Relatív entrópia és hibás előrejelzések

Két modell jósolja meg, hogy a következő jel A vagy B. A valódi arány $P=(3/4,1/4)$. Az első modell ismeri ezt az eloszlást, a második mindkét jelet azonos esélyűnek tekinti, $Q=(1/2,1/2)$. Hogyan számszerűsítsük a második modell tévedését?

Az előrejelző modell által adott $q(x)$ valószínűséghez $-\log_2q(x)$ ideális kódhosszt rendelünk. A **keresztentrópia** ezt a költséget a tényleges előfordulások alapján átlagolja. Az egyenletes modell minden jelre egy bitet költ.

$$
H(P,Q)=-\sum_x p(x)\log_2q(x)=1.
$$

A valódi eloszlás entrópiája $h_2(1/4)\approx0{,}8113$ bit. A különbség a Kullback–Leibler-divergencia, röviden KL-divergencia vagy relatív entrópia.

$$
D_2(P\Vert Q)=\sum_x p(x)\log_2\frac{p(x)}{q(x)}
=H(P,Q)-H(P)\approx0{,}1887.
$$

Tízezer ilyen jel esetén a várható többlet körülbelül 1887 bit, azaz 236 bájt. A sorrend fontos. A valódi és a feltételezett eloszlás felcserélése általában más értéket ad. Ha a modell lehetetlennek tekint egy valóban előforduló eseményt, az elméleti többletköltség végtelen.

**MSc-mélyítés.** A $\ln u\leq u-1$ egyenlőtlenséget $u=q(x)/p(x)$ értékre alkalmazva, majd $p(x)$-szel szorozva és összegezve adódik a divergencia nemnegativitása. Pozitív eloszlásokra egyenlőség csak $P=Q$ esetén lehetséges.

A nyelvi modellek **perplexitása** a bitben mért átlagos logaritmikus veszteség kettő alapú hatványa. Három bitből 8, két bitből 4 adódik. Csak azonos egységre, például azonos tokenizálással mért értékeket hasonlítsunk össze közvetlenül.


### <a id="f8"></a>8. Idősorok és entrópiaráta

Egy lámpa másodpercenként vált világos és sötét állapot között. Az első állapotot pénzfeldobás választja ki. Egy másik lámpa minden másodpercben új pénzfeldobással dönt. Bármely előre megadott időpontban mindkét lámpa fele-fele eséllyel világít. Ennek ellenére egy percnyi megfigyelés leírása az egyiknél sokkal rövidebb.

A **hisztogram** az értékek előfordulását számolja, így az időrendet elhagyja. A **sztochasztikus folyamat** ezzel szemben egymáshoz tartozó véletlen változók sorozata. Az első lámpánál $H(X_1,\ldots,X_{60})=1$ bit, a másodiknál 60 bit. Az első esetben elég a kezdőállapotot elküldeni annak, aki ismeri a szabályt.

**Markov-modell.** Legyen az állapotváltás valószínűsége $a$. Ha a jelenlegi állapot ismeretében a korábbi múlt már nem javítja a következő lépés előrejelzését, elsőrendű Markov-láncról beszélünk. A sorok az aktuális, az oszlopok a következő állapotot jelölik.

$$
P=\begin{pmatrix}1-a&a\\a&1-a\end{pmatrix}.
$$

Egyenletes induló eloszlásnál a folyamat stacionárius, vagyis egy véges megfigyelési ablak együttes eloszlása nem függ az időbeli kezdőponttól. A láncszabály minden újabb lépésre $h_2(a)$ bitet ad.

$$
H(X_1,\ldots,X_n)=1+(n-1)h_2(a).
$$

**MSc-mélyítés.** Osszuk el az eredményt $n$-nel, majd növeljük $n$-et korlátlanul. Az egy lépésre jutó entrópia határértéke, az **entrópiaráta** $h_2(a)$. Szabályos váltakozáskor $a=1$, ezért a ráta nulla, pedig a jel állandóan változik. A ZIP tömörítő számára pontosan az ismétlődő szerkezet lehet értékes.

**Ellenőrzés.** Ha $a=1/2$, akkor minden állapotból azonos eséllyel jutunk bármelyikbe. Az egyperces sorozat entrópiája $1+59\cdot1=60$ bit. A képlet az előre meghatározott és a teljesen véletlen sorozatot ugyanazzal a paraméterrel fogja át.


### <a id="f9"></a>9. Mérési zaj, eloszlások és korreláció

Egy mérő három egyformán valószínű eredménye 8, 10 és 12. Az átlag 10, de az átlag önmagában nem különíti el ezt a műszert attól, amely mindig pontosan 10-et mutat. A pozitív és negatív eltérések összegzéskor kiegyenlítenék egymást, ezért négyzetre emeljük őket.

$$
\mathrm{Var}(X)=\mathbb E[(X-\mathbb E X)^2]
=\frac{4+0+4}{3}=\frac83,\qquad \sigma_X=\sqrt{8/3}\approx1{,}63.
$$

A variancia négyzetes egységű, a szórás visszakapja a mérés egységét. Itt a teljes eloszlást ismertük. Ha ismeretlen sokaság varianciáját becsüljük egy független, azonos eloszlású mintából és a mintaátlagból, a szokásos torzítatlan becslés nevezője $n-1$.

| Modell | Mit ír le? | Példa |
|---|---|---|
| Bernoulli | Kétféle kimenetet | Foglalt-e egy kötőhely? |
| Poisson | Események számát adott idő alatt | Hány foton érkezik? |
| Normális vagy Gauss | Folytonos, szimmetrikus ingadozást | Sok kis független hiba összege |

Poisson-modellben a várható darabszám és a variancia egyaránt $\lambda$. Ha az átlag 100 foton, a szórás 10. Ha az átlag 400, a szórás 20. A relatív szórás így 10%-ról 5%-ra csökken. Folytonos modellben egy intervallum valószínűsége a sűrűségfüggvény alatti megfelelő terület.

**MSc-mélyítés.** A kovariancia az átlagtól vett két eltérés szorzatának várható értéke. A korreláció ezt osztja a két pozitív szórás szorzatával. Ha két mérés hibájának szórása azonos, korrelációjuk $\rho$, átlaguk varianciája $\sigma^2(1+\rho)/2$. Azonos hibát kétszer megmérni nem csökkenti a zajt. A nulla korreláció sem garantál függetlenséget. Szimmetrikus, nulla körüli Gauss-változó és a négyzete korrelálatlan, mégis szorosan összefügg.


### <a id="f10"></a>10. Vektorok, hossz és vetület

Egy képen két szomszédos pixel fényességét egyszerre írjuk le az $\mathbf x=(6,2)^\top$ oszlopvektorral. A felső $\top$ a transzponálást, itt a sor oszloppá alakítását jelöli. A két koordináta külön-külön változhat, ezért ez a képtér kétdimenziós.

A **skalárszorzat** páronként összeszorozza a koordinátákat, majd összeadja az eredményeket. Az önmagával vett skalárszorzat négyzetgyöke az euklideszi hossz vagy norma.

$$
\mathbf x^\top\mathbf y=\sum_i x_i y_i,\qquad
\|\mathbf x\|_2=\sqrt{6^2+2^2}=\sqrt{40}.
$$

A képet másképp is leírhatjuk. Az egyik új koordináta jelezze, mennyire világos a két pixel együtt, a másik a köztük lévő eltérést. Ehhez két egységnyi hosszú irányt választunk.

$$
\mathbf u=\frac1{\sqrt2}\begin{pmatrix}1\\1\end{pmatrix},\qquad
\mathbf v=\frac1{\sqrt2}\begin{pmatrix}1\\-1\end{pmatrix}.
$$

Skalárszorzatuk nulla, így merőlegesek, más szóval ortogonálisak. Együtt ortonormált bázist alkotnak, mert egységnyi hosszúak és minden kételemű valós vektor egyértelműen felépíthető belőlük.

**Kidolgozott példa.** Az új koordináták $\mathbf u^\top\mathbf x=4\sqrt2$ és $\mathbf v^\top\mathbf x=2\sqrt2$. Ha csak az elsőt tartjuk meg, a vetület $4\sqrt2\,\mathbf u=(4,4)^\top$. A két képpont közötti kontraszt eltűnik, az átlag megmarad.

**MSc-mélyítés.** A négyzetes hossz az új bázisban $32+8=40$. A kihagyott koordináta négyzete 8, ami megegyezik az eredeti és a közelített kép négyzetes távolságával, $2^2+(-2)^2=8$. Ugyanez a számítás tér vissza a JPEG-tömörítés hibabecslésében.

**Kapcsolat a képtömörítéssel.** Ha a két érték 101 és 99, átlaguk 100. Az eltérés eldobása mindkét helyen csak egyetlen egység hibát okoz. Ugyanez az eljárás egy fekete és egy fehér pixel találkozásánál eltüntetné az élt.


### <a id="f11"></a>11. Mátrixszorzás, rang és inverz

Két ismeretlen számról tudjuk az összegüket és a különbségüket. Az első mérés 8, a második 4. A két egyenlet egyetlen művelettel írható le.

$$
A\mathbf x=\mathbf b,\qquad
\begin{pmatrix}1&1\\1&-1\end{pmatrix}
\begin{pmatrix}x_1\\x_2\end{pmatrix}=\begin{pmatrix}8\\4\end{pmatrix}.
$$

Minden kimeneti szám egy sor és az ismeretlen vektor skalárszorzata. A két egyenlet összege $2x_1=12$, különbsége $2x_2=4$. A megoldást tetszőleges $\mathbf b$ esetén ugyanilyen összeadással és felezéssel kaphatjuk meg. A művelet mátrixa az **inverz**.

$$
A^{-1}=\frac12\begin{pmatrix}1&1\\1&-1\end{pmatrix},
\qquad A^{-1}A=I.
$$

Az $I$ egységmátrix átlójában egyesek, máshol nullák állnak. Két mátrix szorzásánál a bal mátrix sorait szorozzuk össze a jobb mátrix oszlopaival. A szorzat műveletek egymásutánját jelenti, jobbról balra olvasva.

**Mi történik egy rosszul választott második méréssel?** Ha a második sor $(2,2)$, akkor ugyanazt az összeget mérjük kétszeres skálán. A sorok lineárisan függők, az egyik előáll a másikból. A rang, vagyis a független sorok maximális száma 1. A $(1,-1)^\top$ irányú változás láthatatlan. Az összes nullára küldött vektor alkotja a nullteret.

**MSc-mélyítés.** A kétszer kettes mátrix determinánsa $ad-bc$, ha az első sor $(a,b)$ és a második $(c,d)$. Abszolút értéke a területek skálázását adja. Az eredeti mátrixnál ez 2, az ismételt mérésnél nulla. Utóbbi a síkot egyenesre lapítja. A transzponálás egyszerűen felcseréli a sorokat az oszlopokkal. Általában $A^\top$ és $A^{-1}$ különböző művelet, ortogonális mátrixnál esnek egybe.


### <a id="f12"></a>12. Sajátértékek és a mérés érzékenysége

Egy mátrix elforgathat, nyújthat, tükrözhet vagy összenyomhat egy vektort. A **sajátvektor** olyan nem nulla irány, amelyet a művelet egyszerűen egy számmal szoroz. A szorzó a sajátérték. A negatív szorzó megfordítja az irányt, a nulla eltünteti a vektort.

$$
G\mathbf v=\lambda\mathbf v,\qquad
G=\begin{pmatrix}3&1\\1&3\end{pmatrix}.
$$

Próbáljuk ki a 10. oldal két irányát. Az $(1,1)^\top$ képe $(4,4)^\top$, az $(1,-1)^\top$ képe $(2,-2)^\top$. A sajátértékek 4 és 2. Általánosan a $(G-\lambda I)\mathbf v=0$ egyenletnek akkor lehet nem nulla megoldása, ha a determináns eltűnik. Itt $(3-\lambda)^2-1=0$.

![Négy képi sajátvektor a CT-példából.](abrak/01-07-modusok.svg)

*Másik példa, immár négy képponttal. A CT-jegyzetben az állandó képminta jól mérhető, a jobb szélső sakktáblaminta a választott két irányból láthatatlan.*

**MSc-mélyítés.** Egy valós szimmetrikus mátrixhoz választható ortonormált sajátvektorbázis. Ha az oszlopvektorokat $V$-be rendezzük, akkor $G=V\Lambda V^\top$, ahol $\Lambda$ átlójában állnak a sajátértékek. A művelet három része a báziscsere, a koordinátánkénti skálázás és a visszatérés.

Ha $G=A^\top A$, akkor $\mathbf x^\top G\mathbf x=\|A\mathbf x\|^2\geq0$. Az ilyen mátrix pozitív szemidefinit. Egy egységnyi sajátvektor előrevetített hosszának négyzete éppen a sajátértéke. Kovarianciamátrixnál ugyanez a szám az adott irányban mért varianciát adja. A jelentést mindig a mátrix keletkezése dönti el.


### <a id="f13"></a>13. Deriválás, becslés és optimalizálás

Melyik szám van a legközelebb egyszerre a 2-höz és a 6-hoz? Előbb tisztázni kell, hogyan mérjük az eltérést. Legyen a veszteség $L(a)=(a-2)^2+(a-6)^2$. A derivált megmutatja, milyen gyorsan változik a függvény, amikor egy kicsit módosítjuk $a$ értékét.

$$
L'(a)=2(a-2)+2(a-6)=4a-16.
$$

A derivált 4 alatt negatív, fölötte pozitív. A minimum így $a=4$. Abszolút eltérések összegével a 2 és 6 közötti összes érték egyformán jó lenne. Egy becslés csak a célfüggvénnyel együtt értelmezhető.

Több változónál a **gradiens** a parciális deriváltak vektora. Minden komponens egy változó hatását méri a többi rögzítése mellett. Kis lépésnél a negatív gradiens irányába mozdulva csökkenthető a veszteség. Korlát esetén, például rögzített bitkeret mellett, Lagrange-szorzóval adhatjuk a feltételt a célfüggvényhez. Így ugyanaz a többletbit minden aktív sávban azonos határhasznot hozhat.

Az **integrál** sok apró hozzájárulás összegének határértéke. A CT-ben ha a gyengítés $0{,}2$ egység centiméterenként és az út 3 cm, az integrál 0,6. Változó gyengítésnél az utat apró szakaszokra bontjuk és a helyi értéket a szakaszhosszal szorozzuk.

**MSc-mélyítés.** A Fisher-információ a paraméter kis változására adott statisztikai érzékenységet méri.

$$
J(\theta)=\mathbb E_\theta[(\partial_\theta\ln p(X\mid\theta))^2].
$$

Egy ismert $\sigma^2$ varianciájú normális mérés átlagparaméterére $J=1/\sigma^2$. Független ismétléseknél az információ összeadódik. Megfelelő regularitási feltételek mellett a Cramér–Rao-korlát szerint torzítatlan becslés varianciája legalább $1/J$. A mérési szórás felezése ezért négyszeres információt ad ebben a modellben.


### <a id="f14"></a>14. Mintavétel, kvantálás és torzítás

Egy mikrofon kimenetét másodpercenként 44 100 alkalommal olvassuk le. Ez a mintavétel. Minden leolvasást egy 16 bites számra kerekítünk. Ez a kvantálás. Az egyik a megfigyelés időpontjait, a másik az ábrázolható értékeket szabályozza.

![Egyenletes időközönként vett minták.](../abrak/02-mintak.svg)

A mintavételi frekvencia fele a Nyquist-frekvencia, itt 22 050 Hz. Ideális, sávkorlátozott jel esetén a legmagasabb frekvencia kétszeresénél nagyobb mintavételi frekvencia elegendő a pontos visszaállításhoz. Ha 1000 Hz-cel mintavételezünk, egy 900 Hz-es és egy 100 Hz-es, azonos amplitúdójú és nulla kezdőfázisú koszinusz mintái azonosak. Ezt a frekvenciaátlapolódást nevezzük aliasingnak.

**Mit jelent a hiba egy képen?** A 10, 20, 30 értékekből 10, 18, 32 lett. A hibák összege nulla, mégsem pontos a kép. Az átlagos négyzetes hiba, röviden MSE, $(0^2+2^2+2^2)/3=8/3$. Nyolcbites képnél a csúcsjel–zaj-viszony

$$
\mathrm{PSNR}=10\log_{10}\frac{255^2}{8/3}\approx43{,}87\ \mathrm{dB}.
$$

A decibel logaritmikus arányt fejez ki. A teljesítményarány tízes alapú logaritmusát tízzel szorozzuk. Ha a teljesítmény az amplitúdó négyzetével arányos, amplitúdóarány esetén húszas szorzót kapunk.

**MSc-mélyítés.** A kvantálási hiba egyenletes eloszlását feltételezve a $[-q/2,q/2]$ tartományon az átlagos négyzetes hiba $q^2/12$. A lépés felezése negyedére csökkenti ezt az értéket. Erős kvantálásnál vagy túlcsorduláskor ez a közelítés félrevezető lehet.


### <a id="f15"></a>15. Komplex számok és frekvenciaelemzés

Egy forgó mutató vízszintes és függőleges vetülete koszinusz és szinusz. A kettőt egyetlen komplex számba foglalhatjuk. Az $i$ képzetes egységre $i^2=-1$. Az Euler-formula $e^{i\varphi}=\cos\varphi+i\sin\varphi$. A szög radiánban értendő, egy teljes fordulat $2\pi$.

Az $a+ib$ komplex szám hossza $\sqrt{a^2+b^2}$, a pozitív valós tengellyel bezárt irányszöge a fázisa. Egy $e^{i\varphi}$ tényezővel való szorzás a hossz megtartása mellett elforgatja a számot. Ezért alkalmas a jelölés a rezgések leírására.

A diszkrét Fourier-transzformáció (DFT) a jelsorozatot különböző forgási sebességű mintákkal hasonlítja össze. A $k$ index azt jelenti, hogy az ablak alatt hány teljes fordulat történik.

$$
X[k]=\sum_{n=0}^{N-1}x[n]e^{-2\pi i kn/N}.
$$

**Négy minta kézzel.** Legyen $x=(1,0,-1,0)$. A nulladik együttható az összeg, tehát 0. Az első frekvencián a szorzótényezők $1,-i,-1,i$. A két nem nulla hozzájárulás összege $1+1=2$. A teljes eredmény $(0,2,0,2)$. Az utolsó érték a negatív frekvenciájú párt képviseli. A valódi koszinusz leírásához a két irány együtt kell.

Az **FFT** ugyanennek a transzformációnak a gyors algoritmusa. A páros és páratlan minták részfeladatait újra felhasználva kettőhatvány hosszúságnál a négyzetes műveletszám $N\log_2N$ nagyságrendűre csökken.

**MSc-mélyítés.** A véges szakasz kivágása a frekvenciatérben szétterítheti egyetlen hang energiáját. A Hann-ablak finoman csökkenti a szélső minták súlyát. Ezzel mérsékli a távoli frekvenciákra szivárgást, ugyanakkor szélesíti a főcsúcsot. A hosszabb ablak jobb frekvenciafelbontást adhat, de kevésbé pontosan jelzi egy rövid ütés időpontját.


### <a id="f16"></a>16. A fizikai entrópia és a szabadenergia

Képzeljünk el négy megkülönböztethető részecskét egy két részre osztott dobozban. Rögzíthetjük minden részecske helyét, vagy csak megszámolhatjuk, hány van bal oldalon. Az első a leegyszerűsített modell mikroállapota, a második a makroállapot.

| Bal oldali részecskék száma | 0 | 1 | 2 | 3 | 4 |
|---|---:|---:|---:|---:|---:|
| Megvalósítások száma | 1 | 4 | 6 | 4 | 1 |

Ha a 16 mikroállapot egyformán valószínű, a kettő-kettő megoszlás hatszor olyan gyakori, mint az összes részecske bal oldalon. A Boltzmann-entrópia $S=k_{\rm B}\ln\Omega$, ahol $\Omega$ a makroállapothoz tartozó mikroállapotok száma. A Boltzmann-állandó köti össze a dimenziótlan logaritmust a J/K egységű fizikai entrópiával.

A **hőtartály** olyan nagy környezet modellje, amely energiát cserélhet a rendszerrel, miközben hőmérséklete gyakorlatilag állandó. Egyensúlyban az $E_i$ energiájú állapot Gibbs-valószínűsége

$$
\pi_i=\frac{e^{-E_i/(k_{\rm B}T)}}{\sum_j e^{-E_j/(k_{\rm B}T)}}.
$$

Ha a magasabb szint energiája $k_{\rm B}T\ln 2$-vel nagyobb, statisztikai súlya feleakkora. Két nem elfajult szintnél a valószínűségek $2/3$ és $1/3$. A hőmérsékletet kelvinben kell behelyettesíteni.

**MSc-mélyítés.** A Helmholtz-féle szabadenergia $F=U-TS$, ahol $U$ az átlagos belső energia. Azonos energiaszinteknél $F[p]-F[\pi]=k_{\rm B}T D_{\rm nat}(p\Vert\pi)$. Az azonosság a Gibbs-eloszlás logaritmusának behelyettesítésével ellenőrizhető. A 7. oldalon többlet kódhosszt mérő divergencia itt az egyensúlyhoz képesti szabadenergia-többletet adja meg.

**Entrópia és entrópiatermelés.** Egyensúlyban is sokféle mikroállapot lehetséges, tehát az entrópia nagy lehet. Ha a makroszkopikus folyamatok kiegyenlítik egymást, a nettó entrópiatermelés közben nulla. Az egyik mennyiség állapotot, a másik egy folyamat visszafordíthatatlanságát jellemzi.


### <a id="f17"></a>17. Mérés, visszacsatolás és a memória törlése

Egyetlen molekula mozog egy dobozban. Középre válaszfalat helyezünk, majd megmérjük, melyik térfélben található. A mérés egy bit információt ad. Ha ennek megfelelően terheljük meg a falat, a gáz tágulása munkát végezhet. A mérési eredmény alapján választott művelet a visszacsatolás.

**Szilárd motorja.** Állandó hőmérsékleten, ideálisan lassú tágulásnál az egyrészecskés ideális gáz nyomása $p=k_{\rm B}T/V$. A kinyert munka a nyomás és az apró térfogatváltozások szorzatainak összege.

$$
W_{\rm ki}=\int_{V_0/2}^{V_0}\frac{k_{\rm B}T}{V}\,\mathrm dV
=k_{\rm B}T\ln2.
$$

Ha a mérés véletlenszerű találgatás, a vezérlő néha éppen összenyomná a gázt. A hasznosítható mennyiség a mérő és a rendszer közötti kölcsönös információ. A mérőmemória egy teljes bitnyi véletlen adatot akkor is tartalmazhat, ha semmit sem tud a molekuláról.

**Miért nem örökmozgó?** A teljes ciklus végén az eszköznek új mérésre kész állapotba kell kerülnie. Landauer elvének szokásos példájában egy egyenletes, korrelálatlan bitet biztosan nullára állítunk. Ideális izoterm törléskor a hőtartálynak átadott hő legalább $k_{\rm B}T\ln2$, ami 300 K-en mintegy $2{,}87\cdot10^{-21}$ joule. Egy bit megfordítása viszont visszafordítható művelet.

**MSc-mélyítés.** Az entrópiatermelés a rendszer és környezete együttes változását követi. A rendszer entrópiája csökkenhet, ha a környezeté megfelelően nő. Egy hajtott körfolyamatban az előre és visszafelé lejátszott pályák valószínűsége eltérhet. Megfelelő fizikai feltételek mellett a két pályaeloszlás KL-divergenciája méri az átlagos entrópiatermelést $k_{\rm B}$ egységben.


### <a id="f18"></a>18. DNS, gének és felismerhető mintázatok

A DNS egyik szálának sorrendjét négy betűvel írjuk le. Az A, C, G és T az adenin, citozin, guanin és timin bázisokat jelöli. A két szálon A és T, illetve C és G alkot komplementer párokat. A **szekvencia** itt a betűk sorrendjét jelenti.

Egy génről RNS-másolat készülhet. Ez az átírás vagy transzkripció. Az RNS egy része fehérjék előállításához szolgál mintaként. A transzkripciós faktor olyan szabályozó fehérje, amely befolyásolja az átírást. Egyes faktorok bizonyos DNS-szakaszokhoz nagyobb eséllyel kötődnek. Az ilyen szakaszok visszatérő statisztikai mintázata a **motívum**.

**Mit tudunk meg egy oszlopból?** Igazítsuk egymás alá az azonos szerepű szakaszokat úgy, hogy az összehasonlítandó helyek egy oszlopba kerüljenek. Képzeletbeli példánkban az egyik helyen mindig A áll. A másikon A és G azonos gyakoriságú, a harmadikon mind a négy bázis egyformán gyakori.

| Oszlop | Bizonytalanság | Eltérés az egyenletes háttértől |
|---|---:|---:|
| Csak A | 0 bit | 2 bit |
| A vagy G | 1 bit | 1 bit |
| Bármelyik betű | 2 bit | 0 bit |

A **szekvencialogó** klasszikus változatában a betűhalom magassága a jobb szélső oszlop értékét, a betűk egymáshoz viszonyított mérete a gyakoriságot tükrözi. Az első helyen kicsi a bizonytalanság, mégis ez segít legtöbbet a háttértől való megkülönböztetésben.

**MSc-mélyítés.** A $2-H$ szabály csak egyenletes háttérnél igaz. Ha a háttér 70%-ban A, a mindig A-t tartalmazó oszlop megkülönböztető információja $\log_2(1/0{,}7)\approx0{,}515$ bit. A háttér megválasztásával a feltett kérdés is megváltozik.

**Rejtett szabály.** Ha csak AA, CC, GG és TT fordul elő, egyenlő gyakorisággal, bármelyik oszlop önmagában kétbitnyi bizonytalanságot hordoz. Az első betű ismeretében mégis pontosan tudjuk a másodikat. A két hely közös entrópiája így négy helyett csak két bit.


### <a id="f19"></a>19. Kötődés, telítés és sejten belüli jelátvitel

A koncentráció megadja, mennyi anyag található egységnyi térfogatban. Egy fehérje a DNS egy kijelölt helyéhez kötődhet, majd leválhat róla. A **foglaltság** annak valószínűsége, hogy a megfigyelés pillanatában a helyen fehérjét találunk.

Egy egyensúlyi, kétállapotú modellben legyen a szabad fehérje koncentrációja $c$, a féltelítési koncentráció $K_d$. A két állapot statisztikai súlyának aránya $c/K_d$. Ebből a foglaltság

$$
\theta=\frac{c/K_d}{1+c/K_d}=\frac{c}{K_d+c}.
$$

Ha $c=K_d$, a hely a megfigyelések felében foglalt. Ha $c=9K_d$, az arány 90%. Újabb kilencszeres emeléskor $81/82\approx98{,}8\%$ adódik. A telítés közelében ugyanakkora relatív koncentrációváltozás kisebb foglaltságváltozást okoz.

**Hogyan lehet helyzetet kódolni?** Egy fejlődő embrióban ugyanannak a fehérjének a koncentrációja helyről helyre változhat. Ez a koncentrációgradiens. A sejtekben a szabályozó rendszer a helyi koncentrációra válaszol. A válasz mérése így közvetve a helyről is információt adhat, még azonos DNS-szekvencia mellett is.

**MSc-mélyítés.** A kötési szabadenergia a kötött és szabad állapot termodinamikai különbségét jellemzi. Kis foglaltságnál, azonos környezetben két hely foglaltságának aránya közelítőleg $e^{-(E_1-E_2)/(k_{\rm B}T)}$, ha az energiák egyetlen molekulára vonatkoznak. Egy $k_{\rm B}T\ln2$ előny így hozzávetőleg kétszeres arányt eredményez. Telítésnél mindkét foglaltság egyhez közelít, ez az egyszerű arány elveszíti érvényességét.

A 6. oldal csatornamodelljében a koncentráció lehet a bemenet, a foglaltság a kimenet. Egyetlen bináris leolvasás legfeljebb egy bitet közölhet. Sok időpont és több kötőhely együtt már gazdagabb válaszmintázatot ad.


### <a id="f20"></a>20. Az idegsejt mint időben működő rendszer

Egy idegsejt membránjának két oldala között elektromos feszültség van. A membrán ioncsatornái befolyásolják, milyen töltések mozoghatnak át rajta. Megfelelő ingerlés hatására gyors feszültségváltozás jöhet létre. Az **akciós potenciál** az axon mentén tovaterjedő, újratermelődő esemény.

A kémiai szinapszisnál az érkező impulzus ingerületátvivő anyag felszabadulását válthatja ki. Ez a következő sejt receptorain keresztül módosítja a membrán vezetését. Egy impulzus hatása függ a többi bemenettől és a fogadó sejt állapotától.

**Mit veszítünk az átlagolással?** Egy 100 ms-os időablakban az egyik válasz impulzusai az 5., 10. és 15. ms-ban, a másikéi a 70., 80. és 90. ms-ban érkeznek. A kisülési ráta mindkét esetben $3/0{,}1=30$ esemény másodpercenként. Az időpontokból a két válasz azonnal elkülöníthető, a rátából nem.

A membránt első közelítésben töltést tároló kondenzátorként modellezhetjük. Állandó vezetés mellett a feszültség exponenciálisan közelíti a végső értéket.

$$
V(t)=V_\infty+[V(0)-V_\infty]e^{-t/\tau},
\qquad \tau=C_m/g.
$$

Ha a kapacitás 200 pF, az összvezetés 10 nS, az időállandó 20 ms. Ennyi idő alatt a kezdeti különbség mintegy 37%-a marad. Nagyobb vezetésnél rövidebb ideig hatnak együtt az egymás utáni bemenetek.

**MSc-mélyítés.** A Poisson-modell időfüggő intenzitását jelölje $\lambda_s(t)=a_s h(t)$. Ha minden ingerhez ugyanaz a normalizált időbeli alak tartozik, az eseményszám elegendő lehet az inger azonosításához. Eltérő időbeli alakoknál az impulzusok pontos időzítése további információt hordozhat.


### <a id="f21"></a>21. Idegi populációk és a döntés pontossága

Egy rács enyhén jobbra vagy balra dől. Sok sejt válasza együtt függ a dőlésszögtől. A **hangolási görbe** azt mutatja, hogyan változik egy sejt átlagos válasza az ingerrel. A populációs kód az összes vizsgált sejt együttes válaszmintája.

Két sejt átlagos impulzusszámát mérjük. A példában a két dőlésszög egyformán gyakori.

| Inger | Első sejt | Második sejt |
|---|---:|---:|
| Balra dől | 12 | 8 |
| Jobbra dől | 8 | 12 |

A teljes impulzusszám mindkét sorban 20. A két sejt különbsége viszont $+4$ és $-4$. Egy megfelelően választott lineáris kiolvasás így különbséget mutat ott, ahol az egyszerű összegzés semmit sem lát. Egyetlen próba a véletlen ingadozások miatt még téves döntéshez vezethet.

**Közös zaj.** Ha mindkét sejthez ugyanaz a véletlen szám adódik, a különbségben a zavar kiesik. Ha az elsőhöz hozzáadódik, a másodikból levonódik, a különbségben kétszeresen jelentkezik. A zaj iránya ezért legalább olyan fontos, mint a nagysága.

**MSc-mélyítés.** Független Poisson-válaszoknál $J(\theta)=\sum_i f_i'(\theta)^2/f_i(\theta)$, ahol $f_i$ a pozitív várható impulzusszám. A görbe csúcsán a derivált nulla. Két közeli szög elkülönítéséhez így egy közepesen aktív, de meredek szakaszán működő sejt adhat több információt.

Az EEG a fejbőrön mérhető elektromos potenciálkülönbségeket követi. A funkcionális MRI a vér oxigénellátottságával összefüggő változásokat méri. Mindkét jel sok sejt működését összegzi. Ha a válasz a döntés előtt fokozatosan alakul ki, az összhangban lehet a 4. oldal szerinti bizonyítékgyűjtéssel. A konkrét idegi számítás azonosításához további vizsgálat kell.

**Számpélda.** Ha egy sejt várható válasza 10, a hangolási görbe helyi meredeksége pedig 5 esemény radiánonként, a fenti képletben a hozzájárulás $25/10=2{,}5$ inverz radiánnégyzet. Kétszeres meredekség azonos átlag mellett négyszeres érzékenységet ad.


### <a id="f22"></a>22. Hogyan olvas szöveget egy Transformer?

„A piros doboz jele K. A kék doboz jele M. Mi a piros doboz jele?” A feladat megoldásához az aktuális kérdést össze kell kapcsolni egy korábbi hozzárendeléssel. Egy autoregresszív nyelvi modell az eddig látott szövegből a következő token eloszlását becsüli, majd az új tokennel kibővített sorozaton folytatja.

A **token** a szótár egy eleme, például szórész vagy írásjel. Az azonosítója egy táblázat sorát választja ki. Ez a tanult számsor a beágyazás. A modell helyzetinformációt is használ, hogy az eltérő sorrendű mondatokat meg tudja különböztetni.

**Önfigyelem.** A lekérdezésvektor azt képviseli, mi számít az aktuális helyen. A kulcsvektorral képzett skalárszorzatból egyezési pontszám készül. Az értékvektor azt adja meg, mit közvetíthet a kiválasztott hely. A softmax pozitív, egyre összegződő súlyokat készít a pontszámokból.

$$
p_i=\frac{e^{s_i}}{\sum_j e^{s_j}},\qquad
\mathbf o=\sum_i p_i\mathbf v_i.
$$

Ha a két pontszám $\ln3$ és 0, a súlyok $3/4$ és $1/4$. Az értékek egy kiválasztott koordinátája legyen 2 és −2. A kimenet ezen a koordinátán $0{,}75\cdot2+0{,}25\cdot(-2)=1$. A figyelmi súlyok önmagukban nem határozzák meg a továbbított információt.

**MSc-mélyítés.** Az oksági maszk megakadályozza, hogy egy pozíció a későbbi tokeneket használja. Új token hozzáfűzésekor a korábbi kulcsok és értékek változatlanok maradhatnak. A KV-gyorsítótár ezeket őrzi az ismételt számolás elkerülésére. Egy rétegben, egy 64 dimenziós kulcs–érték párral, 100 tokenre és kétbájtos számokra $2\cdot64\cdot100\cdot2=25\,600$ bájt szükséges.

**Tárolás és tanulás.** Ha a feladatban felcseréljük K és M helyét, a helyes válasz megváltozik. A már betanított súlyok maradhatnak ugyanazok, a feldolgozott szöveghez tartozó értékvektorok viszont megváltoznak. Ez különíti el az adott szöveg felhasználását a paraméterek tanításától.


### <a id="f23"></a>23. Mit tanulnak a súlyok, és mit tudunk kiolvasni?

Egy mesterséges neuron súlyozott összeget számít, majd egy függvényt alkalmaz rá. Például $y=\max(0,w_1x_1+w_2x_2+b)$. A $w_i$ súlyok a bemenet hatását, $b$ az eltolást határozza meg. A negatív értékeket nullára vágó függvény neve ReLU. Sok ilyen egységből rétegeket építhetünk.

**Miért kell nemlinearitás?** Két egymás utáni mátrixszorzás helyettesíthető egyetlen szorzással. Nemlineáris művelet beiktatásával olyan feladatok is megoldhatók, amelyekre egyetlen egyenes választóvonal kevés. Az XOR akkor 1, ha két bit különbözik.

$$
u=\max(0,A+B-1),\qquad Y=A+B-2u.
$$

A 00, 01, 10, 11 bemenetekre a kimenet sorban 0, 1, 1, 0. Az új koordináta az eredeti kettőből számítható. A megoldást könnyebben hozzáférhetővé tette anélkül, hogy új megfigyelést adott volna.

**A tanulás egy lépése.** Legyen a becslés $wx$, a cél 6, a bemenet 2 és a kezdősúly 1. A négyzetes veszteség $L(w)=(2w-6)^2$. Deriváltja a kezdőpontban −16. A $w'=w-0{,}05L'(w)$ lépéssel 1,8-at kapunk. A veszteség 16-ról 5,76-ra csökken.

**MSc-mélyítés.** Nyelvi modellben a kimeneti nyers pontszámok a logitok. A softmax után az ismert folytatás negatív logaritmikus valószínűsége adhatja a veszteséget. A hibajel a deriválás láncszabályával jut a korábbi rétegekhez. A reziduális kapcsolat az $x+f(x)$ alakú összeadás révén közvetlen utat is hagy az információnak.

Egy pontos kiolvasó megmutathatja, hogy egy belső vektor tartalmazza a helyes választ. Annak ellenőrzéséhez, hogy a modell használja-e, módosítani kell az adott aktivitást és mérni a kimenet változását.


### <a id="f24"></a>24. Kvantumbit, amplitúdó és mérés

Egy klasszikus bit kiolvasásakor 0-t vagy 1-et kapunk. Egy kvantumbit számítási bázisú mérésekor is ez a két eredmény lehetséges. A különbség a mérés előtt megengedett állapotokban és műveletekben rejlik.

A $|0\rangle$ és $|1\rangle$ jelölés a $(1,0)^\top$ és $(0,1)^\top$ egységvektorokat jelenti. A tiszta állapot ezek komplex együtthatós összege, azaz szuperpozíciója. Az együtthatókat amplitúdóknak hívjuk.

$$
|\psi\rangle=a|0\rangle+b|1\rangle,\qquad
|a|^2+|b|^2=1.
$$

A Born-szabály szerint a 0 eredmény esélye $|a|^2$, az 1-é $|b|^2$. A $(|0\rangle+|1\rangle)/\sqrt2$ és $(|0\rangle-|1\rangle)/\sqrt2$ állapotok azonos arányban adnak nullát és egyest. Az előjelkülönbség mégis mérhető, ha előbb alkalmazzuk a Hadamard-kaput.

$$
H=\frac1{\sqrt2}\begin{pmatrix}1&1\\1&-1\end{pmatrix},
\quad H\frac1{\sqrt2}\begin{pmatrix}1\\1\end{pmatrix}=\begin{pmatrix}1\\0\end{pmatrix},\quad
H\frac1{\sqrt2}\begin{pmatrix}1\\-1\end{pmatrix}=\begin{pmatrix}0\\1\end{pmatrix}.
$$

A két eredmény most biztosan különbözik. A 10. oldal átlag- és különbségirányai tértek vissza. A mérés előtt az amplitúdók erősíthetik vagy kiolthatják egymást, ez az interferencia.

**MSc-mélyítés.** A zárt rendszer kapuját unitér mátrix írja le, $U^\dagger U=I$. A tőrjel komplex konjugálást és transzponálást jelent. Az ilyen művelet megőrzi a normát és a skalárszorzatot. A Bloch-gömb a tiszta kvantumbit állapotait két szöggel ábrázolja. A közös fázis nem változtatja meg a mérési esélyeket. A két amplitúdó közötti relatív fázis viszont igen.

**Próba.** Alkalmazzuk kétszer egymás után a Hadamard-kaput a nulla állapotra. Az első után egyenlő amplitúdók, a második után ismét biztos nulla adódik. Ha a két kapu között számítási bázisban mérünk, és az eredményt elfelejtjük, a végén mindkét érték esélye 50%.


### <a id="f25"></a>25. Összefonódás és lokális bizonytalanság

Két bitnek négy lehetséges együttállása van. Két kvantumbit tiszta állapotához ennek megfelelően négy amplitúdót adunk meg. A függetlenül előkészített rendszerek állapotvektorait tenzorszorzattal kapcsoljuk össze. Például $|0\rangle\otimes|1\rangle=|01\rangle$.

A következő Bell-állapotot nem lehet két különálló állapotvektor szorzataként felírni. Ez az összefonódás egyik legegyszerűbb példája.

$$
|\Phi\rangle=\frac{|00\rangle+|11\rangle}{\sqrt2}.
$$

Számítási bázisban együtt mérve 00 vagy 11 jelenik meg, egyenlő eséllyel. Ugyanezt előállíthatnánk úgy is, hogy feldobunk egy pénzt, majd az eredménytől függően 00-t vagy 11-et készítünk elő. Hogyan különítsük el a két esetet? Mindkét kvantumbitre alkalmazzuk a 24. oldal Hadamard-kapuját. A Bell-pár továbbra is egyező eredményeket ad. A pénzfeldobásos keverék csak az esetek felében.

**Sűrűségmátrix.** Egy tiszta állapot mátrixa $\rho=|\psi\rangle\langle\psi|$, a vektor és a konjugált transzponáltjának külső szorzata. A klasszikus keverék a lehetséges állapotmátrixok valószínűségekkel súlyozott átlaga. Ha csak az első félhez férünk hozzá, a második indexei fölött összegzünk. Ezt hívjuk részleges nyomnak.

**MSc-mélyítés.** A von Neumann-entrópia a sűrűségmátrix sajátértékeinek Shannon-entrópiája. A Bell-pár egészének sajátértékei $1,0,0,0$, így az entrópia nulla. Az egyik fél sajátértékei $1/2,1/2$, így egy bit. A feltételes kvantumentrópia $S(AB)-S(B)=-1$ bit. Ez a különbség nem egy klasszikus negatív valószínűség.

A Holevo-korlát szerint egyetlen, önmagában átadott kvantumbitből előzetes közös összefonódás nélkül legfeljebb egy bit klasszikus információ olvasható ki. A folytonos amplitúdók ismeretéhez sok azonos előkészítés kell.


### <a id="f26"></a>26. Zajos kvantummemória és hibaszindróma

Egy memória akkor is hibásodhat, ha a tárolt 0 és 1 értéket külön-külön helyesen olvassuk vissza. A szuperpozíció relatív fázisa a környezettel való kölcsönhatás során elveszhet a hozzáférhető rendszerből. A dekoherencia az interferencia megfigyelhetőségének csökkenésében jelentkezik. A relaxáció ezzel szemben például a gerjesztett állapotból az alacsonyabb energiájú állapotba való átmenet.

**Miért nem készítünk három másolatot?** Ha egy unitér művelet két ismeretlen állapotot egyaránt lemásolna, a köztük lévő $c$ skalárszorzat a két másolat esetén $c^2$ lenne. Az unitér művelet viszont megőrzi a skalárszorzatot. A $0<|c|<1$ eset ezért kizárja az általános másológépet.

Egy logikai kvantumbitet ettől még több fizikai kvantumbit közös állapotába kódolhatunk.

$$
a|0\rangle+b|1\rangle\longmapsto a|000\rangle+b|111\rangle.
$$

Ha a középső bit átfordul, a két tag 010 és 101 lesz. Mindkét esetben különbözik az első két és az utolsó két bit is. Ez a két összehasonlítás azonosítja a hibás helyet anélkül, hogy elárulná, melyik tagot láttuk volna teljes kiolvasáskor. Az ellenőrző mérések eredménysora a **hibaszindróma**.

**MSc-mélyítés.** A Pauli-féle $X$ bitet fordít, a $Z$ az 1 komponens előjelét váltja. A fenti kód a fázishibát nem jelzi. A Steane-kód hét fizikai kvantumbiten tárol egy logikai kvantumbitet. A stabilizátorok olyan ellenőrző operátorok, amelyek a helyes állapotot változatlanul hagyják. Külön ellenőrzések érzékenyek a bit- és fázishibákra.

A Knill–Laflamme-feltétel tartalma, hogy a hibákra vonatkozó információ megszerezhető legyen az ismeretlen logikai állapot megkülönböztetése nélkül. A QR-kódnál a 37. oldalon ismét szindrómákkal dolgozunk, ott klasszikus bájtokon.

**Kapcsolat a kísérlettel.** A kódtávolság azt jelzi, hány fizikai helyet kell legalább megváltoztatni egy észrevétlen logikai művelethez. A hármas kódtávolság egy tetszőleges egyhelyes hiba javítását teszi lehetővé ideális ellenőrzés mellett. Zajos ellenőrző műveleteknél ismételt mérésekre is szükség lehet.


### <a id="f27"></a>27. Miért van egy fekete lyuknak hőmérséklete?

Az eseményhorizont annak a téridőtartománynak a határa, ahonnan már fényjel sem érheti el a távoli külső világot. Nem forgó, töltetlen fekete lyuknál a horizont sugarát a tömeg határozza meg. Jelölje $G$ a gravitációs állandót, $c$ a fénysebességet, $M$ a tömeget.

$$
r_s=\frac{2GM}{c^2},\qquad A=4\pi r_s^2.
$$

Ha a tömeg megkétszereződik, a sugár kétszeresére, a terület négyszeresére nő. A Bekenstein–Hawking-entrópia a horizont területével arányos. A Planck-hossz négyzete $\ell_P^2=G\hbar/c^3$, ahol $\hbar$ a redukált Planck-állandó.

$$
S_{\rm BH}=k_{\rm B}\frac{A}{4\ell_P^2},\qquad
T_{\rm H}=\frac{\hbar c^3}{8\pi G k_{\rm B}M}.
$$

A képletek között kapcsolat van. Az energia $Mc^2$, és ennél az egyszerű családnál $\mathrm d(Mc^2)=T_{\rm H}\mathrm dS_{\rm BH}$. Mivel $S_{\rm BH}$ a tömeg négyzetével arányos, deriváltja a tömeggel arányos, a hőmérséklet pedig fordítottan arányos vele.

**MSc-mélyítés.** A félklasszikus leírásban a téridő geometriáját klasszikusan, a rajta lévő mezőket kvantumosan kezeljük. Összeomláskor a korai és késői megfigyelők által használt időparaméterek kapcsolata miatt ugyanaz a rezgés eltérően bomlik pozitív és negatív frekvenciákra. Az ezt leíró Bogoljubov-transzformáció következtében a kezdeti vákuumhoz a távolban részecskefluxus tartozhat.

A Hawking-sugárzás elméleti jóslat. Egy naptömegű fekete lyuk hőmérséklete csak körülbelül $6\cdot10^{-8}$ K. A következő oldal modellje üres környezet felé párolgó rendszert vizsgál, a külső hőbesugárzást elhanyagolva.

**Kétféle entrópia.** A horizont területéből a makroszkopikusan megkülönböztethetetlen lehetőségekre következtetünk. A sugárzás von Neumann-entrópiájához viszont a kvantumállapot kell. Az információs paradoxon értelmezésekor mindig jelöljük meg, melyikről beszélünk.


### <a id="f28"></a>28. Információvesztés és a Page-görbe

A 25. oldali Bell-pár egyik tagjának elvesztésével a megmaradt rész kevert állapotba kerül. Hasonló kérdés merül fel egy kifelé haladó sugárzási módus és belső partnere esetén. Ha a teljes kezdeti állapot tiszta volt, a fejlődés unitér, és a fekete lyuk nyomtalanul elpárolog, akkor végül a teljes sugárzásnak is tisztának kell lennie.

A független móduspárok közelítésében minden új külső részecske növeli a korábbi sugárzás entrópiáját. Hogyan csökkenhet akkor az összegyűjtött sugárzás entrópiája végül nullára? Az egyes részek termikus megjelenése még megengedi az egész tisztaságát. A döntő kérdés a részek közötti korreláció.

![A Page-görbe és a két közelítő entrópiaág.](abrak/01-06-page-gorbe.svg)

*A zöld görbe a külső sugárzás finomfelbontású entrópiájának modellje. A vízszintes tengely a teljes párolgási idő hányadát mutatja. A maximum helye modellfüggő.*

**Miért fordul meg a görbe?** Tiszta kétrészes rendszerben a két rész entrópiája azonos. Ha a maradék fekete lyuk lehetséges állapotainak száma csökken, egyre kisebb összefonódást tarthat fenn a sugárzással. A tűzfalérv azt kérdezi, összefonódhat-e egy késői módus egyszerre megfelelően a belső partnerrel és a korai sugárzással. A független részekre vonatkozó entrópiaegyenlőtlenségek ezt korlátozzák.

**MSc-mélyítés.** A holografikus elv szerint egyes gravitációs rendszerek alacsonyabb dimenziós leírást is kaphatnak. Az AdS/CFT ilyen elméleti megfeleltetés. A szigetformula bizonyos modellekben a sugárzás entrópiájának számításába egy belső térrészt is bevonhat. A kapott görbe összeegyeztethető az unitaritással. Ettől még egy csillag eredeti állapotának gyakorlati visszafejtése nyitott feladat.


### <a id="f29"></a>29. CT – hogyan lesz a vetületből kép?

A röntgendetektor azt méri, mennyi sugárzás jut át a tárgyon. Egy sugár mentén több réteg is gyengítheti a jelet. Ha két réteg egymás után a beérkező intenzitás felét engedi át, együtt a negyedét. A negatív logaritmus ezt összeadássá alakítja, $-\ln(1/4)=2\ln2$.

Az egyszerű CT-modellben a $j$-edik pixel gyengítése $x_j$, az $i$-edik sugár benne megtett útja $a_{ij}$. A logaritmikus mérési adat $b_i=\sum_j a_{ij}x_j$. Ez a 11. oldal mátrixszorzása. A folytonos változatban a vonal menti integrálok összessége a Radon-transzformáció.

![Azonos képből kiinduló rekonstrukció 12 és 180 irányból.](abrak/01-07-ct.svg)

*A mesterséges metszet 12 irányból csíkos marad. Több irányból finomabb részletek különíthetők el. A kísérletben nincs hozzáadott fotonzaj.*

**Két kép, azonos mérés.** A következő két mátrix sorösszegei rendre 6 és 4, oszlopösszegei 5 és 5.

$$
X_1=\begin{pmatrix}4&2\\1&3\end{pmatrix},\qquad
X_2=\begin{pmatrix}3&3\\2&2\end{pmatrix}.
$$

A főátló mentén az elsőben 7, a másodikban 5 az összeg. Egy új irány így olyan különbséget mutat ki, amelyet az addigi mérések pontos ismétlése sem fedne fel.

**MSc-mélyítés.** A visszavetítés a mért értéket az érintett képpontokhoz adja. Az egyszerű visszavetítés elmosódást okoz. A Fourier-szelettétel szerint minden vetület egydimenziós Fourier-transzformáltja a kép kétdimenziós spektrumának egy egyenesét adja. A szűrt visszavetítésben a rámpaszűrő a frekvencia abszolút értékével súlyoz. Ez korrigálja a spektrum közepének sűrűbb lefedését, egyúttal érzékenyebbé teszi az eljárást a magas frekvenciájú zajra.


### <a id="f30"></a>30. Instabil inverz és regularizáció

Képzeljünk el egy műszert, amely az első képi összetevőt változatlanul, a másodikat századára csökkentve méri. Ha a valódi értékek 3 és 2, az ideális mérés $(3,0{,}02)$. A második értékben mindössze 0,01 mérési hiba az inverz után már 1 teljes egységnyi hibát okoz.

Az **SVD** tetszőleges valós mátrixot hasonlóan egyszerű műveletekre bont. A $V$ oszlopai a bemeneti, az $U$ oszlopai a kimeneti ortonormált bázis irányai. A középső mátrix átlójában a nemnegatív szinguláris értékek állnak.

$$
A=U\Sigma V^\top,\qquad A\mathbf v_i=\sigma_i\mathbf u_i.
$$

A $\sigma_i^2$ számok az $A^\top A$ sajátértékei. A pszeudoinverz a pozitív szinguláris értékekkel oszt, a nullával mért irányok együtthatóját nullára állítja. Ez a legkisebb normájú legkisebb négyzetes megoldást adja. A példában a legnagyobb és a legkisebb szinguláris érték hányadosa 100. Ez a kettes normához tartozó kondíciószám.

**Tikhonov-regularizáció.** Engedjünk meg kis mérési eltérést, ha így elkerülhetők a túl nagy együtthatók. A célfüggvény $\|A\mathbf x-\mathbf b\|^2+\lambda^2\|\mathbf x\|^2$. Egyetlen irányban deriválva a megoldás

$$
\hat x=\frac{\sigma b}{\sigma^2+\lambda^2}.
$$

Ha $\sigma=0{,}01$, $b=0{,}03$ és $\lambda=0{,}01$, akkor a közvetlen inverz 3-at, a regularizált becslés 1,5-et ad. Az eredeti érték 2 volt.

**MSc-mélyítés.** Zaj nélkül ugyanez a regularizáció a helyes 2 helyett 1-et adna. A zajérzékenység csökkentéséért rendszeres eltéréssel, azaz torzítással fizetünk. A négyzetes hiba várható értéke a torzítás négyzetének és a becslés varianciájának összege.

**Ellenőrzés.** Ha a mérő egy irányt teljesen elnyom, akkor $\sigma=0$. A regularizált képlet pozitív $\lambda$ mellett nullát ad. Ezt az értéket a becslési szabály választotta ki. A mérésből nem tudhatjuk, hogy a valódi komponens valóban nulla volt-e.


### <a id="f31"></a>31. Prefixkódok és a Huffman-eljárás

Egy fájlban négy betű fordul elő, összesen tizenhatszor. Ha mindegyikhez két bitet rendelünk, 32 bitre lesz szükség. A gyakori betűket érdemes rövidebben írni. A dekódolónak közben tudnia kell, hol végződik az egyik betű, és hol kezdődik a következő.

| Betű | Darab | Kódszó | Összes bit |
|---|---:|---|---:|
| A | 8 | 0 | 8 |
| B | 4 | 10 | 8 |
| C | 2 | 110 | 6 |
| D | 2 | 111 | 6 |

Egyetlen kódszó sem kezdete másiknak. Ez a **prefixmentesség**. A 010111 sorozat elején a 0 már kész betű, utána a 10, végül a 111 következik. A megfejtés ABD. A teljes üzenet 28 bit, ha a kódtábla már ismert. Az átlag 1,75 bit betűnként.

**Hogyan épül a fa?** A Huffman-eljárás mindig a két legkisebb gyakoriságot vonja össze. A két kettesből négyes lesz, a két négyesből nyolcas, a két nyolcasból tizenhatos. A gyökértől a levélig vezető elágazások száma adja a kódhosszt. A gyakori A már egy döntéssel elérhető.

**MSc-mélyítés.** A Kraft-egyenlőtlenség szerint bináris prefixkódnál $\sum_i 2^{-\ell_i}\leq1$. Minden $\ell_i$ hosszúságú kódszó a lehetséges végtelen folytatások $2^{-\ell_i}$ részét foglalja le. Az átfedésmentesség miatt a részek összege nem lehet egynél nagyobb. A példában pontosan egyet kapunk.

Kanonikus kódnál a hosszak és az azonos hosszú jelek előre rögzített sorrendje meghatározza a kódszavakat. Ez csökkentheti a táblázat közlésének költségét. Az entrópiakódolás megfordítható. Ha egy korábbi kvantáló két értéket már összevont, a Huffman-dekóder a kvantált értéket állítja vissza.


### <a id="f32"></a>32. JPEG – hogyan tömörítsünk egy képtömböt?

Egy homogén égboltrészletben a szomszédos képpontok fényessége hasonló. A 10. oldali kétpontos példában ezt nagy átlag és kis különbség fejezte ki. A JPEG alapváltozata ugyanezt az ötletet 8×8-as tömbökre terjeszti ki. A diszkrét koszinusztranszformáció (DCT) hullámos mintázatok súlyozott összegével írja le a képet.

![Öt kétdimenziós koszinuszminta.](abrak/01-08-dct.svg)

*Balra az állandó összetevő, utána vízszintes és függőleges változások, majd egyre sűrűbb képi mintázatok láthatók.*

A 8 bites értékekből először kivonunk 128-at. Az eltolt tömb legyen $X$. Ha $C$ sorai a normalizált koszinuszvektorok, akkor $F=CXC^\top$. A visszaállítás $X=C^\top FC$, mert $C$ ortogonális. A **DC-együttható** az eltolt átlag nyolcszorosa. A 140 átlagú blokkban $F_{00}=8(140-128)=96$. A többi 63 AC-együttható a térbeli változásokat hordozza.

**Hol vész el adat?** Legyen az egyik együttható 54,4, a kvantálási lépés 40. A hányados 1,36, kerekítve 1. Visszaszorzáskor 40-et kapunk. A hiányzó 14,4-et a dekódoló már nem ismeri. A kis együtthatók gyakran nullára kerekednek. A cikkcakkos bejárás a magasabb frekvenciák sok nulláját a sorozat vége felé gyűjti. A kódoló röviden jelezheti, hogy a blokk hátralévő része nulla.

**MSc-mélyítés.** Az ortogonális transzformáció megőrzi a négyzetes hosszt. Ez a Parseval-azonosság. A végső pixelkerekítés előtt egyetlen 14,4 nagyságú együtthatóhiba a teljes tömb átlagos négyzetes hibájához $14{,}4^2/64=3{,}24$ értékkel járul hozzá. Azonos négyzetes hiba különböző mintázatokon eltérően látszhat.


### <a id="f33"></a>33. MP3 – hallás, átfedés és bitkeret

A [hat másodperces eredeti hangban](hangok/01-09-eredeti.wav) a zenei hangok gyors ütéssel indulnak. Hallgassuk meg a [32 kbit/s-os](hangok/01-09-32.mp3) és a [128 kbit/s-os](hangok/01-09-128.mp3) változatot is. Figyeljük meg külön a hangindítást és a lecsengést.

Az erős hang megnehezítheti egy közeli frekvenciájú halkabb összetevő észlelését. Ez a maszkolás. A pszichoakusztika a fizikai ingerek és a hallásélmény kapcsolatát vizsgálja. A kódoló arra használhatja a becsült hallási küszöböket, hogy a megengedett kvantálási hibát sávonként eltérően válassza meg.

![Azonos időablak az eredeti és két tömörített hangból.](abrak/01-09-spektrum.svg)

*A spektrum egyetlen rövid ablakot mutat. A dBFS a digitális teljes kivezérléshez viszonyít, így a hallgató fülénél mérhető hangnyomást nem adja meg.*

A spektrum elemzéséhez használható FFT. A ténylegesen kódolt értékek előállításában az MP3 szűrőbankot és módosított diszkrét koszinusztranszformációt, MDCT-t használ. Az ablakok átfednek. Egy hirtelen ütés hosszú ablakban az ütés előtti csendben is kvantálási zajt okozhat. Ez az elővisszhang. A rövid ablak időben jobban behatárolja a hibát.

**MSc-mélyítés.** Az MDCT $2M$ bemeneti mintából $M$ számot készít, de az ablak is csak $M$ mintát lép. A szomszédos blokkok összeadásakor a megfelelő ablakkal az aliasingtagok kioltják egymást. Ez a TDAC. A kvantálás hibája ettől még megmarad.

A bittartalék révén egy bonyolultabb hangrészlet korábbi keretekben fennmaradt helyet használhat fel. Ezért egy kivágott MP3-keret értelmezéséhez előző bájtokra is szükség lehet.


### <a id="f34"></a>34. H.264 – mozgás és a megjósolhatatlan maradék

A [videópéldában](videok/01-10-p-cabac.mp4) egy hold képkockánként négy pixelt jobbra, egyet felfelé halad. Ha a jelenlegi képen kijelölünk egy pontot a holdon, a hozzá tartozó korábbi helyet négy pixellel balra és eggyel lejjebb keressük. A képen lefelé növekvő második koordinátával ez $(-4,1)$.

![Eredeti világosságkép és kétféle előrejelzési hiba.](abrak/01-10-hiba.png)

*Balra az aktuális kép. Középen az előző képpel vett eltérés. Jobbra az ismert mozgással javított becslés hibája. A kitakarásból előkerülő részlet továbbra is hiányzik.*

A **mozgásbecslés** egymáshoz illő blokkokat keres. A SAD a megfelelő képpontok abszolút eltéréseinek összege. A mozgáskompenzáció a vektor segítségével ténylegesen elkészíti az előrejelzést. Az aktuális kép és a jóslat különbsége a maradék. A kódoló a már visszaállított referenciát használja, hogy a dekódoló ugyanazt a jóslatot kapja.

Az egyszerű, képenként egy szeletes példában az I-kép térbeli szomszédokra, a P-kép korábban dekódolt referenciára is támaszkodhat. A B-kép két referencialistát használhat. Egy időben későbbi kép is lehet referencia, ha előbb dekódoljuk.

**MSc-mélyítés.** A döntési költség lehet $J=D+\lambda R$, ahol $D$ a torzítás és $R$ a szükséges bitek száma. Ha egy pontosabb vektor nyolccal több bitért 20 egység hibát takarít meg, akkor $\lambda<2{,}5$ mellett éri meg választani.

A CAVLC a maradék együtthatóit környezetfüggő, változó hosszúságú kódokkal írja le. A CABAC bináris döntéseket kódol, amelyek becsült valószínűsége a környezettel változhat. Az aritmetikai kódolás egy intervallumot szűkít, így a gyakori döntések átlagosan egy bitnél kevesebbe is kerülhetnek.


### <a id="f35"></a>35. ZIP – miért fontos a bájtok sorrendje?

Írjuk le hétszer egymás után az ABC betűhármast. A 21 bájtos sorozat első három bájtja után elegendő lehet egy utasítás. Lépj vissza három bájtot, és másolj át tizennyolcat. Minden újonnan kiírt bájt a következő lépésekben már forrásként használható.

Az **LZ77** alapgondolata, hogy a korábban előállított adatok alkotják a szótárat. Egy literál közvetlenül közöl egy új bájtot. Egy hivatkozás a másolás hosszát és visszafelé mért távolságát adja meg. A DEFLATE legfeljebb 32 768 bájtra tekint vissza, ezt nevezzük csúszóablaknak. A hivatkozásokat és literálokat Huffman-kódokkal is tömöríti.

![Azonos gyakoriságú, eltérő sorrendű bájtok tömörített méretei.](abrak/01-11-meretek.svg)

*Három 8192 bájtos fájl. Mindegyikben minden bájtérték 32 alkalommal szerepel. A nulladrendű entrópia azonos, az ismétlődő sorozatok hossza eltér.*

A [példaarchívumban](tomorites/minta.zip) a nyers DEFLATE-folyam 6 bájt, a teljes ZIP-fájl mégis 118 bájt. A fájlnév, a fejlécek és a központi könyvtár a kis fájlhoz képest sok helyet foglalnak. A CRC egy polinomosztáson alapuló ellenőrző érték, amely sok véletlen sérülést jelez, de a hibás adatot önmagában nem állítja helyre.

**MSc-mélyítés.** Az AAABAAAAA sorozatban a negyedik betű után rögtön másolhatunk három A-t. Ha inkább egy A-t közvetlenül kiírunk, utána már négyet másolhatunk egyetlen utasítással. A két felbontás a példakódolóban 70 és 62 bit. A dinamikus programozás minden pozícióból a hátralévő legolcsóbb út költségét számítja ki. Így a pillanatnyi megtakarítás helyett a teljes költségre optimalizál.


### <a id="f36"></a>36. QR – mit jelent véges testben számolni?

A QR-kód legkisebb fekete vagy fehér négyzete a modul. Egyes modulok a jel megtalálásában és helyes tájolásában segítenek, mások adatot vagy hibajavító információt hordoznak. A QR-példában nyolc adatbit egy szimbólumot alkot. Egy szimbólum 256 értéket vehet fel.

**Kezdjük két elemmel.** A 0 és 1 összeadása kettes maradék szerint működik. Két egyes összege nulla. Ez ugyanaz a szabály, mint az XOR. Ha a három adatbit 101, a páros paritásbit nulla. Egy bit átfordulását észrevesszük, de az ellenőrzésből még nem tudjuk, melyik bit változott meg.

Egy testben minden nem nulla elemmel lehet osztani. A 256 szerinti egész maradékosztályokban ez nem teljesül, hiszen $2\cdot128$ maradéka nulla. A QR-kódhoz használt $\mathrm{GF}(256)$ testet másképp építjük fel. Egy bájt nyolc bitjét egy polinom együtthatóiként olvassuk. Az 10000011 így $u^7+u+1$.

**Szorzás lépésenként.** A bitek balra tolása $u$-val szorzás. Ha az eredmény nyolcadfokú lenne, a következő polinommal képezünk maradékot.

$$
p(u)=u^8+u^4+u^3+u^2+1.
$$

A 128 értékhez $u^7$ tartozik. Ennek $u$-szorosa $u^8$, amit a szabály szerint $u^4+u^3+u^2+1$ helyettesít. Visszaolvasva $16+8+4+1=29$. A QR testében tehát a 128 és a 2 szorzata 29.

**MSc-mélyítés.** Az irreducibilis polinom nem bontható két kisebb, pozitív fokú polinom szorzatára az adott test felett. Emiatt minden nem nulla maradékhoz létezik inverz. A választott modulusnál a 2 értékű $\alpha$ elem hatványai mind a 255 nem nulla értéket bejárják. Szorzáskor a kitevőket összeadhatjuk modulo 255. Az összeadás továbbra is bitenkénti XOR.

**Miért kell a maszk?** A kódoló szabályos mintával megfordít egyes adatbiteket, hogy a kép könnyebben felismerhető legyen. A kiválasztott mintát a formátummező jelzi. Ugyanazzal a maszkkal kétszer végzett XOR visszaadja az eredeti adatot. A maszkolás önmagában nem javítja ki a hibákat.


### <a id="f37"></a>37. Reed–Solomon – mitől javítható a hiba?

Az 1-L QR-példában 19 adatbájthoz hét ellenőrző bájt jár. A kódolás polinomot állít elő, amely hét kijelölt helyen nullát vesz fel. A vevő ugyanott kiértékeli a kapott polinomot. A hét eredmény együtt a szindróma. Egy nem nulla eredmény biztosan hibát jelez.

| Ép kód | Három sérült bájt | Négy sérült bájt |
|---|---|---|
| ![Ép QR](abrak/01-12-ep.svg) | ![24 hibás bit](abrak/01-12-harom.svg) | ![4 hibás bit](abrak/01-12-negy.svg) |
| INFORMATIKA | 24 bit, helyreállt | 4 bit, nem állt helyre |

A Hamming-távolság az eltérő pozíciók száma. Itt bájtokat számolunk. Két érvényes kódszó legalább nyolc bájthelyen különbözik. Ha egy vett szó két különböző érvényes szóhoz is legfeljebb három helyre lenne, a két eredeti egymástól legfeljebb hat helyen térne el. Ez lehetetlen, ezért három hiba egyértelműen javítható.

**Törlés** esetén a hibás hely ismert, csak az érték hiányzik. Ha $e$ az ismeretlen helyű hibák, $s$ a törlések száma, a garancia $2e+s\leq7$. Két ismeretlen hiba mellett még három törlés fér bele. A határon túl a dekóder elutasíthatja az üzenetet, de akár egy másik érvényes szóra is javíthatja.

**MSc-mélyítés.** Egy hibánál $S_j=e_1X_1^j$, ahol $X_1$ a helyet kódoló testelem. Így $e_1=S_0$ és $X_1=S_1/S_0$. Több hibánál ilyen sorozatok összegét kapjuk. Az $S_{i+j}$ elemekből épülő Hankel-mátrix az ellenátlóival párhuzamosan állandó. Ebből számítható a hibahelyeket megadó polinom. Az ismert helyek hatványaiból képzett Vandermonde-mátrix különböző helyeknél invertálható, így a hibaértékeket már lineáris egyenletrendszer adja.


### <a id="f38"></a>38. Önálló feladatok – tizenkét rövid eset

Előbb nevezd meg a kérdésben szereplő mennyiséget és annak egységét. A számolás után egy mondatban fogalmazd meg, mit állíthatsz az eredményből. A következő oldalon azonos számozással találod a megoldásokat.

**1. Fizika.** Egy ideális memória egyenletes eloszlású bitjét 300 K helyett 450 K-en töröljük. Milyen arányban változik a minimális hőleadás, ha minden más feltétel azonos?

**2. DNS.** Egy kötőhely adott pozíciójában mindig G szerepel. A háttérben a G aránya $1/8$. Mennyi a hely megkülönböztető információja? Hogyan lehet az eredmény nagyobb két bitnél?

**3. Idegrendszer.** Két 200 ms-os válaszban egyaránt négy impulzus van. Az elsőben mind a négy az első 50 ms-ban érkezik, a másodikban mind a négy az utolsó 50 ms-ban. Melyik statisztika választja szét a két választ?

**4. Nyelvi modell.** A helyes token becsült valószínűsége 0,125-ről 0,5-re nő. Hány bittel csökken az adott token logaritmikus vesztesége?

**5. Kvantumbit.** A bemenet $(|0\rangle-|1\rangle)/\sqrt2$. Mekkora az 1 esélye közvetlen méréskor, illetve egy Hadamard-kapu után?

**6. Fekete lyuk.** Egy nem forgó, töltetlen fekete lyuk tömege a felére csökken. Hogyan változik a horizont területe és a Hawking-hőmérséklet?

**7. CT.** Egy szinguláris érték 0,04. A hozzá tartozó mért koordináta hibája 0,012. Mekkora hibát ad a szűretlen inverz?

**8. JPEG.** Egy 8×8-as blokk minden pixelének értéke 138. Mennyi a DC-érték a 128 kivonása után? Hány nem nulla AC-érték lesz?

**9. MP3.** Egy 48 kHz-es jelből 1024 mintát választunk. Mennyi az ablak időtartama és a DFT rácstávolsága?

**10. Videó.** Két kódolási mód $(D,R)$ értékei $(80,30)$ és $(50,45)$. Melyik kedvezőbb, ha $\lambda=3$?

**11. ZIP.** Az eddigi kimenet AB. Mi lesz az eredmény a $(6,2)$ másolás után?

**12. QR.** Az 1-L blokkban három ismeretlen helyű hiba és két ismert törlés van. Garantált-e a javítás? Mi változik, ha az egyik ismeretlen hiba helyét megtudjuk?


### <a id="f39"></a>39. Megoldások és ellenőrző gondolatmenetek

**1. Fizika.** A korlát $k_{\rm B}T\ln2$. A két érték hányadosa $450/300=1{,}5$. A termodinamikai alsó határ 50%-kal nő. Egy tényleges eszköz fogyasztásának aránya ebből még nem következik.

**2. DNS.** A mindig G-t adó eloszlás relatív entrópiája $\log_2(1/(1/8))=3$ bit. A kétbites maximum a négy kimenetel Shannon-entrópiájára vonatkozik. A ritka háttéreseményhez viszonyított divergencia más mennyiség.

**3. Idegrendszer.** Mindkettő $4/0{,}2=20$ esemény másodpercenként. Az első 50 ms impulzusszáma viszont 4, illetve 0. Az időzítés már ezzel az egyszerű összegzéssel használható, ha a kezdőpont ismert.

**4. Nyelvi modell.** Az első költség $-\log_2(1/8)=3$, a második $-\log_2(1/2)=1$ bit. A csökkenés 2 bit. Ez egyetlen tokenre kapott eredmény, az egész tesztkészlet átlagához a többi token is kell.

**5. Kvantumbit.** Az 1 amplitúdójának abszolút négyzete kezdetben $1/2$. A Hadamard-kapu után a két komponens az első helyen kioltja, a másodikon erősíti egymást. A kimenet $|1\rangle$, az esély 1.

**6. Fekete lyuk.** A sugár feleződik, a terület és a horizontentrópia negyedére csökken. A hőmérséklet kétszeresére nő, mert fordítottan arányos a tömeggel.

**7. CT.** A visszaállításkor a hibát is osztjuk a szinguláris értékkel. Az eredmény $0{,}012/0{,}04=0{,}3$. A hiba 25-szörösére erősödött.

**8. JPEG.** Az eltolt átlag 10, így $F_{00}=80$. A konstans képre valamennyi nem állandó báziskép merőleges, ezért mind a 63 AC-együttható nulla.

**9. MP3.** Az időtartam $1024/48\,000\approx21{,}33$ ms. A rácstávolság $48\,000/1024=46{,}875$ Hz. A két érték másodpercben és hertzben egymás reciproka.

**10. Videó.** A költségek $80+3\cdot30=170$ és $50+3\cdot45=185$. Az első előnyösebb. A két költség $\lambda=2$ mellett egyezne meg.

**11. ZIP.** Az eredmény ABABABAB. Minden kiírt betű két lépéssel később már másolható, ezért a forrás és a cél átfedhet.

**12. QR.** Először $2\cdot3+2=8$, ami meghaladja a hetet. Ha a lokalizált hibát törlésként kezeljük, két ismeretlen hiba és három törlés marad. A költség $2\cdot2+3=7$, így a garancia helyreáll.


### <a id="f40"></a>40. Fogalommutató · ablakolás – eseményhorizont

A hivatkozások a magyarázat oldalszámára mutatnak. A két oszlopot fentről lefelé olvasd.

| Fogalom | Oldal | Fogalom | Oldal |
|---|---:|---|---:|
| ablakolás | [15](#f15) | cikkcakkos bejárás | [32](#f32) |
| AC-együttható | [32](#f32) | Cramér–Rao-korlát | [13](#f13) |
| adat | [2](#f2) | CRC | [35](#f35) |
| adatfeldolgozási egyenlőtlenség | [6](#f6) | CT | [29](#f29) |
| AdS/CFT | [28](#f28) | csatornakapacitás | [6](#f6) |
| akciós potenciál | [20](#f20) | csúszóablak | [35](#f35) |
| aliasing | [14](#f14) | DC-együttható | [32](#f32) |
| amplitúdó | [24](#f24) | DCT | [32](#f32) |
| autoregresszió | [22](#f22) | decibel | [14](#f14) |
| axon | [20](#f20) | DEFLATE | [35](#f35) |
| B-kép | [34](#f34) | dekódolás | [21](#f21) |
| bájt | [2](#f2) | dekoherencia | [26](#f26) |
| Bayes-tétel | [4](#f4) | derivált | [13](#f13) |
| bázis | [10](#f10) | determináns | [11](#f11) |
| bázis | [18](#f18) | DFT | [15](#f15) |
| beágyazás | [22](#f22) | dimenzió | [10](#f10) |
| Bekenstein–Hawking-entrópia | [27](#f27) | dinamikus programozás | [35](#f35) |
| Bell-pár | [25](#f25) | DNS | [18](#f18) |
| bináris entrópia | [5](#f5) | döntési küszöb | [4](#f4) |
| bit | [2](#f2) | EEG | [21](#f21) |
| bittartalék | [33](#f33) | eloszlás | [3](#f3) |
| bizonyítékgyűjtés | [21](#f21) | elővisszhang | [33](#f33) |
| Bloch-gömb | [24](#f24) | entrópiakódolás | [31](#f31) |
| Bogoljubov-transzformáció | [27](#f27) | entrópiaráta | [8](#f8) |
| Boltzmann-állandó | [16](#f16) | entrópiatermelés | [17](#f17) |
| Born-szabály | [24](#f24) | esélyhányados | [4](#f4) |
| CABAC | [34](#f34) | esemény | [3](#f3) |
| CAVLC | [34](#f34) | eseményhorizont | [27](#f27) |



### <a id="f41"></a>41. Fogalommutató · fázis – likelihood

A hivatkozások a magyarázat oldalszámára mutatnak. A két oszlopot fentről lefelé olvasd.

| Fogalom | Oldal | Fogalom | Oldal |
|---|---:|---|---:|
| fázis | [15](#f15) | időállandó | [20](#f20) |
| feltételes entrópia | [6](#f6) | információs paradoxon | [28](#f28) |
| feltételes valószínűség | [3](#f3) | integrál | [13](#f13) |
| FFT | [15](#f15) | irreducibilitás | [36](#f36) |
| Fisher-információ | [13](#f13) | JPEG | [32](#f32) |
| fMRI | [21](#f21) | kanonikus kód | [31](#f31) |
| foglaltság | [19](#f19) | keresztentrópia | [7](#f7) |
| Fourier-szelettétel | [29](#f29) | kisülési ráta | [20](#f20) |
| Fourier-transzformáció | [15](#f15) | KL-divergencia | [7](#f7) |
| függetlenség | [3](#f3) | klónozhatatlanság | [26](#f26) |
| gén | [18](#f18) | kódolás | [2](#f2) |
| GF(256) | [36](#f36) | komplex szám | [15](#f15) |
| Gibbs-eloszlás | [16](#f16) | koncentrációgradiens | [19](#f19) |
| gradiens | [13](#f13) | kondíciószám | [30](#f30) |
| gradiensmódszer | [23](#f23) | korreláció | [9](#f9) |
| H.264 | [34](#f34) | kovariancia | [9](#f9) |
| Hadamard-kapu | [24](#f24) | kovarianciamátrix | [12](#f12) |
| Hamming-távolság | [37](#f37) | kölcsönös információ | [6](#f6) |
| hangolási görbe | [21](#f21) | kötési szabadenergia | [19](#f19) |
| Hankel-mátrix | [37](#f37) | kötőhely | [19](#f19) |
| Hawking-sugárzás | [27](#f27) | Kraft-egyenlőtlenség | [31](#f31) |
| hibajavítás | [37](#f37) | KV-gyorsítótár | [22](#f22) |
| hisztogram | [8](#f8) | kvantálás | [14](#f14) |
| Holevo-korlát | [25](#f25) | kvantumbit | [24](#f24) |
| holografikus elv | [28](#f28) | Lagrange-szorzó | [13](#f13) |
| hőtartály | [16](#f16) | láncszabály | [6](#f6) |
| Huffman-kód | [31](#f31) | Landauer-elv | [17](#f17) |
| I-kép | [34](#f34) | likelihood | [4](#f4) |



### <a id="f42"></a>42. Fogalommutató · lineáris függetlenség – relatív entrópia

A hivatkozások a magyarázat oldalszámára mutatnak. A két oszlopot fentről lefelé olvasd.

| Fogalom | Oldal | Fogalom | Oldal |
|---|---:|---|---:|
| lineáris függetlenség | [11](#f11) | nulltér | [11](#f11) |
| literál | [35](#f35) | Nyquist-frekvencia | [14](#f14) |
| logaritmus | [2](#f2) | ortogonalitás | [10](#f10) |
| logikai kvantumbit | [26](#f26) | önfigyelem | [22](#f22) |
| logit | [23](#f23) | öninformáció | [5](#f5) |
| LZ77 | [35](#f35) | összefonódás | [25](#f25) |
| makroállapot | [16](#f16) | P-kép | [34](#f34) |
| Markov-lánc | [8](#f8) | Page-görbe | [28](#f28) |
| maszk | [36](#f36) | paritás | [36](#f36) |
| maszkolás | [33](#f33) | Parseval-azonosság | [32](#f32) |
| mátrix | [11](#f11) | peremeloszlás | [3](#f3) |
| mátrixinverz | [11](#f11) | perplexitás | [7](#f7) |
| Maxwell démona | [17](#f17) | Poisson-eloszlás | [9](#f9) |
| MDCT | [33](#f33) | polinom | [36](#f36) |
| membránpotenciál | [20](#f20) | populációs kód | [21](#f21) |
| mikroállapot | [16](#f16) | poszterior | [4](#f4) |
| mintavétel | [14](#f14) | pozitív szemidefinit mátrix | [12](#f12) |
| modul | [36](#f36) | prefixkód | [31](#f31) |
| motívum | [18](#f18) | prior | [4](#f4) |
| mozgásbecslés | [34](#f34) | projekció | [29](#f29) |
| mozgáskompenzáció | [34](#f34) | PSNR | [14](#f14) |
| MP3 | [33](#f33) | pszeudoinverz | [30](#f30) |
| MSE | [14](#f14) | pszichoakusztika | [33](#f33) |
| nat | [2](#f2) | QR-kód | [36](#f36) |
| neurális hálózat | [23](#f23) | Radon-transzformáció | [29](#f29) |
| neuron | [20](#f20) | rang | [11](#f11) |
| norma | [10](#f10) | Reed–Solomon-kód | [37](#f37) |
| normális eloszlás | [9](#f9) | relatív entrópia | [7](#f7) |



### <a id="f43"></a>43. Fogalommutató · relaxáció – ZIP

A hivatkozások a magyarázat oldalszámára mutatnak. A két oszlopot fentről lefelé olvasd.

| Fogalom | Oldal | Fogalom | Oldal |
|---|---:|---|---:|
| relaxáció | [26](#f26) | szórás | [9](#f9) |
| ReLU | [23](#f23) | sztochasztikus folyamat | [8](#f8) |
| részleges nyom | [25](#f25) | TDAC | [33](#f33) |
| reziduális kapcsolat | [23](#f23) | telítés | [19](#f19) |
| SAD | [34](#f34) | tenzorszorzat | [25](#f25) |
| sajátérték | [12](#f12) | Tikhonov-regularizáció | [30](#f30) |
| sajátvektor | [12](#f12) | token | [22](#f22) |
| Schwarzschild-sugár | [27](#f27) | torzítás | [30](#f30) |
| Shannon-entrópia | [5](#f5) | törlés | [37](#f37) |
| skalárszorzat | [10](#f10) | Transformer | [22](#f22) |
| softmax | [22](#f22) | transzkripció | [18](#f18) |
| spektrális felbontás | [12](#f12) | transzkripciós faktor | [18](#f18) |
| spektrum | [15](#f15) | transzponált | [11](#f11) |
| stabilizátor | [26](#f26) | tűzfalérv | [28](#f28) |
| stacionaritás | [8](#f8) | unitér mátrix | [24](#f24) |
| Steane-kód | [26](#f26) | valószínűségi változó | [3](#f3) |
| súly | [23](#f23) | Vandermonde-mátrix | [37](#f37) |
| sűrűségfüggvény | [9](#f9) | várható érték | [5](#f5) |
| sűrűségmátrix | [25](#f25) | variancia | [9](#f9) |
| SVD | [30](#f30) | véges test | [36](#f36) |
| szabadenergia | [16](#f16) | vektor | [10](#f10) |
| szekvencialogó | [18](#f18) | veszteségfüggvény | [23](#f23) |
| szigetformula | [28](#f28) | vetület | [10](#f10) |
| Szilárd-motor | [17](#f17) | visszacsatolás | [17](#f17) |
| szimbólum | [2](#f2) | visszavetítés | [29](#f29) |
| szinapszis | [20](#f20) | von Neumann-entrópia | [25](#f25) |
| szindróma | [26](#f26) | XOR | [23](#f23) |
| szinguláris érték | [30](#f30) | ZIP | [35](#f35) |



