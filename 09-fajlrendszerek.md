# II.4. Fájlrendszerek, partíciók és könyvtárstruktúrák

### II.4.1. Hol van a menetrend?

A [II.3. fejezetben](08-gui.md) a `menetrend.pdf` fájlt a Letöltések mappából a Tanóra mappába másoltuk. A két név azonos. Honnan tudja a gép, melyik példányt akarjuk megnyitni? Ha a másolat a D: meghajtóra kerül, biztosan két külön fizikai lemezen van a dokumentum?

A válaszhoz különválasztjuk a tárolás rétegeit. Egy egyszerű gépen az alábbi láncot követhetjük.

| Réteg | Példa | Milyen kérdésre válaszol? |
|---|---|---|
| Fizikai eszköz | egy SSD | Melyik eszköz őrzi az adatot? |
| Partíció | a lemez kijelölt tartománya | Melyik címtartományt használjuk? |
| Kötet | az alkalmazható logikai tároló | Mekkora egységet kezelünk együtt? |
| Fájlrendszer | NTFS, ext4 vagy APFS | Hogyan találjuk meg a neveket és az adatokat? |
| Elérési út | `D:\Tanora\menetrend.pdf` | Melyik néven kérjük az objektumot? |

A **fájlrendszer** egyrészt a tárolt adatok és leíró információk szervezési módja, másrészt az ezt kezelő szoftveres mechanizmusok összessége. Nyilvántartja például, hogy mely terület foglalt, milyen neveken érhetők el a fájlok, és mely adatrészek tartoznak össze.

Két meghajtóbetű mögött állhat ugyanaz az SSD. Fordítva is lehetséges, hogy egyetlen logikai kötet több fizikai lemez területét használja. Az elérési útból önmagában nem következik a hardver felépítése.

[Interaktív fájlrendszer-labor](09-labor.html) · [Tartalomjegyzék](jegyzet.md)

### II.4.2. Szektorok, blokkok és a lemez kapacitása

A háttértár a gazdagép felé számozott logikai szektorokat mutathat. A **logikai blokkcímzés** (LBA) során a cím a blokk sorszáma. Ha az első blokk sorszáma nulla, az $i$ sorszámú, $s$ bájtos logikai blokk kezdőeltolása $i\cdot s$ bájt.

Tegyük fel, hogy egy partíció a 2048-as logikai szektorral kezdődik, és egy szektor 512 bájt. A partíció kezdete a lemez elejétől számítva

$$2048\cdot512=1\,048\,576\ \mathrm{B}=1\ \mathrm{MiB}.$$

A szektorszám a számítógép felől látható helyet azonosítja. Egy SSD vezérlője a háttérben más fizikai flashlapra helyezheti át a tartalmat úgy, hogy a logikai cím változatlan marad.

| Egység | Jelentés | Bájt |
|---|---|---:|
| kB | kilobájt | 1 000 |
| KiB | kibibájt | 1 024 |
| GB | gigabájt | 1 000 000 000 |
| GiB | gibibájt | 1 073 741 824 |

**Miért látszik kisebbnek egy 500 GB-os lemez?** Ugyanaz az 500 milliárd bájt bináris egységben kifejezve

$$\frac{500\cdot10^9}{2^{30}}\approx465{,}66\ \mathrm{GiB}.$$

A különbséget itt teljes egészében a mértékegység magyarázza. Ettől függetlenül a felhasználói kötet kisebb is lehet, ha más partíciók osztoznak a lemezen. A köteten belül a fájlrendszer saját nyilvántartásai is területet foglalnak.

**Ellenőrzés.** Ha egy program 512 bájtos helyett 4096 bájtos logikai szektorokkal számol, az 1 MiB-os kezdőeltoláshoz a 256-os szektort kell választania.

### II.4.3. Partíciók és partíciós táblák – MBR és GPT

A **partíció** egy lemez kijelölt logikai címtartománya. A partíciós tábla többek között azt rögzíti, hogy melyik partíció hol kezdődik és mekkora. Ha egy bejegyzés az első és utolsó szektort is beleértve a 2048–4095 tartományt jelöli, a szektorok száma $4095-2048+1=2048$.

| Tulajdonság | MBR | GPT |
|---|---|---|
| Címzés | 32 bites kezdő LBA és szektorszám | 64 bites LBA mezők |
| Bejegyzések | négy elsődleges hely, kiterjesztett partícióval bővíthető | külön partícióbejegyzés-tömb |
| Azonosítás | típuskód | típus-GUID és egyedi partíció-GUID |
| Szerkezeti védelem | alapvetően egy központi tábla | elsődleges és tartalék struktúrák, CRC32 |

