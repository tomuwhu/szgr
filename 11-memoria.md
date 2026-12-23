# II.6. Memóriakezelés és virtuális memória

### II.6.1. Két folyamat, ugyanaz a cím

Egy szövegszerkesztő két külön folyamatban fut. Az egyikben egy levél, a másikban egy regény van megnyitva. A szöveg első karakterére mutató változó mindkét folyamatban ugyanazt a számot tartalmazhatja. Hogyan olvashat az egyik folyamat mégis egy L, a másik egy R betűt?

A cím értelmét a **címtér** adja meg. A program utasításaiban szereplő virtuális címeket a processzor az éppen érvényes leképezés alapján fordítja fizikai címekre. A két folyamathoz külön leképezés tartozhat, így ugyanaz a szám két különböző memóriahelyet jelölhet.

| Fogalom | Mit azonosít? |
| --- | --- |
| Virtuális cím | Egy bájt helyét a folyamat címterében. |
| Fizikai cím | Egy helyet a gép fizikai címterében, például a RAM-ban. |
| Leképezés | A virtuális tartományhoz rendelt fizikai területet és az elérés feltételeit. |

A kernel alakítja ki a leképezéseket, a hardver pedig minden érintett hozzáférésnél érvényesíti a védelmet. Egy folyamat attól még nem olvashatja el a másik levelét, hogy ismeri a szöveg kezdőcímét.

Az előző fejezetben az ütemező a processzor idejét osztotta el. A memóriakezelőnek más feladata is van. Amíg egy szál várakozik, a változóinak meg kell őrizniük az értéküket. Az operációs rendszer közben áthelyezheti az adatokat, ha a folytatáskor ugyanazon a virtuális címen ismét elérhetővé teszi őket.

### II.6.2. A folyamat címterének felépítése

A címtérben lehetnek egymástól távoli, eltérő célú tartományok és közöttük használaton kívüli részek. A tartományok pontos sorrendje rendszerenként és akár indításonként is változhat.

| Tartomány | Jellemző tartalom | Élettartam |
| --- | --- | --- |
| Programkód | Gépi utasítások | A kód betöltésétől a leképezés megszüntetéséig |
| Statikus adatok | Globális és statikus változók | Általában a program futása |
| Verem (stack) | Hívási keretek, mentett regiszterek | Egy keret rendszerint egy hívás idejére él |
| Dinamikus tár (heap) | Futás közben létrehozott objektumok | A foglalástól a felszabadításig |
| Leképezett fájl | Például egy betöltött könyvtár kódja | A leképezés fennállásáig |

A szövegszerkesztő helyesírás-ellenőrző függvénye visszatérhet úgy, hogy az általa létrehozott hibajegyzék továbbra is megjelenik az ablakban. A hívási keret megszűnik, a dinamikusan tárolt lista viszont megmaradhat. A listára mutató helyi változó és maga a lista két külön objektum.

Egy folyamat szálai rendszerint közös címteret használnak. Mindegyiknek saját hívási verme van, így ugyanannak a függvénynek más-más hívásánál tarthatnak. A saját verem itt használati módot jelent. Érvényes mutató birtokában egy másik szál is hozzáférhet az ott élő objektumhoz.

A megosztás következménye, hogy két szál egyszerre módosíthatja ugyanazt a listát. A lapok írási engedélye mindkét hozzáférést megengedheti. A módosítások sorrendjét külön szinkronizációval kell szabályozni.

### II.6.3. Foglalás és töredezettség

Ha a szerkesztő új bekezdést szúr be, a programnak néhány száz bájtra lehet szüksége. A futtatókörnyezet memóriakiosztója ezt gyakran egy korábban megszerzett nagyobb területből adja ki. Így sok apró foglalást ki tud szolgálni anélkül, hogy minden alkalommal a kernelhez fordulna.

A felszabadítás is több szinten történhet. Egy törölt bekezdés helyét a kiosztó ismét felhasználhatja, miközben az egész terület továbbra is a folyamathoz tartozik. Ezért a program által használt objektumok összmérete csökkenhet úgy, hogy a rendszer által kimutatott RAM-használat változatlan marad.

**Külső töredezettség** akkor keletkezik, ha a szabad hely egymástól elkülönülő darabokra esik. Egy folytonos területeket kiosztó tároló állapota például ilyen lehet.

| Szabad | Foglalt | Szabad | Foglalt | Szabad |
| --- | --- | --- | --- | --- |
| 4 KiB | 8 KiB | 6 KiB | 4 KiB | 2 KiB |

Összesen 12 KiB szabad, a legnagyobb összefüggő tartomány mégis csak 6 KiB. Egyetlen 8 KiB-os blokkot ebből a készletből átrendezés nélkül nem lehet kiadni.

