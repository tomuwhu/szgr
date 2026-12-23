# II.9. Shellszkriptek Linux és Windows alatt

### II.9.1. A parancssortól a programig

Egy beadandóhoz forrásfájl, dokumentáció és egy képeket tartalmazó könyvtár tartozik. A javítás előtt szeretnénk tudni, hogy a felsorolt útvonalak közül hány jelöl fájlt, hány könyvtárat, és hányat nem sikerült azonosítani. Egyetlen beadandónál elég lehet a könyvtárlista. Száz beadandónál már érdemes pontosan leírni a döntés menetét.

A **shellszkript** szövegfájlban tárolt program, amelynek utasításait egy parancsértelmező hajtja végre. A parancsok mellett adatokat tárolhat, feltételt vizsgálhat, ismételhet és névvel ellátott részfeladatokat hívhat meg.

| Fogalom | Szerepe a leltárban |
| --- | --- |
| Argumentum | Egy ellenőrizendő útvonal. |
| Változó | Az eddig talált fájlok száma. |
| Elágazás | Az aktuális útvonal besorolása. |
| Ciklus | Minden megadott útvonal feldolgozása. |
| Függvény vagy alprogram | Egyetlen elem vizsgálata. |
| Kilépési kód | A hívó programnak szóló összesített állapot. |

A cél mindhárom nyelven ugyanaz. A Bash gyakran parancsok sikerességét vizsgálja, a CMD szöveghelyettesítéssel és címkékkel is dolgozik, a PowerShell pedig típusos objektumokat adhat tovább. Ezek a különbségek meghatározzák, hogyan építjük fel a programot.

A fejezet végén a három teljes változat külön is elérhető. A példák közönséges helyi fájlokra és könyvtárakra vonatkoznak. A programok csak a megadott neveket vizsgálják, a könyvtárak tartalmát nem járják be.

### II.9.2. Forrásfájl, indítás és megjegyzések

Az alábbi három rövid program ugyanazt az üdvözlést írja ki. Az indítási példákban a munkakönyvtár tartalmazza a megfelelő fájlt.

**Bash – `koszon.sh`**

```bash
#!/usr/bin/env bash
# Az elso argumentum a nev
printf 'Szia, %s!\n' "$1"
```

A `bash koszon.sh "Kiss Anna"` közvetlenül a Bashnak adja a fájlt. Linuxon a `chmod +x koszon.sh` után a `./koszon.sh "Kiss Anna"` alak is használható. Ekkor az első sor, a *shebang* jelöli ki az értelmezőt. A fájlt célszerű UTF-8 kódolással, BOM nélkül és LF sorvégekkel menteni.

**CMD – `koszon.cmd`**

```bat
@echo off
rem Az elso argumentum a nev
echo Szia, %~1!
```

A `koszon.cmd "Kiss Anna"` parancsot CMD-ben adjuk ki. Az `echo off` kikapcsolja a végrehajtott parancsok visszaírását, a `@` már az első sor megjelenítését is elnyomja. A `%~1` leveszi az első argumentum külső idézőjeleit. Ez az egyszerű kiírás hétköznapi neveket feltételez, a CMD vezérlőjelei külön kezelést igényelnek.

**PowerShell – `koszon.ps1`**

```powershell
param([string]$Nev)
# A nev szoveges parameter
"Szia, $Nev!"
```