Az MBR klasszikus, 512 bájtos logikai szektorokkal számolt címzési határa körülbelül $2^{32}\cdot512=2^{41}$ bájt, azaz 2 TiB. A szektorméret a számítás lényeges feltétele.

GPT esetén a lemez elején védő MBR szolgálja a régi eszközökkel való együttműködést. A tartalék GPT-adatok a lemez végén találhatók. A fejléc és a bejegyzéstömb ellenőrző összege segít felismerni szerkezeti sérüléseket. Ettől a felhasználó dokumentumai még nem kapnak második példányt.

**Indítás és tárolás.** Az UEFI a gép indítási környezetéhez, a GPT a lemez felosztásához tartozik. Egy tipikus UEFI-s Windows-rendszerben az EFI-rendszerpartíció indítófájlokat tárol, a Windows saját kötete pedig külön található.

[Microsoft – Windows és GPT, gyakori kérdések](https://learn.microsoft.com/en-us/windows-hardware/manufacture/desktop/windows-and-gpt-faq)

### II.4.4. Partíció, kötet, formázás és csatolás

Egy új tároló használatba vételekor több külön döntést hozunk. A particionálással címtartományokat jelölünk ki. A kötetkezelés ezekből használható logikai tárolót alkothat. A formázás létrehozza a fájlrendszer alapstruktúráit. A csatolás elérhetővé teszi a fájlrendszert a névtérben.

**1. kísérlet.** A [partíciós laborban](09-labor.html#disk) 256 GiB felosztható helyünk van. A rendszer 70 GiB-ot, a dokumentumok 100 GiB-ot igényelnek. Az ábrán az első terület 96, a második 128 GiB.

![Két tervezett partíció és 32 GiB felosztatlan hely.](09-layout.png)

Az első partíción 26 GiB, a másodikon 28 GiB szabad. A fennmaradó 32 GiB egyikhez sem tartozik. Ha a második partícióra további 30 GiB adatot kellene írni, a jelenlegi felosztásban 2 GiB hiányozna.

Válaszd az **Elég összesen?** gombot. A rendszer 192 GiB-ot, az adatok 64 GiB-ot kapnak. A 100 GiB-nyi dokumentumból 36 GiB már nem fér el, miközben a rendszerpartíción 122 GiB kihasználatlan marad.

**Valódi gépen** a kötet bővítésének lehetősége a szabad terület helyétől, a kötetkezelőtől és a fájlrendszertől függ. A labor csúszkái különböző terveket mutatnak. Meglévő partíció törlése vagy újraformázása adatvesztést okozhat. A fejezet gyakorlataihoz kizárólag a böngészős modell és adatokat lekérdező parancsok szükségesek.

### II.4.5. A fájl mérete és a tényleges helyfoglalás

Egy egyszerű fájlrendszerben az adatblokkok kiosztása egész egységekben történik. Legyen $s$ a fájl logikai mérete bájtban, $b$ a foglalási egység mérete. Ha minden blokk kizárólag ehhez a fájlhoz tartozik, az adatblokkok száma és a kihasználatlan hely

$$n=\left\lceil \frac{s}{b}\right\rceil,\qquad
u=nb-s.$$

**Példa.** Egy 9000 bájtos fájlhoz 4096 bájtos blokkokból kettő kevés, három elegendő. Az utolsó blokkban $9000-8192=808$ bájt adat található.

![Három lefoglalt blokk. Az utolsóban 808 bájt adat és 3288 bájt kihasználatlan terület van.](09-alloc.png)

| Fájlméret | Adatblokkok | Lefoglalt bájt | Maradék |
|---:|---:|---:|---:|
| 0 | 0 | 0 | 0 |
| 1 | 1 | 4096 | 4095 |
| 4096 | 1 | 4096 | 0 |
| 4097 | 2 | 8192 | 4095 |

**2. kísérlet.** A [helyfoglalási laborban](09-labor.html#space) válts 1024 bájtos blokkokra. A 9000 bájt kilenc blokkban fér el, a maradék csak 216 bájt. A kisebb egység több foglalási egység kezelését igényelheti.

A kihasználatlan blokkrész a belső töredezettség egyik példája. A valóságban a metaadatok külön helyet igényelhetnek. Tömörítés, ritka fájl, megosztott blokkok vagy nagyon kis fájlok helyben tárolása esetén a mért helyfoglalás eltérhet a képlettől.

### II.4.6. Hogyan találja meg a rendszer a fájl darabjait?

Egy 16 KiB-os fájl négy 4 KiB-os blokkját a fájlon belül 0-tól 3-ig számozzuk. A tárolón ezekhez rendre a 40, 41, 90 és 91 sorszámú fájlrendszerblokkok tartoznak. Az alkalmazás folyamatos bájtsorozatot lát, miközben a háttérben két elkülönült tartomány szerepel.

| Logikai blokk | Fájlon belüli bájtok | Tárolóbeli blokk |
|---:|---|---:|
| 0 | 0–4095 | 40 |
| 1 | 4096–8191 | 41 |
| 2 | 8192–12 287 | 90 |
| 3 | 12 288–16 383 | 91 |

**Láncolás.** FAT típusú nyilvántartásban a könyvtárbejegyzés megadja az első klasztert, a foglalási tábla pedig a következő sorszámot. A sematikus lánc $40\to41\to90\to91\to\text{vége}$. Ha csak a kezdőpont ismert, a későbbi klaszterekhez a láncot kell követni.

**Tartományleírás.** Egy extent egy összefüggő tartományt ír le. A példában elég két hármas: $(0,40,2)$ és $(2,90,2)$. A mezők sorrendben a fájlon belüli első blokkot, a tárolóbeli kezdőblokkot és a hosszt adják meg.

**Keresd meg a 9000-es eltolást.** Az egész hányados 2, a maradék 808. A második extent a 2. logikai blokknál kezdődik, tehát a keresett hely a 90-es blokk 808-as eltolása. Az első bájt eltolása nulla.

Az egymástól távoli tartományok merevlemezen többlet fejmozgást igényelhetnek. SSD-n nincs mechanikus fejmozgás, de a sok apró tartomány nyilvántartása ott is munkát jelent.

### II.4.7. Könyvtárbejegyzés, inode és metaadat

Egy Unix-szerű fájlrendszert szemléltető modellben a könyvtár neveket rendel fájlrendszeren belüli azonosítókhoz. A **könyvtárbejegyzés** tartalmazza a nevet és az inode számát. Az inode a fájlobjektum leíró adatait és a tartalom eléréséhez szükséges információkat tárolja.

| Könyvtári név | Inode-szám |
|---|---:|
| `jegyzet.txt` | 42 |
| `masodik.txt` | 42 |
| `masolat.txt` | 81 |

Az első két név ugyanahhoz az objektumhoz vezet. A harmadik fájl tartalma kezdetben akár bájtról bájtra azonos is lehet, mégis önálló objektum. Két külön fájlrendszerben a 42-es szám különböző fájlokat azonosíthat.

**Mi szerepelhet az inode-ban?**

- A fájl típusa, tulajdonosa, csoportja és jogosultsági bitjei.
- A logikai méret, az erős hivatkozások száma és különböző időbélyegek.
- Adatblokkokra vagy tartományleírásokra mutató információ.

**Időbélyegek.** A módosítás ideje, az `mtime` a fájltartalom megváltozására utal. A `ctime` Unix alatt az inode állapotának megváltozását jelzi. Jogosultságmódosításkor a `ctime` megváltozhat anélkül, hogy egyetlen betűt átírtunk volna. A létrehozás időpontja külön adat lehet.

**Helyben írás vagy csere?** Egy szerkesztő felülírhatja az eredeti fájlt, de menthet ideiglenes fájlba is, majd annak adhatja az eredeti nevet. Utóbbi műveletnél a `masodik.txt` továbbra is a 42-es objektumra mutathat, miközben a `jegyzet.txt` már új inode-hoz tartozik.

[Linux kernel – az ext4 inode szerkezete](https://docs.kernel.org/filesystems/ext4/inodes.html)

### II.4.8. Könyvtárfa, abszolút és relatív elérési út

A könyvtárak egymásba ágyazásával hierarchia jön létre. Az alábbi ábrán az `Ora` könyvtárban dolgozunk, és a jegyzetbe a mellette található `Kepek` könyvtár képét szeretnénk beilleszteni.

```text
/
├── home/
│   └── anna/
│       ├── Ora/
│       │   └── jegyzet.md
│       └── Kepek/
│           └── abra.png
└── mnt/
    └── usb/
```

Az **abszolút út** a gyökérből indul, a **relatív út** egy választott kiindulási könyvtárból. A pont az aktuális, a két pont a szülőkönyvtárat jelöli ebben a példában.

| Kiindulás | Megadott út | Eredmény |
|---|---|---|
| `/home/anna/Ora` | `./jegyzet.md` | saját jegyzet |
| `/home/anna/Ora` | `../Kepek/abra.png` | a szomszédos mappa képe |
| `/home/anna` | `Kepek/abra.png` | ugyanaz a kép |
| bármelyik | `/home/anna/Kepek/abra.png` | ugyanaz az abszolút út |

**3. kísérlet.** Az [útvonallaborban](09-labor.html#paths) válaszd a Testvérmappa gombot, majd lépj végig a három elemen. Írd át a `Kepek` nevet `kepek` alakra. A modellben a két írásmód eltérő nevet jelent.

**Kapcsolat a Markdownnal.** Egy fájlban elhelyezett relatív képhivatkozást a megjelenítő jellemzően a dokumentum helyéhez viszonyít. Ha az `Ora` és a `Kepek` mappát együtt költözteted, a kapcsolat megmaradhat. Ha csak a jegyzetet helyezed át, az útvonalat is ellenőrizned kell.

[Linux – útvonalak feloldása](https://man7.org/linux/man-pages/man7/path_resolution.7.html)

### II.4.9. Windows – meghajtóbetűk és hálózati útvonalak

A Windows Fájlkezelőjében megjelenő Ez a gép nézet több meghajtót fog össze. A `C:\` és a `D:\` két külön gyökérként érhető el. A visszaperjel az útvonal összetevőit választja el.

| Példa | Jelentés |
|---|---|
| `C:\Tanora\jegyzet.md` | teljes út a C: meghajtó gyökerétől |
| `.\jegyzet.md` | az aktuális könyvtárban lévő fájl |
| `..\Kepek\abra.png` | egy szinttel feljebb, majd a Kepek mappába |
| `\Tanora\jegyzet.md` | az aktuális meghajtó gyökerétől |
| `C:jegyzet.md` | a C: meghajtóhoz tartozó aktuális könyvtárból |
| `\\iskola\kozos\Tanora\jegyzet.md` | UNC elérési út egy hálózati megosztáshoz |

**Egyetlen hiányzó jel.** Ha a C: meghajtó aktuális könyvtára `C:\Tanora`, akkor a `C:jegyzet.md` fájl ott keresendő. A `C:\jegyzet.md` ezzel szemben közvetlenül a meghajtó gyökerében van.

A meghajtóbetű hálózati megosztáshoz is tartozhat. A `Z:\Tanora` egyik gépen ugyanarra a helyre vezethet, mint a `\\iskola\kozos\Tanora` út, másik gépen viszont a Z: hozzárendelés hiányozhat. Kötet üres NTFS-könyvtárhoz is csatolható, így külön betű nélkül érhető el.

**Hordozható fájlnevek.** A szokásos Windows-fájlnevekben többek között a kettőspont, a kérdőjel és a csillag nem használható közönséges névkarakterként. A `CON` és a `NUL` foglalt eszköznevek. A `meres_2026-03-15_14-30.csv` jóval könnyebben átvihető különböző rendszerek között, mint egy kettőspontot tartalmazó időbélyeg.

[Microsoft – fájlnevek, elérési utak és névterek](https://learn.microsoft.com/en-us/windows/win32/fileio/naming-a-file)

### II.4.10. Linux és macOS – egy névtér, több fájlrendszer

Unix-szerű rendszerekben az abszolút útvonalak a `/` gyökérből indulnak. A könyvtárfa különböző részei mögött más-más fájlrendszer lehet. A **csatolási pont** az a hely, ahol egy további fájlrendszert elérhetővé teszünk.

| Útvonal | Gyakori szerep |
|---|---|
| `/home/anna` | Anna saját könyvtára Linuxon |
| `/Users/anna` | Anna saját könyvtára macOS-en |
| `/etc` | rendszerbeállítások |
| `/var/log` | naplóállományok gyakori helye |
| `/mnt` | kézi csatolásokhoz használható könyvtár Linuxon |
| `/Volumes` | további kötetek gyakori csatolási helye macOS-en |
| `/proc` | Linuxon a kernel és a folyamatok virtuális adatai |

**Eltűnt a fájl?** A laborban az `/mnt/usb` mappa eredetileg a `mentés.txt` fájlt tartalmazza. Erre a mappára egy USB-meghajtó fájlrendszerét csatoljuk. Az útvonalon most a meghajtó gyökere látszik, benne a `foto.jpg` fájllal.

1. Az [útvonallaborban](09-labor.html#paths) kikapcsolt csatolással keresd meg az eredeti fájlt.
2. Kapcsold be a csatolást, majd vizsgáld meg ugyanazt az útvonalat.
3. Keresd meg az USB-fotót. Ezután kapcsold ki a csatolást, és térj vissza az eredeti fájlhoz.

A csatolás idejére a korábbi tartalom ezen az útvonalon takarásba kerül. A leválasztás után újra látható.

**Valódi külső meghajtón** a kiadás vagy leválasztás lehetőséget ad a folyamatban lévő írások befejezésére. A rendszer jelzését várd meg, mielőtt fizikailag eltávolítod az eszközt.

### II.4.11. Másolat, hard link és szimbolikus link

Egy projektben több helyről is szükség lehet ugyanarra a dokumentumra. Először azt döntsd el, hogy a két helyen végzett szerkesztéseknek együtt kell-e változniuk.

![Két név ugyanahhoz az inode-hoz, egy szimbolikus hivatkozás és egy különálló másolat.](09-objects.png)

| Módszer | Mit hozunk létre? | Mi történik az első név törlésekor? |
|---|---|---|
| Másolás | külön fájlobjektumot | a másolat megmarad |
| Hard link | további nevet ugyanahhoz az inode-hoz | a második néven továbbra is elérhető |
| Szimbolikus link | külön objektumot, benne egy útvonallal | a régi névre mutató link törötté válhat |

A hard link azonos fájlrendszeren belül működik. A szimbolikus link másik fájlrendszerhez vezető útvonalat is tárolhat. Relatív célját a linket tartalmazó könyvtárhoz képest oldja fel a rendszer. Egy Windows `.lnk` parancsikon külön, a grafikus környezet által értelmezett fájltípus.

**4. kísérlet.** A [hivatkozási laborban](09-labor.html#names) írj a második néven. Az első név és a működő szimbolikus link is a v2 tartalmat mutatja, a másolat v1 marad. Töröld az első, majd a második nevet. A nyitott fájlleíró továbbra is a 42-es inode-hoz kapcsolódik.

A modellben az utolsó leíró lezárása után az eredeti tárterület felszabadítható. Ez megmagyarázza, miért maradhat foglalt egy törölt, de még megnyitott naplófájl helye.

[Linux – szimbolikus linkek](https://man7.org/linux/man-pages/man7/symlink.7.html) · [A név eltávolítása](https://man7.org/linux/man-pages/man2/unlink.2.html)

### II.4.12. FAT32, exFAT, NTFS, ext4 és APFS

Fájlrendszer választásakor a használni kívánt eszközökből és a legnagyobb fájl méretéből érdemes kiindulni. A hordozhatóság, a jogosultságkezelés és a helyreállítási lehetőségek külön szempontok.

| Fájlrendszer | Jellemző feladat | Lényeges tulajdonság |
|---|---|---|
| FAT32 | régebbi eszközök, kisebb állományok | egy fájl legfeljebb $2^{32}-1$ bájt |
| exFAT | nagy fájlok cseréje támogatott eszközök között | nagy fájlok, egyszerűbb jogosultsági modell |
| NTFS | Windows-rendszer és adatmeghajtók | hozzáférés-vezérlési listák, metaadat-naplózás |
| ext4 | általános célú Linux-fájlrendszer | inode-ok, extentek és naplózás |
| APFS | Apple-rendszerek | közös konténerterület, pillanatképek, klónok |

**Miért nem másolható fel egy 5 GiB-os videó egy üres 32 GB-os FAT32 pendrive-ra?** A fájl mérete 5 368 709 120 bájt. A FAT32 fájlméretmezője legfeljebb 4 294 967 295 bájtot ír le. A kapacitás elegendő, az egyetlen fájlra vonatkozó határ mégis kisebb. Lehetséges megoldás egy már megfelelően előkészített exFAT-meghajtó, ha a célkészülék támogatja.

**APFS-példa.** Egy konténerben több APFS-kötet közösen használhatja a szabad területet. Ha a konténerben 60 GiB szabad, és két kötet is hozzáfér ehhez, a két kijelzett lehetőséget nem adhatjuk össze 120 GiB-ra. A kvóták és foglalások további korlátokat jelenthetnek.

[Microsoft – fájlrendszerek összehasonlítása](https://learn.microsoft.com/en-us/windows/win32/fileio/filesystem-functionality-comparison) · [NTFS](https://learn.microsoft.com/en-us/windows-server/storage/file-server/ntfs-overview) · [Apple – APFS és formátumok](https://support.apple.com/guide/disk-utility/file-system-formats-dsku19ed921c/mac)

### II.4.13. Mi történik megszakított mentéskor?

Egy fájl bővítése több, egymással összefüggő változást igényelhet. A fájlrendszer lefoglal egy új blokkot, bejegyzi a fájlhoz tartozó tartományok közé, majd módosítja a méretet. Ha közben megszűnik a tápellátás, előfordulhat, hogy a nyilvántartások csak részben frissültek.

**Naplózás.** Egy naplózó fájlrendszer a kapcsolódó módosításokat tranzakciókba szervezheti. Helyreállításkor a napló segít azonosítani a befejezett, de végleges helyükre még át nem vezetett módosításokat. Az ext4 szokásos rendezett üzemmódjában a napló főként a metaadatokat védi. Egy konzisztens könyvtárstruktúra mellett is hiányozhat a dokumentum utolsó szerkesztése.

**Másolás íráskor.** A copy-on-write elv szerint egy megosztott blokk módosításakor új helyre kerülhet a változat, miközben a régi állapot más hivatkozások számára megmarad. Egy pillanatkép így kezdetben sok adatot közösen használhat az aktív fájlrendszerrel.

| Helyzet | Mi nyújthat segítséget? |
|---|---|
| Megszakadt egy fájlrendszer-művelet. | A fájlrendszer helyreállítási mechanizmusa |
| A tegnapi fájlváltozat kell. | Megőrzött pillanatkép vagy verzióelőzmény |
| Meghibásodott a teljes fizikai eszköz. | Másik eszközön vagy távoli helyen őrzött mentés |

**Gyakorlati döntés.** Egy laptop C: és D: kötete ugyanazon az SSD-n van. A dokumentum másolata a D: köteten védhet egy véletlen felülírás ellen. Az SSD teljes meghibásodásakor mindkét példány elveszhet. A mentés ellenőrzéséhez egy próbafájlt külön helyre állítsunk vissza, és nyissuk meg.

[Linux kernel – az ext4 naplója](https://docs.kernel.org/filesystems/ext4/journal.html)

### II.4.14. Felderítő gyakorlat – mit látunk a saját gépünkön?

Az alábbi parancsok adatokat kérdeznek le. Válaszd a saját rendszerednek megfelelő példát. A tényleges kimenet a gép felépítésétől és a hozzáférési jogosultságoktól függ.

**Windows – PowerShell**

```powershell
Get-Disk | Select-Object Number, PartitionStyle, Size
Get-Partition | Select-Object DiskNumber, DriveLetter, Size
Get-Volume | Select-Object DriveLetter, FileSystem, SizeRemaining
```

Az első lista lemezeket, a második partíciókat, a harmadik köteteket mutat. A lemez sorszáma alapján ellenőrizd, hogy a C: és a D: ugyanazon a lemezen van-e, ha mindkettő létezik. Egy üres meghajtóbetű-mező önmagában nem hibajelzés.

**Linux – terminál**

```sh
lsblk -o NAME,TYPE,SIZE,FSTYPE,MOUNTPOINTS
df -h .
ls -li
```

Az első parancs a blokkeszközök kapcsolatait mutatja. A második az aktuális könyvtárat tartalmazó fájlrendszer helyfoglalását kéri le. A harmadik a könyvtárbejegyzések mellett az inode-számot is kiírja.

**macOS – Terminál**

```sh
diskutil list
diskutil apfs list
df -h .
```

Keresd meg a fizikai tárolót, az APFS-konténert és a hozzá tartozó köteteket. Ugyanezt a felépítést a Lemezkezelőben az összes eszköz megjelenítésével is tanulmányozhatod.

**Összefoglaló.** Egy kiválasztott dokumentumhoz írd fel az abszolút útvonalat, a kötet vagy csatolási pont nevét, a fájlrendszert és az alatta látható eszközt. Ha hálózati megosztást választottál, a távoli fizikai lemez adatai a saját gépedről nem feltétlenül láthatók.

[PowerShell – Get-Partition](https://learn.microsoft.com/en-us/powershell/module/storage/get-partition) · [Linux – lsblk](https://man7.org/linux/man-pages/man8/lsblk.8.html) · [Labor](09-labor.html) · [II.5. Folyamatok és ütemezés](10-folyamatok.md) · [Tartalomjegyzék](jegyzet.md)
