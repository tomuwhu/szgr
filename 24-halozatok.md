# V.1. Hálózati topológiák és a hálózatok jellemzői

### V.1.1. Mitől működik együtt több számítógép?

Egy tanteremben a hallgatók elérik a helyi fájlszervert és a nyomtatót, de egyetlen külső weboldal sem töltődik be. A szomszéd teremben közben zavartalan az internetezés. Mielőtt újraindítanánk bármelyik eszközt, érdemes lerajzolni, melyik adatút melyik kapcsolaton halad át.

A **számítógép-hálózat** olyan összekapcsolt eszközök rendszere, amelyek közös szabályok szerint adatokat cserélnek. A **topológia** azt írja le, melyik eszköz melyikkel és milyen elrendezésben áll kapcsolatban.

![Otthoni hálózat. A laptop és a telefon rádión, a tévé kábelen kapcsolódik a központi eszközhöz.](24-abrak/lan.svg)

Az otthoni készülék egyetlen dobozban egyesítheti az útválasztó, a kapcsoló és a vezeték nélküli hozzáférési pont szerepét. A szaggatott vonalak itt Wi-Fi-kapcsolatot jelölnek. Ha a szolgáltató felé menő vezeték megszakad, a helyi eszközök megfelelő beállítás mellett továbbra is kommunikálhatnak egymással.

A fejezethez tartozó [interaktív labor](24-labor.html) három külön kérdést vizsgál. Maradt-e járható út? Mennyi idő alatt ér célba az adat? Mi történik, ha a csomagok gyorsabban érkeznek, mint amilyen gyorsan továbbíthatók?

Az egyes készülékek belső működését az [I.3-09. Hálózati eszközök és az adat útja](03-kiegészítő-anyagok/03-09-halozat.md) kiegészítő tárgyalja.

### V.1.2. Kiterjedés, átviteli közeg és szervezés

A hálózatokat több, egymástól független szempont szerint osztályozhatjuk. Az egyetemi hálózat lehet egyszerre helyi kiterjedésű, fizikailag fa szerkezetű, részben vezeték nélküli, és működhetnek rajta központosított szolgáltatások.

| Megnevezés | Jellemző hatókör | Példa |
| --- | --- | --- |
| PAN | Egy személy közvetlen környezete | Telefon és Bluetooth-fülhallgató |
| LAN | Helyi hálózat | Egy iskola épületének gépei |
| WLAN | Vezeték nélküli helyi hálózat | Könyvtári Wi-Fi |
| MAN | Városi léptékű összeköttetés | Városi intézmények optikai hálózata |
| WAN | Egymástól távoli telephelyek | Egy vállalat több országban működő irodái |

A megnevezésekhez nem tartozik minden helyzetre érvényes méterhatár. A WLAN például a helyi hálózat rádiós megvalósítására utal. Az internet sok, önállóan működtetett hálózat összekapcsolásából áll.

**Az átviteli közeg** meghatározza, milyen fizikai jel hordozza az adatokat. A sodrott érpáron villamos jel, az optikai szálban fény, Wi-Fi esetén rádióhullám terjed. Egyetlen weboldal letöltése közben ugyanaz az adat mindhárom közegen áthaladhat.

**Kliens–szerver vagy egyenrangú működés?** A tananyagportálon sok kliens ugyanahhoz a szolgáltatáshoz fordul. Egy egyenrangú, peer-to-peer rendszerben egy résztvevő más gépektől is fogadhat adatot, és maga is kiszolgálhat másokat. Ez az alkalmazás szerepeit írja le. Mindkét működés megvalósítható ugyanazon a fizikai kapcsolókon alapuló hálózaton.

Tervezéskor ezért külön kérdés, hogy hol vannak az eszközök, hogyan kötjük össze őket, és milyen szolgáltatást nyújtanak egymásnak.

### V.1.3. A hálózat mint gráf

Az eszközöket pontokkal, a közvetlen kapcsolatokat élekkel ábrázoljuk. A gráf csúcsainak halmaza V, éleinek halmaza E. Az alábbi láncban hét pontot hat él köt össze.

