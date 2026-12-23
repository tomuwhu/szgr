# I.4. Az informatika területei

### Egy utazás tizenöt nézőpontból

A busz öt perc múlva indul, a telefon mégis tíz percet jelez. Hibás a mérés, késett az üzenet, rossz a becslés, vagy félreérthető a kijelzés? Minden kérdéshez más bizonyíték kell.

Az alábbi felosztás a tanulást segíti. A területek átfednek, ugyanaz a feladat több sorban is megjelenhet. Az [interaktív térképen](04-terkep.html) válassz egy témát, majd kövesd a kapcsolatait.

| Rész | Témakör | PDF-oldal |
|---|---|---:|
| I.4.01 | Elméleti informatika | 2 |
| I.4.02 | Algoritmusok és adatszerkezetek | 4 |
| I.4.03 | Információelmélet és kódoláselmélet | 6 |
| I.4.04 | Számítógép-architektúrák | 8 |
| I.4.05 | Rendszerinformatika | 10 |
| I.4.06 | Programozási nyelvek és szoftvertechnológia | 12 |
| I.4.07 | Adatbázisok és információs rendszerek | 14 |
| I.4.08 | Számítógép-hálózatok és kommunikáció | 16 |
| I.4.09 | Algoritmikus biztonság és kriptográfia | 18 |
| I.4.10 | Mesterséges intelligencia és adattudomány | 20 |
| I.4.11 | Számítógépes grafika, képfeldolgozás és számítógépes látás | 22 |
| I.4.12 | Tudományos számítások és alkalmazott informatika | 28 |
| I.4.13 | Kvantuminformatika | 30 |
| I.4.14 | Kognitív informatika és neuroinformatika | 32 |
| I.4.15 | Az informatika társadalmi vonatkozásai | 34 |

A példák egyszerűsített, szemléltető adatokkal dolgoznak. A számításokat először érdemes a megoldás letakarásával kipróbálni.

[Jegyzet](jegyzet.md) · [Jel és információ](01-bevezetes.md) · [Számábrázolás](02-adatformátumok.md) · [Eszközök](03-eszkozok.md)

### I.4.01. Elméleti informatika

[I.4-01. Formális nyelvek, automaták és Turing-gépek](04-kiegészítő-anyagok/04-01-elmelet.md) · [PDF](04-kiegészítő-anyagok/04-01-elmelet.pdf) · [Interaktív labor](04-kiegészítő-anyagok/04-01-labor.html)

**Mely feladatokra létezhet általános megoldás?**

A kapu kétféle eseményt kap. A $j$ érvényes jegy bemutatását jelenti, az $a$ egy áthaladási kísérletet. A feladat eldönteni, hogy minden áthaladást pontosan egy jegy előzött-e meg. A teljes napló helyett elég megjegyezni, várunk-e még az áthaladásra.

| Állapot | $j$ után | $a$ után |
|---|---|---|
| Zárt | Nyitott | Hiba |
| Nyitott | Hiba | Zárt |
| Hiba | Hiba | Hiba |

Ez a **véges automata** minden állapothoz és bemeneti jelhez egyértelmű következő állapotot rendel. Kezdetben zárt, és csak a zárt állapotban befejezett naplót fogadjuk el. A hibaállapot a napló korábbi szabálysértését őrzi. Egy fizikai kapunak ettől függetlenül lehet újraindító gombja.

Az elfogadott szavak halmaza a formális nyelv. Itt $L=\{(ja)^k\mid k\geq 0\}$. Az üres napló is megfelel. A $jaja$ elfogadható, a $jjaa$ akkor is hibás, ha az események száma egyezik.

**Matematikai háttér.** Logika, halmazok, formális nyelvek.

### Mennyi emlékezet kell a szabályhoz?

Engedjük meg, hogy egy csoport előre bemutassa az összes jegyét, majd sorban áthaladjon. Az új nyelv $j^n a^n$, ahol $n$ tetszőleges természetes szám. Most számít, hány jegyet láttunk eddig.

Tegyük fel, hogy $m$ állapot elegendő. Vizsgáljuk az üres szót és az egytől $m$ darabig terjedő jegysorozatokat. Az $m+1$ előtag közül kettő ugyanabba az állapotba vezet. Legyen hosszuk $r<s$. Mindkettőhöz írjunk $r$ áthaladást. Az automata ugyanúgy dönt, pedig csak az első szó helyes. Ez ellentmondás.

**A bizonyítás határa.** Egy számláló és a bemenet aktuális szakaszát jelző bit már elegendő. A feladat eldönthető. A kiszámíthatóság általánosabb kérdésére példa a megállási probléma, amelyre tetszőleges program és bemenet esetén nincs mindig helyesen döntő algoritmus.

**Feladat.** Ha legfeljebb 63 jegy engedélyezett, hány bit kell a számlálóhoz?

**Megoldás.** Hat bit 64 értéket különböztet meg, beleértve a nullát. A hibát és a szakaszt külön kezeljük.

**Kapcsolódás az I.4.02. részhez.** A kiszámíthatóság után a szükséges lépések számát vizsgáljuk.

### I.4.02. Algoritmusok és adatszerkezetek

[I.4-02. Bonyolultságelmélet](04-kiegészítő-anyagok/04-02-bonyolultsag.md) · [PDF](04-kiegészítő-anyagok/04-02-bonyolultsag.pdf) · [Interaktív labor](04-kiegészítő-anyagok/04-02-labor.html)

[I.4-03. Függvények növekedése, rendezések és prioritási sorok](04-kiegészítő-anyagok/04-03-rendezes.md) · [PDF](04-kiegészítő-anyagok/04-03-rendezes.pdf) · [Labor](04-kiegészítő-anyagok/04-03-labor.html) · [JavaScript](04-kiegészítő-anyagok/04-03-algoritmusok.js)

[I.4-04. Láncolt listák, vermek, sorok és rendezett halmazok](04-kiegészítő-anyagok/04-04-adatszerkezetek.md) · [PDF](04-kiegészítő-anyagok/04-04-adatszerkezetek.pdf) · [Labor](04-kiegészítő-anyagok/04-04-labor.html) · [C17](04-kiegészítő-anyagok/04-04-adatszerkezetek.c)

[I.4-05. A C nyelvtől a konzolalkalmazásig](04-kiegészítő-anyagok/04-05-c-nyelv.md) · [PDF](04-kiegészítő-anyagok/04-05-c-nyelv.pdf) · [Labor](04-kiegészítő-anyagok/04-05-labor.html) · [C17-projekt](04-kiegészítő-anyagok/04-05-fajlszam.zip)

**Hogyan oldjuk meg a feladatot elfogadható idő- és tárigénnyel?**

Egy megálló legyen csúcs, két megálló közötti közvetlen út legyen él. Az él súlya most az utazási idő percben. Az egyszerűsített hálózatban bármikor elindulhatunk, és az átszállás azonnali.