**Belső töredezettség** esetén a már kiosztott egységen belül marad kihasználatlan hely. Ha egy önálló 9 KiB-os tartományt csak egész, 4 KiB-os lapokkal fedhetünk le, három lap szükséges. Az utolsó lapon 3 KiB üresen marad.

A lapozás lehetővé teszi, hogy a virtuálisan szomszédos lapok egymástól távoli fizikai helyekre kerüljenek. A folytonosságot így a címfordítás biztosítja.

### II.6.4. Lapok, lapkeretek és címfordítás

A **lap** a virtuális címtér rögzített méretű egysége. A **lapkeret** ugyanekkora hely a fizikai memóriában. A laptábla nyilvántartja, hogy az adott virtuális laphoz éppen melyik keret tartozik, ha a lap jelen van.

Legyen a lapméret $P$, a virtuális bájtcím $v$. A virtuális lapszámot az egész hányados, a lapon belüli eltolást az osztási maradék adja.

$$
i=\left\lfloor\frac{v}{P}\right\rfloor,\qquad d=v\bmod P
$$

Ha a laptábla az $i$ sorszámú laphoz az $f$ keretet rendeli, akkor a fizikai cím

$$
p=fP+d.
$$

A címfordító egység (MMU) a lapszámot cseréli ki. Az eltolás változatlan, hiszen a lap bájtjainak sorrendje a keretben is ugyanaz.

**A két dokumentum esete.** Legyen a lapméret 4096 bájt, a keresett cím pedig 8205. Ez a nullától számozott 2. lapra esik, a lap elejétől 13 bájtra.

| Folyamat | Virtuális lap | Keret | Fizikai cím |
| --- | --- | --- | --- |
| Levél | 2 | 7 | $7\cdot4096+13=28\,685$ |
| Regény | 2 | 3 | $3\cdot4096+13=12\,301$ |

Mivel $4096=2^{12}$, az eltolást pontosan a cím alsó 12 bitje tartalmazza. A hardver ezért a cím részeit bitcsoportok kiválasztásával is el tudja különíteni. Az eltolás utolsó lehetséges értéke 4095. A következő bájthoz már egy másik lap leképezése szükséges.

### II.6.5. A laptábla és a TLB

A laptáblának is hely kell. Egy 32 bites, bájtcímzésű virtuális címtérben 4 KiB-os lapok mellett $2^{32-12}=2^{20}$ lap lehetséges. Ha minden bejegyzés 4 bájt, egy teljes, egyszintű tábla 4 MiB helyet igényelne akkor is, ha a folyamat csak néhány lapot használ.

A **többszintű laptábla** fa alakú. A virtuális lapszám első bitcsoportja a felső szint bejegyzését választja ki, a következő csoport az onnan elérhető táblában jelöl ki egy elemet. Egy teljesen üres címtartományhoz elegendő lehet egyetlen hiányzó ág. Az alsóbb szintű táblákat csak szükség esetén kell létrehozni.

A fa bejárása több memóriaolvasást is jelenthetne minden egyes adatolvasás előtt. A **TLB** (Translation Lookaside Buffer) a közelmúltban használt címfordításokat és a hozzájuk tartozó jogosultságokat tárolja a processzor közelében.

| Esemény | Következmény |
| --- | --- |
| TLB-találat | A fordítás rendelkezésre áll, a jogosultság ellenőrizhető. |
| TLB-hiány, jelen lévő lap | A laptáblából pótolható a fordítás. |
| Hiányzó lap vagy tiltott művelet | A hardver kivételt jelezhet a kernelnek. |

A TLB-hiány tehát önmagában nem jelent háttértár-elérést. Az adat még a processzor adatgyorsítótárában is ott lehet.

Amikor a kernel megváltoztat egy leképezést, gondoskodnia kell az elavult fordítások érvénytelenítéséről minden érintett magon. Ellenkező esetben az egyik mag még a régi keretbe írhatna, miközben az már egy másik folyamat adatait tartalmazza.

### II.6.6. Igény szerinti lapozás és lapkivétel

Egy nagy dokumentum megnyitásakor először talán csak az első oldalra van szükség. Az **igény szerinti lapozás** lehetővé teszi, hogy a rendszer a fájl hosszához illeszkedő virtuális tartományt hozzon létre, és az egyes részeket csak a hozzáféréskor tegye elérhetővé.

Ha a hardver az aktuális laptáblával nem tud végrehajtani egy memóriahozzáférést, lapkivételt (*page fault*) jelezhet. A kernel a címet, a művelet típusát és a folyamat engedélyezett tartományait együtt vizsgálja.

