# I.3-07. Az alaplap, a buszrendszerek és az interfészek

### 1. Melyik úton jut el egy fénykép a meghajtóra?

[Interaktív alaplaplabor](03-07-labor.html) · [A számítógép részei](../03-eszkozok.md) · [Háttértárak](03-06-hattertarak.md)

Egy fényképész 10 GB képet másol külső SSD-ről a számítógépébe. A külső házon 20 Gbit/s felirat van, a belső meghajtó adatlapja 550 MB/s írást ígér. A másolás közben a program 526 MB/s körüli értéket jelez. Segítene egy gyorsabb kábel?

A válaszhoz rajzoljuk fel a két adatmozgást. Feltételezzük, hogy a fájlokat az operációs rendszer memóriapuffereken keresztül másolja, és a forrás adatai még nincsenek a fájlgyorsítótárban.

| Szakasz | Az adatok útja |
|---|---|
| Olvasás | Külső SSD → külső ház vezérlője → USB-kábel → USB-gazdavezérlő → RAM |
| Írás | RAM → tárolóvezérlő → belső kapcsolat → célmeghajtó |

Az alkalmazás mindkét szakaszhoz munkát kér az operációs rendszertől. A processzor előkészíti a kéréseket, a vezérlők pedig képesek közvetlenül a memóriába vagy a memóriából továbbítani az adatot. A teljesítményt a kapcsolat sebessége mellett a műveletek mérete és időzítése is befolyásolja.

**Indítsd el a labort.** A Másolás lapon állítsd át kizárólag az USB üzemmódját 10-ről 20 Gbit/s-ra. Figyeld meg a másolási időt. Ezután válassz PCIe 4.0 ×4 célkapcsolatot, és emeld a cél írási sebességét 2500 MB/s-ra. Próbáld ki újra a két USB-módot. Mi változott?

A fejezetben az adatkapcsolatokhoz decimális egységeket használunk. Egy MB egymillió bájt, egy GB egymilliárd bájt. A memóriapéldában 1 KiB pontosan 1024 bájt. A labor számított eredményeket mutat. Valódi eszközök sebességét nem méri.

### 2. Az alaplap fizikai és logikai felépítése

Az alaplap többrétegű nyomtatott áramköri lap. A rétegeken jelvezetékek, tápellátási hálózatok és referenciafelületek futnak. A csatlakozók mechanikailag rögzítik a modulokat, az érintkezők pedig összekötik a megfelelő áramköröket. A jel útja sokszor a lap belsejében folytatódik, ezért a foglalatok távolságából nehéz megjósolni, melyik milyen vezérlőhöz tartozik.

| Terület | Feladat | Mire figyelj a kapcsolási vázlaton? |
|---|---|---|
| CPU-foglalat vagy forrasztott rendszerchip | végrehajtás és integrált vezérlők | mely portok indulnak innen |
| DIMM-foglalatok | memóriamodulok kapcsolata | melyik foglalat melyik csatorna része |
| VRM | a szükséges tápfeszültségek előállítása | melyik fogyasztót táplálja |
| Lapkakészlet | további perifériák kiszolgálása | mely eszközök osztoznak a CPU felé vezető úton |
| PCIe- és M.2-foglalatok | bővítőkártyák és modulok | bekötött sávok száma, megosztások |
| Firmware-t tároló flash | indulási program tárolása | melyik platformot támogatja a firmware |

Egy asztali gépben gyakori, hogy a CPU tartalmazza a memóriavezérlőt és néhány nagy sebességű PCIe-portot. A további USB-, SATA- és PCIe-kapcsolatok egy része a lapkakészlethez tartozhat. Rendszerchipben ezek közül több egység közös lapkán helyezkedhet el.

**Induláskor** a platform firmware-e előkészíti a hardvert, beállítja a memóriát, felderíti a rendszerindításhoz szükséges eszközöket, és betölti a kiválasztott rendszerindító programot. Az operációs rendszer saját illesztőprogramjai később átveszik az eszközök kezelését.

**Gyakorlat.** Egy alaplapi kézikönyvben keresd meg a blokkdiagramot és a foglalatmegosztási táblázatot. Ha két M.2-foglalat közül csak az egyik csatlakozik közvetlenül a processzorhoz, jegyezd fel, milyen további eszközökkel osztozik a másik a közös adatúton.