| Indulás | Közvetlenül elérhető célok és percek |
|---|---|
| A | B (6), C (2), D (9) |
| B | D (2) |
| C | B (1), D (6) |
| D | nincs |

A táblázat **szomszédsági lista**. $n$ csúcs és $m$ irányított él mellett a tárigénye $\Theta(n+m)$. A szomszédsági mátrix $n^2$ cellát tart fenn. Közvetlenül kiolvashatjuk belőle, van-e adott él, viszont egy csúcs összes szomszédjáért egy egész sort kell átnézni.

Tízezer megálló és megállónként három kimenő él esetén harmincezer élre jutna százmillió mátrixcella. Ha gyakran járjuk be a szomszédokat, a lista kedvező. A fenti adatokból már sejthető, hogy a legkevesebb átszállás és a legrövidebb menetidő különböző cél.

**Matematikai háttér.** Gráfok, kombinatorika, aszimptotika.

### A legrövidebb út kézi kiszámítása

Dijkstra algoritmusa minden csúcshoz nyilvántartja az eddig talált legjobb út hosszát. Kezdetben csak a kiindulópont távolsága véges. Mindig a legkisebb ideiglenes értékű csúcsot véglegesítjük, majd frissítjük a szomszédait.

$$d(v)\gets\min\{d(v),d(u)+w(u,v)\}$$

| Feldolgozva | A | B | C | D |
|---|---:|---:|---:|---:|
| kezdet | 0 | ∞ | ∞ | ∞ |
| A | 0 | 6 | 2 | 9 |
| C | 0 | 3 | 2 | 8 |
| B | 0 | 3 | 2 | 5 |
| D | 0 | 3 | 2 | 5 |

A javításkor az elődöt is felírjuk. D elődje B, B-é C, C-é A. Visszafelé olvasva az út A → C → B → D. A véglegesítés azért helyes, mert egy később kiválasztott csúcsig már legalább ekkora a távolság, és a további élsúlyok nemnegatívak.

**Feladat.** B-ben öt percet várunk a csatlakozásra. Melyik út nyer?

**Megoldás.** A korábbi nyertes tízpercesre nő. A → C → D nyolc perc, a közvetlen járat kilenc. Valódi menetrendnél a várakozás az érkezési időtől is függ.

**Kapcsolódás az I.4.01. részhez.** A kiszámíthatóság után a szükséges lépések számát vizsgáljuk.

### I.4.03. Információelmélet és kódoláselmélet

**Hány bit szükséges egy üzenethez, és mennyi redundancia segíti a helyreállítást?**

Egy kijelző négyféle állapotot küld. Azonos hosszúságú bináris kóddal mindegyikhez két bit kell. A gyakori állapot rövidebb kódot kaphat, ha a vevő felismeri, hol ér véget egy szó.

| Állapot | Valószínűség | Kód | Átlaghoz adott bit |
|---|---:|---|---:|
| Pontos | 1/2 | 0 | 0,5 |
| Késik | 1/4 | 10 | 0,5 |
| Kimarad | 1/8 | 110 | 0,375 |
| Nincs adat | 1/8 | 111 | 0,375 |

A kód prefixmentes. Egyetlen teljes kódszó sem kezdőrésze másiknak. A `010110` sorozat egyértelműen `0 | 10 | 110` alakra bontható.

$$H(X)=-\sum_x p(x)\log_2 p(x)=1{,}75\ \text{bit}.$$

A példában a hossz minden jelnél pontosan $-\log_2 p(x)$, így az átlaghossz megegyezik az entrópiával. Ez egész bithosszúságú kódszavaknál különleges eset. Ha az állapot percekig változatlan, az előzmény is segítheti a tömörítést. Az egyetlen időpontra számolt entrópia ezt a függést még figyelmen kívül hagyja.

**Matematikai háttér.** Valószínűség, logaritmus, véges testek.

### Miért teszünk vissza biteket?

Egy foglaltságjelző nullát vagy egyet küld. A csatorna minden bitet egymástól függetlenül $p$ valószínűséggel fordít meg. Küldjük el ugyanazt a bitet háromszor, majd válasszuk a többséget.

| Elküldve | Érkezett | Döntés |
|---|---|---|
| 000 | 010 | 0, helyes |
| 000 | 011 | 1, hibás |
| 111 | 101 | 1, helyes |

A két érvényes szó három pozícióban különbözik. Egyetlen hiba után az eredeti közelebb marad. Pontosan két hibának három lehetséges helypárja van, három hibának egyetlen elrendezése.

$$P_{\mathrm{hiba}}=3p^2(1-p)+p^3.$$

**Feladat.** Mennyi a hibaarány $p=0{,}01$ esetén?

**Megoldás.** Az eredmény $0{,}000298$, vagyis 0,0298%. Cserébe egyetlen hasznos bit három csatornabitet igényel. Ha egy zavar mindig együtt fordítja meg mindhárom bitet, a többségi döntés elveszíti az előnyét.

A forráskódolás a megjósolható részeket tömöríti. A csatornakódolás tudatosan tervezett összefüggésekkel segíti a hibajavítást. A két művelet ugyanabban az adatútban egymás után is alkalmazható.

**Kapcsolódás az I.4.08. részhez.** A redundancia növeli a továbbított adatmennyiséget.

### I.4.04. Számítógép-architektúrák

**Hogyan hajtja végre az áramkör a program utasításait?**

A fedélzeti vezérlő mintákat olvas egy érzékelőből. Kiszámítja az utolsó négy mérés összegét, majd összehasonlítja egy küszöbbel. Milyen lépéseket rejt az `összeg += minta` sor?

| Művelet | Érintett egység |
|---|---|
| Az utasítás beolvasása | programszámláló, utasításmemória |
| A művelet azonosítása | dekódoló |
| Az operandusok elérése | regiszterek, betöltőegység |
| Összeadás | aritmetikai és logikai egység |
| Eredmény rögzítése | célregiszter |

Az **utasításkészlet** írja le a program számára látható műveleteket. A mikroarchitektúra választ ad arra, milyen áramkörök és milyen ütemezéssel valósítják meg ezeket. Egy forrásnyelvi sorhoz több gépi utasítás is tartozhat.

Négy előjel nélküli, nyolcbites minta összege legfeljebb $4\cdot255=1020$. A részeredménynek tíz bit kell, miközben az átlag ismét elfér nyolc biten. Ha az összeadás közben elveszítjük a felső biteket, az utólagos osztás már hibás eredményt ad. Ezt kipróbálhatjuk a [bitnézegetőben](02-bitnezo.html).

**Matematikai háttér.** Boole-algebra, aritmetika, teljesítménymodellek.

### Mikor lesz gyorsabb a futószalag?

Egy egyszerű processzor minden utasítást öt, egyenként egy órajelet igénylő szakaszban végez el. Átfedés nélkül nyolc utasítás negyven ciklus. Ha minden szakasz külön hardveren működik, a következő utasítás már a második ciklusban elindulhat.

