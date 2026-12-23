# III.3. A hang digitalizálása és a hangformátumok

### III.3.1. A levegő rezgésétől a számsorozatig

Egy nyolc másodperces [dallam WAV-fájlja](17-mintak/dallam.wav) 705 644 bájtot foglal. A [FLAC-változat](17-mintak/dallam.flac) ennek kevesebb mint a negyede, mégis mind a 352 800 mintát pontosan visszaadja. Az [MP3-változat](17-mintak/dallam.mp3) még kisebb, de a visszaállított minták többsége eltér az eredetitől. Mit mérünk ezekkel a számokkal, és mit hallunk a különbségekből?

A hang a levegőben terjedő nyomásváltozás. A mikrofon egy adott helyen érzékeli a légnyomás apró ingadozásait, és ezeket villamos jellé alakítja. A felvétel során a jel időbeli változását szeretnénk megőrizni.

| Lépés | Mi történik a jellel? |
| --- | --- |
| Mikrofon és előerősítő | A nyomásváltozásból megfelelő szintű villamos jel lesz. |
| Szűrés | Csökken a képviselhető frekvenciatartomány fölötti összetevők erőssége. |
| Mintavételezés | Meghatározott időpontokban megmérjük a jel pillanatnyi értékét. |
| Kvantálás | A méréshez hozzárendelünk egy ábrázolható értéket. |
| Kódolás | Az értékeket bitekkel írjuk le, és szükség esetén tömörítjük. |

A mintavételezés és a kvantálás két külön döntés. Az egyik azt határozza meg, **mikor mérünk**, a másik azt, **milyen finoman különböztetjük meg a mért értékeket**.

A fejezet dallamát közvetlenül számokból állítottuk elő. Ezzel kizártuk a mikrofon és a környezet zaját, így a tárolás hatását ugyanazon a kiinduló jelen vizsgálhatjuk.

### III.3.2. Frekvencia, amplitúdó és hangszín

Egy hangvilla közel szinuszos rezgést hoz létre. A legegyszerűbb modellben a jel értékét három adat határozza meg. Az amplitúdó a kitérés nagyságát, a frekvencia a másodpercenkénti periódusok számát, a kezdőfázis a rezgés kiinduló állapotát adja meg.

$$
x(t)=A\sin(2\pi f t+\varphi)
$$

A frekvencia mértékegysége a hertz (Hz). Egy 440 Hz-es hang egy másodperc alatt 440 teljes periódust tesz meg. Egy periódus időtartama a frekvencia reciproka.

$$
T=\frac{1}{f}=\frac{1}{440}\ \mathrm{s}\approx 2{,}27\ \mathrm{ms}
$$

| Fizikai jellemző | Kapcsolata az érzékeléssel |
| --- | --- |
| Alapfrekvencia | Periodikus zenei hangnál erősen befolyásolja a hangmagasságot. |
| Amplitúdó | Azonos körülmények között a nagyobb amplitúdójú hangot általában hangosabbnak érzékeljük. |
| Felhangok aránya | Segít megkülönböztetni az azonos hangmagasságon játszó hangszereket. |
| Időbeli burkoló | Leírja a hang indulását, erősödését és lecsengését. |

A 440 és a 880 Hz-es zenei hang között egy oktáv a különbség. Ha viszont a két rezgés egyszerre szól, a 880 Hz-es összetevő a 440 Hz-es alaphang második harmonikusa is lehet.

A mellékelt dallam minden hangjához nyolc harmonikust adtunk össze. A magasabb összetevők gyorsabban csengenek le, ezért egy hangon belül is változik a hangszín. Ezt a változást a felvétel időben egymást követő mintái együtt őrzik meg. Egyetlen mintából még a hangmagasság sem állapítható meg.

### III.3.3. Mintavételezés az időtengely mentén

A mintavételi frekvencia azt adja meg, hogy csatornánként másodpercenként hány értéket rögzítünk. Egyenletes mintavételezésnél a szomszédos mérések között azonos idő telik el. Ha a mintavételi frekvencia `fₛ`, a mintaköz ennek reciproka.

$$
T_s=\frac{1}{f_s},\qquad x[n]=x(nT_s)
$$

