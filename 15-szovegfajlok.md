# III.1. Szövegfájlok és karakterkódolás

### III.1.1. Mit tárol a szövegfájl?

Az **Árvíztűrő tükörfúrógép** kifejezésben mind a kilenc magyar ékezetes magánhangzó előfordul. Ha a két szót egyetlen szóközzel elválasztva mentjük, a fájl lehet 22, 31 vagy akár 46 bájtos is. A képernyőn közben ugyanazt a szöveget láthatjuk.

A fájlrendszer szempontjából a fájl bájtok sorozata. A szövegszerkesztőnek tudnia kell, hogyan lehet ezekből a bájtokból visszaállítani a szöveget. A mentéskor alkalmazott szabály a **karakterkódolás**, az olvasáskor végzett fordított művelet a **dekódolás**.

| Szint | Az ő betű példája |
| --- | --- |
| Absztrakt karakter | Kis latin o kettős éles ékezettel |
| Unicode-kódpont | `U+0151` |
| UTF-8-bájtsorozat | `C5 91` |
| UTF-16LE-bájtsorozat | `51 01` |
| Megjelenítés | A kiválasztott betűtípus ő betűképe |

A táblázatban a bájtokat hexadecimálisan jelöltük. Egy számjegy négy bitet jelent, így két számjegy pontosan egy bájtot ír le. A `C5` értéke tízes számrendszerben 12 · 16 + 5 = 197. A szóköz a táblázatban csak a bájtokat választja el.

A `.txt` kiterjesztés önmagában nem határozza meg a kódolást. A helyesen dekódolt szöveg megjelenítéséhez megfelelő betűkészlet is szükséges. Ha egyetlen jel helyén üres téglalap látszik, miközben másolás után egy másik alkalmazás helyesen jeleníti meg, érdemes a betűtípust is ellenőrizni.

### III.1.2. ASCII – hét bit és 128 lehetséges érték

Az ASCII hét biten ábrázol egy kódértéket. Minden bit kétféle állapotú lehet, így 2⁷ = 128 különböző érték adódik, 0-tól 127-ig. Nyolcbites bájtokban tárolva a legmagasabb helyi értékű bit nulla.

A 0–31 közötti értékek és a 127 vezérlőkódok. A 32–126 tartományban 95 nyomtatható karakter található a szóközzel együtt. A táblázat néhány fontos határpontot mutat.

| Karakter vagy funkció | Tízes | Hexa | Nyolc biten |
| --- | ---: | --- | --- |
| NUL | 0 | `00` | `00000000` |
| Vízszintes tabulátor | 9 | `09` | `00001001` |
| LF, soremelés | 10 | `0A` | `00001010` |
| CR, kocsivissza | 13 | `0D` | `00001101` |
| Szóköz | 32 | `20` | `00100000` |
| 0 számjegy | 48 | `30` | `00110000` |
| A | 65 | `41` | `01000001` |
| a | 97 | `61` | `01100001` |
| DEL | 127 | `7F` | `01111111` |

**A szám és a számjegyek különbsége.** A 42 érték egy előjel nélküli bájtban `2A`. A „42” szöveg két bájtot foglal, `34 32`. Az első bájt a 4, a második a 2 számjegy kódja. A számérték visszaállításához a program előbb a számjegyeket azonosítja, majd kiszámítja a 4 · 10 + 2 értéket.

Az ASCII-ban az `o` kódja `6F`. Az ó, ö és ő betűkhöz nincs külön kód. Az ékezetek elhagyása információvesztéssel jár. A „kor” és a „kór” így azonos alakúvá válik.

### III.1.3. ISO-8859-2 – a közép-európai Latin-2

Egy teljes bájt 256 különböző értéket vehet fel. Az ISO-8859-2 az ASCII nyomtatható karaktereit a megszokott helyükön őrzi meg, a `A0–FF` tartományban pedig további jeleket és közép-európai betűket helyez el. Minden ábrázolható karakter egy bájt hosszú.