| Ciklus | Első | Második | Harmadik |
|---|---|---|---|
| 1 | beolvas | – | – |
| 2 | dekódol | beolvas | – |
| 3 | adatot kér | dekódol | beolvas |
| 4 | számol | adatot kér | dekódol |
| 5 | visszaír | számol | adatot kér |

Ideális esetben $n$ utasítás ideje $5+n-1$ ciklus. Nyolc utasítás így tizenkét ciklus alatt végez. Az első eredményre továbbra is öt ciklust várunk. A javulás az időegység alatt befejezett műveletek számában látszik.

**Feladat.** Egy gyorsítótár-hiány húsz ciklusra megállítja az egész futószalagot. Mennyi az idő?

**Megoldás.** A futás 32 ciklus. Az adatok elrendezése így a teljesítményt is meghatározza. Képszűréskor sok képpont azonos művelete párhuzamosan végezhető GPU-n, de ehhez a szükséges szomszédos mintákat is el kell érni.

**Kapcsolódás az I.4.05. részhez.** Az operációs rendszer osztja ki a processzoridőt.

### I.4.05. Rendszerinformatika

**Hogyan osztoznak a programok az erőforrásokon?**

A jegyszerver egyszerre fogad kéréseket, ír naplót és vár adatbázis-válaszokra. Az operációs rendszer egy **folyamathoz** saját virtuális címteret rendel. A folyamat szálai közösen érhetik el az adatokat, miközben mindegyiknek saját végrehajtási állapota van.

Két kérés egyszerre érkezik egyetlen processzormagra. A nyolc, B két ezredmásodpercnyi számítást igényel. A váltás költségét most elhanyagoljuk.

| Ütemezés | A befejezése | B befejezése | Átlag |
|---|---:|---:|---:|
| A, majd B | 8 | 10 | 9 |
| B, majd A | 10 | 2 | 6 |
| Két milliszekundumos szeletek, A kezd | 10 | 4 | 7 |

Az összes munka tíz milliszekundum marad. Az átlagos válaszidő mégis változik. A rövid munka előrevétele kedvező, ha tudjuk előre, meddig tart. Folyamatosan érkező rövid feladatok mellett egy hosszú munka akár korlátlan ideig várhat.

Ha A hálózati válaszra vár, a rendszer addig B-t futtathatja. Ez egyetlen magon is lehetséges.

**Matematikai háttér.** Sorban állás, gráfok, párhuzamos folyamatok.

### Hová tűnt a második vásárlás?

Két szál ugyanazt a számlálót növeli. Mindkét művelet olvasásból, helyi összeadásból és visszaírásból áll. A sorrendet az ütemező is befolyásolja.

| Lépés | A szál | B szál | Közös érték |
|---|---|---|---:|
| 1 | beolvas 7-et | | 7 |
| 2 | | beolvas 7-et | 7 |
| 3 | visszaír 8-at | | 8 |
| 4 | | visszaír 8-at | 8 |

A várt kilenc helyett nyolcat kapunk. Ez **versenyhelyzet**. Egy atomi növelés vagy a teljes olvasás–módosítás–írás sorozatot védő közös zár megakadályozza ezt a hibát.

**Feladat.** Elegendő csak a két visszaírást közös zárral védeni?

**Megoldás.** A táblázatban az írások már egymás után történnek. Mindkét szál ugyanabból az elavult értékből indul, ezért a hiba megmarad.

Több zár új gondot okozhat. Ha A a jegyet zárolja és a számlára vár, B pedig a számlát zárolja és a jegyre vár, holtpont alakul ki. Egységes zárolási sorrenddel ez a körkörös várakozás kizárható.

**Kapcsolódás az I.4.04. részhez.** Az operációs rendszer osztja ki a processzoridőt.

### I.4.06. Programozási nyelvek és szoftvertechnológia

[I.4-06. JavaScript, callback, Promise, fetch és JSON](04-kiegészítő-anyagok/04-06-javascript.md) · [PDF](04-kiegészítő-anyagok/04-06-javascript.pdf) · [JavaScript-műhely](04-kiegészítő-anyagok/04-06-labor.html)

**Hogyan fejezhető ki és ellenőrizhető egy követelmény?**

A követelmény szerint a kereső adja vissza a következő indulásig hátralévő perceket. A „következő” szó máris döntést kíván. Ha a busz éppen most indul, elfogadjuk-e? A példában igen. Minden járat naponta egyszer, azonos időpontban indul, minden nap 1440 perces.

A programozási nyelv **szintaxisa** meghatározza, milyen kifejezéseket írhatunk le. A szemantika adja meg a jelentésüket. Az alábbi JavaScript-függvény éjféltől számított egész perceket vár.

```js
function varakozas(most, indulas) {
  for (const t of [most, indulas]) {
    if (!Number.isInteger(t) || t < 0 || t >= 1440)
      throw new RangeError("Érvénytelen időpont");
  }
  return (indulas - most + 1440) % 1440;
}
```

Az elemző felismeri a zárójelek és műveletek szerkezetét. Egy fordító ezt köztes alakra, majd gépi utasításokra alakíthatja. A fordítás sikere mellett is maradhat hibás a menetrendi szabály.

A két paraméter egyaránt szám, mégis különböző szerepű. Ha felcseréljük őket, az ellenőrzésen átmennek. Ezt jól megválasztott teszt és beszédes paraméternév segít észrevenni.

**Matematikai háttér.** Típusok, logika, invariánsok.

### Éjfél mint teszteset

23 óra 58 perckor az aktuális perc 1438. A 0 óra 7 perces indulás értéke 7. A nyers különbség $7-1438=-1431$. Egy teljes nap hozzáadásával kilenc percet kapunk.

| Most | Indulás | Várt eredmény | Vizsgált eset |
|---:|---:|---:|---|
| 300 | 320 | 20 | nappal |
| 1438 | 7 | 9 | napváltás |
| 720 | 720 | 0 | egyezés |
| 1 | 0 | 1439 | leghosszabb várakozás |
| 1440 | 0 | kivétel | hibás adat |

**Miért működik?** A különbség −1439 és 1439 közé esik. Az 1440 hozzáadása után pozitív számot kapunk. A maradék így JavaScriptben is a kívánt tartományban van. Az eredményre két tulajdonságot egyszerre ellenőrizhetünk.

$$0\le w<1440,\qquad (most+w)\bmod 1440=indulas.$$

**Feladat.** Mi történik, ha a járat csak hétköznap indul, és pénteken lekéstük?

**Megoldás.** A függvény szombati indulást feltételez. A bemenethez dátum és közlekedési naptár kell. Ezt a követelmény változásakor külön teszttel rögzítsük.

**Kapcsolódás az I.4.01. részhez.** A nyelvtan meghatározza, mely forrásszövegek elemezhetők.

### I.4.07. Adatbázisok és információs rendszerek