A `.\koszon.ps1 -Nev "Kiss Anna"` név szerint adja át a paramétert. A `.\` a jelenlegi könyvtárra utal. A szkriptek indítását a gép végrehajtási házirendje korlátozhatja. A példák futtatásához nincs szükség rendszergazdai műveletre.

### II.9.3. Értékadás, szöveg és aritmetika

A változó neve ugyanaz maradhat, miközben az értéke változik. Egy számláló növelésekor előbb a régi értéket olvassuk ki, hozzáadunk egyet, majd az eredményt ugyanott tároljuk.

**Bash**

```bash
nev="Kiss Anna"
db=7
db=$((db + 1))
printf '%s: %d\n' "$nev" "$db"
```

Az értékadásban az egyenlőségjel körül nincs szóköz. A `db = 7` alak egy `db` nevű parancsot próbálna meghívni. A `$((...))` egész aritmetikai kifejezés értékét illeszti be. A `printf` formátumában a `%s` szöveget, a `%d` egész számot jelöl.

**CMD**

```bat
setlocal
set "nev=Kiss Anna"
set "db=7"
set /a db+=1
echo %nev%: %db%
endlocal
```

A `set "nev=érték"` alakban a külső idézőjelek nem részei a tárolt értéknek. A `set /a` számításként értelmezi a kifejezést. A `setlocal` és az `endlocal` között végzett környezeti módosítások a blokk végén visszaállnak.

**PowerShell**

```powershell
$nev = 'Kiss Anna'
[int]$db = 7
$db++
"$nev kapott $db pontot."
```

Az `[int]` egész típust jelöl. A `'7' + 1` eredménye itt a `71` szöveg, míg a `7 + 1` eredménye a 8 szám. Az első operandus típusa befolyásolja a műveletet. A változó értékét dupla idézőjelek között a PowerShell behelyettesíti, egyszeres idézőjelek között a dollárjel is közönséges karakter.

### II.9.4. Argumentumok és idézőjelek

A `leltar` program három adatot kapjon. Az első fájlnév maga is tartalmaz szóközt. A hívás végén ezért a `"mai jegyzet.txt" kepek vazlat.txt` argumentumsor áll. Ha elveszítjük az első név határait, három helyett négy elemet vizsgálunk.

| Adat | Bash | CMD kötegfájl | PowerShell, paraméterdeklaráció nélkül |
| --- | --- | --- | --- |
| Első argumentum | `"$1"` | `"%~1"` | `$args[0]` |
| Második argumentum | `"$2"` | `"%~2"` | `$args[1]` |
| Argumentumok száma | `$#` | Saját számlálóval | `$args.Count` |
| Összes argumentum | `"$@"` | `%*` | `$args` |

Bashban a `"$@"` minden eredeti argumentumot külön szóként őriz meg. A `"$*"` egyetlen szöveggé kapcsolja őket, alaphelyzetben szóközzel elválasztva. Az így kapott szövegből már nem derül ki, mely szóközök tartoztak az eredeti fájlnevekhez.

CMD-ben a `shift` után a korábbi második argumentum kerül az első helyére. A `%*` eközben továbbra is az eredeti argumentumsort jelöli. A `%~f1` teljes útvonalat, a `%~nx1` fájlnevet és kiterjesztést, a `%~a1` fájlattribútumokat kér le.

PowerShellben a névvel ellátott paraméterekhez kötött értékek külön változókba kerülnek. A `$args` a fennmaradó argumentumokat tartalmazza. A következő fejlécben a `-Hatar 75` felülírhatja az alapértelmezett 60-at.

```powershell
param(
    [Parameter(Mandatory)][string]$Nev,
    [ValidateRange(0,100)][int]$Hatar = 60
)
```

### II.9.5. Elágazás és feltételvizsgálat

Egy pontszám legalább 90 ponttól kiváló, 60 ponttól megfelelő, egyébként elégtelen. A bemenet most ellenőrzött, 0 és 100 közötti egész. A feltételek sorrendje fontos, hiszen 95 pontra mindkét alsó korlát teljesül.

```bash
pont=72
if (( pont >= 90 )); then
    echo Kivalo
elif (( pont >= 60 )); then
    echo Megfelelo
else
    echo Elegtelen
fi
```

Bashban az `if` az utána álló parancs kilépési állapotát vizsgálja. A `(( ... ))` aritmetikai vizsgálat akkor sikeres, ha a kifejezés értéke nem nulla. A `[[ -f "$ut" ]]` ezzel szemben azt vizsgálja, hogy az útvonal szabályos fájlra mutat-e.

```bat
set "pont=72"
if %pont% geq 90 (
    echo Kivalo
) else if %pont% geq 60 (
    echo Megfelelo
) else (
    echo Elegtelen
)
```

