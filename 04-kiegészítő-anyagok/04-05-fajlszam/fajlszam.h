#ifndef FAJLSZAM_H
#define FAJLSZAM_H

#include <stdbool.h>
#include <stdint.h>
#ifdef _WIN32
#include <wchar.h>
typedef wchar_t Kar;
#define SZ(x) L##x
#else
typedef char Kar;
#define SZ(x) x
#endif

/* A kiterjesztés a kezdőpont nélkül értendő. */
bool ervenyes(const Kar *ext);
bool egyezik(const Kar *nev, const Kar *ext);
/* A db kezdeti értékéhez ad. Hamis eredménynél a részösszeg hiányos. */
bool bejar(const Kar *mappa, const Kar *ext, uintmax_t *db);
#endif