**Hogyan maradnak következetesek az összefüggő adatok?**

A 12-es járat naponta több alkalommal közlekedik. Ha a foglaláshoz csak a járatszámot és az ülést tároljuk, két különböző indulás azonos helyét sem tudjuk megkülönböztetni. Először azonosítsuk azt az eseményt, amelyre a jegy szól.

| Tábla | Egy sor jelentése | Kulcs |
|---|---|---|
| Járat | egy viszonylat | járatazonosító |
| Indulás | egy konkrét út | útazonosító |
| Foglalás | egy útra lefoglalt hely | útazonosító és hely |

Az elsődleges kulcs egyedileg azonosítja a sort. Az idegen kulcs biztosítja, hogy a hivatkozott sor létezzen. Egy induláshoz több foglalás tartozhat. A példában csak az aktív foglalásokat őrizzük ebben a táblában.

```sql
SELECT i.id, COUNT(f.hely) AS foglalt
FROM indulas i
LEFT JOIN foglalas f ON f.ut = i.id
GROUP BY i.id;
```

A bal oldali összekapcsolás az üres indulásokat is megtartja. Ilyenkor a jobb oldali mezők NULL értékűek. A `COUNT(f.hely)` ezeket kihagyja, így ténylegesen nullát ad. A `COUNT(*)` az üres induláshoz előállított sort is beszámítaná.

**Matematikai háttér.** Relációalgebra, függőségek, indexek.

### Az utolsó szabad ülés

A 42-es út 18-as helyét két pénztár szabadnak látja. Mindkettő helyesen olvasta ki az akkori állapotot. A döntő kérdés az, hogy a két írás után milyen állapotot enged meg az adatbázis.

```sql
CREATE TABLE foglalas (
  ut INTEGER REFERENCES indulas(id),
  hely INTEGER CHECK (hely > 0),
  utas INTEGER NOT NULL,
  PRIMARY KEY (ut, hely)
);
```

| Kérés | Út | Hely | Utas | Eredmény, ha A már végleges |
|---|---:|---:|---:|---|
| A | 42 | 18 | 71 | elfogadva |
| B | 42 | 18 | 82 | kulcsütközés |
| C | 43 | 18 | 82 | elfogadható |

A **tranzakció** összetartozó adatbázis-módosításokat fog össze. Ha a helyfoglalás és a helyi naplóbejegyzés egy tranzakcióban történik, hiba esetén együtt visszavonhatók. Egy külső fizetési szolgáltatás műveleteire ez automatikusan nem terjed ki.

**Feladat.** Megakadályozza-e a séma, hogy egy negyvenüléses buszon a 41-es helyet foglalják?

**Megoldás.** A pozitivitás önmagában kevés. Az indulásonként létező helyeket külön táblában tárolhatjuk, és az út–hely párra idegen kulccsal hivatkozhatunk.

**Kapcsolódás az I.4.02. részhez.** Az index szerkezete szabja meg a keresés költségét.

### I.4.08. Számítógép-hálózatok és kommunikáció

**Hogyan jut el az üzenet a megfelelő címzetthez?**

Egy jármű fedélzeti számítógépe elküldi a mérés idejét és helyét. Az utas képernyőjén egy térképi jel mozdul el. A két esemény között több, külön-külön ellenőrizhető lépés van.

| Réteg | Feladata a példában |
|---|---|
| Alkalmazás | A koordináták és az időbélyeg értelmezése |
| Szállítás | Az adatok megfelelő alkalmazásvégponthoz juttatása |
| Hálózat | Csomagtovábbítás hálózatok között |
| Adatkapcsolat | Keretek átvitele egy helyi kapcsolaton |
| Fizikai | Bitek továbbítása jelekkel |

A helyi címzés egy szakaszra vonatkozik. Az útválasztó a következő szakaszon új keretet állít elő. A vevő alkalmazásnak azt is tudnia kell, milyen mértékegységet használt a küldő.

TCP esetén az alkalmazás rendezett bájtfolyamot kap, ezért az üzenethatárokat a programnak kell meghatároznia. UDP esetén a datagramok határai megmaradnak, viszont a kézbesítés és a sorrend nincs garantálva.

Egy friss pozíció gyakran kiválthat egy elveszett régebbit. Egy jegyvásárlás eredményének elvesztésekor viszont tisztázni kell, hogy létrejött-e a foglalás.

**Matematikai háttér.** Gráfok, sorok, valószínűség.

### Milyen friss a térképen látható adat?

Ötszáz busz öt másodpercenként küld egy jelentést. Egy jelentés 80 bájt hasznos adatot visz, és a modellünkben további 60 bájt jut a továbbításra. Átlagosan száz üzenet érkezik másodpercenként.

$$R=\frac{500}{5}(80+60)\cdot8=112\,000\ \text{bit/s}.$$

Ha minden jármű egyszerre küld, 70 000 bájt érkezik egy hullámban. Egy másodpercenként egymillió bitet továbbító szűk keresztmetszeten ez önmagában 0,56 másodperc. Az egyenletesen elosztott küldés csökkentheti a várakozást az átlagos forgalom változtatása nélkül.

| Sorszám | Mérés ideje (s) | Érkezés (s) |
|---|---:|---:|
| 101 | 5 | 12 |
| 102 | 10 | 11 |

**Feladat.** Melyik pozíció jelenjen meg a 12. másodpercben?

**Megoldás.** A 102-es mérés két másodperces, a most érkező 101-es már hét. Azonos küldő és folyamatos sorszámozás mellett megtartjuk a 102-est. Az előzményeket elemző adatbázisba mindkettőt felvehetjük. A megjelenítés és az archiválás eltérő rendezést igényel.

**Kapcsolódás az I.4.02. részhez.** A routerek gráfon keresnek útvonalakat.

### I.4.09. Algoritmikus biztonság és kriptográfia

**Milyen feltételek mellett bízhatunk egy digitális állításban?**

A jegy tartalmazza az indulás azonosítóját, az ülés számát és az érvényességi időt. A leolvasó számára külön kérdés, hogy a kód épen olvasható-e, kitől származik, és az adott utazáshoz felhasználható-e.

| Módszer | Mit vizsgálunk? | Mi marad nyitva? |
|---|---|---|
| Hibajavító kód | Helyreállíthatók-e a sérült jelek? | Ki írta az adatot? |
| Kriptográfiai lenyomat | Egyezik-e a tartalom egy megbízhatóan kapott lenyomattal? | Megbízható-e a referencia? |
| Digitális aláírás | Érvényes-e az aláírás az adott üzenetre és nyilvános kulcsra? | Kihez tartozik a kulcs? |
| Titkosítás | Ki képes elolvasni az adatot? | Jogosult-e az utazásra? |

Digitális aláíráskor a kibocsátó a titkos aláírókulcsát használja. Az ellenőrzéshez elegendő a megfelelő nyilvános kulcs. A leolvasónak megbízható forrásból kell ismernie a kibocsátó és a kulcs kapcsolatát.

