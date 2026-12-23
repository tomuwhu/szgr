# II.5. Folyamatok, szálak, CPU-ütemezés és erőforrás-allokáció

### II.5.1. Mit futtat a számítógép?

Egy tantermi gépen a böngésző PDF-et tölt le, a szerkesztőben gépelünk, a háttérben pedig egy program megszámolja a fájlokat. A háttértáron közben változatlanul ott van az [I.4-05. részben](04-kiegészítő-anyagok/04-05-c-nyelv.md) elkészített fájlszámláló. Ha kétszer indítjuk el, hány programunk és hány futó példányunk van?

A **program** utasítások és adatok véges leírása. A **folyamat** (process, processzus) a végrehajtáshoz létrehozott környezet. A **szál** (thread, fonál) ezen belül egy önálló végrehajtási út. Egy programfájlból két indítással két külön folyamatot kaphatunk, mindegyikben saját kezdeti szállal.

```text
fajlszam.exe
    ├── A folyamat (PID 4120) · minta txt
    │   └── A₁ szál · könyvtárbejárás
    └── B folyamat (PID 5384) · minta svg
        └── B₁ szál · könyvtárbejárás
```

A két példabeli folyamatazonosítót a szemléltetéshez választottuk. A két számláló neve a forrásban egyaránt `db`, az értékük mégis egymástól függetlenül változik. Az egyik példány a szövegfájlokat, a másik a vektorgrafikus képeket számolja.

A fejezetben két döntésre keresünk választ. **Ki kapja meg a következő időszakra a processzort?** És **ki kaphat meg egy erőforrást úgy, hogy később a többi munka is befejeződhessen?** A processzort rendszeresen vissza lehet venni. Egy félig elvégzett nyomtatásnál vagy lefoglalt adatbázisrekordnál más megoldásra lehet szükség.

[Interaktív labor](10-labor.html) · [II.4. Fájlrendszerek](09-fajlrendszerek.md) · [Tartalomjegyzék](jegyzet.md)

### II.5.2. A folyamat létrehozása és nyilvántartása

Egy parancs indításakor a rendszer azonosítja a futtatható állományt, létrehozza vagy előkészíti a végrehajtási környezetet, beállítja a program memóriaképét és az argumentumokat. A kezdeti szál ezután ütemezhetővé válik.

A tankönyvi **folyamatleíró blokk** (PCB) és **szálleíró blokk** (TCB) a rendszer által nyilvántartott adatok rendszerezésére szolgál. Az egyes operációs rendszerek ezeket több összekapcsolt adatszerkezetben is tárolhatják.

| Adat | Miért kell megőrizni? |
|---|---|
| PID, folyamatkapcsolatok | azonosítás és a létrehozóhoz fűződő kapcsolat |
| Címtér leírása | a helyes memórialeképezések kiválasztása |
| Megnyitott objektumok | fájlok, csatornák és más erőforrások elérése |
| Biztonsági környezet | a megengedett műveletek ellenőrzése |
| Szálankénti regiszterállapot | folytatás a félretett utasítássorban |
| Ütemezési adatok | állapot, prioritás, elszámolt CPU-idő |

**Két indítási modell.** Windows alatt a `CreateProcess` új folyamatot és elsődleges szálat hoz létre. Unix-szerű rendszereken gyakori megoldás, hogy a `fork` gyermekfolyamatot hoz létre, majd a gyermek az `exec` függvénycsalád valamelyik tagjával új programképet tölt be. Sikeres `exec` után az új program fut tovább ugyanabban a folyamatban.

**Befejezés.** A program kilépési állapotot adhat vissza. A szülő ezt átveheti, így megkülönböztetheti a sikeres nulla találatot a sikertelen könyvtárbejárástól. Egy befejezett Unix-gyermekről az állapot átvételéig maradhat nyilvántartási bejegyzés. Az ilyen zombifolyamat már nem végez számítást.

### II.5.3. Életciklus és állapotátmenetek

A következő modellben egyetlen végrehajtási szálat követünk. Egyszálú folyamatnál az állapotok a folyamat viselkedését is jól leírják. Többszálú folyamatban az egyik szál várakozhat, miközben a másik fut.

