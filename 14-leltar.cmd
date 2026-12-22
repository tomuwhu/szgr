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
