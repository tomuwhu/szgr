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