Az aláírt jegy tartalma lehet nyilvánosan olvasható. A jegyre kerülő személyes adatok körét ezért külön tervezési döntésként kell kezelni.

**Matematikai háttér.** Számelmélet, valószínűség, protokollmodellek.

### Mire elég az érvényes aláírás?

A jegy a 42-es útra szól, 10 és 11 óra között használható, egy alkalommal. A leolvasó a helyes nyilvános kulcsot ismeri. Vizsgáljuk meg a következő eseményeket egymás után.

| Idő | Út | Aláírás | Döntés |
|---|---:|---|---|
| 9.55 | 42 | érvényes | még korai |
| 10.02 | 43 | érvényes | másik út |
| 10.03 | 42 | érvényes | első felhasználás |
| 10.04 | 42 | érvényes | már felhasználták |

A negyedik döntéshez szükség van a harmadik esemény emlékére. A jegy bájtjai változatlanok, az ellenőrzés eredménye mégis változik. A közös nyilvántartásban a felhasználás ellenőrzését és rögzítését egyetlen oszthatatlan műveletként kell kezelni.

**Feladat.** Két leolvasó egymással és a szerverrel sem tud kommunikálni. Mit állíthat a második leolvasó?

**Megoldás.** Ellenőrizheti az aláírást és a helyi feltételeket. A másik készüléken történt friss felhasználásról nincs biztos információja. A rendszer tervezőinek dönteniük kell, mikor engedhető meg az utólagos egyeztetés.

**Kapcsolódás az I.4.06. részhez.** A jogosultsági feltételeket a programnak minden érintett műveletnél érvényesítenie kell.

### I.4.10. Mesterséges intelligencia és adattudomány

**Hogyan becsülhetünk ismeretlen értékeket korábbi megfigyelésekből?**

A kijelzőnek meg kell becsülnie a végállomási késést. A bemenet az előző megállónál mért késés, a célváltozó a később ténylegesen megfigyelt végállomási késés. Mindkettőt percben mérjük.

| Előző késés $x$ | Végső késés $y$ | Becslés $\hat y=1+0{,}5x$ | Abszolút hiba |
|---:|---:|---:|---:|
| 0 | 1 | 1 | 0 |
| 2 | 3 | 2 | 1 |
| 4 | 2 | 3 | 1 |
| 6 | 6 | 4 | 2 |

Az előre megadott lineáris modell átlagos abszolút hibája egy perc. Egy egyszerű összehasonlítási alap a jelenlegi késés változatlan továbbvitele. Ennek hibái 1, 1, 2 és 0 perc. Az átlag szintén egy perc.

A **tanítás** során korábbi adatokon választunk paramétereket. A validációval modellek között döntünk, a félretett tesztadatokon a végső teljesítményt becsüljük. Időbeli előrejelzésnél érdemes későbbi napokat félretenni. Ha ugyanazon út szomszédos mérései szétszóródnak a minták között, túl kedvező képet kaphatunk.

**Matematikai háttér.** Statisztika, lineáris algebra, optimalizálás.

### Mikor figyelmeztessük az utast?

A késés nagyságának becslése regresszió. Ha azt kérdezzük, hogy az utas lekési-e a csatlakozást, kétosztályos döntést hozunk. Száz ellenőrzött esetből tízben valóban elment a csatlakozó járat.

| | Lekéste | Elérte |
|---|---:|---:|
| Riasztottunk | 8 | 12 |
| Nem riasztottunk | 2 | 78 |

A riasztások közül $8/20=40\%$ volt indokolt. Ez a pozitív prediktív érték. A tényleges lekésések $8/10=80\%$-át jeleztük előre. Ez az érzékenység.

**Feladat.** Érdemes-e használni a modellt, ha egy elmulasztott riasztás tíz, egy fölösleges egy költségegység?

**Megoldás.** A modell költsége $2\cdot10+12=32$. A soha nem riasztó szabály 90%-ban helyesen dönt a modell 86%-ával szemben, de a költsége 100. Az adott célhoz a modell kedvezőbb.

Egy nyelvi modell szöveges tájékoztatást készíthet a becslésből. A következő szövegegység valószínűsége és a csatlakozás elérésének valószínűsége más eseményre vonatkozik. A kiírt indulási időt a menetrendi adatokkal ellenőrizzük.

**Kapcsolódás az I.4.07. részhez.** A hibás táblakapcsolás eltorzíthatja a tanítóadatok gyakoriságait.

### I.4.11. Számítógépes grafika, képfeldolgozás és számítógépes látás

**Hogyan lesz egy modellből kép, majd a képből mérhető állítás?**

#### I.4.11.1. Digitális képek, pixelmátrixok és színterek

Egy busz kijelzőjén két lámpa világít. A tervező megrajzolja a lámpákat, a kamera képet készít róluk, a program pedig megszámolja a világító foltokat. A három feladat bemenete és eredménye más.

![Két pont, a körülöttük megjelenő fényudvar és a két kereszt alakú tartomány](04-led.svg)

Az egyszerűsített kamerakép öt sorból és hét oszlopból áll. A bal felső pixel koordinátája $(0,0)$. Az $x$ jobbra, az $y$ lefelé nő. A mátrixban először a sort adjuk meg, ezért a bal lámpa közepe $I[2,1]$.

$$I=\begin{bmatrix}
20&20&20&20&20&20&20\\
20&150&20&20&20&150&20\\
150&240&150&20&150&240&150\\
20&150&20&20&20&150&20\\
20&20&20&20&20&20&20
\end{bmatrix}$$

Nyolcbites szürkeárnyalatos tárolásnál a 35 minta 35 bájt. Csatornánként nyolcbites RGB esetén 105 bájt kell, a fájl fejlécét figyelmen kívül hagyva. A színtér mondja meg, milyen színt jelöl egy RGB-hármas. Fizikai fények összeadásakor lineáris fényértékekkel számoljunk. Az sRGB kódértékek nem arányosak közvetlenül a fényintenzitással.

### I.4.11.2. Kétdimenziós és háromdimenziós grafika

Egy kétdimenziós tervrajzon elég megadni a lámpák középpontját, sugarát és színét. A vektoros leírásból tetszőleges felbontású rácsra rajzolhatunk. A raszteres képen már az adott rácshoz tartozó mintákat tároljuk.

Három dimenzióban megjelenik a kijelző vastagsága, a burkolat, a fényforrás és a kamera helyzete. Oldalról nézve a burkolat eltakarhatja az egyik lámpát. A modellben továbbra is két lámpa van.

#### I.4.11.3. Geometriai transzformációk és perspektíva

A rajzot kétszeresére nagyítjuk, majd három egységgel jobbra és eggyel lefelé toljuk. Homogén koordinátákkal mindkét művelet egyetlen mátrixba írható.

