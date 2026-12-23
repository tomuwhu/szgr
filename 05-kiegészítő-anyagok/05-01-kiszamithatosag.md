# I.5-01. Kiszámíthatóság és Cantor diagonális érvelése

### 1. Hányféle függvénygépet lehet megírni?

Az [előző fejezet gépe](../05-labor.html) a 7 bemenetre 15-öt adott. Most egyszerűsítsük a kimenetet a végletekig. A gépen egyetlen lámpa van. Bármely természetes számot bedobhatunk, és a gép egy idő után vagy felkapcsolja a lámpát, vagy jelzi, hogy sötéten hagyta. A válasz tehát egyetlen bit.

$$f:\mathbb N\to\{0,1\},\qquad \mathbb N=\{0,1,2,\ldots\}.$$

| Szabály | 0 | 1 | 2 | 3 | 4 | 5 | 6 | 7 |
|---|---:|---:|---:|---:|---:|---:|---:|---:|
| A bemenet páratlan | 0 | 1 | 0 | 1 | 0 | 1 | 0 | 1 |
| A bemenet prímszám | 0 | 0 | 1 | 1 | 0 | 1 | 0 | 1 |
| A bemenet négyzetszám | 1 | 1 | 0 | 0 | 1 | 0 | 0 | 0 |

Mindhárom sor egy-egy végtelen bitsorozat eleje. Az első sorhoz rövid programot írhatunk, amely a kettővel vett maradékot adja vissza. A másik két sorhoz is létezik algoritmus. De vajon **minden** lehetséges végtelen sorhoz találhatunk véges programot?

A kérdésben két különböző követelmény szerepel. A matematikai függvény minden bemenethez rögzít egy választ. A programnak ezt a választ az adott bemenetre véges sok lépésben elő is kell állítania.

**Útiterv.** Először megszámozzuk a véges leírásokat. Utána megpróbáljuk ugyanígy megszámozni az összes végtelen bitsorozatot. Végül megvizsgáljuk, mit jelent az eredmény egy konkrét program futására nézve.

[Interaktív Cantor-labor](05-01-labor.html) · [Vissza az I.5. fejezethez](../05-fuggvenyek.md)

### 2. Mit jelent a végtelenben az, hogy több?

Egy előadóteremben megszámolás nélkül is kiderülhet, hogy pontosan annyi hallgató van-e, mint szék. Üljön mindenki külön székre. Ha senki sem áll, és minden szék foglalt, kölcsönösen egyértelmű megfeleltetést, azaz bijekciót kaptunk.

Két halmaz számossága akkor egyenlő, ha van közöttük bijekció. A végtelenben ennek elsőre meglepő következménye van.

| Természetes szám | 0 | 1 | 2 | 3 | 4 | 5 | … |
|---|---:|---:|---:|---:|---:|---:|---|
| Páros szám | 0 | 2 | 4 | 6 | 8 | 10 | … |
| Egész szám | 0 | 1 | −1 | 2 | −2 | 3 | … |

Az $n\mapsto 2n$ leképezés minden természeteshez egy páros számot rendel. Minden páros természetesnek pontosan egy őse van. A párosak valódi részhalmazt alkotnak, mégis ugyanannyi van belőlük, mint az összes természetes számból.

Egy halmaz **megszámlálhatóan végtelen**, ha elemei a természetes számokkal sorra indexelhetők, kihagyás és ismétlés nélkül. Számosságát $\aleph_0$ jelöli. A „legfeljebb megszámlálható” kifejezés a véges halmazokat is megengedi.

**Végtelen lista.** Egy elem akkor szerepel rajta, ha van olyan véges sorszám, amelynél megtaláljuk. A „majd az összes többi után következik” nem jelöl természetes sorszámot.

**Feladat.** Melyik indexen található a fenti harmadik sorban a $-17$? Minden negatív $-k$ a $2k$ indexre kerül, így a válasz 34. A lista végtelensége ellenére ehhez az elemhez véges index tartozik.

### 3. Minden véges programnak jut sorszám

Rögzítsünk egy programozási nyelvet és egy bináris fájlkódolást. A programokat először bitszám szerint, azonos hosszon belül szótári sorrendben járjuk be. Ezt a rendezést gyakran rövidlexikografikus sorrendnek nevezik.

| Hossz | Szavak sorrendben | Indexek |
|---:|---|---|
| 0 | $\varepsilon$ | 0 |
| 1 | `0`, `1` | 1–2 |
| 2 | `00`, `01`, `10`, `11` | 3–6 |
| 3 | `000`, `001`, `010`, …, `111` | 7–14 |
| 4 | `0000`, `0001`, …, `1111` | 15–30 |