A CMD-ben a `geq` jelentése „nagyobb vagy egyenlő”. A zárójel után az `else` ugyanazon a soron következik. Szövegek összevetésére az `if /i "%nev%"=="anna"` alak a kis- és nagybetűk különbségét figyelmen kívül hagyja.

```powershell
$pont = 72
if ($pont -ge 90) { 'Kivalo' }
elseif ($pont -ge 60) { 'Megfelelo' }
else { 'Elegtelen' }
```

A PowerShell összehasonlító operátorai közül a `-eq` egyenlőséget, a `-ne` eltérést, a `-gt` és a `-lt` szigorú nagyságrendi viszonyt jelöl. Mindhárom program a `Megfelelo` ágat választja.

### II.9.6. Számlálós ciklus és a CMD sajátossága

Az első öt pozitív egész összege 15. A ciklus minden lépésében hozzáadjuk az aktuális számot az eddigi összeghez. A részösszegek rendre 1, 3, 6, 10 és 15. Ez a sorozat megmutatja, hogy az értékadás és az érték kiolvasása mikor történik.

```bash
osszeg=0
for ((i=1; i<=5; i++)); do
    ((osszeg += i))
    echo "$osszeg"
done
```

A három vezérlőkifejezés az inicializálás, a folytatási feltétel és a léptetés. Az első egyszer fut le, a második minden lehetséges belépés előtt, a harmadik minden szabályosan befejezett kör után.

```bat
@echo off
setlocal EnableDelayedExpansion
set /a osszeg=0
for /l %%i in (1,1,5) do (
    set /a osszeg+=%%i
    echo !osszeg!
)
endlocal
```

A CMD hármasa a kezdőértéket, a lépésközt és a végértéket adja meg. Kötegfájlban `%%i`, interaktívan `%i` a ciklusváltozó. A blokkban szereplő `%osszeg%` már a blokk beolvasásakor 0-ra cserélődne. Emiatt öt nullát látnánk, miközben az összeg helyesen nő. A `!osszeg!` késleltetett feloldása az aktuális értéket adja. Felkiáltójelet tartalmazó fájlneveknél ezt az üzemmódot körültekintően kell használni.

```powershell
$osszeg = 0
for ($i = 1; $i -le 5; $i++) {
    $osszeg += $i
    $osszeg
}
```

PowerShellben az önálló `$osszeg` kifejezés minden körben egy számot küld a sikeres kimeneti adatfolyamra. A hívó ezeket akár tömbként is összegyűjtheti.

### II.9.7. Bejárás és feltételes ismétlés

Amikor a bemeneti elemek már rendelkezésre állnak, a ciklus közvetlenül ezeken lépkedhet végig. Az alábbi három részlet két fájlnevet dolgoz fel. Az első fájlnévben lévő szóköz mindegyikben megmarad.

```bash
nevek=("mai jegyzet.txt" "terv.txt")
for nev in "${nevek[@]}"; do
    printf '%s\n' "$nev"
done
```

```bat
for %%F in ("mai jegyzet.txt" "terv.txt") do (
    echo %%~F
)
```

```powershell
$nevek = @('mai jegyzet.txt', 'terv.txt')
foreach ($nev in $nevek) { $nev }
```

A Bash idézett tömbkifejezése elemenként egy szót eredményez. CMD-ben a `%%~F` eltávolítja a fájlnevet határoló idézőjeleket. A PowerShell `foreach` ciklusa sorban átveszi a gyűjtemény objektumait.

**Előre ismeretlen ismétlésszám.** Egy fájl sorainak száma csak olvasás közben derülhet ki. Bashban a következő ciklus az üres sorokat kihagyja, a többit sorszámmal látja el.

```bash
n=0
while IFS= read -r sor || [[ -n "$sor" ]]; do
    [[ -z "$sor" ]] && continue
    ((n += 1))
    printf '%d. %s\n' "$n" "$sor"
done < "naplo.txt"
```

Az `IFS=` megőrzi a szélső szóközöket, a `-r` megakadályozza a fordított törtvonal külön értelmezését. A második feltétel az utolsó, sorvég nélküli szöveget is beengedi. A `continue` a következő körre ugrik, a `break` az egész ciklust lezárja.