| Kisbetű | Latin-2 | Unicode | Nagybetű | Latin-2 | Unicode |
| --- | --- | --- | --- | --- | --- |
| á | `E1` | `U+00E1` | Á | `C1` | `U+00C1` |
| é | `E9` | `U+00E9` | É | `C9` | `U+00C9` |
| í | `ED` | `U+00ED` | Í | `CD` | `U+00CD` |
| ó | `F3` | `U+00F3` | Ó | `D3` | `U+00D3` |
| ö | `F6` | `U+00F6` | Ö | `D6` | `U+00D6` |
| ő | `F5` | `U+0151` | Ő | `D5` | `U+0150` |
| ú | `FA` | `U+00FA` | Ú | `DA` | `U+00DA` |
| ü | `FC` | `U+00FC` | Ü | `DC` | `U+00DC` |
| ű | `FB` | `U+0171` | Ű | `DB` | `U+0170` |

**Miért lesz az ő helyén õ?** Az ISO-8859-1, más néven Latin-1, az `F5` bájthoz a hullámvonalas õ betűt rendeli. Ugyanígy az `FB` ott û. Latin-2 szöveget Latin-1-ként megnyitva így lesz a „tűrő” szóból „tûrõ”. A többi ékezetes betű hibátlan maradhat.

A Windows-1250 szintén közép-európai egybájtos kódolás. Az ő és az ű helye megegyezik a Latin-2 táblázatéval, más karaktereké eltérhet. A „nyolcbites” vagy „ANSI” megjelölés ezért nem elég egy régi fájl egyértelmű értelmezéséhez.