### 3. Busz, pont–pont kapcsolat és protokoll

Egy klasszikus párhuzamos buszon több eszköz kapcsolódhat ugyanahhoz a vezetékkészlethez. A cím kijelöli a célhelyet, az adatvezetékek viszik a tartalmat, a vezérlőjelek megadják a műveletet és az időzítést. Közös vezetéken szabályozni kell, hogy ki mikor adhat. Ezt a döntést arbitrációnak nevezzük.

A PCI Express csomagokat továbbító, pont–pont összeköttetésekből épül fel. Egy kapcsoló több eszköz forgalmát továbbíthatja. A különálló alsó kapcsolatok egyszerre dolgozhatnak, de az azonos felső kimenetre tartó csomagok továbbra is versenyezhetnek egymással.

| Fogalom | Kérdés | Példa |
|---|---|---|
| Csatlakozó | Mi illik össze fizikailag? | USB Type-C |
| Jelátvitel | Milyen elektromos jelek érkeznek? | differenciális soros jel |
| Kapcsolat | Mekkora az aktív szélesség és ráta? | PCIe 3.0 ×4 |
| Protokoll | Mit jelentenek az üzenetek? | NVMe olvasási parancs |
| Illesztőprogram | Hogyan vezérli a gép az eszközt? | tárolómeghajtó-program |

**Miért lehet gyors a soros átvitel?** Párhuzamos átvitelkor az együttesen értelmezett biteknek megfelelő időablakban kell megérkezniük. A vezetékek hossza, a terhelés és az áthallás eltérése nehezíti ezt. Nagy sebességű soros összeköttetésnél a vevő a jelből állíthatja elő a mintavétel időzítését. Több sáv használatakor a sávok közötti eltérést is kezelni kell.

Egy differenciális párban a vevő két vezeték feszültségkülönbségét érzékeli. Ha mindkét vezetéken azonos $n$ zaj jelenik meg, ideális esetben $(V_++n)-(V_-+n)=V_+-V_-$. Az eltérő zavarok már megmaradhatnak. Ezért fontos a nyomvonalvezetés és az elektromos illesztés.

**Irányok.** Teljes duplex kapcsolatban a két irány egyszerre használható. Egy irány 4 GB/s-os kapacitásából egyetlen egyirányú fájlmásolás számára továbbra is legfeljebb 4 GB/s áll rendelkezésre.

### 4. Alaplaplabor – közös út a CPU felé

Válaszd az **Alaplap** lapot. Az ábrán az egyik SSD, az USB és a hálózati adapter a lapkakészlethez csatlakozik. A közös kapcsolat mindkét irányban külön-külön 4000 MB/s hasznos adatot képes vinni. A nyilak a nagy tömegű adat irányát jelölik. A kisebb vezérlőüzeneteket most elhagyjuk.

![A három forrás a lapkakészlet és a CPU közötti kapcsolaton osztozik](03-07-0.png)

*1. ábra. Alapállapotban az USB, a hálózat és az SSD egyaránt a RAM felé küld adatot. A dobozokban a ténylegesen kiszolgált modellsebességek olvashatók.*

A három igény 1000, 800 és 3200 MB/s. Összegük 5000 MB/s. A labor túlterheléskor az igények arányában osztja el a keretet. Ha az összigény $D>0$, a kapacitás $C$, az egyedi igény pedig $d_i$, a teljesített sebesség

$$
r_i=d_i\min(1,C/D).
$$

A közös szorzó 0,8. Az USB így 800, a hálózat 640, az SSD 2560 MB/s-ot kap. Valódi vezérlők más sorrendet, prioritást vagy forgalomszabályozást is alkalmazhatnak.

**Két eltérő beavatkozás.** Válts az SSD-nél írásra. Most 1800 MB/s tart a CPU felé, 3200 MB/s pedig visszafelé. Mindkét igény teljesíthető. Ezután állíts vissza olvasást, és kösd a második SSD-t közvetlenül a CPU-hoz. A lapkakészlet felől ismét csak 1800 MB/s érkezik, de az SSD adata külön úton szintén a RAM-ba jut.

Az első változtatás az adat irányát, a második az útvonalát változtatta meg. A memóriavezérlő kapacitását a modell mindkét esetben elegendőnek tekinti.

### 5. PCI Express – a kapcsolat szélessége

