# II.8. Shellparancsok, jogosultságok és felhasználók

**Kiegészítő anyag** – [II.8-01. Git, GitHub és a frontend publikálása](13-kiegészítő-anyagok/13-01-git.md) · [PDF](13-kiegészítő-anyagok/13-01-git.pdf) · [Mintaprojekt](13-kiegészítő-anyagok/kepmeret.zip)

### II.8.1. Mitől függ egy parancs hatása?

Anna egy közös könyvtárban látja a jegyzőkönyvet, el is tudja olvasni, de a szerkesztő mentéskor hibát jelez. Később kiderül, hogy ugyanazt a fájlt egy másik programmal módosítani tudja. Hogyan függhet a mentés sikere a programtól?

Az egyik program közvetlenül ír a meglévő fájlba. A másik előbb új fájlt hoz létre ugyanabban a könyvtárban, majd a régit az újjal helyettesíti. A két eljárás különböző műveleteket kér az operációs rendszertől. A különbség megértéséhez együtt kell vizsgálnunk a parancsot, az érintett objektumokat és a folyamat jogosultságait.

| Kérdés | Mi dönti el a választ? |
| --- | --- |
| Melyik művelet indul el? | A shell névfeloldása és a parancs argumentumai. |
| Melyik objektumot érinti? | A megadott útvonal és az aktuális könyvtár. |
| Kinek a nevében fut? | A folyamat biztonsági környezete. |
| Sikerülhet-e a művelet? | A szükséges jogosultságok és az objektum állapota. |

A fejezet Linuxon Bash környezetet és elterjedt GNU segédprogramokat, Windowson CMD-t és PowerShellt feltételez. A Windows-fájlok jogosultságait NTFS-en, a fiókokat helyi gépen vizsgáljuk.

**Azonos név, eltérő parancs.** A `ls` Linuxon rendszerint külső program. Windows PowerShellben gyakran a `Get-ChildItem` álneve. A `ls -la` GNU kapcsolóit ezért nem lehet automatikusan átvinni. A név feloldását Bashban a `type ls`, PowerShellben a `Get-Command ls` mutatja meg.

### II.8.2. Tájékozódás a könyvtárfában

A fájlrendszerben az abszolút útvonal rögzített kiindulópontot ad, a relatív útvonal a munkakönyvtárhoz képest értendő. A `.` az aktuális, a `..` a szülőkönyvtárat jelöli. A könyvtárváltás a következő relatív útvonalak jelentését módosítja.

| Környezet | Könyvtárváltás | Tartalom megjelenítése |
| --- | --- | --- |
| Bash | `cd "/home/anna/Órai anyag"` | `ls -la` |
| CMD | `cd /d "D:\Órai anyag"` | `dir /a` |
| PowerShell | `Set-Location 'D:\Órai anyag'` | `Get-ChildItem -Force` |

A CMD a meghajtókhoz külön aktuális könyvtárat tarthat nyilván. A `/d` kapcsolóval a meghajtó is megváltozik. A `D:jegyzet.txt` a D meghajtóhoz tartozó aktuális könyvtárra utal, míg a `D:\jegyzet.txt` közvetlenül a meghajtó gyökerében lévő fájlt jelöli.

A GNU `ls` hosszú listájában a `-l` hatására megjelenik többek között a fájltípus, a jogosultság, a tulajdonos, a csoport és a méret. A `-a` a ponttal kezdődő neveket is megmutatja. Windowson a rejtettség külön fájlattribútum lehet. A `-Force` több elemet tehet láthatóvá, de a hozzáférési szabályokat nem írja felül.

A **keresés** más kérdésre válaszol, mint a listázás. A `find . -type f -name '*.txt'` a jelenlegi könyvtártól indulva a teljes fában keres megfelelő nevű szabályos fájlokat. Az idézés megőrzi a mintát a keresőprogram számára. A `grep` ezzel szemben szövegek tartalmában kereshet.

### II.8.3. Létrehozás, másolás, átnevezés és törlés

