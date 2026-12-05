#include <stdio.h>
#define N 10
/* block comment */
typedef struct { int x; } point;
int main(void) {
    char c = '\n';
    unsigned long n = 0xFFUL + 1.5f;
    for (int i = 0; i < N; i++) printf("%d\n", i);
    return 0;
}
