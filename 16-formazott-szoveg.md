# III.2. Formázott szöveg

### III.2.1. Mitől lesz a szövegből dokumentum?

Egy kerékpáros az első 100 métert 20 másodperc, a következő 120 métert 30 másodperc alatt tette meg. A mérésből jegyzőkönyvet írunk. Az olvasó szeretné látni a szakaszokat, a számítás menetét és az eredményt. Egy másik programnak elegendő volna a négy mért érték, ha azt is tudná, melyik távolság és melyik idő.

A szövegfájloknál eddig azt vizsgáltuk, hogyan lesz a bájtokból olvasható karaktersorozat. Most további kérdés merül fel. Miből ismeri fel a feldolgozóprogram, hogy az első sor cím, a következő néhány sor táblázat, a levezetésben pedig két kifejezés egymás alatt, törtként szerepel?

| Réteg | Döntés a jegyzőkönyvben |
| --- | --- |
| Karakterkódolás | Az „ő” betűt UTF-8-ban a `C5 91` bájtok tárolják. |
| Tartalom | Az első szakasz hossza 100 méter. |
| Szerkezet | A 100 az első adatsor távolságot jelölő cellájába kerül. |
| Megjelenés | A számokat jobbra igazítjuk, a fejlécet kiemeljük. |

A **jelölőnyelv** a szövegben elhelyezett jelekkel teszi felismerhetővé az egyes részek szerepét. Ha egy bekezdést fejezetcímként jelölünk meg, a feldolgozóprogram felveheti a tartalomjegyzékbe. A betűméret növelése önmagában ehhez kevés információt ad.

A fejezetben ugyanannak a mérésnek két változata készül. A [Markdown-jegyzőkönyv](16-mintak/meres.md) az olvasót vezeti végig a számításon. Az [XML-adatfájl](16-mintak/meres.xml) a bemeneti értékeket őrzi meg újrafeldolgozásra.

### III.2.2. Markdown – címek, bekezdések és kiemelések

A Markdown célja, hogy a forrás egyszerű szövegszerkesztővel is olvasható és szerkeszthető maradjon. A feldolgozó a sorok elején és a szövegen belül álló jelölésekből ismeri fel a dokumentum részeit.

**A jegyzőkönyv forrásának egy lehetséges kezdete**

```markdown
# Kerékpáros mérés

A kerékpáros két szakaszt tett meg **megállás nélkül**.

## A mérés célja

A teljes út *átlagsebességét* keressük.

### A mérés körülményei

A stopper a két szakasz határán is járt.
```

A kettőskeresztek száma a címsor szintjét jelzi. A Markdown ebben a jelölésmódban egytől hatig különbözteti meg a szinteket. A jelölés után szóköz áll. Az „A mérés körülményei” itt a második szintű részhez tartozik. Ha ugyanarra a szintre kerülne, a két rész egymás mellé rendelődne a dokumentum vázlatában.

A bekezdéseket üres sor választja el. Egy bekezdés forrását több sorba is tördelhetjük. A közönséges sorvég ilyenkor lágy sortörés, amelyet az olvasóprogram gyakran szóközként jelenít meg. Szándékos sortörést a CommonMark szerint a sor végére írt fordított törtvonallal vagy legalább két záró szóközzel kérhetünk.

| Forrás | Megjelenített alak | Szerep |
| --- | --- | --- |
| `*idő*` | *idő* | Hangsúly |
| `**eredmény**` | **eredmény** | Erős kiemelés |
| `\*jel\*` | \*jel\* | Szó szerint kiírt csillagok |