![Lánc A-tól G-ig. Az A és D közötti három él zöld színű.](24-abrak/lanc.svg)

A további topológiai ábrákon a sötét pontok a kiválasztott végpontok. A zöld vonal egy legrövidebb működő utat mutat A és D között. A szürke kapcsolatok szintén használhatók. Piros szaggatott vonal jelzi a kikapcsolt élt.

| Fogalom | Jelentése a láncban |
| --- | --- |
| Fokszám | B két közvetlen szomszédja A és C. A fokszáma 1. |
| Út | Az A–B–C–D sorozat egymást követő pontjai szomszédosak. |
| Ugrásszám | A és D között három élt kell bejárni. |
| Átmérő | A legrövidebb utak közül a leghosszabb az A–G út, hat éllel. |
| Hídél | Olyan él, amelynek törlése növeli az összefüggő részek számát. A láncban minden él ilyen. |

**Fizikai és logikai topológia.** A fizikai ábra a tényleges vezetékeket és rádiós kapcsolatokat mutatja. A logikai ábra a vizsgált rétegben használható kapcsolatokat írja le. Két távoli telephely egy virtuális összeköttetésen szomszédnak látszhat, miközben az adat fizikailag több útválasztón halad át.

A labor egy élt egy ugrásnak tekint. A rajzon ábrázolt fizikai kapcsolók száma ezért nem azonos automatikusan az IP-szinten mért ugrásszámmal.

### V.1.4. Sín – többen ugyanazon a közegen

A klasszikus **síntopológiában** az állomások közös gerincvezetékre csatlakoznak. A korai koaxiális Ethernet-hálózatokban a gerinc két végét az átviteli közeghez illeszkedő lezárással látták el, hogy csökkentsék a jel visszaverődését.

![Öt állomás csatlakozik egy közös gerincvezetékre. A két vég piros lezárást kapott.](24-abrak/sin.svg)

Tegyük fel, hogy B egy keretet küld D-nek. A villamos jel a közös vezetéken más állomásokhoz is eljut. A címzés teszi lehetővé, hogy a hálózati kártyák eldöntsék, melyik keretet kell továbbadniuk saját gépüknek.

Ha B és E szinte egyszerre kezdenek adni, a jel véges terjedési sebessége miatt mindketten szabadnak érzékelhetik a közeget. A klasszikus félduplex Ethernet CSMA/CD eljárása érzékeli az ütközést. Az érintett állomások megszakítják az adást, majd véletlen idejű várakozás után próbálkoznak újra.

A közös gerinc nem azonos a lánccal. A láncban két szomszéd között külön kapcsolat van. A sínen a teljes szakasz egyetlen megosztott átviteli közeg. A gerinc megszakadása vagy hibás lezárása távoli állomások kommunikációját is megzavarhatja.

