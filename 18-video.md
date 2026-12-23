# III.4. A videó digitalizálása, formátumok és kodekek

### III.4.1. Mit rögzítünk egy mozgó jelenetből?

A [négy másodperces jelenetben](18-mintak/vonat-30.mp4) a vonat jobbra halad, a szélmalom forog, a hegyek mozdulatlanok. A filmet megállítva egyetlen állóképet látunk. A mozgásról akkor kapunk információt, amikor összehasonlítjuk az egymást követő képeket, és azt is tudjuk, mennyi idő telt el közöttük.

![Piros vonat halad egy szélmalom előtt. A háttérben hegyek látszanak.](18-mintak/vonat.png)

A [hang digitalizálásánál](17-hang.md) időpontok sorozatában rögzítettük a jel értékét. Videónál minden időponthoz egy kétdimenziós képrács tartozik, és annak minden helyén a fényre, illetve a színre jellemző értékeket tárolunk.

- **Térbeli mintavételezéskor** eldől, hány képpont írja le a jelenetet.
- **Időbeli mintavételezéskor** eldől, milyen gyakran készül kép.
- **Kvantáláskor** a mért értékekhez véges számú kódérték közül választunk.

A mellékelt animációt számítógéppel rajzoltuk. Pontosan ismerjük a vonat sebességét, így külön mérhető, mit változtat a térbeli felbontás és mit a képkockasebesség. A hat videó szándékosan néma, hogy a fájlméretek összevetését hangsáv se befolyásolja.

### III.4.2. A kamera és a térbeli felbontás

A kamera objektívje az érzékelőre vetíti a jelenet képét. Az érzékelő fényérzékeny elemei az expozíció ideje alatt töltést gyűjtenek. A kiolvasás és az analóg–digitális átalakítás után a képfeldolgozó többek között korrigálhatja a fehéregyensúlyt, csökkentheti a zajt és átméretezheti a képet.

Sok kamera színszűrőmozaikot használ. Egy érzékelőhely ilyenkor az egyik színtartományra érzékenyebb. A hiányzó színösszetevőket a környező mérésekből becsülik. Ezért az érzékelő fizikai elemeinek száma és a videóban ténylegesen elkülöníthető részletek száma eltérhet.

A **képfelbontást** a vízszintes és függőleges képpontszám szorzataként adjuk meg. A 1920 × 1080 jelölés 1080 sort jelent, soronként 1920 képponttal.

| Megnevezés | Képméret | Képpont képkockánként |
| --- | ---: | ---: |
| A kisebbik minta | 480 × 270 | 129 600 |
| Az alapminta | 960 × 540 | 518 400 |
| HD | 1280 × 720 | 921 600 |
| Full HD | 1920 × 1080 | 2 073 600 |
| 4K UHD | 3840 × 2160 | 8 294 400 |
| 8K UHD | 7680 × 4320 | 33 177 600 |

Ha a szélességet és a magasságot is megkétszerezzük, négyszer annyi képpontot kapunk. A 4K UHD ezért négyszer, a 8K UHD tizenhatszor annyi képpontból áll, mint a Full HD.

A nagyobb képrács több részlet rögzítésére ad lehetőséget. Egy életlenül felvett felirat betűit azonban önmagában a képpontok számának növelése nem teszi olvashatóvá.

### III.4.3. Képarány, átméretezés és térbeli hibák

Négyzetes képpontok esetén a képarány a szélesség és a magasság hányadosa. A 960 × 540 és a 480 × 270 képpontból álló minta egyaránt 16∶9 arányú. A vonat mindkettőben ugyanolyan arányban tölti ki a képet.

**Mi történik egy 4∶3 arányú régi felvétellel egy 1920 × 1080 képpontos kijelzőn?**

| Eljárás | Számítás és következmény |
| --- | --- |
| Teljes kép megtartása | 1080 × 4 / 3 = 1440 képpont szélesség. Kétoldalt 240–240 képpont széles sáv marad. |
| Teljes felület kitöltése | 1920 × 3 / 4 = 1440 képpont magasság. Középre igazítva fent és lent 180–180 képpont vész el. |
| Nyújtás | A 1440 képpontos szélességet 1920-ra növeljük a magasság változtatása nélkül. A körből ellipszis lesz. |