$$\begin{bmatrix}2&0&3\\0&2&1\\0&0&1\end{bmatrix}
\begin{bmatrix}1\\2\\1\end{bmatrix}
=\begin{bmatrix}5\\5\\1\end{bmatrix}.$$

Fordított sorrendben $(1,2)$ előbb $(4,3)$, majd $(8,6)$ lesz. A sorrend tehát a képen is látszik.

Egy egyszerű lyukkamera modelljében $u=c_x+fX/Z$, $v=c_y+fY/Z$, ahol $Z>0$ a mélység, $f$ a fókusztávolság pixelben. Ha $f=800$ és a két lámpa 0,2 méterre van egymástól, azonos, tízméteres mélységben 16 pixel választja el őket. Húsz méterről már csak nyolc.

### I.4.11.4. Renderelés, raszterizáció és sugárkövetés

A renderelés során a jelenetből képet számítunk. A lámpa előlapját háromszögekre bonthatjuk. A raszterizáló megkeresi, mely mintapontokat fedik a vetített háromszögek. A mélységvizsgálat segít eldönteni, melyik felület látható.

Vegyük a $(0,0)$, $(4,0)$ és $(0,4)$ csúcsú háromszöget. Belső pontjaira $x>0$, $y>0$ és $x+y<4$. Így az $(1,2)$ belül, a $(3,2)$ kívül van. A közös élekre külön szabály kell, hogy a szomszédos háromszögek között ne maradjon rés.

| Lépés | Raszterizáció | Sugárkövetés |
|---|---|---|
| Kiindulás | vetített háromszög | kamerából induló sugár |
| Kérdés | mely mintákat fedi? | mely felületet éri el először? |
| További számítás | árnyalás a fedett mintákon | további sugarak például tükröződéshez |

**Miért villoghat távolról egy állandó fény?** Ha a lámpa képe keskenyebb egy pixelnél, kis kameramozgásra két mintapont közé kerülhet. A több helyen vett minták átlagolása mérsékli ezt a jelenséget.

**Próba.** Egy pixel négy mintájából egy a 240-es lámpára esik, három a 20-as háttérre. Lineáris értékekkel az átlag $(240+3\cdot20)/4=75$. Egy 100-as küszöb mellett ez a fény már kiesik.

### I.4.11.5. Képfeldolgozás, konvolúció és zajcsökkentés

Egy lokális szűrő a környező képpontokból számít új értéket. A konvolúcióban a $K$ szűrő súlyait a megfelelő eltolásokhoz rendeljük.

$$J[y,x]=\sum_{i,j}K[i,j]I[y-i,x-j].$$

A bal lámpa közepén a $3\times3$ átlagoló maszk négy 20-as, négy 150-es és egy 240-es mintát lát. A kimenet $920/9\approx102{,}2$. A medián, vagyis a rendezett kilenc érték középső eleme 150. A mediánszűrés nemlineáris művelet.

| Környezet | Átlag | Medián |
|---|---:|---:|
| Lámpa közepe | 102,2 | 150 |
| Nyolc 20-as és egy hibás 240-es | 44,4 | 20 |

A medián jól eltávolítja az elszigetelt kiugrást. Egy valódi, egypixeles távoli lámpát is eltüntethet. A kép szélén külön döntés, hogy a hiányzó mintákat tükrözzük, konstanssal pótoljuk vagy kihagyjuk.

#### I.4.11.6. Fourier-transzformáció és térbeli frekvencia

A kétdimenziós diszkrét Fourier-transzformáció a képet különböző irányú és sűrűségű hullámokra bontja. A normálatlan transzformáció nulla frekvenciájú tagja a minták összege. Itt $25\cdot20+8\cdot150+2\cdot240=2180$.

A gyors térbeli változásokat csillapító szűrés az apró részleteket is gyengíti. Periodikus csíkozásnál célzottan vizsgálhatjuk a csíkozás frekvenciájához tartozó csúcsokat. A szabályos LED-rács önmagában is adhat ilyen csúcsokat.

### I.4.11.7. Élek, szegmentálás és matematikai morfológia

A középső sorban a szomszédos értékek előjeles különbsége rendre $90,-90,-130,130,90,-90$. A nagy abszolút különbség erős helyi átmenetet jelez. A szegmentáláshoz most minden legalább 100-as értékű képpontot az előtérhez sorolunk.

![A modell, a mért intenzitások és a két szegmentált folt](04-led.svg)

A bináris maszkban a **dilatáció** egy kereszt alakú szerkezeti elemmel hozzáadja a négy közvetlen szomszédot. Az **erózió** csak azokat a pontokat tartja meg, amelyekre a teljes kereszt ráfér. A képen kívüli helyeket háttérnek tekintjük.

A példában az erózió után két középpont marad. Az ezt követő dilatáció visszaállítja a két keresztet. Ez a műveletpár a nyitás. Egy magányos zajpont már az első lépésben eltűnne.

#### I.4.11.8. Számítógépes látás és objektumdetektálás

Oldalszomszédság alapján két összefüggő tartományt találunk, egyenként öt pixellel. A bal oldali súlypont vízszintes koordinátája $(0+1+1+1+2)/5=1$, függőleges koordinátája 2. A másik középpont $(5,2)$.

**Feladat.** Mi történik, ha a középső $(3,2)$ pixel értéke 120-ra nő? A két folt összeér, így egyetlen komponenst kapunk. A világító lámpák számát csak akkor mérjük helyesen, ha a képi tartományok külön maradnak.

### I.4.11.9. Neurális hálózatok, CNN és Vision Transformer

A rögzített küszöb napsütésben és sötétben eltérően működhet. Tanuló eljáráshoz különböző megvilágítású képeket gyűjtünk, és megjelöljük a lámpák helyét. A tesztképeket más felvételsorozatokból választjuk, hogy két majdnem azonos képkocka ne könnyítse meg a tesztet.

A **CNN** tanult szűrőket alkalmaz sok képpozícióban. Egy egycsatornás képen egy $3\times3$ szűrő kilenc súlyt és egy eltolást tanulhat. Ugyanezeket a paramétereket használja mindkét lámpánál.

A **Vision Transformer** képrészletekből vektorokat képez, majd figyelmi mechanizmussal összekapcsolja őket. Egy $224\times224$ képet $16\times16$ méretű, nem átfedő foltokra bontva 196 képi egység keletkezik. A pozíciókódolás segít megkülönböztetni a felső és alsó sorokat.

#### I.4.11.10. Virtuális és kiterjesztett valóság

Virtuális valóságban egy megálló modelljében próbálhatjuk ki a kijelzőt. Kiterjesztett valóságban a telefon élő kameraképére rajzolunk keretet a felismert járat köré. Ehhez a kamera helyzetének változását is követni kell.

**Ellenőrzés.** Ha a kép másodpercenként 120 pixellel mozdul el, 100 ms késés alatt a keret 12 pixellel csúszhat el. Ez nagyobb a húsz méterről látott nyolcpixeles távolságnál. A jó felismerés mellett a válaszidőt is mérjük.