A szögletes zárójelben szereplő egész szám a minta sorszáma. Az első minta indexe nulla. A 44 100 Hz-es felvétel két mintája között körülbelül 22,68 mikroszekundum telik el. A 440 Hz-es hang egy periódusára átlagosan 44 100 / 440 ≈ 100,23 minta jut. A két frekvencia arányának nem kell egésznek lennie.

**Egyszerű számpélda.** Legyen a szinusz frekvenciája 1000 Hz, amplitúdója 1, kezdőfázisa nulla. Másodpercenként 8000 mintát veszünk. Egy periódus pontosan nyolc mintaközt fog át.

| Index | Idő (ms) | Pillanatnyi érték |
| ---: | ---: | ---: |
| 0 | 0,000 | 0 |
| 1 | 0,125 | 0,7071 |
| 2 | 0,250 | 1 |
| 3 | 0,375 | 0,7071 |
| 4 | 0,500 | 0 |
| 5 | 0,625 | −0,7071 |
| 6 | 0,750 | −1 |
| 7 | 0,875 | −0,7071 |

A 8. minta már a következő periódus kezdete. Ha a lejátszó ugyanezt a számsort 16 000 Hz-es ütemben olvassa ki, a nyolc mintaköz feleannyi idő alatt telik el. A hang egy oktávval magasabban és kétszeres sebességgel szólal meg.

### III.3.4. A mintavételi tétel és az aliasing

Egy sávkorlátozott jel ideális körülmények között pontosan visszaállítható az egyenletes mintáiból, ha a mintavételi frekvencia nagyobb a jel legmagasabb frekvenciájának kétszeresénél.

$$
f_s>2f_{\max}
$$

A mintavételi frekvencia fele a **Nyquist-frekvencia**. A határon már gond lehet. Egy 4000 Hz-es szinuszt 8000 Hz-en, éppen a nullátmenettől kezdve mintázva minden minta nulla lesz. Ugyanezt kapnánk csendben is.

![A 7 kHz-es és az ellenkező fázisú 1 kHz-es szinusz ugyanazokon a mintapontokon halad át.](17-mintak/alias.svg)

Az ábrán két szomszédos függőleges rácsvonal között 0,125 ms telik el. A narancssárga jel hét periódust tesz meg, amíg a zöld egyet. A sötét pontok az összes mintavételi időpontban mindkét görbére illeszkednek. A mintákból már nem dönthető el, melyik jel érkezett.

Ezt a jelenséget **frekvenciavisszahajlásnak** (*aliasing*) nevezzük. A 7000 Hz-es összetevő a példában 8000 − 7000 = 1000 Hz-en jelenik meg. A hiba utólagos aluláteresztő szűréssel már nem választható el egy valódi 1000 Hz-es hangtól.

Ezért a mintavétel előtt korlátozzuk a jel sávszélességét. A 44,1 kHz-es rendszerben a Nyquist-frekvencia 22,05 kHz. Ha 20 kHz-ig szeretnénk megőrizni a hangot, a szűrőnek marad átmeneti tartománya. Alacsonyabb mintavételi frekvenciára alakításkor az új határhoz igazodó szűrésre is szükség van.

### III.3.5. Kvantálás az amplitúdótengely mentén

Egy mintavételi időpontban a jel értéke például 0,61. Ha a szomszédos ábrázolható szintek 0,50 és 0,75, akkor a legközelebbi érték 0,50. A tárolt és az eredeti érték különbsége −0,11. Ez a **kvantálási hiba**.

Egyenletes kvantálásnál a szintek távolsága állandó. A −1-től 1-ig terjedő, felül nyitott normalizált tartományt b bites előjeles PCM-kódokkal ábrázolva a szintek száma és a lépésköz

$$
L=2^b,\qquad \Delta=\frac{2}{2^b}.
$$

![Folytonos szinusz és a legközelebbi negyedre kerekített értékek.](17-mintak/kvantalas.svg)

A görbe amplitúdója 0,8. A 3 bites ábrázolás nyolc szintje −1, −0,75, −0,5, −0,25, 0, 0,25, 0,5 és 0,75. A csúcsnál a 0,8 értékből 0,75 lesz. A függőleges rácsvonalak a mérés időpontjait, a vízszintesek a lépésközt mutatják.

| Bitmélység | Szintek száma | Lépésköz |
| ---: | ---: | ---: |
| 4 | 16 | 0,125 |
| 8 | 256 | 0,0078125 |
| 16 | 65 536 | kb. 0,00003052 |
| 24 | 16 777 216 | kb. 0,0000001192 |

