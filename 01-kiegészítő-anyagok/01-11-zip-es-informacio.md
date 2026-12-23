# I.1-11. Veszteségmentes adattömörítés – ZIP

### 1. Hogyan lesz 21 bájtból előbb 6, majd 118?

Egy fájlban az ABC betűhármas hétszer szerepel egymás után. A végén nincs sortörés. A feladat olyan rövid leírást találni, amelyből az eredeti fájl minden bájtja pontosan visszaállítható. A két állomány közvetlenül összehasonlítható.

| Állomány vagy adatrész | Méret | Tartalom |
|---|---:|---|
| [Eredeti szöveg](tomorites/minta.txt) | 21 bájt | ABCABCABCABCABCABCABC |
| Nyers DEFLATE-adatfolyam | 6 bájt | 47 kódbit és egy kitöltőbit |
| [Kész ZIP-archívum](tomorites/minta.zip) | 118 bájt | Az abc.txt nevű bejegyzés és a ZIP szerkezeti adatai |

A ZIP több fájlt is tartalmazó archívumformátum. Egy bejegyzés tömörítési módszere külön választható meg. A példában a 8-as módszerazonosító a **DEFLATE** eljárást jelenti. Ennek egyik lépése korábban látott bájtsorozatokra hivatkozik, a másik rövid bináris kódszavakkal írja le az így kapott utasításokat. A hat bájt és a 118 bájt közötti különbséget a 7. részben tételesen elszámoljuk.

**Miért nem tömöríthető minden fájl?** Pontosan $2^n$ különböző, $n$ bites bemenet létezik. Az összes ennél rövidebb bitsorozat száma, az üres sorozattal együtt

$$
\sum_{k=0}^{n-1}2^k=2^n-1.
$$

Ha minden bemenethez rövidebb kódot rendelnénk, legalább két különböző fájl ugyanazt a kódot kapná. A kicsomagoló nem tudná eldönteni, melyiket kell helyreállítania. A következtetés akkor is igaz, ha a dekódolónak előre eláruljuk az eredeti fájlhosszt.

Az érv számszerűsíthető. Egyenletesen választott $n$ bites bemenet esetén annak valószínűsége, hogy egy rögzített, veszteségmentes kódoló legalább $k$ bitet megtakarít, legfeljebb $(2^{n-k+1}-1)/2^n$. Legalább 16 bit megtakarítására az esély kisebb $1/32\,768$-nál.

A gyakorlatban a fájlok eloszlása erősen eltérhet az egyenletestől. A következő kísérletben még a bájtok gyakoriságát is változatlanul hagyjuk, és csak a sorrendjüket módosítjuk.

### 2. Három azonos entrópiájú bájthisztogram

Készítsünk három 8192 bájtos állományt. Mindegyikben pontosan 32 alkalommal szerepel mind a 256 lehetséges bájtérték. Az első fájlban a 0-tól 255-ig tartó sorozatot ismételjük, a másodikban az azonos értékeket egymás mellé rendezzük, a harmadikban rögzített kezdőértékű álvéletlen keverést végzünk.

Ha egyetlen pozíciót egyenletesen választunk ki, az ott álló bájt empirikus eloszlása mindhárom fájlban azonos. A nulladrendű empirikus entrópia

$$
\widehat H_0=-\sum_{a=0}^{255}\frac{32}{8192}
\log_2\frac{32}{8192}=8\ \text{bit/bájt}.
$$

![A három azonos hisztogramú fájl tömörített mérete. A periodikus és rendezett sorozat sokkal rövidebb a kevertnél.](abrak/01-11-meretek.svg)

*1. ábra. A nyers DEFLATE-adatfolyamok bájtban, ZIP-fejlécek nélkül. A zöld kódoló rögzített Huffman-táblákat használ. A másik kódoló a zlib könyvtár. A mérést a 8. részben reprodukáljuk.*

A periodikus fájlban az aktuális bájból a következő pontosan megjósolható, $X_{t+1}=(X_t+1)\bmod256$. A belső szomszédpárokból becsült $\widehat H(X_{t+1}\mid X_t)$ így nulla. A rendezett fájlban 255 értéknél 31 ismétlést egy továbblépés követ, az utolsó értéknél csak ismétlés figyelhető meg. Az elsőrendű feltételes entrópia ezért

