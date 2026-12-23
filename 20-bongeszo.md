# IV.1. A böngésző és funkciói

### IV.1.1. A böngésző, a kereső és a webhely

Egy hallgató beírja a címsorba, hogy „képek digitalizálása”. A megjelenő találatok közül megnyit egy jegyzetet, amelyben a böngésző saját PDF-olvasóját használja. Az ablak végig ugyanaz maradt, közben három különböző feladatot végzett el a számítógép.

| Szereplő | Feladat | Példa |
| --- | --- | --- |
| Böngésző | Erőforrások lekérése, megjelenítése, webalkalmazások futtatása | Chrome, Firefox, Edge, Safari |
| Keresőszolgáltatás | A keresőkifejezéshez illő találatok rangsorolása | Google, Bing, DuckDuckGo |
| Webhely | Összetartozó oldalak és szolgáltatások elérése | Egyetemi tananyagportál |
| Beépített megjelenítő | Meghatározott formátumú dokumentum megnyitása | PDF-olvasó |

A **címsor** egyszerre fogad webcímeket és keresőkifejezéseket. Ha teljes URL-t írunk bele, a böngésző a megadott címet próbálja megnyitni. Ha a bevitelt keresésként értelmezi, a beállított keresőszolgáltatáshoz fordul. A kereső cseréje ezért a címsorból indított keresések eredményét változtatja meg.

Ettől független az **alapértelmezett böngésző**. Ez az operációs rendszer beállítása. Ha egy e-mailben kapott hivatkozás az Edge-ben nyílik meg, miközben a Firefoxban már kiválasztottuk a kedvenc keresőnket, a hivatkozásokhoz rendelt alkalmazást kell megvizsgálni.

A fejezet az asztali változatokra összpontosít. A Safari példái macOS-re vonatkoznak. A menük neve a verziótól, a felület nyelvétől és az intézményi beállításoktól függhet. A fontosabb menüpontok angol nevét is megadjuk.

### IV.1.2. Mi történik az Enter lenyomása után?

Az alábbi szemléltető URL egy tananyag meghatározott részére mutat. A cím részei eltérő feladatot látnak el.

```text
https://tananyag.example.org/kepek/meres.html?nyelv=hu#szinek
```

| Részlet | Szerep |
| --- | --- |
| `https` | A kapcsolat módját jelölő séma. |
| `tananyag.example.org` | A cél gépneve. |
| `/kepek/meres.html` | A kiszolgálón értelmezett elérési út. |
| `?nyelv=hu` | A kéréshez tartozó lekérdezési rész. |
| `#szinek` | Töredékazonosító, amelyet a böngésző helyben értelmezhet. |

Ha nincs felhasználható helyi példány vagy már megnyitott kapcsolat, a böngészőnek fel kell derítenie a kiszolgáló hálózati címét, és kapcsolatot kell létesítenie vele. A DNS a névfeloldásban segít. HTTPS esetén a kapcsolat védelméhez a böngésző többek között ellenőrzi a kiszolgáló tanúsítványát és a benne szereplő név egyezését.

A böngésző HTTP-kérést küld. A fenti példában a lekérdezési rész a kiszolgálóhoz kerül, a `#szinek` töredék az eredeti HTTP-kérésben nem szerepel. Ha a célpont már a megnyitott dokumentumban van, a töredék megváltoztatása egyszerűen odagörgetheti az oldalt.

A válasz állapotkódot és leíró adatokat tartalmazhat a dokumentum mellett. A `200` sikeres kiszolgálást, a `404` a kért erőforrás hiányát jelezheti. A névfeloldási hiba ettől eltérő helyzet. Ilyenkor a böngésző a megadott névhez nem talált használható hálózati címet, így a célkiszolgáló HTTP-válaszáig sem jutott el.

### IV.1.3. Hogyan lesz a letöltött adatokból használható oldal?

A [II.8-01. fejezet képméret-kalkulátora](13-kiegészítő-anyagok/kepmeret/index.html) három helyi fájlból működik. Megnyitás után a szélesség módosításával azonnal új eredményt kapunk. A fájlokat a böngésző egyszer olvasta be, a további számítást már a gépünk végzi.

```text
index.html  →  dokumentumszerkezet és beviteli mezők
stilus.css  →  színek, méretek és elrendezési szabályok
meret.js    →  eseménykezelés és számítás
                             ↓
                  megjelenített eredmény
```

