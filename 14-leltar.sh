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
