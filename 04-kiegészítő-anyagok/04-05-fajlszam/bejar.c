#ifndef _WIN32
#define _POSIX_C_SOURCE 200809L
#endif
#include "fajlszam.h"
#include <stdio.h>
#include <stdlib.h>
#include <string.h>

#ifdef _WIN32
#include <windows.h>
#define HOSSZ wcslen
#define ELVAL SZ('\\')
#else
#include <dirent.h>
#include <sys/stat.h>
#include <errno.h>
#define HOSSZ strlen
#define ELVAL '/'
#endif

static Kar *ut(const Kar *dir, const Kar *nev) {
    size_t a = HOSSZ(dir), b = HOSSZ(nev);
    if (a > SIZE_MAX / sizeof(Kar) - 2 ||
        b > SIZE_MAX / sizeof(Kar) - a - 2) return NULL;
    Kar *p = malloc((a + b + 2) * sizeof *p);
    if (!p) return NULL;
    memcpy(p, dir, a * sizeof *p);
    bool kell = a && dir[a-1] != '/';
#ifdef _WIN32
    if (a && dir[a-1] == '\\') kell = false;
#endif
    if (kell) p[a++] = ELVAL;
    memcpy(p+a, nev, (b+1) * sizeof *p);
    return p;
}

static bool pontnev(const Kar *s) {
    return s[0] == '.' && (!s[1] || (s[1] == '.' && !s[2]));
}

static bool novel(uintmax_t *db) {
    if (*db == UINTMAX_MAX) {
        fputs("A szamlalo megtelt.\n", stderr);
        return false;
    }
    ++*db;
    return true;
}

#ifdef _WIN32
static bool hiba(const Kar *mappa, DWORD kod) {
    fprintf(stderr, "Windows hiba %lu: %ls\n", (unsigned long)kod, mappa);
    return false;
}

bool bejar(const Kar *mappa, const Kar *ext, uintmax_t *db) {
    if (mappa[0] && mappa[1] == ':' && !mappa[2]) {
        fputs("A meghajto gyokerehez adj meg perjelet: C:/\n", stderr);
        return false;
    }
    DWORD attr = GetFileAttributesW(mappa);
    if (attr == INVALID_FILE_ATTRIBUTES) return hiba(mappa, GetLastError());
    if (!(attr & FILE_ATTRIBUTE_DIRECTORY) || (attr & FILE_ATTRIBUTE_REPARSE_POINT))
        return hiba(mappa, ERROR_DIRECTORY);
    Kar *minta = ut(mappa, SZ("*"));
    if (!minta) return hiba(mappa, ERROR_NOT_ENOUGH_MEMORY);
    WIN32_FIND_DATAW adat;
    HANDLE h = FindFirstFileW(minta, &adat);
    DWORD kod = h == INVALID_HANDLE_VALUE ? GetLastError() : ERROR_SUCCESS;
    free(minta);
    if (h == INVALID_HANDLE_VALUE)
        return kod == ERROR_FILE_NOT_FOUND || hiba(mappa, kod);

    bool ok = true;
    do {
        const Kar *nev = adat.cFileName;
        DWORD a = adat.dwFileAttributes;
        if (pontnev(nev) || (a & FILE_ATTRIBUTE_REPARSE_POINT)) continue;
        if (a & FILE_ATTRIBUTE_DIRECTORY) {
            Kar *gyerek = ut(mappa, nev);
            if (!gyerek) { ok = hiba(mappa, ERROR_NOT_ENOUGH_MEMORY); break; }
            if (!bejar(gyerek, ext, db)) ok = false;
            free(gyerek);
        } else if (egyezik(nev, ext) && !novel(db)) {
            ok = false;
            break;
        }
    } while (FindNextFileW(h, &adat));
    if (ok) {
        kod = GetLastError();
        if (kod != ERROR_NO_MORE_FILES) ok = hiba(mappa, kod);
    }
    if (!FindClose(h)) ok = hiba(mappa, GetLastError());
    return ok;
}
#else
bool bejar(const Kar *mappa, const Kar *ext, uintmax_t *db) {
    struct stat gy;
    if (lstat(mappa, &gy) != 0) { perror(mappa); return false; }
    if (!S_ISDIR(gy.st_mode)) {
        fprintf(stderr, "Nem konyvtar: %s\n", mappa);
        return false;
    }
    DIR *d = opendir(mappa);
    if (!d) { perror(mappa); return false; }
    bool ok = true;
    for (;;) {
        errno = 0;
        struct dirent *e = readdir(d);
        if (!e) {
            if (errno) { perror(mappa); ok = false; }
            break;
        }
        const char *nev = e->d_name;
        if (pontnev(nev)) continue;
        char *p = ut(mappa, nev);
        if (!p) { perror("ut"); ok = false; break; }
        struct stat st;
        if (lstat(p, &st) != 0) { perror(p); ok = false; }
        else if (S_ISDIR(st.st_mode)) {
            if (!bejar(p, ext, db)) ok = false;
        } else if (S_ISREG(st.st_mode) && egyezik(nev, ext)) {
            if (!novel(db)) ok = false;
        }
        free(p);
    }
    if (closedir(d) != 0) { perror(mappa); ok = false; }
    return ok;
}
#endif