A $k$ bites szavak előtt összesen $1+2+\cdots+2^{k-1}=2^k-1$ rövidebb szó áll. Ezen belül a szó bináris értéke adja az eltolást. Pontosan az előző fejezet hosszmegőrző számozását kapjuk.

$$E(w)=2^{|w|}-1+\operatorname{val}_2(w).$$

A `001` előtt hét rövidebb és egy azonos hosszúságú szó van. Így a sorszáma 8. Bármilyen hosszú véges programot választunk, csak véges sok szó kerül elé.

**Mi lesz a hibás kódokkal?** A legtöbb bitminta talán értelmetlen az adott nyelven. A szabályos programok azonban részhalmazt alkotnak, így legfeljebb megszámlálhatóan sokan lehetnek. Az érvhez nem kell előre eldönteni, melyik program fog megállni.

**1. kísérlet.** A [laborban](05-01-labor.html) keresd meg a 15., 31. és 63. szót. Mindegyik csupa nulla. Ezek az új hosszúságú blokkok első elemei. Milyen hiba történne, ha kizárólag a bitek szokásos számértéke alapján számoznánk?

### 4. A véges esetben minden függvény elfér

Ha összesen három lehetséges bemenetünk van, egy függvényt a $f(0),f(1),f(2)$ értékhármas teljesen meghatároz. Minden helyen két érték közül választhatunk, egymástól függetlenül.

| Index | $f(0)$ | $f(1)$ | $f(2)$ | Mely bemeneteknél világít? |
|---:|---:|---:|---:|---|
| 0 | 0 | 0 | 0 | egyiknél sem |
| 1 | 0 | 0 | 1 | 2 |
| 2 | 0 | 1 | 0 | 1 |
| 3 | 0 | 1 | 1 | 1, 2 |
| 4 | 1 | 0 | 0 | 0 |
| 5 | 1 | 0 | 1 | 0, 2 |
| 6 | 1 | 1 | 0 | 0, 1 |
| 7 | 1 | 1 | 1 | mindháromnál |

Általánosan $n$ különböző bemeneten $2^n$ darab kétértékű függvény van. Bármelyik megvalósítható egy $n$ bites táblázattal és egy indexelési művelettel. Már tíz bemenetnél 1024 különböző táblázat közül választhatunk.

**Próbáljuk ki előre Cantor ötletét.** Az első három sorból vegyük sorra a 0., 1. és 2. oszlop elemét. Mindhárom nulla. Fordítsuk meg őket. Az így kapott `111` eltér az első három sortól, de a 7. indexen megtaláljuk!

**3. kísérlet.** A laborban állíts be három, majd négy bemenetet. A táblázatnak több sora van, mint oszlopa. A negyedik sorhoz három bemenet mellett már nem tartozik negyedik oszlop. A végtelen esetben minden természetes sorszámú sorhoz lesz ugyanilyen sorszámú bemenetünk.

### 5. Cantor ötlete egy szerkeszthető táblázaton

Képzeljük el, hogy valaki egy listát ad át, amely szerinte minden $\mathbb N\to\{0,1\}$ függvényt tartalmaz. Az $i$-edik sor az $f_i$ függvény. A $j$-edik oszlop a $j$ bemenethez tartozó válaszokat mutatja. Nézzük meg a bal felső sarkot.

| Függvény | 0 | 1 | 2 | 3 | 4 | … |
|---|---:|---:|---:|---:|---:|---|
| $f_0$ | **0** | 1 | 0 | 1 | 0 | … |
| $f_1$ | 1 | **1** | 1 | 0 | 0 | … |
| $f_2$ | 1 | 0 | **0** | 1 | 1 | … |
| $f_3$ | 0 | 0 | 1 | **1** | 0 | … |
| $f_4$ | 1 | 1 | 0 | 0 | **1** | … |
| $g$ | **1** | **0** | **1** | **0** | **0** | … |

A főátló kezdete `01011`. Képezzük minden átlóbeli bit ellentettjét. A kapott sor kezdete `10100`. Az első helyen kizártuk az első sort. A második helyen kizártuk a második sort, és így tovább. Egy sor kizárásához egyetlen eltérés is elég.

**2. kísérlet.** A laborban változtasd meg a bal felső mezőt. Az új $g$ első bitje is megváltozik. Most írj át egy átlón kívüli bitet. Az ellenátló változatlan marad. Próbáld meg az egyik sort az aktuális $g$ sorral azonossá tenni.

**Miért mozdul el a cél?** Amint az $i$-edik sor $i$-edik bitjét átállítod, a szabály éppen ezen a helyen újra az ellenkező bitet választja. A megjelenített öt érték öt sort zár ki. A bizonyítás következő lépésében tetszőleges sorszámot fogunk kizárni.