$$
\widehat H_1=\frac{255\cdot32}{8191}\,h_2(1/32)
\approx0{,}200\ \text{bit/bájt},
$$

ahol $h_2(p)=-p\log_2p-(1-p)\log_2(1-p)$. A fájl utolsó bájtjából nem indul újabb megfigyelt átmenet.

[Shannon forráselméletében](https://people.math.harvard.edu/~ctm/home/text/others/shannon/entropy/entropy.pdf) egy stacionárius, véges ábécéjű folyamat entrópiarátája $\lim_{n\to\infty}H(X_1,\ldots,X_n)/n$. A fenti értékek rövid kontextusokra épülő mintastatisztikák. Egyetlen véges fájl hisztogramjából sem a generáló folyamat teljes törvénye, sem a legrövidebb lehetséges leírás nem olvasható ki.

### 3. LZ77 – amikor a már kiírt adat a szótár

[Ziv és Lempel 1977-es eljárásának](https://pzs.dstu.dp.ua/ComputerGraphics/ic/bibl/ziv_lempel_1977.pdf) alapgondolata, hogy a dekódoló a korábban előállított szöveget is felhasználhatja. Az [RFC 1951 szerinti DEFLATE](https://www.rfc-editor.org/rfc/rfc1951.html#section-3.2.3) kétféle adatutasítással dolgozik. A literál egy közvetlenül kiírandó bájt. A másolási utasítás egy $(\ell,d)$ pár, ahol $\ell$ a másolandó bájtok száma, $d$ pedig a visszafelé mért távolság.

A távolság 1 és 32 768 bájt, a hossz 3 és 258 bájt közé eshet. A csúszóablak miatt egy régi részletre csak addig hivatkozhatunk, amíg az elérhető a dekódoló előzményeiben. A példafájlban az első három betű után már minden további adat egyetlen utasítással leírható.

| Kiírás előtti pozíció | Utasítás | Kimenet az utasítás után |
|---:|---|---|
| 0 | A | A |
| 1 | B | AB |
| 2 | C | ABC |
| 3 | $(18,3)$ | ABCABCABCABCABCABCABC |

**Hogyan másolhatunk 18 bájtot, ha csak három áll rendelkezésre?** A dekódoló minden egyes új bájt kiírása után továbbhalad. Ha a következő szabad hely $i$, akkor a művelet szabálya növekvő $j$ mellett

$$
x_{i+j}=x_{i+j-d},\qquad j=0,1,\ldots,\ell-1.
$$

A $j=3$ lépésben a forrás már az elsőként lemásolt A. A $j=17$ lépésben a cél a 20. indexű hely, a forrás a 17. indexű, korábban előállított C. A két tartomány átfedése szabályos. Hibás volna az utasítás elején pillanatfelvételt készíteni a mindössze három rendelkezésre álló bájtról, és abból egyszerre próbálni kiolvasni tizennyolcat.

**A keresés költsége.** A mellékelt program minden három bájtból 24 bites kulcsot képez. Az azonos kulccsal kezdődő korábbi helyeket láncba rendezi. Egy legalább három bájt hosszú egyezés csak ezen a láncon kezdődhet. A módszer sok felesleges összehasonlítást elkerül, de erősen ismétlődő adatoknál hosszú láncok alakulhatnak ki.

A csomagoló tetszőleges keresési stratégiát használhat. A kicsomagolónak a közölt utasításokat kell végrehajtania, az egyezéskeresést nem kell megismételnie.

### 4. A leghosszabb egyezés csapdája

Vegyük az **AAABAAAAA** bájtsorozatot. Az első négy betű közvetlen kiírása után az aktuális helyen három A egyezik a fájl elejével. A negyedik összehasonlítás már B és A között történne. A mohó kereső ezért rögtön választja a $(3,4)$ hivatkozást. A végén két A marad, ami túl rövid egy újabb másoláshoz.

Ha az ötödik betűt is literálként adjuk ki, utána a megelőző A már négy további A forrása lehet. Az átfedő $(4,1)$ hivatkozás pontosan a fájl végéig ér. A fix DEFLATE-táblában itt egy betű 8 bit, mindkét hivatkozás 7 hosszbitből és 5 távolságbitből áll. A blokkfejléc és a zárójel együtt 10 bit.

| Stratégia | Utasítások | Költség kitöltés előtt |
|---|---|---:|
| Mohó | A A A B (3,4) A A | $6\cdot8+12+10=70$ bit |
| Optimális | A A A B A (4,1) | $5\cdot8+12+10=62$ bit |

**A felbontás mint legrövidebb út.** A gráf csúcsai a már feldolgozott bájtok számát jelölik, 0-tól $n$-ig. Egy literál az $i$ csúcsból az $i+1$ csúcsba vezet, egy egyezés az $i+\ell$ csúcsba. Minden él súlya az utasítás tényleges kódhossza. Mivel az élek kizárólag előre mutatnak, a minimális hátralévő bitköltség visszafelé számítható.

$$
\begin{aligned}
J(n)&=0,\\
J(i)&=\min\left\{
L_{\rm lit}(x_i)+J(i+1),\
\min_{(\ell,d)\in\mathcal M_i}
[L_{\rm ref}(\ell,d)+J(i+\ell)]
\right\}.
\end{aligned}
$$

Az $\mathcal M_i$ halmaz az adott helyen megengedett hivatkozásokat tartalmazza. Üres halmaznál a belső minimumot végtelennek vesszük. A fix tábla távolságköltsége monoton nemcsökkenő, ezért adott hosszhoz elegendő a legközelebbi egyezést megtartani. Minden lehetséges hosszt továbbra is meg kell vizsgálni.

A [bitoptimális Lempel–Ziv-felbontás](https://arxiv.org/abs/0802.0835) ebben a példában rögzített kódhosszakat feltételez. Dinamikus Huffman-táblánál a választott út maga is megváltoztatja a gyakoriságokat, tehát az élköltségeket. A program optimalitási állítása egyetlen fix táblás blokkra korlátozódik.

### 5. Huffman-kódolás – a gyakoriságoktól a kanonikus kódig

Tegyük fel, hogy az LZ77-felbontás után négyféle szimbólum fordul elő, rendre 8, 4, 2 és 2 alkalommal. A Huffman-algoritmus először a két legkisebb súlyt vonja össze. A súlyok így $(8,4,4)$, majd $(8,8)$, végül $(16)$. Egy levél mélysége megadja, hány bit szükséges a gyökértől az adott szimbólumig.

| Szimbólum | Gyakoriság | Kódhossz | Kanonikus kód |
|---|---:|---:|---|
| A | 8 | 1 | 0 |
| B | 4 | 2 | 10 |
| C | 2 | 3 | 110 |
| D | 2 | 3 | 111 |

Az összesített hossz $8+8+6+6=28$ bit, szemben a rögzített kétbites ábrázolás 32 bitjével. A kódfa leírásának költségét itt még nem számoltuk fel. Az átlagos hossz $1{,}75$ bit, pontosan az eloszlás Shannon-entrópiája.

**Miért működik a mohó összevonás, ha az előző részben a mohó keresés hibázott?** Egy optimális teljes bináris kódfában két legmélyebb testvérlevélhez rendelhetjük a két legkisebb gyakoriságot. Ha valamelyik gyakoribb szimbólum mélyebben lenne egy ritkábbnál, felcserélésük nem növelné a költséget. A testvérpár összevonásakor a költség pontosan a két súly összegével csökken. Így kisebb, azonos szerkezetű optimumfeladatot kapunk. Az LZ77-példában a választás a későbbi utasítások kezdőpontját is megváltoztatta.

**Kanonikus számozás.** A dekódolónak elegendő ismernie a kódhosszakat és az azonos hosszúságú szimbólumok sorrendjét. Legyen $n_j$ a $j$ bites kódszavak száma és $b_j$ az első ilyen kódszó egész értéke. Az [RFC 1951 számozási szabálya](https://www.rfc-editor.org/rfc/rfc1951.html#section-3.2.2)

$$
b_1=0,\qquad b_{j+1}=2(b_j+n_j).
$$

A példában $b_2=2$ és $b_3=6$. A kettes szorzás egy új helyi értéket nyit meg, miután átugrottuk az előző szinten már kiosztott tartományt. A Kraft-összeg $2^{-1}+2^{-2}+2\cdot2^{-3}=1$, tehát a prefixfa teljes.

A DEFLATE két külön kódrendszert használ. Az egyik a literálokat, a blokk végét és a hosszakat, a másik a távolságokat kódolja. Ugyanaz a bitsorozat ezért a dekódolás állapotától függően más szimbólumot jelölhet.

### 6. A hat bájt levezetése bitről bitre

A DEFLATE blokk első bitje, a BFINAL azt jelzi, hogy ez az utolsó blokk. A következő két bit a BTYPE mező. A fix Huffman-tábla típusértéke binárisan 01, ezt a kétbites számot a legkisebb helyi értékkel kezdve írjuk ki. A mintában a három bit olvasási sorrendje így 1, 1, 0.

A [rögzített literál–hossz táblában](https://www.rfc-editor.org/rfc/rfc1951.html#section-3.2.6) a 256–279 szimbólumok hétbitesek. A 24 ilyen kódszó után az első nyolcbites kód a kanonikus szabály szerint $2\cdot24=48$. A 0–143 literálok kódjának egész értéke tehát $48+a$. Az A bájt értéke 65, így a kód $113=(01110001)_2$.

| Mező | Jelentés | Bitek a dekódolás sorrendjében | Hossz |
|---|---|---|---:|
| Fejléc | Utolsó, fix táblás blokk | 110 | 3 |
| A | 65 | 01110001 | 8 |
| B | 66 | 01110010 | 8 |
| C | 67 | 01110011 | 8 |
| Hosszszimbólum | 268 | 0001100 | 7 |
| Hosszkiegészítés | $17+1=18$ | 1 | 1 |
| Távolságkód | 2, azaz 3 bájt | 00010 | 5 |
| Blokk vége | 256 | 0000000 | 7 |

A hosszszimbólum kódértéke $268-256=12$. Ez a szimbólum a 17 és 18 hosszakat fedi le, ezért egy további bit választja ki a tényleges hosszt. A hármas távolságot a második indexű távolságkód önmagában megadja.

**Miért 73 az első hexadecimális bájt?** Az első nyolc bit a fenti sorokat egymás után véve 11001110. A DEFLATE a bájtban a legkisebb helyi értéktől kezdve tölti a bithelyeket, miközben maguknak a Huffman-kódszavaknak a legnagyobb helyi értékű bitje érkezik először. A bájtot szokásos írásmódban kiírva ezért 01110011-et kapunk.

$$
1+2+16+32+64=115=(73)_{16}.
$$

A mezők hossza összesen 47 bit. A példaprogram a maradék egy bithelyet nullával tölti. A teljes adatfolyam hexadecimálisan **73 74 72 C6 44 00**. Az utolsó 00 a blokkzáró kód és a kitöltés együttese. A dekódolás végét a 256-os szimbólum jelöli, ezért a nulla bájt önmagában nem tekinthető végjelnek.

### 7. A ZIP-archívum szerkezete és az épség ellenőrzése

A nyers DEFLATE-folyamból nem tudható meg, milyen nevű állományt szeretnénk visszaállítani. A ZIP minden fájlhoz helyi fejlécet rendel, az archívum vége felé pedig központi könyvtárat helyez el. Ennek bejegyzései a megfelelő helyi fejlécekre mutatnak. Így több fájl esetén a kiválasztott bejegyzéshez el lehet jutni az előtte lévő adatok kitömörítése nélkül.

A [PKWARE ZIP-formátumleírása](https://pkware.cachefly.net/webdocs/casestudies/APPNOTE.TXT) alapján követhető az elkészített minta bájttérképe. A pozíciók nullától indulnak, a tartomány mindkét végét beleértjük. Nincsenek extra mezők, megjegyzések vagy külön adatleíró rekordok.

| Pozíció | Tartalom | Méret |
|---|---|---:|
| 0–29 | Helyi fájlfejléc állandó része | 30 bájt |
| 30–36 | Az abc.txt név | 7 bájt |
| 37–42 | A 6. részben kiszámított DEFLATE-folyam | 6 bájt |
| 43–88 | Központi könyvtárbejegyzés állandó része | 46 bájt |
| 89–95 | Az abc.txt név ismét | 7 bájt |
| 96–117 | A központi könyvtár zárórekordja | 22 bájt |

A fájlnév kétszer szerepel. Ha a név hossza $m$ bájt, a tömörített tartalomé $c$, akkor ebben az egyszerű változatban a teljes méret $98+2m+c$. A mintára $98+14+6=118$. A 112 bájt járulékos költség akkor is megmaradna, ha a tartalom még rövidebb kódot kapna.

**Miért szerepel CRC-32 a fejlécben?** A kódoló a tömörítés előtti bájtsorozatból 32 bites ellenőrző értéket számít. A CRC számítása a két elemű test feletti polinomosztáson alapul. A ZIP-ben használt változat tükrözött bitfeldolgozásához a program a hexadecimális EDB88320 visszacsatolási maszkot használja.

A 21 bájt ellenőrző értéke **875D0DA2**. A ZIP több bájtból álló egész mezőit a legkisebb helyi értékű bájttal kezdve tárolja, így a helyi fejléc 14–17. pozícióján az **A2 0D 5D 87** sorozat áll.

Különböző állományoknak lehet azonos CRC-je. A kísérletben ezért a kitömörített bájtokat közvetlenül összehasonlítjuk az eredetivel. Ez a konkrét adatokon ellenőrzi a visszaállítást. Az összes megengedett bemenetre vonatkozó helyességhez általános bizonyítás vagy további tesztelés szükséges.

### 8. Mikor éri meg saját Huffman-táblát küldeni?

A DEFLATE három megengedett blokktípusa közül a tárolt blokk bájthatárra igazítva közli a nyers adatot. A fix blokk előre ismert kódtáblákat használ. A dinamikus blokkban a dekódoló a kapott kódhosszakból építi fel a táblákat. A kódhosszak sorozatát ismétlésekkel rövidítik, majd egy harmadik Huffman-ábécével kódolják.

Legyen egy adott LZ77-felbontásnál $n_a$ az $a$ szimbólum előfordulási száma, $L_f(a)$ és $L_d(a)$ a kétféle kódhossz, $B$ pedig a dinamikus táblák leírásának többletköltsége. A két ábécé szimbólumait külön címkézzük. Azonos extra bitek és a bájthatárra igazítás elhanyagolása mellett a dinamikus kód akkor kedvezőbb, ha

$$
\sum_a n_a\bigl[L_f(a)-L_d(a)\bigr]>B.
$$

A rendezett fájlban minden értékhez egyetlen literál és egy $(31,1)$ pár tartozik. A 256 hivatkozás távolságkódja pontosan ugyanaz. A fix tábla távolságonként öt bitet ír, miközben egyetlen használt távolságszimbólumhoz a dinamikus változatban egy bit is elég. Csak ezen a mezőn $256\cdot4=1024$ bit, vagyis 128 bájt bruttó megtakarítás lehetséges.

| 8192 bájtos bemenet | Saját fix DEFLATE | Teljes saját ZIP | zlib DEFLATE | Első zlib-blokk |
|---|---:|---:|---:|---|
| [Periodikus](tomorites/periodikus.zip) | 346 | 460 | 347 | fix |
| [Rendezett](tomorites/rendezett.zip) | 720 | 834 | 451 | dinamikus |
| [Kevert](tomorites/kevert.zip) | 8641 | 8755 | 8197 | tárolt |

A méretek bájtban értendők. A zlib 9-es szintjének saját egyezéskeresője is van, ezért a különbségeket nem lehet kizárólag a táblaválasztásnak tulajdonítani. A kevert adatnál a tárolt blokk öt bájtja a típust és az igazítást, a 16 bites hosszt és annak bitenkénti negáltját tartalmazza. A fix táblás változatot itt drágítja, hogy a 144–255 közötti literálok kilencbitesek.

**Reprodukció.** A [Node.js-program](01-11-zip-demo.cjs) a `node 01-11-zip-demo.cjs` paranccsal futtatható. Külső csomagot nem igényel. A saját író egy bejegyzést és egyetlen fix táblás blokkot készít. A zlib külön végzi a visszaolvasást és az összehasonlító tömörítést. Az első blokktípus és a zlib méretei verziófüggők lehetnek.

**Kapcsolódó jegyzetek** · [JPEG](01-08-jpeg-es-informacio.md) · [MP3](01-09-mp3-es-informacio.md) · [H.264](01-10-h264-es-informacio.md)

