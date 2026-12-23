# II. Operációs rendszerek

## II.1. Az operációs rendszerek alapfogalmai, feladatai, története és típusai

### II.1.1. Ki menti el a jegyzetet?

A számítógépen egyszerre fut egy szövegszerkesztő, egy zenelejátszó és egy böngésző. Megnyomjuk a mentés gombját. A zene folytatódik, a böngésző adatokat fogad, a dokumentum pedig később újra megnyitható. Ki dönti el, hogy melyik program mikor számolhat, és hová kerülnek a dokumentum bájtjai?

Az **operációs rendszer** (operating system, OS) az a rendszerszoftver, amely kezeli a számítógép erőforrásait, szolgáltatásokat biztosít a programok végrehajtásához, és érvényesíti a hozzáférés szabályait.

| A felhasználó szándéka | Az alkalmazás feladata | A rendszer feladata |
|---|---|---|
| Mentés | A dokumentum bájtjainak előállítása | Fájl elérése, írás megszervezése |
| Zenehallgatás | Hangminták előállítása | Processzoridő és hangkimenet biztosítása |
| Weboldal megnyitása | A tartalom értelmezése | Hálózati adatátvitel támogatása |

Az operációs rendszer **absztrakciókat** kínál. A szerkesztő fájlnévvel és bájtokkal dolgozhat akkor is, ha az egyik gépben SSD van, a másikon pedig hálózati tárhelyet választottunk.

A fejezet első felében egy bekapcsolástól a mentésig követjük a gép működését. Utána történeti példákon vizsgáljuk meg, miért születtek különböző megoldások ugyanazokra a feladatokra.

[Interaktív labor – négy kísérlet](06-labor.html) · [Előző fejezet](05-fuggvenyek.md) · [Tartalomjegyzék](jegyzet.md)

### II.1.2. Mi tartozik az operációs rendszerhez?

A rendszer határát kétféleképpen szokás megvonni. Szűk értelemben a **rendszermagot**, vagyis a kernelt vizsgáljuk. Tágabban a rendszerhez tartozó szolgáltatásokat, segédprogramokat és kezelőfelületeket is ideértjük.

| Réteg | Mit végez a dokumentum mentésekor? |
|---|---|
| Alkalmazás | A szöveget karakterkódolás szerint bájtokká alakítja. |
| Könyvtár, programozási felület | A fájlműveletet a rendszer számára érthető hívásokra bontja. |
| Rendszermag | Ellenőrzi a kérést, kezeli a fájlt és a memóriát. |
| Illesztőprogram | Az adott eszköz vagy vezérlő nyelvére fordítja a műveletet. |
| Hardver | Végrehajtja az adatátvitelt. |

Ez egyszerűsített útvonal. A gyorsítótár egy kérést helyben is kiszolgálhat, egyes illesztőprogramok pedig külön folyamatban működhetnek.

**Felhasználói mód és kernelmód.** A processzor védelmi lehetőségei korlátozzák az alkalmazások közvetlen hozzáférését. Egy program például rendszerhívással kérhet fájlműveletet. A rendszer ellenőrzött belépési ponton veszi át a vezérlést, majd eredményt vagy hibát ad vissza.

A bejelentkezett felhasználó jogosultsága és a processzor végrehajtási módja külön fogalom. Rendszergazdaként elindított szövegszerkesztő is felhasználói módban futtathatja a saját kódját.

**Gondolatkísérlet.** Ha összeomlik a grafikus fájlkezelő, folytatódhat-e egy háttérben futó letöltés? Igen, amennyiben a letöltést másik, tőle független folyamat végzi, és a szükséges szolgáltatások tovább működnek.