[Kísérletezés a korábbi képműhelyben](03-kepmuhely.html)

### I.4.12. Tudományos számítások és alkalmazott informatika

**Milyen pontosan írja le a számítás a vizsgált folyamatot?**

A megállóban sorban állók száma az érkezések és a felszállások különbségétől függ. Egy modellben először rögzítjük, mikor számolunk. Legyen $q_k$ az előző busz távozása után maradt sor, $a_k$ a következő indulásig érkezők száma, $c_k$ a busz szabad férőhelye.

$$q_{k+1}=\max(0,q_k+a_k-c_k).$$

| Indulás | Korábban maradt | Érkezik | Férőhely | Marad |
|---|---:|---:|---:|---:|
| 1 | 0 | 16 | 10 | 6 |
| 2 | 6 | 7 | 10 | 3 |
| 3 | 3 | 5 | 10 | 0 |

A maximum biztosítja, hogy üres férőhelyből ne keletkezzen negatív utasszám. Ha az öt és a tizenhat érkezőt felcseréljük, ugyanannyi emberhez ugyanannyi férőhely jut, mégis hatan maradnak az utolsó busz után.

A **verifikáció** során ellenőrizzük, hogy a program a képletet valósítja-e meg. A validációhoz összehasonlítjuk az eredményt a ténylegesen ott maradók számával. A modell most feltételezi, hogy mindenki fel akar szállni az első érkező buszra.

**Matematikai háttér.** Numerikus módszerek, differenciálegyenletek.

### Mit változtat az időlépés?

Egy jármű sebessége négy másodperc alatt egyenletesen nő nulláról nyolc méter per másodpercre. A sebességfüggvény $v(t)=2t$. A megtett út a sebességgörbe alatti terület.

$$s=\int_0^4 2t\,dt=16\ \mathrm{m}.$$

A fedélzeti program mintavételez. Minden időköz elején mért sebességet állandónak tekint a következő mérésig.

| Lépésköz | Becsült út | Abszolút hiba |
|---|---:|---:|
| 2 s | $(0+4)\cdot2=8$ m | 8 m |
| 1 s | $0+2+4+6=12$ m | 4 m |
| 0,5 s | $(0+1+\dots+7)/2=14$ m | 2 m |

**Feladat.** Számoljunk a két végpont sebességének átlagával két másodperces lépésekben.

**Megoldás.** Az első szakasz két, a második hat méter per másodperces átlagot ad. Az út $2\cdot2+6\cdot2=16$ méter. A trapézszabály lineáris függvényen pontos.

A robotikában ebből helyzetbecslés lehet. A térinformatikában a helyzetet úthálózatra illesztjük. Egy állandó mérési eltérést mindkét alkalmazás továbbvihet még akkor is, ha az integrálást pontosan végeztük.

**Kapcsolódás az I.4.02. részhez.** A választott algoritmustól a számítási hiba is függ.

### I.4.13. Kvantuminformatika

**Hogyan számolunk kvantumállapotokkal és mérésekkel?**

A klasszikus bit leolvasásakor nullát vagy egyet látunk. Egy kvantumbit alapbeli mérése szintén ezt a két eredményt adhatja. Az állapot leírásához azonban két komplex amplitúdót használunk.

$$|\psi\rangle=\alpha|0\rangle+\beta|1\rangle,\qquad
|\alpha|^2+|\beta|^2=1.$$

A mérési valószínűségek az amplitúdók abszolútérték-négyzetei. Ha $\alpha=\sqrt{3}/2$ és $\beta=1/2$, akkor a nulla valószínűsége $3/4$. Száz azonos előkészítésből átlagosan 75 nullát várunk. Egyetlen százas minta eredménye ettől eltérhet.

| Állapot | Nulla esélye | Egy esélye |
|---|---:|---:|
| $(1,0)^T$ | 1 | 0 |
| $(1,1)^T/\sqrt2$ | 1/2 | 1/2 |
| $(1,-1)^T/\sqrt2$ | 1/2 | 1/2 |

Az utolsó két sor azonos statisztikát ad ebben a mérési bázisban. Az egyik amplitúdó előjelének megváltozása mégis kimutatható, ha a mérés előtt megfelelő műveletet végzünk.

A zárt rendszer ideális kapuit unitér mátrixok írják le. Ezek megőrzik a vektor hosszát, így a valószínűségek összege továbbra is egy.

**Matematikai háttér.** Komplex vektorterek, unitér mátrixok.

### Hogyan válik az előjel mérhetővé?

A Hadamard-kapu az amplitúdók összegét és különbségét képezi, majd normalizál. Alkalmazzuk az előző két, azonos mérési eloszlású állapotra.

$$H=\frac1{\sqrt2}\begin{bmatrix}1&1\\1&-1\end{bmatrix}.$$

$$H\frac1{\sqrt2}\begin{bmatrix}1\\1\end{bmatrix}
=\frac12\begin{bmatrix}2\\0\end{bmatrix},\qquad
H\frac1{\sqrt2}\begin{bmatrix}1\\-1\end{bmatrix}
=\frac12\begin{bmatrix}0\\2\end{bmatrix}.$$

Az első esetben biztosan nullát, a másodikban biztosan egyet mérünk. Ez az interferencia legegyszerűbb példája. Az amplitúdókat a valószínűségek kiszámítása előtt összegezzük.

**Feladat.** Nullából indulva két Hadamard-kaput alkalmazunk. Mi történik, ha a kettő között alapbeli mérést végzünk, majd elfelejtjük az eredményét?

**Megoldás.** Köztes mérés nélkül $H^2=I$, ezért visszakapjuk a nullát. Köztes méréssel az első kapu után fele-fele eséllyel nulla vagy egy marad. A második kapu mindkét esetben egyenlő végső valószínűségeket ad.

Egy $n$ kvantumbites tiszta állapot általános leírásához $2^n$ amplitúdót használunk. Egyetlen alapbeli mérésből egy $n$ bites szót olvasunk ki. Az algoritmusnak a keresett tulajdonságot kell a mérhető eloszlásban kiemelnie.

**Kapcsolódás az I.4.01. részhez.** Ugyanazt a döntési feladatot különböző számítási modellekben is vizsgálhatjuk.

### I.4.14. Kognitív informatika és neuroinformatika

**Hogyan függ össze a mért idegi jel az észleléssel és a döntéssel?**

A kijelzőn megváltozik a vágányszám. Mikor veszi ezt észre az utas? A változás fizikai ideje, az idegrendszeri válasz és a gombnyomás külön esemény. A kognitív informatika az észlelés és döntés modelljeit vizsgálja, a neuroinformatika többek között idegi mérések tárolásával és elemzésével foglalkozik.