Régebbi videóknál a képpontok megjelenítési aránya eltérhet az 1∶1-től. Ilyenkor a tárolt szélesség és magasság hányadosát a képpont szélesség–magasság arányával is meg kell szorozni.

**A részletek sorsa kicsinyítéskor.** A szélmalom lapátjain vékony lécek látszanak. Ha minden második sort és oszlopot egyszerűen elhagyunk, egyes lécek teljesen eltűnhetnek, más helyeken hamis, ritkább mintázat jelenhet meg. Ez a térbeli aliasing egyik formája. A finom részleteket ezért a kisebb rácsra történő áttérés előtt szűrni kell.

A [960 × 540-es](18-mintak/vonat-30.mp4) és a [480 × 270-es változatot](18-mintak/vonat-kicsi.mp4) azonos ablakméretben összevetve a léceken és a vonat ablakain látható legjobban a különbség. A felnagyítás új képpontokat számol, de az eredeti mérés elveszett részletei nem állíthatók vissza egyértelműen.

### III.4.4. Képkockasebesség és mozgás

A képkockasebesség mértékegysége az fps (*frames per second*). Állandó ütemű videónál a szomszédos képkockák megjelenítésének kezdete között eltelt idő a képkockasebesség reciproka. Ha a tárgy képi sebessége v képpont másodpercenként, akkor az egy képkockaközre eső elmozdulás is kiszámítható.

$$
\Delta t=\frac{1}{f},\qquad \Delta x=\frac{v}{f}
$$

A vonat az alapmintában másodpercenként 240 képpontot halad. Ha ugyanazt a mozgást különböző sűrűséggel rögzítjük, a következő értékeket kapjuk.

| Ütem | Képkockaköz | Elmozdulás | Képek 4 s alatt |
| ---: | ---: | ---: | ---: |
| 10 fps | 100 ms | 24 képpont | 40 |
| 24 fps | 41,67 ms | 10 képpont | 96 |
| 25 fps | 40 ms | 9,6 képpont | 100 |
| 30 fps | 33,33 ms | 8 képpont | 120 |
| 50 fps | 20 ms | 4,8 képpont | 200 |
| 60 fps | 16,67 ms | 4 képpont | 240 |

A [10 fps-es változat](18-mintak/vonat-10.mp4) a [30 fps-es felvétel](18-mintak/vonat-30.mp4) minden harmadik képéből készült. A vonat ugyanannyi idő alatt teszi meg az utat. A mozgás azért tűnhet darabosabbnak, mert a lejátszó hosszabb ideig mutatja ugyanazt a helyzetet.

Ha mind a 120 eredeti képet megtartanánk, és másodpercenként csak tízet mutatnánk meg, 12 másodperces lassított felvétel készülne. A képek ritkítása és a lejátszási idő megváltoztatása tehát két külön művelet.

### III.4.5. Expozíció, időbeli aliasing és képfrissítés

**Az expozíciós idő** azt jelzi, mennyi ideig gyűjt fényt az érzékelő egy képhez vagy egy képsorhoz. A 30 fps ütem 33,33 ms-os képkockaközt jelent, de ezen belül az expozíció tarthat például 1/60 vagy 1/240 másodpercig is.

Ha egy valódi kamera előtt a vonat képe másodpercenként 240 képpontot mozdulna el, 1/60 másodperc alatt 4, míg 1/240 másodperc alatt 1 képpontnyi utat tenne meg. A rövidebb expozíció élesebb mozgó kontúrt adhat, de azonos körülmények között kevesebb fény jut az érzékelőre. A rajzolt mintában minden képkocka egyetlen pillanatot ábrázol.

**Miért foroghat visszafelé egy kerék a felvételen?** Képzeljünk el egyetlen megjelölt küllőt. A kerék másodpercenként kilenc fordulatot tesz meg, a kamera tíz képet készít másodpercenként. Két kép között a jel 324°-ot fordul előre. Ugyanezt a helyzetet 36°-os hátrafelé fordulással is elérhetné. A lejátszáskor így másodpercenként egy visszafelé megtett fordulatot érzékelhetünk.

| Jelölés | Mit jelent? |
| --- | --- |
| 1080p50 | 1080 sor, másodpercenként 50 teljes, progresszív kép. |
| 1080i50 | Másodpercenként 50 váltott soros félkép, felváltva a két sorcsoporttal. |
| 60 Hz-es kijelző | A kijelző másodpercenként 60 frissítési ciklust végez. |

