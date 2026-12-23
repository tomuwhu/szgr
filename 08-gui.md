# II.3. Grafikus felhasználói felületek és a számítógép kezelése

### II.3.1. Egy feladat hat környezetben

Megérkezik a kirándulás új menetrendje. A letöltött PDF-ből ki kell keresni az indulás idejét, átírni a jegyzetet, és elhelyezni a dokumentum egy másolatát a Tanóra mappában. A feladat közben legalább két alkalmazást használunk. Miből látjuk, melyik fogadja éppen a gépelést? Hol keressük a letöltést? Honnan tudjuk, hogy a másolat valóban elkészült?

A **grafikus felhasználói felület** (graphical user interface, GUI) látható és kezelhető elemekkel teszi elérhetővé a programok műveleteit. Az ikon egy objektumot vagy műveletet jelölhet, a gomb parancsot indít, a kapcsoló beállítást módosít. A kijelölés azt mutatja, mire vonatkozhat a következő művelet.

| Környezet | Hol kezdjük a keresést? | Fájlkezelő |
|---|---|---|
| Windows 11 | Start menü, keresés | Fájlkezelő |
| Linux, KDE Plasma | Alkalmazásindító, KRunner | Dolphin |
| Linux, GNOME | Tevékenységek áttekintése | Fájlok, más néven Nautilus |
| macOS | Spotlight, Dock | Finder |
| Android | Kezdőképernyő, alkalmazáslista | például Files by Google |
| iOS | Főképernyő, keresés, Appkönyvtár | Fájlok |

A KDE Plasma és a GNOME két külön asztali környezet. Ugyanazon Linux-disztribúcióhoz mindkettő elérhető lehet. A menük neve, a billentyűkiosztás és a gesztusok változhatnak a verzióval és a személyes beállításokkal.

[Interaktív műhely](08-labor.html) · [Előző fejezet](07-kernel.md) · [Tartalomjegyzék](jegyzet.md)

### II.3.2. Mi történik egy kattintáskor?

A [II.2. fejezet](07-kernel.md) a kernelhez érkező kéréseket követte. Most az ellenkező irányból indulunk. A felhasználó egy látható gombra kattint, végül megváltozik a képernyő.

1. Az egér elmozdulást és gombnyomást jelez. Az eszközkezelő réteg továbbítja a bemeneti adatokat.
2. Az ablakrendszer a mutató helyzete, az ablakok sorrendje és az esetleges különleges egérkezelés alapján kiválasztja a címzettet.
3. Az alkalmazás eseménykezelője megállapítja, hogy melyik vezérlőelemet érintette a művelet.
4. A program módosítja a saját állapotát. Mentéskor fájlműveletet is kezdeményezhet.
5. Az alkalmazás frissíti a felületét. Egy kompozitor a különböző ablakok képtartalmából összeállíthatja a következő megjelenítendő képet.

**Mutató és fókusz.** Mozgasd az egeret a másik szövegmező fölé kattintás nélkül. A szokásos kattintásos fókuszmodellben a billentyűleütéseket továbbra is az előző mező kapja. A mutató helye és a gépelés célpontja eltérhet.

**Billentyűzetes kezelés.** A Tab általában a következő, a Shift + Tab az előző elérhető vezérlőre viszi a fókuszt. A szóköz gyakran kapcsolót vagy jelölőnégyzetet működtet. Az Enter sok párbeszédablakban az alapértelmezett műveletet indítja. Az Esc rendszerint megszakít egy folyamatban lévő választást.