A PCIe-hierarchia processzor felőli oldalán található a *root complex*. Ennek portjaihoz közvetlenül vagy kapcsolón keresztül végpontok, például grafikus kártyák, hálózati vezérlők és SSD-k csatlakozhatnak.

Egy **sáv** (*lane*) mindkét irányhoz külön differenciális vezetékpárt használ. Az ×4 kapcsolat négy ilyen sávot fog össze. A két vég a kapcsolat felépítésekor egyezteti a használható működési módot. A labor az 1–5. generációt modellezi, és a legnagyobb közösen támogatott, hibamentesen használható módot feltételezi.

| Generáció | Ráta sávonként | Vonali kód | Egyirányú keret ×1 | Keret ×4 |
|---|---:|---|---:|---:|
| 1.0 | 2,5 GT/s | 8b/10b | 250 MB/s | 1000 MB/s |
| 2.0 | 5 GT/s | 8b/10b | 500 MB/s | 2000 MB/s |
| 3.0 | 8 GT/s | 128b/130b | 985 MB/s | 3938 MB/s |
| 4.0 | 16 GT/s | 128b/130b | 1969 MB/s | 7877 MB/s |
| 5.0 | 32 GT/s | 128b/130b | 3938 MB/s | 15 754 MB/s |

A GT/s másodpercenként egymilliárd jelátviteli egységet jelent. A táblázat generációinál egy átvitel egy bináris jelértéket hordoz. A kódolás hatásfoka 8/10 vagy 128/130. Ha $g$ a táblázat szerinti ráta GT/s-ban, $w$ a sávszám és $\eta$ a kódolási arány, akkor az egyirányú keret

$$
R_{\rm GB/s}=\frac{gw\eta}{8}.
$$

**Példa.** PCIe 3.0 ×4 esetén $8\cdot4\cdot128/(130\cdot8)=3{,}93846$ GB/s. Ugyanezt a kódolás utáni keretet adja a PCIe 4.0 ×2 is. Az egyenlő összsebességből azonban nem következik, hogy egy adott kártya mindkét módban képes működni.

