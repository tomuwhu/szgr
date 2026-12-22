/* C17. Az adatszerkezetek kezdetben nullazottak.
   Az out parameter minden kivetelnel ervenyes int cim legyen. */
#include <stdio.h>
#include <stdlib.h>
#include <stdbool.h>
#include <stdint.h>
#include <limits.h>
#define KAP 4
#define SZINT 12
#define TESZT(x) do { if (!(x)) { fprintf(stderr,"Hiba: %d\n",__LINE__); exit(1); } } while(0)

static void *foglal(size_t n) {
    void *p = malloc(n);
    if (!p) { fputs("Nincs eleg memoria\n", stderr); exit(1); }
    return p;
}

typedef struct Elem {
    int kulcs;
    struct Elem *kov;
} Elem;

static Elem *uj(int x, Elem *kov) {
    Elem *p = foglal(sizeof *p);
    p->kulcs = x;
    p->kov = kov;
    return p;
}

/* Rendezett halmaz: a hely a modosithato mutato cime. */
static Elem **hely(Elem **pp, int x) {
    while (*pp && (*pp)->kulcs < x) pp = &(*pp)->kov;
    return pp;
}
static bool beszur(Elem **fej, int x) {
    Elem **pp = hely(fej, x);
    if (*pp && (*pp)->kulcs == x) return false;
    *pp = uj(x, *pp);
    return true;
}
static bool torol(Elem **fej, int x) {
    Elem **pp = hely(fej, x), *p = *pp;
    if (!p || p->kulcs != x) return false;
    *pp = p->kov;
    free(p);
    return true;
}
static void push(Elem **v, int x) { *v = uj(x, *v); }
static bool pop(Elem **v, int *out) {
    Elem *p = *v;
    if (!p) return false;
    *out = p->kulcs;
    *v = p->kov;
    free(p);
    return true;
}
typedef struct { Elem *elso, *utolso; } Sor;
static void betesz(Sor *s, int x) {
    Elem *p = uj(x, NULL);
    if (s->utolso) s->utolso->kov = p;
    else s->elso = p;
    s->utolso = p;
}
static bool kivesz(Sor *s, int *out) {
    if (!pop(&s->elso, out)) return false;
    if (!s->elso) s->utolso = NULL;
    return true;
}

typedef struct { int a[KAP]; size_t n; } Verem;
static bool v_be(Verem *v, int x) {
    if (v->n == KAP) return false;
    v->a[v->n++] = x;
    return true;
}
static bool v_ki(Verem *v, int *out) {
    if (!v->n) return false;
    *out = v->a[--v->n];
    return true;
}
typedef struct { int a[KAP]; size_t fej, n; } KorSor;
static bool s_be(KorSor *s, int x) {
    if (s->n == KAP) return false;
    s->a[(s->fej + s->n) % KAP] = x;
    s->n++;
    return true;
}
static bool s_ki(KorSor *s, int *out) {
    if (!s->n) return false;
    *out = s->a[s->fej];
    s->fej = (s->fej + 1) % KAP;
    s->n--;
    return true;
}

/* Az elso olyan index, ahol az ertek legalabb x. Ha nincs, n. */
static size_t also(const int *a, size_t n, int x) {
    size_t bal = 0, jobb = n;
    while (bal < jobb) {
        size_t m = bal + (jobb - bal) / 2;
        if (a[m] < x) bal = m + 1;
        else jobb = m;
    }
    return bal;
}

typedef struct Fa {
    int kulcs;
    struct Fa *bal, *jobb;
} Fa;
static Fa **fa_hely(Fa **pp, int x) {
    while (*pp && (*pp)->kulcs != x)
        pp = x < (*pp)->kulcs ? &(*pp)->bal : &(*pp)->jobb;
    return pp;
}
static bool fa_be(Fa **gy, int x) {
    Fa **pp = fa_hely(gy, x);
    if (*pp) return false;
    Fa *p = foglal(sizeof *p);
    *p = (Fa){x, NULL, NULL};
    *pp = p;
    return true;
}
static bool fa_ki(Fa **gy, int x) {
    Fa **pp = fa_hely(gy, x);
    if (!*pp) return false;
    if ((*pp)->bal && (*pp)->jobb) {
        Fa **utod = &(*pp)->jobb;
        while ((*utod)->bal) utod = &(*utod)->bal;
        (*pp)->kulcs = (*utod)->kulcs;
        pp = utod;
    }
    Fa *p = *pp;
    *pp = p->bal ? p->bal : p->jobb;
    free(p);
    return true;
}