### II.9.8. Mikor áll meg egy ciklus?

Egy 37 elemű adathalmazt legfeljebb tízes csoportokban dolgozunk fel. Minden lépésben a fennmaradó mennyiség és a tíz közül a kisebbet vesszük el. Így a számláló nem válik negatívvá.

```powershell
$marad = 37
while ($marad -gt 0) {
    $adag = [Math]::Min(10, $marad)
    $marad -= $adag
    "Adag=$adag, hatra=$marad"
}
```

A `while` a belépés előtt vizsgálja a feltételt. Nulla elemmel a ciklus egyszer sem indulna el. A PowerShell `do { ... } while (...)` alakja először végrehajtja a törzset, így legalább egyszer lefut.

CMD-ben ugyanez a vezérlés címkével és feltételes ugrással is kifejezhető.

```bat
@echo off
setlocal
set /a marad=37
:kor
if %marad% leq 0 goto vege
set /a adag=10
if %marad% lss 10 set /a adag=marad
set /a marad-=adag
echo Adag=%adag%, hatra=%marad%
goto kor
:vege
endlocal
```

| Kör | Belépéskor | Feldolgozott adag | Kilépéskor |
| --- | ---: | ---: | ---: |
| 1. | 37 | 10 | 27 |
| 2. | 27 | 10 | 17 |
| 3. | 17 | 10 | 7 |
| 4. | 7 | 7 | 0 |

A befejeződés indoka mindkét változatban ugyanaz. A hátralévő mennyiség nemnegatív egész, és minden végrehajtott körben legalább eggyel csökken. Ha az adag nulla lehetne pozitív maradék mellett, ez az érvelés már nem lenne érvényes.

### II.9.9. Függvények és visszatérési értékek

Egy téglalap területét több helyen is ki kell számítani. A számítást külön névvel látjuk el, így a hívó két oldalt ad át, és az eredmény felhasználásával foglalkozhat. A példák kis pozitív egészeket feltételeznek.

**Bash**

```bash
terulet() {
    local a="$1" b="$2"
    printf '%d\n' "$((a * b))"
}
eredmeny=$(terulet 6 7)
echo "$eredmeny"
```

A függvény saját pozíció szerinti argumentumokat kap. A `local` a segédváltozókat a függvényhez köti. A `$(...)` a szabványos kimenetet veszi át, a záró soremeléseket levágja. A `return 42` ezzel szemben 42-es kilépési állapotot adna, amit a shell sikertelenségként értelmezne.

**CMD**

```bat
@echo off
setlocal
call :terulet 6 7
echo %eredmeny%
exit /b 0

:terulet
set /a eredmeny=%1 * %2
exit /b 0
```

A `call :terulet` megjegyzi a visszatérés helyét. Az alprogram az eredményt a hívóval közös változóba írja. Az első `exit /b` megakadályozza, hogy a főprogram az eredmény kiírása után újra belefusson az alprogramba.

**PowerShell**

```powershell
function Get-Terulet {
    param([int]$A, [int]$B)
    return ($A * $B)
}
$eredmeny = Get-Terulet -A 6 -B 7
```

Az eredmény itt szám marad. A függvényben minden el nem nyelt sikeres kimenet a hívóhoz jut. Egy közbeiktatott szöveges üzenet miatt az eredmény akár kételemű tömbbé válhat.

### II.9.10. Hatókör, hibák és kilépési kódok

A függvények kétféle kérdésre válaszolhatnak. Mennyi a számítás eredménye? Sikerült egyáltalán a számítás? A leltárprogram három darabszámot ír ki, és ettől függetlenül egyetlen kilépési kódot ad vissza.

| Kód | A leltárprogram megállapodása |
| --- | --- |
| 0 | Minden megadott útvonal fájl vagy könyvtár. |
| 1 | Legalább egy útvonalat nem sikerült besorolni. |
| 2 | Hiányzik az argumentumlista. |

Bashban a `$?` a legutóbbi parancs állapota. Ha a következő parancs már egy üzenetet ír ki, az állapot megváltozik. Ezért a kódot közvetlenül a hívás után kell elmenteni.

