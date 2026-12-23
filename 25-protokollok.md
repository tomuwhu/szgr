# V.2. Számítógép-hálózati protokollok

### V.2.1. Miben kell megegyezniük a gépeknek?

Két számítógép között működő fizikai kapcsolat áll rendelkezésre. Az egyik elküld egy bájtsorozatot. Honnan tudja a másik, hol ér véget az üzenet, melyik programnak szól, és kell-e rá válaszolnia? Ezeket a kérdéseket a hálózati protokollok szabályozzák.

A **protokoll** az egymással kommunikáló résztvevők által követett szabályok összessége. Három összetevője különösen fontos.

| Összetevő | Milyen kérdést dönt el? |
| --- | --- |
| Szintaxis | Milyen mezőkből áll az üzenet, milyen sorrendben és milyen kódolással követik egymást? |
| Szemantika | Mit jelent egy mező értéke, milyen műveletet kér vagy milyen állapotot jelez? |
| Időzítés és sorrend | Ki kezdeményezhet, milyen válasz következhet, és mi történik, ha a válasz elmarad? |

Sok protokoll működése állapotgéppel írható le. Ugyanannak az üzenetnek más következménye lehet egy kapcsolat felépítése közben és egy már működő kapcsolatban. Mindkét fél a saját állapota és a beérkezett üzenetek alapján dönt a következő lépésről.

**A szolgáltatás és a protokoll kapcsolata.** A távoli fájlátvitel egy szolgáltatás. Ezt többek között FTP, SFTP és HTTPS segítségével is megvalósíthatjuk. Az azonos cél ellenére a résztvevők eltérő üzeneteket és állapotokat használnak. Egy FTP-kliens ezért önmagában nem tud együttműködni egy kizárólag SFTP-t támogató szerverrel.

Az [V.1. fejezet](24-halozatok.md) az összeköttetések szerkezetével és teljesítményével foglalkozott. Most azt követjük végig, milyen szabályok szerint használják a gépek ezeket az összeköttetéseket.

### V.2.2. Rétegek és beágyazás

Egy távoli dokumentum lekérésekor az alkalmazásnak ismernie kell a kérés és a válasz jelentését. Azt viszont, hogy a következő hálózati szakaszon optikai szál vagy rádiós kapcsolat továbbítja a jelet, másik réteg kezeli. A rétegezés lehetővé teszi, hogy az egyes feladatok megoldásai részben egymástól függetlenül változzanak.

| OSI-réteg | Feladat | Internetes megfelelő vagy példa |
| --- | --- | --- |
| 7. Alkalmazási | Szolgáltatások üzenetei | HTTP, DNS, SMTP |
| 6. Megjelenítési | Adatábrázolás, kódolás | Az alkalmazás és könyvtárai |
| 5. Viszony | Párbeszéd, munkamenet | Az alkalmazás munkamenet-kezelése |
| 4. Szállítási | Végpontok közötti adatátadás | TCP, UDP |
| 3. Hálózati | Címzés, továbbítás hálózatok között | IPv4, IPv6 |
| 2. Adatkapcsolati | Keretek átadása egy kapcsolaton | Ethernet, Wi-Fi |
| 1. Fizikai | Jelek és átviteli közeg | Villamos, optikai és rádiós átvitel |

Az OSI hét rétege fogalmi modell. Az internetes protokollkészlet az alkalmazási, szállítási, internet- és hálózati hozzáférési réteget különíti el. A felső három OSI-feladat gyakran ugyanabban az alkalmazásban vagy annak könyvtáraiban jelenik meg.

**Beágyazáskor** egy réteg a felsőbb rétegtől érkező adatot saját vezérlőinformációval látja el. Egy TCP-t használó alkalmazás adatfolyamának egy részéből TCP-szegmens készül. A szegmenst IP-csomag, az IP-csomagot az adott kapcsolaton például Ethernet-keret hordozza.