A böngésző a HTML alapján felépíti a dokumentum objektummodelljét (DOM). Ennek elemeihez hozzárendeli az érvényes stílusokat. Az elrendezési lépésben kiszámítja az elemek helyét és méretét, majd megrajzolja és összeállítja a megjelenő képet.

Ha egy mező értéke változik, a JavaScript újraszámolhatja az eredményt és kicserélheti a megfelelő szöveget. A böngésző szükség szerint frissíti az érintett részeket. Ha a CSS hiányzik, az oldal tartalma még olvasható lehet. Ha a JavaScript hiányzik, a mezők látszódhatnak, de az eredmény üres maradhat.

| Asztali böngésző | Megjelenítőmotor | JavaScript-motor |
| --- | --- | --- |
| Google Chrome | Blink | V8 |
| Microsoft Edge | Blink | V8 |
| Mozilla Firefox | Gecko | SpiderMonkey |
| Apple Safari | WebKit | JavaScriptCore |

A Chrome és az Edge közös Chromium-alapja sok hasonlóságot magyaráz. A profilok, a beállítások és a kapcsolódó szolgáltatások ettől még különállók. Egy Chrome-ban adott kameraengedély például nem biztosít kamera-hozzáférést az Edge-ben.

### IV.1.4. Lapok, ablakok és munkamenetek

Egy beadandóhoz három forrást olvasunk, mellette nyitva van a feladatleírás és a szerkesztő. A források külön lapokra rendezhetők, két ablak egymás mellé helyezésével pedig egyszerre látható a feladat és a készülő megoldás.

A **Vissza** gomb az adott lap korábbi állapotára vezet. A könyvtárstruktúrában egy szinttel feljebb lépés más művelet. Ha egy keresőből közvetlenül egy PDF-be jutottunk, a Vissza gomb jellemzően a keresési találatokhoz visz.

| Művelet | Windows és Linux | macOS |
| --- | --- | --- |
| Címsor kijelölése | Ctrl+L | ⌘L |
| Új lap | Ctrl+T | ⌘T |
| Új ablak | Ctrl+N | ⌘N |
| Aktuális lap bezárása | Ctrl+W | ⌘W |
| Bezárt lap újbóli megnyitása | Ctrl+Shift+T | ⌘⇧T |
| Keresés az oldalon | Ctrl+F | ⌘F |
| Újratöltés | Ctrl+R | ⌘R |
| Könyvjelző hozzáadása | Ctrl+D | ⌘D |
| Nyomtatás | Ctrl+P | ⌘P |

A táblázat gyakori alapértelmezéseket mutat. A ⌘ a Command, a ⇧ a Shift billentyű. A Ctrl+F vagy ⌘F a megnyitott dokumentumban keres. Egy képként beszkennelt PDF-ben szövegréteg hiányában az olvasható szavakra sem feltétlenül kapunk találatot.

**A munkamenet helyreállítása** korábban nyitott lapokat hozhat vissza. Egy lejárt bejelentkezést vagy el nem mentett űrlapot azonban nem feltétlenül állít helyre. A fontos forrásokat célszerű könyvjelzőmappába gyűjteni, a készülő munkát pedig az alkalmazás mentési funkciójával rögzíteni.

### IV.1.5. Indulás, kezdőlap és keresés

„Azt szeretném, hogy mindig az egyetemi portál nyíljon meg.” A megfelelő beállítást az dönti el, hogy a böngésző indításáról, új lapról vagy a Kezdőlap gombról van szó.

| Esemény | Hol érdemes keresni a beállítást? |
| --- | --- |
| A böngésző elindítása | Indításkor megnyitandó lapok vagy előző munkamenet. |
| Kezdőlap gomb megnyomása | A gomb láthatósága és célcíme. |
| Új lap létrehozása | Az új lap tartalma, gyorshivatkozások, háttér. |
| Keresőkifejezés a címsorban | A címsor alapértelmezett keresőszolgáltatása. |

**Egy konkrét munkarend.** Indításkor nyíljon meg az órarend és a kurzusoldal. Új lapon legyenek elérhetők a gyakori hivatkozások. A címsorból indított keresés használja a hallgató által választott szolgáltatást. Ehhez három külön beállítást kell megkeresni. Tetszőleges webcím beállítását az új lap helyére nem minden böngésző kínálja közvetlenül.

| Böngésző | Indítás, új ablak vagy kezdőlap | Kereső |
| --- | --- | --- |
| Chrome | Indításkor és Megjelenés | Keresőmotor |
| Firefox | Általános és Kezdőlap | Keresés |
| Edge | Start, home, and new tabs | Address bar and search |
| Safari | Általános | Keresés |