```bash
bash 14-leltar.sh "mai jegyzet.txt"
kod=$?
if (( kod == 1 )); then echo "Ellenorizendo nev"; fi
```

CMD-ben az `if errorlevel 2` azt jelenti, hogy az állapot **legalább** 2. A nagyobb küszöböt vizsgáljuk előbb. Másik kötegfájl meghívásakor a `call` biztosítja a visszatérést.

```bat
call 14-leltar.cmd "mai jegyzet.txt"
if errorlevel 2 (
    echo Hibas hivas
) else if errorlevel 1 (
    echo Ellenorizendo nev
)
```

PowerShellben a `$LASTEXITCODE` a külső program vagy explicit `exit` utasítással befejezett szkript számkódját tárolhatja. A `$?` logikai sikerjelzés. A PowerShell saját parancsainál a megszakító hibák `try` és `catch` blokkal kezelhetők.

```powershell
try {
    Get-Item -LiteralPath 'mai jegyzet.txt' -ErrorAction Stop
} catch {
    Write-Warning $_.Exception.Message
}
```

A `-ErrorAction Stop` itt a hiányzó fájl miatt keletkező, egyébként nem megszakító hibát is a hibakezelő ágra irányítja.

### II.9.11. Teljes példa – Bash

[14-leltar.sh](14-leltar.sh) · Indítás a projektkönyvtárban

```bash
bash 14-leltar.sh 14-leltar.cmd . "nincs ilyen.txt"
```

```bash
#!/usr/bin/env bash
fajl=0
mappa=0
egyeb=0

vizsgal() {
    local ut="$1"
    if [[ -f "$ut" ]]; then
        ((fajl += 1))
    elif [[ -d "$ut" ]]; then
        ((mappa += 1))
    else
        ((egyeb += 1))
    fi
}

if (( $# == 0 )); then
    echo "Hasznalat: bash 14-leltar.sh UT [UT ...]" >&2
    exit 2
fi
for utvonal in "$@"; do
    vizsgal "$utvonal"
done
printf 'Fajl=%d Mappa=%d Egyeb=%d\n' "$fajl" "$mappa" "$egyeb"
if (( egyeb > 0 )); then exit 1; fi
exit 0
```

A `vizsgal` függvény saját `ut` változót használ, a három számláló viszont közös. A közvetlen függvényhívás ugyanabban a shellben módosítja őket. Ha a hívást parancshelyettesítésbe tennénk, a külön környezetben megváltozott számlálók értéke elveszne a hívó számára.

A `>&2` a használati útmutatót a hibakimenetre küldi. A normál kimenet így az összesítés számára marad szabadon.

### II.9.12. Teljes példa – CMD

[14-leltar.cmd](14-leltar.cmd) · Indítás CMD-ből

```bat
14-leltar.cmd 14-leltar.cmd . "nincs ilyen.txt"
```

```bat
@echo off
setlocal EnableExtensions DisableDelayedExpansion
set /a fajl=0, mappa=0, egyeb=0
if "%~1"=="" (
    echo Hasznalat: 14-leltar.cmd UT [UT ...] 1>&2
    exit /b 2
)

:kovetkezo
set "attr=%~a1"
call :vizsgal
shift
if not "%~1"=="" goto kovetkezo
echo Fajl=%fajl% Mappa=%mappa% Egyeb=%egyeb%
if %egyeb% gtr 0 exit /b 1
exit /b 0

:vizsgal
if "%attr:~0,1%"=="d" (
    set /a mappa+=1
) else if defined attr (
    set /a fajl+=1
) else (
    set /a egyeb+=1
)
exit /b 0
```

A `%~a1` az aktuális argumentumhoz tartozó attribútumokat adja meg. A `%attr:~0,1%` ebből a nulladik pozíciótól egy karaktert vesz ki. A kezdő `d` könyvtárat jelez. Ha az attribútumlista üres, a `set` törli az `attr` változót, így az `if defined` vizsgálat hamis lesz.