A [PCI-SIG műszaki áttekintése](https://pcisig.com/sites/default/files/2026-01/PCI-SIG%20Cabling%20Webinar_FINAL.pdf#page=4) a generációk eltérő jelátvitelét is bemutatja. A fenti képletet későbbi kódolási rendszerekre nem alkalmazzuk automatikusan.

### 6. PCIe-labor – hova tűnik a névleges sávszélesség?

A **PCIe** lapon az alaplapi port 4. generációs, négy bekötött sávval. A kártya 3. generációs és legfeljebb 16 sávot használ. A közös generációt a kártya, a közös szélességet az alaplap korlátozza. Az eredmény 3.0 ×4.

![A sávok és a PCIe csomagmodell alapbeállítása](03-07-1.png)

*2. ábra. A zöld mezők az aktív sávokat mutatják. A táblázat a kódolás utáni, a felső számláló pedig a csomagtöbblettel tovább csökkentett értéket is megadja.*

Egy csomag a továbbítani kívánt adatok mellett fejlécet és ellenőrző információt is hordoz. Legyen $P$ a hasznos tartalom, $H$ a csomaghoz rendelt átlagos többlet bájtban. A laborban $H$ állítható modellparaméter. Az egyszerű becslés folyamatos adást és azonos méretű adatcsomagokat feltételez.

$$
R_{\rm hasznos}=R_{\rm kodolt}\frac{P}{P+H}.
$$

A 256 bájtos tartalom és 24 bájtos többlet esetén a hasznos hányad 91,43%. A 3,938 GB/s-ból 3,601 GB/s marad. Ugyanezzel a többlettel 32 bájtos csomagoknál csak 57,14% a hasznos rész.

**Próba.** Emeld a kártya generációját 4-re. Ezután növeld az alaplap sávszámát nyolcra. Melyik lépés duplázta meg a keretet? Ebben a modellben mindkettő, mert a másik vég mindkét változtatást támogatta.

### 7. A PCIe-tranzakció és az eszköz felismerése

A processzor egy perifériát többféle művelettel érhet el. Más kérdés az eszköz típusának azonosítása, a vezérlőregiszter elérése és egy több megabájtos adatblokk átvitele. A PCIe ezeket csomagokkal valósítja meg.

**Felderítéskor** a rendszer megvizsgálja az eszközök konfigurációs terét. Ebben gyártó- és eszközazonosító, osztálykód és erőforrásigény is található. A BAR (*Base Address Register*) segítségével a rendszer címtartományt rendelhet az eszköz által megvalósított erőforráshoz.

Tegyük fel, hogy egy képzeletbeli vezérlő regiszterterületének kezdete `0x80000000`. Egy regiszter a kezdettől `0x40` bájtra található. A hozzá tartozó cím `0x80000040`. A cím ebben a példában az eszközhöz irányítja a műveletet. A [mini assembler kijelzője](03-01-mini-assembler.md) ugyanennek az alapelvnek egy egyszerű változatát mutatta be.

| Réteg | Feladata egy olvasás során |
|---|---|
| Tranzakciós réteg | a kérés és a válasz leírása, azonosítása |
| Adatkapcsolati réteg | egy összeköttetés megbízható kiszolgálása |
| Fizikai réteg | jelátvitel, sávok kezelése, vevőoldali helyreállítás |

**Kérés és válasz.** Egy memóriaolvasási kérésben a kérő fél megadja a címet és a hosszt. A választ egy vagy több adatot tartalmazó teljesítési csomag hozhatja vissza. A címkék segítenek a még folyamatban lévő kérések és a válaszok összerendelésében.

Miért előnyös több párhuzamos kérés? Ha 256 bájtonként 2 µs-ot várnánk a válaszra, és mindig csak egy kérés lenne úton, a felső korlát 128 MB/s. Tizenhat független kérés mellett a késleltetésből adódó korlát 2048 MB/s-ra nőhet, amennyiben a kapcsolat és a végpont ezt kiszolgálja.

A [Linux PCI-illesztőprogramok dokumentációja](https://docs.kernel.org/PCI/pci.html) a felderítés után szükséges erőforrásfoglalást, a DMA előkészítését és a megszakítások kezelését is bemutatja.

### 8. USB – mit csinál a gazdagép?

Amikor egy USB-billentyűzetet és egy külső SSD-t ugyanarra az elosztóra csatlakoztatunk, két különböző feladat jelenik meg. A billentyűzet kis mennyiségű, időben fontos adatot küld. Az SSD nagy blokkok megbízható átvitelét igényli. A gazdavezérlő mindkét eszközhöz adatátviteli kéréseket kezel.

**Felismerés.** A port állapotváltozása után a rendszer megállapítja, hogy eszköz érkezett. A beállítási folyamatban címet rendel hozzá, leírókat olvas ki, majd konfigurációt választ. A leírók többek között azt is közlik, milyen funkciókat és végpontokat kínál az eszköz. Egyetlen fizikai készülék például mikrofonként és hangkimenetként is működhet.

A **végpont** az eszközön belüli logikai adatforrás vagy adatnyelő. Az IN és OUT irányt a gazdagéphez viszonyítjuk. Az IN adatot hoz a gépbe, az OUT a gazdagéptől a periféria felé halad.

| Átviteli típus | Mit részesít előnyben? | Tipikus példa |
|---|---|---|
| Control | konfigurálás és vezérlés | leírók lekérése |
| Bulk | nagy mennyiségű, megbízható adat | fájlmásolás |
| Interrupt | rendszeres kiszolgálási lehetőség | billentyűzet, egér |
| Isochronous | időzített adatfolyam | élő hang |

Az USB interrupt átvitel és a CPU megszakítása két különböző mechanizmus. Az előbbi a periféria és a gazdavezérlő közti átviteli típust nevezi meg. Az utóbbi például az operációs rendszert értesítheti arról, hogy a vezérlő végzett egy kéréssel.

**Példa.** Egy sztereó hangfolyam 48 000 mintát ad másodpercenként és csatornánként. Ha egy minta 24 bitet foglal, és szorosan csomagoljuk, a hasznos adatáram $48000\cdot2\cdot24/8=288000$ B/s. A névleges sebességhez képest kis terhelés mellett is hallható hiba lehet egy túl későn érkező adatblokk. Az átlagsebesség önmagában nem fejezi ki az időzítés minőségét.

### 9. USB-labor – port, kábel, külső ház és elosztó

Egy USB Type-C csatlakozó alakjából nem állapítható meg a fájlmásolás sebessége. A labor az [USB 3.2 három névleges adatsebességét](https://www.usb.org/sites/default/files/USB_3_2_Language_Product_and_Packaging_Guidelines_FINAL.pdf#page=1) használja. A kiválasztott résztvevők a modellben az összes alacsonyabb felsorolt módot is támogatják.

| Mód | Fizikai felépítés | Névleges ráta | Kódolás utáni keret |
|---|---|---:|---:|
| Gen 1×1 | egy 5 Gbit/s-os sáv | 5 Gbit/s | 500 MB/s |
| Gen 2×1 | egy 10 Gbit/s-os sáv | 10 Gbit/s | 1212,12 MB/s |
| Gen 2×2 | két 10 Gbit/s-os sáv | 20 Gbit/s | 2424,24 MB/s |

A számításhoz az [USB 3.2 specifikáció](https://e2e.ti.com/cfs-file/__key/communityserver-discussions-components-files/138/USB-3.2-Revision-1.1.pdf#page=90) Gen 1 esetén 8b/10b, Gen 2 esetén 128b/132b kódolását használjuk. A csomagok és a vezérlési műveletek hatását külön, állítható hatásfokkal becsüljük.

![Az USB-kapcsolat kerete és a meghajtó sebessége az alapbeállításokkal](03-07-2.png)

*3. ábra. A forrás 2000 MB/s olvasásra képes, de a 10 Gbit/s-os kábel korlátozza az utat.*

A labor 90%-os hatásfokánál a hasznos keret $10000\cdot128/(132\cdot8)\cdot0{,}9=1090{,}91$ MB/s. Válassz 10 Gbit/s-os hubot, és hagyd a többi eszköz forgalmát 300 MB/s-on. A szabad keret most 790,91 MB/s. A kábel 20 Gbit/s-osra cserélése ezen még nem változtat.

**Próba.** Távolítsd el a köztes hubot a modellből. A 20 Gbit/s-os módnál a keret már 2181,82 MB/s, ezért a 2000 MB/s-os forrás válik meghatározóvá. A tápellátási képességet és az alternatív videómódokat ez a kísérlet nem vizsgálja.

### 10. SATA, AHCI és NVMe – melyik név mit takar?

A SATA soros összeköttetést biztosít a gazdavezérlő és a tárolóeszköz között. Egy SATA SSD és egy SATA merevlemez azonos névleges kapcsolatot használhat, miközben a hozzáférési idejük nagyságrendekkel eltérhet. A [háttértárlabor](03-06-labor.html) a meghajtó belső működéséből adódó eltéréseket mutatja be.

A SATA 6 Gbit/s jelátvitelnél tíz átvitt bitre nyolc adatbit jut. A kódolás utáni felső keret így

$$
6000\ \mathrm{Mbit/s}\cdot\frac{8}{10}\cdot\frac{1}{8}
=600\ \mathrm{MB/s}.
$$

A [SATA-IO magyarázata](https://sata-io.org/sites/default/files/documents/SATA-Revision-3.0-FAQ-FINAL.pdf#page=4) is különválasztja ezt a keretet és az alkalmazás számára hasznos adatot. A labor 90%-os becsléssel 540 MB/s-ot használ. Egy 120 MB/s-os merevlemez ezt a tartalékot egyetlen adatfolyammal aligha tölti ki.

**AHCI.** A szoftver az AHCI programozási felületen keresztül kezelhet SATA-gazdavezérlőt. Az illesztőprogram memóriabeli parancsstruktúrákat készít elő, és jelzi, melyik parancs vár végrehajtásra. A SATA NCQ lehetővé teszi, hogy több kérés legyen függőben. A meghajtó az engedélyezett keretek között a kiszolgálás sorrendjét is megválaszthatja.

**NVMe.** A PC-kben szokásos helyi NVMe SSD PCIe-kapcsolatot használ. Az operációs rendszer beküldési sorokba helyezi a parancsokat, a vezérlő befejezési sorokba teszi az eredményüket. Több sorral különböző processzormagok munkája is szervezhető. A nagyobb párhuzamosságból akkor származik előny, ha több egymástól független kérés áll rendelkezésre.

**Kompatibilitási példa.** Egy M.2 SATA SSD-hez olyan foglalat kell, amely a modul mechanikai kialakítása mellett a SATA működést is támogatja. Egy PCIe/NVMe modulnál a PCIe-sávok bekötését kell ellenőrizni. A 2280 jelölés a 22 mm széles és 80 mm hosszú modul méretét írja le.

### 11. DMA – ki másolja a bájtokat?

Egy 16 KiB-os olvasás 16 384 bájtot mozgat meg. Ha a processzor bájtonként olvasna egy vezérlőregisztert, majd minden bájtot külön tárolna, a teljes útvonalon ismétlődő munkát végezne. A közvetlen memória-hozzáférés, vagyis a DMA lehetővé teszi, hogy az eszköz vagy a gazdavezérlő végezze az adatmozgatást.

A **DMA** lapon válaszd a Megszakítás lehetőséget. Nyomd meg ötször a Lépés gombot. Ekkor a négy részletből három már a memóriába érkezett.

![Az olvasás ötödik lépése, amikor 12 KiB már a pufferbe került](03-07-4.png)

*4. ábra. A színes mezők a négy részlet első bájtját szemléltetik. A 4 KiB-os felosztás nem a PCIe-csomagméretet jelöli.*

**A leíró** a végrehajtáshoz szükséges adatokat tartalmazza. Ilyen például az irány, a hossz és az eszköz által használható cím. Ha a puffer több fizikai területen helyezkedik el, megfelelő vezérlő több részletet is kezelhet egyetlen logikai kérés részeként. Ezt nevezik scatter-gather adatmozgatásnak.

**Három cím fogalma.** Az alkalmazás virtuális címet használ. A RAM egy fizikai címen érhető el. Az eszköz DMA-címe egy IOMMU jelenlétében külön fordításon keresztül juthat el ehhez a fizikai címhez. A három számérték egyezésére általánosan nem támaszkodhatunk. A [Linux PCI-dokumentációja](https://docs.kernel.org/PCI/pci.html) ezért külön tárgyalja az eszköz DMA-címzési képességeit.

A szimulációban a hatodik lépés után minden adatbájt beérkezett. A program még vár. A következő oldalon azt követjük végig, milyen további feltételei vannak a puffer átadásának.

### 12. Megszakítás, lekérdezés és a puffer tulajdonjoga

Az eszköz befejezte a fizikai adatmozgatást. Az alkalmazásnak azt is tudnia kell, hogy a kérés sikerült-e, melyik pufferhez tartozik, és az új tartalom mikor használható. A labor választott modelljében ez három további lépés.

| Lépés | Esemény | Ki cselekszik? |
|---:|---|---|
| 6 | a negyedik adatrész is megérkezik | vezérlő |
| 7 | elkészül a befejezési bejegyzés | vezérlő |
| 8 | a program ellenőrzi a befejezést | CPU, illesztőprogram |
| 9 | a szinkronizált puffer átadható | operációs rendszer |

**Megszakításkor** a vezérlő jelzi, hogy kiszolgálandó esemény történt. A processzor más munkát is végezhet a jelzésig. PCIe-eszközöknél az MSI vagy MSI-X mechanizmus üzenettel jelezhet megszakítást. Egy megszakításhoz több elkészült kérés is tartozhat.

**Lekérdezéskor** a CPU rendszeresen megvizsgálja az állapotot. Ha 20 µs-onként teszi, és az esemény egyenletesen érkezik két vizsgálat között, akkor átlagosan 10 µs telik el az észlelésig. Sűrűbb lekérdezéssel csökkenhet a várakozás, miközben nő a processzor terhelése.

**Mi van a gyorsítótárral?** A [memóriahierarchia](03-05-memoria.md) miatt a CPU számára egy adat korábbi példánya is elérhető lehet. A platform és az illesztőprogram feladata a megfelelő láthatóság és sorrend biztosítása. Koherens memória esetén is fontos, hogy a leíró tartalma a vezérlő számára már elérhető legyen, amikor a program jelzi az új munkát.

**Kísérlet.** Válts Lekérdezés módra. Vesd össze a folyamatot a harmadik, a hetedik és a nyolcadik lépésben. A két út ugyanannyi hasznos adatot juttat a memóriába. A CPU várakozás közbeni tevékenysége és az észlelés módja eltér. A lépések logikai események, ezért a számuk alapján nem lehet gyorsasági sorrendet felállítani.

### 13. Egy vagy két puffer? A másolási idő kiszámítása

A **Másolás** lapon a forrás USB 10 Gbit/s üzemmódban működik, a cél SATA 6 Gbit/s. A forrásmeghajtó 1800 MB/s-os, a cél 550 MB/s-os. A kapcsolatok az előző számítások szerinti 1090,91 és 540 MB/s-os keretet adják.

![Az útvonal négy korlátja és az egy-, illetve kétpufferes másolási idő](03-07-3.png)

*5. ábra. A hasznos sebesség minden szakaszban legfeljebb az ott szereplő eszköz és kapcsolat kisebbik rátája.*

Egy adag mérete $Q=1$ MB. Olvasáskor és íráskor is hozzáadunk $L=50$ µs állandó többletet. Az olvasási idő $a=L+Q/R_{\rm be}$, az írási idő $b=L+Q/R_{\rm ki}$. Most $a\approx0{,}967$ ms, $b\approx1{,}902$ ms. A 10 GB pontosan 10 000 ilyen adagra bontható.

**Egy pufferrel** minden olvasás megvárja az előző írás végét. Két pufferrel az egyikből a cél írhat, amíg a másikba új adat érkezik. Feltételezzük, hogy a két művelet egymástól függetlenül végrehajtható.

$$
T_1=N(a+b),\qquad T_2=a+b+(N-1)\max(a,b).
$$

Az első adag mindkét szakaszon végigmegy. Utána a lassabb szakasz időközönként elkészít még egy adagot. A teljes idő egy pufferrel 28,685 s, kettővel 19,019 s. A gyorsulás így 1,508-szoros. A két puffer együttes tárigénye két MB, az operációs rendszer további struktúrái nélkül.

### 14. Miért nem gyorsít minden alkatrészcsere?

Válts vissza a Másolás alapértékeire. A számított adatsebesség 525,777 MB/s. Ez kevéssel a 540 MB/s-os kapcsolatkeret alatt van. A különbség az adagokhoz tartozó időtöbbletből és az átfedés kezdetéből származik.

**1. Csak az USB-t gyorsítjuk.** A 20 Gbit/s-os kapcsolat 90%-os kerete 2181,82 MB/s, így a beolvasást már az 1800 MB/s-os meghajtó korlátozza. Az írás továbbra is lassabb. Mivel $b>a$, a képlet $T_2=a+Nb$ alakra egyszerűsödik. A gyorsabb beolvasás csak az első adag idejéből takarít meg körülbelül 0,36 ms-ot a teljes 10 GB másolása alatt.

**2. A célt is gyorsítjuk.** Válassz PCIe 4.0 ×4 kapcsolatot és 2500 MB/s-os célmeghajtót. A cél ideje adagonként 0,45 ms. Most mindkét vizsgált USB-módban a beolvasás a lassabb szakasz, ezért $T_2=Na+b$. Az előzőleg alig látható eltérés tízezerszer számít.

| USB | Cél | Kétpufferes idő |
|---|---|---:|
| 10 Gbit/s | SATA 6 Gbit/s, 550 MB/s | 19,019 s |
| 20 Gbit/s | SATA 6 Gbit/s, 550 MB/s | 19,019 s |
| 10 Gbit/s | PCIe 4.0 ×4, 2500 MB/s | 9,667 s |
| 20 Gbit/s | PCIe 4.0 ×4, 2500 MB/s | 6,056 s |

**3. Csak a puffert csökkentjük.** Állítsd vissza az alapértékeket, majd válassz 4 kB-os adagokat. A kérések száma 2 500 000 lesz. A modell időeredménye 143,519 s. Ebből a lassabb szakasz állandó többlete önmagában 125 másodperc.

Valós másoláskor a rendszer nagyobb műveletekké vonhatja össze a kéréseket. A számítás feltételezi, hogy az egyes adagok külön fizetik meg a megadott időtöbbletet. A modellben 4 kB 4000 bájt, így a fenti osztás maradék nélkül elvégezhető.

### 15. További interfészek és közös erőforrások

Az alaplap különböző kapcsolatai más-más kompromisszumot valósítanak meg. Egy hőmérséklet-érzékelő néhány bájtot ad időnként, a kijelző minden frissítéshez új képadatot igényelhet. A tervezőnek a jelátviteli sebesség mellett a késleltetést, a vezetékek számát, a távolságot és az eszközök együttműködését is mérlegelnie kell.

| Interfész | Tipikus feladat | Lényeges tulajdonság |
|---|---|---|
| I²C | érzékelők, konfiguráció | közös adat- és órajelvezeték, eszközcímek |
| SPI | flash, beágyazott periféria | órajel, adatvezetékek és kiválasztó jel |
| UART | soros terminál | előre egyeztetett átviteli ütem és keret |
| Ethernet | helyi hálózat | keretek és hálózati adapter |
| DisplayPort, HDMI | kijelzőkapcsolat | képidőzítés, színformátum és átviteli keret |
| DDR | operatív memória | a memóriavezérlő által ütemezett adatátvitel |

**Kijelzőpélda.** 3840 × 2160 aktív képpont, 60 kép/s és 24 bit/képpont mellett a tömörítetlen aktív képadat

$$
3840\cdot2160\cdot60\cdot24\approx11{,}944\ \mathrm{Gbit/s}.
$$

A tényleges kapcsolat méretezéséhez figyelembe kell venni a konkrét időzítést, a vonali kódolást és az esetleges tömörítést is. A [GPU-műhelyben](03-04-gpu.md) a képet előállító számítás költségét vizsgáltuk. Itt már az elkészült kép továbbítása a kérdés.

**Hálózati példa.** Egy 10 Gbit/s-os adatfolyam nyers bájtrátája 1250 MB/s. Egy PCIe 3.0 ×1 kapcsolat kódolás utáni felső kerete körülbelül 985 MB/s irányonként. A teljes, egyirányú nyers adatfolyam ekkora kapcsolaton a protokolltöbblet elhagyása mellett sem férne át.

**Gyakorlat.** Egy dokkolóban monitor, hálózati adapter és külső meghajtó csatlakozik egyetlen kábelen. Az együttes sebesség becsléséhez rajzold fel a dokkoló tényleges adatútjait. A külön videósávokat és a közös adatkapcsolatba csomagolt forgalmat külön esetként kell vizsgálni.

### 16. Önálló labor – tervezz bővítést és igazold a döntést

Egy munkaállomás külső SSD-ről olvas, hálózaton adatot fogad, és a háttérben egy másik SSD-ről is dolgozik. Az alaplaphoz kétféle bővítést ajánlanak. Az egyik gyorsabb USB-kapcsolatot kínál, a másik közvetlen CPU-kapcsolatot biztosít a második SSD-nek. Melyiket választanád?

A [laborban](03-07-labor.html) a lapok önálló modellek. Az egyik lapon kiszámított rátát szükség esetén kézzel vidd át a következő kísérletbe. Az eredmény mellett mindig jegyezd fel, milyen korlátokat hagytál figyelmen kívül.

1. **Alaplap.** Alapértékek mellett mennyivel nő az USB és a hálózat együttes teljesített sebessége, ha az SSD közvetlenül a CPU-hoz kerül? Maradjon olvasás módban.
2. **PCIe.** A port legyen 4.0 ×8, a kártya 3.0 ×4. Számold ki a 128 bájtos tartalom és 24 bájtos többlet melletti rátát. Mennyit érne önmagában az alaplap ×16-ra bővítése?
3. **USB.** A port, a külső ház és a kábel egyaránt 20 Gbit/s-os. Az elosztó 5 Gbit/s-os, másik eszköze 300 MB/s-ot használ. Mekkora keret marad 90% hatásfokkal?
4. **Másolás.** Hasonlítsd össze az egy- és kétpufferes átvitelt 64 kB-os és 1000 kB-os adagokkal. Miért nem érjük el minden esetben a kétszeres gyorsulást?
5. **DMA.** Lépj a hatodik állapotig, majd válts értesítési módot, és ismételd meg a lépéseket. Írd le, mi történik az adat megérkezése és az alkalmazás értesítése között.

**Ellenőrzés.** Az első esetben 1440-ről 1800 MB/s-ra nő a két adatfolyam összesített sebessége. A második esetben a kártya korlátoz, a hasznos ráta körülbelül 3,317 GB/s. A harmadikban $500\cdot0{,}9-300=150$ MB/s marad. Az egymást átfedő műveletek közül a lassabb határozza meg a hosszú sorozat ütemét.

**Leadandó** egy saját alaplapi blokkdiagram, egy számítási táblázat és egy rövid döntési indoklás. Nevezd meg azt az egy mérést is, amelyet valódi gépen elvégeznél a feltételezésed ellenőrzéséhez.
