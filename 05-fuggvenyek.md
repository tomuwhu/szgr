# I.5. Számítási problémák és feladatok

### I.5.1. A függvény mint matematikai objektum

Egy iskolai automatába egy számot dobunk be. A gép a hetesre tizenötöt, a hármasra hetet ad. Mit fogunk kapni a következő hetesre? Ha a gép egyetlen rögzített függvényt valósít meg, akkor ismét tizenötöt. Ebből még nem derül ki, mit tenne a négyessel.

Legyen $A$ és $B$ két halmaz. Az $f:A\to B$ **függvény** az $A$ minden eleméhez pontosan egy $B$-beli elemet rendel. Az $A$ az értelmezési tartomány, a $B$ a célhalmaz. Az $x$ elemhez rendelt értéket $f(x)$ jelöli. Az összes ténylegesen felvett érték alkotja az értékkészletet.

$$f(A)=\{f(x)\mid x\in A\}\subseteq B.$$

Legyen $A=\{0,1,2,3\}$, $B=\{0,1,\ldots,7\}$, a szabály pedig $f(x)=2x+1$.

| Bemenet | Számítás | Kimenet |
|---:|---|---:|
| 0 | $2\cdot0+1$ | 1 |
| 1 | $2\cdot1+1$ | 3 |
| 2 | $2\cdot2+1$ | 5 |
| 3 | $2\cdot3+1$ | 7 |

Az értékkészlet $\{1,3,5,7\}$. A 6 a célhalmazban van, de sohasem kapjuk eredményül. A 7 most kimenetként szerepelhet, bemenetként viszont kívül esik $A$-n. A bevezető géphez ezért bővebb tartományt választunk.

**Fontos jelölés.** Az $f$ maga a függvény, az $f(3)$ pedig egy érték, jelen esetben 7.

### I.5.2. A függvénygép

![A felső bedobóba a 7 kerül. A gép kétszerez és hozzáad egyet. Az alsó nyíláson a 15 érkezik meg.](05-gep.svg)

A felső tölcsérbe egyetlen bemeneti érték kerül. A gép belsejében a hozzárendelési szabály látható, az alsó nyíláson az eredmény érkezik. A jobb oldali bitminták ugyanazokat az értékeket mutatják nyolcbites, előjel nélküli kódolásban.

$$f:\{0,\ldots,127\}\to\{0,\ldots,255\},\qquad f(7)=2\cdot7+1=15.$$

**Miért 127 a határ?** A legnagyobb nyolcbites érték 255. A $2x+1\le255$ feltételből $x\le127$ következik. A 128 matematikailag kétszerezhető, de az így kapott 257 már kilenc bitet igényel.

**Kísérlet.** Az [interaktív függvénygépen](05-labor.html) próbáld ki először a 0-t, a 7-et és a 127-et. Figyeld meg a jobb szélső bitet. Kettes számrendszerben a kétszerezés egy helyiértékkel balra tol, az egy hozzáadása pedig a felszabadult utolsó helyre egyest ír. Ezért páratlan minden kimenet.

### I.5.3. Mikor függvény egy hozzárendelés?

A hozzárendelést rendezett párok halmazaként is megadhatjuk. A Descartes-szorzat $A\times B$ az összes lehetséges bemenet–kimenet párból áll. A függvény gráfja ezek közül pontosan azokat tartalmazza, amelyekre a második tag az elsőhöz rendelt érték.

$$G_f=\{(x,f(x))\mid x\in A\}.$$

A függvényt itt a tartománnyal, a célhalmazzal és a gráffal együtt adjuk meg. Legyen $A=\{1,2,3\}$ és $B=\{u,v\}$.

| Párok | Függvény $A$-ból $B$-be? |
|---|---|
| $(1,u),(2,v),(3,u)$ | Igen. Két bemenethez tartozhat ugyanaz a kimenet. |
| $(1,u),(2,v)$ | Nem. A 3-hoz nincs érték. |
| $(1,u),(1,v),(2,v),(3,u)$ | Nem. Az 1-hez két különböző érték tartozik. |

Egy függvény **injektív**, ha különböző bemenetekhez különböző értékeket rendel. **Szürjektív**, ha a célhalmaz minden elemét eléri. Ha mindkét feltétel teljesül, **bijektív**, és a megfeleltetés mindkét irányban egyértelmű.

A gép $2x+1$ szabálya injektív, hiszen $2x+1=2y+1$ esetén $x=y$. Az összes bájtértéket tartalmazó célhalmazra nem szürjektív. Ha csak az 1 és 255 közötti páratlan számokat választjuk célhalmaznak, bijekciót kapunk.