A [topológiai labor](24-labor.html#ut) pont–pont kapcsolatokat modellez, ezért a közös sín működését külön ábra szemlélteti. A közeg megosztása és az önálló kapcsolatok közötti különbség a mai vezetékes és rádiós hálózatok megértéséhez is szükséges.

### V.1.5. Csillag – egy központ, külön végponti kapcsolatok

A csillagban minden külső pont saját kapcsolattal éri el a központot. Egy számítógépteremben ez általában azt jelenti, hogy minden munkaállomástól külön kábel vezet a kapcsolószekrényhez.

![Hat külső pont csatlakozik G-hez. A és D között az út A–G–D.](24-abrak/csillag.svg)

A példában G a kapcsoló, A és D két számítógép. Az adat A-tól G-ig, majd G-től D-ig halad. Ha B kábele megszakad, A és D útvonala változatlan. Ha G tápellátása szűnik meg, a hat külső állomás egyikének sem marad közvetlen kapcsolata másik állomással.

**Ugyanolyan kábelezés, eltérő viselkedés.** Egy régi hub a beérkező jelet a többi porton megismételte. A kapcsoló a megtanult MAC-címek alapján az ismert egyedi célcímű keretet a megfelelő kimenetre irányíthatja. Két különálló géppár egyidejű kommunikációjára így lehetőség nyílik, ha a felhasznált kapcsolatok és a kapcsoló belső kapacitása elegendő.

**Laborpróba.** A Csillag nézetben kapcsoljuk ki a BG élt. Hat pont marad egy összefüggő részben, B különválik. A hat pont között 6 · 5 / 2 = 15 pár érheti el egymást. A Hibák törlése után kapcsoljuk ki G-t. Az eredmény 0 a 21-ből.

A számláló a központi eszközt is beleszámítja a hét pontba. Ha kizárólag a hat tanulói gép közötti kapcsolatokat vizsgálnánk, már a kiinduló állapotban is csak 15 párunk lenne.

### V.1.6. Gyűrű – kerülőút egyetlen szakadás után

A gyűrűben minden pont két szomszédhoz kapcsolódik. Az ábrán az élek mindkét irányban járhatók. A és D között az A–B–C–D út három ugrás, az A–G–F–E–D négy ugrás.

![Ép gyűrű, a rövidebb út A–B–C–D.](24-abrak/gyuru.svg)

**Mi történik, ha megszakad a BC kapcsolat?** A felső út eltűnik, de a másik irányban továbbra is elérhető D. A hálózat egyetlen, hét pontot tartalmazó lánccá nyílik szét.

![A BC él megszakadt. Az A–G–F–E–D kerülőút továbbra is működik.](24-abrak/szakadas.svg)

Ha ezután az EF élt is megszakítjuk, az A, B, F, G pontok és a C, D, E pontok két külön részbe kerülnek. Az elsőben hat, a másodikban három elérhető pár marad. A 21 eredeti párból tehát 9 működik, de A már nem éri el D-t.

Ez a kétirányú gráf szerkezeti tulajdonsága. Az egyirányú gyűrű, a vezérjeles hozzáférés és a tartalék útra átkapcsoló hálózat külön működési szabályokat használhat. A kábelezés önmagában még nem garantálja az automatikus helyreállást.

### V.1.7. Fa – hálózati hierarchia egy iskolában

Egy iskola két emeletén két-két tanterem működik. A és B az első, C és D a második emelet végpontjai. E és F az emeleti kapcsolók, G az épület központi kapcsolója.

![Kétszintű elosztás G gyökérrel. A két emelet között az A–E–G–F–D út vezet.](24-abrak/fa.svg)

A és B helyi keretforgalma a példában az E kapcsolón keresztül haladhat. A és D között viszont az épület központi szintjét is igénybe kell venni. Az emeleti felmenő kapcsolatot több végpont forgalma osztja meg.

Egy n pontból álló összefüggő fa pontosan n − 1 élet tartalmaz. Bármely két pont között egyetlen egyszerű út vezet. Ez megkönnyíti az út követését, ugyanakkor egyetlen él kiesése is kettévágja a fát.

| Esemény | Mit tapasztalnak az állomások? |
| --- | --- |
| AE kiesik | Csak A válik el a többiektől. |
| EG kiesik | A és B még eléri egymást, de az épület többi része elérhetetlen számukra. |
| G kiesik | Mindkét emelet helyi kapcsolatai megmaradnak, az emeletek közti út megszűnik. |

A bevezető példában a működő helyi nyomtató és fájlszerver arra utalhat, hogy az emeleti hálózat ép. Ha mindkét szolgáltatás ugyanazon az emeleten van, érdemes megvizsgálni a felmenő kapcsolatot. A tünetből azonban önmagában még nem következik kábelhiba. Hibás alapértelmezett átjáró vagy névfeloldási probléma is okozhat hasonló jelenséget.

### V.1.8. Részleges és teljes háló – mennyibe kerül a tartalék út?

A részlegesen összekapcsolt hálóban (*partial mesh*) egyes pontok között közvetlen összeköttetés van, más pontok közvetítőkön át érik el egymást. A gyűrűt három további éllel egészítettük ki. A és D között így már az A–E–D út is választható.

![Részleges háló tíz éllel, két ugrásból álló A–E–D útvonallal.](24-abrak/halo.svg)

A teljes hálóban (*full mesh*) minden pont minden másik ponttal közvetlen kapcsolatban áll. Mind a hét pontnak hat szomszédja van, de a kétirányú éleket mindkét végüknél megszámoltuk, ezért kettővel osztunk.

![Teljes háló hét csomóponttal és huszonegy éllel. A közvetlenül eléri D-t.](24-abrak/teljes.svg)

$$
|E|=\frac{n(n-1)}{2}
$$

Hét ponthoz 21, húszhoz 190, százhoz 4950 kapcsolat kellene. Egy újabb pont csatlakoztatásakor minden meglévő ponthoz új él szükséges. A teljes fizikai háló költségét a kábelek mellett a portok, a szerelés és az üzemeltetés is növeli. Ezért gyakran csak a legfontosabb csomópontok kapnak több független kapcsolatot.

### V.1.9. Hibrid hálózat és valódi hibatűrés

A gyakorlatban egy épületben több topológia is találkozhat. Az alábbi hálózat két szélén csillagszerű elrendezés, középen háromszög található. Az előző iskolai fához képest egyetlen új vezeték jelent meg E és F között.

![Hibrid hálózat. A közvetlen EF kapcsolat mellett az E–G–F út is rendelkezésre áll.](24-abrak/hibrid.svg)

A [laborban](24-labor.html#ut) válasszuk a Hibrid hálózatot. A legrövidebb út A–E–F–D. Az EF él kikapcsolása után az adat E és F között G-n keresztül kerülhet. A két út középső szakasza eltér, mégis mindkettő használja az AE és FD kapcsolatot. A teljes út tehát továbbra is sérülékeny.

**Közös hibaforrás.** Két külön optikai szál a gráfon két független kapcsolatnak látszhat. Ha ugyanabban a föld alatti csatornában futnak, egyetlen földmunka mindkettőt elvághatja. Hasonló közös hibaforrás lehet két kapcsoló azonos tápegysége.

**A hurok kezelése.** Ethernet-kapcsolók között egy zárt fizikai útvonal szabályozás nélkül a szórási keretek ismételt továbbításához vezethet. A feszítőfa-protokollok, például az STP és az RSTP, hurokmentes aktív topológiát alakítanak ki. Hibakor egy addig tartalék kapcsolat továbbításra válthat.

A labor azonnal megtalálja a még létező legrövidebb utat. Egy valós hálózatban idő kell a kiesés felismeréséhez és a továbbítási állapot módosításához. Ezt a helyreállási időt külön kell mérni.

### V.1.10. A topológiák számszerű összehasonlítása

A táblázat azonos, hétpontos hálózatokat vizsgál ép állapotban. Minden él kétirányú, költsége egy. A kapcsolatok fizikai hossza a rajzon nem befolyásolja a számítást.

| Topológia | Élek | A–D ugrás | Átmérő | Egyetlen él törlése szétszakíthatja? |
| --- | ---: | ---: | ---: | --- |
| Lánc | 6 | 3 | 6 | Igen |
| Csillag | 6 | 2 | 2 | Igen |
| Gyűrű | 7 | 3 | 3 | Nem |
| Fa a két emelettel | 6 | 4 | 4 | Igen |
| Részleges háló a példában | 10 | 2 | 3 | Nem |
| Teljes háló | 21 | 1 | 1 | Nem |
| Hibrid a példában | 7 | 3 | 3 | Igen |

**Hogyan keres utat a szimulátor?** A szélességi keresés a forrástól indul. Először az egy ugrással elérhető szomszédokat keresi meg, majd ezek még ismeretlen szomszédait. Mivel az élek költsége azonos, az első megtalált út minimális ugrásszámú. Azonos hosszúságú utak közül a feldolgozási sorrend dönthet.

Az elérhető párok számításához minden működő pontból elindíthatunk egy keresést. Ha egy hálózat három összefüggő része rendre 3, 2 és 2 pontból áll, akkor a három részben 3 + 1 + 1 = 5 elérhető pár van. A kikapcsolt pontok továbbra is beleszámítanak az eredeti 21 párba, de elérhetőként nem szerepelnek.

**A rövidebb út nem mindig gyorsabb.** Egy közvetlen rádiós kapcsolat késleltetése lehet 20 ms, míg két optikai szakasz egyenként 2 ms többletet jelent. Ha az időt akarjuk minimalizálni, az éleket időértékekkel kell súlyozni. Nemnegatív súlyokra például Dijkstra algoritmusa használható.

### V.1.11. Kapacitás, átviteli sebesség és hasznos adat

Egy kapcsoló három munkaállomást szolgál ki. Mindegyik egyszerre szeretne 60 Mbit/s sebességgel adatot küldeni ugyanarra a szerverre. A szerver felé egyetlen 100 Mbit/s-os kimenet vezet.

![A, B és C ugyanazon a pirossal jelölt, 100 Mbit/s-os kimeneten osztozik.](24-abrak/terheles.svg)

A három forrás összesen 180 Mbit/s terhelést kínál fel. A kimenet a példában 100 Mbit/s adatot képes továbbítani. Ha a terhelés fennmarad, és a küldők nem lassítanak, másodpercenként 80 millió bit, azaz 10 MB többlet keletkezik.

| Mennyiség | Mire ad választ? |
| --- | --- |
| Kapacitás | Mekkora adatsebességet enged meg a vizsgált kapcsolat? |
| Átbocsátóképesség (*throughput*) | A mérés során ténylegesen mennyi adat jutott át időegységenként a vizsgált rétegben? |
| Hasznos adatsebesség (*goodput*) | Mennyi új alkalmazási adat érkezett meg, a protokolltöbblet és az ismétlések nélkül? |

Ha a három folyam egyenlő részt kapna a kimenetből, egyenként körülbelül 33,3 Mbit/s jutna nekik. Az egyenlő elosztás külön feltételezés. Az ütemezés, a protokoll és a többi kapcsolat is befolyásolja a tényleges arányt.

Egy 500 MB-os állomány 4 milliárd bit. A teljes 100 Mbit/s-ot hasznos adatokra fordítva 40 másodperc kellene az átvitelhez. A mért 80 Mbit/s-os hasznos sebesség mellett ugyanez 50 másodperc. Itt a mega előtag egymilliót, egy bájt nyolc bitet jelent.

### V.1.12. Késleltetés – miért nem érkezik meg azonnal a csomag?

Egy 1500 bájtos csomag 12 000 bitből áll. Ha az összeköttetés 12 Mbit/s-os, a bitek sorban történő kibocsátása egy ezredmásodpercig tart. Ettől független kérdés, mennyi idő alatt jut el a jel a vezeték másik végére.

| Összetevő | Mitől függ? | Példa |
| --- | --- | --- |
| Feldolgozás | Az eszköz által végzett műveletektől | A fejléc értelmezése |
| Sorban állás | A korábban érkezett csomagoktól | Másik állomás adása még tart |
| Adási idő | A csomag bitszámától és az adatsebességtől | 12 000 bit / 12 Mbit/s = 1 ms |
| Terjedési idő | A távolságtól és a jel sebességétől | 200 km optikai szálon közel 1 ms |

$$
t_{\mathrm{adás}}=\frac{L}{R},\qquad
t_{\mathrm{terjedés}}=\frac{d}{v}
$$

A terjedési példában 200 000 km/s sebességgel számoltunk. Ha a kapcsolatot 12-ről 120 Mbit/s-ra gyorsítjuk, az adási idő 1 ms-ról 0,1 ms-ra csökken. A terjedési idő ugyanazon az úton továbbra is közel 1 ms. Feldolgozás és várakozás nélkül az összeg 2 ms-ról 1,1 ms-ra változik.

Az **RTT** (*round-trip time*) az oda-vissza út ideje. Tartalmazhatja a válasz előállításának idejét is. Ha a két irány eltérő útvonalon halad, vagy az egyik irányban hosszabb sor áll, az RTT fele csak becslés az egyirányú késleltetésre.

Egy webalkalmazásban húsz, egymás válaszára váró kérés 80 ms-os RTT mellett önmagában mintegy 1,6 másodpercnyi várakozást jelenthet. A párhuzamosítható kéréseknél ezek az időszakok részben átfedhetik egymást.

### V.1.13. Szimuláció – négy csomag három kapcsolaton

A [második szimulációban](24-labor.html#csomag) a forrás négy, egyenként 1500 bájtos csomagot küld. A három kapcsolat sebessége rendre 12, 6 és 12 Mbit/s. A köztes eszköz minden csomagot teljes egészében fogad, mielőtt továbbküldi. Ez a tárolva továbbítás (*store-and-forward*) modellje.

![A négy csomag adási idői. A lassú középső kapcsolat folyamatosan foglalt az 1. és a 9. ezredmásodperc között.](24-abrak/ido.svg)

Mindhárom sor ugyanazt az időtengelyt használja. Az azonos szín és szám ugyanazt a csomagot jelöli. Az első csomag az első kapcsolaton 1, a másodikon 2, a harmadikon 1 ms alatt jut át. A terjedési időt kezdetben nullára állítottuk.

| Csomag | Első kapcsolat | Második kapcsolat | Harmadik kapcsolat |
| --- | --- | --- | --- |
| 1. | 0–1 ms | 1–3 ms | 3–4 ms |
| 2. | 1–2 ms | 3–5 ms | 5–6 ms |
| 3. | 2–3 ms | 5–7 ms | 7–8 ms |
| 4. | 3–4 ms | 7–9 ms | 9–10 ms |

Az első csomag 4 ms alatt ér célba. A második már az első továbbításával egy időben elindulhat. A leglassabb kapcsolat miatt az újabb csomagok két ezredmásodpercenként érkeznek. A teljes idő 4 + 3 · 2 = 10 ms.

Emeljük a második kapcsolatot 12 Mbit/s-ra. Az első csomag ideje 3 ms, a negyediké 6 ms. Állítsunk most szakaszonként 1 ms terjedési időt is. Az első és az utolsó érkezés egyaránt 3 ms-mal későbbre tolódik, mert három szakaszon haladnak át.

### V.1.14. Szimuláció – várakozási sor, csomagvesztés és jitter

A [harmadik szimulációban](24-labor.html#puffer) időlépésenként hét csomag érkezik, öt továbbítható, és nyolc maradhat a pufferben. A modellben az adott lépésben érkezők is részt vehetnek az azonnali kiszolgálásban. A nyolcas korlát a lépés végén várakozó csomagokra vonatkozik.

![A várakozási sor négy lépésben megtelik. Az ötödik lépéstől minden körben két csomag elvész.](24-abrak/sor.svg)

A zöld oszlopok a sor hosszát, a piros számok az adott lépésben eldobott mennyiséget mutatják. A negyedik lépés végére nyolc csomag várakozik, de még egyetlen csomag sem veszett el. Az ötödik lépésben 8 + 7 = 15 csomagból öt távozhat. A fennmaradó tízből csak nyolcnak jut hely.

A tizenkettedik lépésnél ellenőrizhető az adatok megmaradása.

$$
84=60+8+16
$$

A 84 érkezőből 60 továbbjutott, 8 vár, 16 elveszett. Az eddigi veszteségi arány 16 / 84 ≈ 19,05%. A még várakozó nyolc csomagot nem számítjuk elveszettnek.

Növeljük a puffert 24-re. A tizenkettedik lépés végéig nincs veszteség, de már 24 csomag várakozik. A tartósan nagyobb érkezési sebességet egyetlen véges puffer sem képes korlátlan ideig kiegyenlíteni.

A késleltetés ingadozását gyakran **jitternek** nevezik. Ha az egymást követő hangcsomagok hol 20, hol 65 ms alatt érkeznek meg, a lejátszó rövid ideig gyűjtheti őket az egyenletes lejátszáshoz. A hosszabb várakozás viszont beszélgetés közben érezhető késést okozhat.

### V.1.15. Vezetékes és vezeték nélküli hálózatok

Egy laborban húsz laptop ugyanahhoz a hozzáférési ponthoz csatlakozik. A hálózat ábrája csillagra emlékeztet, de a rádiós közeg használata másként alakul, mint húsz külön kapcsolóportra kötött számítógépnél.

| Tulajdonság | Kapcsolt Ethernet | Wi-Fi |
| --- | --- | --- |
| Hozzáférés | Külön végponti kapcsolat a kapcsolóig | Azonos rádiócsatornán több állomás osztozhat |
| Egyidejű adás és vétel | Teljes duplex módban lehetséges | Egy hagyományos rádiós kapcsolaton az adás és a vétel időben elkülönül |
| Jellemző korlát | Portsebesség, felmenő ág, kábelminőség | Távolság, falak, interferencia, foglalt adásidő |
| Mozgás | A kábelhez kötött | Lefedettségen belül lehetséges |

**Az adatáramlás iránya.** Szimplex kapcsolatnál egy irányban halad az információ. Félduplex működésnél mindkét fél adhat, de felváltva. Teljes duplex kapcsolatnál a két irány egyszerre is használható. Egy 1 Gbit/s-os teljes duplex Ethernet-kapcsolat ideális esetben mindkét irányban egyszerre továbbíthat 1 Gbit/s-ot. Egyetlen irányban ettől még nem lesz 2 Gbit/s a kapacitása.

A **rádiós adásidő** megértéséhez vegyünk két eszközt. Az egyik 100, a másik 20 Mbit/s sebességgel tud továbbítani. Azonos, 10 Mbit adat továbbítása ideális esetben 0,1, illetve 0,5 másodpercig foglalja a közeget. Ha egymás után adnak, ez a két átvitel együtt 0,6 másodpercet igényel, még a vezérlési többlet előtt.

A lassú végpont így azonos adatmennyiség mellett is több közös időt használhat. A hozzáférési pont jó elhelyezése ezért más eszközök számára is javíthatja a rendelkezésre álló kapacitást.

### V.1.16. Esettanulmány – két informatikaterem hálózata

Az iskola két termében egyenként 15 munkaállomás van. A két terem saját kapcsolója egy-egy 1 Gbit/s-os felmenő ággal csatlakozik az épület központi kapcsolójához. A helyi szerver egyetlen 1 Gbit/s-os porton érhető el. Az iskola internetkapcsolata 300 Mbit/s.

**Első helyzet – mindenki ugyanazt a helyi állományt tölti le.** Harminc gép külön-külön kér egy 500 MB-os lemezképet a szervertől. A szerver összesen 15 GB, vagyis 120 Gbit adatot küld. Az 1 Gbit/s-os szerverkapcsolat miatt az összes letöltés befejezése legalább 120 másodpercet igényel. A két terem felmenő ágának együttes kapacitása ennél nagyobb, de a közös forrás csak egy porton küld.

**Második helyzet – online videóóra.** Harminc különálló videófolyam egyenként átlagosan 6 Mbit/s-ot igényel. Az összesített 180 Mbit/s a 300 Mbit/s-os kapcsolat 60 százaléka. Ez az átlag önmagában nem garantálja az akadásmentes órát. A pillanatnyi csúcsok, más osztályok forgalma és a helyi Wi-Fi terhelése is számít.

**Harmadik helyzet – egyetlen terem válik elérhetetlenné.** A terem gépei továbbra is elérik a saját kapcsolójukra csatlakozó nyomtatót. A központi szerver és a külső webhelyek csak a szomszéd teremből működnek. A hibakeresés első jelöltje az érintett terem felmenő ága és az ahhoz tartozó beállítások. A [fa modellben](24-labor.html#ut) az EG él kikapcsolásával hasonló állapotot kapunk.

A topológia az útvonalakat határozza meg, a kapacitás az időegységenként továbbítható mennyiséget, a késleltetés az egyes csomagok útjának idejét. A következő fejezetben az adatcserét szabályozó protokollok kerülnek előtérbe.

[Interaktív hálózati labor](24-labor.html) · [I.3-09. Hálózati eszközök](03-kiegészítő-anyagok/03-09-halozat.md) · [IV.4. Külső JavaScript-könyvtárak](23-cdnjs.md) · [Tartalomjegyzék](jegyzet.md) · [V.2. Számítógép-hálózati protokollok](25-protokollok.md)
