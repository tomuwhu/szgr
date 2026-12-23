# II.7. A terminál és a parancssor Windows és Linux alatt

### II.7.1. Ki értelmezi a begépelt szöveget?

Ugyanabban a terminálablakban két lapot nyitunk. Az egyiken a `%TEMP%` szöveg egy könyvtár nevét jelöli, a másikon ugyanezt a szerepet a `$env:TEMP` tölti be. A két lap ugyanahhoz a Windows-rendszerhez tartozik. Mi magyarázza a különbséget?

A **terminál** közvetít a felhasználó és a benne futó program között. Kezeli a billentyűzet felől érkező bemenetet, megjeleníti a karaktereket, és értelmezi például a kurzormozgatást vagy a színváltást kérő vezérlőjeleket. A mai grafikus rendszereken ezt rendszerint egy terminálemulátor végzi.

A **parancsértelmező** (*shell*) saját nyelvi szabályai szerint értelmezi a parancssort. Felismeri a változóhivatkozásokat, kiválasztja a végrehajtandó parancsot, és összekapcsolhatja több program adatfolyamait.

| Szerep | Windows | Linux |
| --- | --- | --- |
| Terminálemulátor | Windows Terminal | GNOME Terminal, Konsole |
| Parancsértelmező | CMD, PowerShell | Bash, Zsh, PowerShell |
| Külső program | Például egy fordítóprogram | Például egy fordítóprogram |

A nyitó példában az első lapon a CMD, a másodikon a PowerShell fut. A nyelvtant a választott parancsértelmező határozza meg.

A **prompt** a parancsértelmező készenléti jelzése. Megjelenítheti az aktuális könyvtárat, a gép vagy a felhasználó nevét. Egy program futása közben ugyanebben az ablakban már maga a program is olvashatja a bevitt szöveget. Ilyenkor a leütött billentyűk jelentését az éppen bemenetre váró program szabja meg.

### II.7.2. A parancs neve és a végrehajtás helye

Az interaktív munkamenetnek állapota van. Része az aktuális könyvtár, a változók értéke és a parancsértelmezőben meghatározott rövidítések készlete. Ezért ugyanaz a parancssor két ablakban eltérő eredményt adhat.

**Az aktuális munkakönyvtár** a viszonylagos elérési utak kiindulópontja. Ha ez Linux alatt `/home/anna`, akkor a `naplok/mai.txt` név a `/home/anna/naplok/mai.txt` fájlt jelöli. Windows alatt a `C:\Munka` könyvtárból a `naplok\mai.txt` út a `C:\Munka\naplok\mai.txt` fájlhoz vezet.

A parancssor első szava többféle dolgot azonosíthat.

| Típus | Hogyan működik? |
| --- | --- |
| Beépített parancs | Maga a parancsértelmező hajtja végre. |
| Álnév (*alias*) | Egy másik névre vagy parancsrészletre utal a shell szabályai szerint. |
| Függvény | A parancsértelmező nyelvén megadott műveletsort jelöl. |
| Külső program | A rendszer végrehajtható állományt indít, rendszerint külön folyamatban. |

A PowerShell további alapegysége a **cmdlet**, a parancsértelmező környezetében működő, névvel ellátott művelet. A `Get-ChildItem` például fájlrendszerbeli elemeket is felsorolhat.

A könyvtárváltás jól mutatja a végrehajtás helyének jelentőségét. Ha egy külön elindított program megváltoztatja saját munkakönyvtárát, majd kilép, a szülő munkakönyvtára változatlan marad. Ahhoz, hogy a következő parancs már az új helyről induljon, a parancsértelmező saját állapotát kell módosítani.

### II.7.3. Kapcsolók, paraméterek és argumentumok

Egy fájlkeresés leírásához többféle információ szükséges. Mi legyen a keresett szöveg? Melyik fájlban keressük? Számítson-e a kis- és nagybetűk különbsége? A parancs felülete határozza meg, hogyan rendelhető ezekhez a kérdésekhez érték.

A **paraméter** a művelet által várt adat szerepét nevezi meg. Az **argumentum** a híváskor átadott konkrét érték. A **kapcsoló** gyakran egy üzemmódot aktivál pusztán a jelenlétével. Egy értéket váró opcióhoz további adat is tartozik.

A `grep -i -m 3 "hiba" naplo.txt` Bash-parancssorban a GNU grep legfeljebb három egyező sort választ ki az adott fájlból.

| Részlet | Szerep |
| --- | --- |
| `grep` | A keresést végző program neve. |
| `-i` | A kis- és nagybetűk eltérését figyelmen kívül hagyó kapcsoló. |
| `-m 3` | A találati sorok számát korlátozó opció és értéke. |
| `"hiba"` | A keresési minta, itt az első pozíció szerinti argumentum. |
| `naplo.txt` | A bemeneti fájl neve. |