A váltott soros felvétel két egymást követő félképe más időpontot ábrázolhat. Egyszerű összefűzéskor a mozgó élek fésűszerűvé válhatnak. A félképekből teljes képeket előállító eljárás neve *deinterlacing*.

Egy 60 Hz-es kijelző minden 30 fps-es képet kétszer mutathat. Ettől a felvételben továbbra is csak 30 különböző mozgásállapot áll rendelkezésre másodpercenként.

### III.4.6. Színek, bitmélység és színmintavételezés

Az RGB-ábrázolásban a vörös, zöld és kék összetevő együtt adja a képpont színét. Összetevőnként 8 bit esetén egy csatorna 256 értéket vehet fel. A három csatorna együtt 24 bitet, vagyis 3 bájtot igényel képpontonként.

Videónál gyakori az **Y′CbCr** ábrázolás. Az Y′ a nemlineárisan kódolt színösszetevőkből számított világossági jel (*luma*), a Cb és a Cr a kékhez, illetve a vöröshöz kapcsolódó színkülönbségi összetevő. A szem a finom világosságváltozásokra általában érzékenyebb, mint a finom színváltozásokra. Ezt kihasználva a két színkülönbségi összetevőt ritkább rácson tárolhatjuk.

| Mintavétel | Y′ | Cb | Cr | Összesen egy 2 × 2-es területen |
| --- | ---: | ---: | ---: | ---: |
| 4:4:4 | 4 | 4 | 4 | 12 minta |
| 4:2:2 | 4 | 2 | 2 | 8 minta |
| 4:2:0 | 4 | 1 | 1 | 6 minta |

A 4:2:0 formában négy képpontra hat minta jut. Nyolcbites összetevőkkel ez összesen 48 bit, átlagosan 12 bit képpontonként. A teljes világossági rács megmarad. A 4:2:0 jelölés utolsó nullája ellenére a kép mindkét színkülönbségi összetevőt tartalmazza.

**Mikor látható a különbség?** Egy arcon vagy tájképen kevésbé feltűnő lehet a ritkább színrács. Apró, színes képernyőfeliratok szélein viszont a szín átmosódhat a szomszédos képpontokra.

A 10 bites ábrázolás összetevőnként 1024 kódértéket kínál. A több fokozat csökkentheti az égbolt sávosodását. A HDR megjelenítéshez a bitmélységen túl a fényesség kódolását és a színek értelmezését is ismerni kell.

### III.4.7. Mennyi helyet igényel a nyers videó?

Vegyünk egy 1920 × 1080 képpontos, 30 fps-es felvételt. Jelölje W a szélességet, H a magasságot, b a képpontonkénti átlagos bitszámot, f a képkockasebességet. Kitöltés, hang és fájlfejlécek nélkül a nyers adatsebesség bit/s-ban, illetve a t másodperces felvétel mérete bájtban

$$
R=W\,H\,b\,f,\qquad M=\frac{R\,t}{8}.
$$

**RGB, csatornánként 8 bit.** Egy kép 1920 · 1080 · 3 = 6 220 800 bájt. Másodpercenként harminc képpel 186 624 000 bájtot kell továbbítani. Egyetlen perc alatt ez már több mint 11 GB.

| 1080p30, 8 bites összetevők | Bájt képenként | Adatsebesség | Egy perc |
| --- | ---: | ---: | ---: |
| RGB vagy 4:4:4 | 6 220 800 | 1492,992 Mbit/s | 11,197 GB |
| 4:2:2 | 4 147 200 | 995,328 Mbit/s | 7,465 GB |
| 4:2:0 | 3 110 400 | 746,496 Mbit/s | 5,599 GB |

Itt 1 GB egymilliárd bájt. A 4K UHD felbontásra és 60 fps-re váltás a képpontok számát négyszeresére, a képek gyakoriságát kétszeresére növeli. Azonos mintaszerkezet mellett az adatsebesség így nyolcszoros lesz.