**Próba.** A [műhelyben](08-labor.html#focus) járd be a vezérlőket Tab segítségével. A narancssárga körvonal a böngésző billentyűzetfókusza. A sárga ablakkeret a modellben aktív dokumentumot jelöli. Figyeld meg a különbséget, amikor egy eszköztárgombra lépsz.

### II.3.3. Ablak, dokumentum, alkalmazás és munkaterület

A dokumentum az adat, az alkalmazás az azt kezelő program, az ablak pedig az a felület, amelyen a programmal kapcsolatot tartunk. Egyetlen alkalmazás egyszerre több dokumentumot is mutathat lapokon vagy külön ablakokban.

![A műhely két ablaka. A bal oldali Jegyzet aktív, az Üzenet háttérben van.](08-desktop.png)

| Művelet | Mit várhatunk a modellben? |
|---|---|
| Ablakváltás | Másik dokumentum kapja a fókuszt. |
| Kis méret | Az ablak eltűnik a munkaterületről, a szerkesztett adat megmarad. |
| Mentés | A módosított adat lesz a visszanyitható változat. |
| Bezárás | Mentetlen módosítás esetén dönteni kell a tartalomról. |

A **virtuális asztal** vagy munkaterület az ablakok csoportosítását segíti. A tanórához tartozó ablakokat elkülöníthetjük a levelezéstől. A másik munkaterületen maradt zenelejátszó tovább működhet. A munkaterületek között nincs automatikus biztonsági elkülönítés.

**2. kísérlet.** A [mintafelületen](08-labor.html#focus) írd át a 07:45-öt 07:50-re. Kicsinyítsd le az ablakot, majd az alsó gombbal állítsd vissza. Ezután zárd be és vesd el a változtatást. Újranyitva ismét 07:45 látható. Ismételd meg mentéssel is.

A labor mentése csak a megnyitott böngészőlap memóriájában él. Valódi alkalmazásban automatikus mentés és verziókövetés is működhet.

### II.3.4. Windows 11 – a tálcától az ablakrögzítésig

A Start menüből alkalmazásokat indíthatunk és kereshetünk. A tálcán rögzített ikon akkor is megmaradhat, ha egyetlen hozzá tartozó ablak sincs nyitva. Egy ikon mögött több ablak is lehet. A mutatót az ikon fölé mozgatva megnézhetjük az elérhető előnézeteket.

**Gyakorlat két ablakkal**

1. Nyomd meg a Win + E billentyűket. A Fájlkezelőben keresd meg a Letöltések mappát. Nyiss meg egy gyakorló PDF-et.
2. A Win + S után írd be a Jegyzettömb nevét, és indítsd el. Új dokumentumba dolgozz.
3. A Jegyzettömb aktív ablakán használd a Win + jobbra nyilat. Ha a rendszer felajánlja a többi ablakot, válaszd a PDF-et a másik oldalra.
4. Írd át az időpontot a jegyzetbe, majd a Ctrl + S után ellenőrizd a célmappát és a fájlnevet.

| Gyorsbillentyű | Mire használható? |
|---|---|
| Alt + Tab | váltás a megnyitott ablakok között |
| Win + Tab | a Feladatnézet és az asztalok áttekintése |
| Win + Z | az elérhető ablakelrendezések megjelenítése |
| Win + D | az asztal megjelenítése, majd visszatérés |
| Win + L | a munkamenet zárolása |

**Ha az ablak eltűnt.** Először nézd meg az Alt + Tab listát, utána a Feladatnézetben a többi asztalt. Ha egy korábban csatlakoztatott külső kijelzőn maradt, az aktív ablakot a Win + Shift + balra vagy jobbra nyíllal másik monitorra mozgathatod, ha több kijelző elérhető.

[Microsoft – Billentyűparancsok a Windowsban](https://support.microsoft.com/hu-hu/accessibility/windows/keyboard-shortcuts-in-windows)

### II.3.5. Linux – KDE Plasma és Dolphin

A **Plasma** a KDE közösség asztali környezete. A panelen elérhető lehet az alkalmazásindító, a feladatkezelő és a rendszertálca. A panelek helye és tartalma testreszabható, ezért két gépen ugyanaz a Plasma eltérően nézhet ki.

A **KRunner** egy gyors kereső- és parancsfelület. Alapbeállításban az Alt + Szóköz vagy Alt + F2 nyitja meg. Írd be a `dolphin` nevet, és a találatok közül indítsd el a fájlkezelőt. A telepített bővítményektől függően a KRunner számítási és egyéb találatokat is adhat.

**Gyakorlat osztott nézetben**

1. A Dolphin oldalpaneljén nyisd meg a Letöltések mappát.
2. Nyomd meg az F3 billentyűt. Az ablakon belül két fájlnézet látható.
3. Az egyik oldalon maradjon a Letöltések, a másikon nyisd meg a saját Dokumentumok mappádon belül létrehozott Tanóra mappát.
4. Jelöld ki a gyakorlófájlt a forrásoldalon, majd Ctrl + C. Kattints a céloldal üres területére, és nyomd meg a Ctrl + V billentyűket.
5. Ellenőrizd mindkét oldalon a fájl nevét és méretét. Az F3 ismételt használatával megszüntetheted az osztást.

**Mi a különbség?** A Dolphin osztott nézetében két mappát kezel egy alkalmazásablak. Az asztali ablakrögzítés ezzel szemben két önálló ablakot rendezhet egymás mellé. Ha a jegyzetet és a PDF-et akarod egyszerre látni, az utóbbi megoldás célszerű.

A Plasma ablakváltója általában Alt + Tab kombinációval érhető el. Az egyszeres vagy dupla kattintásos megnyitás beállítástól függhet.

[KDE – KRunner](https://docs.kde.org/stable_kf6/en/plasma-desktop/plasma-desktop/krunner.html) · [Dolphin – parancsok és gyorsbillentyűk](https://docs.kde.org/stable_kf6/en/dolphin/dolphin/command-reference.html)

### II.3.6. Linux – GNOME, áttekintés és munkaterületek

A GNOME felületén a **Tevékenységek áttekintése** közös kiindulópont az ablakok, alkalmazások és munkaterületek eléréséhez. Nyomd meg a Super billentyűt. Ez sok PC-billentyűzeten a Windows-emblémás gomb. Az áttekintésben rögtön gépelhetsz a kereséshez.

A GNOME Fájlok alkalmazását Nautilus néven is megtalálhatod. A mappák és fájlok kezeléséhez használható az oldalsáv, a helyi menü, valamint a Ctrl + C, Ctrl + X és Ctrl + V. A Ctrl + L segítségével közvetlenül is megadhatsz egy elérési utat.

| Alapértelmezett kombináció | Feladat |
|---|---|
| Super | áttekintés megnyitása vagy elhagyása |
| Super + Tab | váltás az alkalmazások között |
| Super + Page Up / Page Down | másik munkaterület kiválasztása |
| Shift + Super + Page Up / Page Down | az aktív ablak áthelyezése másik munkaterületre |

**Gyakorlat.** Nyiss meg egy PDF-et és egy szövegszerkesztőt. Az áttekintésben húzd át a PDF ablakát egy másik munkaterületre. Térj vissza a szerkesztőhöz, majd keresd meg újra a PDF-et. A dokumentum végig nyitva maradt.

**Mikor kényelmesebb az egyetlen munkaterület?** Ha egy hosszú azonosítót kell karakterenként ellenőrizned a PDF és a jegyzet között, az egymás mellé rendezett ablakokkal kevesebbszer kell váltanod. Külön munkaterület akkor segíthet, ha két feladatcsoportot szeretnél elkülöníteni.

Egyes disztribúciók saját dokkolót, bővítményeket és módosított gyorsbillentyűket adnak a GNOME-hoz. Eltérés esetén a billentyűzet beállításaiban ellenőrizd a hozzárendeléseket.

[GNOME – gyorsbillentyűk](https://help.gnome.org/gnome-help/shell-keyboard-shortcuts) · [Fájlok másolása és mozgatása](https://help.gnome.org/gnome-help/files-copy.html)

### II.3.7. macOS – Finder, Dock és alkalmazásmenü

A képernyő tetején lévő menüsor az aktív alkalmazáshoz igazodik. Ha a Finderből átváltasz egy szövegszerkesztőbe, megváltozik az alkalmazás neve és a választható menüpontok köre. A Dockból elindíthatod vagy előtérbe hozhatod az alkalmazásokat.

**Próba.** A Command + Szóköz segítségével nyisd meg a Spotlight keresőt, majd keress rá a Szövegszerkesztőre (TextEdit). Nyiss egy új dokumentumot. Ezután a Finderben keresd ki a letöltött PDF-et. A Command + Tab alkalmazások között vált. Ha egy alkalmazásnak több ablaka van, a megfelelő ablakot az Ablak menüből is kiválaszthatod.

| Művelet | Billentyű | Mit figyelj meg? |
|---|---|---|
| Másolás | ⌘ + C | A kijelölt tartalom kerül a vágólapra. |
| Beillesztés | ⌘ + V | A cél az aktív mező vagy mappa. |
| Ablak kicsinyítése | ⌘ + M | Az ablak a Dockba kerülhet. |
| Aktuális ablak vagy lap bezárása | ⌘ + W | Az alkalmazás tovább futhat. |
| Kilépés az alkalmazásból | ⌘ + Q | A program a többi dokumentum mentését is kérheti. |

**Fájl áthelyezése a Finderben.** Jelöld ki a fájlt, majd ⌘ + C. A célmappában az Option + ⌘ + V a másolt elemet az eredeti helyéről ide mozgatja. Ha másolatot szeretnél, használd a sima ⌘ + V kombinációt.

A Mission Control a megnyitott ablakok és az asztali munkaterületek, a Spaces áttekintésében segít. Az alkalmazásváltó és az ablakok áttekintése eltérő feladatot old meg.

[Apple – A Mac billentyűparancsai](https://support.apple.com/hu-hu/102650)

### II.3.8. Android – gesztusok és háromgombos navigáció

Androidon a gyártó saját kezdőképernyőt, beállítási menüt és fájlkezelőt is adhat a rendszerhez. Először nézd meg, hogy a készüléken megjelenik-e a három navigációs gomb. A táblázat a két gyakori kezelési módot hasonlítja össze.

| Cél | Gesztusvezérlés | Háromgombos mód |
|---|---|---|
| Vissza | húzás a bal vagy jobb szélről befelé | Vissza gomb |
| Kezdőképernyő | húzás alulról felfelé | Kezdőképernyő gomb |
| Alkalmazásváltó | alulról felhúzás, megtartás, majd elengedés | Áttekintés gomb |

**A mozdulat hossza is számít.** Egy gyors felfelé húzás a kezdőképernyőre vihet. Ha ugyanonnan indulsz, de megállsz és megtartod az ujjadat, az alkalmazásváltót kapod. Az alkalmazás kártyájára koppintva visszatérhetsz hozzá.

**Menetrend másolása Files by Google alkalmazással**

1. Nyisd meg a fájlkezelőt, és keresd meg a PDF-et a letöltések között.
2. A fájl melletti menüben válaszd a másolási műveletet. Több fájlnál hosszan érintve kezdheted a kijelölést.
3. Válaszd a belső tárhelyet és a Tanóra mappát, vagy hozz létre új mappát. Erősítsd meg a másolást.
4. Nyisd meg a célt, majd ellenőrizd az eredeti helyet is.

A **Megosztás** menüvel a fájlt átadhatod más alkalmazásnak. A célalkalmazás ezután maga dönti el, hogyan kezeli a kapott tartalmat. Tanórai gyakorlathoz elég megvizsgálni a választható lehetőségeket, majd visszalépni.

[Google – Android-navigáció](https://support.google.com/android/answer/9079644?hl=hu) · [Files by Google – másolás új mappába](https://support.google.com/files/answer/9808835?hl=hu)

### II.3.9. iOS – Főképernyő, appváltó és Fájlok

Az iPhone Főképernyőjén egy alkalmazás ikonjára koppintva indíthatod el az appot. Ha nem látod az ikont, húzd lefelé az ujjadat a Főképernyő közepéről, majd írd be az alkalmazás nevét. Az Appkönyvtárban is kereshetsz.

| Feladat | Face ID-s iPhone | Főgombos iPhone |
|---|---|---|
| Főképernyő | alulról felfelé húzás | Főgomb egyszer |
| Appváltó | alulról a képernyő közepéig húzás, rövid megállás | Főgomb kétszer |

**Gyakorlat.** Nyiss meg egy PDF-et a Fájlokban, majd indítsd el a Jegyzeteket. Írd fel az indulás idejét. Nyisd meg az appváltót, és koppints a PDF előnézetére az ellenőrzéshez. A kártya felfelé söprése bezárási művelet, így egyszerű váltáshoz a kártyára koppints.

**Hol van a dokumentum?** A Fájlok alkalmazás Böngészés nézetében vizsgáld meg a helyeket. A saját iPhone-on tárolt fájlok, az iCloud Drive és más engedélyezett szolgáltatások külön helyen jelenhetnek meg. A Letöltések mappa helye a böngésző beállításától is függhet.

A böngészőben megjelenő dokumentumnál a megosztási lehetőségek közül választható lehet a Mentés a Fájlokba. A célhely kiválasztása után nyisd meg a dokumentumot a Fájlokból is. Egy interneten megtekintett PDF puszta megnyitása még nem igazolja, hogy a kívánt mappába mentetted.

**Visszalépés.** Az alkalmazás navigációs sávján keresd a visszalépés jelét. Számos nézetben a bal szélről indított húzás is működik. Ennek elérhetősége az alkalmazástól függ.

[Apple – keresés](https://support.apple.com/hu-hu/120630) · [Appváltás](https://support.apple.com/hu-hu/118408) · [Fájlok keresése](https://support.apple.com/hu-hu/102570)

### II.3.10. Másolás, áthelyezés és a vágólap

A fájlon végzett műveletet három kérdéssel lehet pontosan megadni. Melyik objektumot jelöltem ki? Mit szeretnék vele tenni? Melyik mappában kell megjelennie az eredménynek?

![A laborban a menetrend másolásra előkészítve, a Tanóra célmappa kijelölve.](08-cabinet.png)

**3. kísérlet.** A [mappaszimulátorban](08-labor.html#files) jelöld ki a `menetrend.pdf` fájlt, válaszd a Másolást, kattints a Tanóra mappanévre, majd a Beillesztésre. A `foto.jpg` fájllal ismételd meg a lépéseket, de most Kivágást válassz.

| Állapot | Letöltések | Tanóra |
|---|---|---|
| Kezdetben | PDF és fotó | üres |
| Másolás után | PDF és fotó | PDF |
| Áthelyezés után | PDF | PDF és fotó |

**Ellenpróba.** Kattints egyszer a Visszavonásra. A fotó visszakerül, a PDF másolata megmarad. A labor sikeres beillesztés után kiüríti saját vágólapját. Egy valódi fájlkezelő ismételt beillesztést is megengedhet.

**Mi történik egérrel húzáskor?** A húzás alapértelmezett eredményét befolyásolhatja a forrás, a cél, a lenyomott módosítóbillentyű és a fájlkezelő. A visszajelzést még az elengedés előtt olvasd el. Gyakorláskor könnyebb ellenőrizni az eredményt, ha kifejezetten kiválasztod a kívánt műveletet.

### II.3.11. Olvashatóság és akadálymentes kezelés

Azonos képernyőfelbontás mellett az egyik felhasználó nagyobb betűket igényelhet, a másik billentyűzettel vagy képernyőolvasóval tájékozódik. Az első lépés annak eldöntése, hogy a szöveg mérete, a háttértől való elkülönülése vagy a művelet elérhetősége okoz nehézséget.

![Minta a kontrasztlaborból. A késést szám és szöveg is jelöli.](08-sample.png)

**4. kísérlet.** Az [olvashatósági laborban](08-labor.html#vision) állíts be fehér hátteret és 180-as szürkeértéket. Növeld a betűméretet 14-ről 32 képpontra. A szöveg nagyobb lett, a kontrasztarány változatlan. Ezután nyomd meg a Maximális kontraszt gombot.

A kontrasztarány képletében $L_1$ a világosabb és $L_2$ a sötétebb szín relatív fénysűrűsége. Ezeket a színcsatornákból számítjuk.

$$C=\frac{L_1+0{,}05}{L_2+0{,}05}.$$

Azonos színeknél az arány 1:1, fekete és fehér között 21:1. A webes WCAG 2.2 AA szintjén a normál szövegre általában legalább 4,5:1 az elvárás. A teljes hozzáférhetőséget ez az egy mérőszám nem igazolja.

**Kezelési próba.** A késést szín mellett szöveg is jelölje. Ellenőrizd, hogy nagyításkor megmarad-e a teljes időpont, és Tab használatakor látszik-e a fókusz. Képernyőolvasóval a vezérlők neve is fontos. Egy önmagában álló „+” helyett a „Betűméret növelése” egyértelműen megnevezi a hatást.

[W3C – a minimális kontraszt követelménye](https://www.w3.org/WAI/WCAG22/Understanding/contrast-minimum.html)

### II.3.12. Összefoglaló gyakorlat – a kirándulás dokumentumai

Az indulás 07:45-ről 07:50-re változott. A feladat egy módosított jegyzet és a menetrend eredeti példányát megőrző mappaszerkezet elkészítése. A munkához használj gyakorlóadatokat. Ha nincs kéznél mind a hat rendszer, az [első kísérlettel](08-labor.html#quiz) hasonlítsd össze az eltérő kezelési módokat.

| Feladat | Ellenőrizhető eredmény |
|---|---|
| Keresd meg a dokumentumot. | Meg tudod nevezni a fájlkezelőt és a tárolási helyet. |
| Válts át a jegyzetre. | A megfelelő dokumentumban van a szövegkurzor. |
| Módosítsd az időpontot. | Újranyitva is 07:50 olvasható. |
| Készíts másolatot a PDF-ről. | A forrás és a cél külön is megnyitható. |
| Ellenőrizd az olvashatóságot. | Nagyítva is látható a járat, az időpont és a helyszín. |

**Hibakeresés 1.** A másolatnak csak egyetlen példányát találod. Először nézd meg a két mappa teljes helyét. Egy keresési találat vagy a legutóbbi fájlok listája ugyanarra az objektumra is mutathat. Ellenőrizd, hogy a két nézet valóban különböző mappát mutat-e.

**Hibakeresés 2.** Az appváltóban látszik egy dokumentum képe, de megnyitás után újratöltődik. A kártya korábbi képernyőképet is mutathat. A rendszer időközben felszabadíthatta az alkalmazás memóriáját. A mentett adat ellenőrzésére nyisd meg ismét a tényleges dokumentumot.

**Kapcsolat a II.4. fejezettel.** A grafikus fájlkezelő két különböző mappában azonos fájlnevet is megjeleníthet. Hogyan különbözteti meg ezeket a rendszer? Ehhez a meghajtók, csatolási pontok, könyvtárak és elérési utak kapcsolatát kell megismernünk.

[Interaktív műhely](08-labor.html) · [II.4. Fájlrendszerek, partíciók és könyvtárstruktúrák](09-fajlrendszerek.md) · [Tartalomjegyzék](jegyzet.md)