Minden további bit felezi a lépésközt. Legközelebbi értékre kerekítve, túlvezérlés nélkül a hiba nagysága legfeljebb fél lépés. A mintavételi frekvencia növelése önmagában nem felezi meg ezt a hibahatárt.

### III.3.6. Bitmélység, zaj és túlvezérlés

A kvantálási hiba a halk lecsengéseknél különösen feltűnő lehet. Ha a jel amplitúdója már a lépésköz felét sem éri el, egyszerű kerekítéssel minden minta nullává válhat. A finom átmenet helyén hirtelen csendet kapunk.

**Két meghallgatható változat**

- [Az eredeti dallam 16 bites PCM-mintákkal](17-mintak/dallam.wav)
- [Ugyanaz a dallam 4 bites lépésközzel kerekítve](17-mintak/negybit.wav)

A második felvételben minden értéket a legközelebbi 0,125-ös lépcsőre kerekítettünk. A ritmus és a hangmagasság jól követhető marad, de a lecsengés szemcséssé válhat. A kerekített értékeket ismét 16 bites WAV-fájlba írtuk, ezért a két állomány mérete azonos. A nagyobb tárolási pontosság utólag már nem állítja vissza az elveszett részleteket.

**Jel–kvantálási zaj viszony.** Teljes kivezérlésű szinuszra, egyenletes kvantálás és a jeltől függetlennek tekinthető, egyenletes eloszlású hiba modelljében a következő közelítés használható.

$$
\mathrm{SQNR}_{\mathrm{dB}}\approx 6{,}02\,b+1{,}76
$$

Ez 16 biten körülbelül 98 dB. A mikrofon, az elektronika és a környezet zaját a képlet nem tartalmazza. Kis jelszinten a hiba együtt változhat a hanggal. A **dither** kvantálás előtt hozzáadott, gondosan megválasztott kis zaj, amely a jelfüggő torzítást egyenletesebb zajra cserélheti.

**Túlvezérléskor** a jel kilép az ábrázolható tartományból. A határolás (*clipping*) az eltérő csúcsértékeket ugyanarra a szélső szintre vágja. Utólag hiába halkítjuk le a felvételt, a levágott csúcsok eredeti alakja ismeretlen marad.

### III.3.7. PCM, csatornák és adatsebesség

A lineáris **PCM** (*Pulse Code Modulation*, impulzuskód-moduláció) a minták egyenletesen kvantált értékeit számsorozatként tárolja. A 16 bites előjeles PCM az I.2. fejezetben megismert kettes komplemenst használja. A lehetséges egész értékek −32 768-tól 32 767-ig terjednek.

A kis bájtsorrendű 16 bites PCM-ben a +1000 érték hexadecimálisan `03E8`, így a fájlban `E8 03` áll. A −1000 kódja `FC18`, a bájtok sorrendje `18 FC`. Sztereó felvételnél egy időponthoz tartozó bal és jobb minta együtt egy **mintakeret**.

```text
Időpont       0            1            2
Csatorna      bal  jobb    bal  jobb    bal  jobb
Bájtok        E8 03 18 FC  00 00 00 00  18 FC E8 03
```

Egy mintakeret itt négy bájt. A nyers adatsebességet a mintavételi frekvencia, a csatornánkénti bitmélység és a csatornák számának szorzata adja, ha nincs kitöltés. A tárigényhez az időtartammal szorzunk és nyolccal osztunk.

$$
R=f_s\,b\,C,\qquad M=\frac{R\,t}{8}
$$

| PCM-beállítás | Adatsebesség | Egy perc hangadata |
| --- | ---: | ---: |
| 8 kHz, 8 bit, mono | 64 kbit/s | 480 000 bájt |
| 44,1 kHz, 16 bit, mono | 705,6 kbit/s | 5 292 000 bájt |
| 44,1 kHz, 16 bit, sztereó | 1411,2 kbit/s | 10 584 000 bájt |
| 48 kHz, 24 bit, sztereó | 2304 kbit/s | 17 280 000 bájt |

A táblázatban 1 kbit/s = 1000 bit/s. A sztereó példában a két csatorna kétszeres adatsebességet igényel, miközben az egyes csatornák mintái között ugyanannyi idő telik el, mint monóban.

### III.3.8. WAV – mit mond el a fájl fejléce?