[Microsoft – felhasználói mód és kernelmód](https://learn.microsoft.com/en-us/windows-hardware/drivers/gettingstarted/user-mode-and-kernel-mode)

### II.1.3. A bekapcsolástól az első alkalmazásig

A processzor indulásakor még nincs működő fájlkezelő, amelyből elindíthatnánk az operációs rendszert. A kezdeti lépéseket a gép állandó tárában elérhető alapszoftver, a firmware végzi. Kövessünk egy tipikus UEFI-alapú személyi számítógépet.

1. **Firmware.** Előkészíti az induláshoz szükséges hardvert, és a beállított sorrend alapján indítási lehetőséget választ.
2. **Betöltő.** Az indítóprogram betölti a rendszermagot és a korai induláshoz szükséges kiegészítő adatokat. Egyes rendszereken a firmware közvetlenül indíthat megfelelően előkészített kernelt.
3. **Rendszermag.** Beállítja a memóriakezelést, az ütemezést, a megszakításkezelést és a szükséges eszközöket.
4. **Rendszerszolgáltatások.** Elindulnak a háttérfolyamatok, például a hálózatot vagy a bejelentkezést kezelő szolgáltatások.
5. **Munkamenet.** A sikeres azonosítás után megjelenhet az asztal vagy a parancsértelmező. Egy kiszolgálón helyi bejelentkezés nélkül is működhet a webszolgáltatás.

**Három különböző hibahelyzet**

| Megfigyelés | Elsőként vizsgálandó terület |
|---|---|
| A firmware nem talál indítható bejegyzést. | Indítási sorrend, háttértár, betöltő |
| A kernel elindul, de nem éri el a rendszerfájlokat. | Tárolóillesztő, fájlrendszer, csatolás |
| A bejelentkezés sikeres, az asztal nem jelenik meg. | Felhasználói munkamenet, grafikus szolgáltatás |

Egy tünet több okból is kialakulhat. Hasznosabb kérdés, hogy **melyik volt az utolsó biztosan működő lépés**, mint hogy melyik alkatrészt cseréljük ki először.

### II.1.4. Program, folyamat és végrehajtási szál

A háttértáron lévő program utasítások és adatok leírása. Indításkor a rendszer végrehajtási környezetet hoz létre. A **folyamat** rendelkezik többek között címtérrel, megnyitott erőforrásokra mutató hivatkozásokkal és biztonsági környezettel.

A **szál** egy végrehajtási út a folyamaton belül. Saját utasításszámlálója, regiszterállapota és verme van. Egy folyamat szálai általában közösen használják a címtér jelentős részét. Emiatt gyorsan megoszthatnak adatokat, de egy hibás módosítás a többi szálat is érintheti.

Egy szerkesztő egyik szála fogadhatja a billentyűleütéseket, miközben egy másik ellenőrzi a helyesírást. Ha a fő szál hosszú időre blokkolódik, az ablak akkor is válaszképtelennek látszhat, amikor a processzor nincs teljesen kihasználva.

| Állapot | Mi történik? | Hogyan lép tovább? |
|---|---|---|
| Futásra kész | Tudna dolgozni, magra vár. | Az ütemező kiválasztja. |
| Fut | Egy mag az utasításait végzi. | Várakozik, lejár az időszelete vagy befejeződik. |
| Várakozik | Egy szükséges esemény még hiányzik. | Az esemény után ismét kész lehet. |
| Befejeződött | A végrehajtás véget ért. | A rendszer felszabadítja az erőforrásokat. |

**Miért nem azonos az ablak és a folyamat?** Egyetlen folyamat több ablakot kezelhet. Egy böngészőablak mögött ugyanakkor több folyamat is dolgozhat. Az ablakok számából ezért nem számolható ki a futó folyamatok száma.

### II.1.5. Processzoridő és az eszközre várakozás

Egyetlen processzormagon két munka indul. A két időegységig számol, négy egységig adatot olvas, majd még egy egységig számol. B négy egységnyi számítást kér. Az olvasást az eszköz a processzorral párhuzamosan tudja végezni.

| Időszak | A teljes befejezésére várunk | Várakozás közben B is futhat |
|---|---|---|
| 0–2 | A számol | A számol |
| 2–6 | A olvas, a CPU tétlen | A olvas, B számol |
| 6–7 | A befejeződik | A befejeződik |
| 7–11 | B számol | már mindkét munka kész |

Mindkét esetben hét egység a hasznos processzormunka. A CPU-kihasználtság a hasznos számítási idő és a teljes megfigyelt idő hányadosa ebben az egyszerű modellben.

$$U_1=\frac{7}{11}\approx63{,}6\%,\qquad U_2=\frac{7}{7}=100\%.$$

A két munka befejezéséhez szükséges idő csökkent. A saját befejezési ideje továbbra is hét egység. B viszont már a hatodik időpontban elkészült a tizenegyedik helyett.

**1. kísérlet.** A [laborban](06-labor.html#cpu) futtasd le mindkét szabályt négyegységnyi olvasással. Ezután növeld az olvasási időt hatra. B csak négy egységet tud kitölteni, így két egység üresjárat marad. A teljes idő kilenc, a kihasználtság $7/9\approx77{,}8\%$.

A valódi **környezetváltás** időbe kerül. A rendszernek mentenie kell a félretett szál állapotát és visszaállítania a következőét. A labor ezt a költséget nullának veszi.

### II.1.6. Memória mint elkülönített munkaterület

Két program egyaránt a 6-os címet szeretné olvasni. Hogyan lehet ott két különböző adat? A folyamat által látott virtuális címhez a rendszer és a hardver együtt rendeli hozzá a fizikai memória megfelelő helyét.

A példában egy lap négy bájtos, a virtuális címtér 16 bájt. A memória azonos méretű fizikai darabjait lapkereteknek nevezzük. A laphoz tartozó keretszámot az adott folyamat laptáblája adja meg.

| Virtuális lap | Címtartomány | A kerete | B kerete |
|---:|---|---:|---:|
| 0 | 0–3 | 3 | 1 |
| 1 | 4–7 | 4 | 2 |
| 2 | 8–11 | 0 | 5 |
| 3 | 12–15 | nincs | nincs |

A 6-os címnél az egész hányados $\lfloor6/4\rfloor=1$, a maradék $6\bmod4=2$. Az 1. lapot keressük, azon belül a 2. eltolást. A lap elejétől számított eltolás változatlan marad.

$$p_A=4\cdot4+2=18,\qquad p_B=2\cdot4+2=10.$$

**2. kísérlet.** A [memórialaborban](06-labor.html#ram) válts a két folyamat között. Ezután kapcsold be a közös lapot. Mindkét folyamat a 18-as fizikai címhez jut. A közös területhez a két folyamat eltérő hozzáférési jogot is kaphatna.

**Mi történik a 14-es címen?** A modellben a 3. lap érvénytelen, ezért hibát jelzünk. Valódi rendszerben egy pillanatnyilag hiányzó lap érvényes tartományba is eshet. A rendszer ilyenkor megkísérelheti előkészíteni a lapot, majd folytathatja a megszakított utasítást.

### II.1.7. Fájlok, eszközök és a mentés útja

A **fájlrendszer** a tartósan tárolt adatokat elnevezhető objektumokba szervezi. A név és a könyvtárbeli hely mellett méretet, időadatokat és hozzáférési információkat is kezel. Egy megnyitott fájlra az alkalmazás hivatkozással, például fájlleíróval hivatkozhat.

1. A szerkesztő mentést kér egy elérési útvonalra.
2. A rendszer feloldja a könyvtárneveket és ellenőrzi a jogosultságot.
3. A bájtok a rendszer írási gyorsítótárába kerülhetnek.
4. A tárolóhoz tartozó illesztőprogram megszervezi az adatátvitelt.
5. Az eszköz jelezheti a művelet befejezését, a rendszer pedig értesítheti a várakozó folyamatot.

**Miért nem ugyanaz a sikeres írás és a tartós mentés?** Az írási kérés sikeres visszatérése jelentheti azt is, hogy a rendszer átvette az adatot. A háttértárra kerülés később történhet. A tartósságot igénylő alkalmazások külön szinkronizálási műveleteket használhatnak.

| Mechanizmus | Feladat | Példa |
|---|---|---|
| Puffer | Eltérő ütemű termelő és fogyasztó összekötése | A hangkártya a következő mintákat olvassa. |
| Gyorsítótár | Újbóli elérés gyorsítása | Egy fájl második olvasása RAM-ból történik. |
| Várólista | Kérések sorrendjének kezelése | Két nyomtatási feladat egymás után készül el. |

Egy megszakítás jelezheti, hogy az eszköz figyelmet kér. Nagyobb adatblokk átvitelénél a közvetlen memória-hozzáférés (DMA) lehetővé teszi az adatmozgatást anélkül, hogy a processzor minden bájtot külön másolna. A művelet előkészítése és ellenőrzése továbbra is feladatot ad a rendszernek.

### II.1.8. Felhasználók, jogosultságok és védelem

Egy iskolai gépen Anna szerkeszti a menetrendet, Béla ellenőrzi, Csilla pedig egy másik osztály tanulója. Anna és Béla ugyanazon a számítógépen is eltérő műveletekre kaphat engedélyt.

**Azonosításkor** a felhasználó közli, hogy kinek a nevében jár el. **Hitelesítéskor** ezt igazolja, például egy hozzá kötött hitelesítő eszközzel. **Engedélyezéskor** a rendszer a konkrét erőforrásra és műveletre vonatkozó szabályokat értékeli.

Egy hagyományos Unix-fájlnál a tulajdonos, a csoport és a többiek külön jogosultsági hármast kapnak. Az olvasás (r) értéke 4, az írásé (w) 2, a végrehajtásé (x) 1.

| Osztály | r | w | x | Összeg |
|---|---:|---:|---:|---:|
| Tulajdonos | 1 | 1 | 0 | 6 |
| Csoport | 1 | 0 | 0 | 4 |
| Egyéb | 0 | 0 | 0 | 0 |

A `640` három nyolcas számrendszerbeli számjegy. Anna írhatja és olvashatja a fájlt, Béla csak olvashatja, Csilla egyik műveletet sem végezheti el. A végrehajtási engedély önmagában még nem tesz egy szöveges adatfájlt futtatható programmá.

**3. kísérlet.** A [jogosultsági laborban](06-labor.html#file) engedélyezd a csoport írását. A kód `660` lesz. Ezután vedd el a tulajdonos írási jogát, és jelöld Annát csoporttagnak is. A `460` beállításnál Anna tulajdonosként továbbra sem írhat. A modellben a rá illeszkedő tulajdonosi sor dönt.

A labor egy meglévő fájl műveleteit vizsgálja. Fájl törlésénél vagy átnevezésénél a szülőkönyvtár jogosultságai is meghatározók.

### II.1.9. Az operátortól az időosztásig

A korai számítógépeken a feladatok közötti előkészítés jelentős gépidőt kötött le. A következő program betöltése, az adatok előkészítése és az eredmény átvétele emberi munkát igényelt. A drága gép közben várakozhatott.

**Kötegelt feldolgozás.** Az operátor a hasonló munkákat csoportosította. Egy vezérlőprogram a soron következő munkát az előző befejezése után indíthatta. Ha húsz feladat között tizenkilenc alkalommal két perc kézi előkészítésre volt szükség, az összesen 38 percet jelentett. Tíz másodperces automatikus váltással ez 190 másodpercre csökkenne. Ez szemléltető számítás.

**Multiprogramozás.** Több munka kerülhetett egyszerre a főmemóriába. Amikor az egyik adatátvitelre várt, a processzor másik munkát választhatott. Ehhez már védeni kellett a programok memóriáját és nyilván kellett tartani az állapotukat.

**Időosztás.** Az interaktív termináloknál új cél jelent meg. A felhasználó gyors választ szeretett volna kapni egy rövid parancsra akkor is, ha másvalaki hosszú számítást indított. A rendszer időnként félbeszakíthatta az éppen futó munkát, hogy másnak is jusson processzoridő.

| Mérföldkő | Miért érdekes? |
|---|---|
| 1961 · MIT CTSS | Több felhasználó osztozhatott egy nagy gépen, saját munkamenettel. |
| 1964 · IBM System/360 | A kompatibilis gépcsalád a különböző teljesítményű gépek közötti átjárhatóságot helyezte előtérbe. |

A System/360 gépcsalád megnevezése, az OS/360 a hozzá készült operációs rendszerek egyike. A hardver bejelentési éve és a rendszerszoftverek elkészülése külön esemény.

[CTSS és Multics története](https://www.multicians.org/b2.html) · [Az IBM System/360 története](https://www.ibm.com/history/system-360)

### II.1.10. A Unix öröksége és a személyi számítógép

A Bell Labs kutatói az 1969–1970 körüli első Unix-változatokban többfelhasználós, időosztásos környezetet építettek. A rendszer egyik maradandó ötlete a kis eszközök összekapcsolása. Egy program kimenete egy másik bemenetére irányítható.

```sh
printf 'B\nA\nB\n' | sort | uniq -c
```

Egy Unix-szerű parancsértelmezőben az első program három sort ír ki. A `sort` rendezi a sorokat, így a két B egymás mellé kerül. A `uniq -c` megszámolja az egymás után azonos sorokat. Az eredményben A egyszer, B kétszer szerepel. A csővezetéket a parancsértelmező az operációs rendszer szolgáltatásaival hozza létre.

**A személyi számítógép korszaka.** Az 1980-as évek elején az IBM PC és a DOS-alapú gépek sok felhasználóhoz vittek saját számítógépet. A korabeli személyi rendszerekben gyakran egyetlen előtérben futó feladat állt a középpontban. A grafikus környezetekben az ablakok, ikonok és mutatóeszközök a parancsok pontos szövegének ismerete nélkül is elérhetővé tettek műveleteket.

**1991 és a Linux.** Linus Torvalds közreadta a Linux kernel korai változatát. Egy használható disztribúció a kernelt programkönyvtárakkal, parancsértelmezővel, rendszereszközökkel, csomagkezeléssel és igény szerint grafikus környezettel egészíti ki.

**Gyakorlat.** Mi változik, ha kihagyjuk a `sort` lépést? A két B elkülönül, ezért három egyes darabszámot kapunk. A programok összekapcsolásánál a kimenet formátuma mellett a sorrend is számít.

[Ritchie és Thompson eredeti Unix-tanulmánya](https://www.bell-labs.com/usr/dmr/www/cacm.pdf) · [Szoftvertörténeti idővonal](https://www.computerhistory.org/timeline/software-languages/) · [Linux, 1991](https://www.computerhistory.org/timeline/1991/)

### II.1.11. Windows, Linux és macOS a gyakorlatban

Ugyanazt a feladatot három gépen is elvégezhetjük. Megkeressük a saját könyvtárunkat, felsoroljuk a tartalmát, majd megnézzük a futó folyamatokat. A rendszerek által megoldott alapfeladat hasonló, a használt eszközök és az adatok megjelenítése eltérhet.

| Feladat | Windows | Linux | macOS |
|---|---|---|---|
| Fájlok böngészése | Fájlkezelő | például GNOME Files vagy Dolphin | Finder |
| Folyamatok vizsgálata | Feladatkezelő | például Rendszerfigyelő vagy top | Tevékenységfigyelő |
| Parancsértelmező | PowerShell, cmd | például Bash | például zsh |
| Saját mappa példája | `C:\Users\Anna` | `/home/anna` | `/Users/anna` |

**Windows PowerShellben**

```powershell
Get-ChildItem -LiteralPath $HOME
Get-Process | Select-Object -First 5
```

**Linuxon vagy macOS-en, Bash vagy zsh alatt**

```sh
ls -a "$HOME"
ps -e | head -n 6
```

A PowerShell-példa öt folyamatobjektumot választ ki. A második példában a `head` hat szövegsort tart meg, amelyek közül az első rendszerint fejléc. Ezek a parancsok tájékozódásra szolgálnak. A folyamatok sorrendje és azonosítója gépenként és időben is eltérhet.

**Mi van a felület mögött?** A mai Windows rendszerek az NT családhoz tartoznak. A Linux-disztribúciók közös alapja a Linux kernel. A macOS Darwin alapjának rendszermagja többek között Mach és BSD eredetű összetevőket egyesít. Egy Unix-szerű parancs több rendszeren is működhet eltérő rendszermag mellett.

[Apple – a Darwin rendszer felépítése](https://developer.apple.com/library/archive/documentation/Darwin/Conceptual/KernelProgramming/Architecture/Architecture.html)

### II.1.12. Az operációs rendszerek típusai

Az operációs rendszereket több, egymástól független szempont szerint osztályozhatjuk. Ugyanaz a Linux-alapú gép kiszolgálhat interaktív felhasználókat, éjszaka kötegelt feladatokat futtathat, és közben hálózati szolgáltatást nyújthat.

| Szempont | Lehetséges típusok | Kérdés a besoroláshoz |
|---|---|---|
| Felhasználók | egy- vagy többfelhasználós | Elkülönített felhasználók egyszerre dolgozhatnak? |
| Feladatok | egyfeladatos, többfeladatos | Több munka haladhat ugyanabban az időszakban? |
| Vezérlés átadása | együttműködő, kiszorításos | Elveheti-e a rendszer a CPU-t a futó munkától? |
| Használat | kötegelt, interaktív | Kell-e futás közben emberi válasz? |
| Időzítés | általános célú, valós idejű | A határidő része a helyességnek? |
| Szerepkör | asztali, kiszolgáló, mobil, beágyazott | Mire optimalizálták a rendszert? |

**Konkurencia és párhuzamosság.** Egyetlen magon a szálak váltakozva haladhatnak. Több magon bizonyos időszakokban valóban egyszerre hajthatnak végre utasításokat. Két mag sem garantál kétszeres gyorsulást, ha a második feladat az első eredményére vár.

**Hálózati vagy elosztott?** Egy hálózati meghajtónál a felhasználó gyakran tudja, melyik távoli gépet éri el. Egy elosztott rendszer több gép erőforrásait egységes szolgáltatásként is megjelenítheti. Egy többgépes webalkalmazás önmagában nem jelent elosztott operációs rendszert.

**Példa.** Egy egyetemi számítási szerverre többen bejelentkezhetnek. A beadott számítások várólistára kerülnek, majd szabad kapacitás esetén elindulnak. A bejelentkezés interaktív, a számítás kötegelt, az egész rendszer többfelhasználós.

### II.1.13. Mobil, beágyazott és valós idejű rendszerek

Az első iPhone 2007-ben jelent meg, az első kereskedelmi Android-telefon, a T-Mobile G1 pedig 2008-ban. A mobilkészülékeken különösen fontossá vált az akkumulátor üzemideje, az alkalmazások elkülönítése és az érzékelőkhöz való hozzáférés szabályozása.

Az Android Linux-alapú rendszermagot használ, amely fölött saját alkalmazási keretrendszer működik. Az iOS az Apple mobil operációs rendszere. Mindkét platformon számolni kell azzal, hogy a háttérbe került alkalmazás futását a rendszer korlátozhatja. Egy jegyzetszerkesztőnek ezért érdemes időben megőriznie az állapotát.

**Beágyazott rendszer.** Egy jegyautomata vagy egy mosógép vezérlője meghatározott feladatra készült. A beágyazottság a szerepkört írja le. Az időzítési követelményt külön kell megadni.

**Valós idejű rendszer.** Itt a helyes eredményhez időbeli feltétel is tartozik. Kemény határidőnél a késés a specifikáció megsértése. Puha határidőnél egy-egy késés minőségromlást okozhat, például akadozhat a hang.

**4. kísérlet.** Egy [érzékelő feladata](06-labor.html#time) két időegységnyi számítást kíván, határideje öt. Négy egység háttérmunka van hátra.

| Döntés | Válaszidő | Következmény |
|---|---:|---|
| A háttérmunka véget ér előbb | $4+2=6$ | egy egység késés |
| Az érzékelő rögtön indul | $0+2=2$ | három egység tartalék |

Állítsd az érzékelő számítását hat egységre. Azonnali indítással is késik. A prioritás az indulási sorrendet változtatja meg, a szükséges számítást nem rövidíti le.

[Apple – iPhone-modellek](https://support.apple.com/en-us/108044) · [Az első Android-telefon](https://android-developers.googleblog.com/2008/10/android-market-now-available-for-users.html) · [Az Android kernel](https://source.android.com/docs/core/architecture/kernel)

### II.1.14. Összefoglaló műhely – egy iskolai számítógépterem

Egy teremben húsz diák dolgozik. A dokumentumokat közös kiszolgálóra mentik, a gépek egy nyomtatót használnak. Anna tudja módosítani a menetrendet, Béla csak olvasni tudja. Csilla a saját gépén zenét hallgat, közben egy nagy fájlt másol.

**1. Ki kezelje a nyomtatót?** Ha egyszerre három tanuló küld dokumentumot, a nyomtatási szolgáltatás külön feladatokat helyezhet várólistára. A sorrend és az állapot így követhető, és a lapok tartalma nem keveredik össze. Egy feladat átvétele még nem bizonyítja, hogy a papír kijött a nyomtatóból.

**2. Miért szólhat tovább a zene másolás közben?** A másolás egyes szakaszaiban a folyamat adatátvitelre vár. A lejátszó közben processzoridőt kaphat. A hangpuffer rövid késéseket is áthidal. Ha a következő minták nem érkeznek meg a puffer kiürüléséig, a hang megszakadhat.

**3. Miért olvashat Béla, ha írni nem tud?** A két jogosultság külön szabályozható. A labor `640` példája pontosan ezt mutatja. Valódi hálózati mentésnél a megosztás szabályait, a fájl és a könyvtár engedélyeit, valamint az alkalmazott felhasználói azonosítót is vizsgálni kell.

**4. Egy processzor 40%-ban foglalt, a mentés mégis lassú. Biztosan gyorsabb CPU kell?** A kihasználtságból ez nem következik. Mérjük meg külön a helyi és a hálózati mentés idejét ugyanazzal a fájllal. A különbség segíthet elkülöníteni a hálózat és a kiszolgáló szerepét. A gyorsítótár miatt a mérést ismételjük meg.

**Átvezetés a II.2. fejezethez.** A szerkesztő fájlt akar írni, de közvetlenül nem vezérelheti a háttértárat. A következő kérdés az, hogyan jut el a kérés biztonságosan az alkalmazásból a rendszermaghoz, majd hogyan kapja vissza az eredményt.

[Mind a négy kísérlet](06-labor.html) · [II.2. Kernel és rendszerhívások](07-kernel.md) · [Tartalomjegyzék](jegyzet.md)
