#include "fajlszam.h"
#include <inttypes.h>
#include <stdio.h>

#ifdef _WIN32
int wmain(int argc, wchar_t *argv[])
#else
int main(int argc, char *argv[])
#endif
{
    if (argc != 3 || !argv[1][0]) {
        fputs("Hasznalat: fajlszam KONYVTAR KITERJESZTES\n", stderr);
        return 2;
    }
    const Kar *ext = argv[2];
    if (*ext == '.') ++ext;
    if (!ervenyes(ext)) {
        fputs("Hibas kiterjesztes. Pelda: txt vagy .txt\n", stderr);
        return 2;
    }
    uintmax_t db = 0;
    if (!bejar(argv[1], ext, &db)) {
        fprintf(stderr, "Hianyos bejaras. Reszeredmeny: %" PRIuMAX "\n", db);
        return 1;
    }
    printf("%" PRIuMAX "\n", db);
    return 0;
}