A **WAV** vagy WAVE konténerformátum. Megadja, hogyan helyezkedjenek el a hang tulajdonságait leíró és a tényleges hangadatokat tároló blokkok. Leggyakoribb tartalma a lineáris PCM, de más kódolású hangot is hordozhat.

A [mintafájl](17-mintak/dallam.wav) első 44 bájtja hexadecimálisan a következő. A sorok elején a fájl elejétől számított bájtpozíció szerepel, szintén tizenhatos számrendszerben.

```text
0000  52 49 46 46 64 C4 0A 00 57 41 56 45 66 6D 74 20
0010  10 00 00 00 01 00 01 00 44 AC 00 00 88 58 01 00
0020  02 00 10 00 64 61 74 61 40 C4 0A 00
```

| Kezdőpozíció tízesben | Mező | A mintafájl értéke |
| ---: | --- | --- |
| 0 és 8 | `RIFF` és `WAVE` | A fájlszerkezet azonosítói |
| 12 | `fmt ` | A formátumblokk kezdete |
| 20 | Formátumkód | 1, egész PCM |
| 22 | Csatornák száma | 1 |
| 24 | Mintavételi frekvencia | 44 100 Hz |
| 28 | Bájt másodpercenként | 88 200 |
| 32 | Mintakeret mérete | 2 bájt |
| 34 | Bitmélység | 16 bit |
| 36 és 40 | `data` és a hangadat hossza | 705 600 bájt |

A 24. pozíciótól álló `44 AC 00 00` kis bájtsorrendben a `0000AC44` számot jelenti. A hangadat hosszából az időtartam is kiszámítható. A 705 600 bájtot 88 200 bájt/s-mal osztva 8 másodpercet kapunk.

Ebben a fájlban a hang a 44. bájtpozíción kezdődik. Más WAV-fájlban további leíró blokkok is lehetnek, ezért egy általános olvasó a blokkazonosítókat és a hozzájuk tartozó hosszmezőket követi.

### III.3.9. FLAC és MP3 – mi marad meg a tömörítés után?

A **FLAC** veszteségmentesen tömöríti a PCM-hangot. Az egymást követő minták gyakran összefüggenek. Ha a következő érték jól becsülhető, elég a becsléshez szükséges adatokat és az előrejelzési hibát tárolni.

| Minta | Érték | Becslés az előző értékkel | Eltérés |
| ---: | ---: | ---: | ---: |
| 0 | 1000 | Kezdőérték | — |
| 1 | 1005 | 1000 | +5 |
| 2 | 1008 | 1005 | +3 |
| 3 | 1007 | 1008 | −1 |