**Visszafelé.** A páratlan kimenetből $x=(y-1)/2$ adja vissza az eredeti bemenetet. A maradékos gépen viszont a 3 és a 7 is 1-et ad. Egyetlen bitből már nem állítható helyre, melyiket dobtuk be.

### I.5.4. A függvény mint program

A matematika megadja, melyik bemenethez mi tartozik. A program azt is leírja, milyen lépésekben kapjuk meg az eredményt. Két különböző JavaScript-program ugyanazt a függvényt valósíthatja meg.

```js
function gep(x) {
  if (!Number.isInteger(x) || x < 0 || x > 127) {
    throw new RangeError("Egész szám kell 0 és 127 között");
  }
  return 2 * x + 1;
}

const bitesGep = x => (x << 1) | 1;
console.log(gep(7), bitesGep(7)); // 15 15

for (let x = 0; x <= 127; x++) {
  if (gep(x) !== bitesGep(x)) throw new Error("Eltérés");
}
```

A függvény definíciójában az `x` formális paraméter. A `gep(7)` hívásnál a 7 a tényleges argumentum. A `return` visszaadja az értéket a hívónak. A `console.log` külön műveletként jeleníti meg azt.

A második megoldás egy hellyel balra tolja a biteket, majd bitenkénti VAGY művelettel egyre állítja a legalsó bitet. A ciklus végigvizsgálja a tartomány mind a 128 elemét. Itt ez teljes körű összehasonlítás.

**Hol ér véget az azonosság?** A `gep(128)` kivételt dob, a `bitesGep(128)` értéke 257. A második függvény nem vizsgálja az előfeltételt. Ráadásul a JavaScript Number értékeken végzett bitműveletei 32 bites egész ábrázolást használnak. A fenti azonosságot az előírt tartományra igazoltuk.

Kapcsolódó példa a [JavaScript-műhelyben](04-kiegészítő-anyagok/04-06-labor.html) az 5. lecke a paraméterekről és visszatérési értékekről.

### I.5.5. Több bemenet, több kimenet, több gép

Egy összeadónak két bemenete van. A függvény definíciója mégis alkalmazható, ha a két számot egyetlen rendezett párként adjuk át. Ugyanígy több eredményt is összefoghatunk egy párba.

Az [I.2. fejezetből](02-adatformátumok.md) ismert nyolcbites összeadásnál legyen $D=\{0,\ldots,255\}$. Az összeg alsó nyolc bitje mellett az átvitelt is kérjük.

$$F:D\times D\to D\times\{0,1\},$$

$$F(a,b)=\left((a+b)\bmod256,\left\lfloor\frac{a+b}{256}\right\rfloor\right).$$

A $250+12=262$ művelet eredménye $F(250,12)=(6,1)$. A párból $6+256\cdot1=262$ visszanyerhető. Ha csak a 6-ot tartjuk meg, elveszítjük az átvitel információját.

**Gépek egymás után.** Legyen most $g(x)=2x$ és $h(x)=x+1$ a természetes számokon. Ha az első gép kimenete a második bemenete, függvénykompozíciót kapunk.

| Sorrend | Köztes érték | Eredmény |
|---|---:|---:|
| $7\to g\to h$ | 14 | $(h\circ g)(7)=15$ |
| $7\to h\to g$ | 8 | $(g\circ h)(7)=16$ |

A kompozíció jelölésében a jobb oldali függvényt alkalmazzuk először. A sorrend általában számít. A programban a `h(g(7))` hívás ugyanezt a belülről kifelé haladó értékelést fejezi ki.

**Gondold végig.** Mit csinál az a gép, amelyik a kétszerező után a kettővel vett maradékot számítja? A teljes tartományon állandó nullát ad.

### I.5.6. Az eddigi informatika függvényekkel leírva

Vegyük elő az első négy fejezet példáit. Mindegyiknél ugyanazt keressük. Mit adunk át a képzeletbeli gépnek, mit kapunk vissza, és mit kell rögzíteni ahhoz, hogy az eredmény egyértelmű legyen?

| Korábbi példa | Bemenet | Kimenet |
|---|---|---|
| Jel digitalizálása | mintaérték és rögzített kvantálási szabály | szint sorszáma |
| JPEG-tömörítés | kép, beállítások és választott kódoló | bájtsorozat |
| Veszteségmentes kibontás | érvényes tömörített adat, adott formátumban | eredeti adat |
| Kettes komplemens | nyolc bit | egész szám −128 és 127 között |
| Teljes összeadó | két bit és a bejövő átvitel | összegbit és kimenő átvitel |
| Processzor egy lépése | gépállapot, rögzített külső jelek | következő gépállapot |
| Rendezés | egész számok véges sorozata | növekvő sorrendbe tett sorozat |
| Véges automata | állapot és beolvasott jel | következő állapot |
| Útvonaltervezés | súlyozott hálózat, kezdőpont és cél | minimális költség vagy elérhetetlenség |