**A vonatos jelenet mérlege.** A 960 × 540 képpontos, 8 bites 4:2:0 videó egyetlen nyers képe 777 600 bájt. A 120 képkocka 93 312 000 bájt lenne. A mellékelt H.264-es MP4 mindössze 286 961 bájt. A nagy különbséghez hozzájárul, hogy a háttér állandó, a színes felületek nagy része egységes, a vonat mozgása pedig jól előre jelezhető. Egy zajos, kézből felvett erdei jelenetnél más eredmény várható.

### III.4.8. Képen belüli és képek közötti tömörítés

A szélmalom mögötti égbolton a szomszédos képpontok hasonló színűek. Ez **térbeli redundancia**. A hegyek a következő képen is ugyanott maradnak. Ez **időbeli redundancia**. A kétféle szabályosság más-más becslést tesz lehetővé.

A vonat ablakának bal széle legyen az egyik képen a 400., a következőn a 408. oszlopban. Az új képen a 408. oszloptól kezdődő részletet a korábbi kép nyolc képponttal balra lévő részlete alapján becsülhetjük. A vonat jobbra mozdult, de a jelenlegi blokkból a korábbi referenciára mutató vektor vízszintes összetevője ebben a példában −8.

A becslés ritkán pontos mindenütt. A vonat mögött előbukkanó fák az előző képen takarásban lehettek. A kódoló a tényleges és a becsült kép különbségét, a **maradékjelet** is feldolgozza.

$$
E_t=X_t-P_t,\qquad \widehat X_t=P_t+\widehat E_t
$$

Az első összefüggés a kódolóban képzett különbség, a második a dekóderben végzett helyreállítás. A kalap a visszaállított értéket jelöli. A transzformált maradék kvantálásakor részletek veszhetnek el.

| Képtípus | Hogyan állítható elő? |
| --- | --- |
| I | Másik kép igénybevétele nélkül, képen belüli becsléssel. |
| P | Korábban dekódolt referenciaképek alapján is becsülhetők a blokkjai. |
| B | Két referencialista használható, akár időben később megjelenő képpel is. |

A P- és B-képek egyes részei önállóan is kódolhatók. A mozgásbecslést és a maradék számítását az [I.1-10. Videótömörítés és információ – H.264](01-kiegészítő-anyagok/01-10-h264-es-informacio.md) kiegészítő 3–5. része vezeti le egy 16 × 16-os blokkon.

### III.4.9. Képsorrend, keresés és a hang időzítése

Tegyük fel, hogy két egymás közötti képet egy korábbi és egy későbbi állapotból szeretnénk megbecsülni. A lejátszónak előbb mindkét referenciát vissza kell állítania. A dekódolás sorrendje ezért eltérhet a megjelenítés sorrendjétől.

```text
Megjelenítés       I0    B1    B2    P3
Dekódolás          I0    P3    B1    B2
```

Ebben az egyszerű példában a B1 és B2 kép az I0 és a P3 képből is használ részleteket. A dekóder a P3 képet eltárolja, amíg a két közbülső kép sorra kerül. Az átrendezés tárolóhelyet igényel, és növelheti a késleltetést.

A **DTS** a dekódolás, a **PTS** a megjelenítés időpontját jelöli. A lejátszó a hangsáv és a képsáv időbélyegeit közös idővonalra vetíti. A 48 kHz-es hang és a 30 fps-es kép esetén egy képkockaközre csatornánként 1600 hangminta jut. Más aránynál ez nem feltétlenül egész szám.

**Keresés a videóban.** Ha egy tetszőleges időpontra ugrunk, az ottani kép előállításához más képek is szükségesek lehetnek. A lejátszó visszaléphet egy megfelelő belépési ponthoz, majd onnan dekódol a kívánt képig. A H.264 IDR-képe olyan újrakezdést tesz lehetővé, amely után a dekódernek nincs szüksége az IDR előtti referenciákra.

A képek csoportját gyakran GOP-nak nevezik. Sűrűbb önálló belépési pontokkal könnyebb lehet a pontos keresés, de kevesebb lehetőség marad a távolabbi képek hasonlóságának kihasználására.

Változó képkockasebességnél (VFR) az egymást követő megjelenítési időpontok távolsága változik. A képkocka sorszámából és az átlagos fps-ből ilyenkor nem számítható ki pontosan, mikor hangzott el egy adott szó.

### III.4.10. Kodekek – H.264, H.265 és társaik