Az útválasztó a beérkezett keretből kiemeli az IP-csomagot. A következő kapcsolaton új keretbe helyezi, és közben csökkenti a csomag élettartamát szabályozó mezőt. Az alkalmazás egyetlen üzenete több ilyen csomagra is szétosztható.

### V.2.3. MAC-cím, IP-cím, port és név

Ugyanaz a szerver egyszerre kínálhat webes felületet, levelezést és távoli terminált. A kézbesítés során többféle azonosítóra van szükség, mert más kérdés a célgép, a következő helyi állomás és a fogadó alkalmazás kiválasztása.

| Azonosító | Szerep | Példa |
| --- | --- | --- |
| Tartománynév | Az ember által használt név | `tananyag.example.org` |
| IP-cím | Hálózati cím, amely alapján a csomag továbbítható | `192.0.2.20` |
| MAC-cím | Egy adott helyi kapcsolat keretének címzése | `02:00:00:00:00:01` |
| Portszám | Szállítási protokollon belüli végpont azonosításának része | `443` |

Az IP-cím és a hálózati előtag együtt segít eldönteni, hogy a címzett közvetlenül elérhető-e. A `192.0.2.20/24` jelölésben az első 24 bit az előtag. Ha a cél egy másik hálózaton található, a küldő a továbbítási táblázat alapján választ következő állomást, gyakran az alapértelmezett átjárót.

Egy távoli webhelyhez küldött első Ethernet-keret célcíme ilyenkor az átjáró helyi MAC-címe lehet. Az IP-csomag célja közben a távoli szerver. Az IPv4-címhez tartozó helyi kapcsolati cím meghatározására az **ARP**, IPv6 esetén az ICMPv6-ra épülő **Neighbor Discovery** szolgál.

**Két egyidejű kapcsolat.** Egy kliens ugyanahhoz a szerverhez két TCP-kapcsolatot nyithat az 51000 és az 51001 helyi portról. Mindkettő célportja lehet 443. A forrás és a cél IP-címe, valamint a két port együtt megkülönbözteti őket.

A port 16 bites mező. A TCP és az UDP külön portnévteret használ, így ugyanaz a szám mindkét protokollban előfordulhat.

### V.2.4. IP és ICMP – kézbesítés és visszajelzés

Az **Internet Protocol** feladata a csomagok továbbítása egymáshoz kapcsolt hálózatokon át. Az útválasztó a célcímet összeveti a továbbítási táblázat előtagjaival. Több illeszkedő útvonal közül a leghosszabb egyező előtag jelöli ki a legpontosabb bejegyzést.

| Előtag | A bejegyzés jelentése |
| --- | --- |
| `0.0.0.0/0` | Alapértelmezett útvonal |
| `192.0.2.0/24` | A teljes példahálózat útvonala |
| `192.0.2.128/25` | A példahálózat felső felének külön útvonala |

A `192.0.2.150` célcím mindhárom bejegyzéshez illeszkedik. A /25 előtag a legpontosabb. A `192.0.2.20` esetén már csak a /24 és az alapértelmezett útvonal illeszkedik, így a /24 érvényesül.

Az IPv4 32 bites, az IPv6 128 bites címeket használ. Az IPv4 TTL, illetve az IPv6 Hop Limit mezője korlátozza a csomag útját. Ha egy útválasztási hurok miatt a csomag ismét ugyanahhoz az eszközhöz kerül, a csökkenő számláló végül megakadályozza a korlátlan keringést.

Az **ICMP** a hálózati működéshez kapcsolódó vezérlő- és hibaüzeneteket hordozza. Jelezheti például, hogy egy cél elérhetetlen, vagy a csomag ugráskerete elfogyott. Az Echo Request és Echo Reply üzenetpár az elérhetőség és az oda-vissza idő vizsgálatára használható.

