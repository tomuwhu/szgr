# II.2. Az operációs rendszer architektúrája, kernel és rendszerhívások

### II.2.1. Négy bájt útja

Egy szerkesztő megnyitotta a `menetrend.txt` fájlt. Az első sor eleje `12A;07:45`. A program négy bájtot kér, hogy kiolvassa az első mezőt a pontosvesszővel együtt. Az első négy karakter ASCII-kódolásban valóban négy bájt.

```c
char buf[4];
ssize_t n = read(fd, buf, sizeof buf);
```

A két sorban szereplő `fd` egy korábban megnyitott fájl leírója. A `buf` a program memóriájában lefoglalt hely. A `sizeof buf` itt négy. A visszatérési értékből tudjuk meg, mennyi adat érkezett.

| Réteg | Mit tud a kérésről? |
|---|---|
| Szerkesztő | Az első mező a járat azonosítója. |
| Könyvtári függvény | A program egy leírót, egy címet és egy hosszt adott át. |
| Kernel | Melyik megnyitott objektumhoz tartozik a leíró, és milyen művelet végezhető rajta? |
| Fájlrendszer | A fájl mely részén találhatók a kért bájtok? |
| Eszközkezelés | Milyen átvitelt kell elindítani, ha az adat hiányzik a memóriából? |

**Előzetes kérdés.** Ha az adat már a memóriában van, kell-e még rendszerhívás? A szokásos Linux `read` hívásnál igen. A kernel a gyorsítótárból is kiszolgálhatja a kérést. Ha azonban az alkalmazás saját könyvtári pufferében is megvan a négy bájt, egy magasabb szintű olvasás akár teljesen felhasználói módban elvégezhető.

[Interaktív labor](07-labor.html) · [Futtatható Node.js-példa](07-olvasas.cjs) · [II.1. fejezet](06-operacios-rendszerek.md)

### II.2.2. A rendszermag felépítése

A **kernel** az operációs rendszer központi, kiemelt jogosultságokkal működő része. Egyik feladata a közösen használt erőforrások felügyelete. Másik feladata olyan műveletek biztosítása, amelyekkel a programok a saját jogosultságaik keretei között használhatják ezeket az erőforrásokat.

Egy általános célú rendszerben a következő feladatköröket különíthetjük el. A pontos elhelyezésük architektúránként változik.

| Alrendszer | Milyen kérdésben dönt vagy működik közre? |
|---|---|
| Ütemező | Melyik futásra kész szál kapja a következő időszakot? |
| Memóriakezelő | Melyik címtartományhoz férhet hozzá az adott folyamat? |
| Fájlkezelési réteg | Mit jelent a 3-as leíró ebben a folyamatban? |
| I/O-alrendszer | Hogyan kerül a kérés az eszközhöz, és hogyan érkezik meg a válasz? |
| Folyamatközi kommunikáció | Hogyan adhat át adatot két elkülönített folyamat? |
| Védelmi mechanizmusok | A kért művelet összhangban van-e a jogosultságokkal? |

**Mechanizmus és szabály.** Egy időzítő megszakítása lehetőséget ad a futó szál félbeszakítására. Az, hogy az ütemező ekkor másik szálat választ-e, már ütemezési döntés. Ugyanarra a hardveres lehetőségre többféle döntési szabály épülhet.

A kernel kódja több helyzetben futhat. Egy rendszerhíváskor a hívó szál nevében dolgozhat. Eszközeseménykor megszakításkezelő futhat. Későbbre halasztott feladatokat külön kernelszálak is végezhetnek. Ezért félrevezető volna a kernelt egyetlen, időnként sorra kerülő alkalmazásként elképzelni.

### II.2.3. A védelmi határ átlépése

Tegyük fel, hogy a szerkesztő címként véletlenül egy másik folyamatban érvényes számot ad át. A szám önmagában nem jogosít fel idegen memória írására. Az aktuális címtér, a lapok hozzáférési engedélyei és a kernel ellenőrzései együtt határozzák meg, használható-e a célterület.

**Felhasználói módban** a processzor korlátozza az érzékeny műveleteket. **Kernelmódban** a megbízható rendszerkód olyan műveleteket is végrehajthat, mint a memórialeképezések kezelése. Ez a kétmódú leírás oktatási egyszerűsítés, egyes architektúrák további jogosultsági szinteket is támogatnak.

| Esemény | Mi változik? |
|---|---|
| A program saját függvényt hív | A vezérlés másik kódrészre kerülhet azonos módban. |
| Rendszerhívás indul | A vezérlés ellenőrzött kernelbelépési pontra kerül. |
| Az ütemező másik szálat választ | A végrehajtáshoz tartozó regiszterállapot és verem változik. |
| Másik folyamat szála indul | A felhasználói címtér is megváltozhat. |

