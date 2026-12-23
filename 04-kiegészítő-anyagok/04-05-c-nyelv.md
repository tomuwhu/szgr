# I.4-05. A C nyelvtől a konzolalkalmazásig

### 1. Miért született meg a C?

Hány szövegfájl van egy könyvtárban az összes almappájával együtt? A feladat egyetlen számmal megválaszolható, mégis szükségünk lesz karakterláncokra, függvényekre, mutatókra, operációs rendszer által biztosított szolgáltatásokra és hibakezelésre. A fejezet végére saját parancsunk lesz.

```text
fajlszam "minta" txt
4
```

A C a Bell Labsban, a Unix fejlesztésével összefüggésben alakult ki. A korai Unix gépközeli kódja erősen kötődött a hardverhez. A cél olyan nyelv volt, amelyben a memória és a gépi adatok hatékonyan kezelhetők, miközben a program jelentős része más gépen is újrafordítható.

| Időszak | Mérföldkő |
|---|---|
| 1960-as évek vége | Martin Richards BCPL nyelve, majd Ken Thompson B nyelve készíti elő a C kialakulását. |
| 1970-es évek eleje | Dennis Ritchie a B továbbfejlesztésével kialakítja a C típusrendszerét és fordítóját. |
| 1973 | A Unix rendszermag jelentős részét újraírják C-ben. |
| 1978 | Brian Kernighan és Dennis Ritchie könyvének első kiadása közös nyelvi referenciát ad. |
| 1989–1990 | Megjelenik az ANSI, majd az ISO szabvány. |
| Későbbi kiadások | C99, C11, C17 és C23. A példaprojekt C17-et használ. |

A projekt jól mutatja a hordozhatóság határát. A fájlnevek vizsgálata közös, a könyvtár tartalmát viszont más rendszerfüggvényekkel kérjük le Windowson és Linuxon.

