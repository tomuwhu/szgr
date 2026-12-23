# I.1. Bevezetés az informatikába – alapfogalmak

## I.1.1. Jel, adat, információ

[I.1-00. Fogalmak – BSc–MSc alapozó](01-kiegészítő-anyagok/01-fogalmak.md) · [43 oldalas PDF](01-kiegészítő-anyagok/01-fogalmak.pdf) · [Fogalommutató](01-kiegészítő-anyagok/01-fogalmak.md#f40)

### I.1.1.1. Mit tudunk meg egy számból?

Egy laboratórium számítógépén megnyitunk egy fájlt. Az első sorban egyetlen szám áll, **84**. Meg tudjuk mondani, hogy páros, osztható héttel, és nagyobb nyolcvannál. Azt viszont, hogy kell-e szólnunk a labor vezetőjének, egyelőre nem tudjuk eldönteni.

A fájl neve elárulja, hogy a mérést a hármas számú hűtőben végezték. A műszer leírása szerint a szám tized Celsius-fokban adja meg a hőmérsékletet. A mérés délben történt, a labor pedig erre a hűtőre 8 °C-os felső határt írt elő. Most már meg tudunk fogalmazni egy ellenőrizhető állítást. Délben a mért hőmérséklet 0,4 °C-kal meghaladta a megadott határt.

![A szenzor feszültségéből időponttal ellátott mérési adat, majd a határérték ismeretében figyelmeztetés lesz.](abrak/01-jel.svg)

*1. ábra. A mérés három nézőpontja. A jobb oldali következtetéshez ismerni kell a hűtőre előírt határértéket.*

Az **informatika** az információ ábrázolásának, tárolásának, továbbításának és feldolgozásának módszereivel, valamint az ezeket megvalósító rendszerekkel foglalkozik. Egy ilyen rendszer megértéséhez érdemes három kérdést különválasztani.

- **Jel** – Milyen érzékelhető fizikai változás hordozza a közlést?
- **Adat** – Milyen szabály szerint rögzítjük, amit észleltünk?
- **Információ** – Mit tudunk meg a rögzített értékből az adott helyzetben?

Ezek ugyanannak a folyamatnak különböző nézőpontjai. Amikor a számítógép továbbküldi a 84-et, az adat ismét fizikai jelként jelenik meg a vezetéken. Amikor a laboráns feljegyzi, hogy „határérték-túllépés történt”, a következtetés egy későbbi vizsgálat adatává válik.

**Gondoljuk végig!** A déli mérés alapján kijelenthetjük-e, hogy a hűtő egész délelőtt túl meleg volt? Egyetlen időpontról van adatunk. A korábbi állapotok megismeréséhez további mérésekre lenne szükség.

### I.1.1.2. A jel és fizikai hordozója

Ha valaki az ablakból egy lámpával üzen, a fény eljut a megfigyelőhöz. A megfigyelő mérheti a fény erősségét, figyelheti a színét, vagy számolhatja a felvillanásokat. Hogy melyik tulajdonság hordozza az üzenetet, azt a két fél megállapodása dönti el. Ha két rövid villanás jelenti azt, hogy „indulhatunk”, akkor egy erősebb izzóval is elküldhetjük ugyanazt az üzenetet.

A **jel** olyan érzékelhető vagy mérhető jelenség, amelynek valamely tulajdonsága közlést hordozhat. A jel leírásakor kiválasztjuk a feladat szempontjából lényeges mennyiséget. A mikrofon kimenetén ez lehet a feszültség, egy fényképen az egyes helyekhez tartozó fényesség.

| Helyzet | Megfigyelt tulajdonság | Lehetséges értelmezés |
|---|---|---|
| Kerékpár sebességmérője | Két impulzus között eltelt idő | A kerék fordulatának ideje |
| Vonalkód leolvasása | A világos és sötét sávok szélessége | Egy termék azonosítója |
| Hűtő ajtóérzékelője | Az érintkező állapota | Az ajtó nyitva vagy csukva van |

**A jel matematikai modellje.** Időben változó feszültséget az $u(t)$ függvénnyel írhatunk le. A $t$ az időt jelöli, az $u(t)$ pedig az adott pillanatban mérhető feszültséget. Képzeljünk el egy érzékelőt, amely 0 °C-on 0,5 V-ot ad, és minden további Celsius-fok hatására 0,01 V-tal nő a kimeneti feszültsége. Ha $T$ a Celsius-fokban mért hőmérséklet számértéke, a modellünk

$$
u=(0{,}5+0{,}01T)\,\mathrm{V}.
$$

A műszer 0,584 V-ot mér. A hőmérséklet meghatározásához előbb levonjuk a nulla fokhoz tartozó értéket, majd elosztjuk a különbséget az egy fokra jutó változással.

$$
T=\frac{0{,}584-0{,}5}{0{,}01}=8{,}4.
$$

A két állandót az érzékelő leírásából vagy ismert hőmérsékleteken végzett összehasonlító mérésekből kaphatjuk meg. Más típusú érzékelő esetén ugyanahhoz a feszültséghez más hőmérséklet tartozhat. Ezért a műszer cseréjekor a feldolgozóprogram beállításait is ellenőrizni kell.

### I.1.1.3. Folytonos és diszkrét jelek

Képzeljünk el egy tollat, amely lassan mozgó papírszalagra rajzolja a hőmérséklet alakulását. A görbén elvileg bármelyik időponthoz kereshetünk értéket. Ha percenként leolvassuk a görbét, és az eredményeket egy füzetbe írjuk, a füzetben már csak meghatározott időpontok szerepelnek. Ettől független kérdés, hogy a leolvasott számokat egész fokra vagy tizedfokra kerekítjük-e.

A jel modelljében tehát két dolgot vizsgálunk. **Az időtengelyen** azt kérdezzük, hogy mely időpontokhoz tartozik érték. **Az értéktengelyen** azt kérdezzük, hogy milyen értékeket engedünk meg.

![A folytonos feszültséggörbén egyenlő időközönként kiválasztott pontok, az első két pont időköze delta t.](abrak/02-mintak.svg)

*2. ábra. A zöld görbe a folytonos jel modellje. A narancssárga pontok az egyenletes időközönként vett minták. A függőleges segédvonalak a leolvasás időpontját jelölik.*

| Idő | Értékkészlet | Példa a modellre |
|---|---|---|
| Folytonos | Folytonos | Egy érzékelő feszültséggörbéje |
| Diszkrét | Folytonos | A görbe pontos értékei percenként, kerekítés előtt |
| Folytonos | Diszkrét | Bármikor átbillenő, kétállapotú kapcsoló |
| Diszkrét | Diszkrét | Percenként egész fokban rögzített hőmérséklet |

Az **analóg** ábrázolásban egy folytonosan változtatható mennyiség képviseli a leírt értéket. A **digitális** ábrázolás megkülönböztethető jelekből álló jelkészletet használ. A számítógépekben többnyire két jel közül választunk, amelyeket 0-val és 1-gyel jelölünk.

Hogyan lehet egy folytonosan változó feszültséggel kétféle értéket közölni? A vevő például az alacsony feszültségek egy tartományát 0-nak, a magasakét 1-nek tekinti. Így két kissé eltérő feszültség ugyanazt a számjegyet képviselheti. A köztes tartományban a vevő döntése bizonytalanná válhat.

### I.1.1.4. Mintavétel – milyen gyakran mérjünk?

A hűtő adatrögzítője 12:00-kor és 12:10-kor egyaránt 6 °C-ot mutatott. Valaki 12:02-kor kinyitotta az ajtót, majd három perc múlva becsukta. Ha a hőmérséklet 12:10-re visszaállt, a két adatból sem az ajtónyitást, sem az esetleges felmelegedést nem tudjuk kimutatni.

**Mintavételnek** nevezzük, amikor a jel értékét kiválasztott időpontokban meghatározzuk. Egyenletes mintavételnél a szomszédos időpontok távolsága állandó. Ezt a $\Delta t$ időközt mintavételi periódusnak nevezzük. A másodpercenként vett minták számát a mintavételi frekvencia adja meg.

$$
f_s=\frac{1}{\Delta t},\qquad x[n]=x(t_0+n\Delta t),\quad n=0,1,2,\ldots
$$

A $t_0$ az első mérés időpontja. A szögletes zárójelben álló $n$ a minta sorszáma, amelyet itt nullától számolunk. Ha $\Delta t=5\,\mathrm{s}$, akkor $f_s=0{,}2\,\mathrm{Hz}$. Az első percben a 0., 5., 10., majd sorban az 55. másodpercig összesen 12 mintát veszünk. A 60. másodperc már a következő perc kezdete.

**Amikor a mozgás látszólag megáll.** Egy kerékre egyetlen fehér pontot festünk. A kerék másodpercenként pontosan egyet fordul, és ugyanilyen gyakran készítünk róla pillanatfelvételt. A pont minden képen ugyanott lesz. Ugyanezt a képsorozatot kapnánk egy álló kerékről is. Különböző folyamatok azonos mintasorozatot adhatnak. Ezt a jelenséget frekvenciaátlapolódásnak (*aliasing*) nevezzük.

A mintavételi tétel szerint egy legfeljebb $f_{\max}$ frekvenciájú összetevőket tartalmazó folytonos jel ideális körülmények között pontosan visszaállítható az egyenletes mintáiból, ha

$$
f_s>2f_{\max}.
$$

Például 4 kHz-ig terjedő hangjelhez a 10 kHz-es mintavétel megfelel ennek a feltételnek. A gyakorlatban a túl magas frekvenciájú összetevőket még a mintavétel előtt szűrik ki.

**Tervezési kérdés.** Ha minden legalább kétperces ajtónyitást észlelni szeretnénk, az ajtó kapcsolójának percenkénti leolvasása elegendő lehet. A levegő hőmérséklete viszont késve változhat. Az érzékelő kiválasztása éppúgy része a feladatnak, mint a mérési időköz megadása.

### I.1.1.5. Kvantálás – mit jelent egy mérési lépcső?

A mintavétel után még nyitott kérdés, hogyan írjuk le egyetlen minta értékét véges számú számjeggyel. Tegyük fel, hogy egy egyszerű műszer csak nyolcféle kódot képes kiadni. A 0 °C-tól 8 °C-ig terjedő mérési tartományt nyolc egyforma széles részre osztjuk. Az egyes részekbe eső értékeket közös kóddal jelöljük. Ezt a műveletet **kvantálásnak** nevezzük.

![Nyolc egyfokos bemeneti tartományhoz rendelt háromjegyű bináris kódok 000-tól 111-ig.](abrak/03-kvant.svg)

*3. ábra. A zöld átló az eredeti értéket, a narancssárga lépcső az egyes tartományok közepével helyettesített értéket szemlélteti. Balra a szintek kódjai olvashatók.*

A bal végpontot minden tartományba beleértjük, a jobbat kihagyjuk. Így a 2,0 °C már a $[2,3)$ tartományba kerül. A 2,1 °C és a 2,9 °C egyaránt a 010 kódot kapja. Ha ezt később 2,5 °C-ként olvassuk vissza, az első értéket 0,4 °C-kal nagyobbnak, a másodikat ugyanennyivel kisebbnek becsüljük.

Ha $b$ darab kétértékű számjegyet használunk, akkor $L=2^b$ különböző kód áll rendelkezésünkre. Egyenletes felosztás esetén a lépésköz és a tartományközéppel történő visszaállítás hibakorlátja

$$
q=\frac{x_{\max}-x_{\min}}{2^b},\qquad |x-\hat{x}|\leq\frac{q}{2}.
$$

Itt $x$ a bemenet, $\hat{x}$ a kódból visszaállított érték. A képlet a mérési tartományon belül érvényes. Három bittel a példában $q=1\,{}^{\circ}\mathrm{C}$, négy bittel már $q=0{,}5\,{}^{\circ}\mathrm{C}$.

**Mi történne a bevezetőben mért 8,4 °C-kal?** Ez az érték kívül esik a példaműszer tartományán. Ha a műszer minden túl nagy értékhez a 111 kódot rendeli, a kijelzett érték 7,5 °C marad. A 8 °C feletti riasztás így sohasem szólalna meg. A megoldás lehet szélesebb mérési tartomány vagy a túlcsordulás külön jelzése.

### I.1.1.6. Bit, bájt és kódolás

Egy **bit** egyetlen kétértékű számjegy. Két bit esetén az első helyen két lehetőségünk van, mindkettőhöz kétféle második számjegyet választhatunk. Így kapjuk a 00, 01, 10 és 11 sorozatokat. Minden újabb hely megkétszerezi a lehetőségek számát. Nyolc bitet egy **bájtnak** nevezünk, ennek jele B.

A **kódolás** szabályt ad arra, hogyan rendeljünk a leírni kívánt dolgokhoz jelsorozatokat. Ha egy raktár 22 hűtőjét azonos hosszúságú kódokkal kívánjuk megkülönböztetni, négy bit kevés, mert $2^4=16$. Öt bit már elegendő, mert $2^5=32$. Általában $N\geq 2$ lehetőséghez a szükséges legkisebb bithossz

$$
b_{\min}=\lceil\log_2 N\rceil.
$$

A felső egészrész a kapott számnál nagyobb vagy azzal egyenlő egészek közül a legkisebb. A raktárban tíz szabad kód marad. Ezek egy részét később új hűtőkhöz rendelhetjük.

![A 00010110 bináris szám egyesei a 16, 4 és 2 helyi értékeken állnak.](abrak/04-bitek.svg)

*4. ábra. Előjel nélküli kettes számrendszerbeli ábrázolás. A felső sor a helyi értékeket, az alsó a biteket mutatja.*

A tízes számrendszerben jobbról balra haladva tízszeresére nő a helyi érték, a kettesben kétszeresére. A 4. ábrán az egyesekhez tartozó helyi értékeket adjuk össze.

$$
(00010110)_2=1\cdot 2^4+1\cdot 2^2+1\cdot 2^1=(22)_{10}.
$$

Egy bájt 256 különböző mintát vehet fel. Előjel nélküli egészként a legkisebb érték 0, a legnagyobb 255, hiszen a nulla is elfoglal egy kódot. Ha a program az ábrán látható bájtot hűtőazonosítóként olvassa, a 22-es berendezést választja ki. Tizedfokban tárolt hőmérsékletként ugyanez a bájt 2,2 °C-ot jelent.

### I.1.1.7. Az adat értelmezése és minősége

Az **adat** egy megfigyelés, tény vagy fogalom rögzített, meghatározott szabályok szerint értelmezhető ábrázolása. Lehet szám, szöveg, kép vagy akár egyetlen igen–nem válasz. A táblázat egy sora egy összetartozó adategyüttest, más néven rekordot alkot. Az egyes oszlopok a rekord mezőinek felelnek meg.

| Hűtőazonosító | Időpont | Hőmérséklet tizedfokban | Állapot |
|---|---|---:|---|
| H03 | 12:00 | 84 | érvényes |
| H03 | 12:05 | 86 | érvényes |
| H03 | 12:10 | — | mérési hiba |
| H03 | 12:15 | 76 | érvényes |

Az adatok leírását szolgáló adatokat **metaadatoknak** nevezzük. A táblázathoz például hozzátartozik a mérés napja, az időzóna, a használt mértékegység és a hiányzó érték jelölése. A mező neve önmagában kevés lehet. Egy másik rendszer a hőmérsékletet egész fokban vagy századfokban is tárolhatja.

**Miért számít egyetlen hiányzó mérés?** Számítsuk ki az érvényes leolvasások számtani átlagát. A tizedfokban tárolt számokat előbb összeadjuk, majd elosztjuk a mérések számával és tízzel.

$$
\overline T=\frac{84+86+76}{3\cdot 10}\,{}^{\circ}\mathrm{C}=8{,}2\,{}^{\circ}\mathrm{C}.
$$

Ha a hibás mérés helyére nullát írnánk, az eredmény $246/40=6{,}15$ °C lenne. A nullának önálló fizikai jelentése van. A hibajelzés mindössze annyit közöl, hogy az akkori hőmérsékletet nem ismerjük. A 8,2 °C is csak a három leolvasás átlaga. A teljes időszak időátlagához a mérések közötti folyamatot is ismernünk vagy becsülnünk kellene.

**Az adatminőség ellenőrzésekor** több kérdést érdemes feltenni.

- *Teljesség.* Minden várt időponthoz tartozik érvényes mérés?
- *Pontosság.* Mekkora az eltérés egy megbízható összehasonlító műszerhez képest?
- *Következetesség.* Ugyanolyan egységet használ minden adatforrás?
- *Időszerűség.* Elég friss az utolsó adat egy mostani döntéshez?

A hibátlanul kitöltött táblázat is félrevezethet, ha az érzékelőt a hűtőn kívül felejtették. Az adatok ellenőrzéséhez ezért a keletkezésük körülményeit is ismernünk kell.

### I.1.1.8. Adatátvitel és hibafelismerés

A hűtő vezérlője egy másik helyiségben működő számítógépnek továbbítja a méréseket. Az **adó** a bitsorozathoz fizikai jelet rendel. A jel az átviteli **csatornán** halad keresztül. A **vevő** a hozzá érkező jelből megpróbálja visszaállítani az elküldött bitsorozatot. A csatorna lehet rézvezeték, optikai szál vagy rádióhullámokat közvetítő tér.

![Az adó 1011-et küld, a vevő 1001-et olvas, a harmadik bit megváltozott.](abrak/05-csatorna.svg)

*5. ábra. Egyetlen bithiba. Előjel nélküli számként értelmezve a küldött érték 11, a vett érték 9.*

A vételt zavaró, előre pontosan nem ismert ingadozásokat gyakran **zajként** modellezzük. Ha a zavar elég nagy, a vevő rosszul dönthet valamelyik bit értékéről. A példában mindkét bitsorozat szabályos négyjegyű bináris szám. A vevő önmagában az 1001 láttán nem tudja, hogy hiba történt.

**Páros paritás.** Egyezzünk meg abban, hogy az adó egy további bitet illeszt az adat végére úgy, hogy az egyesek száma összesen páros legyen. Az 1011 három egyest tartalmaz, így az ellenőrző bit 1 lesz. A vevő a teljes sorozatban számolja meg az egyeseket.

| Vett sorozat | Egyesek száma | A vizsgálat eredménye |
|---|---:|---|
| 10111 | 4 | A paritás megfelelő |
| 10011 | 3 | Biztosan hiba történt |
| 10010 | 2 | Két változás észrevétlen maradt |

Minden egyes bit átfordulása megváltoztatja az egyesek számának párosságát. Két átfordulás visszaállítja az eredeti párosságot. Ezért a módszer minden páratlan számú bithibát jelez, páros számú hibát viszont nem vesz észre. Azt sem árulja el, melyik bit sérült. Hibajelzés esetén a vevő például kérheti az üzenet ismételt elküldését.

A pluszbit **redundanciát** jelent. Értéke az adatból kiszámítható, így az eredeti négy bit ismeretében már előre tudjuk, mi lesz az ötödik. Éppen ez a kötöttség teszi lehetővé az ellenőrzést. A példában négy helyett öt bitet küldünk, így az átvitt adatmennyiség 25%-kal nő.

### I.1.1.9. Mennyi információt hordoz egy üzenet?

Nyolc azonos hűtő közül pontosan egy jelez hibát. A berendezéseket A-tól H-ig betűztük, és mindegyiket egyformán valószínű hibaforrásnak tartjuk. Egy kollégánk látja a kijelzőt, de csak igennel vagy nemmel válaszolhat. Hány kérdéssel tudjuk biztosan azonosítani a hibás hűtőt?

![Háromszintű bináris döntési fa, amelynek nyolc levele az A–H hűtőket azonosítja.](abrak/06-fa.svg)

*6. ábra. Minden elágazásnál a megmaradt csoport első feléhez a 0, a másodikhoz az 1 tartozik. A gyökértől egy levélig haladva leolvasható a hűtő kódja.*

Kérdezzük meg, hogy a hibás hűtő az E–H csoportban van-e. Igen esetén már csak négy lehetőség marad. Ha a G–H párosra vonatkozó kérdésre „nem” a válasz, akkor E és F közül kell választanunk. A harmadik kérdés az, hogy F hibás-e. Az igen, nem, igen válaszsorozat kódja 101. Két válasz legfeljebb négy esetet különítene el, így a három kérdés valóban szükséges.

Az információelméletben egy esemény bekövetkezéséről szóló közlés **öninformációját** a közlés előtti $p$ valószínűségből számítjuk. Kettes alapú logaritmussal az eredményt bitben kapjuk.

$$
I(p)=-\log_2 p=\log_2\frac{1}{p},\qquad 0<p\leq 1.
$$

A nyolc egyformán valószínű eset egyikének azonosítása $-\log_2(1/8)=3$ bit információt ad. A biztos esemény bekövetkezése $-\log_2 1=0$ bitet jelent. Minél kisebb volt egy esemény előzetes valószínűsége, annál nagyobb az öninformációja.

Egy forrás kimeneteleinek átlagos öninformációja a **Shannon-entrópia**. Ha a lehetséges kimenetelek valószínűsége $p_i$, akkor

$$
H(X)=-\sum_{i:\,p_i>0}p_i\log_2 p_i.
$$

Ha a hűtő 0,99 valószínűséggel rendben működik, és 0,01 valószínűséggel hibás, az entrópia körülbelül 0,081 bit állapotjelzésenként. Ettől még egy egyszerű napló minden állapothoz egy teljes bitet foglalhat. Az entrópia a bizonytalanságot méri. Egy riasztás gyakorlati jelentőségét az dönti el, milyen következményei vannak a hibának.

### I.1.1.10. Összefoglaló példa és önellenőrzés

**Egy napi mérési napló mérete.** Egy épületben 22 hűtő működik. Mindegyik percenként egyszer küld adatot. Egy rekordban az azonosító 1 bájtot, az időpont 4 bájtot, a hőmérséklet 2 bájtot, az állapotjelző 1 bájtot foglal el. A rekordokat egymás után tároljuk, fejléc, kitöltés és tömörítés nélkül.

Egy 24 órás napon hűtőnként $24\cdot60=1440$ rekord keletkezik. A teljes napló méretét a hűtők száma, az egy hűtőre jutó rekordok száma és egy rekord hossza határozza meg.

$$
D=22\cdot1440\cdot(1+4+2+1)\,\mathrm{B}
=253\,440\,\mathrm{B}.
$$

A kilobájt és a kibibájt eltérő egység. Mivel $1\,\mathrm{kB}=1000\,\mathrm B$ és $1\,\mathrm{KiB}=1024\,\mathrm B$, a napló mérete 253,44 kB, illetve 247,5 KiB. Ha félpercenként mérünk, kétszer ekkora fájlt kapunk. Ha a hőmérséklet közben alig változik, az újabb mérésekből talán kevés újat tudunk meg.

**Önellenőrző feladatok**

1. Egy fájlban a 84-es érték szerepel. Milyen adatok hiányoznak ahhoz, hogy eldöntsük, melyik hűtőben és mikor lépték túl a megadott határt?
2. Egy érzékelő 250 ms-onként küld egy mintát. Mekkora a mintavételi frekvencia? Hány minta érkezik tíz perc alatt?
3. A $[-10,22)$ °C tartományt 8 bittel egyenletesen kvantáljuk. Mekkora a lépésköz és a legnagyobb abszolút kvantálási hiba a tartományközepek használatakor?
4. Írjuk fel a 13-at öt bináris számjeggyel, majd egészítsük ki jobbról páros paritásbittel!
5. Egy riasztás valószínűsége $1/16$. Mennyi a riasztás öninformációja? Hány bit elég két állapot rögzítéséhez?

**Megoldások**

1. Szükséges a hűtő azonosítója, a mérés időpontja, az érték egysége és skálája, valamint az adott hűtő határértéke. A mérés érvényességét is ellenőrizni kell.
2. $250\,\mathrm{ms}=0{,}25\,\mathrm{s}$, így $f_s=4\,\mathrm{Hz}$. A 600 másodperc alatt $600\cdot4=2400$ mintát kapunk.
3. A tartomány szélessége 32 °C, a szintek száma 256. A lépésköz $32/256=0{,}125$ °C, a hibakorlát ennek fele, 0,0625 °C.
4. $13=8+4+1$, így a kód 01101. A három egyes mellé még egy kell, tehát a továbbított sorozat 011011.
5. $-\log_2(1/16)=4$ bit. A két állapot jelöléséhez egy bit elegendő. A két szám más kérdésre válaszol. Az első a közlés meglepetésértékét, a második a kód hosszát adja meg.

> **Kutatási szintű kiegészítés az I.1.1. alfejezethez** · [Az információ fizikája](01-kiegészítő-anyagok/01-01-informacio-es-fizika.md) · [Nyomtatható változat](01-kiegészítő-anyagok/01-01-informacio-es-fizika.pdf)
>
> **I.1-02. Bioinformatikai kiegészítés** · [Információ a sejtben](01-kiegészítő-anyagok/01-02-informacio-a-sejtben.md) · [Nyomtatható változat](01-kiegészítő-anyagok/01-02-informacio-a-sejtben.pdf)
>
> **I.1-03. Idegtudományi kiegészítés** · [Információ az emberi agyban](01-kiegészítő-anyagok/01-03-informacio-az-agyban.md) · [Nyomtatható változat](01-kiegészítő-anyagok/01-03-informacio-az-agyban.pdf)
>
> **I.1-04. Mesterséges intelligencia** · [Információ a mesterséges neurális hálózatokban](01-kiegészítő-anyagok/01-04-informacio-a-neuralis-halozatokban.md) · [Nyomtatható változat](01-kiegészítő-anyagok/01-04-informacio-a-neuralis-halozatokban.pdf)
>
> **I.1-05. Kvantuminformatika** · [Információ a kvantumszámítógépben](01-kiegészítő-anyagok/01-05-informacio-a-kvantumszamitogepben.md) · [Nyomtatható változat](01-kiegészítő-anyagok/01-05-informacio-a-kvantumszamitogepben.pdf)
>
> **I.1-06. Asztrofizika** · [Fekete lyukak és információ](01-kiegészítő-anyagok/01-06-fekete-lyukak-es-informacio.md) · [Nyomtatható változat](01-kiegészítő-anyagok/01-06-fekete-lyukak-es-informacio.pdf)
>
> **I.1-07. Alkalmazott informatika** · [CT-képalkotás és inverz problémák](01-kiegészítő-anyagok/01-07-ct-es-inverz-problemak.md) · [Nyomtatható változat](01-kiegészítő-anyagok/01-07-ct-es-inverz-problemak.pdf) · [Szimuláció](01-kiegészítő-anyagok/01-07-ct-demo.cjs)
>
> **I.1-08. Képtömörítés** · [JPEG és információ](01-kiegészítő-anyagok/01-08-jpeg-es-informacio.md) · [Nyomtatható változat](01-kiegészítő-anyagok/01-08-jpeg-es-informacio.pdf) · [JPEG-kódoló](01-kiegészítő-anyagok/01-08-jpeg-demo.cjs)
>
> **I.1-09. Hangtömörítés** · [MP3 és információ](01-kiegészítő-anyagok/01-09-mp3-es-informacio.md) · [Nyomtatható változat](01-kiegészítő-anyagok/01-09-mp3-es-informacio.pdf) · [Hangminták és elemzés](01-kiegészítő-anyagok/01-09-mp3-demo.cjs)
>
> **I.1-10. Videótömörítés** · [H.264 és információ](01-kiegészítő-anyagok/01-10-h264-es-informacio.md) · [Nyomtatható változat](01-kiegészítő-anyagok/01-10-h264-es-informacio.pdf) · [Videóminta](01-kiegészítő-anyagok/videok/01-10-p-cabac.mp4) · [Szimuláció](01-kiegészítő-anyagok/01-10-h264-demo.cjs)
>
> **I.1-11. Veszteségmentes adattömörítés** · [ZIP és információ](01-kiegészítő-anyagok/01-11-zip-es-informacio.md) · [Nyomtatható változat](01-kiegészítő-anyagok/01-11-zip-es-informacio.pdf) · [ZIP-író](01-kiegészítő-anyagok/01-11-zip-demo.cjs) · [Minta](01-kiegészítő-anyagok/tomorites/minta.zip)
>
> **I.1-12. Hibajavító kódolás** · [QR és Reed–Solomon](01-kiegészítő-anyagok/01-12-qr-es-hibajavitas.md) · [Nyomtatható változat](01-kiegészítő-anyagok/01-12-qr-es-hibajavitas.pdf) · [QR-kódoló és hibajavító](01-kiegészítő-anyagok/01-12-qr-demo.cjs)
