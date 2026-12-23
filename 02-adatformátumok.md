# I.2. Adatformátumok, kódolás és számábrázolás

### <a id="s1"></a>I.2.1. Ugyanaz a nyolc bit, három különböző szám

Egy mérőműszerből a **11111101** bitsorozat érkezik. A kezelő szerint a kijelzőn −3 jelent meg, a fájlt olvasó program mégis 253-at ír ki. Melyikük téved? A kérdést addig nem dönthetjük el, amíg nem ismerjük az adat formátumát.

| Értelmezés | Művelet | Érték |
|---|---|---:|
| Előjel nélküli egész | A helyi értékek összege | 253 |
| Előjeles egész, kettes komplemens | $253-256$ | −3 |
| Előjeles fixpontos, négy törtbit | $-3/16$ | −0,1875 |

Az **adatformátum** megmondja, milyen mezőkből áll az adat, melyik hány bitet foglal el, milyen sorrendben következnek a bájtok, és mit jelentenek. A **kódolás** az értékekhez bitmintát rendel. A **dekódolás** az adott szabály szerint visszaolvassa az értéket. Egyes formátumokban két különböző bemenethez ugyanaz a kerekített érték tartozhat.

**Próbáld ki!** Nyisd meg az [interaktív bitnézegetőt](02-bitnezo.html). Válaszd az Int8 formátumot, írj be −3-at, majd kattints a bal szélső bitre. A bájt értéke ekkor 125 lesz. Kapcsold vissza a bitet, és figyeld meg a másik két értelmezést is.

![A −13,25 fixpontos, egyszeres és kettős pontosságú tárolásának mezői.](abrak/02-mezok.svg)

*A −13,25 három ábrázolása. A fixpontos sorban hexadecimális bájtok, alatta az előjelbit, a kitevőmező tízes értéke és a törtbitek kezdete látható. A szélességek szemléltető jellegűek.*

**A fejezet menete**