A főprogram az attribútumokat adja át közös változóban. A `call` sorába így nem kerül fájlnév. A `shift` minden körben eggyel előrelépteti az argumentumokat. Az üres argumentum a lista végét jelenti, ezért csak nem üres útvonalakat várunk.

### II.9.13. Teljes példa – PowerShell

[14-leltar.ps1](14-leltar.ps1) · Indítás PowerShellből

```powershell
.\14-leltar.ps1 14-leltar.cmd . "nincs ilyen.txt"
```

```powershell
function Get-Kategoria {
    param([string]$Ut)
    if (Test-Path -LiteralPath $Ut -PathType Leaf) {
        return 'Fajl'
    }
    if (Test-Path -LiteralPath $Ut -PathType Container) {
        return 'Mappa'
    }
    return 'Egyeb'
}

if ($args.Count -eq 0) {
    [Console]::Error.WriteLine('Hasznalat: .\14-leltar.ps1 UT [UT ...]')
    exit 2
}
$db = @{ Fajl = 0; Mappa = 0; Egyeb = 0 }
foreach ($ut in $args) {
    $kulcs = Get-Kategoria -Ut $ut
    $db[$kulcs]++
}
'Fajl={0} Mappa={1} Egyeb={2}' -f $db.Fajl, $db.Mappa, $db.Egyeb
if ($db.Egyeb -gt 0) { exit 1 }
exit 0
```

A `Get-Kategoria` egy szöveges kulcsot ad vissza. A `$db` asszociatív tömbben minden kategórianévhez egy számláló tartozik. A `$db[$kulcs]++` mindig a kiválasztott bejegyzést növeli. Így a függvénynek nem kell ismernie a számlálókat.

A `-LiteralPath` a megadott nevet szó szerint kezeli. A `Leaf` a fájlrendszerben fájlt, a `Container` könyvtárat jelöl. A `-f` formázó operátor a sorszámozott helyekre illeszti az eredményeket.

### II.9.14. A három program összehasonlítása

A mintahívásban az első argumentum egy létező fájl, a második az aktuális könyvtár, a harmadik egy feltételezetten hiányzó név. Azonos környezetben a három program ugyanazt a számlálási szabályt követi.

| Feldolgozott argumentum | Fájl | Mappa | Egyéb |
| --- | ---: | ---: | ---: |
| Induláskor | 0 | 0 | 0 |
| `14-leltar.cmd` | 1 | 0 | 0 |
| `.` | 1 | 1 | 0 |
| `"nincs ilyen.txt"` | 1 | 1 | 1 |

A kimenet `Fajl=1 Mappa=1 Egyeb=1`, a kilépési kód 1. Az utolsó argumentum elhagyásával az egyéb elemek száma nullára csökken, a kilépési kód 0 lesz. Argumentum nélkül a használati üzenet jelenik meg, és a kód 2.

**Miért egyezik meg a számlálás?** Minden lépés pontosan egy számlálót növel eggyel. Ezért a három számláló összege minden kör után a már feldolgozott argumentumok száma. Ez a ciklus invariánsa. Azonos útvonal kétszeri megadása két előfordulást jelent.

| Nyelvi döntés | Bash | CMD | PowerShell |
| --- | --- | --- | --- |
| Bejárás | `for` és `"$@"` | `shift` és `goto` | `foreach` |
| Részfeladat | Függvény | Címkézett alprogram | Függvény |
| Adatátadás | Pozíció szerint | Közös változó | Név szerint |
| Számlálás | A függvényben | Az alprogramban | A hívóban |
| Befejezés | `exit` | `exit /b` | `exit` |

A példák nem üres, helyi útvonalakat feltételeznek, helyettesítő karakterek nélkül. Az „egyéb” kategória oka lehet hiányzó név vagy hozzáférési akadály is. A szimbolikus hivatkozások, speciális eszközfájlok és a különböző shellvezérlő karakterek kezelése rendszerenként eltérhet.

[II.8. Shellparancsok](13-shell.md) · [Tartalomjegyzék](jegyzet.md) · [III.1. Szövegfájlok és karakterkódolás](15-szovegfajlok.md)