**Módváltás és szálváltás.** Egy gyors rendszerhíváskor A szál felhasználói módból belép a kernelbe, majd ugyanoda tér vissza. Két módváltás történt, miközben végig A maradt az aktuális szál. Másik szálra váltáskor viszont a kernel a mentett végrehajtási állapotot cseréli le.

**Kísérlet.** Az [1. szimulációban](07-labor.html#call) válaszd a gyorsítótár-találatot. Lépj a leíró ellenőrzéséhez, majd az adatmásoláshoz. Figyeld meg, hogy a szál neve közben változatlan.

[Microsoft – User Mode and Kernel Mode](https://learn.microsoft.com/en-us/windows-hardware/drivers/gettingstarted/user-mode-and-kernel-mode)

### II.2.4. Monolitikus, moduláris és mikrokerneles felépítés

Egy fájl olvasásához fájlrendszeri kód szükséges. Hol fusson ez a kód? A válasz meghatározza, hogy a kérés továbbításához elegendő-e egy belső függvényhívás, vagy elkülönített szolgáltatást kell megszólítani.

**Monolitikus kernel.** A fájlrendszer, a memóriakezelő és sok illesztőprogram ugyanabban a kiemelt végrehajtási tartományban működik. Közvetlenül hívhatják egymás belső műveleteit. Egy súlyos memóriahiba ugyanakkor más kernelösszetevőket is érinthet.

**Modularitás.** A Linux sok funkciója külön betölthető kernelmodulként is megvalósítható. A modul telepítési és szervezési egység. A betöltött modul továbbra is kerneljogosultságokkal futhat. A monolitikus és a moduláris jelző ezért egyszerre is igaz lehet.

**Mikrokernel.** A kiemelt magban a működéshez szükséges alapmechanizmusok maradnak, például a szálkezelés és az üzenetátadás. A fájlszolgáltatás külön folyamatba helyezhető. Az elkülönítés újraindítási lehetőséget kínál, de a nyitott fájlok és félbemaradt műveletek helyreállítását külön meg kell tervezni.

| Szempont | Kernelbeli fájlrendszer | Külön fájlszerver |
|---|---|---|
| Kapcsolat | belső hívások | folyamatközi kommunikáció |
| Memória | közös kerneltartomány | elkülönített szervercímtér |
| Hiba lehetséges hatása | teljes rendszer | szolgáltatás és kliensei |

**2. kísérlet.** A [laborban](07-labor.html#ipc) hasonlítsd össze mindkét útvonalat bekapcsolt szolgáltatáshibával is. A lépések száma szemléltető adat. A tényleges sebességhez mérésekre lenne szükség.

### II.2.5. Három rendszer, három szervezési példa

**Linux.** A virtuális fájlrendszer, a VFS közös műveleti felületet nyújt a különböző fájlrendszerekhez. Egy program ugyanazzal a `read` függvénnyel olvashat különböző háttértárolókon lévő fájlokból. A konkrét megvalósítást az adott megnyitott objektumhoz tartozó műveletek határozzák meg.

**Windows NT.** A felhasználói alkalmazás például a Win32 `ReadFile` felületét használja. A rendszer kernelmódú összetevői között az I/O-kezelő, a memóriakezelő és az illesztőprogramok együttműködnek. A kérés több illesztőprogram-rétegen haladhat át. A dokumentált alkalmazási felület használatához a programozónak nem kell ismernie az egyes kernelverziók belső hívásszámait.

**Apple XNU.** A macOS és az iOS alapját adó XNU a Mach, a BSD-eredetű összetevők és az I/O Kit megoldásait egyesíti. A Mach eredetű mechanizmusok jelenlétéből önmagában nem következik, hogy minden fájlművelet külön felhasználói folyamatban fut.

A **hibrid kernel** elnevezést többféle eredetű szervezési megoldás együttes alkalmazására használják. A címke helyett egy konkrét kérésnél vizsgálható tényekből érdemes kiindulni. Melyik kód fut kiemelt módban? Hol húzódik címtérhatár? Melyik komponens cserélhető a többitől függetlenül?

**Ellenpélda.** Két rendszer ugyanazt a POSIX-szerű alkalmazási felületet kínálhatja eltérő belső architektúrával. Egy sikeresen lefordított program még nem bizonyít semmit a fájlszerver elhelyezéséről.

[Linux VFS](https://docs.kernel.org/filesystems/vfs.html) · [Windows kernelmódú összetevők](https://learn.microsoft.com/en-us/windows-hardware/drivers/kernel/overview-of-windows-components) · [Apple XNU](https://github.com/apple-oss-distributions/xnu) · [QNX mikrokernel](https://qnx.com/developers/docs/8.0/com.qnx.doc.neutrino.sys_arch/topic/kernel_SERVICES.html)

### II.2.6. API, ABI és a rendszerhívás gépi szintje

Az **API** a programozó számára látható műveleteket és használatuk szabályait adja meg. Az **ABI** a lefordított kód együttműködésének gépi szintű megállapodásait rögzíti. Ide tartozhat a paraméterek helye, az adatok mérete és a visszatérési érték átadása.

A Linux C könyvtárában az olvasás felülete a következő.

```c
#include <unistd.h>
ssize_t read(int fd, void *buf, size_t count);
```

A `size_t` előjel nélküli mérettípus. Az `ssize_t` előjeles, így a beolvasott mennyiség mellett a hibát jelző −1 is ábrázolható. A mutató azt jelzi, hová kell másolni az adatokat.

**Konkrét példa Linuxon, x86-64 architektúrán.** A szokásos 64 bites rendszerhívási megállapodás szerint az alábbi regiszterek vesznek részt az első három argumentum és az eredmény átadásában.

| Regiszter | Szerep a példában |
|---|---|
| RAX belépéskor | a rendszerhívás azonosítója |
| RDI | a fájlleíró, például 3 |
| RSI | a célpuffer kezdőcíme |
| RDX | a kért mennyiség, például 4 |
| RAX visszatéréskor | a nyers eredmény vagy hibajelzés |

A `syscall` gépi utasítás átadja a vezérlést a beállított kernelbelépési pontnak. A könyvtári burkolófüggvény a nyers hibakódot a szokásos −1 visszatérési értékre és `errno` hibakódra alakítja. Más processzorokon eltérhetnek a regiszterek és a belépő utasítások.

A JavaScript `fetch` művelete magasabb szintű API. Egyetlen hívásához több hálózati és időzítési művelet társulhat.

[Linux – syscall(2), architektúránkénti megállapodások](https://man7.org/linux/man-pages/man2/syscall.2.html)

### II.2.7. Rendszerhívás, kivétel és megszakítás

A processzor többféle esemény miatt kerülhet a rendszermag kódjába. A különbség megértéséhez azt kell megvizsgálnunk, mi indította el az eseményt, és az éppen végrehajtott utasításhoz kötődik-e.

| Esemény | Kiváltó ok | Példa |
|---|---|---|
| Rendszerhívás | A program szándékosan szolgáltatást kér. | Fájl olvasása |
| Szinkron kivétel | Az aktuális utasítás végrehajtása során keletkező esemény | Laphiba memóriaeléréskor |
| Külső megszakítás | A futó utasítássortól független hardveres esemény | A tároló befejezte az adatátvitelt. |

A kategóriák gépi megvalósítása összefügghet. Egyes architektúrákon a rendszerhívás is szinkron kivételként jut a kernelhez. A táblázat a kiváltó okokat választja szét.

**Egy laphiba két lehetséges vége.** Az alkalmazás egy számára érvényes, de még elő nem készített lapra hivatkozik. A rendszer létrehozhatja a megfelelő leképezést, majd az utasítás újrapróbálható. Ha ugyanaz az utasítás tiltott címre próbál írni, a rendszer hibát jelezhet a folyamatnak, amely megfelelő kezelés hiányában leállhat.

**Ki kérte a megszakítást?** A szál olvasást indít, majd várakozik. Közben B számol. A háttértár a B által végzett számítás közepén jelzi, hogy A adatai megérkeztek. A megszakítás pillanatában tehát B futott, bár az olvasást A kezdeményezte.

A befejezés után A ismét futásra kész lehet. Az, hogy mikor kapja meg ténylegesen a processzort, már az ütemező döntése. A laborban erre külön lépés szolgál.

### II.2.8. A fájlleíró mögötti objektumok

A Unix-szerű rendszerekben a **fájlleíró** egy folyamatban értelmezett kis nemnegatív egész. Egy másik folyamatban ugyanaz a szám egészen másik objektumot jelölhet. A 0, 1 és 2 leíró szokásosan a szabványos bemenet, kimenet és hibakimenet.

A leíró egy megnyitott fájlleírásra hivatkozik. Ez az objektum tárolhatja a pillanatnyi fájlpozíciót és a megnyitáshoz tartozó állapotjelzőket. Az azonos fájlnév még nem jelenti azt, hogy az olvasók ugyanazt a pozíciót használják.

**3. kísérlet.** A [fájlpozíció-labor](07-labor.html#read) fájlja `ABCDEFGHIJ`. Kérj négy bájtot először a 3-as, majd a 4-es, végül ismét a 3-as leíróval.

| Művelet | Másolás `dup` segítségével | Két külön `open` |
|---|---|---|
| olvasás a 3-asról | ABCD | ABCD |
| olvasás a 4-esről | EFGH | ABCD |
| olvasás a 3-asról | IJ | EFGH |
| következő olvasás a 4-esről | 0 bájt | EFGH |

A `dup` új leírót hoz létre ugyanarra a megnyitott fájlleírásra. Ezért az első esetben mindkét leíró ugyanazt a pozíciót lépteti. A két külön megnyitásnál a pozíciók egymástól függetlenek.

**Mi marad a lezárás után?** Nyisd újra a mintát, majd a `dup` esetben olvass egyszer a 3-asról és zárd le. A 4-es továbbra is használható, és EFGH következik. A lezárt 3-as leíróval végzett újabb kísérlet hibát ad, amíg a számot nem osztják ki ismét.

[Linux – dup(2)](https://man7.org/linux/man-pages/man2/dup.2.html)

### II.2.9. Az olvasás sikeres, rövid vagy hibás eredménye

A `read` harmadik argumentuma felső korlát. Ha négy bájtot kértünk, a kétbájtos válasz is lehet sikeres. A fájl utolsó két karakterénél pontosan ezt láttuk a laborban.

| Eredmény | Jelentés pozitív hosszúságú kérésnél, szokásos fájlon |
|---|---|
| $n>0$ | A puffer első $n$ bájtja az új adat. |
| $n=0$ | Az aktuális pozíción fájlvéghez értünk. |
| $n=-1$ | Hiba történt, az `errno` ad további információt. |

Az alábbi POSIX C függvény legfeljebb 256 bájtot olvas egyszerre. A példa az eredmény feldolgozására összpontosít, a hívó adja át a megnyitott fájl leíróját.

```c
#include <unistd.h>
#include <errno.h>
#include <stdio.h>

int olvas(int fd) {
    unsigned char buf[256];
    for (;;) {
        ssize_t n = read(fd, buf, sizeof buf);
        if (n > 0) {
            printf("%zd bajt\n", n);
            continue;
        }
        if (n == 0) return 0;
        if (errno == EINTR) continue;
        perror("read");
        return 1;
    }
}
```

Az `EINTR` esetében a műveletet jel szakította meg adatátadás előtt, ezért a kód újrapróbálja. Egy érvénytelen leíróhoz tartozó `EBADF` hibánál az azonnali ismétlés nem javítaná ki a leírót.

**Buktató.** A `read` nem tesz automatikusan lezáró nulla bájtot a szöveg végére. A négybájtos `12A;` mezőt ezért a visszakapott hossz alapján dolgozzuk fel. A puffer többi része korábbi olvasásból származó adatot is tartalmazhat.

[Linux – read(2)](https://man7.org/linux/man-pages/man2/read.2.html)

### II.2.10. Folyamatközi kommunikáció és várakozás

Az **IPC** (interprocess communication) külön folyamatok együttműködését teszi lehetővé. Ha az egyik folyamatban egy puffer címe 4096, ebből még nem derül ki, mit látna ugyanazon a virtuális címen a másik folyamat.

| Megoldás | Mit adnak át? | Példa |
|---|---|---|
| Csővezeték | bájtfolyamot | egy keresőprogram eredménye egy rendező bemenetére kerül |
| Üzenetküldés | elkülönített kérést és választ | kliens és fájlszolgáltatás |
| Megosztott memória | közösen leképezett adattartományt | képkockák átadása két feldolgozó között |
| Socket | protokolltól függő adatfolyamot vagy üzeneteket | helyi vagy távoli kiszolgáló |

A megosztott memória csökkentheti a másolások számát. A két félnek viszont meg kell egyeznie arról, mikor tekinthető késznek az adat. Ha az olvasó a képkocka felének megírásakor már megkezdi a megjelenítést, két különböző pillanat adatai keveredhetnek.

**Blokkoló olvasás.** Egy üres csőből adatot kérő szál várakozhat, amíg van még nyitott íróvég. Ha minden íróvég bezárult, és minden adat elfogyott, az olvasó fájlvéget kap. Egy véletlenül nyitva hagyott íróvég ezért megakadályozhatja a befejezést.

**Nem blokkoló olvasás.** Ha az író még létezik, de adat most nincs, a hívó például `EAGAIN` jelzést kaphat. Ez különbözik a fájlvégtől. A program más munkát végezhet vagy értesítést várhat.

**Kapcsolat az I.4-06. résszel.** A JavaScript Promise segítségével későbbi eredményt kezelünk. A futtatókörnyezet ezt eseményértesítéssel vagy háttérben dolgozó szállal is megvalósíthatja. Az alkalmazás szintjén látott aszinkron viselkedésből nem olvasható ki közvetlenül a kernel működése.

### II.2.11. Futtatható olvasási példa Windows, Linux és macOS alatt

A [07-olvasas.cjs](07-olvasas.cjs) program Node.js alatt fut. Saját forrásfájlját nyitja meg csak olvasásra. A projektmappában a `node 07-olvasas.cjs` parancs indítja. A böngésző konzoljában a Node.js fájlkezelési modulja nem áll rendelkezésre.

```js
const fs = require("node:fs");
const fd = fs.openSync(__filename, "r");
const buf = Buffer.alloc(8);
try {
  for (let i = 0; i < 3; i++) {
    const n = fs.readSync(fd, buf, 0, buf.length, null);
    if (n === 0) break;
    console.log(n, JSON.stringify(buf.toString("utf8", 0, n)));
  }
} finally {
  fs.closeSync(fd);
}
```

A `__filename` az aktuális CommonJS-fájl útvonala. A `Buffer.alloc(8)` nyolc bájt helyet foglal. A `readSync` harmadik argumentuma a célpuffer kezdőeltolása. Az utolsó `null` azt jelzi, hogy az olvasás a fájl aktuális pozícióját használja és lépteti.

| Hívás | Fájlpozíció előtte | Nyolc beolvasott karakter |
|---|---:|---|
| 1. | 0 | `const fs` |
| 2. | 8 | ` = requi` |
| 3. | 16 | `re("node` |

A `finally` blokk hiba esetén is megkísérli a lezárást. A példa eleje ASCII-karakterekből áll. Általános UTF-8 szövegben egy több bájtos karakter két olvasás határára eshet, ezért folytonos dekódolásra lehet szükség.

**Próba.** A `null` helyére írj 0-t. Így minden olvasás ugyanarról a fájlpozícióról indul. A háromszori ismétlés most három azonos részletet ad.

[Node.js fájlkezelés](https://nodejs.org/api/fs.html) · [Windows ReadFile](https://learn.microsoft.com/en-us/windows/win32/api/fileapi/nf-fileapi-readfile)

### II.2.12. A rendszerhívások költsége és a pufferelés

Tegyük fel, hogy 4096 bájt olvasható adatunk van, és a fájlméretet előre ismerjük. Minden hívásnak van egy állandó költsége, ezenfelül a másolt bájtokért is fizetünk. A modellben nincs eszközvárakozás, és a fájl végéig minden kérés teljesül.

Legyen $N$ az összes bájt száma, $b$ a puffer mérete, $c$ egy hívás állandó költsége, $d$ egy bájt másolási költsége. Az utolsó rész rövidebb lehet, ezért felfelé kerekítünk.

$$H=\left\lceil\frac{N}{b}\right\rceil,\qquad T=Hc+Nd.$$

| Puffer | Hívások | Költség, ha $c=20$ és $d=1$ |
|---:|---:|---:|
| 1 bájt | 4096 | 86 016 |
| 64 bájt | 64 | 5 376 |
| 256 bájt | 16 | 4 416 |
| 4096 bájt | 1 | 4 116 |

**4. kísérlet.** A [laborban](07-labor.html#cost) válassz 1000 bájtot és 256 bájtos puffert. Három teljes blokk után $1000-768=232$ bájt marad. Négy adatot adó hívással a költség 1080 egység. Ha a II.2.9. alfejezet ciklusához hasonlóan külön olvasással keressük a fájl végét, egy további hívást is számolnunk kell.

**Miért ne használjunk mindig óriási puffert?** Sok párhuzamos kérésnél a memóriaköltségek összeadódnak. Egy interaktív alkalmazás válaszidejét ronthatja, ha túl sokáig vár az adatok összegyűjtésére. A táblázat egyetlen költségmodellt mutat.

**Zárófeladat.** Ha egy program 4096 bájtot olvas egyetlen hívással, hány fizikai lemezművelet történt? Az adatokból nem dönthető el. Gyorsítótár-találatnál akár nulla, máskor több művelet is szükséges lehet.

[Labor](07-labor.html) · [II.3. Grafikus felhasználói felületek](08-gui.md) · [Tartalomjegyzék](jegyzet.md)