A videokódolási szabvány meghatározza a kódolt adatok szerkezetét és a képek visszaállításának szabályait. A kódolóprogram több lehetséges megoldás közül választhat. Két kódoló ezért ugyanabból a forrásból ugyanazon szabvány szerint eltérő méretű és minőségű videót készíthet.

| Kódolás | Jellemző megoldás és felhasználás |
| --- | --- |
| Motion JPEG | Minden képkocka külön JPEG-kép. Egyszerű a képenkénti elérés, de az állandó háttér újra meg újra helyet foglal. |
| H.264 / AVC | Blokkalapú előrejelzés és transzformáció. Gyakori webes, kamerás és terjesztési formátum. |
| H.265 / HEVC | Rugalmasan felosztható nagyobb kódolási egységek. Nagy felbontású videóknál is használják. |
| VP9 | Webes terjesztésre is alkalmazott videokódolás, gyakran WebM-ben. |
| AV1 | Sokféle blokkfelosztást és becslési eljárást kínál. A kódolási idő fontos beállítási szempont. |
| ProRes, DNxHR | Képenkénti kódolású változataikat videóvágás és stúdiómunka során használják. |

A [H.264 / AVC](https://www.itu.int/rec/T-REC-H.264/en) alapvető szervezési egysége a 16 × 16 világosságmintát lefedő makroblokk. A [H.265 / HEVC](https://www.itu.int/rec/T-REC-H.265/en) kódolási faegysége akár 64 × 64 világosságmintát foghat össze. A nagy, homogén égbolt és a szélmalom részletgazdag lapátja eltérő felosztást kaphat.

Az **x264** és az **x265** konkrét kódolóprogramok. A mintákban használt CRF minőségi beállítás számai kódolónként másképp értelmezendők. Egyetlen fájlméretből nem lehet azonos vizuális minőség mellett elérhető általános megtakarítást számítani.

### III.4.11. Konténerek – AVI, MP4, MKV és WebM

Egy filmben lehet egy képsáv, két szinkronhang, több felirat és fejezetlista. A **konténer** ezeket a sávokat, a lejátszáshoz szükséges időzítést és a kereséshez használható adatokat fogja össze. A képsáv és az egyes hangsávok kódolása egymástól független lehet.

| Konténer | Példabeli tartalom | Jellemző alkalmazás |
| --- | --- | --- |
| AVI | Motion JPEG és PCM | Régebbi rendszerek, képenként tárolt felvételek |
| MP4 | H.264 vagy H.265 és AAC | Kamerák, webes terjesztés, mobileszközök |
| MKV | H.264, több hangsáv, feliratok | Többnyelvű filmek, összetett médiatartalom |
| WebM | VP9 vagy AV1 és Opus | Webes videó |
| MOV | ProRes és PCM | Felvétel, utómunka |
| MPEG-TS | Videó, hang és műsorinformáció | Műsorszórás, adatfolyamok |

Az MKV a [Matroska konténer](https://www.rfc-editor.org/rfc/rfc9559.html) videófájloknál használt kiterjesztése. A WebM a Matroska szerkezetére épül, szűkebb formátumválasztékkal. A táblázat kombinációi példák. A lejátszónak a konténer mellett a tényleges képsávot és hangsávot is támogatnia kell.

**Három különböző művelet**

1. Az átnevezés csak a fájl nevét változtatja meg. Az `.avi` végződés átírásával nem keletkezik MP4.
2. Az újracsomagolás (*remux*) a kódolt sávot másik konténerbe helyezi. A minták között az [MP4](18-mintak/vonat-30.mp4) és az [MKV](18-mintak/vonat.mkv) így kapcsolódik egymáshoz.
3. Az átkódolás (*transcode*) visszafejti, majd újra kódolja a képeket. Erre van szükség például egy HEVC-sáv H.264-re alakításához. Veszteséges újrakódoláskor további részletek veszhetnek el.

### III.4.12. Hat videófájl összehasonlítása

A táblázat minden sora ugyanazt a négy másodperces mozgást mutatja. A fájlméretek a teljes állományra vonatkoznak. A visszafejtett képek számát minden fájlnál ellenőriztük.

| Videó | Kódolás | Képméret | fps | Kép | Bájt |
| --- | --- | --- | ---: | ---: | ---: |
| [MP4 – alap](18-mintak/vonat-30.mp4) | H.264 | 960 × 540 | 30 | 120 | 286 961 |
| [MKV](18-mintak/vonat.mkv) | H.264 | 960 × 540 | 30 | 120 | 287 215 |
| [MP4 – ritkább](18-mintak/vonat-10.mp4) | H.264 | 960 × 540 | 10 | 40 | 186 811 |
| [MP4 – kisebb](18-mintak/vonat-kicsi.mp4) | H.264 | 480 × 270 | 30 | 120 | 109 641 |
| [MP4 – HEVC](18-mintak/vonat-hevc.mp4) | H.265 | 960 × 540 | 30 | 120 | 267 150 |
| [AVI](18-mintak/vonat.avi) | MJPEG | 960 × 540 | 30 | 120 | 6 396 118 |

**A konténer hatása.** Az MKV 254 bájttal nagyobb az alapfájlnál. A két videót azonos, 8 bites 4:2:0 formára visszafejtve a teljes képsorozat bájtról bájtra egyezik.

**A képszám hatása.** A 10 fps-es változat harmadannyi képet tartalmaz, mérete mégis az eredeti körülbelül 65 százaléka. A ritkább képek között nagyobb az elmozdulás, a kódolási költség pedig képenként változik. A fájlméret nem arányos egyszerűen a képszámmal.

**A mérés korlátai.** Az alapfájl x264 kódolóval, CRF 20 beállítással készült. Az MKV kivételével a többi változatot az alapfájl visszafejtett képeiből kódoltuk újra. A HEVC-változat x265, CRF 24, az AVI Motion JPEG, 4-es minőségi paraméter mellett készült. Az AVI nagy méretét itt főként a képenkénti JPEG-kódolás magyarázza. Az eltérő minőségi beállítások miatt a táblázat nem kodekrangsor.

Ha a böngésző valamelyik változatot nem játssza le, a fájl külön médialejátszóban is megnyitható.

### III.4.13. Bitráta, tárhely és formátumválasztás

A tömörített videó méretét az átlagos adatsebességből lehet megbecsülni. Több sávnál össze kell adni az egyes sávok bitrátáját. A konténer saját adatai ezen felül foglalnak helyet.

**Egy 45 perces előadás.** A kép átlagos bitrátája 4 Mbit/s, a hangé 128 kbit/s. A közös időtartam 2700 másodperc. Azonos mértékegységre váltva a két adatsebesség együtt 4 128 000 bit/s.

$$
M=\frac{4\,128\,000\cdot2700}{8}
=1\,393\,200\,000\ \mathrm{bájt}
$$

Ez körülbelül 1,39 GB, kettes alapú egységben 1,30 GiB. Egy további 128 kbit/s-os hangsáv 43,2 MB-tal növelné a becslést. Ugyanahhoz a képhez így külön nyelvű szinkron is adható a teljes videó megkettőzése nélkül.

| Felhasználás | Melyik tulajdonság a döntő? |
| --- | --- |
| Táblai levezetés, képernyőfelvétel | A vékony vonalak, indexek és feliratok olvashatósága. |
| Sportfelvétel | A mozgás időbeli felbontása és a megfelelő expozíció. |
| Videóhívás | A kis késleltetés és az ingadozó sávszélességhez igazodó adatsebesség. |
| Vágás és archiválás | Az eredeti felvétel megőrzése és az ismételt veszteséges kódolás kerülése. |

Változó bitrátánál a pillanatnyi adatsebesség jelentősen meghaladhatja az átlagot. A lejátszó puffere átmenetileg áthidalhatja ezt a különbséget. Hosszabb ideig elégtelen sávszélességnél a lejátszás megakadhat vagy kisebb bitrátájú változatra válthat.

**Részletes levezetés és mérés** – [I.1-10. Videótömörítés és információ – H.264](01-kiegészítő-anyagok/01-10-h264-es-informacio.md) · [PDF](01-kiegészítő-anyagok/01-10-h264-es-informacio.pdf) · [JavaScript-példa](01-kiegészítő-anyagok/01-10-h264-demo.cjs)

[III.3. A hang digitalizálása](17-hang.md) · [Tartalomjegyzék](jegyzet.md) · [III.5. Képek digitalizálása](19-kepek.md)