| Helyzet | A kernel lehetséges válasza |
| --- | --- |
| Első írás új, névtelen memóriába | Nullázott keretet biztosít. |
| A fájl lapja már a RAM-ban van | Beállítja a hiányzó leképezést. |
| A szükséges adat csak háttértáron van | Beolvasást indít, a kérő szál várakozik. |
| Írás véglegesen írásvédett kódterületre | Hozzáférési hibát jelez a folyamatnak. |

Ha a kernel helyre tudja állítani a szükséges állapotot, a félbeszakadt utasítás újra végrehajtható. A háttértárra váró szál helyett az ütemező közben másik futásra kész szálat választhat.

A **cserehely** (*swap*) olyan módosított adatok ideiglenes tárolására is szolgálhat, amelyeknek nincs eredeti fájlbeli példányuk. Egy változatlan fájllap viszont eldobható, mert később újra beolvasható. A virtuális memória cserehely nélkül is biztosítja a címfordítást, a védelmet és a megosztást.

### II.6.7. Lapcsere, lokalitás és munkahalmaz

Ha elfogynak a szabad keretek, a rendszernek helyet kell felszabadítania. A választásnál két költség számít. Mennyibe kerül a jelenlegi tartalom megőrzése, és milyen hamar lesz rá újra szükség? Egy módosított, úgynevezett **piszkos lap** elengedése előtt szükség lehet az adatok kiírására.

| Eljárás | Melyik lapot választja? | Korlát |
| --- | --- | --- |
| FIFO | A legrégebben betöltöttet. | Egy gyakran használt lap is kieshet. |
| LRU | A legrégebben használtat. | A pontos sorrend fenntartása költséges. |
| Clock | Körbejárva az első olyan lapot, amelynek hivatkozási bitje nulla. | A használat idejét csak közelíti. |

A Clock mutatója az egyes értékű bitet törli, és továbblép. Ha a következő körig a program ismét használja a lapot, a hardver újra beállíthatja a bitet. Így a rendszer kevés állapot tárolásával ad újabb esélyt az aktív lapoknak.

Az **időbeli lokalitás** azt jelenti, hogy egy nemrég használt adatra hamarosan ismét szükség lehet. A **térbeli lokalitás** miatt a közeli címek elérése is valószínű. Egy bekezdés ismételt ellenőrzése mindkettőt mutatja.

A **munkahalmaz** az adott időablakban hivatkozott különböző lapok halmaza. Ha a folyamatok aktív lapjai tartósan nem férnek el együtt, a rendszer újra és újra kiszoríthatja a hamarosan szükséges lapokat. Ezt a jelenséget vergődésnek (*thrashing*) nevezzük. Ilyenkor kevesebb egyidejű feladat mellett akár több munka is elkészülhet ugyanannyi idő alatt.

### II.6.8. Megosztás és a memóriahasználat értelmezése

A két szerkesztőpéldány ugyanazokat az utasításokat hajtja végre. A program változatlan kódlapjaihoz elegendő egyetlen közös fizikai példány. Mindkét folyamat olvashatja és végrehajthatja a kódot, miközben a két dokumentum adatai elkülönülnek.

Az **íráskori másolás** (*copy-on-write*) olyan lapokat is megoszthat, amelyeknek később különbözniük kell. Amíg mindkét folyamat csak olvas, ugyanarra az írásvédett keretre hivatkozhatnak. Az első írás lapkivételt okoz. Ha a keretet még mindketten használják, a kernel másolatot készít az írónak, átállítja a leképezést, majd engedi az írást. A másik folyamat az eredeti tartalmat látja továbbra is.

**Mennyi RAM-ot foglal a két folyamat együtt?** Tegyük fel, hogy csak az alábbi lapok vannak jelen, és a közös részt kizárólag ez a két folyamat használja.

| Memóriaterület | Levél | Regény | Fizikailag összesen |
| --- | ---: | ---: | ---: |
| Saját lapok | 12 MiB | 20 MiB | 32 MiB |
| Közös kód | 8 MiB | 8 MiB | 8 MiB |
| Összesen | 20 MiB | 28 MiB | 40 MiB |

A rezidens méret (RSS) a folyamat RAM-ban jelen lévő lapjait számolja. A két RSS összege 48 MiB, mert a közös kód kétszer szerepel. Az arányos elszámolás (PSS) fejenként 4 MiB-ot rendel a közös részből a folyamatokhoz. Így 16 és 24 MiB adódik.

A **virtuális méret** a címtérben elfoglalt területet, a **rezidens méret** a jelen lévő lapokat, a **munkahalmaz** pedig a közelmúltban használt lapokat jellemzi. A három érték ugyanannál a folyamatnál is jelentősen eltérhet.

[II.5. Folyamatok és ütemezés](10-folyamatok.md) · [Tartalomjegyzék](jegyzet.md) · [II.7. Terminál és parancssor](12-terminal.md)