### 6. A bizonyítás tetszőleges végtelen listára

**Tétel.** A természetes számokon értelmezett, 0 vagy 1 értéket felvevő összes függvény halmaza nem megszámlálható.

**Bizonyítás.** Tegyük fel, hogy létezik egy $f_0,f_1,f_2,\ldots$ lista, amely minden ilyen függvényt tartalmaz. Még az ismétlődést is megengedjük. Definiáljunk egy új függvényt az alábbi szabállyal.

$$g(n)=1-f_n(n).$$

A jobb oldal minden $n$ természetes számra értelmezett, és mindig nulla vagy egy. A $g$ tehát éppen olyan függvény, mint amilyeneket a listának tartalmaznia kellene.

Ha a lista teljes, akkor létezik olyan $k$ sorszám, amelyre $g=f_k$. Két azonos függvény minden bemeneten azonos értéket ad. Helyettesítsük be éppen a $k$ számot.

$$f_k(k)=g(k)=1-f_k(k).$$

Ha $f_k(k)=0$, az egyenlet szerint $0=1$. Ha $f_k(k)=1$, akkor $1=0$. Mindkét eset lehetetlen. A teljesség feltételezése tehát ellentmondásra vezetett.

**Miért nem segít a lista bővítése?** A laborban nyomd meg az „A hiányzó sor felvétele” gombot. A korábbi `10100` kezdetű sort most nullával folytatjuk. A hatodik sor `101000`, az új ellenátló `101001` lesz. A kibővített lista ellen már másik függvény tanúskodik.

A végtelen listánál nincs szükség arra, hogy eljussunk a lista végére. Ha valaki bármely konkrét $k$ indexre azt mondja, hogy ott szerepel $g$, rögtön meg tudjuk nevezni az eltérés helyét. Ez a bizonyítás ereje.

### 7. Miért van több függvény, mint program?

Legyen $\mathcal P$ a véges leírású programok halmaza, $\mathcal C$ a minden természetes bemeneten megálló, egy bitet visszaadó programok által kiszámított különböző függvények halmaza. Az összes matematikai bitértékű függvényt jelölje $\mathcal F$.

Egy determinisztikus program rögzített környezetben legfeljebb egy ilyen teljes függvényt határoz meg. Ugyanahhoz a függvényhez viszont több program is tartozhat. Az alábbi két függvény nemnegatív BigInt bemenetre ugyanazt a bitet adja.

```js
const egyik = n => Number(n % 2n);
const masik = n => Number(n & 1n);
console.log(egyik(17n), masik(17n)); // 1 1
```

A programok száma felső korlátot ad a kiszámítható függvények számára. Ugyanakkor minden $k$ természetes számhoz írhatunk programot, amely pontosan a $k$ bemenetre ad egyet. Ezek mind különböző függvények. Ezért $\mathcal C$ megszámlálhatóan végtelen.

$$|\mathcal C|=\aleph_0 < 2^{\aleph_0}=|\mathcal F|.$$

**Miért éppen $2^{\aleph_0}$?** Egy függvényhez rendeljük hozzá azoknak a bemeneteknek a halmazát, ahol egyet ad. Fordítva minden $S\subseteq\mathbb N$ halmazhoz tartozik egy karakterisztikus függvény, amely jelzi a tagságot. A függvények tehát kölcsönösen egyértelműen megfelelnek a természetes számok részhalmazainak.

A nem kiszámítható függvényekből is megszámlálhatatlanul sok van. Ha ezeket is listázhatnánk, a két listából felváltva választva minden függvényt felsorolhatnánk. Ez ellentmondana az előző tételnek.

### 8. Ha van képletünk, miért nincs kész programunk?

A diagonális szabály mindössze egy kivonásnak látszik. Mi történik, ha megpróbáljuk JavaScriptben megírni?

```js
function ellenatlo(lista, n) {
  return 1 - lista[n](n);
}
const peldak = [
  n => n % 2,
  n => 1,
  n => Number(n < 1)
];
console.log(ellenatlo(peldak, 2)); // 1
```

A példa működik a megadott három indexen. A `lista[n](n)` azonban két feladatot rejt. El kell érnünk az $n$-edik függvényt, és meg kell kapnunk annak válaszát az $n$ bemeneten.

**Első próbálkozás.** Soroljuk fel az összes programot, és futtassuk az $n$-ediket saját indexén. Ha ez a program örökké fut, az egyből sohasem lesz mit kivonnunk. Az így kapott eljárás részleges lehet.