A CMD-ből meghívható `findstr /I "hiba" naplo.txt` alakban a `/I` jelöli a betűmérettől független keresést. A PowerShell `Select-String -Pattern "hiba" -Path naplo.txt` kifejezésében a minta és az útvonal is nevet kap. Az utóbbi két példában nincs háromsoros korlát.

Az írásmódot az adott parancs szabályai határozzák meg. Windows alatt is előfordulnak kötőjeles opciók, és az azonos betűvel jelölt kapcsolók különböző programokban mást jelenthetnek.

### II.7.4. Szóközök, idézőjelek és helyettesítés

Az `éves jelentés.txt` egyetlen fájlnév, a parancssorban mégis két szónak tűnhet. Az idézőjel a szöveg értelmezését irányítja. A `"éves jelentés.txt"` alak segítségével a szóköz a név része maradhat. Az idézőjelek ilyenkor nem tartoznak a fájlnévhez.

Az idézés a változók feloldását is befolyásolja. Tegyük fel, hogy a `nev` változó értéke `Éva`.

| Parancsértelmező | Leírt alak | Értelmezett szöveg |
| --- | --- | --- |
| Bash | `"Üdv, $nev"` | Üdv, Éva |
| Bash | `'Üdv, $nev'` | Üdv, $nev |
| PowerShell | `"Üdv, $nev"` | Üdv, Éva |
| PowerShell | `'Üdv, $nev'` | Üdv, $nev |
| CMD | `Üdv, %nev%` | Üdv, Éva |

A CMD-ben az egyszeres idézőjel általában közönséges karakter. A Bashban és a PowerShellben megszokott idézési szabályok átvitele ezért félrevezető lehet.