A **keresési javaslatok** már gépelés közben megjelenhetnek. Egy részük a helyi előzményekből és könyvjelzőkből származhat, másokhoz a böngésző a keresőszolgáltatástól kérhet javaslatokat. Ha egy régi cím a kereső cseréje után is felbukkan, először azt érdemes tisztázni, melyik forrásból érkezik.

### IV.1.6. Mit jegyez meg a böngésző?

Egy tananyagportál újranyitásakor a böngésző felkínálja a címet, a felhasználó bejelentkezve marad, és az ábrák gyorsan megjelennek. A három jelenséghez különböző adatok tartoznak.

| Adat | Példa | Mi történhet törléskor? |
| --- | --- | --- |
| Előzmény | A tegnap megnyitott jegyzet címe | Eltűnik a helyi előzmények közül. |
| Gyorsítótár, cache | Korábban letöltött kép vagy stíluslap | A böngésző ismét lekérheti a fájlt. |
| Süti, cookie | A szerver által adott munkamenet-azonosító | A webhely újra bejelentkezést kérhet. |
| Helyi webhelyadat | Beállítás vagy helyben őrzött piszkozat | A helyi állapot elveszhet. |
| Mentett belépési adat | Egy fiókhoz tartozó jelszó | Megszűnhet az automatikus kitöltés. |
| Letöltési előzmény | A letöltött PDF listabejegyzése | A lemezen lévő fájl rendszerint megmarad. |

A sütiket a böngésző a vonatkozó szabályok szerint HTTP-kérésekhez csatolhatja. A `localStorage` értékeit viszont a webhely programja olvassa ki, és a böngésző ezeket nem csatolja automatikusan minden kéréshez. A szerveren tárolt beadandó létezése külön kérdés.

**Hibakeresési példa.** Egy kurzusoldalon folyamatosan visszatér a bejelentkezési képernyő. Először mentsük a folyamatban lévő munkát. Ellenőrizzük, hogy a megfelelő fiókot és profilt használjuk-e. Ha a probléma csak ennél a szolgáltatásnál jelentkezik, megvizsgálhatjuk a hozzá tartozó sütiket és engedélyeket. A célzott törlés kisebb körben okoz kijelentkezést, mint az összes webhely adatainak törlése.

Szinkronizált profilnál egyes adatok törlése más eszközökön is érvényesülhet. A jóváhagyás előtt ellenőrizzük az adattípust, az időtartományt és a szinkronizálás hatókörét.

### IV.1.7. Google Chrome – beállítások egy tanulói gépen

A jobb felső hárompontos menüből válasszuk a **Beállítások** pontot, vagy írjuk a címsorba a `chrome://settings` címet. A beállítások saját keresője a menüpontokat szűri. A „letöltés” szót ide írva a böngésző mentési lehetőségeihez jutunk.

| Feladat | Útvonal a Beállításokból |
| --- | --- |
| Korábbi lapok visszaállítása | Indításkor → Folytatás ott, ahol abbahagyta |
| Megadott oldalak megnyitása | Indításkor → Adott oldal vagy oldalak megnyitása |
| Kezdőlap gomb célja | Megjelenés → Kezdőlap gomb megjelenítése |
| Kereső kiválasztása | Keresőmotor → a használt kereső módosítása |
| Mentési hely | Letöltések → Hely |
| Kamera, mikrofon, értesítések | Adatvédelem és biztonság → Webhelybeállítások |
| Más webhelyekhez tartozó sütik | Adatvédelem és biztonság → Harmadik féltől származó cookie-k |

**Példa – a hallgató véletlenül letiltotta a mikrofont.** Nyissuk meg a videókonferencia tényleges oldalát. A címsor bal oldalán válasszuk a webhelyadatokat és vezérlőket megnyitó ikont. A Mikrofon sorban módosítsuk az adott webhely döntését, vagy a webhelybeállításokban állítsuk vissza a kérdezést. Az oldal újratöltése után a konferencia saját eszközválasztóját és némítási állapotát is ellenőrizzük.

A webhely engedélye csak az egyik feltétel. Operációs rendszeri tiltás esetén a Chrome sem kap hangot. Ha a mikrofon másik oldalon működik, először a hibás oldal saját engedélyét érdemes megvizsgálni.

A `chrome://extensions` címen a telepített bővítmények láthatók. Ha egyetlen bővítmény kikapcsolása után megváltozik az oldal viselkedése, az segíthet az ok elkülönítésében.