| Esemény | Idő a kísérlet kezdetétől |
|---|---:|
| A program elküldi az új képet | 1000 ms |
| A kijelző ténylegesen átvált | 1030 ms |
| A gomb jele beérkezik | 1380 ms |

A program parancsától 380 ms, a látható változástól 350 ms telt el. A második adatban még benne van a mozgás és a bemeneti eszköz késése is. Az észlelés pillanatát ebből közvetlenül nem tudjuk meghatározni.

Egy méréshez ezért hozzátartozik az események definíciója és az órák összehangolása. Két kijelző összevetésekor váltogassuk a bemutatási sorrendet. Ha mindig ugyanaz kerül másodiknak, a gyakorlás vagy a fáradás hatását könnyen a kijelzőnek tulajdoníthatjuk.

**Matematikai háttér.** Idősorok, statisztika, információelmélet.

### Mit veszítünk az átlagolással?

Egy szemléltető adatsorban egy idegsejt kisüléseinek időpontjait rögzítjük az inger utáni száz milliszekundumban. A két próbában az időpontok eltérnek.

| Próba | Kisülések (ms) | Első 50 ms | Második 50 ms |
|---|---|---:|---:|
| A | 8, 15, 23, 41 | 4 | 0 |
| B | 58, 65, 73, 91 | 0 | 4 |

Mindkét próbában $4/0{,}1=40$ kisülést kapunk másodpercre vetítve. A teljes ablak átlaga alapján a két válasz azonos. Két rövidebb időablakkal a $(4,0)$ és $(0,4)$ vektor már különbözik.

**Feladat.** Milyen választ kapunk, ha a két próbát időablakonként átlagoljuk?

**Megoldás.** Az eredmény $(2,2)$. Ilyen válasz egyik próbában sem szerepelt. Az átlag jól összefoglalhat sok mérést, de elrejtheti a korai és késői válaszok közti különbséget.

Annak eldöntéséhez, hogy a válaszidő tényleg hordoz-e információt a megmutatott számról, sok ismétlés kell. A felismerési szabályt külön próbákon értékeljük, és összevetjük az összekevert ingercímkékkel kapott eredménnyel. A sikeres előrejelzés önmagában még nem bizonyít oksági kapcsolatot.

**Kapcsolódás az I.4.03. részhez.** A kölcsönös információ inger és válasz kapcsolatát méri.

### I.4.15. Az informatika társadalmi vonatkozásai

**Kinek segít a rendszer, ki viseli a hibák költségét?**

Egy új menetrendi szolgáltatásban százból kilencven utas megtalálja a megfelelő indulást. A fejlesztők a sikeres keresések arányát mérik. Mielőtt értékelnénk a szolgáltatást, nézzük meg, kik jutottak el a keresőig.

| Vizsgált csoport | Résztvevő | Sikeres keresés | Arány |
|---|---:|---:|---:|
| Saját mobilinternettel | 80 | 78 | 97,5% |
| Saját mobilinternet nélkül | 20 | 12 | 60% |
| Együtt | 100 | 90 | 90% |

A két csoport átlaga súlyozva adja a teljes eredményt. A tíz sikertelen keresésből nyolc a kisebb csoportban történt. Ha csak az alkalmazásban elindult kereséseket naplózzuk, még azok is kimaradhatnak, akik el sem tudták indítani.

**Tervezési döntés.** A megállóban legyen hálózattól függetlenül olvasható alapmenetrend. A változásokat szöveg és hang is közölheti. A késést szín mellett szám és jelölés mutassa.

Az oktatásban hasznos gyakorlat ugyanazt az útvonalat mobiltelefon, nyomtatott térkép és hangos tájékoztatás segítségével megtervezni. A megoldási idő mellett jegyezzük fel, hol kellett segítséget kérni.

**Matematikai háttér.** Leíró statisztika, döntéselmélet, empirikus kutatás.

### Mire van szükség a méréshez?

A szolgáltató azt szeretné tudni, mely megállókban okoz gondot a tájékozódás. Ehhez elsőként meg kell határozni, mit tekint sikernek. Egy oldalletöltésből még nem derül ki, hogy az utas megtalálta-e a megfelelő járatot.

| Kutatási kérdés | Lehetséges mérés |
|---|---|
| Olvasható a kijelző? | Helyesen leolvasott indulások aránya |
| Gyorsabb az új felület? | Azonos feladat megoldási ideje |
| Elérhető telefon nélkül? | Önállóan befejezett helyszíni feladatok |
| Érthető a késésjelzés? | Helyesen megnevezett várható érkezés |

Egy ilyen vizsgálatnál gyakran elegendő a feladattípus, a helyszín, az időtartam és az eredmény. A résztvevők teljes utazási történetének tárolása külön indoklást igényelne. Kis csoportoknál még egy ritka időpont és helyszín is felismerhetővé tehet valakit.

**Feladat.** Az előző minta kisebb csoportjában négy további utas sikerrel jár. Hogyan változnak az arányok?

**Megoldás.** A csoportban $16/20=80\%$, összesen $94/100=94\%$ az eredmény. A teljes mintában négy, az érintett csoportban húsz százalékpont a javulás. Új résztvevőkkel végzett ismétlés segít megítélni, mennyire általánosítható a változás.

**Kapcsolódás az I.4.06. részhez.** A hozzáférhetőségi igényből tesztelhető követelmény készül.

### Összefoglaló műhely · Miért késik a kijelző?

A telefon 8 óra 10 perckor még tíz perc várakozást mutat. A busz 8 óra 15 perckor befut. Az alábbi naplóban az órák össze vannak hangolva.

| Idő | Esemény |
|---|---|
| 8.00 | A szerver 8.10-re becsüli az érkezést. |
| 8.01 | A telefon megkapja a 8.00-kor kiszámított „10 perc” szöveget. |
| 8.07 | Az új becslés 8.15. A telefon kapcsolata megszakadt. |
| 8.10 | A képernyő még a korábbi szöveget mutatja. |
| 8.15 | A busz megérkezik. |

**1. Mekkora a becslési hiba?** Az első becslés öt perccel korábbi a tényleges érkezésnél. A második pontos. A képernyőn 8.10-kor látott tíz perc mégis öt perccel több a tényleges várakozásnál. A két eltérés előjele ellentétes.

**2. Mit küldjön a szerver?** A becsült érkezési időt, a becslés időpontját és az indulás azonosítóját. A kliens újraszámolhatja a különbséget. Az elavult becslést külön jelezze, mert a korábbi adatból önmagában nem következik, hogy a busz már megérkezett.

**3. Mit tesztelnél?** Szakítsd meg a kapcsolatot két frissítés között, majd fordított sorrendben add át az üzeneteket. Ellenőrizd a kiválasztott időbélyeget, a látható szöveget és a felolvasott üzenetet.

A következő témához fogalmazd meg a feladatot bemenetekkel, megengedett állapotokkal és ellenőrizhető kimenettel. Milyen esetben helyes válasz az, hogy „nincs friss adat”?
