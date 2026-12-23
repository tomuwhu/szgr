# I.3-09. Hálózati eszközök és az adat útja

### 1. Miért az átjáró kapja a szervernek címzett adatot?

[Hálózati labor](03-09-labor.html) · [A számítógép részei](../03-eszkozok.md) · [Interfészek és DMA](03-07-alaplap.md)

Egy laptopról először a tantermi nyomtatónak küldünk adatot, majd egy másik hálózaton lévő szervernek. A laptop mindkét esetben ugyanazon a Wi-Fi-kapcsolaton ad. Miből tudja a hálózat, hogy az egyik adat maradjon a helyi hálózaton, a másik pedig lépjen át egy másik hálózatba?

![A hálózati labor útvonala a laptoptól a szerverig](03-09-0.png)

*1. ábra. A labor távoli kézbesítésének vége. A betűk a hálózati csatolók rövidített hardvercímei. A router két oldalához külön cím tartozik.*

**Első kísérlet.** A Csomagút lapon állítsd a célt Helyi nyomtatóra, és válaszd a Végig gombot. Írd fel a helyi címzettet és a TTL értékét. Válts Távoli szerverre, majd ismételd meg a mérést. Figyeld meg, hol cserélődött le a helyi címzés, és hol csökkent az IP-csomag élettartamát korlátozó számláló.

A következő oldalakon különválasztjuk a hálózati kártya, a kapcsoló, a hozzáférési pont és az útválasztó munkáját. A labor minden üzenetet helyben modellez. A példacímekhez nem létesít kapcsolatot, és a böngésző nem vizsgálja a saját hálózatodat.

### 2. A fizikai jeltől az alkalmazásig

Amikor egy alkalmazás elküld egy üzenetet, az üzenet köré többféle vezérlőinformáció kerül. Minden réteg más problémát old meg. Egy helyi Ethernet-keretből például kiderül, melyik hálózati csatolóhoz tart a következő átvitel. Az IP-fejlécből a router meghatározhatja a csomag további útját.

| Szint | A példában használt egység | A feldolgozás kulcsa |
|---|---|---|
| Alkalmazás | üzenet vagy fájlrészlet | a tartalom formátuma |
| Szállítás | UDP-datagram vagy TCP-szegmens | portszámok |
| Hálózat | IPv4-csomag | forrás- és cél-IP-cím |
| Adatkapcsolat | Ethernet- vagy Wi-Fi-keret | helyi címek |
| Fizikai átvitel | időben változó jel | szimbólumok és időzítés |

**Becsomagolás.** Legyen az üzenet 1000 bájt, a szállítás UDP. Az UDP 8 bájtos, az opciók nélküli IPv4 20 bájtos fejlécet tesz hozzá. A hálózati réteg csomagja így 1028 bájt. Egy címkézetlen Ethernet-keretben 14 bájtos fejléccel és 4 bájtos ellenőrző mezővel együtt 1046 bájtot kapunk.

$$
1000+8+20+14+4=1046\ \mathrm{B}.
$$

Ez a keret hossza a célcímtől az ellenőrző mező végéig. A közegen az előtag, a keretkezdet jelölése és a két keret közti szünet is időt igényel. A küldő és a fogadó számára hasznos üzenet továbbra is 1000 bájt.

**Három cím, három kérdés.** Az IP-cím azt azonosítja, hogy melyik hálózati végponthoz tart a csomag. A célport alapján a fogadó rendszer a megfelelő szolgáltatáshoz irányíthatja az üzenetet. A cél-MAC-cím az Ethernet-szakaszon a következő helyi címzettet választja ki. A switch P1 portja ezzel szemben fizikai vagy logikai kapcsolóport. A kétféle „port” eltérő fogalom.

### 3. A hálózati kártya belseje

A hálózati csatoló, angol rövidítéssel **NIC**, lehet alaplapra integrált vezérlő, PCIe-kártya vagy USB-adapter. Fogadáskor a fizikai közegből érkező jelet kell értelmeznie, majd az átvett adatokat a számítógép számára hozzáférhetővé tennie.