Az alapjelölések pontos értelmezését a [CommonMark specifikáció](https://spec.commonmark.org/0.31.2/) írja le.

### III.2.3. Listák, idézetek és forráskód

A feldolgozás lépéseinél számít a sorrend. A felhasznált eszközök felsorolásánál többnyire közömbös, hogy a stopper vagy a mérőszalag szerepel előbb. Ezt a különbséget a Markdown két listatípussal fejezi ki.

```markdown
1. Mérjük meg az első szakaszt.
   - Távolság méterben
   - Idő másodpercben
2. Ismételjük meg a mérést a második szakaszon.
3. Összesítsük a távolságokat és az időket.

> A stopper a két szakasz határán is járt.
```

A behúzott felsorolás az első ponthoz tartozik. A behúzást a fölérendelt pont szövegének kezdetéhez igazítottuk. A `>` jel idézetblokkot nyit, például a mérési napló eredeti megjegyzésének közlésére.

**Hogyan lehet magát a jelölést bemutatni?** A fordított aposztrófok közé tett rövid részletet a feldolgozó kódként kezeli. Így a `**fontos**` kifejezésben a csillagok is látszanak. Több sor esetén kerítéssel határolt kódblokkot használhatunk.

````text
```javascript
const ut = 100 + 120;
const ido = 20 + 30;
console.log(ut / ido);
```
````

A nyitó sorban szereplő `javascript` felirat alapján a megjelenítő különböző színeket használhat a kulcsszavakhoz és a számokhoz. A program futtatása külön művelet. A kódblokk önmagában csak közli a forrást.

A fenti három fordított aposztrófot tartalmazó példát a jegyzet saját Markdown-forrásában négy ilyen jel határolja. A rövidebb belső kerítés ezért nem zárja le a külső blokkot.

### III.2.4. Hivatkozások, képek és táblázatok

A hivatkozás két adatot kapcsol össze. A szögletes zárójelben az olvasónak szóló szöveg, a kerek zárójelben a cél címe szerepel.

```markdown
[Az előző fejezet](15-szovegfajlok.md)
[Az eredeti mérés](16-mintak/meres.xml)
```

A relatív elérési út kiindulópontja a hivatkozást tartalmazó dokumentum helye. Ebből a fejezetből a `16-mintak/meres.xml` út vezet az adatfájlhoz. A vele azonos mappában lévő `meres.md` forrásából már a `meres.xml` név is elegendő. Ha a teljes projektmappát áthelyezzük, ezek a kapcsolatok megmaradnak.

A kép jelölése felkiáltójellel kezdődik. A `![Az út két szakasza](utvonal.png)` alak egy elképzelt ábrát helyezne el a szövegben. A szögletes zárójel helyettesítő szövege a kép lényegét közvetíti, ha az ábra nem látható.

**A mérési táblázat forrása**

```markdown
| Szakasz | Út (m) | Idő (s) | Sebesség (m/s) |
| --- | ---: | ---: | ---: |
| A | 100 | 20 | 5 |
| B | 120 | 30 | 4 |
```

**A feldolgozott táblázat**

| Szakasz | Út (m) | Idő (s) | Sebesség (m/s) |
| --- | ---: | ---: | ---: |
| A | 100 | 20 | 5 |
| B | 120 | 30 | 4 |

Az elválasztó sorban a jobb oldali kettőspont jobbra igazítást kér. A `:---:` középre, a `:---` balra igazít. A mértékegységet a fejlécben adtuk meg, ezért minden sorhoz egyértelműen hozzárendelhető.

A táblázat a [GitHub Flavored Markdown](https://github.github.com/gfm/#tables-extension) egyik kiterjesztése. Egy kizárólag CommonMarkot támogató olvasó a függőleges vonalakat közönséges szövegként is megjelenítheti.

### III.2.5. A Markdown és a HTML kapcsolata

A jegyzőkönyvet Markdownban szerkesztettük. Hogyan lesz belőle böngészőben olvasható oldal? A Markdown-feldolgozó felismeri a forrás szerkezetét, majd annak megfelelő HTML-dokumentumot vagy dokumentumrészletet állít elő. A böngésző ebből építi fel az oldalt.

```text
Markdown-forrás
       ↓  a címsorok, bekezdések és táblázatok felismerése
Dokumentumszerkezet
       ↓  átalakítás
HTML-változat
       ↓  megjelenítés a választott stílussal
Olvasható weboldal
```

A [jegyzőkönyv forrása](16-mintak/meres.md) és [böngészőben megnyitható változata](16-mintak/meres.html) ugyanazt a két szakaszt tartalmazza. A kettőskeresztet a címsor hierarchiája, a függőleges vonalakat valódi táblázat váltja fel. A számításhoz külön képletfeldolgozó is szükséges.

| Felhasználás | A Markdown és a HTML szerepe |
| --- | --- |
| Szoftverdokumentáció | A fejlesztő a forráskód mellett szerkeszti a leírást, a dokumentációs oldal HTML-ben közli. |
| Oktatási jegyzet | A forrásból kereshető, egymásra hivatkozó webes fejezetek készülhetnek. |
| Blog, tudásbázis | Sok rövid írás közös megjelenést és navigációt kaphat. |
| Projektismertető | A tárhely a README fájlt formázott oldalként jelenítheti meg. |

Egyes Markdown-feldolgozók közvetlenül beillesztett HTML-részleteket is elfogadnak. Más környezetek ezeket szűrik vagy egyszerű szövegként mutatják. A több rendszerben használt jegyzetet ezért célszerű a közösen támogatott jelölésekre építeni.

A visszaalakítás sem mindig egyértelmű. Két különböző Markdown-jelölésből azonos címsor készülhet, ezért az eredeti forrást érdemes a közzétett változat mellett megőrizni.

### III.2.6. TeX-jelölés és MathJax

Az átlagsebességet szövegesen így is leírhatjuk, `(100+120)/(20+30)`. A zárójelek jelzik, hogy a két összeget kell elosztani egymással. A nyomtatott képletben ugyanezt a csoportosítást a törtvonal és az egymás fölött elhelyezett kifejezések mutatják.

A **TeX** matematikai jelölése szöveges parancsokkal írja le a képlet szerkezetét. A **MathJax** olyan megjelenítő szoftver, amely többek között TeX-jelöléssel írt képleteket tud böngészőben olvasható matematikai alakra hozni. A Markdown-feldolgozó és a képletmegjelenítő külön feladatot lát el.

**A forrásban álló képlet**

```text
$$
v_{\mathrm{átl}} = \frac{100+120}{20+30}
= \frac{220}{50} = 4{,}4\ \mathrm{m/s}
$$
```

**A megjelenített eredmény**

$$
v_{\mathrm{átl}} = \frac{100+120}{20+30}
= \frac{220}{50} = 4{,}4\ \mathrm{m/s}
$$

A `\frac` két csoportot vár. Az első a számláló, a második a nevező. Az aláhúzás alsó indexet vezet be. A `\mathrm` álló betűket kér a rövidítéshez és a mértékegységhez. A `4{,}4` alakban a kapcsos zárójel megakadályozza, hogy a tizedesvessző után felsoroláshoz illő térköz jelenjen meg.

Miért tér el az eredmény az 5 és 4 számtani közepétől? A lassabb szakasz 30 másodpercig, a gyorsabb csak 20 másodpercig tartott. Az idővel súlyozott átlag 4,4 m/s. A képletmegjelenítő a hibásan leírt 4,5-öt is szépen kiszedné. A számítás helyességét a szerzőnek kell ellenőriznie.

### III.2.7. Képlethatárok és gyakori matematikai jelölések

Egy rövid kifejezés a mondat részeként is olvasható. A hosszabb levezetést célszerű külön sorba helyezni. A MathJax TeX-bemenete alapbeállításban a `\(...\)` jelek között soron belüli, a `\[...\]` vagy `$$...$$` jelek között kiemelt képletet keres.

A sok Markdown-szerkesztőben megszokott `$...$` soron belüli alakot a MathJax alapértelmezésben nem kapcsolja be, mert a dollárjel pénzösszegeknél is előfordul. A ténylegesen használható jelölés a szerkesztő matematikai bővítményétől és a megjelenítő beállításaitól függ.

| TeX-forrás | Jelentés |
| --- | --- |
| `s_1`, `v_{12}` | Egyjegyű és többjegyű alsó index |
| `x^2`, `2^{10}` | Hatványozás |
| `\sqrt{x^2+y^2}` | Négyzetgyök összetett kifejezéssel |
| `\sum_{i=1}^{n} s_i` | Az első n szakasz hosszának összege |
| `\alpha \leq \beta` | Görög betűk és relációjel |

**Általánosítás n szakaszra.** Ha az egyes szakaszok hossza `s_i`, időtartama `t_i`, akkor a teljes út és az összes eltelt idő hányadosa adja az átlagsebességet.

```text
\frac{\sum_{i=1}^{n} s_i}{\sum_{i=1}^{n} t_i}
```

$$
\frac{\sum_{i=1}^{n} s_i}{\sum_{i=1}^{n} t_i}
$$

A matematikai bővítménynek a Markdown által is használt jeleket, például az aláhúzást és a fordított törtvonalat meg kell őriznie a képletben. A kódblokkba írt változat ezzel szemben szándékosan forrásként látható.

A [MathJax képlethatárokról szóló leírása](https://docs.mathjax.org/en/latest/input/tex/delimiters.html) ismerteti a beállításokat. A jegyzet PDF-je KaTeX segítségével készült, a mellékelt offline weboldal előre előállított MathML-t használ.

### III.2.8. XML – amikor az adatok szerepe is fontos

A jegyzőkönyvben az olvasó a fejléc alapján tudja, hogy a 100 métert, a 20 másodpercet jelent. Ha egy feldolgozóprogram kizárólag az oszlopok sorszámára hagyatkozik, az oszlopok felcserélése után téves eredményt számíthat.

Az **XML** (*Extensible Markup Language*) lehetőséget ad arra, hogy egy szakterület adataihoz saját elemneveket rendeljünk. A név jelentéséről az adatot küldő és fogadó félnek meg kell állapodnia.

```xml
<?xml version="1.0" encoding="UTF-8"?>
<meres>
  <szakasz jel="A">
    <utMeter>100</utMeter>
    <idoMasodperc>20</idoMasodperc>
  </szakasz>
  <szakasz jel="B">
    <utMeter>120</utMeter>
    <idoMasodperc>30</idoMasodperc>
  </szakasz>
</meres>
```

A deklaráció az XML változatát és a bájtok értelmezéséhez szükséges karakterkódolást közli. A dokumentum egyetlen gyökéreleme a `meres`. Ennek két közvetlen gyermekeleme van, mindkettő `szakasz` nevű. A `jel` attribútumuk különbözteti meg őket.

Az `utMeter` és az `idoMasodperc` elemek neve a mértékegységet is rögzíti. A `100` karakterekből álló szöveg számmá alakítása a feldolgozás része. Ha a következő méréshez újabb szakasz tartozik, ugyanilyen szerkezetű gyermekelemet adhatunk a gyökérhez.

A faalakú szerkezetet egy útvonallal is bejárhatjuk. Az XPath `/meres/szakasz[@jel='B']/idoMasodperc` kifejezés a B jelű szakasz időelemét választja ki. A kiválasztás akkor is ugyanarra a szakaszra mutat, ha az A és B sorrendje megváltozik.

Az [XML-mintafájl](16-mintak/meres.xml) csak a mért adatokat tartalmazza. Az átlagsebesség újraszámolható belőlük, így egy javított menetidő mellett nem marad benne elavult eredmény.

### III.2.9. Mikor helyes egy XML-dokumentum?

Az első ellenőrzés a **jól formáltság**. Egy XML-dokumentumnak pontosan egy gyökéreleme van. A kezdő és záró elemnevek kis- és nagybetűi számítanak, az elemek szabályosan egymásba ágyazódnak, az attribútumértékeket idézőjelek határolják.

```xml
<szakasz><utMeter>100</szakasz></utMeter>
```

A fenti sor hibás, mert a belül megnyitott `utMeter` elemet kellene előbb lezárni. Az ilyen hibát az XML-olvasó a mérés szakmai szabályainak ismerete nélkül felismeri.

A szövegben található különleges jeleket is meg kell különböztetni a jelöléstől. A `<nev>A &amp; B</nev>` elem szöveges értéke „A & B”. A `&lt;` karaktersorozat kisebb jelet jelöl.

A második ellenőrzés a **séma szerinti érvényesség**. A mellékelt [XSD-séma](16-mintak/meres.xsd) legalább egy szakaszt vár. Minden szakasznak egyedi azonosítót, nemnegatív egész méterben mért utat és pozitív egész másodpercben mért időt kell tartalmaznia.

```xml
<xs:element name="utMeter" type="xs:nonNegativeInteger"/>
<xs:element name="idoMasodperc" type="xs:positiveInteger"/>
```

| Eltérés a mintától | Jól formált? | Megfelel a sémának? |
| --- | --- | --- |
| Az idő záróeleme hiányzik | Nem | Nem ellenőrizhető |
| Az idő 0 másodperc | Igen | Nem |
| Mindkét azonosító A | Igen | Nem |
| Az első idő 21 másodperc | Igen | Igen |

A 21 másodperc lehet hibásan begépelt mérési adat is. A séma az előírt korlátokat ellenőrzi, a mérés hitelességéről külön kell meggyőződni.

A szerkezeti szabályokat a [W3C XML-ajánlása](https://www.w3.org/TR/xml/) részletezi.

### III.2.10. Melyik változatot érdemes megőrizni?

Tegyük fel, hogy a második szakasz idejét helyesbíteni kell. A stopper naplója szerint az érték 30 helyett 35 másodperc. Az új átlagsebesség 220 / 55 = 4 m/s. Melyik fájlban kell módosítani az adatot?

A válasz azon múlik, melyik fájlt tekintjük elsődleges forrásnak. Ha a mérési adatok az XML-fájlban vannak, ott javítjuk az időt. A változás a külön megszerkesztett Markdown-táblázatban magától nem jelenik meg. A táblázatot, a képletet és az értelmező szöveget is frissíteni kell, majd újra előállítani a közzétett változatokat.

| Formátum vagy eszköz | Mire használjuk? |
| --- | --- |
| [Markdown](16-mintak/meres.md) | A magyarázat és a számítás szerkeszthető forrása. |
| TeX és MathJax | Matematikai kifejezések leírása és webes megjelenítése. |
| [HTML](16-mintak/meres.html) | A kész jegyzőkönyv megnyitása böngészőben. |
| [XML](16-mintak/meres.xml) | A mért adatok átadása más programnak. |
| [XSD](16-mintak/meres.xsd) | A megengedett adatszerkezet és értéktartományok leírása. |
| PDF | Rögzített oldalkép nyomtatáshoz és terjesztéshez. |

**Kapcsolat az irodai dokumentumokkal.** A DOCX és az ODT fájlok belsejében is találunk XML-állományokat. A dokumentumcsomag a szöveg mellett stílusokat, képeket és további leíró adatokat is tartalmazhat. A szerző a szerkesztőben címsorstílust választ, a program pedig ezt a döntést strukturált formában tárolja.

A mellékletek az eredeti, 30 másodperces mérést őrzik. Ellenőrzéskor a két forrásban ugyanazokat az adatokat kell megtalálnunk, a közzétett változatban pedig az ezekből számított 4,4 m/s eredményt.

[III.1. Szövegfájlok és karakterkódolás](15-szovegfajlok.md) · [Tartalomjegyzék](jegyzet.md) · [III.3. A hang digitalizálása](17-hang.md)