/* Ugrólista. A fejelem kulcsat soha nem hasonlitjuk.
   A valtozo meretu kov tomb pontosan h szintet tarol. */
typedef struct Torony {
    int kulcs;
    struct Torony **kov;
} Torony;
static Torony *torony(int x, int h) {
    Torony *p = foglal(sizeof *p);
    p->kulcs = x;
    p->kov = foglal((size_t)h * sizeof *p->kov);
    for (int i = 0; i < h; i++) p->kov[i] = NULL;
    return p;
}
static void bont(Torony *p) { free(p->kov); free(p); }
static Torony *keres(Torony *p, int x, Torony **elozo) {
    for (int i = SZINT-1; i >= 0; i--) {
        while (p->kov[i] && p->kov[i]->kulcs < x) p = p->kov[i];
        if (elozo) elozo[i] = p;
    }
    return p->kov[0];
}
static bool u_be(Torony *fej, int x) {
    Torony *ut[SZINT], *q = keres(fej, x, ut);
    if (q && q->kulcs == x) return false;
    int h = 1;
    while (h < SZINT && rand() < RAND_MAX / 2) h++;
    Torony *p = torony(x, h);
    for (int i = 0; i < h; i++) {
        p->kov[i] = ut[i]->kov[i];
        ut[i]->kov[i] = p;
    }
    return true;
}
static bool u_ki(Torony *fej, int x) {
    Torony *ut[SZINT], *p = keres(fej, x, ut);
    if (!p || p->kulcs != x) return false;
    for (int i = 0; i < SZINT && ut[i]->kov[i] == p; i++)
        ut[i]->kov[i] = p->kov[i];
    bont(p);
    return true;
}
int main(void) {
    int x, y;
    Elem *v = NULL, *lista = NULL;
    Verem tv = {0};
    Sor sor = {0};
    KorSor ks = {0};
    TESZT(!pop(&v,&x) && !v_ki(&tv,&y));
    for (int i = 1; i <= KAP; i++) {
        push(&v,i); TESZT(v_be(&tv,i));
    }
    TESZT(!v_be(&tv,99));
    printf("Verem:");
    for (int i = KAP; i > 0; i--) {
        TESZT(pop(&v,&x) && v_ki(&tv,&y) && x == i && y == i);
        printf(" %d", x);
    }
    printf("\nSor:");
    for (int i = 1; i <= 8; i++) {
        betesz(&sor,i); TESZT(s_be(&ks,i));
        if (i >= KAP) {
            TESZT(!s_be(&ks,99));
            TESZT(kivesz(&sor,&x) && s_ki(&ks,&y) && x == y && x == i-KAP+1);
            printf(" %d", x);
        }
    }
    while (kivesz(&sor,&x)) { TESZT(s_ki(&ks,&y) && x == y); printf(" %d", x); }
    TESZT(!sor.utolso && !s_ki(&ks,&x));
    betesz(&sor,42); TESZT(kivesz(&sor,&x) && x == 42);
    int input[] = {8,4,12,2,6,10,14,INT_MIN,INT_MAX};
    int a[] = {INT_MIN,2,4,6,8,10,12,14,INT_MAX};
    size_t n = sizeof a / sizeof a[0];
    Fa *gy = NULL;
    Torony *fej = torony(0,SZINT);
    srand(42);
    for (size_t i = 0; i < n; i++) {
        int z = input[i];
        TESZT(beszur(&lista,z) && fa_be(&gy,z) && u_be(fej,z));
        TESZT(!beszur(&lista,z) && !fa_be(&gy,z) && !u_be(fej,z));
    }
    printf("\nRendezett halmaz:");
    for (size_t i = 0; i < n; i++) {
        int z = a[i];
        TESZT(also(a,n,z) == i && (*hely(&lista,z))->kulcs == z);
        TESZT(*fa_hely(&gy,z) && keres(fej,z,NULL)->kulcs == z);
        printf(" %d",z);
    }
    TESZT(also(a,n,7) == 4 && also(NULL,0,1) == 0);
    TESZT(!torol(&lista,7) && !fa_ki(&gy,7) && !u_ki(fej,7));
    for (size_t i = 0; i < n; i++) {
        int z = input[i];
        TESZT(torol(&lista,z) && fa_ki(&gy,z) && u_ki(fej,z));
    }
    TESZT(!lista && !gy && !fej->kov[0]);
    bont(fej);
    puts("\nMinden teszt sikerult.");
    return 0;
}