**Két kép, azonos kimenet.** Egy fekete-fehér szűrő minden 128 alatti szürkeárnyalatot feketére állít. A 20 és a 90 ugyanarra az értékre kerül. Az eredeti képet ezért általában nem tudjuk visszaállítani. A veszteség az injektivitás hiányaként jelenik meg.

**Két különböző feladat.** A legrövidebb út hossza egyetlen szám lehet, miközben két útvonal is elérheti ezt a hosszúságot. Ha magát az útvonalat kérjük, megadhatunk sorrendi szabályt, vagy visszaadhatjuk az összes optimális út halmazát.

### I.5.7. Hogyan lehet minden bemenet szám?

A [jel, adat és információ](01-bevezetes.md) tárgyalásakor láttuk, hogy ugyanazt a tartalmat többféle jellel is leírhatjuk. A digitális géphez érkező **minden véges bitmintát egyetlen természetes számmal kódolhatunk**. A kódolást úgy szeretnénk megválasztani, hogy az eredeti adatot pontosan visszakapjuk.

Rögzített nyolcbites hossznál elég a szokásos helyiértékes olvasat. A `00000111` értéke $4+2+1=7$. Hogyan járjunk el, ha a bemenet hossza is adat?

| Eredeti szó | Szokásos érték | Eléírt 1-essel | Új kód, egyet levonva |
|---|---:|---|---:|
| $\varepsilon$ | – | `1` | 0 |
| `0` | 0 | `10` | 1 |
| `1` | 1 | `11` | 2 |
| `00` | 0 | `100` | 3 |
| `01` | 1 | `101` | 4 |
| `001` | 1 | `1001` | 8 |

A szó elé írt 1-es lesz a legmagasabb helyiértékű bit. Ezután az összes eredeti nulla a szám belsejébe kerül. Az egy levonásával az üres szót is a nullától induló számozásba illesztjük.

$$E(w)=2^{|w|}+\mathrm{val}_2(w)-1,\qquad
\mathrm{val}_2(\varepsilon)=0.$$

**Visszaalakítás.** A 8-hoz adj egyet. A 9 kettes számrendszerben `1001`. Hagyd el az első egyest, és visszakapod a `001` szót. Bármely természetes számból elindulhatsz, így valódi bijekciót kaptunk a véges bitsorozatok és a nullát is tartalmazó természetes számok között.

### I.5.8. Betű, fénykép, hang és program mint szám

A kijelzőre küldött `7` karakter és a számításban szereplő 7 eltérő kódot kaphat. A karakterhez először szövegkódolást választunk. UTF-8 esetén az „A” betű egy bájt, az „Á” két bájt.

| Adatleírás | Bájtok tízesben | Bitek | Az előző oldal $E$ kódja |
|---|---|---|---:|
| A 7 szám egy bájton | 7 | `00000111` | 262 |
| A „7” szöveg | 55 | `00110111` | 310 |
| Az „A” szöveg | 65 | `01000001` | 320 |
| Az „Á” szöveg | 195, 129 | `11000011 10000001` | 115 584 |

Az „Á” két bájtjának előjel nélküli értéke $195\cdot256+129=50\,049$. Ehhez hozzáadunk $2^{16}-1=65\,535$-öt. A [labor harmadik részében](05-labor.html) ellenőrizd az összeget, majd hasonlítsd össze a „7” és a „007” szöveget.

**Kép.** Egy kétszer kettes, egyszínű csatornával tárolt képen négy nyolcbites minta 32 bit. Rögzített méret és bejárási sorrend mellett a teljes kép leírható egy 0 és $2^{32}-1$ közötti számmal. Ha a méret is változhat, a méretadatokat is kódolnunk kell.

**Hang és program.** A mintavételi adatokkal együtt tárolt hangfájl és egy JavaScript-forrásfájl egyaránt véges bájtsorozat. Mindegyiknek adható számkód. A számból a bájtokat visszanyerjük, az értelmezéshez viszont még tudnunk kell a formátumot.

A kódolás önmagában nem tömörítés. Egy óriási szám tárolásához ugyanúgy sok bit kell.

### I.5.9. Mikor látszik úgy, hogy ugyanarra más a válasz?