Tegyük fel, hogy a `forras` könyvtárban már létezik a `jegyzet.txt` fájl, a `kiadas` könyvtár pedig még üres. A `cp forras/jegyzet.txt kiadas/` önálló másolatot hoz létre. Ha később módosul az eredeti, a kiadási példány tartalma változatlan marad.

A `mv` ugyanazon fájlrendszeren belül rendszerint a könyvtárbejegyzéseket módosítja. Nagy fájl átnevezése ezért is lehet szinte azonnali. Fájlrendszerek között az áthelyezés másolással és az eredeti eltávolításával járhat. Ilyenkor időre és a céloldalon szabad helyre is szükség van.

| Művelet | Bash | CMD | PowerShell |
| --- | --- | --- | --- |
| Könyvtár létrehozása | `mkdir kiadas` | `mkdir kiadas` | `New-Item kiadas -ItemType Directory` |
| Fájl másolása | `cp a.txt b.txt` | `copy a.txt b.txt` | `Copy-Item a.txt b.txt` |
| Átnevezés | `mv a.txt b.txt` | `ren a.txt b.txt` | `Rename-Item a.txt b.txt` |

**Törléskor az objektum típusa számít.** Linuxon a `rm` fájlnevet távolít el, a `rmdir` csak üres könyvtárat töröl. A `rm -r` a könyvtárfát rekurzívan dolgozza fel. CMD-ben a `del` fájlokra, az `rmdir /s` teljes könyvtárfára vonatkozhat. PowerShellben a `Remove-Item` többféle objektumot kezel, a `-Recurse` a leszármazottakra is kiterjeszti a műveletet.

Ezeknél a műveleteknél nem szabad a grafikus felület lomtárára számítani. A PowerShell `Remove-Item .\vazlat.txt -WhatIf` alakja végrehajtás nélkül jelzi a tervezett műveletet. Linuxon a törölt névhez tartozó adatok addig megmaradhatnak, amíg másik merev hivatkozás vagy nyitott fájlleíró tartozik hozzájuk.

### II.8.4. Előtér, háttér és az & jel

Ha egy hosszú feldolgozás az előtérben fut, az interaktív shell általában megvárja a befejezését. Háttérben indítva hamarabb visszakaphatjuk a promptot. A háttérbe helyezés önmagában sem az eredmény tárolásáról, sem a terminál bezárása utáni továbbfutásról nem gondoskodik.

| Környezet | Kifejezés | Jelentés |
| --- | --- | --- |
| Bash | `sleep 60 &` | A várakozás a háttérben indul. |
| CMD | `dir & echo Vege` | A listázás után a második parancs is sorra kerül, az első sikerétől függetlenül. |
| PowerShell | `& "C:\Program Files\Pelda\app.exe"` | A megadott útvonalú program meghívása. |
| PowerShell 7 | `Start-Sleep 60 &` | A kifejezés háttérfeladatként indul. |

Bashban egy **job** a shell által együtt kezelt feladat. Egy csővezeték több folyamatból is állhat, mégis egyetlen feladatként jelenhet meg a `jobs` listájában. A `%1` az adott shell első számú feladatát azonosítja. A rendszer folyamatazonosítói ettől függetlenek.

Interaktív Bashban bekapcsolt feladatvezérlés mellett a Ctrl+Z rendszerint felfüggeszti az előtérben dolgozó folyamatcsoportot. A `bg %1` a háttérben, az `fg %1` az előtérben folytatja a feladatot. A `wait` segítségével a shell bevárhatja a befejezést.

PowerShellben a `Get-Job` a munkamenet feladatait mutatja. A `Receive-Job` az összegyűlt eredményeket adja át. A CMD `start` parancsa külön programot indíthat, de ehhez nem tartozik a Bashéval azonos feladatlista.