Egy ICMP-válasz igazolja, hogy az adott kérésre válasz érkezett. A webszerver állapotáról ettől még nincs információnk. Fordítva is lehetséges, hogy az ICMP-válaszokat szűrik, miközben a webes szolgáltatás működik.

A helyi kézbesítés részletes leírása az [I.3-09. kiegészítőben](03-kiegészítő-anyagok/03-09-halozat.md) található.

### V.2.5. TCP – rendezett és megbízható bájtfolyam

A **Transmission Control Protocol** két végpont között kétirányú bájtfolyamot biztosít. A fogadó alkalmazás a bájtokat a küldés sorrendjében kapja meg. Ha a hálózat egy szegmenst elveszít, a TCP megpróbálja pótolni a hiányt. Tartós kapcsolatvesztés esetén a művelet hibával is végződhet.

A szokásos kapcsolatfelépítés három üzenetből áll. Az egyszerűség kedvéért a két kezdő sorszámot 1000-nek és 6000-nek választjuk.

```text
Kliens                                         Szerver
   | ----- SYN, sorszám 1000 --------------------> |
   | <---- SYN + ACK, sorszám 6000, nyugta 1001 -- |
   | ----- ACK, nyugta 6001 ---------------------> |
```

Mindkét iránynak saját sorszámtere van. A SYN egy sorszámot foglal el. Ha a kliens ezután az 1001-es sorszámtól 500 bájtot küld, az utolsó bájt sorszáma 1500. A fogadó 1501-es nyugtával jelezheti, hogy eddig minden bájt hiánytalanul megérkezett, és az 1501-es a következő várt érték.

Két külön szabályozás befolyásolja a küldés ütemét.

- **Folyamvezérléskor** a fogadó jelzi, mennyi további adatot képes fogadni a rendelkezésére álló pufferben.
- **Torlódásvezérléskor** a küldő a hálózat terhelésére utaló visszajelzésekhez igazítja az úton lévő adatok mennyiségét.

A TCP az alkalmazási üzenetek határait nem őrzi meg. Két egymás utáni írás egyetlen olvasásban is megérkezhet. A magasabb szintű protokollnak kell meghatároznia, hol ér véget egy üzenet. A TCP-nyugta önmagában azt sem igazolja, hogy a szerveralkalmazás már feldolgozta vagy lemezre mentette az adatot.