[Google – indítás és kezdőlap](https://support.google.com/chrome/answer/95314?hl=en) · [Webhelyengedélyek](https://support.google.com/chrome/answer/114662?hl=en) · [Letöltések](https://support.google.com/chrome/answer/95759?hl=en)

### IV.1.8. Mozilla Firefox – keresés, dokumentumok és követésvédelem

A jobb felső háromvonalas menü **Beállítások** pontja vagy az `about:preferences` cím nyitja meg a beállításokat. A Firefox külön kezeli a böngésző indulását és az új ablakban megjelenő tartalmat.

| Beállítási lap | Mire használható? |
| --- | --- |
| Általános (*General*) | Korábbi ablakok és lapok megnyitása, betűk, nagyítás, letöltések, fájltípusok kezelése |
| Kezdőlap (*Home*) | Kezdőlap, új ablakok és új lapok tartalma |
| Keresés (*Search*) | Alapértelmezett kereső és keresési javaslatok |
| Adatvédelem és biztonság (*Privacy & Security*) | Követésvédelem, sütik, előzmények és webhelyengedélyek |
| Szinkronizálás (*Sync*) | A Mozilla-fiókon keresztül összehangolt adatok kiválasztása |

**Példa – a PDF-eket mindig külső program nyitja meg.** Az Általános lapon keressük meg a Fájlok és alkalmazások részt. Az alkalmazáslistában a PDF tartalomtípus mellett válasszuk a Firefoxban történő megnyitást. A következő PDF-hivatkozásnál figyeljük meg, hogy a dokumentum megjelenik-e egy lapon. A szerver letöltési utasítása és a megadott tartalomtípus is befolyásolhatja a viselkedést.

A **fokozott követés elleni védelem** szokásos, szigorú vagy egyéni beállítást kínál. A címsor melletti pajzs az adott webhelyhez kapcsolódó védelemről ad tájékoztatást. Egy oktatási portálon a tananyag saját kiszolgálóról, a beágyazott videó viszont másik szolgáltatótól érkezhet. Ha csak a videó hiányzik, érdemes megnézni a pajzs paneljét, és összevetni a beágyazott lejátszást a videó saját oldalával.

[Mozilla – beállítási lapok](https://support.mozilla.org/en-US/kb/firefox-options-preferences-and-settings) · [Munkamenet helyreállítása](https://support.mozilla.org/en-US/kb/restore-previous-session) · [Követésvédelem](https://support.mozilla.org/en-US/kb/enhanced-tracking-protection-firefox-desktop)

### IV.1.9. Microsoft Edge – címsor, profilok és engedélyek

A hárompontos **Beállítások és egyéb lehetőségek** menüből nyissuk meg a Beállításokat. A közvetlen belső cím `edge://settings`. Ha egyszerre van nyitva intézményi és személyes profil, a módosítás előtt ellenőrizzük az ablak profiljelvényét.

**A címsor keresőjének módosítása**

1. Nyissuk meg a használni kívánt keresőt, és végezzünk vele egy keresést. Ez segíthet, hogy az Edge felismerje a támogatott szolgáltatást.
2. Válasszuk az **Adatvédelem, keresés és szolgáltatások** (*Privacy, search, and services*) lapot.
3. A *Search and connected services* részen nyissuk meg az *Address bar and search* pontot.
4. Válasszuk ki a címsorban használt keresőmotort. Az ellenőrzéshez közvetlenül a címsorba gépeljünk keresőkifejezést.

Az új lap közepén látható keresőmező más beállítást is használhat. Ha a két mező eltérően viselkedik, a változtatás eredményét először azon a felületen vizsgáljuk, amelyet ténylegesen átállítottunk.

| Beállítás | Hol keressük? |
| --- | --- |
| Indításkor megnyitott oldalak | Start, home, and new tabs, illetve a beállításkeresőben az indítás |
| Webhelyengedélyek | Privacy, search, and services → Site permissions → All permissions |
| Letöltött fájlok helye | Downloads |
| Profil és szinkronizálás | Profiles → Sync |

A követésmegelőzés három szintje a **Basic**, **Balanced** és **Strict**. A szigorúbb beállítás egyes külső tartalmak működését is érintheti. Az intézményi profilban bizonyos döntéseket a rendszergazda házirendje szabályozhat. Ilyenkor a kezelőfelületen zárolt kapcsoló jelenhet meg.

[Microsoft – keresőváltás](https://support.microsoft.com/en-us/edge/change-your-default-search-engine-in-microsoft-edge) · [Webhelyengedélyek](https://support.microsoft.com/en-gb/edge/control-a-website-s-access-to-the-local-network-in-microsoft-edge) · [Követésmegelőzés](https://support.microsoft.com/en-us/edge/learn-about-tracking-prevention-in-microsoft-edge)

### IV.1.10. Apple Safari – beállítások macOS-en

Macen a képernyő felső menüsorában válasszuk a **Safari → Beállítások** menüpontot. A Command és a vessző együttes lenyomása is megnyitja a beállításokat. Az iPhone és az iPad beállítási útvonalai eltérnek a Mac menüitől.

| Panel | Példa |
| --- | --- |
| Általános (*General*) | Kezdőlap, új ablakok és lapok tartalma, letöltési hely |
| Keresés (*Search*) | Keresőszolgáltatás és javaslatok |
| Webhelyek (*Websites*) | Kamera, mikrofon, automatikus lejátszás, oldalnagyítás és felugró ablakok |
| Adatvédelem (*Privacy*) | Webhelyek közötti követés korlátozása, webhelyadatok kezelése |
| Bővítmények (*Extensions*) | Kiegészítők engedélyezése és hozzáférésük ellenőrzése |
| Profilok (*Profiles*) | Külön böngészési környezetek kialakítása |

**Példa – túl apró az órarend.** Nyissuk meg az órarendet, majd a Webhelyek panelen válasszuk az Oldalnagyítás lehetőséget. A megnyitott webhelyhez állítsunk be például 125 százalékot. Így a következő látogatáskor is nagyobb lehet a táblázat, a többi webhely mérete pedig változatlan maradhat.

A Webhelyek panelen külön figyeljünk a felsorolt webhelyek melletti értékekre és a többi webhely meglátogatásakor érvényes alapbeállításra. Ha egyetlen konferenciaoldalon szükséges a kamera, elég az adott oldalhoz tartozó bejegyzést módosítani.

Egy webhely tárolt adatainak célzott eltávolításához az Adatvédelem panelen a *Manage Website Data* lehetőség használható. A keresőmezőben ellenőrizzük a kiválasztott tartomány nevét. A törlés után az adott szolgáltatás ismét kérheti a bejelentkezést.

[Apple – általános beállítások](https://support.apple.com/guide/safari/ibrw1072/mac) · [Webhelyek](https://support.apple.com/guide/safari/ibrwe2159f50/mac) · [Webhelyadatok](https://support.apple.com/guide/safari/manage-cookies-sfri11471/mac)

### IV.1.11. Profilok, szinkronizálás és privát böngészés

Ugyanazt az oktatási rendszert tanárként és hallgatóként is meg kell nyitnunk. Ha két normál lapon ugyanazt a profilt használjuk, a lapok hozzáférhetnek ugyanahhoz a bejelentkezési sütihez. A második lapon végzett kijelentkezés ezért az első munkáját is megszakíthatja.

**A profil** tartós böngészési környezet. A külön profilok elkülöníthetik a webhelyadatokat és az előzményeket. A könyvjelzők, a jelszókezelő vagy a bővítmények megosztásának részletei böngészőnként eltérnek. Több személy által használt gépen az operációs rendszer külön felhasználói fiókjai adnak önálló belépési határt.

**A szinkronizálás** kiválasztott adatokat kapcsol össze több eszköz között. Például az asztali gépen elmentett könyvjelző megjelenhet a telefonon. A könyvjelző törlése szintén átkerülhet a többi eszközre. A szinkronizálás ezért nem helyettesíti a visszaállítható biztonsági másolatot.

| Böngésző | Privát ablak megnevezése | Gyorsbillentyű |
| --- | --- | --- |
| Chrome | Inkognitóablak | Ctrl+Shift+N |
| Firefox | Privát ablak | Ctrl+Shift+P |
| Edge | InPrivate | Ctrl+Shift+N |
| Safari macOS-en | Új privát ablak | ⌘⇧N |

Az első három sor a Windows és Linux alatti billentyűket mutatja. A privát ablak elkülönített, ideiglenes böngészésre szolgál. Az összes privát ablak bezárása után az adott munkamenet szokásos helyi előzményei és ideiglenes sütijei nem maradnak meg a normál profil előzményeiként és sütijeiként.

A letöltött fájlok ettől még a lemezen maradhatnak. Egy szolgáltatásba belépve a szolgáltató azonosítani tudja a fiókot, és a hálózat üzemeltetője is láthat kapcsolati adatokat. Két privát ablak sem feltétlenül jelent két független munkamenetet.

### IV.1.12. Letöltés, olvasás, nyomtatás és akadálymentesség

A [III.5. fejezet Markdown-forrása](19-kepek.md) és [PDF-változata](19-kepek.pdf) ugyanahhoz a tananyaghoz tartozik, mégis másként viselkedhet a böngészőben. A Markdown egyszerű szövegként jelenhet meg, a PDF-et pedig a beépített dokumentumolvasó nyithatja meg. A szerver által közölt tartalomtípus és a fájlkezelési beállítás egyaránt számít.

| Cél | Megfelelő művelet | Mit kapunk? |
| --- | --- | --- |
| Később visszatérni az oldalra | Könyvjelző | A webcímre mutató hivatkozást. |
| Az eredeti PDF megőrzése | A PDF-olvasó letöltés gombja | A kiszolgált dokumentumot. |
| A weboldal nyomtatott képének mentése | Nyomtatás → PDF mentése, ahol elérhető | Az aktuális nyomtatási elrendezést. |
| A weboldal helyi másolata | Oldal mentése | A választott módtól függően a dokumentumot és egyes erőforrásait. |

Egy online teszt helyi másolatából hiányozhatnak a később lekért kérdések és a szerver értékelési funkciói. A nyomtatási előnézetben eltűnhet a navigáció, mert a webhely nyomtatási stílusa elrejtheti. Az eredeti dokumentum letöltése és az oldal PDF-be nyomtatása ezért eltérő eredményt adhat.

**Olvashatóság.** A teljes oldal nagyítása a szöveg mellett a képeket és az elrendezést is módosíthatja. A szöveges cikkeknél az elérhető olvasónézet egyszerűsítheti az oldalt. Összetett űrlapokhoz az eredeti nézet célszerűbb lehet.

A Tab billentyűvel a fókuszálható elemek között léphetünk előre, a Shift+Tab kombinációval vissza. Ha egy vezérlő fókuszban van, az Enter vagy a szóköz a vezérlő típusától függően működtetheti. Egy képként beillesztett táblázat celláiban így nem lehet úgy navigálni, mint egy valódi űrlapon.

### IV.1.13. Hibakeresés a beállítások segítségével

Egy online órán a hallgató látja az előadást, de nem hallják a hangját. A videó működése alapján a kapcsolat legalább részben él. A mikrofon ettől függetlenül lehet némítva, rosszul kiválasztva vagy letiltva.

1. **Alkalmazás.** A konferencia saját hangbeállításaiban ellenőrizzük a némítást és a kiválasztott bemenetet. Beszéd közben változik-e a bemeneti szint?
2. **Webhely.** A böngészőben az adott konferenciaoldal mikrofonengedélyét nézzük meg. Az oktatási portálról megnyitott konferencia más webcímen futhat.
3. **Operációs rendszer.** Ellenőrizzük, hogy a megfelelő mikrofon működik-e, és a böngésző hozzáférhet-e.
4. **Ellenőrzés.** Egyetlen beállításon változtassunk, majd ugyanabban a helyzetben ismételjük meg a próbát. Így megfigyelhető, melyik lépés segített.

| Jelenség | Elsőként vizsgálandó különbség |
| --- | --- |
| Egy oldal csak privát ablakban működik | A normál profil tárolt adatai, bejelentkezése és aktív bővítményei. |
| A címsorban más a kereső, mint az új lapon | A címsor keresője és az új lap saját keresőmezője. |
| A portál látszik, a videó helye üres | A külső lejátszó elérhetősége és a webhelyre vonatkozó korlátozások. |
| Egy letöltés eltűnt a listából | A beállított letöltési könyvtár és a lemezen lévő fájl. |
| A nagyítás csak egyetlen oldalon hibás | A webhelyhez mentett egyedi nagyítás. |
| Egy beállítás zárolt | Az aktuális profil és az intézményi házirend. |

Ha a fenti ellenőrzések után sem világos, hogy maga a dokumentum, egy kép vagy egy programrészlet hiányzik, a böngésző fejlesztői eszközeivel már az egyes hálózati kérések és a futás közbeni hibák is megvizsgálhatók. Ezzel foglalkozik a következő fejezet.

[III.5. Képek digitalizálása](19-kepek.md) · [Tartalomjegyzék](jegyzet.md) · [IV.2. Chrome DevTools](21-devtools.md)