**PHY.** A fizikai réteg adó-vevője a közeghez illeszkedik. Egy réz érpáros Ethernet-kapcsolatban elektromos jelekkel dolgozik. Az összeköttetés felépítésekor a két vég közösen támogatott működési módot választhat. Attól, hogy a számítógépben gyorsabb kártya van, a kapcsoló portja és a kábelezés még korlátozhatja a kapcsolatot.

**MAC.** A közegelérési alréteg a keretek határával, a címekkel és az ellenőrző információkkal foglalkozik. Az Ethernet FCS mezője CRC-alapú hibafelismerést biztosít. Egy sérült keret eldobása után az esetleges újraküldés más réteg vagy protokoll feladata lehet.

**Hogyan kerül a keret a RAM-ba?**

1. Az illesztőprogram fogadópuffereket készít elő, és leírókban jelzi a vezérlő számára használható címeket.
2. A csatoló fogadja a keretet, és DMA-val a kijelölt memóriaterületre írja az adatot.
3. A vezérlő jelzi a befejezést. A processzor megszakítás vagy lekérdezés útján értesülhet róla.
4. A hálózati szoftver feldolgozza az adatot, majd a felszabadult hely újra felhasználható.

A [DMA-labor](03-07-labor.html) ezt a tulajdonosváltást egyetlen adatátvitelen szemlélteti. A hálózati kártyánál sok ilyen művelet követheti egymást rövid idő alatt. A [Linux NAPI](https://docs.kernel.org/networking/napi.html) egy példa arra, hogyan lehet a megszakításos értesítést több csomag kötegelt feldolgozásával összekapcsolni.

**Miért számít a keretméret?** Ugyanannyi hasznos adat sok kicsi keretben több fejlécet, több befejezési eseményt és több feldolgozandó egységet jelenthet. A fogadóoldal telítődhet akkor is, ha a bájtban mért adatsebesség még nem érte el a kapcsolat névleges értékét.

### 4. Fogadási sor – hogyan veszhet el adat kis átlagterhelés mellett?

A **Hálózati kártya** lapon egy hely egy keret számára elegendő. Alapállapotban nyolc hely van. Három körön át körönként hat keret érkezik, majd három kör szünet következik. A processzor körönként legfeljebb négy keretet vesz ki. Az érkezés mindig megelőzi a kiszolgálást.

![A fogadási sor a harmadik kör végén, két elveszett kerettel](03-09-4.png)

*2. ábra. A kör végén négy szabad hely látszik, pedig az érkezés pillanatában két keret nem fért be. A két esemény sorrendje döntő.*

Legyen $q$ az előző kör végén bent maradt keretek száma, $a$ az új érkezések száma, $K$ a kapacitás, $s$ a kiszolgálási keret. Az elveszett keretek és a következő állapot

$$
d=\max(0,q+a-K),\qquad q'=\max(0,\min(K,q+a)-s).
$$

Az első két körben 2, majd 4 keret marad bent. A harmadik kör elején a négyhez még hat érkezik. Tíz hely kellene, de csak nyolc van. A negyedik körben a sor kiürül. A hat körre jutó átlagos érkezés mindössze három keret körönként, a rövid torlódás mégis veszteséget okozott.

**Próba.** A Végig gombbal 12 kör után 36 érkezést, 32 kiszolgált és 4 elveszett keretet kapsz. Válassz 16 helyet. A veszteség megszűnik, de a sor időnként hosszabb lesz. Ha tartósan hat keret érkezik, és csak négyet veszünk ki, nagyobb pufferrel is csupán elhalaszthatjuk a telítődést.

### 5. Ethernet, hub és switch

A klasszikus Ethernet-hub a beérkezett fizikai jelet a többi port felé megismétli. Egy közös, félduplex közegben az egyszerre induló adások ütközhetnek. A mai kapcsolt Ethernet egy tipikus végponti kapcsolatán két külön irány áll rendelkezésre. A teljes duplex link két vége egyszerre adhat és fogadhat.

A **switch**, azaz kapcsoló, a keret helyi címei alapján dönt a továbbításról. Az egyik porton fogadott keret egy másik port kimeneti sorába kerülhet. Két különböző portpár egyidejű kommunikációja lehetséges, de az azonos kimenetre tartó adatfolyamok versenyezhetnek.

**Mekkora időt foglal el egy Ethernet-keret?** Vegyünk egy 1500 bájtos IP-csomagot. VLAN-címke nélkül 14 bájt Ethernet-fejléc és 4 bájt FCS tartozik hozzá. Az előtag és a keretkezdet együtt 8 bájt, a minimális keretközi szünet további 12 bájtnyi idő. Ideális, folyamatos 1 Gbit/s-os adatfolyamban

$$
T=\frac{(1500+14+4+8+12)\cdot8}{10^9}
=12{,}304\ \mu\mathrm{s}.
$$

Ha az 1500 bájtból 20 bájt az IPv4-fejléc és 20 bájt az opciók nélküli TCP-fejléc, akkor 1460 bájt alkalmazási adat marad. A számított egyirányú hasznos ráta $1000\cdot1460/1538\approx949{,}3$ Mbit/s. A modell kihagyja az újraküldéseket, a kapcsolat felépítését és az alkalmazás egyéb többletét.

**Kimeneti torlódás.** Két állomás egyenként tartósan 700 Mbit/s-ot szeretne ugyanarra az 1 Gbit/s-os kimenetre továbbítani. Azonos rétegben számolva másodpercenként 400 Mbit a többlet. Egy kezdetben üres, 1 MB-os közös kimeneti puffer ebben az egyszerű modellben $8/400=0{,}02$ másodperc alatt megtelik.

A fogadási és kimeneti sorok hasonló matematikával vizsgálhatók. A helyük és a kiszolgálójuk azonban eltér. A NIC-nél a gazdagép feldolgozása, a switch kimeneténél a távozó link sebessége lehet a közvetlen korlát.

### 6. Hogyan tanulja meg a switch a címeket?

A **Switch** lapon A, B, C és D négy állomás rövid neve. A hozzájuk tartozó csatolók rendre a P1, P2, P3 és P4 porthoz csatlakoznak. Az első kísérletben mindegyik ugyanabban a VLAN-ban van. A kapcsoló táblája kezdetben üres.

A döntés két külön lépésből áll. A switch a **forráscímből tanul**, majd a **célcímet keresi**. A beérkezési portot közvetlenül ismeri, így a küldő elérési helyét megjegyezheti. A címzett helyéről az első keret önmagában még nem ad ilyen információt.

| Keret | Mit tanul? | Továbbítás |
|---|---|---|
| A → B | A a P1-en | P2, P3, P4 |
| B → A | B a P2-n | P1 |
| A → B | A továbbra is a P1-en | P2 |
| A → mindenki | A továbbra is a P1-en | P2, P3, P4 |

![A mintasor után két ismert cím szerepel a kapcsolótáblában](03-09-1.png)

*3. ábra. A Mintasor gomb betölti a négy keretet. A Vissza gombbal az utolsó események sorban eltávolíthatók.*

Az első esetben a cél egyetlen állomás, de az elérési helye még ismeretlen. Az utolsó esetben a cél a teljes helyi szórási tartomány. Azonos portlista eltérő okból jött létre. A harmadik keretnél az ismert cél miatt már csak egy kimenet kell.

**Ellenpróba.** Töröld a mintasor utolsó két lépését. B már ismert. Küldj újabb A → B keretet, majd válaszd a mindenki célt. Figyeld meg, hogy a kimenetek száma változik, de a tanult címek száma továbbra is kettő.

### 7. VLAN, híd és a hozzáférési pont helye

Egyetlen fizikai kapcsoló több különálló második rétegbeli hálózatot is kiszolgálhat. A VLAN egy ilyen logikai tartományt határoz meg. A laborban a kapcsolótábla keresési kulcsa a VLAN azonosítója és a MAC-cím együtt.

**Kísérlet.** Válaszd a P4 külön VLAN-ban beállítást. A labor új, üres táblával indul. A, B és C a 10-es, D a 20-as VLAN tagja. Küldj egy A → mindenki keretet. A P2 és P3 kap másolatot, a P4 kimarad. Ezután küldj A → D keretet. D elérési helye a 10-es VLAN-ban ismeretlen marad, így a kapcsoló csak P2 és P3 felé továbbít. A D állomás ezt a keretet nem kapja meg.

Egy végponti port a hozzá tartozó VLAN kereteit gyakran címke nélkül adja át a végpontnak. Két hálózati eszköz közötti közös kapcsolaton az IEEE 802.1Q szerinti címke jelezheti, melyik VLAN-hoz tartozik a keret. A labor a logikai tartományokat szemlélteti, a címke bájtjait nem rajzolja ki.

**Mi történik egy AP mögött?** Ha több laptop ugyanahhoz az áthidaló hozzáférési ponthoz csatlakozik, a vezetékes kapcsoló ugyanazon a porton több különböző forráscímet tanulhat meg. A port és az állomás között tehát általában nincs kölcsönösen egyértelmű megfelelés.

**Miért fontos a hurokmentes továbbítás?** Ha egy elárasztott Ethernet-keret több aktív hídon keresztül visszajut a kiindulási pontra, újabb másolatok keletkezhetnek. Az Ethernet-keret nem rendelkezik az IP TTL-jével egyenértékű általános ugrásszámlálóval. Egy hurokmentes aktív topológia kialakítására szolgálhat például a feszítőfa-protokoll.

A labor egyetlen kapcsolót kezel. A tanult címek nem járnak le, és a portok nem mozognak. Valós kapcsolóknál az elöregedés és a más porton újra megjelenő forráscímek kezelése is szükséges.

### 8. Helyben van a cél, vagy átjáróhoz fordulunk?

A laptop IPv4-címe `192.168.10.20/24`. A /24 azt jelzi, hogy a cím első 24 bitje tartozik a hálózati előtaghoz. A maszk `255.255.255.0`. A cím és a maszk bitenkénti ÉS művelete a `192.168.10.0` hálózati címet adja.

| Cél | A cél és a /24-es maszk ÉS kapcsolata | Következő helyi címzett |
|---|---|---|
| `192.168.10.50` | `192.168.10.0` | maga a nyomtató |
| `203.0.113.8` | `203.0.113.0` | az alapértelmezett átjáró |

A laptop modelljében csak a közvetlen hálózathoz tartozó út és az alapértelmezett út szerepel. Több hálózati csatoló vagy további bejegyzések esetén a gépnek is útválasztási döntést kell hoznia.

**ARP.** Tegyük fel, hogy az átjáró IP-címe ismert, de a hozzá tartozó helyi hardvercím hiányzik. A gép a helyi hálózaton megkérdezi, ki használja a `192.168.10.1` címet. A címhez tartozó interfész a példában válaszol, így a laptop megjegyzi az IP-cím és a MAC-cím kapcsolatát. Az [ARP eredeti leírása](https://www.rfc-editor.org/info/rfc826/) ezt az IPv4 és Ethernet közötti címfeloldást tárgyalja.

**Három táblázat, három külön feladat**

| Táblázat | Keresési kulcs | Eredmény |
|---|---|---|
| Laptop útválasztási táblája | cél-IP | kimenet, következő ugrás |
| Laptop ARP-tára | helyi IPv4-cím az adott kapcsolaton | hardvercím |
| Switch kapcsolótáblája | VLAN és cél-MAC | kimeneti port |

**Próba.** A Csomagút lapon válaszd a távoli szervert és az üres ARP-tárat. Lépj a válaszig. Az R jelű csatoló válaszol, miközben az IP-csomag végcélja továbbra is a szerver. Válaszd az ismert ARP-bejegyzést. Három szemléltető lépés kimarad, a cél-IP változatlan. Az IPv6 az azonos helyi feladathoz a Neighbor Discovery eljárást használja.

### 9. A router döntése – a leghosszabb illeszkedő előtag

A router a cél IP-címét útválasztási bejegyzésekkel veti össze. Több előtag is tartalmazhatja ugyanazt a címet. A laborban minden előtaghoz egy aktív út lehet. A [leghosszabb illeszkedő előtag szabálya](https://www.rfc-editor.org/info/rfc1812/) ilyenkor egyértelműen kiválasztja a legszűkebb illeszkedő tartományt.

A **Router** lapon az első cél `10.20.30.145`. Ez illeszkedik a `10.0.0.0/8`, a `10.20.0.0/16` és a `10.20.30.0/24` hálózatra. Illeszkedik a `10.20.30.128/25` útvonalra is. Az alapértelmezett `0.0.0.0/0` pedig minden IPv4-címet lefed.

![Öt illeszkedő útvonal közül a 25 bites előtag nyer](03-09-2.png)

*4. ábra. A zöld háttérrel jelölt első 25 bit azonos a Műhely útvonal előtagjával. A többi hét bit a kiválasztott tartományon belüli helyet jelöli.*

**Miért éppen 128 a határ?** A 145 binárisan `10010001`. A /25 maszk az utolsó oktett első bitjét is vizsgálja. A `10010001` és a `10000000` bitenkénti ÉS művelete `10000000`, azaz 128. A /25 előtag így a 128 és 255 közötti utolsó oktettekre illeszkedik.

**Próba.** Kapcsold ki a /25-ös sort. Az útvonal most az Oktatás kimenet felé vezet. Kapcsold vissza, és próbáld ki a `10.20.30.127`, majd a `10.20.30.128` címet. Végül válaszd a `203.0.113.8` címet és kapcsold ki az alapértelmezett utat. Illeszkedés hiányában a modell nem továbbít.

A táblázat már rendelkezésre álló útvonalakat tartalmaz. Az útvonalak megtanulása és az azonos előtagú alternatívák közötti döntés külön feladat.

### 10. A router két oldala – új keret, csökkenő TTL

A routerhez érkező Ethernet-keret helyi célja az R csatoló. Az IP-fejlécben azonban egy másik gép címe szerepel. A router feldolgozza a beérkezett keretet, meghatározza a következő útvonalat, majd a kimenő kapcsolathoz tartozó új adatkapcsolati fejlécet állít elő.

A **Csomagút** lapon kapcsold ki a forráscím-fordítást. Indulj 64-es TTL-lel. A távoli szerver a rajzon közvetlenül a router második hálózatán található. A szerver hardvercíme a router számára már ismert. Ezért a teljes úton egyetlen IP-szintű továbbítás történik.

| Mező | A router előtt | A router után |
|---|---|---|
| Forrás-MAC | L, laptop | W, router kimenete |
| Cél-MAC | R, router bemenete | S, szerver |
| Forrás-IP | 192.168.10.20 | 192.168.10.20 |
| Cél-IP | 203.0.113.8 | 203.0.113.8 |
| TTL | 64 | 63 |

Az IPv4 TTL mező korlátozza a csomag élettartamát. A labor minden útválasztásnál eggyel csökkenti. Az IPv4-fejléc változása miatt a fejléc ellenőrző összegét is frissíteni kell. Egy szokásos második rétegbeli switch vagy hídként működő AP ezen a mezőn nem változtat.

**Határhelyzet.** A kezdő TTL legyen 1. A router a távoli csomagot már nem továbbíthatja. A valóságban meghatározott feltételek mellett ICMP Time Exceeded üzenet indulhat vissza a feladónak. A szimuláció a csomag eldobásánál megáll. Ugyanezzel a kezdőértékkel a helyi nyomtató elérhető, mert a kézbesítéshez nincs szükség routerre.

A kikapcsolt címfordítás a mezők változásának elkülönítésére szolgál. A szerveren megjelenő magáncímre a visszaútvonalat külön biztosítani kellene. Egy kimenő csomag célba érkezése még nem igazolja, hogy a kétirányú kapcsolat működik.

### 11. Címfordítás, címkiosztás és névfeloldás

A labor útválasztójának belső címe `192.168.10.1`, külső címe `203.0.113.1`. A külső oldalon dokumentációs mintacímeket használunk. Kapcsold vissza a NAPT lehetőséget. A címfordító most a forrás-IP-cím mellett a szállítási réteg forrásportját is módosítja.

| Irány | Forrás | Cél |
|---|---|---|
| Belső kérés | `192.168.10.20:51000` | `203.0.113.8:443` |
| Külső kérés | `203.0.113.1:40001` | `203.0.113.8:443` |
| Külső válasz | `203.0.113.8:443` | `203.0.113.1:40001` |
| Belső válasz | `203.0.113.8:443` | `192.168.10.20:51000` |

Az első két sor a labor kimenő példáját részletezi egy feltételezett 443-as célporttal. Az utolsó két sor a válasz levezetése. A fordító állapotot tart fenn, amely alapján a válasz megfelelő belső címzettje azonosítható. A protokoll és az adott megvalósítás szerint további mezők is részt vehetnek a megfeleltetésben. A [hagyományos NAT és NAPT leírása](https://www.rfc-editor.org/info/rfc3022/) részletesen ismerteti a két műveletet.

Egy otthoni berendezés gyakran három másik feladatot is ellát.

- **DHCP.** A kliens időre szóló címhasználatot és hálózati paramétereket kaphat, például maszkot, alapértelmezett átjárót és DNS-kiszolgálót.
- **DNS.** Az alkalmazás egy névhez tartozó címadatokat kérhet. A válasz gyorsítótárból is érkezhet. A csomagút példájában a szerver IP-címe már ismert.
- **Hozzáférési pont.** A vezeték nélküli állomások helyi hálózati csatlakozását biztosítja. A rádiós kapcsolat felépülhet azelőtt, hogy a kliens használható IPv4-beállításokat kapna.

**Gondolatkísérlet.** A DHCP-kiszolgáló kiesése után egy korábban csatlakozott gép érvényes bérlettel még működhet. Egy új gép közben ugyanazt a Wi-Fi-hálózatot láthatja, de megfelelő cím hiányában nem tudja ugyanazt az IPv4-adatutat használni.

### 12. A Wi-Fi hozzáférési pont mint vezeték nélküli híd

A hozzáférési pont (AP) egy rádiós hálózat állomásait kapcsolhatja a vezetékes helyi hálózathoz. A mintahálózatban nincs saját útválasztási vagy címfordítási feladata. A laptop és a nyomtató ugyanahhoz az IPv4-hálózathoz tartozik, noha a két végpont eltérő fizikai közeget használ.

**Három cím egy rádiós keretben.** Amikor a laptop az infrastruktúra módú Wi-Fi-kapcsolaton elküldi a nyomtatónak szánt adatot, a rádiójelet közvetlenül az AP veszi. A keretből ugyanakkor annak is ki kell derülnie, hogy az áthidalt hálózaton ki az eredeti feladó és a végső helyi címzett.

| Szerep | A laptop felől az AP felé |
|---|---|
| Közvetlen rádiós vevő | az AP rádiós azonosítója |
| Rádiós adó és eredeti forrás | L, a laptop |
| Helyi adatkapcsolati cél | P, a nyomtató |

A vezetékes oldalon a példában Ethernet-keret jelenik meg L forrással és P céllal. A szimulátor ezért írja ki külön, hogy a helyi címeket Ethernet-nézetben látjuk. A rádiós fejléc pontos mezői függnek az iránytól és a használt átviteli módtól.

**SSID és BSSID.** Az SSID a hálózat neve. Azonos névvel több tárgyalótermi AP is működhet. A BSSID egy adott alapállomás-hálózatot azonosít. Egy kliens helyváltoztatáskor ugyanazon hálózat másik hozzáférési pontjára térhet át. A váltás idején a kapcsolat rövid időre megszakadhat.

**Közös rádióidő.** Egy csatornán több állomás versenyezhet az adási lehetőségért. A közeg figyelése, a véletlen várakozás, a keretek visszaigazolása és az esetleges újraküldés időt igényel. Ha két vezeték nélküli kliens között az AP ugyanazon a csatornán továbbít, egy adatrészlet először a kliensről az AP-ra, majd az AP-ról a másik kliensre kerülhet. A következő kísérletben egyszerűbb, egyirányú forgalmat vizsgálunk.

### 13. Wi-Fi-labor – azonos keretszám vagy azonos rádióidő?

Két állomás ugyanazt a csatornát használja. A nyers adatsebesség A-nál 300 Mbit/s, B-nél 24 Mbit/s. Mindkét állomás keretenként 1500 hasznos bájtot küld. A modell egységesen 100 µs többletidőt rendel egy kerethez. A tényleges protokoll változó költségeit ezzel az egy paraméterrel közelítjük.

![A lassabb állomás azonos keretszám mellett több rádióidőt használ](03-09-3.png)

*5. ábra. A felső sáv az idő, az alsó a hasznos adat megoszlása. A gyorsabb állomás zöld, a lassabb narancsszínű.*

Egy Mbit/s számszerűen egy bit/µs. A 12 000 hasznos bit elküldésére az alábbi idők adódnak.

$$
t_A=12000/300+100=140\ \mu\mathrm{s},
\qquad t_B=12000/24+100=600\ \mu\mathrm{s}.
$$

Felváltva egy-egy keretet küldve 740 µs alatt 24 000 bit jut át, azaz összesen **32,432 Mbit/s**. B a közös idő $600/740\approx81{,}1\%$-át foglalja le, miközben a két állomás azonos mennyiségű hasznos adatot küld.

Azonos időrészesedésnél A hosszú távú sebessége $0{,}5\cdot12000/140=42{,}857$ Mbit/s, B sebessége $0{,}5\cdot12000/600=10$ Mbit/s. Az összeg **52,857 Mbit/s**. A nagyobb összteljesítmény mellett B saját hasznos rátája 16,216-ról 10 Mbit/s-ra csökken.

A választható szabályok összehasonlító modellek. A labor nem valósítja meg a Wi-Fi teljes versengését, az összefűzött kereteket és az egyidejű többfelhasználós átvitelt. A kérdés az, hogy mit tekintünk igazságosnak, ha a két állomás ugyanazt az erőforrást eltérő sebességgel tudja használni.

### 14. Modem, ONT, jelismétlő és hálózati átjáró

Egy lakásban a szolgáltató kábele egyetlen dobozhoz érkezhet, amelyből Ethernet-portok és Wi-Fi-kapcsolat is elérhető. A doboz funkcióinak szétválasztásával pontosabban megfogalmazható, melyik résztől függ egy adott adatút.

| Eszköz | Feladat | Mire nem következtethetünk önmagában? |
|---|---|---|
| Modem | az adott hozzáférési közeg jelátvitelének kezelése | a helyi Wi-Fi lefedettségére |
| ONT | optikai hozzáférési hálózat előfizetői végpontja | a helyi útválasztás módjára |
| Switch | helyi keretek továbbítása | az internetkapcsolat sebességére |
| Router | forgalom továbbítása IP-hálózatok között | a rádiós kapcsolat minőségére |
| AP | vezeték nélküli hozzáférés | a szolgáltatói útvonal meglétére |
| Jelismétlő | a kapcsolat hatótávjának kiterjesztése | a végponti sebesség növekedésére |

**Vezetékes vagy rádiós háttérkapcsolat?** Két AP közül az egyik önálló Ethernet-kábellel csatlakozik a switchhez. A másik vezeték nélkül továbbítja a kliens forgalmát ugyanazon a csatornán. Utóbbi esetben a vétel és az újraadás külön rádióidőt kérhet. Egy külön rádió vagy másik csatorna módosíthatja ezt a helyzetet.

Tegyük fel, hogy az első rádiós szakasz egy adag átvitelét 2 ms, a második 3 ms alatt végzi. Ha a két szakasz nem fedheti át egymást, egy adag 5 ms csatornaidőt foglal. Ha független erőforrásokon működnek, megfelelő puffereléssel egy hosszú sorozat ütemét ideális esetben a 3 ms-os szakasz határozhatja meg. Egyetlen adag késleltetése ettől még nem lesz 3 ms.

**Helyi forgalom.** A mintahálózatban a laptop és a nyomtató ugyanazon a helyi hálózaton van. Ha a szolgáltatói kapcsolat megszakad, a helyi nyomtatás tovább működhet, feltéve, hogy a szükséges címek, a helyi kapcsolat és a nyomtatási szolgáltatás rendelkezésre állnak. A felhőn át működő nyomtatási megoldásnak viszont lehet távoli függősége.

### 15. Egy fájl átvitele – késleltetés és kapacitás

Egy csomag teljes késleltetését több részre bonthatjuk. A feldolgozás a fejléc értelmezését és a döntést, a sorban állás a kimenet szabaddá válásáig tartó időt jelenti. A sorosítás a bitek közegre helyezése. A terjedés az az idő, amíg a jel a közegen eljut a másik véghez.

$$
T=T_{\rm feldolgozas}+T_{\rm sor}+L/R+d/v.
$$

Legyen a keret 1500 bájt, az adatsebesség 100 Mbit/s. A sorosítás $12000/10^8=120$ µs. Egy 100 méteres, $2\cdot10^8$ m/s feltételezett terjedési sebességű kábelen a terjedési idő csak 0,5 µs. Gigabites kapcsolaton a sorosítás 12 µs, a terjedési idő változatlan.

**Hosszú adatfolyam.** Egy 100 MB-os fájl 800 megabit. A laptop egyedül használja a 13. oldal A állomásának kapcsolatát. A hasznos ráta $12000/140=85{,}714$ Mbit/s. A vezetékes út 1 Gbit/s-os, a szolgáltató feltöltési kerete 40 Mbit/s. Ha minden szakasz folyamatosan képes dolgozni, és a többi költséget elhanyagoljuk, a 40 Mbit/s-os szakasz miatt legalább 20 s szükséges.

Most kapcsoljuk be a második állomást felváltva egy-egy kerettel. A laptop részesedése 16,216 Mbit/s-ra esik. A fájl ideje így körülbelül $800/16{,}216=49{,}33$ s. A szolgáltatói kapcsolat változatlan, mégis több mint kétszeresére nőtt a szükséges idő.

**Mennyi adat lehet úton?** Egy 40 Mbit/s hasznos sebességű útvonalon 50 ms körülfordulási idő alatt $40\cdot10^6\cdot0{,}05=2\,000\,000$ bit, vagyis 250 000 bájt továbbítható. Ez a sávszélesség és a körülfordulási idő szorzata. A küldőnek elegendő visszaigazolásra váró adatot kell tudnia kezelni, hogy a kapcsolat folyamatosan kihasználható legyen.

A [háttértárak](03-06-hattertarak.md) és az [alaplapi kapcsolatok](03-07-alaplap.md) ugyancsak korlátozhatják a fájlmásolást. Az adatút vizsgálatakor minden sebességet azonos egységre és lehetőleg ugyanarra a hasznos adatmennyiségre kell vonatkoztatni.

### 16. Önálló labor – öt hálózati döntés

Nyisd meg a [hálózati labort](03-09-labor.html). A kísérleteket az Alapértékek gombbal külön-külön újrakezdheted. Az alábbi feladatokban először jósolj, utána változtass egyetlen beállítást. A jegyzőkönyvben a kapott szám mellett a döntésért felelős eszközt is nevezd meg.

**1. Csomagút.** Állítsd a kezdő TTL-t 1-re. Hasonlítsd össze a nyomtató és a távoli szerver elérését üres ARP-tárral. Írd fel mindkét ARP-kérés keresett IP-címét. Melyik továbbítási lépés marad ki, amikor a csomag a helyi hálózaton belül marad?

**2. Switch.** Válaszd le a P4 portot külön VLAN-ba. Küldj az A, majd a D állomásról egy-egy mindenkihez szóló keretet. Hány másolat jelenik meg a többi porton? Miért kerülhet D a kapcsolótáblába akkor is, ha a kerete egyetlen további porton sem jelenik meg?

**3. Router.** Írd be a `10.20.30.200` címet. Először kapcsold ki a /25-ös, majd az alapértelmezett útvonalat is. Melyik kimenet marad használható? Most válts `203.0.113.8` címre. Mi az eltérés oka?

**4. Wi-Fi.** Állítsd mindkét állomást 54 Mbit/s-ra. Hagyd meg az 1500 bájtos tartalmat és a 100 µs-os többletet. Számold ki az összesített sebességet a két megosztási szabállyal. Ezután felezd a keret hasznos méretét a kézi számításban. Miért nő a többletidő részaránya?

**5. Hálózati kártya.** A három aktív és három üres körből álló sorozatban keress akkora puffert, amelyben már nincs veszteség. Mekkora lenne a minimálisan szükséges kapacitás, ha a labor minden egész értéket engedne?

| Feladat | Ellenőrzés |
|---|---|
| 1. | Helyben a .50-es címet, távoli küldéskor az .1-es átjárót keressük. |
| 2. | Két, majd nulla kimenet. A forrás tanulása megelőzi a továbbítást. |
| 3. | Az Oktatás /24-es útja még él, a külső címhez viszont nincs út. |
| 4. | Mindkét szabállyal összesen körülbelül 37,24 Mbit/s. |
| 5. | A listából 16 hely, elméletileg 10 is elegendő. |