![A szál az adat megérkezése után újra futásra kész, de még nem kapott processzort.](10-states.png)

| Kiindulás | Esemény | Következő állapot |
|---|---|---|
| Új | a rendszer befogadja | futásra kész |
| Futásra kész | az ütemező kiválasztja | fut |
| Fut | lejár az időszelet, másik szál következik | futásra kész |
| Fut | a szál blokkoló műveletet kér | várakozik |
| Várakozik | megérkezik a szükséges adat | futásra kész |
| Fut | véget ér a végrehajtás | befejeződött |

**1. kísérlet.** Az [állapotgépben](10-labor.html#life) válaszd a Befogadás, CPU-t kap, Blokkoló olvasás lépéseket. Most a CPU-t kap gomb inaktív. A szálnak előbb az adatra van szüksége. Az adat megérkezése után ismét választhatóvá válik, de az ütemező másik kész szál mellett is dönthet.

**Miért számít a különbség?** Ha egy program futásra készen áll sorban, több processzoridő segíthet. Ha hálózati válaszra vár, ugyanaz a beavatkozás alig változtat a befejezési időn. Visszatérhetünk a [rendszerhívási laborhoz](07-labor.html#call), ahol a háttértárra váró A helyett B kapja meg a magot.

### II.5.4. Mit osztanak meg a szálak?

Egy képfeldolgozó program négy szála ugyanazon kép négy különböző sávját szűri. A kép tárolására elég lehet egyetlen közös bemeneti tömb. A négy szál különböző helyen jár a ciklusban, ezért saját sorindexre és végrehajtási állapotra van szüksége.

| Többnyire közös a folyamaton belül | Szálanként külön nyilvántartott |
|---|---|
| programkód és globális adatok | utasításszámláló |
| dinamikusan foglalt memória | regiszterállapot |
| megnyitott fájlokhoz tartozó hivatkozások | végrehajtási verem |
| virtuális címtér | ütemezési állapot, szálazonosító |

A saját verem a függvényhívások helyi adatait tárolja. Ugyanabban a címtérben azonban egy másik szál is hozzáférhet egy még élő helyi változóhoz, ha megkapta annak címét. A verem elkülönítése ezért önmagában nem hozzáférés-védelem.

**Egy kép négy sávban.** Legyen a kép 1200 sor magas. A szálak a 0–299, 300–599, 600–899 és 900–1199 sorszámú kimeneti sorokat írják. Egy háromszor hármas szűrőnek a határon a szomszédos sávból is kell bemeneti adat. Ha külön változatlan bemenet és külön kimenet van, a szálak közösen olvashatják a határsorokat, miközben más-más kimeneti részt írnak.

Ha az eredeti képre írnánk vissza az eredményeket, egy szál már módosított szomszédot is olvashatna. A művelet helyessége ekkor a végrehajtás sorrendjétől függhet.

[Microsoft – folyamatok és szálak](https://learn.microsoft.com/en-us/windows/win32/procthread/about-processes-and-threads)

### II.5.5. Versenyhelyzet – amikor két növelésből egy marad

Két szál két külön könyvtárban talál egy-egy fájlt. A közös számláló értéke kezdetben 7. A növelést most három külön műveletre bontjuk: olvasás, helyi növelés, visszaírás.

| Lépés | A saját értéke | B saját értéke | Közös érték |
|---|---:|---:|---:|
| A olvas | 7 | – | 7 |
| B olvas | 7 | 7 | 7 |
| A növel | 8 | 7 | 7 |
| B növel | 8 | 8 | 7 |
| A visszaír | 8 | 8 | 8 |
| B visszaír | 8 | 8 | 8 |

A második írás ugyanazt a nyolcat rögzíti, pedig az eredménynek kilencnek kellene lennie. Az ilyen elveszett módosítás egyetlen processzormagon is előfordulhat, ha a szálváltás az olvasás és az írás közé esik.

**2. kísérlet.** A [számlálólaborban](10-labor.html#race) indítsd el a váltakozó próbát. Kapcsold be a kölcsönös kizárást, majd ismételd meg a próbát. A második szál csak akkor olvashat, amikor az első már befejezte a teljes módosítást. Próbáld ki kézzel az A, A, A, B, B, B sorrendet is.

**Miért kevés az írást védeni?** A táblázat utolsó két sora már egymás után történik. A hiba oka a két korábbi, azonos értéket olvasó művelet. A teljes kritikus szakaszt kell védenünk, vagy atomi növelést használunk.

A labor külön-külön oszthatatlan lépéseket modellez. C-ben egy közös, nem atomi változó szinkronizálatlan, ütköző elérése adatsértő versengést okozhat, amelynek viselkedése nem definiált. A táblázat lehetséges gépi eseménysor, nem a C nyelv összes lehetséges eredményének felsorolása.

### II.5.6. Az ütemező és a környezetváltás

Az **ütemező** a futásra kész végrehajtási egységek közül választ. A döntés végrehajtásakor a rendszer elmenti a félretett szál folytatásához szükséges adatokat, majd visszaállítja a kiválasztott szál környezetét. Ezt nevezzük környezetváltásnak.

**Három döntési időtáv.** A hosszú távú befogadási szabály határozhatja meg, hány kötegelt feladat indulhat. Középtávon a rendszer terhelés vagy memóriahiány miatt felfüggeszthet munkákat. Rövid távon arról dönt, ki használja a felszabaduló magot. Ez tankönyvi felosztás, a tényleges rendszerekben a feladatok szervezése eltérhet.

**Nem kiszorításos ütemezésnél** az elindított CPU-szakasz a befejezésig, várakozásig vagy önkéntes átadásig haladhat. **Kiszorításos ütemezésnél** a rendszer a még futásra képes szálat is félreteheti, például egy sürgősebb munka érkezésekor.

A váltás közvetlen költsége a mentés, a választás és a visszaállítás ideje. További költség lehet, hogy a következő szál adatai hiányoznak a gyorsítótárból.

**Számítás.** Minden teljes $q$ időegységnyi hasznos futást $s$ időegység váltás követ. Tartós terhelésnél a hasznos idő közelítő aránya

$$U=\frac{q}{q+s}.$$

Ha $q=4$ ms és $s=0{,}1$ ms, akkor $U\approx97{,}6\%$. Ha $q=0{,}4$ ms, ugyanez az arány 80%. Ezek szemléltető paraméterek. A laborban először elhanyagoljuk a váltási időt, hogy a választási szabályokat közvetlenül hasonlíthassuk össze.

### II.5.7. Mit mérünk az idődiagramon?

A következő példákban egyetlen mag dolgozik. Négy egyszálú feladat érkezik különböző időpontokban. Feladatonként egyetlen CPU-szakaszt feltételezünk, eszközvárakozás nélkül. A kisebb prioritásszám erősebb prioritást jelent.

| Feladat | Érkezés $a$ | CPU-igény $b$ | Prioritás |
|---|---:|---:|---:|
| A | 0 | 7 | 3 |
| B | 2 | 4 | 1 |
| C | 4 | 1 | 2 |
| D | 5 | 4 | 2 |

Legyen $s$ az első indulás, $f$ a befejezés időpontja. A válaszidőt itt az első CPU-hoz jutásig mérjük. Egy felhasználói alkalmazásban a látható válaszra ennél tovább is várhatunk.

$$R=s-a,\qquad T=f-a,\qquad W=T-b.$$

| Jel | Jelentés | Kérdés |
|---|---|---|
| $R$ | első válasz ideje | mennyit várt az első indulásra? |
| $T$ | átfutási idő | mennyi idő telt el érkezéstől befejezésig? |
| $W$ | kész állapotú várakozás | mennyi ideig állt összesen sorban? |

Ha B a 2. időpontban érkezik, rögtön elindul, de csak a 9. időpontban fejeződik be, akkor $R=0$, $T=7$ és $W=7-4=3$. A nulla válaszidő mellett is maradhat jelentős várakozás a későbbi szakaszok között.

**A képlet határa.** Ha az átfutásból két egység eszközvárakozás, ezt külön le kell vonni a kész állapotban töltött idő meghatározásához. Az egyszerű $W=T-b$ képlet csak a fenti modellben használható közvetlenül.

[3. kísérlet – az öt ütemező](10-labor.html#cpu) · [OSTEP – CPU-ütemezés](https://pages.cs.wisc.edu/~remzi/OSTEP/cpu-sched.pdf)

### II.5.8. Érkezési sorrend és a legrövidebb munka

**FCFS – First Come, First Served.** A kész sor elejéről vesszük ki a legrégebben érkezett feladatot. A példában A indul. Mire a 7. időpontban befejezi a számítást, a többi három feladat már megérkezett.

```text
0        7      11  12       16
|   A    |   B   | C |    D    |
```

A szakaszhatárok adják meg a pontos időket. Az A, B, C és D várakozása rendre 0, 5, 7 és 7. Az átlag $(0+5+7+7)/4=4{,}75$. A mindössze egy időegységet igénylő C hétszer annyit vár, mint amennyit számol.

**SJF – Shortest Job First.** Minden választáskor a már elérhető munkák közül a legrövidebb következő CPU-szakaszt választjuk. A futó feladatot ebben a változatban nem szakítjuk félbe.

```text
0        7   8       12       16
|   A    | C |    B    |   D    |
```

A 7. időpontban C következik. Utána B és D azonos hosszúságú, ezért a korábban érkezett B nyer. A várakozások név szerinti sorrendben 0, 6, 3 és 7, az átlag 4. A javulás mellett B egy egységgel többet vár.

**Miért segíthet a rövid munka előrevétele?** Ha két feladat egyszerre áll készen, hosszuk $x<y$, akkor előbb a rövidet futtatva a második $x$ ideig vár. Fordítva $y$ volna a várakozás. A két munka végső befejezési időpontja azonos marad.

A valódi rendszer általában nem ismeri előre a következő CPU-szakasz hosszát. Korábbi mérésekből becsülhet, az elhibázott becslés azonban módosítja a sorrendet.

### II.5.9. Megszakítható legrövidebb idő és prioritások

**SRTF – Shortest Remaining Time First.** A döntéshez az eredeti futásigény helyett a még szükséges CPU-időt figyeljük. Egy új érkezés a pillanatnyilag futó munkát is kiszoríthatja.

| Idő | Döntés |
|---:|---|
| 0 | A elindul, még hét egység kell neki. |
| 2 | A-nak öt maradt, B-nek négy kell. B veszi át a CPU-t. |
| 4 | B-nek kettő maradt, C egyetlen egységet kér. C indul. |
| 5 | C kész, D megérkezik. B két egysége a legkevesebb. |
| 7 | D négy egysége rövidebb A hátralévő öt egységénél. |
| 11 | A egyedül marad, és a 16. időpontban befejeződik. |

Az A végül kilenc egységet vár, B egyet, C nullát, D kettőt. Az átlag három. Ez a legkisebb átlag a mintában, ugyanakkor A várakozása hosszabb, mint bármelyik feladaté az FCFS esetén.

**Prioritásos ütemezés.** A labor nem kiszorításos prioritási szabályt kínál. A 7. időpontban B prioritása 1, így megelőzi a rövidebb C-t. A két 2-es prioritású munka közül C érkezett korábban. Most az FCFS sorrendjét kapjuk.

**Kísérlet.** Állítsd D prioritását 1-re. B után D következik, C csak a 15. időpontban indul. A várakozása $15-4=11$. A prioritás az alkalmazás fontosságát is kifejezheti, miközben az átlagos válaszidő romlik.

Ha mindig újabb magas prioritású feladatok érkeznek, egy alacsonyabb rangú feladat korlátlan ideig várhat. Ez a **kiéheztetés**. Az öregítés során a várakozással fokozatosan javítjuk egy feladat rangját.

### II.5.10. Round Robin – időosztás körkörös sorral

A Round Robin (RR) az [I.4-04. részben](04-kiegészítő-anyagok/04-04-adatszerkezetek.md) látott sorra épít. Az első kész feladat legfeljebb egy kvantumig fut. Ha marad munkája, a sor végére kerül. A példában a kvantum két időegység. A határon újonnan érkezők a visszaálló feladat elé kerülnek.

![Két időegységes Round Robin ütemezés idődiagrammal és a négy feladat kiszámított mutatóival.](10-panel.png)

**Az első négy döntés.** A 0–2 szakaszban A fut. A 2. időpontban B érkezik, így a sor B, A. A 4. időpontig B fut, majd C érkezése és B visszasorolása után A, C, B a sorrend. D az 5. időpontban csatlakozik. A 6. időpontban C, B, D, A várakozik. C egyetlen egység után kész, így B már a 7. időpontban folytathatja.

A 2 egység felső határ. Ha egy munka korábban befejeződik, a maradék időt nem kell üresen hagyni.

**Számold ki D mutatóit.** D az 5. időpontban érkezik, a 9. időpontban indul, a 15. időpontban fejeződik be. Az első válaszra négy, a teljes eredményre tíz időegységet vár. Négy egységnyi tényleges számítást végez, ezért a kész sorban összesen hat időegységet tölt.

**Próba.** A [laborban](10-labor.html#cpu) állíts be 8-as kvantumot. Minden munka belefér az első időszeletébe. Az eredmény ezen az adatsoron megegyezik az FCFS ütemezésével.

### II.5.11. Az ütemezők összehasonlítása

Minden sorban ugyanazokat az érkezési időket és futásigényeket használjuk. Az átlagokat a négy feladatra számoljuk. Két különböző feladat közvetlen egymásutánját számítjuk váltásnak. Az első indítást és az üresjáratot kihagyjuk.

| Szabály | Várakozás | Átfutás | Első válasz | Váltás |
|---|---:|---:|---:|---:|
| FCFS | 4,75 | 8,75 | 4,75 | 3 |
| SJF | 4 | 8 | 4 | 3 |
| SRTF | 3 | 7 | 0,5 | 5 |
| Prioritás | 4,75 | 8,75 | 4,75 | 3 |
| RR, q = 1 | 5,5 | 9,5 | 0,75 | 14 |
| RR, q = 2 | 5 | 9 | 1,5 | 8 |
| RR, q = 4 | 4,5 | 8,5 | 3,25 | 4 |

**Belső ellenőrzés.** Átlagosan négy időegységnyi CPU-munka jut egy feladatra. Az átfutási idő oszlop minden sorban pontosan néggyel nagyobb a várakozási időnél. Az utolsó befejezés mindegyik esetben 16. Az átbocsátóképesség ezért $4/16=0{,}25$ feladat időegységenként.

Ha a váltásokat utólag egyenként 0,1 egységgel terheljük, a rögzített RR diagramhoz egyes kvantumnál 1,4, négyesnél 0,4 egység többlet tartozik. Egy pontos újraszimulálásban a váltás alatt új feladat is érkezhet, ezért maga a sorrend is változhat.

**Önálló mérés.** A kezdőadatok visszaállítása után módosítsd A érkezését 8-ra. Most a legelső érkezés B lesz a 2. időpontban. Az első két cellában üresjáratot kell látnod. Ez az idő egyik feladat várakozásába sem számít bele.

### II.5.12. Többmagos gépek és valós ütemezők

Egy magon a szálak felváltva haladhatnak. Több magon egy időben több utasítássor is végrehajtható. A két lehetőség közötti különbség különösen akkor számít, amikor sok számítás és kevés eszközvárakozás van.

Legyen egy feladat futásideje egy magon 100 másodperc. Az előkészítés és az összesítés együtt 20 másodpercig tart, a köztes 80 másodperc tökéletesen szétosztható. Négy azonos teljesítményű magon ideális esetben $20+80/4=40$ másodpercet kapunk. A gyorsulás 2,5-szeres.

Ha a párhuzamosítható rész aránya $p$, a magok száma $k$, Amdahl egyszerű modellje szerint

$$S(k)=\frac{1}{(1-p)+p/k}.$$

A példában tetszőlegesen sok maggal is legfeljebb ötszörös a gyorsulás. A valódi eredményt az adatmozgatás, a szinkronizáció és a terhelés egyenetlensége is csökkentheti.

**Terheléselosztás.** Egy szálat át lehet helyezni egy kevésbé terhelt magra. A korábbi mag gyorsítótárában maradt adatok miatt az áthelyezésnek lehet költsége. A CPU-affinitás azt korlátozhatja, mely logikai processzorokon futhat egy szál.

**Valós példa.** A Linux EEVDF ütemezési elve nyilvántartja, hogy egy feladat az arányos részesedéséhez képest mennyi CPU-időt kapott. A választásra jogosultak közül a legkorábbi virtuális határidejűt részesíti előnyben. A virtuális határidő belső ütemezési adat. Nem azonos a [II.1. fejezetben](06-operacios-rendszerek.md) látott érzékelő fizikai határidejével.

[Linux kernel – EEVDF](https://docs.kernel.org/scheduler/sched-eevdf.html)

### II.5.13. Erőforrások allokálása – mennyiségek és szabályok

Az **allokáció** során a rendszer erőforrást rendel egy folyamathoz vagy feladatcsoporthoz. A felhasználás befejezésekor az újrahasználható erőforrás visszakerülhet a szabad készletbe. A kiosztás egységét az erőforrás tulajdonságai határozzák meg.

| Erőforrás | Egység | Tipikus döntés |
|---|---|---|
| CPU | idő, mag | ki fusson a következő szakaszban? |
| Fizikai memória | lapkeret | mely lap maradjon a RAM-ban? |
| Háttértár | blokk vagy bájt | elfér-e az új állomány a kvótában? |
| Kizárólagos eszköz | példány | ki használhatja most a szkennert? |
| Hálózat | adatátviteli sebesség | hogyan osszuk meg a kapacitást? |

**Megosztás, korlát és foglalás.** Két folyamathoz 1 és 3 súlyt rendelünk. Ha csak ez a két munka verseng egy teljes magért, és mindkettő folyamatosan tudna futni, az ideális arányos megosztás 100 ms-ból 25 és 75 ms. Ha a második munka nem kér időt, az első a teljes magot használhatja, amennyiben nincs külön felső korlát.

Egy 25 ms-os keret minden 100 ms-ban ezzel szemben felső korlátot szabhat. A garantált minimális kapacitáshoz foglalási mechanizmus és elegendő tényleges erőforrás is szükséges.

**Linux-példa.** A cgroup v2 vezérlői folyamatcsoportoknak adhatnak relatív CPU-súlyt (`cpu.weight`) vagy időszakonkénti CPU-keretet (`cpu.max`). A memória szabályozásához külön vezérlők tartoznak. Egyetlen „prioritás” értékből nem olvasható ki minden erőforrás kiosztása.

[Linux kernel – cgroup v2](https://docs.kernel.org/admin-guide/cgroup-v2.html)

### II.5.14. A bankáralgoritmus – miből áll egy biztonságos állapot?

Három folyamat kétféle újrahasználható erőforrást kér. X-ből és Y-ból egyaránt három példány van. Minden folyamat előre megadja a legnagyobb egyidejű igényét. Feltesszük, hogy ha a teljes hátralévő igényt megkapja, véges időn belül befejeződik és mindent visszaad.

| Folyamat | Maximum | Kiosztva | Hátralévő igény |
|---|---|---|---|
| A | (2, 1) | (1, 0) | (1, 1) |
| B | (2, 1) | (1, 1) | (1, 0) |
| C | (2, 2) | (0, 1) | (2, 1) |

A párokban előbb X, majd Y darabszáma szerepel. A hátralévő igény soronként a maximum és a kiosztás különbsége. A szabad készletet a teljes kapacitásból számítjuk.

$$\mathrm{Free}=(3,3)-(1,0)-(1,1)-(0,1)=(1,1).$$

Egy állapot **biztonságos**, ha találunk legalább egy olyan sorrendet, amelyben a folyamatok a legnagyobb bejelentett igényükkel számolva is sorra befejezhetők.

1. Indítsunk egy próbaszámítást a szabad készlettel.
2. Válasszunk olyan még be nem fejezett folyamatot, amelynek hátralévő igénye minden komponensben legfeljebb a próbakészlet.
3. Tekintsük befejezettnek, és adjuk a próbakészlethez a korábban már nála lévő egységeket.
4. Ismételjük, amíg mindenki elkészül vagy nincs több választható folyamat.

**Miért csak a korábbi kiosztást adjuk hozzá?** A hátralévő igényt a próba során előbb odaadnánk, majd rögtön visszakapnánk. Ez a két művelet kiegyenlíti egymást. A nettó növekedés a már foglalt készlet.

[Bankáralgoritmus és biztonságos állapotok – UIC](https://www.cs.uic.edu/~jbell/CourseNotes/OperatingSystems/7_Deadlocks.html)

### II.5.15. Ugyanaz a kérés két különböző folyamattól

A szabad készlet $(1,1)$. B és C külön-külön próbálkozik egyetlen X egység megszerzésével. Mindkét kérés belefér a saját hátralévő igénybe, és a kért egység ténylegesen rendelkezésre áll.

**4. kísérlet.** A [bankárlaborban](10-labor.html#bank) válaszd a B kér (1, 0) gombot. Az ideiglenes kiosztás után B-nek már semmi sem hiányzik.

![B megkapta az utolsó szabad X egységet. B, A, C sorrendben minden folyamat befejezhető.](10-safety.png)

A maradék $(0,1)$. B visszaadja a nála lévő $(2,1)$ készletet, így $(2,2)$ lesz szabad. Ezután A, majd C is befejezhető. A végeredmény ismét $(3,3)$.

**Mi történik C kérésével?** Induljunk újra az eredeti állapotból. C kap egy X-et. A szabad készlet megint $(0,1)$, de A-nak $(1,1)$, B-nek $(1,0)$, C-nek $(1,1)$ hiányzik. Mindhárman kérhetnek még egy X-et. A próbában senkit sem tudunk elsőként befejezni, így a bankár elhalasztja a kérést.

A **nem biztonságos állapot** azt jelenti, hogy a megadott maximumok mellett nincs garantált befejezési sorrend. Tényleges holtpont akkor állhat elő, ha a folyamatok már valóban olyan erőforrásokra várnak, amelyeket csak egymás előrehaladása révén kaphatnának meg. A maximumnál kisebb valós igény esetén még lehet kiút.

### II.5.16. Összefoglaló műhely – egy túlterhelt tantermi szerver

Egy tantermi gépen többen indítanak fordítást, egy program fájlokat keres, közben nyomtatási kérések is érkeznek. A felhasználók szerint „lassú a gép”. Milyen adatok alapján döntenénk a beavatkozásról?

**1. Megfigyelés.** Windowson a Feladatkezelőben vizsgálhatjuk a processzor-, memória- és lemezterhelést. PowerShellben az alábbi lekérdezés öt folyamatot mutat az eddig felhasznált processzoridő szerint rendezve.

```powershell
Get-Process | Sort-Object CPU -Descending |
    Select-Object -First 5 Id, ProcessName, CPU
```

A CPU oszlop felhalmozott processzoridő másodpercben. Egy órák óta működő alkalmazás akkor is elöl állhat, amikor éppen vár. Linuxon a `ps -eLf` a szálak vizsgálatára is használható, macOS-en a Tevékenységfigyelő CPU-nézete ad kiindulópontot.

**2. Számítás.** Két mintavétel között öt másodperc telik el. Egy folyamat összesített CPU-ideje 12-ről 20 másodpercre nőtt. A különbség 8 CPU-másodperc, vagyis átlagosan 1,6 logikai processzornyi végrehajtás. Négy azonos kapacitású logikai processzorhoz viszonyítva ez 40%. A kijelzett százalék értelmezéséhez mindig ismerni kell a viszonyítási alapot.

**3. Döntés.** Ha sok szál futásra kész, az ütemezési szabály és a párhuzamos fordítások száma érdemel figyelmet. Ha mindenki ugyanarra a háttértárra vár, vizsgáljuk a lemezműveleteket. Ha egy szál sem halad, nézzük meg, milyen eseményre vagy zárolt erőforrásra várnak.

A következő fejezetben a memória kiosztását vizsgáljuk meg. Hogyan láthat több folyamat nagy saját címteret, és milyen következménye van, ha az éppen szükséges lapok már nem férnek el egyszerre a RAM-ban?

[Interaktív labor](10-labor.html) · [Tartalomjegyzék](jegyzet.md) · [II.6. Memóriakezelés és virtuális memória](11-memoria.md)