[A TCP specifikációja – RFC 9293](https://www.rfc-editor.org/rfc/rfc9293.html)

### V.2.6. UDP és QUIC – mit vállal a szállítási réteg?

A **User Datagram Protocol** önálló adatüzeneteket, datagramokat továbbít. A fogadó az üzenethatárokat is érzékeli. Az UDP saját működésében nincs kapcsolatfelépítő kézfogás, sorszám szerinti újrarendezés vagy elveszett datagramokat pótló újraküldés.

| Tulajdonság | TCP | UDP |
| --- | --- | --- |
| Alapegység az alkalmazás számára | Bájtfolyam | Datagram |
| Üzenethatárok | Az alkalmazás határozza meg | Megmaradnak |
| Elveszett adat pótlása | A protokoll megkísérli | A fölötte működő protokoll dönt róla |
| Sorrend | A folyam bájtjai sorrendben érhetők el | Az üzenetek felcserélődhetnek |
| Terhelés szabályozása | Beépített mechanizmusok | A fölötte működő megoldás feladata |

Valós idejű beszédnél egy hangrészlet értéke a lejátszás időpontjához kötődik. A túl későn érkező csomag már nem illeszthető be az elhangzott beszédbe. Fájlátvitelnél ezzel szemben a hiányzó bájtok nélkül az állomány sérült maradna. A kívánt viselkedést az alkalmazási követelmények határozzák meg.

A **QUIC** UDP-datagramokra építve valósít meg többek között kapcsolatkezelést, torlódásvezérlést és megbízható, rendezett adatfolyamokat. Egyetlen kapcsolatban több független folyam haladhat. Ha az egyikben hiányzik egy adatdarab, egy másik folyam már megérkezett adatai továbbra is átadhatók, ha nincs köztük alkalmazási függőség.

A HTTP/3 ezt a lehetőséget használja ki. A QUIC jól mutatja, hogy az UDP fölött a szükséges kézbesítési garanciákat egy másik protokoll is megvalósíthatja.

[UDP – RFC 768](https://www.rfc-editor.org/rfc/rfc768.html) · [QUIC – RFC 9000](https://www.rfc-editor.org/rfc/rfc9000.html)

### V.2.7. DHCP és DNS – hogyan lesz a névből elérhető szolgáltatás?

Amikor egy laptop csatlakozik egy új hálózathoz, két különböző feladat merül fel. A gépnek saját hálózati beállításokra van szüksége, majd meg kell találnia a keresett szolgáltatás címét.

A **DHCP** segítségével a kliens automatikusan kaphat IPv4-címet, hálózati maszkot, alapértelmezett átjárót és DNS-kiszolgálókat. Egy új IPv4-címbérlet szokásos üzenetváltása négy lépésből áll.

| Üzenet | Jelentés |
| --- | --- |
| Discover | A kliens elérhető DHCP-kiszolgálót keres. |
| Offer | A kiszolgáló címet és beállításokat ajánl. |
| Request | A kliens jelzi, melyik ajánlatot kéri. |
| Acknowledge | A kiszolgáló megerősíti a címbérletet. |

A cím használata időhöz kötött. A kliens még a lejárat előtt megpróbálja megújítani a bérletet. IPv6-ban az útválasztók hirdetései alapján végzett automatikus címképzés és a DHCPv6 is szerepet kaphat.

A **DNS** elosztott, hierarchikus névrendszer. A kliens általában rekurzív névfeloldóhoz fordul. Ha ott nincs érvényes gyorsítótárazott válasz, a feloldó a gyökérzóna, a felső szintű tartomány és az illetékes hiteles névszerver információi alapján juthat el a célhoz.

Az A rekord IPv4-címet, az AAAA IPv6-címet, az MX levelezési kiszolgálót jelöl. A DNS-rekord TTL-je másodpercekben szabja meg a gyorsítótárazás időtartamát. Ez eltér az IP-csomag továbbítását korlátozó TTL szerepétől.

Ha az átjáró elérhető, de a névfeloldás hibás, a böngésző már a webes kapcsolat létrehozása előtt elakadhat. A szolgáltatás IP-címe közben változatlanul elérhető lehet.

### V.2.8. HTTP és HTTPS – a web üzenetei

A **Hypertext Transfer Protocol** az erőforrásokra vonatkozó kéréseket és válaszokat írja le. A kliens megad egy műveletet, a cél erőforrást és a kérés értelmezéséhez szükséges további adatokat. A szerver állapotkóddal, fejlécmezőkkel és adott esetben tartalommal válaszol.

A GET egy erőforrás reprezentációját kéri. A HEAD a hozzá tartozó válasz fejléceit kéri a tartalom törzse nélkül. A POST feldolgozásra ad át adatot. A kérés tényleges hatása az adott szolgáltatás működésétől is függ.

| Kód | A válasz jelentése |
| --- | --- |
| 200 OK | A kérés sikeres volt. |
| 301 Moved Permanently | Az erőforrás tartósan másik címre került. |
| 304 Not Modified | A feltételes kérés alapján felhasználható a korábbi példány. |
| 403 Forbidden | A szerver érti a kérést, de elutasítja a teljesítését. |
| 404 Not Found | A szerver nem talált megfelelő erőforrást, vagy nem kívánja felfedni a létezését. |
| 503 Service Unavailable | A szolgáltatás átmenetileg nem tudja kiszolgálni a kérést. |

A HTTP állapotmentes szemantikája mellett is kialakítható bejelentkezett munkamenet. Egy süti olyan azonosítót hordozhat, amellyel a szerver az egymást követő kéréseket ugyanahhoz a felhasználói állapothoz rendeli.

A **HTTPS** védett kapcsolaton közvetíti a HTTP üzeneteit. A HTTP/1.1 és a HTTP/2 HTTPS esetén rendszerint TCP és TLS fölött működik. A HTTP/2 egyetlen kapcsolaton több kérést és választ képes egymással átfedésben továbbítani. A HTTP/3 a QUIC folyamait használja.

[HTTP-szemantika – RFC 9110](https://www.rfc-editor.org/rfc/rfc9110.html) · [HTTP/3 – RFC 9114](https://www.rfc-editor.org/rfc/rfc9114.html)

### V.2.9. TLS – mit jelent a védett kapcsolat?

A **Transport Layer Security** több alkalmazási protokoll adatcseréjéhez használható. A webes kapcsolat mellett a levelezés és a fájlátvitel bizonyos változataiban is szerepet kap.

| Tulajdonság | Mit biztosít megfelelő ellenőrzés mellett? |
| --- | --- |
| Bizalmasság | Az átvitt alkalmazási tartalom a kapcsolat végpontjai között titkosított. |
| Sértetlenség | A védett üzenetek illetéktelen módosítása észlelhető. |
| Hitelesítés | A kliens ellenőrizheti a szerver azonosságát. Egyes rendszerek a klienst is tanúsítvánnyal azonosítják. |

A kapcsolat elején a résztvevők egyeztetik a használható beállításokat és létrehozzák a forgalom védelméhez szükséges kulcsokat. A szokásos tanúsítványalapú webes kapcsolatban a szerver igazolja a tanúsítványhoz tartozó magánkulcs birtoklását.

A böngésző többek között ellenőrzi a tanúsítvány érvényességi idejét, a megbízható kiadóig vezető láncot és a megnyitott névhez való illeszkedést. Egy hibás rendszeróra ezért olyan kapcsolatnál is tanúsítványhibát okozhat, amely másik gépről rendben működik.

**A kapcsolat védelmének határai.** A szerver a hozzá megérkezett alkalmazási adatokat feldolgozhatja. A megadott névre érvényes tanúsítvány önmagában nem minősíti az ott közölt tananyag szakmai tartalmát. A hálózat köztes szereplői a titkosított kapcsolat esetén is megfigyelhetnek bizonyos adatokat, például a cél IP-címét, az adatforgalom méretét és időzítését.

A TLS-kapcsolat és a webalkalmazásba történő bejelentkezés két külön folyamat. Egy tananyagportál már a bejelentkezési oldal megjelenítése előtt használhat TLS-t, a felhasználó jogosultságait pedig csak később állapítja meg.

[TLS 1.3 – RFC 8446](https://www.rfc-editor.org/rfc/rfc8446.html)

### V.2.10. SSH – távoli munkamenet

A **Secure Shell** védett kapcsolatot biztosít két hálózati végpont között. A felhasználó saját gépén jelenik meg a terminálablak, miközben a parancsértelmező és az általa indított programok egy távoli gépen futhatnak.

Ha egy hallgató laptopjáról az egyetem szerverén futó parancsértelmezővel dolgozik, a munkakönyvtár, a folyamatok és a fájlhozzáférési jogok a szerver környezetéhez tartoznak. A billentyűzet eseményeiből származó adatok a szerver felé, a parancsok szöveges eredményei visszafelé haladnak.

| Az SSH feladata | Szerepe |
| --- | --- |
| Szállítási protokoll | Kulcsegyeztetés, a szerver hitelesítése és a forgalom védelme. |
| Felhasználó-hitelesítés | Annak igazolása, hogy a kliens jogosult az adott fiók használatára. |
| Kapcsolati protokoll | Több logikai csatorna kezelése ugyanazon védett kapcsolaton belül. |

**Két eltérő azonosság.** A szerver gépkulcsa azt segít ellenőrizni, hogy a kliens melyik géppel kommunikál. A felhasználó nyilvános kulcsához tartozó magánkulcs birtoklásának igazolása a másik irányban, a felhasználói fiók hitelesítésében játszhat szerepet. A magánkulcs a kliensnél maradhat.

A korábban ismert gépkulcs változásának lehet szabályos oka, például szervercsere. A változás okát megbízható, külön csatornán kell ellenőrizni. A hitelesítés után a távoli operációs rendszer saját jogosultsági szabályai érvényesülnek.

Az SSH-kapcsolaton távoli terminál, önálló parancsvégrehajtás és fájlkezelési alrendszer is működhet. A tipikus kiszolgálói port a TCP 22.

[Az SSH felépítése – RFC 4251](https://www.rfc-editor.org/rfc/rfc4251.html) · [II.8. Shellparancsok és jogosultságok](13-shell.md)

### V.2.11. FTP, FTPS és SFTP – fájlátviteli protokollok

A **File Transfer Protocol** külön kapcsolatot alkalmaz a vezérléshez és az adatátvitelhez. A vezérlőkapcsolaton a kliens műveleteket kér, a szerver pedig állapotüzenetekkel válaszol. A könyvtárlista vagy a fájl tartalma külön adatkapcsolaton érkezik.

A vezérlőkapcsolat több fájl átvitele alatt nyitva maradhat. Az adatkapcsolat kezdeményezésének iránya két elterjedt működési módot különböztet meg.

| Mód | Az adatkapcsolat kezdeményezője |
| --- | --- |
| Aktív FTP | A szerver kapcsolódik a kliens által megadott címre és portra. |
| Passzív FTP | A kliens kapcsolódik a szerver által jelzett adatportra. |

A kettős kapcsolat magyarázza, hogyan lehet sikeres a bejelentkezés, miközben a könyvtárlista átvitele elakad. Az első művelethez működő vezérlőkapcsolat elegendő, a másodikhoz már külön adatút szükséges.

**Az FTPS** az FTP TLS-védelemmel kiegészített változata. Explicit módban a kliens a szokásos FTP-vezérlőkapcsolaton kezdeményezi a TLS használatát. A vezérlőkapcsolat és az adatkapcsolat védelme külön kezelhető. A hagyományos FTP önmagában nem titkosítja a bejelentkezési adatokat vagy a fájltartalmat.

**Az SFTP** az SSH File Transfer Protocol rövidítése. Az SSH egyik alrendszereként végez fájlműveleteket. A kliens fájlt nyithat meg, adatblokkokat olvashat és írhat, továbbá könyvtárakat és fájlattribútumokat kezelhet. Ehhez rendszerint az SSH meglévő kapcsolatán belüli csatornát használja.

Egy szerver támogathat kizárólag fájlkezelési hozzáférést úgy is, hogy az adott felhasználónak nem biztosít interaktív parancsértelmezőt.

[FTP – RFC 959](https://www.rfc-editor.org/rfc/rfc959.html) · [FTP TLS-védelemmel – RFC 4217](https://www.rfc-editor.org/rfc/rfc4217.html)

### V.2.12. Az elektronikus levelezés protokolljai

Egy e-mail elküldése és elolvasása eltérő kommunikációs feladatokat jelent. A feladó alkalmazása átadja a levelet a saját szolgáltatójának. A szolgáltató továbbítja a címzett levelezőrendszeréhez, majd a címzett valamelyik eszközéről megnyitja a postafiókot.

```text
Feladó levelezőprogramja
       ↓  SMTP-üzenetbeküldés
Feladó levelezőkiszolgálója
       ↓  SMTP-továbbítás, a cél meghatározásához DNS
Címzett levelezőrendszere és postafiókja
       ↓  IMAP vagy POP3
Címzett levelezőprogramja
```

Az **SMTP** a levelek beküldését és továbbítását szolgálja. A levelezőkiszolgáló a címzett tartományának DNS-adatai, különösen az MX rekordok alapján keresi meg a fogadó rendszert. Átmeneti elérhetetlenség esetén a levél sorban várakozhat, majd a küldő rendszer később újra próbálkozhat.

Az **IMAP** a szerveren tárolt postafiók elérésére szolgál. A mappák és az olvasottsági állapot több kliens között összehangolhatók. Ezért a telefonon elolvasott levél a laptopon is olvasottként jelenhet meg.

A **POP3** elsősorban az üzenetek lekérésére épül. A kliens a beállításoktól függően a szerveren is meghagyhatja a leveleket. A mappák és állapotok összehangolására szűkebb lehetőségeket kínál.

**Webes levelezéskor** a böngésző jellemzően HTTPS-kapcsolaton használja a szolgáltató webalkalmazását. A háttérben a levelezőrendszerek ettől még SMTP-vel továbbíthatják egymásnak az üzeneteket. A webes munkamenet TLS-védelme önmagában nem garantálja a levél végpontok közötti titkosítását.

[SMTP – RFC 5321](https://www.rfc-editor.org/rfc/rfc5321.html) · [IMAP4rev2 – RFC 9051](https://www.rfc-editor.org/rfc/rfc9051.html)

### V.2.13. Protokollok és szokásos portszámok

A portszámok közös kiindulópontot adnak a kliensnek és a kiszolgálónak. Az alábbi táblázat a gyakori alapértelmezéseket mutatja. Eltérő beállítás is lehetséges, ezért a portszám önmagában nem bizonyítja, hogy milyen alkalmazás működik az adott végponton.

| Protokoll vagy szolgáltatás | Szállítás és port | Rendeltetés |
| --- | --- | --- |
| DHCPv4 | UDP 67 és 68 | Szerver, illetve kliens |
| DNS | UDP 53, TCP 53 | Hagyományos névfeloldás |
| HTTP | TCP 80 | Webes kérés és válasz |
| HTTPS, HTTP/1.1 vagy HTTP/2 | TCP 443 | TLS-sel védett webes adatcsere |
| HTTPS, HTTP/3 | UDP 443 | Webes adatcsere QUIC fölött |
| SSH és SFTP | TCP 22 | Távoli munkamenet, fájlkezelés |
| FTP, explicit FTPS | TCP 21 | Vezérlőkapcsolat |
| Implicit FTPS | TCP 990 | Kezdettől TLS-t használó vezérlés |
| SMTP | TCP 25 | Kiszolgálók közötti levéltovábbítás |
| Üzenetbeküldés | TCP 587 vagy 465 | Beküldés, illetve implicit TLS-sel védett beküldés |
| IMAP | TCP 143 vagy 993 | Postafiók elérése, illetve implicit TLS |
| POP3 | TCP 110 vagy 995 | Levélletöltés, illetve implicit TLS |

Az FTP adatkapcsolata szándékosan nem kapott egyetlen általános célportot a táblázatban. A klasszikus aktív módban a szerver gyakran a 20-as forrásportot használja, passzív módban pedig a kliens a szerver által jelzett portra kapcsolódik.

**A rétegek összekapcsolása.** Egy webes jegyzet megnyitásakor a hálózati beállítások már rendelkezésre állhatnak, a DNS-válasz még érvényes lehet, és egy meglévő védett kapcsolat is újra felhasználható. Ezért két azonos oldalmegnyitás eltérő számú hálózati üzenettel járhat.

[IANA – szolgáltatásnevek és portszámok](https://www.iana.org/assignments/service-names-port-numbers/service-names-port-numbers.xhtml) · [V.1. Hálózati topológiák](24-halozatok.md) · [Tartalomjegyzék](jegyzet.md) · [V.3. Internetes rendszerek](26-internetes-rendszerek.md)