[Ritchie visszatekintése](https://www.bell-labs.com/usr/dmr/www/chist.html) · [WG14 – a C szabványosítása](https://www.open-std.org/jtc1/sc22/wg14/) · [Mintaprojekt](04-05-fajlszam.zip)

### 2. Az első program és a végrehajtás kezdete

Mentsük el az alábbi programot `hello.c` néven. A forrásfájl egyszerű szöveg. A fordító ebből készít a célgépen végrehajtható kódot, a szerkesztőprogram pedig a kód módosítására szolgál.

```c
#include <stdio.h>

int main(void) {
    int almappak = 3;
    printf("Almappak szama: %d\n", almappak);
    return 0;
}
```

A `#include` előfeldolgozási utasítás. A `stdio.h` szabványos fejléc többek között a `printf` deklarációját teszi elérhetővé. A `main` a szokásos hosztolt C-program belépőfüggvénye. A `void` itt azt jelenti, hogy nem kérünk argumentumokat. Az `int` a visszaadott érték típusa.

A `printf` formátumszövegében a `%d` helyére az utána átadott `int` érték kerül. A `\n` új sort kezd. A szövegliterált kettős idézőjel, a függvénytörzset kapcsos zárójel határolja. Az értékadást és a visszatérést pontosvessző zárja.

**Windows, Visual Studio Developer Command Prompt**

```text
cl /nologo /std:c17 /W4 hello.c
.\hello.exe
```

**Linux vagy macOS, telepített C-fordítóval**

```sh
cc -std=c17 -Wall -Wextra hello.c -o hello
./hello
```

A kiírt 3 az alkalmazás adata. A `return 0` a sikeres befejezést jelzi a hívó környezetnek. Ezt a kettőt a fájlszámlálónál is külön kezeljük. Ha négy fájlt találunk, a kimenet 4, a sikeres kilépés kódja továbbra is 0.

### 3. Típusok, kifejezések és vezérlési szerkezetek

Egy aktuális könyvtár öt bejegyzését már megvizsgáltuk. A következő tömbben az 1 megfelelő fájlt, a 0 egyéb bejegyzést jelöl.

```c
int talalat[] = {1, 0, 1, 1, 0};
size_t n = sizeof talalat / sizeof talalat[0];
int db = 0;
for (size_t i = 0; i < n; ++i) {
    if (talalat[i] == 1) {
        ++db;
    }
}
printf("%d\n", db);
```

A részletet a `main` belsejébe írhatjuk a `stdio.h` beillesztése után. Az index nulláról indul, az utolsó érvényes index `n-1`. A feltétel minden kör előtt lefut, az `++i` minden kör után eggyel növeli az indexet. A végső számláló 3.

| Típus vagy jelölés | Szerep a programban |
|---|---|
| `char` | egy bájt, például egy ASCII-karakter |
| `int` | egész érték, például az argumentumok száma |
| `size_t` | méretek és tömbindexek előjel nélküli típusa |
| `bool` | C17-ben a `stdbool.h` fejlécen keresztül használt logikai típus |
| `uintmax_t` | a szabványos előjel nélküli egész típusok értékeit befogadó számlálótípus |

Az `=` értéket ad, a `==` összehasonlít. A `&&` két feltétel együttes teljesülését kívánja meg, a `||` legalább az egyikét. A jobb oldal csak szükség esetén értékelődik ki. Ezt használjuk majd az argumentumok biztonságos ellenőrzésére.

**Határeset.** Ha öt elem helyett a ciklus hatot olvasna, a hatodik indexhez nem tartozna tömbelem. C-ben a határon túli olvasás viselkedése nem definiált. A fordító nem köteles ezt futáskor jelezni.

### 4. Karakterláncok, mutatók és függvények

A C-ben a szokásos karakterlánc végét nulla értékű karakter jelöli. Az `"ora.txt"` hét látható karakteréhez a memória nyolcadik bájtjában még egy lezáró nulla tartozik.

| Index | 0 | 1 | 2 | 3 | 4 | 5 | 6 | 7 |
|---|---|---|---|---|---|---|---|---|
| Érték | o | r | a | . | t | x | t | `\0` |

A következő függvény megkeresi az utolsó pontot, és visszaadja a pont címét. A `NULL` azt jelzi, hogy nincs találat.

```c
const char *utolso_pont(const char *nev) {
    const char *pont = NULL;
    for (const char *p = nev; *p != '\0'; ++p) {
        if (*p == '.') pont = p;
    }
    return pont;
}
```

A `p` címet tárol, a `*p` az ott elérhető karakter. Az `++p` a következő karakterre lép. A `const` miatt ezen a mutatón keresztül nem írjuk át a szöveget. A visszatérő pointer az eredeti karakterlánc belsejére mutat. Csak addig használható, amíg az eredeti tároló él.

**Miért az utolsó pont?** A `terv.pdf.txt` fájl első pontja után `pdf.txt`, az utolsó után `txt` következik. A találat ellenőrzése után a `pont + 1` címről kezdhetjük az összehasonlítást.

A `sizeof` a teljes helyi karaktertömbön a lezáró nullát is számolja. A `strlen` a lezáró nulla előtti bájtokat számolja. Függvényparaméterként kapott `const char *nev` esetén a `sizeof nev` csak a mutató méretét adja.

**Kapcsolódás.** A [láncolt listáknál](04-04-adatszerkezetek.md) a mutató egy következő csomópontot azonosított. Itt egy karakter helyét őrzi.

### 5. A parancssori paraméterek – argc és argv

A konzolprogramot ugyanazzal a végrehajtható fájllal több könyvtáron is használhatjuk. Az adatokat indításkor adjuk át. A parancsértelmezőben a szóközt tartalmazó útvonalat idézőjelekkel fogjuk össze.

```text
.\fajlszam.exe "minta\Képek és ábrák" .TXT
```

| Kifejezés | Jelentés a példában |
|---|---|
| `argc` | 3, a program indítási nevével együtt |
| `argv[0]` | a program indításához tartozó név vagy útvonal |
| `argv[1]` | `minta\Képek és ábrák` |
| `argv[2]` | `.TXT` |
| `argv[3]` | `NULL`, az argumentumtömb vége |

Egy egyszerű paramétervizsgáló program kiírja az argumentumokat. A forrásban a hagyományos `main` alakot látjuk.

```c
#include <stdio.h>
int main(int argc, char *argv[]) {
    for (int i = 0; i < argc; ++i)
        printf("argv[%d] = %s\n", i, argv[i]);
    return 0;
}
```

A fájlszámláló először az `argc != 3 || !argv[1][0]` feltételt vizsgálja. Ha nincs pontosan három elem, a második feltétel már nem fut le. Így hiányzó útvonalnál sem próbálunk beleolvasni egy nem létező szövegbe.

A Windowsra fordított mintaprogram a Microsoft `wmain` belépési pontját és széles karaktereket használ az ékezetes útvonalakhoz. A POSIX-változat `main` és `char *argv[]` alakban indul. A paraméterek sorszáma mindkét változatban ugyanaz.

**Próba.** Mi változik, ha elhagyjuk az idézőjeleket? A három szóból álló útvonal külön argumentumokra esik szét, ezért a program használati útmutatóval kilép.

### 6. A projekt szerkezete és a .h fájl szerepe

A [mintaprojekt](04-05-fajlszam.zip) kibontása után abban a mappában dolgozzunk, amelyben a `main.c` található. A négy forrásállomány külön feladatot kapott.

| Állomány | Feladat |
|---|---|
| [main.c](04-05-fajlszam/main.c) | argumentumok, eredmény és kilépési kód |
| [fajlszam.h](04-05-fajlszam/fajlszam.h) | közös típusok és függvénydeklarációk |
| [szuro.c](04-05-fajlszam/szuro.c) | a kiterjesztés ellenőrzése és összevetése |
| [bejar.c](04-05-fajlszam/bejar.c) | könyvtárkezelés, rekurzió, erőforrások lezárása |

A fejléc lényegi deklarációi az alábbiak. A `Kar` a projekt saját típusneve, amely Windowson `wchar_t`, a másik ágon `char`.

```c
bool ervenyes(const Kar *ext);
bool egyezik(const Kar *nev, const Kar *ext);
bool bejar(const Kar *mappa, const Kar *ext, uintmax_t *db);
```

A deklaráció megadja, milyen típusú adatot fogad és ad vissza a függvény. A definíció tartalmazza a végrehajtandó utasításokat. A `main.c` fordításakor a fordító a fejlécből ellenőrizheti a `bejar` hívását, miközben annak törzse másik fájlban van.

A `#include "fajlszam.h"` saját fejlécet illeszt be. A `#ifndef FAJLSZAM_H`, `#define FAJLSZAM_H` és `#endif` együtt megakadályozza, hogy ugyanazon fordítási egységen belül újra feldolgozzuk a fejléc tartalmát.

A `static` jelölésű segédfüggvények csak saját fordítási egységükben érhetők el. A belső útvonal-összeállító függvényt így nem kell minden más modul számára láthatóvá tenni.

### 7. A feladat pontosítása és a kiterjesztés vizsgálata

A program az első argumentumban megadott mappa saját fájljait és a belőle elérhető valódi alkönyvtárak fájljait vizsgálja. A második argumentum egyetlen kiterjesztés. Írható kezdőponttal vagy anélkül. A latin ábécé ékezet nélküli A–Z betűit a program kis- és nagybetűtől függetlenül hasonlítja össze.

| Bejegyzés | Számít `txt` esetén? | Indok |
|---|---|---|
| `ora.txt` | igen | teljes egyezés |
| `LEÍRÁS.TXT` | igen | a végződés kisbetűsítve azonos |
| `terv.pdf.txt` | igen | az utolsó pont dönt |
| `archiv.txt` könyvtár | nem | a tartalmát viszont bejárjuk |
| `.txt` | nem | az első pont előtt nincs névrész |
| `README` | nem | nincs pont |
| `ora.txt.bak` | nem | az utolsó kiterjesztés bak |

A `main.c` a második argumentum elején egyetlen opcionális pontot átugrik. A `szuro.c` visszautasítja az üres végződést, a további pontot, az útvonal-elválasztókat, a csillagot és a kérdőjelet. A `*.txt` keresőminta helyett `txt` írandó.

```c
const Kar *p = pont + 1;
while (*p && *ext && kisbetu(*p) == kisbetu(*ext)) {
    ++p;
    ++ext;
}
return !*p && !*ext;
```

A két mutató egyszerre halad. Ha az egyik szöveg előbb véget ér, az eredmény hamis. Ezért a `txt2` nem számít `txt` találatnak.

**Mit számolunk?** Fájlneveket. Ha egyetlen fájlobjektumnak két különböző, megfelelő kiterjesztésű hard linkje van, két bejegyzést kapunk. A fájlok tartalmát nem kell megnyitni.

### 8. A rekurzió és a közös számláló

Egy könyvtár fájlszámát a közvetlen találatok és az alkönyvtárak találatainak összege adja. Jelölje $D(m)$ az $m$ közvetlen alkönyvtárainak halmazát, $L(m)$ a közvetlenül ott talált megfelelő fájlok számát.

$$F(m)=L(m)+\sum_{d\in D(m)}F(d).$$

A legegyszerűbb eset egy alkönyvtár nélküli mappa. Ekkor az összeg üres, az eredmény $L(m)$. Teljesen üres könyvtárra nullát kapunk. Külön mélységhatár helyett a véges könyvtárfa levelei adják az alapesetet.

```text
bejár(mappa, kiterjesztés, számláló címe):
    nyisd meg a mappát
    minden bejegyzésre:
        ha saját vagy szülőmappa, hagyd ki
        ha kerülendő hivatkozás, hagyd ki
        ha alkönyvtár, járd be ugyanazzal a számlálóval
        ha megfelelő fájl, növeld a számlálót
    zárd le a mappát
```

A `main` helyi változója `uintmax_t db = 0;`. Az első hívás `bejar(argv[1], ext, &db)`. A függvényen belül a `db` paraméter már cím, ezért a következő szintre ugyanazt a `db` értéket adjuk tovább. Az `&db` itt már egy mutató címét jelentené.

**Három hasonló kifejezés.** A `*db` az aktuális darabszám. A `++*db` a címen tárolt számot növeli. A `db++` ezzel szemben a mutatót léptetné. A program a növelés előtt ellenőrzi a `UINTMAX_MAX` határt.

A `bejar` visszatérési értéke logikai sikerjelzés. A darabszám ettől elkülönül, így a nulla találat és a sikertelen bejárás megkülönböztethető.

### 9. A könyvtárkezelés rendszerfüggő része

Az ISO C szabványos fájlkezelési műveletei között nincs általános könyvtárfelsoroló függvény. A `bejar.c` ezért a `#ifdef _WIN32` feltétellel két megvalósításból választ fordításkor.

| Feladat | Windows | Linux és macOS, POSIX |
|---|---|---|
| Felsorolás kezdete | `FindFirstFileW` | `opendir` |
| Következő bejegyzés | `FindNextFileW` | `readdir` |
| Típus vizsgálata | `dwFileAttributes` | `lstat` és a típustesztelő makrók |
| Lezárás | `FindClose` | `closedir` |

**Windows.** A keresési minta a mappa neve és a `*` jel. Az első sikeres hívás már érvényes bejegyzést ad, ezért a feldolgozás `do ... while` ciklussal kezdődik. Ha rögtön a következő elemet kérnénk, az első lemaradna. A felsorolás végén az `ERROR_NO_MORE_FILES` a szabályos befejezést jelzi.

**POSIX.** A `readdir` bejegyzésenként adja a nevet. A `NULL` jelenthet befejezést vagy hibát. Ezért a program minden olvasás előtt nullázza az `errno` értékét, és sikertelen olvasásnál ellenőrzi. Az `lstat` a szimbolikus link saját típusát is felismeri.

A `.` ugyanarra a könyvtárra, a `..` a szülőre vezetne. Ezeket a bejárás kihagyja. A mintaprogram a bejárt mappákon belül a POSIX szimbolikus linkeket és a Windows reparse point bejegyzéseket is kihagyja. Így egy visszamutató könyvtárhivatkozás nem vezeti újra ugyanarra az ágra. Windows alatt ezzel egyes felhőben tárolt állományok is kimaradhatnak.

[Microsoft – FindFirstFileW](https://learn.microsoft.com/en-us/windows/win32/api/fileapi/nf-fileapi-findfirstfilew) · [Linux – readdir](https://man7.org/linux/man-pages/man3/readdir.3.html)

### 10. A mintakönyvtár bejárása lépésenként

A [projektcsomag](04-05-fajlszam.zip) a források mellett az alábbi szerkezetű `minta` könyvtárat is megadja.

```text
minta/
├── ora.txt
├── terv.pdf.txt
├── .txt
├── Képek és ábrák/
│   ├── rajz.svg
│   └── LEÍRÁS.TXT
└── archiv.txt/
    └── 2025/
        ├── regi.TxT
        └── README
```

A gyökérben két fájl felel meg a `txt` feltételnek. A képek mellett egy leírás található, az archívumban egy korábbi szöveg. A visszatérési sorrend az alábbi táblázat szerint alakulhat.

| Aktív hívás | Történés | Közös számláló |
|---|---|---:|
| minta | a közvetlen fájlok után | 2 |
| Képek és ábrák | a leírás megtalálásakor | 3 |
| minta | az első alkönyvtár után | 3 |
| archiv.txt | belépés a könyvtárba | 3 |
| 2025 | a régi jegyzet megtalálásakor | 4 |
| minta | a bejárás végén | 4 |

**Kísérlet.** A [rekurziós laborban](04-05-labor.html) válaszd a `minta` könyvtárat és a `txt` kiterjesztést. A 2025 mappánál három aktív bejárás látható. Lépj vissza a szülőhöz. A hívási verem rövidül, a számláló megtartja az értékét.

A valós fájlrendszer más sorrendben is visszaadhatja a bejegyzéseket. Ha a könyvtár tartalma nem változik és minden ág olvasható, a végeredmény sorrendtől függetlenül négy.

### 11. Fordítás, összeszerkesztés és futtatás

Nyiss parancssort a kibontott projekt könyvtárában. Windows alatt a Visual Studio C++ fejlesztői eszközeit tartalmazó Developer Command Prompt állítja be a `cl` fordító és a rendszerkönyvtárak elérési útját.

**Windows – külön fordítás, majd linkelés**

```text
cl /nologo /std:c17 /utf-8 /W4 /MT /c main.c szuro.c bejar.c
link /OUT:fajlszam.exe main.obj szuro.obj bejar.obj
.\fajlszam.exe "minta" txt
.\fajlszam.exe "minta\Képek és ábrák" .TXT
```

A `/c` kapcsolóval a fordító objektumfájlokat állít elő. A linker a `main.obj` modulból hivatkozott `bejar` szimbólumhoz a `bejar.obj` definícióját rendeli. Ha ez az objektumfájl hiányzik, a fordítás külön-külön még sikeres lehet, az összeszerkesztés viszont hibát jelez.

**Linux vagy macOS – GCC vagy Clang**

```sh
cc -std=c17 -Wall -Wextra -c main.c szuro.c bejar.c
cc main.o szuro.o bejar.o -o fajlszam
./fajlszam "minta" txt
./fajlszam "minta/Képek és ábrák" .TXT
```

A két futtatás várt kimenete 4 és 1. A fejlécet a források beillesztik, külön nem adjuk át a linkernek. Ha a fejlécben egy közös függvény paraméterezése változik, az azt használó forrásokat is újra kell fordítani.

**Fordítás és futtatás között.** Az előfeldolgozó kezeli a `#include` és a feltételes részeket. A fordító és az assembler gépi utasításokat tartalmazó objektumokat készít. A linker feloldja a hivatkozásokat. Indításkor az operációs rendszer betölti a programot, a futtatókörnyezet pedig előkészíti az argumentumokat.

### 12. Hibakezelés, tesztelés és költség

Siker esetén a program kizárólag a darabszámot írja a szabványos kimenetre. Az útmutató és a hibák a `stderr` csatornára kerülnek. A kilépési kód az utolsó futás után PowerShellben a `$LASTEXITCODE`, parancssorban az `echo %ERRORLEVEL%`, Bash alatt az `echo $?` segítségével kérdezhető le.

| Argumentumok | Elvárt eredmény | Kilépési kód |
|---|---|---:|
| `minta txt` | 4 | 0 |
| `minta .TXT` | 4 | 0 |
| `minta svg` | 1 | 0 |
| `minta pdf` | 0 találat | 0 |
| `minta/ora.txt txt` | a kezdőpont fájl | 1 |
| csak `minta` | hiányzó paraméter | 2 |

Ha egy almappa nem olvasható, a program lehetőség szerint folytatja a többi ág feldolgozását. A részösszeget hibajelzéssel együtt közli. A visszaadott 1 jelzi, hogy az eredmény hiányos.

**Idő- és tárigény.** Minden elért könyvtárbejegyzést egyszer vizsgálunk meg. Az útvonalak összeállítása és a nevek összevetése karakterenkénti munkával jár. Ha $N$ a bejegyzésszám, $L$ a feldolgozott és másolt karakterek összes száma, az egyszerű modellben a munka $O(N+L)$. Az eszköz vagy a hálózat várakozási ideje ezen felül jelentkezik.

A legmélyebb ág $h$ szintjén egyszerre $O(h)$ hívás és könyvtárfogantyú lehet aktív. Az útvonalszövegek is helyet foglalnak. Szélsőséges mélység, rendszerkorlát vagy futás közben változó könyvtárfa esetén a tanpélda korlátokba ütközhet.

**Önálló feladat.** Egészítsd ki a számlálót egy másodikkal, amely a bejárt könyvtárakat méri a kezdőmappával együtt. A mintára négy könyvtárat és hét fájlt kell kapnod, közülük négy a `txt` találat.

[Labor](04-05-labor.html) · [Főfejezet](../04-teruletek.md) · [Tartalomjegyzék](../jegyzet.md)