- [2–3.](#s2) Szöveg, bájtok és a JavaScript memórianézetei.
- [4–8.](#s4) Egész számok, túlcsordulás, bájtsorrend és bitműveletek.
- [9–13.](#s9) Törtszámok, IEEE 754 és a pontosság határai.
- [14–15.](#s14) BigInt, 64 bites egészek és tetszőleges hosszúságú bájtsorozatok.
- [16–17.](#s16) Mérési rekord és önellenőrző feladatok megoldásokkal.

A [futtatható JavaScript-példatár](02-szamok.cjs) a kódrészleteket a fejezet sorrendjében tartalmazza. A projektmappában a `node 02-szamok.cjs` parancs futtatja őket. Böngészőkonzolban a 3. oldal segédfüggvényeit másold be először. A kódban a tizedesjel pont, a magyar magyarázatban vessző.

### <a id="s2"></a>I.2.2. Szöveg, bináris adat és hexadecimális jelölés

A 65 számot egy bájtban tárolhatjuk. A „65” szöveg viszont két karakter. UTF-8 kódolással a 6 karakter kódja 54, az 5 karakteré 53. Ha egy távadótól a 65-ös bájt érkezik, ugyanaz a bájt UTF-8 szövegként az A betűt jelenti.

A hexadecimális számrendszerben a 0–9 után A, B, C, D, E, F következik. Mivel $16=2^4$, egy hexadecimális számjegy pontosan négy bitet ír le. A `0x` előtag a JavaScriptben tizenhatos, a `0b` kettes számrendszert jelöl.

$$
(0100\,0001)_2=(41)_{16}=4\cdot16+1=65.
$$

**Unicode és UTF-8.** A Unicode kódpontokat rendel a karakterekhez. Az UTF-8 szabálya mondja meg, hogyan lesz egy kódpontból egy–négy bájt. A JavaScript sztringjének hossza UTF-16 kódegységekben értendő. Egy kódpont akár két ilyen egységet is elfoglalhat.

```js
const utf8 = new TextEncoder();
const olvas = new TextDecoder("utf-8", { fatal: true });
console.log(0b01000001, 0x41, 65);       // 65 65 65
console.log([...utf8.encode("65")]);    // [54, 53]
console.log(olvas.decode(Uint8Array.of(65))); // A
console.log([...utf8.encode("ő")]);     // [197, 145]
console.log("😀".length, utf8.encode("😀").length); // 2 4
```

A `TextEncoder` UTF-8 bájtokat állít elő. A `TextDecoder` ezekből szöveget épít. A `fatal` beállítás hibás UTF-8 bemenetnél kivételt vált ki. A szögletes zárójelben szereplő három pont az elemeket egy új tömbbe teríti ki.

**Gyakorlati következmény.** Egy fájl több bájtból álló szövegmezőjéhez sokszor bájthosszt kell megadni. A „tű” két UTF-16 kódegységből, de három UTF-8 bájtból áll. Ha kettőt olvasunk, az utolsó karakter közepén állunk meg. A hossz mértékegysége is a formátum része.

### <a id="s3"></a>I.2.3. Mit olvasunk ki egy JavaScript-számból?

A JavaScript két beépített numerikus típusa a `Number` és a `BigInt`. A `42`, a `42.0` és a `0x2A` ugyanaz a Number-érték. A `42n` már BigInt. A Number számolási modellje az IEEE 754 kettős pontosságú bináris formátumára épül. A motor egy kis egészet belsőleg optimalizálva is tárolhat. A nyelv nem enged közvetlenül belenézni egy változó fizikai memóriacímére.

**A megoldás egy ellenőrzött bájtsorozat.** Az `ArrayBuffer` bájttároló. A `DataView` megadott formátum szerint írja és olvassa. A `Uint8Array` ugyanazt a tárat bájtonként mutatja. A későbbi példák is az alábbi segédfüggvényeket használják.

```js
function tar(formatum, ertek, kis = false) {
  const meret = Number(formatum.match(/\d+/)[0]) / 8;
  const nezet = new DataView(new ArrayBuffer(meret));
  nezet["set" + formatum](0, ertek, kis);
  return nezet;
}
function bajtok(v) {
  return new Uint8Array(v.buffer, v.byteOffset, v.byteLength);
}
function kiir(v, alap = 2) {
  return Array.from(bajtok(v), b =>
    b.toString(alap).padStart(alap === 2 ? 8 : 2, "0")
  ).join(" ");
}
const pelda = tar("Float64", 42);
console.log(kiir(pelda, 16)); // 40 45 00 00 00 00 00 00
console.log(kiir(tar("Uint8", 42))); // 00101010
```

A `tar` a formátumnévben lévő bitszámból kiszámítja a bájtok számát, majd a megfelelő írómetódust hívja. A 0 az első bájt eltolása. A `kis` kapcsoló alapértéke hamis, így több bájtnál a legnagyobb helyi értékű bájt kerül előre.

**Három külön művelet.** A `(42).toString(2)` a szám kettes számrendszerbeli szövegét adja. A `setFloat64` a Number értékét nyolc bájtra írja. A `setUint8` egy bájtra alakítja. A `kiir` már a ténylegesen beírt bájtokat formázza. Ezért a vezető nullákat is látjuk.

### <a id="s4"></a>I.2.4. Előjel nélküli 8 bites egész – Uint8

Nyolc biten minden pozíción két érték közül választhatunk. Összesen $2^8=256$ mintázatunk van. Az első a nulla, az utolsó $2^8-1=255$. Jobbról balra haladva minden helyi érték kétszerese az előzőnek.

| Bit sorszáma | 7 | 6 | 5 | 4 | 3 | 2 | 1 | 0 |
|---|---:|---:|---:|---:|---:|---:|---:|---:|
| Helyi érték | 128 | 64 | 32 | 16 | 8 | 4 | 2 | 1 |
| A 173 bitjei | 1 | 0 | 1 | 0 | 1 | 1 | 0 | 1 |

A 173-ból kivonjuk a legnagyobb beleférő kettőhatványt, a 128-at. A maradék 45. A 64 már túl nagy, a 32 után 13 marad. Ezt a 8, 4 és 1 összege adja. A kész bájt hexadecimálisan AD.

$$
u=\sum_{i=0}^{7}b_i2^i=128+32+8+4+1=173.
$$

```js
const u8 = tar("Uint8", 173);
console.log(kiir(u8), u8.getUint8(0)); // 10101101 173
console.log(kiir(tar("Uint8", 256)));  // 00000000
console.log(kiir(tar("Uint8", -1)));   // 11111111
console.log(tar("Uint8", 12.9).getUint8(0)); // 12
console.log(new Uint8ClampedArray([300, -1, 2.5, 3.5]));
// [255, 0, 2, 4]
```

**Mi történt 256-nál?** A 256 kettes alakja kilenc bitet igényel. A szokásos egész nézetekbe írás a véges szám törtrészét nulla felé elhagyja, majd az alsó nyolc bitet tartja meg. Így a 256-ból 0, a −1-ből 255 lesz. A `255 + 1` kifejezés önmagában 256-ot ad, csak a bájtba íráskor változik meg.

A képfeldolgozásban használt `Uint8ClampedArray` a tartomány szélére korlátozza az értéket, majd a legközelebbi egészhez kerekít, pontos félúton a pároshoz. Ezért egy túl fényes pixel 255 marad, és nem fordul át sötétbe.


### <a id="s5"></a>I.2.5. Előjeles 8 bites egész – kettes komplemens

A negatív értékeknek is helyet kell biztosítani ugyanabban a 256 mintázatban. Kettes komplemensnél a legfelső bit helyi értéke $-128$, a többi változatlan. Az előjeles tartomány −128-tól +127-ig terjed.

$$
s=-b_7\,2^7+\sum_{i=0}^{6}b_i2^i
=\begin{cases}u,&u<128,\\u-256,&u\geq128.\end{cases}
$$

**A −37 előállítása.** A +37 nyolcbites alakja 00100101. Fordítsunk meg minden bitet, így 11011010-et kapunk. Adjunk hozzá egyet. Az eredmény 11011011. Ugyanezt kapjuk $256-37=219$ előjel nélküli kódjából is.

| Bitminta | Uint8 | Int8 |
|---|---:|---:|
| 01111111 | 127 | 127 |
| 10000000 | 128 | −128 |
| 11011011 | 219 | −37 |
| 11111111 | 255 | −1 |

```js
const i8 = tar("Int8", -37);
console.log(kiir(i8));               // 11011011
console.log(i8.getInt8(0));          // -37
console.log(i8.getUint8(0));         // 219
console.log((~37 + 1) & 255);        // 219
console.log(tar("Int8", 127 + 1).getInt8(0)); // -128
```

A két olvasás ugyanazt a bájtot érinti. A bitek megváltoztatása nélkül két különböző számot kaptunk. A `~` megfordítja a biteket, az `& 255` csak a nyolc legalsót engedi át.

**Miért működik az összeadás?** A −37 kódjához adjuk hozzá 40-et. A $219+40=259$ alsó nyolc bitje a 3-at adja, ami a helyes előjeles eredmény. A 127 és 1 összege viszont kívül esik a tartományon. A tárolt −128 ekkor túlcsordulás eredménye. A −128 ellentettje szintén nem fér el Int8-ban, mert +128-hoz már szélesebb előjeles típus kell.

### <a id="s6"></a>I.2.6. 16 és 32 bit – tartomány és előjelkiterjesztés

Ha egy mérés értéke 1000, egyetlen bájt kevés. A 16 bites mező két, a 32 bites négy bájtból áll. Az $n$ bites előjel nélküli tartomány $0$ és $2^n-1$, az előjeles $-2^{n-1}$ és $2^{n-1}-1$ között van.

| Formátum | Minimum | Maximum |
|---|---:|---:|
| Uint16 | 0 | 65 535 |
| Int16 | −32 768 | 32 767 |
| Uint32 | 0 | 4 294 967 295 |
| Int32 | −2 147 483 648 | 2 147 483 647 |

**Hogyan lesz a −37-ből négy bájt?** Ha egy negatív, kettes komplemensű számot szélesebb mezőn ugyanazzal az értékkel akarunk tárolni, balról egyesekkel egészítjük ki. A pozitív értékeket nullákkal. Ezt nevezzük előjelkiterjesztésnek.

```js
for (const f of ["Int8", "Int16", "Int32"]) {
  const v = tar(f, -37);
  console.log(f, kiir(v, 16), v["get" + f](0));
}
// Int8  db          -37
// Int16 ff db       -37
// Int32 ff ff ff db -37
const a16 = tar("Uint16", 50_000);
console.log(kiir(a16), a16.getInt16(0)); // 11000011 01010000 -15536
const a32 = tar("Uint32", 4_000_000_000);
console.log(kiir(a32, 16), a32.getInt32(0)); // ee 6b 28 00 -294967296
```

Az 50 000 ugyan elfér Uint16-ban, de az előjeles olvasáskor $50\,000-65\,536=-15\,536$ adódik. Ha hibás méretű adatot nem szabad elfogadni, írás előtt ellenőrizzük, hogy egész-e, és belefér-e a kiválasztott tartományba.

**MSc-mélyítés.** A negatív $s$ szám $n$ bites előjel nélküli kódja $2^n+s$. Ha $m>n$, akkor az új kódhoz $2^m-2^n$ értéket kell hozzáadni. Ennek pontosan az $n$ és $m-1$ közötti bitjei egyesek. Ez bizonyítja az előjelkiterjesztési szabályt.

### <a id="s7"></a>I.2.7. Bájtsorrend és ugyanazon tár többféle olvasata

A 16 bites 0x1234 értéke $18\cdot256+52=4660$. Ha két egymást követő memóriacímet használunk, melyikre kerüljön a 18-as és melyikre az 52-es bájt?

| Cím | 0 | 1 | 2 | 3 |
|---|---|---|---|---|
| 0x12345678, big-endian | 12 | 34 | 56 | 78 |
| 0x12345678, little-endian | 78 | 56 | 34 | 12 |

A táblázat hexadecimális bájtokat mutat. Big-endian sorrendben a legnagyobb, little-endian sorrendben a legkisebb helyi értékű bájt áll az első címen. A bájton belüli bitmintát nem fordítjuk meg.

```js
const sorrend = tar("Uint32", 0x12345678, true);
console.log(kiir(sorrend, 16));              // 78 56 34 12
console.log(sorrend.getUint32(0, true).toString(16));  // 12345678
console.log(sorrend.getUint32(0, false).toString(16)); // 78563412
const ketBajt = tar("Uint16", 0x1234, false);
console.log(ketBajt.getUint16(0, true));   // 13330
bajtok(ketBajt)[1] = 0xff;
console.log(ketBajt.getUint16(0, false));  // 4863
```

A `DataView` több-bájtos műveleteinél a `true` jelenti a kis helyi értékű bájttal kezdődő sorrendet. A paraméter elhagyása big-endian műveletet ad. Az utolsó példában a bájtnézeten keresztül átírtuk a 34-et FF-re. A másik nézet azonnal 0x12FF-et lát, mert a két nézet közös tárolót használ.

**Gyakorlati próba.** A 34 12 bájtpár lehet 4660 vagy 13 330 is. A formátum leírása dönti el, melyik helyes. Az előző fejezet ZIP-példájában a fejléc több-bájtos egész mezőit little-endian sorrendben kellett értelmezni. A `Uint16Array` ezzel szemben a futtató rendszer saját bájtsorrendjét követi. Hordozható fájlolvasásnál célszerű a sorrendet kifejezetten megadni.

### <a id="s8"></a>I.2.8. Bitek kiválasztása, átírása és eltolása

Egy műszer állapotbájtjának 0. bitje az üzemkész állapotot, 1. bitje a hibát, a 2–4. bitek az üzemmódot jelölik. A bitpozíciókat jobbról, nullától számozzuk. Egy **maszk** egyesei megjelölik, mely bitekkel akarunk dolgozni.

| Művelet | Hatás egy kijelölt biten |
|---|---|
| ÉS, `&` | A maszk nullái törlik a többi bitet |
| VAGY, `\|` | A maszk egyesei 1-re állítanak |
| Kizáró vagy, `^` | A maszk egyesei megfordítják az értéket |
| Negálás, `~` | A teljes operandus bitjeit megfordítja |

```js
let allapot = 0b00010101;
console.log((allapot & 1) !== 0);   // true
console.log((allapot >>> 2) & 7);   // 5
allapot |= 1 << 1;                 // hibajelzés be
console.log(kiir(tar("Uint8", allapot))); // 00010111
allapot &= ~(1 << 1);              // hibajelzés ki
allapot ^= 1;                      // üzemkész bit váltása
console.log(kiir(tar("Uint8", allapot))); // 00010100
console.log(-8 >> 1, -8 >>> 1);    // -4 2147483644
console.log(1 << 32, 2 ** 32);     // 1 4294967296
```

A `>>> 2` eltolja a kívánt mezőt a jobb szélre. A 7 kettes alakja 111, így az ÉS művelet pontosan három bitet hagy meg. Az eredeti bájt ettől nem változik. A `|=`, `&=` és `^=` viszont visszaírja az eredményt a változóba.

**A JavaScript fontos korlátja.** Number operandusokkal a bitműveletek 32 bites egészekkel dolgoznak. A `>>` előjelet terjeszt ki, a `>>>` balról nullákat ír és előjel nélküli eredményt ad. Az eltolásból az alsó öt bit számít, ezért 32 helyett nulla hellyel történik az utolsó balra tolás. A `^` kizáró vagy, a hatványozás jele `**`. A 64 bites Number-érték nyers bitmintájának vizsgálatához más módszerre lesz szükség.


### <a id="s9"></a>I.2.9. Fixpontos törtek – a bináris pont helye

A kettes számrendszerben a ponttól jobbra az első helyi érték $1/2$, a második $1/4$, majd $1/8$ következik. A $13{,}25$ binárisan $1101{,}01_2$, mert $8+4+1+1/4=13{,}25$. Fixpontos ábrázolásnál előre megállapodunk a törtbitek számában. A tárolt egészben a pontnak nincs külön bitje.

Legyen a tároló előjeles, 16 bites, és válasszunk nyolc törtbitet. Az alábbi képletekben $f$ a törtbitek száma, $k$ a tárolt egész és $\hat x$ a visszaolvasott szám.

$$
k=\operatorname{round}(x\,2^f),\qquad
\hat x=k\,2^{-f},\qquad \Delta=2^{-f}.
$$

A −13,25 kódolásához $-13{,}25\cdot256=-3392$. A 16 bites kettes komplemensű kód $65536-3392=62144$, azaz F2 C0. Visszafelé a felső bájt előjelesen −14, az alsó bájt $192/256=0{,}75$, összegük −13,25.

```js
function fix16(x, f = 8) {
  if (!Number.isInteger(f) || f < 0 || f > 15)
    throw new RangeError("Érvénytelen törtbitszám");
  const k = Math.round(x * 2 ** f);
  if (!Number.isFinite(k) || k < -32768 || k > 32767)
    throw new RangeError("Nem fér el 16 biten");
  return tar("Int16", k);
}
const fx = fix16(-13.25);
console.log(kiir(fx), fx.getInt16(0) / 256); // 11110010 11000000 -13.25
console.log(fix16(0.1).getInt16(0) / 256);   // 0.1015625
```

A tartomány $[-128,\ 127{,}99609375]$, a lépés $1/256$. A 0,1 értéket itt 26/256 közelíti. A `Math.round` pontos félúton a nagyobb számot választja, például −1,5-ből −1 lesz.

**Műveletek.** Azonos skálájú kódokat összeadhatunk, ha az eredmény elfér. Szorzáskor a skálatényező is négyzetre emelkedik. Az 1,5 és 2 kódja 384 és 512. Az eredmény kódja $384\cdot512/256=768$, ami 3-at jelent. A köztes szorzatnak több bit kell, mint a végeredménynek.

### <a id="s10"></a>I.2.10. IEEE 754 – a 32 bites lebegőpontos szám

A fixpontos ábrázolásnál azonos a szomszédos értékek távolsága. A lebegőpontos formátum egy skálatényezőt is tárol. A tízes tudományos jelölésben $1325=1{,}325\cdot10^3$. A bináris megfelelője a −13,25 példáján

$$
-1101{,}01_2=-1{,}10101_2\cdot2^3.
$$

A **binary32** formátum 1 előjelbitből, 8 kitevőbitből és 23 törtbitből áll. Az előjelbit legyen $s$, a kitevőmező előjel nélküli értéke $E$, a törtmező egész értéke $F$. Normál számnál $1\leq E\leq254$, és

$$
x=(-1)^s\left(1+\frac{F}{2^{23}}\right)2^{E-127}.
$$

A normalizált alakban a pont előtt mindig egyes áll. Ezt a rejtett vezető bitet nem kell tárolni. A 23 tárolt törtbit így 24 bitnyi pontosságot ad. A kitevőt 127-tel eltolva tároljuk, ezért $E=3+127=130$.

| Előjel | Kitevőmező | Törtmező |
|---|---|---|
| 1 | 10000010 | 10101000000000000000000 |

```js
const f32 = tar("Float32", -13.25);
const w32 = f32.getUint32(0, false);
console.log(kiir(f32, 16));            // c1 54 00 00
console.log(w32 >>> 31);              // 1
console.log((w32 >>> 23) & 255);       // 130
console.log((w32 & 0x7fffff) / 2**23); // 0.65625
console.log(f32.getFloat32(0));        // -13.25
console.log(Math.fround(0.1));         // 0.10000000149011612
```

A visszaszámítás $-(1+0{,}65625)\cdot8=-13{,}25$. A `getUint32` pontosan ugyanazokat a biteket adta vissza egész számként. A `Math.fround` egy Number értéket a legközelebbi binary32 értékre kerekít, de az eredmény típusa továbbra is Number. A 0,1 példáján látszik, hogy a kisebb tárolási méret a pontosságot is érinti.

### <a id="s11"></a>I.2.11. A JavaScript Number 64 bitjének kiolvasása

A **binary64** formátumban az előjel után 11 kitevőbit és 52 törtbit következik. A normál számoknál a rejtett vezető egyessel 53 értékes bináris számjegyet kapunk. A kitevő eltolása 1023.

$$
x=(-1)^s\left(1+\frac{F}{2^{52}}\right)2^{E-1023},
\qquad 1\leq E\leq2046.
$$

A −13,25 normalizált alakja ugyanaz, mint az előző oldalon. A kitevőmező azonban $3+1023=1026$, vagyis 10000000010. A törtmező első öt bitje 10101, a többi nulla. A nyolc bájtot egy 64 bites előjel nélküli BigInt értékként olvassuk vissza, így a 32 bites bitműveletek korlátja nem okoz adatvesztést.

```js
function mezo64(x) {
  const v = tar("Float64", x);
  const w = v.getBigUint64(0, false);
  const s = Number(w >> 63n);
  const E = Number((w >> 52n) & 0x7ffn);
  const F = w & ((1n << 52n) - 1n);
  return { s, E, F, hex: kiir(v, 16) };
}
const m = mezo64(-13.25);
console.log(m.hex); // c0 2a 80 00 00 00 00 00
console.log(m.s, m.E, m.F); // 1 1026 2955487255461888n
console.log((-1)**m.s * (1 + Number(m.F)/2**52)
            * 2**(m.E - 1023)); // -13.25
console.log(mezo64(0.1).hex); // 3f b9 99 99 99 99 99 9a
```

**Miért pontos a visszaalakítás?** Az $F$ legfeljebb 52 bites, ezért Number-ként is pontosan ábrázolható. A teljes nyers 64 bites egészre ez már nem igaz. Az `n` végződés a BigInt literál jele, például `1n`. A jobb oldali eltolás mértéke is BigInt, amikor a bal oldali érték BigInt.

**Kísérlet.** A bitnézegetőben írd be az 1-et Float64 formátumban. Kapcsold át a jobb szélső törtbitet. Az érték $1+2^{-52}$ lesz. Ha inkább csak a legfelső bitet váltod át, −1-et kapsz. Az előjel itt másként működik, mint a kettes komplemensnél.

### <a id="s12"></a>I.2.12. Nulla, szubnormális szám, végtelen és NaN

A lebegőpontos kódolásban két kitevőmező különleges jelentésű. A csupa nulla kitevőmező a nullának és a szubnormális számoknak van fenntartva. A csupa egyes kitevőmező a végteleneket és a NaN értékeket jelzi. A táblázat a 64 bites formátumra vonatkozik.

| Kitevőmező | Törtmező | Jelentés |
|---|---|---|
| 0 | 0 | $+0$ vagy $-0$ |
| 0 | nem nulla | Szubnormális szám |
| 1–2046 | tetszőleges | Normál véges szám |
| 2047 | 0 | $+\infty$ vagy $-\infty$ |
| 2047 | nem nulla | NaN, érvénytelen számeredmény |

**Mi történik a nulla közelében?** A legkisebb pozitív normál érték $2^{-1022}$. Ennél kisebb számoknál a vezető bit nulla, a skálát rögzítjük. A szubnormális érték $(-1)^s F\cdot2^{-1074}$. A legkisebb pozitív lépés így $2^{-1074}$, amelyet a JavaScript `Number.MIN_VALUE` néven ér el. A legnegatívabb véges szám `-Number.MAX_VALUE`.

```js
for (const x of [0, -0, Number.MIN_VALUE, 2**-1022,
                 Infinity, -Infinity, NaN]) {
  const { s, E, F, hex } = mezo64(x);
  console.log(x, s, E, F, hex);
}
console.log(0 === -0, Object.is(0, -0)); // true false
console.log(1 / -0, 0 / 0);             // -Infinity NaN
console.log(Number.isNaN(0 / 0));       // true
console.log(Number.MIN_VALUE / 2);      // 0
```

A két nulla számszerű összehasonlításban egyenlő, de az előjel megmaradhat. A NaN még önmagával sem egyenlő a `===` szerint. Vizsgálatára a `Number.isNaN` használható.

**Fontos a bitnézegetőben.** Sokféle bitminta jelent NaN-t. Ha egy konkrét NaN-mintát Number-ként kiolvasunk, majd ismét kiírunk, a bitazonosság nem garantált. A nyers bájtokat külön kell megőrizni. A bitnézegető a kézi bitmódosításkor ezért közvetlenül a tárolót változtatja.


### <a id="s13"></a>I.2.13. Kerekítési hiba és az egész számok pontossági határa

A tizedes 0,1 bináris alakját ismételt kettővel szorzással kaphatjuk meg. Minden lépésben az egész rész lesz a következő bit, a törtrésszel folytatjuk. A 0,1-ből 0,2, majd 0,4, 0,8, 1,6 és 1,2 lesz. A maradék ismét 0,2, így a sorozat periodikus.

$$
0{,}1_{10}=0{,}0001100110011\ldots{}_2.
$$

Egyszerűsített közönséges törtnek akkor véges a kettes számrendszerbeli alakja, ha a nevező kettőhatvány. Az $1/10$ nevezőjében 5 is van. A számítógép ezért a végtelen alakhoz közeli tárolható értéket választ. A kijelzés gyakran a rövid 0.1 szöveget mutatja, mert ez ugyanarra a Number-értékre olvasható vissza.

```js
console.log((0.1).toPrecision(20)); // 0.10000000000000000555
console.log(0.1 + 0.2);             // 0.30000000000000004
console.log(mezo64(0.3).hex);       // 3f d3 33 33 33 33 33 33
console.log(mezo64(0.1 + 0.2).hex); // 3f d3 33 33 33 33 33 34
console.log(Number.EPSILON === 2**-52); // true
console.log(2**53 === 2**53 + 1);       // true
console.log(Number.isSafeInteger(2**53)); // false
```

A két 0,3 körüli eredmény szomszédos bitmintát kapott. Egy normál $[2^e,2^{e+1})$ intervallumban a binary64 lépésköze $2^{e-52}$. Az 1 fölötti első lépés a `Number.EPSILON`. A $2^{53}$ értéktől a következő ilyen intervallumban a lépés már 2.

Ezért maga a $2^{53}$ pontos, a nála eggyel nagyobb egész viszont félúton fekszik két tárolható érték között. A legközelebbire, döntetlennél páros utolsó bitre kerekítés az előbbit adja. A legnagyobb biztonságos egész $2^{53}-1$.

**Összehasonlítás.** Mért értékeknél az elfogadható hibát az alkalmazás pontossága alapján válasszuk. A $|a-b|\leq\max(\varepsilon_{\rm abs},\varepsilon_{\rm rel}\max(|a|,|b|))$ feltétel véges számokra a nulla közelében abszolút, nagy értékeknél relatív tűrést is kezel.

### <a id="s14"></a>I.2.14. BigInt és a 64 bites egészek

Egy adatbázis azonosítója 9007199254740993. Ha a program először Number-ként olvassa be, az eggyel kisebb értéket kapja. Az utólagos típusváltás már nem tudja kitalálni az elveszett bitet. A BigInt literál vagy a tizedes szövegből közvetlenül felépített BigInt megőrzi az egész értéket.

```js
const id = BigInt("9007199254740993");
console.log(id === 9007199254740993n); // true
console.log(BigInt(Number(id)));       // 9007199254740992n
const u64 = tar("BigUint64", id);
console.log(kiir(u64, 16));            // 00 20 00 00 00 00 00 01
console.log(u64.getBigUint64(0));      // 9007199254740993n
const i64 = tar("BigInt64", -3n);
console.log(kiir(i64, 16));            // ff ff ff ff ff ff ff fd
console.log(i64.getBigUint64(0));      // 18446744073709551613n
console.log(BigInt.asIntN(8, 253n));   // -3n
console.log(BigInt.asUintN(8, -3n));   // 253n
console.log(-7n / 3n);                 // -2n
```

A `BigInt` egész aritmetikát biztosít, a méretet a megvalósítás és az erőforrások korlátozzák. A `BigInt64` és a `BigUint64` ezzel szemben rögzített hosszúságú tárolási módok. Mindkettő nyolc bájtot ír, a többletbiteket elhagyja.

| Ábrázolás | Pontosan tárolható egész tartomány |
|---|---|
| Number, biztonságos egészek | $-(2^{53}-1)$ és $2^{53}-1$ között |
| BigInt64 | $-2^{63}$ és $2^{63}-1$ között |
| BigUint64 | 0 és $2^{64}-1$ között |

**Típuskeverés.** Az `id + 1` kivételt vált ki. Helyesen `id + 1n`. A BigInt osztása nulla felé csonkít. A negatív BigInt `toString(2)` eredménye előjeles szöveg, például −3 esetén `-11`. Kettes komplemenshez előbb válasszunk szélességet. A `BigInt.asUintN` pontosan ezt teszi.

### <a id="s15"></a>I.2.15. Nagy egészek bájtonkénti tárolása

Mekkora tárterület kell a $2^{100}+3$ számhoz? A legmagasabb egyes a 100. helyen van, a számozás nullánál kezdődik, tehát 101 bitre van szükségünk. Nyolccal osztva és felfelé kerekítve 13 bájtot kapunk. A legelső bájt három kihasználatlan felső bitje nulla.

A JavaScript a BigInt motoron belüli tárolását nem teszi hozzáférhetővé. Hordozható adatformátumot magunk választhatunk. Az alábbi eljárás előjel nélküli, minimális hosszúságú big-endian sorozatot készít. A nullát egyetlen 00 bájt jelöli.

```js
function nagyBajtok(n) {
  if (typeof n !== "bigint" || n < 0n)
    throw new RangeError("Nemnegatív BigInt kell");
  const a = [];
  do {
    a.push(Number(n & 255n));
    n >>= 8n;
  } while (n !== 0n);
  return Uint8Array.from(a.reverse());
}
function nagyErtek(a) {
  let n = 0n;
  for (const b of a) n = (n << 8n) | BigInt(b);
  return n;
}
const nagy = (1n << 100n) + 3n;
const sor = nagyBajtok(nagy);
console.log(sor.length, nagyErtek(sor) === nagy); // 13 true
console.log(kiir(sor, 16)); // 10 00 00 00 00 00 00 00 00 00 00 00 03
console.log(kiir(sor));     // az összes tárolt bit
```

A `255n` maszk az alsó nyolc bitet emeli ki. Minden lépésben 256-tal osztjuk a maradék egészet, ezért a bájtok fordított sorrendben keletkeznek. Visszaolvasáskor az addigi eredményt 256-tal szorozzuk, és hozzáadjuk a következő bájtot.

**Negatív nagy egészek.** Előjeles átvitelhez külön előjelmezőt vagy megállapodás szerinti kettes komplemenst használhatunk. A +128 minimális előjel nélküli alakja 80, előjeles kettes komplemensben viszont 00 80 kell, különben −128-nak látszana. Egymás után tárolt változó hosszúságú számoknál a bájthosszt vagy a határjelölést is közölni kell.

### <a id="s16"></a>I.2.16. Összetett adatformátum – egy mérési rekord

A bevezető fejezet hűtőjének méréseit bináris rekordokban tároljuk. Az azonosító előjel nélküli 16 bites egész, a hőmérséklet előjeles, nyolc törtbites fixpontos szám. Az időt az indulás óta eltelt másodpercekben tároljuk. A példában a több-bájtos mezők little-endian sorrendűek.

| Eltolás | Hossz | Mező | Példa |
|---|---:|---|---:|
| 0 | 1 | Formátumverzió, Uint8 | 1 |
| 1 | 2 | Azonosító, Uint16 | 4660 |
| 3 | 2 | Hőmérséklet, Int16 / 256 | −13,25 °C |
| 5 | 4 | Eltelt idő, Uint32 | 3600 s |
| 9 | 1 | Állapot, 0. bit jelzi az érvényességet | 1 |

```js
const rekord = new DataView(new ArrayBuffer(10));
rekord.setUint8(0, 1);
rekord.setUint16(1, 4660, true);
rekord.setInt16(3, fix16(-13.25).getInt16(0), true);
rekord.setUint32(5, 3600, true);
rekord.setUint8(9, 1);
console.log(kiir(rekord, 16)); // 01 34 12 c0 f2 10 0e 00 00 01
if (rekord.byteLength !== 10 || rekord.getUint8(0) !== 1)
  throw new Error("Ismeretlen rekord");
const meres = {
  id: rekord.getUint16(1, true),
  homerseklet: rekord.getInt16(3, true) / 256,
  masodperc: rekord.getUint32(5, true),
  ervenyes: Boolean(rekord.getUint8(9) & 1)
};
console.log(meres);
```

A `DataView` tetszőleges bájteltolást megenged, ha az egész mező belefér a nézetbe. Ezért a kétbájtos azonosító az 1. címen kezdődhet. Egy `Uint16Array` nézet kezdőcímének viszont kettővel oszthatónak kell lennie.

**Hibakeresés.** Ha a hőmérsékletet előjel nélkül olvassuk, 242,75 °C-ot kapunk. Ha a helyes Int16 típussal, de fordított sorrendben, akkor a kód 0xC0F2, az érték −63,0546875 °C. Mindkét hiba formailag értelmes számot eredményez. Ezért különösen fontos a mezőleírás és az ismert bájtsorozattal végzett teszt.


### <a id="s17"></a>I.2.17. Önellenőrzés és megoldások

**1. Egy bájt, két olvasat.** A tárolt minta 10010110. Mennyi Uint8 és Int8 formátumban? Melyik egyetlen bitet változtatnád meg ahhoz, hogy az előjel nélküli érték 22 legyen?

**2. Bájtsorrend.** A memóriában egymás után FF 7F áll. Olvasd ki mindkét sorrendben előjeles 16 bites számként.

**3. Fixpont.** Tárold a −2,375 számot négy törtbites, előjeles 16 bites mezőben. Mit kapunk, ha tévedésből nyolc törtbittel olvassuk?

**4. Lebegőpont.** Egy binary32 szám előjele 1, kitevőmezője 128, törtmezője 0100…0. Mennyi az értéke?

**5. Pontosság.** Mi lesz a `Number(9007199254740993n)` és a `BigInt("9007199254740993")` eredménye? Miért?

**6. Adatformátum.** A 16. oldal rekordjának utolsó bájtja 04. Érvényesnek tekinthető-e a mérés az ott megadott szabály szerint?

#### Megoldások

1. $128+16+4+2=150$. Előjelesen $150-256=-106$. A legfelső, 7. bit törlése után 00010110, azaz 22 marad.
2. Little-endian sorrendben 0x7FFF, vagyis 32 767. Big-endian sorrendben 0xFF7F, ami $65\,407-65\,536=-129$.
3. A nyers egész $-2{,}375\cdot16=-38$. Kettes komplemensű kódja 0xFFDA. Nyolc törtbittel $-38/256=-0{,}1484375$. A bitsorozat közben nem változott.
4. A valódi kitevő $128-127=1$. A törtmező első helyén nulla, a másodikon egyes áll, ezért a szorzótényező 1,25. Az eredmény $-1{,}25\cdot2=-2{,}5$.
5. A Number eredménye 9007199254740992, a BigInt-é 9007199254740993n. Az első érték kerekített, a második az eredeti egész.
6. A 04 minta 00000100. A 0. bit nulla, így a mérés érvénytelen. A teljes bájt nem nulla volta önmagában kevés.

**További olvasmány.** [ECMAScript – numerikus típusok](https://tc39.es/ecma262/2026/#sec-ecmascript-language-types) · [DataView](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/DataView) · [BigInt](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/BigInt) · [Biztonságos egészek](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Number/MAX_SAFE_INTEGER)

**Kutatási kiegészítések**

- [I.2-01. Egzakt összegzés](02-kiegészítő-anyagok/02-01-egzakt-osszegzes.md) · [PDF](02-kiegészítő-anyagok/02-01-egzakt-osszegzes.pdf) · [JavaScript](02-kiegészítő-anyagok/02-01-egzakt-osszegzes.cjs)
- [I.2-02. Egy teljes összeadó, két számértelmezés](02-kiegészítő-anyagok/02-02-osszeado.md) · [PDF](02-kiegészítő-anyagok/02-02-osszeado.pdf) · [Bitlabor](02-kiegészítő-anyagok/02-02-osszeado.html) · [Ellenőrzés](02-kiegészítő-anyagok/02-02-ellenorzes.cjs)