**A fájlnévminta értelmezése.** A `*.txt` minta tipikusan szövegfájlok egy csoportját jelöli. Bashban az idézetlen mintát a shell a program indítása előtt a megfelelő fájlnevekre cserélheti. A program így több külön argumentumot kap. A GNU Bash [helyettesítési szabályai](https://www.gnu.org/software/bash/manual/html_node/Shell-Expansions.html) a műveletek sorrendjét is meghatározzák.

CMD-ben a mintát sokszor a meghívott parancs értelmezi. PowerShellben még ugyanazon műveleten belül is számít a paraméter. A `Get-ChildItem` esetén a `-Path` mintát fogadhat, míg a `-LiteralPath` a megadott útvonal karaktereit szó szerint kezeli.

### II.7.5. Szabványos adatfolyamok és átirányítás

Egy keresőprogram egyszerre kétféle üzenetet írhat ki. Az egyik fájlban megtalálta a keresett sort, a másik fájlt nem tudta megnyitni. A képernyőn a két üzenet egymás alatt jelenhet meg, későbbi feldolgozásukhoz mégis fontos megőrizni a különbséget.

| Szám | Elnevezés | Szerep |
| --- | --- | --- |
| 0 | stdin | Szabványos bemenet, ahonnan a program olvashat. |
| 1 | stdout | Szabványos kimenet, ahová az eredmény kerülhet. |
| 2 | stderr | Szabványos hibakimenet a diagnosztikai üzenetekhez. |

Interaktív használatkor mindhárom kapcsolódhat ugyanahhoz a terminálhoz. **Átirányításkor** a parancsértelmező megváltoztatja valamelyik adatfolyam forrását vagy célját. A program továbbra is a megszokott csatornáján ír vagy olvas.

Bashban és CMD-ben a `<` fájlból származó bemenetet jelöl. A `>` a kimenetet fájlba irányítja, és alaphelyzetben felülírja annak korábbi tartalmát. A `>>` hozzáfűzést jelent. A `2>` külön fájlba vezetheti a hibakimenetet. A [CMD leírása](https://learn.microsoft.com/en-us/windows-server/administration/windows-commands/cmd) az összekapcsoló jelek szerepét is ismerteti.

A PowerShell saját parancsai további adatfolyamokat különböztetnek meg, például a figyelmeztetések számára. A `<` itt nem használható a Bashban megszokott bemeneti átirányításként.

A **kilépési kód** külön információ. Egy külső program befejezésének állapotát jelzi. A nulla többnyire sikert jelent, a többi érték értelmezése programfüggő. A GNU grep például külön kódot ad, ha nem talált egyezést, és másikat, ha tényleges hiba történt.

### II.7.6. Szűrők és csővezetékek

Egy szerver naplójában minden sor egy eseményt rögzít. Az üzemeltető arra kíváncsi, hány sor tartalmazza a „hiba” szót. A feladat két egyszerű műveletre bontható. Az első kiválasztja a megfelelő sorokat, a második megszámolja őket.

A **szűrő** bemeneti adatfolyamot dolgoz fel, és az eredményt továbbadja. Szűkebb értelemben feltétel szerint válogat. Tágabb értelemben az adatfolyamot átalakító programokat is szűrőknek nevezik. A **csővezeték** (*pipeline*) egyik szakaszának kimenete a következő szakasz bemenete. A kapcsolat jele a függőleges vonal.

A Bashban értelmezett `grep -i hiba naplo.txt | wc -l` adatútja egy sorvégekkel lezárt, öt bejegyzésből álló naplón így alakulhat.

| Szakasz | Továbbadott adat |
| --- | --- |
| Forrás | Indulás, Hiba A, Mentés, Hiba B, Leállás, külön sorokban |
| Kiválasztás | Hiba A és Hiba B, két külön sorban |
| Számlálás | 2 |

A `wc -l` a sorvégeket számolja. A soron belüli ismétlődés ezért nem növeli a kapott számot. CMD-ben a `findstr /I hiba naplo.txt | find /V /C ""` hasonló elven számlálja a továbbadott sorokat.

A cső véges méretű pufferrel kapcsolja össze a folyamatokat. Ha a fogyasztó lassabb, a puffer megtelhet, és az író várakozásra kényszerülhet. Az olvasó is várhat, ha még nem érkezett adat. Egy soronként működő kereső már az első találatot továbbadhatja, miközben az összesített darabszám csak a bemenet végén válik ismertté.

### II.7.7. Szövegsor vagy objektum?

Két fájl mérete 900 és 1200 bájt. Számként az 1200 a nagyobb. Ha viszont a méreteket számjegyekből álló szövegként, karakterenként hasonlítjuk össze, az „1200” megelőzi a „900” értéket. A rendezés eredményét az is meghatározza, hogy a következő szakasz milyen formában kapja meg az adatot.

A Bash és a CMD hagyományos külső programjai közötti cső bájtokat továbbít. A fogadó program dönti el, hogyan tagolja ezeket sorokra és mezőkre, és melyik mezőt értelmezi számként. Egy igazított oszlopokat tartalmazó lista emberi szemmel áttekinthető, de a fájlnevekben szereplő szóközök miatt nehezen bontható fel megbízhatóan.

A PowerShell saját parancsai között a [csővezeték objektumokat továbbíthat](https://learn.microsoft.com/en-us/powershell/module/microsoft.powershell.core/about/about_pipelines). Egy fájlobjektum a nevével együtt a méretét és a módosítás időpontját is megőrzi.

| Tulajdonság | Érték | Lehetséges összehasonlítás |
| --- | --- | --- |
| `Name` | júniusi napló.txt | Szöveg szerinti sorrend |
| `Length` | 1200 | Számszerű nagyság |
| `LastWriteTime` | Egy időpont | Időrendi sorrend |

A `Get-ChildItem -File | Sort-Object Length` kifejezésben a rendező szakasz a fájlok bájtban kifejezett méretét kapja meg tulajdonságként. Az eredmény csak a megjelenítéskor ölt táblázatos alakot.

A különbség külső program csatlakoztatásakor különösen fontos. Ha az adat egyszer már formázott szöveggé alakult, a következő programnak a mezőhatárokat és az adattípusokat ismét fel kell ismernie. Ezért célszerű az adatok kiválasztását és rendezését a végső formázás elé helyezni.

### II.7.8. Környezeti változók és öröklődés

A **folyamat környezete** névhez rendelt szöveges értékek gyűjteménye. Egy program innen értesülhet például az ideiglenes fájlok számára kijelölt könyvtárról. Az argumentumok jellemzően egy adott indítás részleteit írják le, a környezet az egymás után indított programok közös beállításait is közvetítheti.

| Szerep | Linux, Bash | Windows, CMD | Windows, PowerShell |
| --- | --- | --- | --- |
| Saját könyvtár | `$HOME` | `%USERPROFILE%` | `$env:USERPROFILE` |
| Keresési út | `$PATH` | `%PATH%` | `$env:PATH` |
| Ideiglenes könyvtár | `$TMPDIR` | `%TEMP%` | `$env:TEMP` |

A táblázat gyakori elnevezéseket mutat. A `TMPDIR` például hiányozhat, ilyenkor a program saját alapértelmezést választhat. Bashban egy helyi shellváltozó az exportálás révén kerülhet be az indított programok környezetébe. PowerShellben a `$nev` közönséges változó és a `$env:nev` környezeti változó külön tárolóhoz tartozik.

A **PATH** könyvtárak rendezett listája. Linuxon a bejegyzéseket kettőspont, Windowson pontosvessző választja el. Ha külső programot puszta névvel indítunk, a keresés eredményét a könyvtárak sorrendje is befolyásolja. A shell saját parancsai és külön keresési szabályai szintén szerepet kaphatnak.

**Az öröklődés időpontja** a folyamat indítása. Ha egy szerkesztő elindításakor a környezetben a nyelv magyar, majd a szülőben angolra változik a beállítás, a már futó szerkesztő példánya ettől még magyar értéket őrizhet. Az újonnan indított program már az angol értéket kaphatja. A tartós felhasználói beállítás és egy futó folyamat aktuális környezete így eltérhet egymástól.

[II.6. Memóriakezelés](11-memoria.md) · [Tartalomjegyzék](jegyzet.md) · [II.8. Shellparancsok](13-shell.md)