További részletek a [Bash parancslistáiról](https://www.gnu.org/software/bash/manual/html_node/Lists.html) és a [PowerShell operátorairól](https://learn.microsoft.com/en-us/powershell/module/microsoft.powershell.core/about/about_operators).

### II.8.5. Folyamatok megfigyelése és leállítása

A **PID** egy futó folyamat azonosítója. Egy program több példánya külön PID-et kap. Az azonosító a folyamat megszűnése után újra kiosztható, ezért egy korábbi listában talált szám később már másik folyamatra utalhat.

A `ps -ef` pillanatfelvételt ad a Linux folyamatairól. A PPID oszlop a szülő azonosítóját mutatja. A `top` ezzel szemben időközönként frissíti a kijelzést. Egy rövid ideig tartó terhelési csúcs ezért akár teljesen kimaradhat egyetlen mintából.

Windows alatt a `tasklist` vagy a `Get-Process` ad folyamatlistát. A PowerShell `CPU` oszlopa az indulás óta felhasznált processzoridőt mutatja másodpercben. Ha ez az érték tíz másodperc alatt kettővel nő, a folyamat átlagosan egy logikai processzor kapacitásának ötödét használta.

**A Linux `kill` parancsa jelet küld.** A fogadó folyamat reakciója a jeltől függ.

| Jel | Tipikus szerep |
| --- | --- |
| `TERM` | Befejezési kérés. A program kezelheti, és lezárhatja a megkezdett műveleteket. |
| `STOP` | Felfüggesztés, a folyamat állapota megmarad. |
| `CONT` | Felfüggesztett folyamat folytatása. |
| `KILL` | Kényszerített megszüntetés, a program saját lezáró kódja nem futhat le. |

A `kill -TERM 4210` a példabeli 4210-es PID-et célozza. A jel elküldésének sikere önmagában még nem igazolja a kilépést. Windows alatt a `taskkill` és a `Stop-Process` folyamatazonosító alapján is működik, de nem követi a Unix teljes jelmodelljét. Mentetlen adatok esetén az alkalmazás saját bezárási művelete ad lehetőséget a mentésre.

### II.8.6. Linux-jogosultságok és a chmod

A `-rw-r----- 1 anna szerkesztok 824 jun 10 09:00 jegyzet.txt` bejegyzés elején álló kötőjel szabályos fájlt jelöl. Könyvtár esetén itt `d` állna. Az utána következő kilenc karakter három hármas csoportra tagolódik.

| Osztály | Jelölés | Jelentés a példában |
| --- | --- | --- |
| Tulajdonos, `u` | `rw-` | Anna olvashat és írhat. |
| Tulajdonosi csoport, `g` | `r--` | A csoport többi tagja olvashat. |
| Mások, `o` | `---` | Nem kapnak hozzáférést. |

A hagyományos módbitek ellenőrzésekor a rendszer a megfelelő osztályt választja ki. Ha Anna a csoport tagja is, saját fájljára a tulajdonosi hármas érvényes. A három hármas jogai nem adódnak össze.

| Bit | Szabályos fájl | Könyvtár |
| --- | --- | --- |
| `r`, 4 | Tartalom olvasása | Bejegyzésnevek felsorolása |
| `w`, 2 | Tartalom módosítása | Bejegyzések módosítása, rendszerint `x` joggal együtt |
| `x`, 1 | Végrehajtás engedélyezése | Áthaladás, ismert név feloldása |

A `chmod 640 jegyzet.txt` nyolcas számrendszerbeli számjegyei rendre 4+2, 4 és 0 értékűek. A `chmod g+w jegyzet.txt` csak a csoport írási bitjét kapcsolja be, így a példában 660 lesz a mód. A `chmod 750 kiadas` könyvtár esetén a csoport listázhat és áthaladhat, de új fájlt nem hozhat létre.

A `chown anna:szerkesztok jegyzet.txt` a tulajdonost és a csoportot állítja be megfelelő rendszergazdai jogosultsággal. Csak a csoport módosítására a `chgrp` is alkalmas. A tulajdonosváltás és a módbitek beállítása két külön művelet.

### II.8.7. Közös könyvtárak Linuxon

Térjünk vissza Anna mentési hibájához. Legyen a könyvtár tulajdonosa Béla, a fájlé Anna. Mindketten a szerkesztők csoportjába tartoznak. A példában hagyományos jogosultságok érvényesek, további korlátozás nélkül.

| Objektum | Mód | Anna tényleges lehetősége |
| --- | --- | --- |
| `kiadas` könyvtár | `rwxr-x---` | Listázhatja, elérheti a benne lévő fájlokat. |
| `kiadas/jegyzet.txt` | `rw-r-----` | Megnyithatja olvasásra és írásra. |

A közvetlen írás sikerülhet. Az ideiglenes fájl létrehozása már a könyvtár bejegyzéseit módosítaná. Anna csoportjának ehhez hiányzik a könyvtár írási joga. Ugyanez magyarázza, miért törölhet valaki bizonyos körülmények között olyan fájlt, amelynek tartalmát nem módosíthatja.

**Az új fájlok kezdő jogai.** A `umask` maszk a program által kért jogokból biteket tilt le. Ha a program 666-ot kér, a 027-es maszk után 640 marad. A 777-tel kért könyvtárból ugyanígy 750 lesz. A maszk bitenként hat, ezért a már hiányzó jog letiltása nem változtat az eredményen. Alapértelmezett ACL mellett az öröklési szabályok is számítanak.

A könyvtár **setgid** bitje segíthet, hogy az új elemek a könyvtár csoportját örököljék. A **sticky bit** közösen írható könyvtárban korlátozza mások fájljainak törlését és átnevezését. Tipikus példa a `/tmp`.

Ha egyetlen további olvasónak kell hozzáférést adni, kiterjesztett hozzáférési lista (ACL) is használható. A `getfacl` megjeleníti, a `setfacl` módosítja a bejegyzéseket. Az ACL maszkja korlátozhatja a név szerint felvett felhasználók és csoportok tényleges jogait.

### II.8.8. Windows-jogosultságok és öröklődés

Windows alatt a felhasználók és csoportok biztonsági azonosítót (SID) kapnak. A folyamat hozzáférési tokenje tartalmazza a felhasználó és a figyelembe vehető csoportok azonosítóit. Az NTFS-objektum biztonsági leírója többek között a tulajdonost és a hozzáférést szabályozó listát (DACL) rögzíti.

A lista egy bejegyzése (ACE) meghatározza, hogy melyik azonosítóhoz milyen jogok engedélyezése vagy tiltása tartozik. Egy könyvtár bejegyzései örökölhetők a benne létrejövő fájlokra, alkönyvtárakra vagy mindkettőre.

| Jelölés az `icacls` kimenetében | Jelentés |
| --- | --- |
| `R`, `RX` | Olvasás, illetve olvasás és végrehajtás |
| `M`, `F` | Módosítás, illetve teljes hozzáférés |
| `(I)` | Örökölt bejegyzés |
| `(OI)`, `(CI)` | Fájlokra, illetve alkönyvtárakra vonatkozó öröklés |

Az `icacls "D:\Kiadas"` a könyvtár hozzáférési listáját jeleníti meg. Az `icacls "D:\Kiadas" /grant "Szerkesztok:(OI)(CI)M"` a példabeli csoportnak módosítási jogot ad az adott könyvtárra, örökíthető bejegyzéssel. A módosítás a törlés lehetőségét is magában foglalja.

A hozzáférés ellenőrzése során a rendszer sorrendben vizsgálja az alkalmazható bejegyzéseket. A szabványos sorrendben a közvetlen bejegyzések megelőzik az örökölteket, a közvetlen tiltások a közvetlen engedélyeket. A tényleges hozzáféréshez ezért a csoporttagságot és az öröklést is ismerni kell.

PowerShellben a `Get-Acl` a biztonsági leírót olvassa ki, a `Set-Acl` egy előkészített leírót alkalmaz. Utóbbi több szabályt is érinthet. A jelöléseket a [Microsoft icacls-leírása](https://learn.microsoft.com/en-us/windows-server/administration/windows-commands/icacls) részletezi.

### II.8.9. Felhasználók és csoportok Linuxon

A felhasználónévhez a rendszer számszerű azonosítót (UID) rendel. A csoportokat GID azonosítja. A fájlrendszer ezekkel a számokkal tartja nyilván a tulajdonost és a csoportot. Egy fiók törlése után azonos néven létrehozott új fiók más UID-t kaphat, ezért a régi fájlok tulajdonjoga nem feltétlenül száll át rá.

A `whoami` az aktuális effektív felhasználó nevét mutatja. Az `id` a folyamat azonosítóit és csoportjait is felsorolja. Az `id anna` a megadott fiókhoz nyilvántartott adatokat kérdezi le. Ez a különbség friss csoportmódosítás után lényeges.

| Példabeli művelet | Mit változtat meg? |
| --- | --- |
| `groupadd szerkesztok` | Létrehozza a helyi csoportot. |
| `useradd -m anna` | Új fiókot és saját könyvtárat hoz létre. |
| `passwd anna` | Interaktív jelszóbeállítást indít. |
| `usermod -aG szerkesztok anna` | A korábbi kiegészítő tagságok megtartásával felveszi Annát a csoportba. |
| `gpasswd -d anna szerkesztok` | Megszünteti ezt a kiegészítő tagságot. |

A `-G` az új kiegészítő csoportlistát adja meg. A `-a` elhagyása ezért korábbi tagságok elvesztését okozhatja. A már futó folyamatok csoportlistája általában változatlan marad. Új bejelentkezéskor létrejöhet az új tagságokat tartalmazó munkamenet.

A fiókkezeléshez megfelelő jogosultság szükséges. A `sudo` a helyi szabályzat alapján engedélyezheti egy adott parancs más felhasználóként való futtatását. A `passwd -l anna` a jelszavas hitelesítést zárolja. Más hitelesítési módok és a már futó folyamatok ettől még működhetnek.

### II.8.10. Helyi felhasználók és csoportok Windowson

Egy iskolai gépen a saját helyi fiók és a központilag kezelt tartományi fiók megjelenített neve egyaránt lehet Anna. A `GEP01\Anna` és az `ISKOLA\Anna` mégis két külön identitás lehet. A `whoami /user` a név mellett a SID-et is megmutatja, a `whoami /groups` az aktuális token csoportjairól ad információt.

A CMD-ből elérhető `net user` és `net localgroup` a helyi fiókok, illetve csoportok áttekintésére szolgál. PowerShellben ugyanezekhez a feladatokhoz a LocalAccounts modul külön parancsokat biztosít.

| Cél | CMD | PowerShell |
| --- | --- | --- |
| Anna adatainak lekérése | `net user Anna` | `Get-LocalUser Anna` |
| Csoport létrehozása | `net localgroup Szerkesztok /add` | `New-LocalGroup Szerkesztok` |
| Tagok felsorolása | `net localgroup Szerkesztok` | `Get-LocalGroupMember Szerkesztok` |

A `net user Anna * /add` helyi fiókot hoz létre, a csillag hatására a rendszer külön bekéri a jelszót. A `net localgroup Szerkesztok Anna /add` a fiókot a csoporthoz rendeli. A csoport csak azokat a hozzáféréseket közvetíti, amelyeket korábban vagy később valóban megkap.

**A fiók letiltása és törlése különbözik.** A `Disable-LocalUser Anna` megőrzi a fiókot és annak SID-jét. Törlés után az azonos névvel létrehozott új fiók más SID-et kap. Az eredeti SID-hez tartozó engedélyek ezért nem vonatkoznak automatikusan az új személyre.

A rendszergazdai csoport tagja is dolgozhat korlátozott tokennel. A felhasználói fiókok felügyelete (UAC) jóváhagyást vagy hitelesítést kérhet az emelt jogosultságú indításhoz. A napi munkához elegendő jogokat célszerű csoportokhoz rendelni, és az emelt jogosultságot az adminisztráció idejére korlátozni.

### II.8.11. Parancstáblázat – Fájlok és könyvtárak

<a id="parancslista"></a>

A táblázatok a fejezet teljes parancskészletét és további gyakori műveleteket foglalnak össze. A cellák parancsnevek vagy minták, az útvonalak és más kötelező argumentumok gyakran hiányoznak. A gondolatjel közvetlen megfelelő hiányát jelzi. A telepített eszközök rendszerenként eltérhetnek.

| Feladat | Linux · Bash | Windows · CMD | PowerShell |
| --- | --- | --- | --- |
| Aktuális hely | `pwd` | `cd` | `Get-Location` |
| Könyvtárváltás | `cd` | `cd /d` | `Set-Location` |
| Listázás | `ls` | `dir` | `Get-ChildItem` |
| Rejtett elemekkel | `ls -la` | `dir /a` | `Get-ChildItem -Force` |
| Könyvtár létrehozása | `mkdir` | `mkdir` | `New-Item -ItemType Directory` |
| Üres fájl létrehozása | `touch` | `type nul > név` | `New-Item -ItemType File` |
| Fájl másolása | `cp` | `copy` | `Copy-Item` |
| Könyvtárfa másolása | `cp -R` | `robocopy /E` | `Copy-Item -Recurse` |
| Áthelyezés | `mv` | `move` | `Move-Item` |
| Átnevezés | `mv` | `ren` | `Rename-Item` |
| Fájl törlése | `rm` | `del` | `Remove-Item` |
| Üres könyvtár törlése | `rmdir` | `rmdir` | `Remove-Item` |
| Könyvtárfa törlése | `rm -r` | `rmdir /s` | `Remove-Item -Recurse` |
| Elérési út létezik-e | `test -e` | `if exist` | `Test-Path` |
| Helyfoglalás köteten | `df` | `dir` | `Get-PSDrive` |
| Szabad és foglalt tár | `df -h` | `fsutil volume diskfree` | `Get-Volume` |

Az üres fájl példái új névre vonatkoznak. Létező fájlnál a CMD átirányítása törölheti a tartalmat, a Linux touch az időbélyegeket frissíti. A dir a szabad helyről is ad tájékoztatást.

### II.8.12. Parancstáblázat – Keresés és szövegfeldolgozás

| Feladat | Linux · Bash | Windows · CMD | PowerShell |
| --- | --- | --- | --- |
| Teljes fájl kiírása | `cat` | `type` | `Get-Content` |
| Lapozás | `less` | `more` | `more.com` |
| Első sorok | `head` | — | `Get-Content -TotalCount` |
| Utolsó sorok | `tail` | — | `Get-Content -Tail` |
| Napló követése | `tail -f` | — | `Get-Content -Wait` |
| Fájlnév keresése | `find` | `dir /s /b` | `Get-ChildItem -Recurse -Filter` |
| Szöveg keresése | `grep` | `findstr` | `Select-String` |
| Egyszerű szövegminta | `grep -F` | `find` | `Select-String -SimpleMatch` |
| Sorok száma | `wc -l` | `find /V /C ""` | `Measure-Object -Line` |
| Rendezés | `sort` | `sort` | `Sort-Object` |
| Ismétlések szűrése | `uniq` | — | `Get-Unique` |
| Összehasonlítás | `diff` | `fc` | `Compare-Object` |
| Szöveg kiírása | `echo` | `echo` | `Write-Output` |
| Parancs azonosítása | `type` | `where` | `Get-Command` |
| Súgó | `man` | `help` | `Get-Help` |
| Parancselőzmény | `history` | `doskey /history` | `Get-History` |
| Képernyő törlése | `clear` | `cls` | `Clear-Host` |

A uniq és a Get-Unique egymás melletti ismétlődéseket szűr. A CMD where elérhető fájlokat keres, a Bash type a shell saját neveit is felismeri.

### II.8.13. Parancstáblázat – Folyamatok és munkamenetek

| Feladat | Linux · Bash | Windows · CMD | PowerShell |
| --- | --- | --- | --- |
| Folyamatlista | `ps -ef` | `tasklist` | `Get-Process` |
| Frissülő áttekintés | `top` | `resmon` | `resmon.exe` |
| Folyamat leállítása | `kill -TERM` | `taskkill /PID` | `Stop-Process -Id` |
| Kényszerített leállítás | `kill -KILL` | `taskkill /F /PID` | `Stop-Process` |
| Időzített várakozás | `sleep` | `timeout` | `Start-Sleep` |
| Háttérindítás | `parancs &` | `start` | `Start-Job` |
| Feladatlista | `jobs` | — | `Get-Job` |
| Előtérbe hozás | `fg` | — | — |
| Folytatás háttérben | `bg` | — | — |
| Befejezés bevárása | `wait` | — | `Wait-Job` |
| Feladat eredménye | — | — | `Receive-Job` |
| Feladat leállítása | `kill %1` | — | `Stop-Job` |
| Gép neve | `hostname` | `hostname` | `hostname.exe` |
| Környezet kiírása | `printenv` | `set` | `Get-ChildItem Env:` |
| Dátum lekérése | `date` | `date /t` | `Get-Date` |
| Kilépés | `exit` | `exit` | `exit` |

A resmon grafikus erőforrás-figyelőt nyit. A Stop-Process nem kínál TERM és KILL közötti választást. A CMD start és a PowerShell Start-Job eltérő életciklusú feladatot indít.

### II.8.14. Parancstáblázat – Jogosultságok és identitás

| Feladat | Linux · Bash | Windows · CMD | PowerShell |
| --- | --- | --- | --- |
| Felhasználónév | `whoami` | `whoami` | `whoami.exe` |
| Azonosítók | `id` | `whoami /user` | `whoami.exe /user` |
| Aktív csoportok | `groups` | `whoami /groups` | `whoami.exe /groups` |
| Jogok megtekintése | `ls -l` | `icacls` | `Get-Acl` |
| Hozzáférési lista | `getfacl` | `icacls` | `Get-Acl` |
| Jogok módosítása | `chmod` | `icacls /grant` | `Set-Acl` |
| ACL módosítása | `setfacl` | `icacls` | `Set-Acl` |
| Tulajdonos beállítása | `chown` | `icacls /setowner` | `Set-Acl` |
| Tulajdonosi csoport | `chgrp` | — | — |
| Kezdő jogok maszkja | `umask` | — | — |
| Másik identitás | `sudo -u` | `runas` | `Start-Process -Credential` |
| Emelt jogosultság | `sudo` | — | `Start-Process -Verb RunAs` |

A chmod módbiteket, az icacls hozzáférési bejegyzéseket kezel. A Set-Acl előkészített biztonsági leírót vár. A másik felhasználóként végzett indítás önmagában nem jelent jogosultságnövelést.

### II.8.15. Parancstáblázat – Helyi fiókok és csoportok

| Feladat | Linux · Bash | Windows · CMD | PowerShell |
| --- | --- | --- | --- |
| Fiókok listázása | `getent passwd` | `net user` | `Get-LocalUser` |
| Új fiók | `useradd -m` | `net user /add` | `New-LocalUser` |
| Fiókmódosítás | `usermod` | `net user` | `Set-LocalUser` |
| Jelszó beállítása | `passwd` | `net user név *` | `Set-LocalUser -Password` |
| Jelszó zárolása | `passwd -l` | — | — |
| Jelszó feloldása | `passwd -u` | — | — |
| Fiók letiltása | `usermod --expiredate 1` | `net user /active:no` | `Disable-LocalUser` |
| Fiók engedélyezése | `usermod --expiredate ""` | `net user /active:yes` | `Enable-LocalUser` |
| Fiók törlése | `userdel` | `net user /delete` | `Remove-LocalUser` |
| Csoportlista | `getent group` | `net localgroup` | `Get-LocalGroup` |
| Új csoport | `groupadd` | `net localgroup /add` | `New-LocalGroup` |
| Csoport tagjai | `getent group név` | `net localgroup név` | `Get-LocalGroupMember` |
| Tag felvétele | `usermod -aG` | `net localgroup … /add` | `Add-LocalGroupMember` |
| Tag eltávolítása | `gpasswd -d` | `net localgroup … /delete` | `Remove-LocalGroupMember` |
| Csoport törlése | `groupdel` | `net localgroup /delete` | `Remove-LocalGroup` |

A getent a beállított címtárakból is olvashat. A csoportbejegyzésből hiányozhatnak azok, akiknek ez az elsődleges csoportjuk. A Linux-példa a fiók lejáratát állítja, illetve törli.

[II.7. Terminál és parancssor](12-terminal.md) · [Tartalomjegyzék](jegyzet.md) · [II.9. Shellszkriptek](14-szkriptek.md)
