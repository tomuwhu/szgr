#include "fajlszam.h"
#include <stddef.h>

static Kar kisbetu(Kar c) {
    return (c >= 'A' && c <= 'Z') ? (Kar)(c + 'a' - 'A') : c;
}

bool ervenyes(const Kar *ext) {
    if (!*ext) return false;
    for (; *ext; ++ext)
        if (*ext == '.' || *ext == '/' || *ext == '\\' ||
            *ext == '*' || *ext == '?') return false;
    return true;
}

bool egyezik(const Kar *nev, const Kar *ext) {
    const Kar *pont = NULL;
    for (const Kar *p = nev; *p; ++p)
        if (*p == '.') pont = p;
    if (!pont || pont == nev || !pont[1]) return false;
    const Kar *p = pont + 1;
    while (*p && *ext && kisbetu(*p) == kisbetu(*ext)) {
        ++p;
        ++ext;
    }
    return !*p && !*ext;
}