Az egyéni jegykapu zárt állapotban a $j$ jegyre kinyílik. Nyitott állapotban ugyanaz a $j$ hibát jelez. Ha kizárólag a jegyet tekintjük bemenetnek, hiányzik egy adat. A [véges automatánál](04-kiegészítő-anyagok/04-01-elmelet.md) ezt az állapotot már beépítettük az átmenetfüggvénybe.

$$\delta:Q\times\Sigma\to Q,\qquad
\delta(Z,j)=N,\qquad\delta(N,j)=H.$$

Hasonló helyzetet teremt egy program, amely minden hívásnál megnöveli a belső számlálóját.

```js
let db = 0;
function jegy() {
  db = db + 1;
  return db;
}
console.log(jegy(), jegy()); // 1 2
```

Az állapotváltozást külön is leírhatjuk. Legyen $F(s)=(s+1,s+1)$, ahol az első komponens a következő állapot, a második a kiadott jegyszám. Ekkor $F(0)=(1,1)$, majd $F(1)=(2,2)$. A két hívás teljes bemenete eltért.

**Külső adatok.** Egy hálózati lekérésnél az URL mellett a szerver állapota és a válasz időpontja is befolyásolhatja az eredményt. Egy véletlen kísérletnél megadhatjuk az eredmény valószínűségeloszlását, vagy a felhasznált véletlen biteket is a bemenethez sorolhatjuk.

**Mi történik, ha a gép sosem áll meg?** A számítás ekkor nem ad vissza értéket. Az ilyen viselkedést részleges függvénnyel írhatjuk le. Az $f:A\rightharpoonup B$ jelölés megengedi, hogy egyes bemeneteken ne legyen eredmény. Egy visszaadott hibaüzenet ezzel szemben jól meghatározott kimenet lehet.

### I.5.10. A számítási feladat megfogalmazása

Egy megállóban 23 óra 58 perckor azt kérdezik, hány perc van a következő indulásig. A menetrend szerint a járat 0 óra 7 perckor indul. Tegyük fel, hogy naponta egyszer közlekedik, a nap mindig 1440 perc, és a pontosan most induló járat még elérhető.

**Bemenet.** Két éjféltől számított perc, $m$ és $i$. Mindkettő a $D=\{0,\ldots,1439\}$ halmaz eleme. **Kimenet.** A várakozási idő egész percekben, ugyanebben a tartományban.

$$W:D\times D\to D,\qquad W(m,i)=(i-m+1440)\bmod1440.$$

A konkrét válasz $W(1438,7)=9$. A teljes bemenetet egyetlen számmá is alakíthatjuk. Mivel az indulási percnek 1440 lehetséges értéke van, minden aktuális perchez egy 1440 elemű blokkot rendelünk.

$$k=1440m+i=2\,070\,727.$$

Visszafelé az egész hányados 1438, a maradék 7. A gép tehát a $k$ számot is fogadhatja, előbb visszafejti a két adatot, majd kiszámítja a kilenc percet.

**Feladat, algoritmus, program.** A feladat a megengedett bemenethez elvárt eredményt rögzíti. Az algoritmus a megoldás lépéseit adja meg. A program egy adott nyelven végrehajtható formába önti ezeket. Ha több eredmény is helyes lehet, a feladatot általánosabban egy bemenet–kimenet relációval adhatjuk meg.

**Zárókérdés.** Ha minden véges program és bemenet számmal kódolható, akkor minden matematikai függvényhez írható program? Nem. A véges programok sorba rendezhetők. A természetes számokon értelmezett összes 0–1 értékű függvény viszont nem. Bármely állítólag teljes $f_0,f_1,\ldots$ listából hiányzik a $g(n)=1-f_n(n)$ függvény, hiszen az $n$-edik függvénytől éppen az $n$ helyen eltér.

[I.5-01. Kiszámíthatóság és Cantor diagonális érvelése](05-kiegészítő-anyagok/05-01-kiszamithatosag.md) · [PDF](05-kiegészítő-anyagok/05-01-kiszamithatosag.pdf) · [Cantor-labor](05-kiegészítő-anyagok/05-01-labor.html)

[I.5-02. A megállási probléma és az eldönthetőség](05-kiegészítő-anyagok/05-02-megallas.md) · [PDF](05-kiegészítő-anyagok/05-02-megallas.pdf) · [Megállási labor](05-kiegészítő-anyagok/05-02-labor.html)

[Függvénygép](05-labor.html) · [Előző fejezet](04-teruletek.md) · [Tartalomjegyzék](jegyzet.md)