A kezdőértékből és a három különbségből összeadással pontosan visszakapjuk a sorozatot. A kisebb számok tárolása akkor hoz megtakarítást, ha a kódolás a gyakori kis eltéréseket rövidebb bitmintákkal ábrázolja. A FLAC blokkonként többféle előrejelzést alkalmazhat, a maradékokra pedig például Rice-kódolást használhat. A részleteket az [RFC 9639](https://www.rfc-editor.org/rfc/rfc9639.html) rögzíti.

Az **MP3** veszteséges eljárás. A kódoló rövid időszakaszokon vizsgálja a hang frekvencia-összetevőit. Egy erős összetevő elfedhet egy közeli, gyengébb hangot. A pszichoakusztikai modell segít megbecsülni, mely tartományokban engedhető meg nagyobb kvantálási hiba adott bitkeret mellett.

Az így kapott kvantált értékek Huffman-kódolása már veszteségmentes lépés. A korábban elhagyott részleteket azonban a dekóder ebből nem tudja visszaállítani. Az MP3 WAV-ba mentése ezért növeli a fájlméretet, miközben az eredeti minták továbbra sem állnak rendelkezésre.

**Kapcsolódó kiegészítő anyag** – [I.1-09. Hangtömörítés és információ – MP3](01-kiegészítő-anyagok/01-09-mp3-es-informacio.md) · [PDF](01-kiegészítő-anyagok/01-09-mp3-es-informacio.pdf) · [JavaScript-példa](01-kiegészítő-anyagok/01-09-mp3-demo.cjs). Az 5–7. rész az elfedéstől a kvantáláson át a tényleges MP3-kódszavakig követi a feldolgozást.

### III.3.10. Hangformátumok és felhasználási területeik

A **kodek** határozza meg, hogyan kódoljuk és állítjuk vissza a hangot. A **konténer** a kódolt adatok, időzítési információk és leíró adatok elrendezését szabályozza. A kettő közötti különbség különösen akkor fontos, amikor egy lejátszó megnyit egy fájlt, de a hangját nem tudja dekódolni.

| Formátum | Jellemző tárolás | Tipikus felhasználás |
| --- | --- | --- |
| WAV, AIFF | Többnyire tömörítetlen PCM | Felvétel, vágás, stúdiómunka |
| FLAC | Veszteségmentes | Zenei archívum, pontos PCM-másolat |
| ALAC | Veszteségmentes, gyakran M4A-fájlban | Veszteségmentes zenetár |
| MP3 | Veszteséges | Széles körben lejátszható hanganyag |
| AAC | Veszteséges, például MP4-ben | Videó hangsávja, zenei közvetítés |
| Vorbis | Veszteséges, gyakran Ogg-konténerben | Zene, játékok hanganyaga |
| Opus | Veszteséges, például WebM-ben vagy Ogg-ban | Beszélgetés, élő hangátvitel, zene |

Az `.m4a` kiterjesztés mögött egyaránt lehet AAC és ALAC hang. Az Ogg szintén többféle kodeket fogadhat. Az [Opus szabványa](https://www.rfc-editor.org/rfc/rfc6716.html) külön foglalkozik a beszéd és a zene kis késleltetésű átvitelével.

**Állandó és változó bitráta.** Állandó bitrátánál (CBR) azonos időtartamokra közel azonos bitkeret jut. Változó bitrátánál (VBR) a bonyolultabb részek több bitet kaphatnak. Ilyenkor a teljes méretet az átlagos bitrátából becsülhetjük.

Egy háromperces, átlagosan 128 kbit/s-os hanganyag adatmérete körülbelül 128 000 · 180 / 8 = 2 880 000 bájt. A bitráta önmagában nem minőségi osztályzat. A kodek, a csatornák száma és a felvétel tartalma is befolyásolja az eredményt.

### III.3.11. Négy hangfájl összehasonlítása

A mellékelt dallam tizenhat fél másodperces hangból áll. A négy fájlt visszafejtettük 44 100 Hz-es, 16 bites, monó PCM-re. A táblázat utolsó oszlopa azt mutatja, hány időpontban tért el a visszakapott egész szám a kiinduló WAV megfelelő mintájától.

| Meghallgatható fájl | Méret bájtban | Eltérő minták |
| --- | ---: | ---: |
| [Eredeti PCM WAV](17-mintak/dallam.wav) | 705 644 | 0 |
| [FLAC](17-mintak/dallam.flac) | 161 745 | 0 |
| [MP3, 128 kbit/s](17-mintak/dallam.mp3) | 129 192 | 351 423 |
| [Durván kvantált PCM WAV](17-mintak/negybit.wav) | 705 644 | 352 640 |

**Mit bizonyít a nulla eltérés?** A FLAC ebben a mérésben az eredeti fájl méretének körülbelül 23 százalékát foglalja el, és valamennyi PCM-mintát pontosan visszaadja. Ez a hangadatra vonatkozik. A fájlfejléc és a kísérő adatok két formátumban eltérnek. Más hanganyagnál, különösen zajos felvételnél, a tömörítési arány is más lesz.

**Mit nem árul el az eltérő minták száma?** Egyetlen egységnyi és egy több ezer egységnyi eltérés egyaránt egynek számít. Az MP3 és a durván kvantált WAV ezért a hasonló darabszám ellenére egészen másként szólhat. Összehasonlításkor érdemes ugyanannak a hangnak a lecsengését figyelni, közel azonos és kényelmes hangerővel.

Lejátszáskor a dekóder mintákat állít elő, a digitális–analóg átalakító és a rekonstrukciós szűrő folytonos villamos jelet hoz létre, a hangszóró pedig ismét nyomásváltozásokat kelt. Az eredményben így a teljes folyamat döntései hallhatók a sávkorlátozástól a kvantáláson át a választott tömörítésig.

[III.2. Formázott szöveg](16-formazott-szoveg.md) · [Tartalomjegyzék](jegyzet.md) · [I.1-09. Az MP3 elmélete](01-kiegészítő-anyagok/01-09-mp3-es-informacio.md) · [III.4. A videó digitalizálása](18-video.md)