Forrás a [Unicode Consortium Latin-2 megfeleltetési táblázata](https://www.unicode.org/Public/MAPPINGS/ISO8859/8859-2.TXT).

### III.1.4. Unicode – karakterek, kódpontok és kódegységek

Egy magyar és görög szöveget, matematikai jeleket és hangjegyeket tartalmazó dokumentumhoz a 256 lehetséges bájtérték kevés. A Unicode közös számozást és a karakterek feldolgozásához szükséges tulajdonságokat határoz meg.

A **kódpont** a `U+0000` és `U+10FFFF` közötti egész szám. A `U+` utáni számjegyek hexadecimálisak. A tartomány 17 síkból áll, síkonként 65 536 hellyel. Ez összesen 1 114 112 lehetséges kódpont. Vannak köztük még ki nem osztott és különleges célra fenntartott helyek is.

| Példa | Kódpont | Elhelyezkedés |
| --- | --- | --- |
| A | `U+0041` | Alap többnyelvű sík |
| ő | `U+0151` | Alap többnyelvű sík |
| π | `U+03C0` | Alap többnyelvű sík |
| € | `U+20AC` | Alap többnyelvű sík |
| Mosolygó arc, 😀 | `U+1F600` | Első kiegészítő sík |

Az alap többnyelvű síkot gyakran BMP-nek rövidítik. A `U+D800–U+DFFF` tartomány 2048 kódpontját az UTF-16 páros ábrázolásához tartják fenn. A többi kódpontot **Unicode-skalárértéknek** nevezzük.

A **kódegység** egy adott kódolási forma alapegysége. UTF-8 esetén 8 bites, UTF-16 esetén 16 bites. Egy skalárértékhez több kódegység is tartozhat. A `U+1F600` jelölés például egyetlen kódpontot azonosít, amelyet az UTF-8 négy, az UTF-16 két kódegységgel ábrázol.

A tárolási mérettől külön kérdés, hány jelet érzékel az olvasó. Egy alapbetű és egy hozzá kapcsolódó ékezet együtt is alkothat egyetlen látható egységet.

### III.1.5. UTF-8 – a bájtsorozat felépítése

Az UTF-8 egy skalárértéket egy, kettő, három vagy négy bájton tárol. Az első bájt eleje jelzi a sorozat hosszát, minden folytatóbájt `10` bitekkel kezdődik. A táblázatban az `x` helyekre kerülnek a kódpont bitjei, a legnagyobb helyi értéktől kezdve.

| Kódponttartomány* | Bitminta | Adatbit |
| --- | --- | ---: |
| `0000–007F` | `0xxxxxxx` | 7 |
| `0080–07FF` | `110xxxxx 10xxxxxx` | 11 |
| `0800–FFFF` | `1110xxxx 10xxxxxx 10xxxxxx` | 16 |
| `10000–10FFFF` | `11110xxx 10xxxxxx 10xxxxxx 10xxxxxx` | 21 |

*Az UTF-16 számára fenntartott helyettesítő kódpontok kivételével.*

**Az ő betű kódolása.** A `U+0151` értéke 337. Ez a második sorba esik, tehát 11 adatbitet használhatunk. A kettes számrendszerbeli értéket balról nullákkal egészítjük ki, majd öt és hat bitre bontjuk.

```text
337 tízes számrendszerben
00101 010001       az adatbitek két csoportja
11000101 10010001  a 110 és a 10 előtaggal
   C5       91     a fájlba kerülő két bájt
```

Visszafelé a két előtag eltávolítása után 5 és 17 marad. A második csoport hatbites, ezért a visszaállított érték 5 · 64 + 17 = 337.

A `C5` önmagában a fájl végén csonka sorozat. A `C5 41` is hibás, mert a második bájt nem folytatóbájt. A szabályos UTF-8 mindig az adott értékhez tartozó legrövidebb alakot használja. Az ASCII teljes egészében érvényes UTF-8, bájtról bájtra változatlanul.

A megengedett bájttartományokat az [RFC 3629](https://www.rfc-editor.org/rfc/rfc3629) részletezi.

### III.1.6. UTF-16 – egy vagy két 16 bites kódegység

Az UTF-16 az alap többnyelvű sík skalárértékeit egyetlen 16 bites kódegységben tárolja. Az ő kódegysége `0151`. A kiegészítő síkokhoz két egymást követő kódegység kell. Ezek együtt alkotják a **helyettesítő párt** (*surrogate pair*).

A kiegészítő tartomány pontosan 2²⁰ értéket tartalmaz. Ha a kódpontból levonjuk a `10000` hexadecimális értéket, a maradék húsz biten elfér. A felső és az alsó tíz bitet két külön tartományba helyezzük.

**A 😀 jel levezetése.** A számításban minden `0x` előtagú érték hexadecimális.

```text
Kódpont                    0x1F600
Az első 0x10000 levonása   0x0F600 = 62 976
Felső tíz bit              62 976 div 1024 = 61
Alsó tíz bit               62 976 mod 1024 = 512
Első kódegység             0xD800 + 61  = 0xD83D
Második kódegység          0xDC00 + 512 = 0xDE00
```

Az első kódegység a `D800–DBFF`, a második a `DC00–DFFF` tartományból való. A visszaalakításkor az első értékből levonjuk a `D800`, a másodikból a `DC00` alapértéket. A visszakapott szám 65 536 + 61 · 1024 + 512 = 128 512, vagyis `U+1F600`.

| Jel | UTF-8 bájtok | UTF-16 kódegységek |
| --- | --- | --- |
| A | `41` | `0041` |
| ő | `C5 91` | `0151` |
| € | `E2 82 AC` | `20AC` |
| 😀 | `F0 9F 98 80` | `D83D DE00` |

Egy magára maradt `D83D` hibás UTF-16 szöveget eredményez. Ha egy szerkesztő pontosan két kódegység között vágja el a párt, mindkét szövegrész megsérülhet.

### III.1.7. Bájtsorrend és BOM

Egy 16 bites kódegység két bájtból áll. Az `0151` kódegység nagyobb helyi értékű bájtja `01`, a kisebb `51`. A mentéskor el kell dönteni, melyik kerüljön a fájl elejéhez közelebb.

- **Little endian (LE)** esetén a kisebb helyi értékű bájt kerül előre.
- **Big endian (BE)** esetén a nagyobb helyi értékű bájt kerül előre.

A következő táblázat az „Aő😀” szöveg tárolását mutatja fájlkezdő jel nélkül.

| Kódolás | A | ő | 😀 |
| --- | --- | --- | --- |
| UTF-8 | `41` | `C5 91` | `F0 9F 98 80` |
| UTF-16LE | `41 00` | `51 01` | `3D D8 00 DE` |
| UTF-16BE | `00 41` | `01 51` | `D8 3D DE 00` |

A helyettesítő párban a `D83D` mindkét esetben megelőzi a `DE00` kódegységet. Csak az egyes kódegységeken belüli bájtsorrend változik. A teljes négybájtos sorozat megfordítása felcserélné a pár két tagját is.

A **BOM** (*byte order mark*) a szöveg elején különleges szerepű `U+FEFF` jel. UTF-16-ban segít felismerni a bájtsorrendet.

| Fájlkezdet | Értelmezés |
| --- | --- |
| `FF FE` | UTF-16 kis bájtsorrenddel, ha UTF-16-ot várunk |
| `FE FF` | UTF-16 nagy bájtsorrenddel |
| `EF BB BF` | UTF-8 kódolásra utaló opcionális jel |

UTF-8-ban az alapegység egyetlen bájt, így a BOM itt csak a kódolás felismerését segítheti. Egyes feldolgozók a jelölést adatnak tekintik. Például egy CSV-tábla első oszlopneve láthatatlan karakterrel kezdődhet.

További magyarázat a [Unicode Consortium összefoglalójában](https://www.unicode.org/faq/utf_bom.html).

### III.1.8. Hány karakterből áll egy szöveg?

Az ő kétféleképpen is előállítható. Az egyik változat egyetlen `U+0151` kódpont. A másikban az `U+006F` kis o után az `U+030B` kombináló kettős éles ékezet következik. A két sorozat kanonikusan egyenértékű, bár a tárolt számok eltérnek.

A **grafémaklaszter** az a szövegegység, amellyel a felhasználó által egyetlen jelnek érzékelt egységet közelítjük. A kurzor mozgatásakor más hosszfogalomra lehet szükség, mint egy hálózati üzenet méretének kiszámításakor.

| Szöveg | Grafémaklaszter | Kódpont | UTF-16-egység | UTF-8-bájt |
| --- | ---: | ---: | ---: | ---: |
| ő, egyben | 1 | 1 | 1 | 2 |
| o + ékezet | 1 | 2 | 2 | 3 |
| 😀 | 1 | 1 | 2 | 4 |
| Aő😀, egybeírt ő-vel | 3 | 3 | 4 | 7 |

A **normalizálás** lehetővé teszi az egyenértékű sorozatok egységes ábrázolását. Az NFD kanonikusan felbontja a jeleket, az NFC a felbontás és rendezés után ahol lehetséges, újra egyesíti őket. A két ő-változat közvetlen összehasonlítása JavaScriptben hamis eredményt adhat.

```javascript
const a = "\u0151";
const b = "o\u030B";
console.log(a === b);                    // false
console.log(a.normalize("NFC") === b.normalize("NFC")); // true

const s = "Aő😀";
console.log(s.length);                   // 4
console.log([...s].length);              // 3
console.log(new TextEncoder().encode(s).length); // 7
```

A JavaScript `length` UTF-16-kódegységeket számol. A szétterítés kódpontonként járja be az érvényes szöveget. A felbontott ő esetében ez továbbra is két elemet ad. A normalizálás az ékezeteket megőrzi, és nem helyettesíti a magyar helyesírás szerinti rendezést.

Forrás a [Unicode normalizálási szabványa](https://www.unicode.org/reports/tr15/).

### III.1.9. Sorvégek, tabulátorok és láthatatlan bájtok

A képernyőn ugyanúgy nézhet ki két fájl, amelyekben az egyik sor végén egy, a másikban két vezérlőkarakter áll. A CR eredeti szerepe az írófej visszavitele volt a sor elejére, az LF pedig a következő sorra léptetett.

| Jelölés | Vezérlőkarakter | UTF-8-bájtok |
| --- | --- | --- |
| `\n` | LF, tipikus Unix- és Linux-sorvég | `0A` |
| `\r\n` | CR és LF, hagyományos Windows-sorvég | `0D 0A` |
| `\r` | CR, például régi Macintosh-fájlokban | `0D` |
| `\t` | Vízszintes tabulátor | `09` |

Legyen az első sor tartalma „A”, a másodiké „ő”. Mindkét sor végén szerepeljen sorlezárás. A következő fájlok egyike sem tartalmaz BOM-ot.

```text
UTF-8, LF       41 0A C5 91 0A                  5 bájt
UTF-8, CRLF     41 0D 0A C5 91 0D 0A            7 bájt
UTF-16LE, LF    41 00 0A 00 51 01 0A 00         8 bájt
UTF-16LE, CRLF  41 00 0D 00 0A 00 51 01 0D 00 0A 00
                                               12 bájt
```

A két döntés független. Egy UTF-8-fájl tartalmazhat CRLF sorvégeket, és egy UTF-16-fájl is használhat LF-et. Ha az utolsó sor után nincs sorlezárás, az UTF-8-as `41 0A C5 91` állományban két szövegrész, de csak egy LF található. A korábban bemutatott `wc -l` ezért egyet jelez.

Egy tabulátor a következő tabulátorpozícióra léptet. A megjelenített hézag az aktuális oszloptól és a szerkesztő beállításától függ. A tabulátor szóközökre cserélése ezért egy táblázatos adatfájl mezőhatárait is eltüntetheti.

### III.1.10. Hibás dekódolás és adatmentés

A `C5 91` bájtpár UTF-8 szerint ő. Ha egy szerkesztő Windows-1252 szerint olvassa be, az első bájt Å, a második bal oldali egyszeres idézőjel lesz. A képernyőn így „Å‘” jelenik meg. A fájl eredeti bájtjai ekkor még sértetlenek lehetnek.

| Jelenség | Lehetséges ok | Mit érdemes ellenőrizni? |
| --- | --- | --- |
| „tûrõ” a „tűrő” helyett | Latin-2 adat Latin-1-ként olvasva | Az eredeti `FB` és `F5` bájtokat. |
| „Å‘” az ő helyett | UTF-8 adat Windows-1252-ként olvasva | A `C5 91` bájtpárt. |
| � helyettesítő jel | A dekóder hibásnak találta a bemenetet | Megvan-e az eredeti fájl? |
| Sok nulla bájt | UTF-16-ba írt latin szöveg is lehet | A BOM-ot és a nullák helyét. |

**Újranyitás és átkódolás.** Az újranyitás ugyanazokat a bájtokat értelmezi másik szabály szerint. Az átkódolás először visszaállítja a karaktereket, majd új bájtokat állít elő. Ha az `F5` bájtot Latin-2 szerint olvassuk, ő-t kapunk. UTF-8-ba mentve `C5 91` lesz belőle.

A javítást érdemes érintetlen másolatról kezdeni. Az új kódolással mentett fájlt külön megnyitva ellenőrizhető, hogy az ő és ű, a sorvégek és a szöveg többi része megmaradt-e. Ha az eredeti betűk helyére már mentéskor kérdőjel került, a kérdőjelekből önmagukban nem állítható vissza, melyik betű hol állt.

A kódolás felismerésének vannak elvi határai. Az `41 42 43` bájtsor ASCII, Latin-2 és UTF-8 szerint egyaránt „ABC”. A bájtok alapján nem dönthető el, melyik beállítást választotta a fájl készítője.

### III.1.11. Öt mintafájl összehasonlítása

A mellékelt fájlok egyetlen szóközt tartalmaznak a két szó között. A végükön nincs sorlezárás. A négy ékezetes változatban a betűk előre összeállított alakban szerepelnek. Az ASCII-mintához az ékezeteket elhagytuk.

| Mintafájl | Kezdő bájtok | Tartalom | BOM | Összesen |
| --- | --- | ---: | ---: | ---: |
| [ASCII](15-mintak/us-ascii.txt) | `41 72 76 69` | 22 | 0 | 22 |
| [ISO-8859-2](15-mintak/iso-8859-2.txt) | `C1 72 76 ED` | 22 | 0 | 22 |
| [UTF-8](15-mintak/utf-8.txt) | `C3 81 72 76` | 31 | 0 | 31 |
| [UTF-16 LE, BOM-mal](15-mintak/utf-16le.txt) | `FF FE C1 00` | 44 | 2 | 46 |
| [UTF-16 BE, BOM-mal](15-mintak/utf-16BE.txt) | `FE FF 00 C1` | 44 | 2 | 46 |

A méretek bájtban értendők. Az „Árvíztűrő” kilenc, a „tükörfúrógép” tizenkét betűből áll. A szóközzel együtt ez 22 kódpont. Ebből kilenc ékezetes, így UTF-8-ban 13 · 1 + 9 · 2 = 31 bájt szükséges. UTF-16-ban mindegyik kódpont az alapsíkon található, ezért 22 · 2 + 2 = 46 bájtot kapunk a fájlkezdő jellel együtt.

**A tényleges bájtok megtekintése** a projektkönyvtárból Linuxon és PowerShellben, ugyanazon a mintán.

```bash
od -An -tx1 15-mintak/utf-8.txt
```

```powershell
Format-Hex -Path .\15-mintak\utf-8.txt
```

A két eszköz eltérő tördeléssel mutathatja az alábbi bájtokat. Az első sor az első szót és a szóközt, a második a második szót jelöli.

```text
C3 81 72 76 C3 AD 7A 74 C5 B1 72 C5 91 20
74 C3 BC 6B C3 B6 72 66 C3 BA 72 C3 B3 67 C3 A9 70
```

[II.9. Shellszkriptek](14-szkriptek.md) · [Tartalomjegyzék](jegyzet.md) · [III.2. Formázott szöveg](16-formazott-szoveg.md)