**Második próbálkozás.** Tegyük fel, hogy van egy mindenütt kiszámítható $U(i,x)$ eljárás, amely mindig bitet ad, és a sorai között minden teljes kiszámítható bitfüggvény szerepel. Ekkor $d(n)=1-U(n,n)$ is teljes és kiszámítható. Tehát valamelyik $k$ sorban szerepelnie kell. A $k$ bemeneten ismét ellentmondást kapunk.

**A különbség.** A teljes kiszámítható függvények halmazának létezik matematikai értelemben vett megszámlálása. Nincs viszont olyan egységes, mindig megálló algoritmus, amely a sor és az oszlop indexéből egy ilyen teljes lista bármely értékét megadná. Maga a kivonás könnyű. A táblázat elérhetősége a döntő feltétel.

### 9. Egy konkrét kiszámíthatatlan függvény

A számossági bizonyítás megmutatta, hogy vannak kiszámíthatatlan függvények. Most nevezzünk meg egyet. Rögzítsük egy általános gépmodell programjainak hatékony számozását. A hibás kódokat értelmezhetjük egy rögzített, örökké futó programként.

Legyen $P_e$ az $e$ indexű program. Definiáljuk a saját indexen való megállás jelzőfüggvényét.

$$K(e)=\begin{cases}
1,&\text{ha }P_e(e)\text{ megáll},\\
0,&\text{ha }P_e(e)\text{ örökké fut}.
\end{cases}$$

A definíció minden indexhez pontosan egy bitet rendel. Tegyük fel, hogy létezik egy algoritmus, amely ezt a bitet mindig véges idő alatt kiszámítja. Készítsük el a következő $D$ programot.

```text
D(e):
    ha K(e) = 1:
        ismételj örökké
    különben:
        térj vissza 0-val
```

Mivel $D$ maga is véges program volna, lenne egy $d$ indexe. Vizsgáljuk meg a $D(d)$ futást.

| Feltételezett jóslat | Mit tesz $D(d)$? | Mi következne ebből? |
|---|---|---|
| $K(d)=1$ | örökké fut | $K(d)=0$ |
| $K(d)=0$ | megáll | $K(d)=1$ |

Mindkét jóslat hibás. A $K$ tehát jól definiált teljes matematikai függvény, de nincs minden bemeneten helyesen válaszoló programja.

**Kapcsolat Cantorral.** Mindkét érvben ugyanazt az indexet használjuk a sor és a bemenet kiválasztására. Cantornál egy bitet fordítottunk meg, itt a megjósolt megállási viselkedést. Az [I.4-01. részben](../04-kiegészítő-anyagok/04-01-elmelet.md) szereplő általános megállásvizsgáló ezt a speciális esetet is megoldaná.

### 10. Mit bizonyít egy futtatás?

A $K(e)=1$ válaszhoz van közvetlen bizonyíték. Indítsuk el a programot saját indexén. Ha megáll, láttuk a befejező lépést. A még futó program esetében viszont egy további lépés is megváltoztathatja a megfigyelésünket.

**4. kísérlet.** A [laborban](05-01-labor.html) négy szemléltető program indul. Először adj mindegyiknek körönként egy lépést, majd válts soros ütemezésre, és ismételd meg a kilenc kört. A táblázatban a számok a kapott lépések számát jelentik.

| Kilenc kör után | $P_0$ | $P_1$ | $P_2$ | $P_3$ |
|---|---:|---:|---:|---:|
| Felváltva | 2 | 9 | 4 | 9 |
| Sorban | 2 | 7 | 0 | 0 |

A soros futtatás elakad a második programnál. A felváltva haladó változat megtalálja a később sorra kerülő megálló programokat is. Végtelen listára az ötlet úgy terjeszthető ki, hogy az 1-től számozott $k$-adik körben az első $k$ program mindegyikének adunk egy lépést. Minden rögzített indexű program előbb-utóbb tetszőlegesen sok lépéshez jut, ha addig nem áll meg.

Így a megálló esetek felismerhetők. Az örökké futók általános eldöntéséhez továbbra sincs eljárásunk. A laborban $P_1$ viselkedését azért ismerjük, mert a szabályát is megadtuk.

**Zárófeladat.** Egy gép csak 64 bites bemeneteket fogad. Van-e rajta matematikailag meghatározott, de elvileg sem táblázatosítható bitfüggvény? Nincs. Egyetlen teljes táblázat $2^{64}$ bit, vagyis $2^{61}$ bájt lenne. A gyakorlati méretkorlát és az elvi kiszámíthatatlanság külön kérdés.

**Hazavihető gondolat.** Minden egyes bemenet végesen leírható. Attól még a végtelen sok bemenethez tartozó összes válaszra nem feltétlenül létezik egyetlen véges algoritmus.

[Interaktív labor](05-01-labor.html) · [Tartalomjegyzék](../jegyzet.md)
