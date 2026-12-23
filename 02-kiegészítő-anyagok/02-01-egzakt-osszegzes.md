# I.2-01. Egzakt összegzés és reprodukálható lebegőpontos számítások

### 1. Hol veszett el az egyes?

*Posztdoktori kiegészítés a számábrázoláshoz · [JavaScript-kísérlet](02-01-egzakt-osszegzes.cjs)*

Egy mérés eredményét két nagy, ellentétes előjelű korrekcióval módosítjuk. A korrekciók pontosan kioltják egymást. Szabad-e az egyik korrekciót a mérési adathoz adni, mielőtt a másik megérkezik? Legyen $A=2^{54}$, a mérési eredmény pedig 1. Mindhárom bemenet pontosan ábrázolható.

```js
const A = 2 ** 54;
console.log((A + 1) - A);   // 0
console.log((A - A) + 1);   // 1
console.log(A + (1 - A));   // 0
```

A [JavaScript Number típusa](https://tc39.es/ecma262/2026/#sec-ecmascript-language-types) az IEEE 754 binary64 értékkészletét használja. Normális számoknál a vezető egyessel együtt 53 értékes bináris számjegyünk van. A $[2^e,2^{e+1})$ intervallumban a rácslépés $2^{e-52}$. A kettőhatár két oldalán ezért különböznek a távolságok.

| Szomszéd | Eltérés $A$-tól | A 64 bit hexadecimálisan |
|---|---:|---|
| közvetlen előd | $-2$ | `434fffffffffffff` |
| $A$ | $0$ | `4350000000000000` |
| közvetlen utód | $+4$ | `4350000000000001` |

Az $A+1$ közelebb esik $A$-hoz, mint $A+4$-hez. Az $A-1$ éppen félúton van két érték között. Döntetlennél a páros utolsó megtartott bitű, azaz nullára végződő szignifikandusz nyer. Így mindkét esetben $A$ a kerekített abszolút érték.

Az első sorban a végső kivonás **pontosan** hajtódik végre. A kivonás láthatóvá teszi az előző művelet hibáját. Ennek diagnosztikai jelentősége van. Ha csak az utolsó művelet pontosságát növeljük, az elveszett információ már nem állítható helyre.

A továbbiakban külön kérdésként vizsgáljuk a feladat érzékenységét, az algoritmus hibáját és a végső bitminta megismételhetőségét.

### 2. Kondicionáltság és a műveleti fa

Legyen $S=\sum_{i=1}^n x_i\ne0$. Az egyes adatok egymástól függetlenül változhatnak a $|\Delta x_i|\le\varepsilon |x_i|$ korláton belül. A háromszög-egyenlőtlenségből kapott felső korlát elérhető, ha az összes perturbáció azonos irányú. A komponensenkénti relatív kondíciószám így

$$
\kappa_{\rm sum}=\sup_{\Delta x}\frac{|\sum_i\Delta x_i|}{\varepsilon |S|}
=\frac{\sum_i|x_i|}{|S|}.
$$

Azonos előjelű adatoknál ez 1. A nyitó példában $2^{55}+1$. Ha $S=0$, a relatív hibát nem értelmezzük. Használhatunk abszolút hibát vagy az abszolút értékek összegével normalizált hibát, ha a nevező pozitív.

**Hogyan lép be az algoritmus?** Legközelebbi értékre kerekítve, túlcsordulás nélkül, normális tartományban egy összeadás modellje $\operatorname{fl}(a+b)=(a+b)(1+\delta)$, ahol $|\delta|\le u=2^{-53}$. A `Number.EPSILON` ennek kétszerese, az 1 fölötti rácslépés.

Fejtsük ki rekurzívan az összeadási fát. Minden levél a gyökérig vezető $P_i$ út kerekítési tényezőit kapja szorzóként.

$$
\widehat S=\sum_i x_i\prod_{j\in P_i}(1+\delta_j),
\qquad d=\max_i |P_i|.
$$

Ha $du<1$, a szorzat eltérése 1-től legfeljebb $(1+u)^d-1\le du/(1-du)=\gamma_d$. Az utolsó lépéshez a binomiális sor tagjait geometriai sorral becsülhetjük. Ebből

$$
|\widehat S-S|\le\gamma_d\sum_i|x_i|,
\qquad
\frac{|\widehat S-S|}{|S|}\le\gamma_d\kappa_{\rm sum}.
$$

Balról jobbra haladva $d=n-1$, kiegyensúlyozott fán $d=\lceil\log_2 n\rceil$. A rövidebb út javítja a legrosszabb esetre adott garanciát. Egy konkrét permutációban viszont a mélyebb fa is párosíthat először pontosan kioltható tagokat.

Ez a levezetés egyúttal visszafelé végzett hibaelemzés. A számított eredmény egy közeli bemeneti vektor pontos összege. Rosszul kondicionált feladatnál már ez a kis bemeneti változás is nagy relatív eltérést okozhat. Lásd [Higham összegzési elemzését](https://nhigham.com/wp-content/uploads/2023/10/high93s.pdf).

### 3. A kerekítési maradék visszanyerése

Ha az összeadás mindkét operandusa még elérhető, két binary64 számmal pontosan leírhatjuk az összegüket. A Knuth-féle **TwoSum** transzformációban minden elemi művelet külön kerekedik.

```js
function twoSum(a,b) {
  const s=a+b,z=s-a;
  return [s,(a-(s-z))+(b-z)];
}
```

A visszaadott $(s,r)$ párra valós aritmetikában $s+r=a+b$. A tételhez legközelebbi értékre kerekítést, fokozatos alulcsordulást és túlcsordulásmentes köztes műveleteket feltételezünk. A zárójelek átrendezése érvénytelenítheti az azonosságot. A bizonyításban fontos a Sterbenz-lemma. Ha két pozitív lebegőpontos számra $x/2\le y\le 2x$, akkor a különbségük pontosan ábrázolható.

Az $a=A$, $b=1$ példában $s=A$, $z=0$. A két korrekció $A-(A-0)=0$ és $1-0=1$. Ha azonnal visszaadjuk az egyest $A$-hoz, ismét elveszítjük. A maradékot külön kell továbbvinni.

**Neumaier módszere.** A nagyobb abszolút értékű operandust előre véve elegendő a rövidebb FastTwoSum. A futó összeg legyen $s$, az új tag $x$, a kerekített összeg $t$. A maradékot egy második változó gyűjti.

```js
const t=s+x;
c += Math.abs(s)>=Math.abs(x) ? (s-t)+x : (x-t)+s;
s=t;
```

A végén `s+c` adja a közelítést. Az egyes maradékok pontosak, de a gyűjtésük közben újabb kerekítés történhet. Legyen $B=2^{108}$. Kövessük a $B,A,1,-A,-B$ sorozatot.

| Feldolgozott tag | Futó összeg | Új maradék | Tárolt korrekció |
|---|---:|---:|---:|
| $B$ | $B$ | 0 | 0 |
| $A$ | $B$ | $A$ | $A$ |
| 1 | $B$ | 1 | $A$ |
| $-A$ | $B$ | $-A$ | 0 |
| $-B$ | 0 | 0 | 0 |

A harmadik sorban ugyanaz a hiba jelent meg egy szinttel lejjebb. További maradékok kezelésére ad módszereket [Ogita, Rump és Oishi](https://ogilab.w.waseda.jp/ogita/math/doc/2005_OgRuOi.pdf).

### 4. A teljes binary64 értékkészlet mint fixpontos rács

Az alapfejezet fixpontos ábrázolását most szokatlan skálával használjuk. A legkisebb pozitív szubnormális szám $h=2^{-1074}$. Minden véges binary64 szám ennek egész számú többszöröse. Így a bemeneti értékekhez található egyetlen közös mértékegység, még akkor is, ha a nagyságrendjük több száz tízes kitevővel különbözik.

Legyen $b$ az előjelbit, $E$ a tárolt 11 bites kitevő, $F$ az 52 bites törtrész egész értéke. Normális számra az implicit vezető bitet is visszaállítva

$$
x=(-1)^b(2^{52}+F)2^{E-1023-52}
  =(-1)^b(2^{52}+F)2^{E-1}h.
$$

Ha $E=0$, nincs implicit egyes, így $x=(-1)^b Fh$. Az $E=2047$ mező a végteleneknek és a NaN értékeknek van fenntartva. Ezeket a kísérlet kizárja.

```js
const v = new DataView(new ArrayBuffer(8));
function units(x) {
  if (!Number.isFinite(x)) throw new RangeError("Véges Number szükséges");
  v.setFloat64(0, x, false);
  const w = v.getBigUint64(0, false);
  const E = (w >> 52n) & 2047n;
  const F = w & ((1n << 52n) - 1n);
  const N = E ? ((1n << 52n) + F) << (E - 1n) : F;
  return w >> 63n ? -N : N;
}
```

Mindkét hozzáférés nagy bájtsorrendű. A `DataView` a szabványos binary64 kódot állítja elő. A futtatómotor belső objektumelrendezése ettől független. Ellenőrzésként `units(1)` értéke $2^{1074}$, míg `units(Number.MIN_VALUE)` pontosan `1n`.

**Mekkora tár kell hozzá?** A legnagyobb véges értékhez $(2^{53}-1)2^{2045}<2^{2098}$ egység tartozik. Ezért $n\ge1$ tag esetén az abszolút összeghez legfeljebb $2098+\lceil\log_2 n\rceil$ bit elegendő, az előjelen felül. Egymillió tagnál ez 2118 bit, 265 bájtnyi nyers nagyságrendi tár. A JavaScript objektumai többletmemóriát igényelnek. A rögzített méretű részakkumulátorok hatékony kezelését [Neal tanulmánya](https://arxiv.org/abs/1505.05571) részletezi.

### 5. Egyetlen végső kerekítés és az egzakt skalárszorzat

Az egész akkumulátor értéke legyen $N2^{-p}$. Összegnél $p=1074$, szorzatok összegénél $p=2148$, hiszen $(Nh)(Mh)=NMh^2$. Legyen $L$ a nagyság bithossza. Annyi alsó bitet hagyunk el, hogy a megmaradó rész legfeljebb 53 bites legyen, és a legkisebb megmaradó helyi érték elérje a szubnormális rács lépését.

$$
s=\max(0,L-53,p-1074),\qquad |N|=q2^s+r,\quad 0\le r<2^s.
$$

A szomszédok távolsága az eredeti egységekben $r$ és $2^s-r$. Ha $2r>2^s$, növeljük $q$-t eggyel. Egyenlőségnél csak páratlan $q$ esetén növelünk. Az eredmény az eredeti előjellel vett $q2^{s-p}$. A növelés után $q$ legfeljebb $2^{53}$, ami még pontosan konvertálható. A legfelső határon a felkerekítés végtelent eredményezhet. Egzakt nullánál pozitív nullát választunk.

| Pontos érték | Kimenet | Döntés |
|---|---|---|
| $1+2^{-53}$ | $1$ | az alsó szomszéd páros |
| $1+3\cdot2^{-53}$ | $1+2^{-51}$ | a felső szomszéd páros |
| $-h/2$ | $-0$ | negatív érték nullára kerekedik |
| $3h/2$ | $2h$ | a második szubnormális érték |

**Geometriai következmény.** Legyen $a=2^{27}$, $u=(a+1,a)$ és $v=(a,a-1)$. Az orientációt a determináns előjele dönti el.

$$
D=u_xv_y-u_yv_x=(a+1)(a-1)-a^2=-1.
$$

Az első szorzat $2^{54}-1$, a nyitó példa felezőpontja. A második pontosan $2^{54}$. Külön kerekítve mindkét szorzat azonos. Egy algoritmus így tévesen kollineárisnak minősítheti a vektorokat.

```js
const a = 2 ** 27;
console.log(exact([(a+1)*(a-1),-a*a])); // 0
console.log(dot([a+1,-a],[a-1,a]));     // -1
```

Ha kizárólag az orientáció érdekes, az egész összeg előjelét közvetlenül vizsgáljuk. Például $u=(h,0)$ és $v=(0,h)$ esetén $D=h^2>0$, miközben még a helyesen kerekített binary64 eredmény is nulla. A geometriai hátteret [Shewchuk adaptív predikátumai](https://www.cs.cmu.edu/~quake/robust.html) mutatják be.

### 6. Kontrollált permutációs kísérlet

A [kísérleti programot](02-01-egzakt-osszegzes.cjs) a kiegészítések könyvtárában a `node 02-01-egzakt-osszegzes.cjs` paranccsal futtathatjuk. A program először a kerekítés határeseteit ellenőrzi, majd két rövid ellenpéldát és egy kísérleti táblázatot ír ki.

Minden próbában 16 példányt veszünk az $(A,1,-A)$ hármasból. A 48 tag pontos összege 16. A Fisher–Yates-keverés mindig az eredeti sorrendből indul. A 42-ről indított generátor állapota a próbák között folyamatosan változik.

$$
z_{k+1}=(1664525z_k+1013904223)\bmod 2^{32}.
$$

A $0,\ldots,i$ indexek közül a $\lfloor(i+1)z_{k+1}/2^{32}\rfloor$ indexet választjuk. Ugyanazt a permutációt kapja mind az öt eljárás. A MAE a 4096 abszolút hiba számtani átlaga.

| Eljárás | Pontos találat | Max. abszolút hiba | MAE |
|---|---:|---:|---:|
| Balról jobbra | 3 | 16 | 14,9436 |
| Felező rekurzív fa | 0 | 16 | 15,0593 |
| Kahan | 251 | 16 | 6,7927 |
| Neumaier | 4096 | 0 | 0 |
| Egész akkumulátor | 4096 | 0 | 0 |

Kahan algoritmusa a korábbi kerekítés becsült hibáját a következő tagból vonja ki. Az $A,1,-A$ sorozat második lépése után a hibaváltozó $-1$. A harmadik lépésben $-A+1$ visszakerekedik $-A$-ra. A Neumaier-változat ezt a korrekciót a végéig külön őrzi. Itt minden maradék kis egész, összegük messze az 53 bites határ alatt marad. A harmadik rész öttagú példája ezt a tulajdonságot szándékosan megsérti.

**Mire vonatkozik a pontosság?** Az `exact([0.1,0.2,-0.3])` eredménye $2^{-55}$. A három tárolt érték közös $2^{-55}$ egységben rendre $3602879701896397$, $7205759403792794$ és $-10808639105689190$. Az egész együtthatók összege 1. A tizedes törtek beolvasásakor keletkezett eltérést az egzakt összegzés megőrzi.

**Kutatási feladat.** Változtassuk a nagy tagot $2^k$ alakban, $k=48,\ldots,60$ között. Azonos permutációkon mérjük a helyes kerekítések arányát, a különböző kimeneti bitminták számát és a futásidőt. A bitazonos, de hibás kimenet is reprodukálható. Kontrollként ismételjük meg a mérést azonos előjelű tagokkal.

