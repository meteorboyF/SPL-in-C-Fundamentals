// Class sheet: "Nested Loop related problems" (18 patterns) + patterns from the pattern handouts.
// The sheets draw spaces as "_" — the programs print real spaces.
(function () {
  const P = d => CN.add(Object.assign({ grid: true }, d));
  const R = String.raw;

  // ===================================================================== A. square blocks
  P({ id: 'cl-n1', group: 'cn:A', tag: 'Nested 1', sheet: 'Nested Loop related problems · Q1', stars: 1, title: '123 / 123 / 123', level: 'easy', input: '3', tests: ['4'], expect: ['123\n123\n123', '1234\n1234\n1234\n1234'],
    prompt: '<p>n rows, each printing 1 … n.</p>',
    idea: '<p>Every row is identical, so the inner loop never depends on the row. The value printed depends only on the <b>column</b>: <code>j</code>.</p>',
    code: R`
#include <stdio.h>

int main() {
    int n;
    scanf("%d", &n);
    for (int i = 1; i <= n; i++) {          //> n rows.
        for (int j = 1; j <= n; j++) {      //> n numbers in every row.
            printf("%d", j);                //> The value is the column number.
        }
        printf("\n");
    }
    return 0;
}` });

  P({ id: 'cl-n2', group: 'cn:A', tag: 'Nested 2', sheet: 'Nested Loop related problems · Q2', stars: 1, title: '123 / 234 / 345', level: 'easy', input: '3', tests: ['4'], expect: ['123\n234\n345', '1234\n2345\n3456\n4567'],
    prompt: '<p>Row i starts at i and prints n consecutive numbers.</p>',
    idea: '<p>Make the table: row 1 → 1, 2, 3, row 2 → 2, 3, 4. The value is <b>row + column − 1</b>, so it depends on both loop variables.</p>',
    formula: [['row i', 'printed'], ['1', '1 … n'], ['2', '2 … n+1'], ['i', 'i + j − 1 for j = 1 … n']],
    code: R`
#include <stdio.h>

int main() {
    int n;
    scanf("%d", &n);
    for (int i = 1; i <= n; i++) {
        for (int j = 1; j <= n; j++) {
            printf("%d", i + j - 1);        //> Each row is shifted up by one.
        }
        printf("\n");
    }
    return 0;
}` });

  P({ id: 'cl-n7', group: 'cn:A', tag: 'Nested 7', sheet: 'Nested Loop related problems · Q7', stars: 1, title: 'Solid square of stars', level: 'easy', input: '4', tests: ['2'], expect: ['****\n****\n****\n****', '**\n**'],
    prompt: '<p>An n × n block of stars.</p>',
    idea: '<p>The outer loop counts rows and the inner loop counts columns. <code>printf("\\n")</code> sits <b>after</b> the inner loop and inside the outer one.</p>',
    code: R`
#include <stdio.h>

int main() {
    int n;
    scanf("%d", &n);
    for (int i = 1; i <= n; i++) {
        for (int j = 1; j <= n; j++) printf("*");
        printf("\n");                       //> One newline per row, never inside the inner loop.
    }
    return 0;
}` });

  P({ id: 'cl-n9', group: 'cn:A', tag: 'Nested 9', sheet: 'Nested Loop related problems · Q9', stars: 2, title: 'Checkerboard 10101 / 01010', level: 'easy', input: '5', tests: ['3'], expect: ['10101\n01010\n10101\n01010\n10101', '101\n010\n101'],
    prompt: '<p>An n × n board of alternating 1s and 0s, starting with 1.</p>',
    idea: '<p>The <b>(i + j) parity trick</b>: moving one step right or down changes i + j by 1, which flips its parity. So print 1 when <code>(i + j) % 2 == 0</code>, otherwise 0.</p>',
    code: R`
#include <stdio.h>

int main() {
    int n;
    scanf("%d", &n);
    for (int i = 0; i < n; i++) {
        for (int j = 0; j < n; j++) {
            printf("%d", (i + j) % 2 == 0 ? 1 : 0);   //> Same parity as the top-left cell → 1.
        }
        printf("\n");
    }
    return 0;
}` });

  // ===================================================================== B. left triangles
  P({ id: 'cl-n6', group: 'cn:B', tag: 'Nested 6', sheet: 'Nested Loop related problems · Q6', stars: 1, title: '1 / 12 / 123', level: 'easy', input: '4', tests: ['3'], expect: ['1\n12\n123\n1234', '1\n12\n123'],
    prompt: '<p>Row i prints 1 … i.</p>',
    idea: '<p>The inner loop’s limit is the <b>row number</b>, <code>j &lt;= i</code>, which is what makes each row one longer.</p>',
    code: R`
#include <stdio.h>

int main() {
    int n;
    scanf("%d", &n);
    for (int i = 1; i <= n; i++) {
        for (int j = 1; j <= i; j++) printf("%d", j);   //> i numbers on row i.
        printf("\n");
    }
    return 0;
}` });

  P({ id: 'cl-n3', group: 'cn:B', tag: 'Nested 3', sheet: 'Nested Loop related problems · Q3', stars: 1, title: '1 / 23 / 345 / 4567', level: 'easy', input: '4', tests: ['3'], expect: ['1\n23\n345\n4567', '1\n23\n345'],
    prompt: '<p>Row i has i numbers and starts at i.</p>',
    idea: '<p>Two observations from the table: the <b>count</b> on row i is i, and the <b>start</b> is i. So print <code>i + j</code> for j = 0 … i−1.</p>',
    formula: [['row i', 'start', 'count', 'printed'], ['1', '1', '1', '1'], ['3', '3', '3', '3 4 5'], ['i', 'i', 'i', 'i … 2i−1']],
    code: R`
#include <stdio.h>

int main() {
    int n;
    scanf("%d", &n);
    for (int i = 1; i <= n; i++) {
        for (int j = 0; j < i; j++) printf("%d", i + j);   //> Start at i and take i steps.
        printf("\n");
    }
    return 0;
}` });

  P({ id: 'cl-n5', group: 'cn:B', tag: 'Nested 5', sheet: 'Nested Loop related problems · Q5', stars: 1, title: '3 / 32 / 321', level: 'easy', input: '4', tests: ['3'], expect: ['4\n43\n432\n4321', '3\n32\n321'],
    prompt: '<p>Row i counts down from n, printing i numbers.</p>',
    idea: '<p>The inner loop can count <b>down</b>: start at n and stop after i numbers, at <code>n − i + 1</code>.</p>',
    code: R`
#include <stdio.h>

int main() {
    int n;
    scanf("%d", &n);
    for (int i = 1; i <= n; i++) {
        for (int j = n; j >= n - i + 1; j--) printf("%d", j);   //> n, n−1, … — i numbers in total.
        printf("\n");
    }
    return 0;
}` });

  P({ id: 'cl-n8', group: 'cn:B', tag: 'Nested 8', sheet: 'Nested Loop related problems · Q8', stars: 1, title: 'Inverted star triangle', level: 'easy', input: '5', tests: ['2'], expect: ['*****\n****\n***\n**\n*', '**\n*'],
    prompt: '<p>Row 1 has n stars, then one fewer each row.</p>',
    idea: '<p>Count the outer loop <b>down</b>: <code>for (i = n; i &gt;= 1; i--)</code>, and print i stars. Using the row number as the length is the simplest way to write any inverted triangle.</p>',
    code: R`
#include <stdio.h>

int main() {
    int n;
    scanf("%d", &n);
    for (int i = n; i >= 1; i--) {               //> i = n, n−1, …, 1 is the length of each row.
        for (int j = 1; j <= i; j++) printf("*");
        printf("\n");
    }
    return 0;
}` });

  // ===================================================================== C. right-aligned
  P({ id: 'cl-n10', group: 'cn:C', tag: 'Nested 10', sheet: 'Nested Loop related problems · Q10', stars: 2, title: 'Right-aligned star triangle', level: 'easy', input: '5', tests: ['3'], expect: ['    *\n   **\n  ***\n ****\n*****', '  *\n **\n***'],
    prompt: '<p>Stars pushed to the right (the sheet shows the spaces as _).</p>',
    idea: '<p>Two parts per row: <b>n − i spaces</b>, then <b>i stars</b>. The two always add up to n, the width.</p>',
    formula: [['row i', 'spaces', 'stars'], ['1', 'n − 1', '1'], ['i', 'n − i', 'i']],
    code: R`
#include <stdio.h>

int main() {
    int n;
    scanf("%d", &n);
    for (int i = 1; i <= n; i++) {
        for (int s = 1; s <= n - i; s++) printf(" ");   //> Part 1: the padding.
        for (int j = 1; j <= i; j++) printf("*");       //> Part 2: the stars.
        printf("\n");
    }
    return 0;
}` });

  P({ id: 'cl-n4', group: 'cn:C', tag: 'Nested 4', sheet: 'Nested Loop related problems · Q4', stars: 2, title: '__1 / _22 / 333', level: 'easy', input: '3', tests: ['5'], expect: ['  1\n 22\n333', '    1\n   22\n  333\n 4444\n55555'],
    prompt: '<p>Right-aligned, and row i repeats the digit i.</p>',
    idea: '<p>The <b>shape</b> comes from Q10 (spaces then i items). The <b>value</b> is the row number i, the same for the whole row.</p>',
    code: R`
#include <stdio.h>

int main() {
    int n;
    scanf("%d", &n);
    for (int i = 1; i <= n; i++) {
        for (int s = 1; s <= n - i; s++) printf(" ");
        for (int j = 1; j <= i; j++) printf("%d", i);   //> The value depends on the row, not the column.
        printf("\n");
    }
    return 0;
}` });

  // ===================================================================== D. pyramids & diamonds
  P({ id: 'cl-n11', group: 'cn:D', tag: 'Nested 11', sheet: 'Nested Loop related problems · Q11', stars: 2, title: 'Star pyramid', level: 'easy', input: '5', tests: ['3'], expect: ['    *\n   ***\n  *****\n *******\n*********', '  *\n ***\n*****'],
    prompt: '<p>A centred pyramid with n rows.</p>',
    idea: '<p>Row i: <b>n − i</b> spaces and <b>2i − 1</b> stars (an odd number, so there is always a middle star). This is exactly the “Full Pyramid Logic” from your pattern note.</p>',
    formula: [['row i', 'spaces', 'stars'], ['1', 'n − 1', '1'], ['2', 'n − 2', '3'], ['i', 'n − i', '2i − 1']],
    code: R`
#include <stdio.h>

int main() {
    int n;
    scanf("%d", &n);
    for (int i = 1; i <= n; i++) {
        for (int s = 1; s <= n - i; s++) printf(" ");
        for (int j = 1; j <= 2 * i - 1; j++) printf("*");   //> 1, 3, 5, … stars.
        printf("\n");
    }
    return 0;
}` });

  P({ id: 'cl-n12', group: 'cn:D', tag: 'Nested 12', sheet: 'Nested Loop related problems · Q12', stars: 3, title: 'Diamond where n is the total height', level: 'medium', input: '9', tests: ['3', '5'], expect: ['    *\n   ***\n  *****\n *******\n*********\n *******\n  *****\n   ***\n    *', ' *\n***\n *'],
    prompt: '<p>For odd n, print a diamond n rows tall and n stars wide.</p>',
    idea: '<p>Here n is the <b>whole</b> height, not half of it. With mid = n/2, the distance of row i from the middle is <code>d = |i − mid|</code>. Every row has <b>d spaces</b> and <b>n − 2d stars</b>. One loop and <code>abs()</code> build both halves, with no separate top and bottom loops.</p>',
    formula: [['row i (n = 9)', 'd = |i − 4|', 'spaces', 'stars'], ['0', '4', '4', '1'], ['2', '2', '2', '5'], ['4', '0', '0', '9'], ['7', '3', '3', '3']],
    code: R`
#include <stdio.h>
#include <stdlib.h>

int main() {
    int n;
    scanf("%d", &n);
    int mid = n / 2;
    for (int i = 0; i < n; i++) {
        int d = abs(i - mid);                            //> How far this row is from the middle row.
        for (int s = 0; s < d; s++) printf(" ");
        for (int j = 0; j < n - 2 * d; j++) printf("*"); //> Widest (n stars) in the middle row.
        printf("\n");
    }
    return 0;
}`,
    tryit: ['Compare it with your pattern note’s two-loop diamond (top half, then bottom half). Both print the same thing.'] });

  P({ id: 'cl-n13', group: 'cn:D', tag: 'Nested 13', sheet: 'Nested Loop related problems · Q13', stars: 2, title: 'Number mountain 1_____1 / 12___21 / 1234321', level: 'medium', input: '4', tests: ['3'], expect: ['1     1\n12   21\n123 321\n1234321', '1   1\n12 21\n12321'],
    prompt: '<p>Count up, a gap, count down. The last row joins in the middle.</p>',
    idea: '<p>Three parts per row: <b>1 … i</b>, a gap of <b>2(n − i) − 1</b> spaces, and <b>i … 1</b>. In the last row the gap would be −1, which means the middle number is <b>shared</b>, so the count-down starts at n − 1 instead.</p>',
    formula: [['row i (n = 4)', 'left', 'gap', 'right'], ['1', '1', '5', '1'], ['3', '123', '1', '321'], ['4', '1234', '—', '321 (shared 4)']],
    code: R`
#include <stdio.h>

int main() {
    int n;
    scanf("%d", &n);
    for (int i = 1; i <= n; i++) {
        for (int j = 1; j <= i; j++) printf("%d", j);                 //> Count up.
        for (int s = 1; s <= 2 * (n - i) - 1; s++) printf(" ");       //> The gap: 5, 3, 1 for n = 4 (none in the last row).
        int start = (i == n) ? n - 1 : i;                             //> The last row shares its peak.
        for (int j = start; j >= 1; j--) printf("%d", j);             //> Count down.
        printf("\n");
    }
    return 0;
}` });

  // ===================================================================== E. grid + condition shapes
  P({ id: 'cl-n14', group: 'cn:E', tag: 'Nested 14', sheet: 'Nested Loop related problems · Q14', stars: 2, title: 'Ladder: ***** / *___* / *****', level: 'easy', input: '5', tests: ['3'], expect: ['*****\n*   *\n*****\n*   *\n*****', '***\n* *\n***'],
    prompt: '<p>For odd n: full rows on even lines, only the two edges on odd lines.</p>',
    idea: '<p><b>Grid method</b>: visit every cell (i, j) and decide. A star goes where the row is even <b>or</b> the cell is on the left or right edge: <code>i % 2 == 0 || j == 0 || j == n − 1</code>.</p>',
    code: R`
#include <stdio.h>

int main() {
    int n;
    scanf("%d", &n);
    for (int i = 0; i < n; i++) {
        for (int j = 0; j < n; j++) {
            if (i % 2 == 0 || j == 0 || j == n - 1) printf("*");   //> A full row, or an edge column.
            else printf(" ");
        }
        printf("\n");
    }
    return 0;
}` });

  P({ id: 'cl-n15', group: 'cn:E', tag: 'Nested 15', sheet: 'Nested Loop related problems · Q15', stars: 2, title: 'The letter Z made of Z', level: 'easy', input: '5', tests: ['7'], expect: ['ZZZZZ\n   Z\n  Z\n Z\nZZZZZ', 'ZZZZZZZ\n     Z\n    Z\n   Z\n  Z\n Z\nZZZZZZZ'],
    prompt: '<p>Top bar, bottom bar and the / diagonal.</p>',
    idea: '<p>Three strokes, three conditions joined with <code>||</code>: first row, last row, or the anti-diagonal <code>i + j == n − 1</code>. Stop each middle row at its Z to avoid trailing spaces: <code>j &lt;= n − 1 − i</code>.</p>',
    code: R`
#include <stdio.h>

int main() {
    int n;
    scanf("%d", &n);
    for (int i = 0; i < n; i++) {
        int last = (i == 0 || i == n - 1) ? n - 1 : n - 1 - i;   //> Middle rows end at their Z: no trailing spaces.
        for (int j = 0; j <= last; j++) {
            if (i == 0 || i == n - 1 || i + j == n - 1) printf("Z");   //> Top bar, bottom bar, or the / diagonal.
            else printf(" ");
        }
        printf("\n");
    }
    return 0;
}` });

  P({ id: 'cl-n16', group: 'cn:E', tag: 'Nested 16', sheet: 'Nested Loop related problems · Q16', stars: 2, title: 'X made of stars', level: 'easy', input: '5', tests: ['7'], expect: ['*   *\n * *\n  *\n * *\n*   *', '*     *\n *   *\n  * *\n   *\n  * *\n *   *\n*     *'],
    prompt: '<p>Both diagonals of an n × n box.</p>',
    idea: '<p>The \\ diagonal is <code>i == j</code> and the / diagonal is <code>i + j == n − 1</code>, the same as the “Cross Pattern” in your pattern note (which counts from 1, so it uses <code>i + j == n + 1</code>).</p>',
    code: R`
#include <stdio.h>

int main() {
    int n;
    scanf("%d", &n);
    for (int i = 0; i < n; i++) {
        for (int j = 0; j < n; j++) {
            if (i == j || i + j == n - 1) printf("*");   //> On either diagonal.
            else printf(" ");
        }
        printf("\n");
    }
    return 0;
}` });

  P({ id: 'cl-n17', group: 'cn:E', tag: 'Nested 17', sheet: 'Nested Loop related problems · Q17', stars: 3, title: 'Diamond outline with a cross ($)', level: 'hard', input: '9', tests: ['13', '5'],
    expect: ['    $\n   $$$\n  $ $ $\n $  $  $\n$$$$$$$$$\n $  $  $\n  $ $ $\n   $$$\n    $', '      $\n     $$$\n    $ $ $\n   $  $  $\n  $   $   $\n $    $    $\n$$$$$$$$$$$$$\n $    $    $\n  $   $   $\n   $  $  $\n    $ $ $\n     $$$\n      $'],
    prompt: '<p>For odd n: a diamond outline plus the middle row and the middle column inside it.</p>',
    idea: '<p>Use the <b>Manhattan distance</b> from the centre: <code>|i − m| + |j − m|</code>. It equals m exactly on the diamond’s border. A <code>$</code> goes where the cell is on that border, <b>or</b> in the middle row, <b>or</b> in the middle column while still inside the diamond (distance ≤ m).</p>',
    code: R`
#include <stdio.h>
#include <stdlib.h>

int main() {
    int n;
    scanf("%d", &n);
    int m = n / 2;
    for (int i = 0; i < n; i++) {
        for (int j = 0; j < n; j++) {
            int dist = abs(i - m) + abs(j - m);                    //> Steps from the centre (no diagonal moves).
            if (dist == m || i == m || (j == m && dist <= m)) printf("$");   //> Border, middle row, or middle column inside.
            else printf(" ");
        }
        printf("\n");
    }
    return 0;
}` });

  P({ id: 'cl-n18', group: 'cn:E', tag: 'Nested 18', sheet: 'Nested Loop related problems · Q18', stars: 2, title: 'The letter H made of H', level: 'easy', input: '5', tests: ['7'], expect: ['H       H\nH       H\nH H H H H\nH       H\nH       H', 'H           H\nH           H\nH           H\nH H H H H H H\nH           H\nH           H\nH           H'],
    prompt: '<p>Two vertical bars joined by the middle row. Each cell is two characters wide (“H ” or “  ”).</p>',
    idea: '<p>Grid method: <code>j == 0 || j == n − 1 || i == n/2</code>. Printing every cell as <b>two</b> characters (<code>"H "</code> or two spaces) gives the sheet’s spaced-out look.</p>',
    code: R`
#include <stdio.h>

int main() {
    int n;
    scanf("%d", &n);
    for (int i = 0; i < n; i++) {
        for (int j = 0; j < n; j++) {
            if (j == 0 || j == n - 1 || i == n / 2) printf("H ");   //> A bar or the cross-bar.
            else printf("  ");                                     //> Two spaces to keep the columns lined up.
        }
        printf("\n");
    }
    return 0;
}` });

  // ===================================================================== F. from the pattern handouts
  P({ id: 'cl-h-abs', group: 'cn:F', tag: 'Handout', sheet: 'pattern-printing-in-c · Pattern 9', title: 'Distance pyramid 0 / 1 0 1 / 2 1 0 1 2', level: 'medium', input: '4',
    prompt: '<pre class="console">        0\n      1 0 1\n    2 1 0 1 2\n  3 2 1 0 1 2 3\n4 3 2 1 0 1 2 3 4</pre>',
    idea: '<p>Your handout’s trick: let k run from <b>−y to +y</b> and print <code>abs(k)</code>. abs turns the walk −2, −1, 0, 1, 2 into 2, 1, 0, 1, 2, so one loop prints both halves. (The handout uses Turbo C’s <code>gotoxy</code>, and here plain spaces do the indenting.)</p>',
    code: R`
#include <stdio.h>
#include <stdlib.h>

int main() {
    int n;
    scanf("%d", &n);
    for (int y = 0; y <= n; y++) {
        for (int s = 0; s < 2 * (n - y); s++) printf(" ");   //> Each number is 2 characters wide, so indent by 2 per level.
        for (int k = -y; k <= y; k++) {
            printf("%d", abs(k));                            //> −2 −1 0 1 2 → 2 1 0 1 2
            if (k < y) printf(" ");
        }
        printf("\n");
    }
    return 0;
}` });

  P({ id: 'cl-h-alpha', group: 'cn:F', tag: 'Handout', sheet: 'pattern-printing-in-c · Pattern 13', title: 'Shrinking alphabet palindrome ABC…CBA', level: 'medium', input: '7',
    prompt: '<pre class="console">A B C D E F G G F E D C B A\n  A B C D E F F E D C B A\n    A B C D E E D C B A\n     …\n            A A</pre>',
    idea: '<p>Row r prints i = n − r letters going up (A, B, …) and then the <b>same</b> letters going down. Keep one char variable: increase it on the way up, then decrease it on the way back. The handout writes <code>%2c</code>, which prints each letter right-aligned in 2 columns.</p>',
    code: R`
#include <stdio.h>

int main() {
    int n;
    scanf("%d", &n);
    for (int i = n; i >= 1; i--) {
        for (int s = 0; s < 2 * (n - i); s++) printf(" ");   //> Indent 2 columns per shrink step.
        char c = 'A';
        for (int j = 1; j <= i; j++) printf("%2c", c++);    //> Up: A B C …
        for (int j = 1; j <= i; j++) printf("%2c", --c);    //> Down: step back first, then print.
        printf("\n");
    }
    return 0;
}` });

  P({ id: 'cl-h-abc', group: 'cn:F', tag: 'Handout', sheet: 'pattern-printing-in-c · Pattern 14', title: 'All combinations of A, B, C (three nested loops)', level: 'easy', grid: false,
    prompt: '<p>Print AAA AAB AAC ABA … CCC.</p>',
    idea: '<p>Three nested loops work like a <b>3-digit odometer</b>: the innermost loop is the fastest-changing letter. 3 × 3 × 3 = 27 strings, in alphabetical order. Nested loops are how you list every combination.</p>',
    code: R`
#include <stdio.h>

int main() {
    for (char a = 'A'; a <= 'C'; a++)           //> Slowest letter (like the hundreds digit).
        for (char b = 'A'; b <= 'C'; b++)
            for (char c = 'A'; c <= 'C'; c++)   //> Fastest letter (like the units digit).
                printf("%c%c%c ", a, b, c);
    printf("\n");
    return 0;
}`,
    tryit: ['How many lines run if each loop goes A…D? (4³ = 64.)'] });

  P({ id: 'cl-h-fibtri', group: 'cn:F', tag: 'Handout', sheet: 'pattern-printing-in-c · “0 / 1 1 / 2 3 5 / 8 13 21”', title: 'Fibonacci triangle', level: 'medium', input: '5',
    prompt: '<p>Fill a triangle row by row with the Fibonacci sequence 0, 1, 1, 2, 3, 5, 8, …</p>',
    idea: '<p>Triangle shape from the loops, values from a <b>running Fibonacci pair</b> declared outside both loops, so the sequence continues across rows (like Floyd’s counter). The handout’s version breaks the last row early with a special case. Here every row is full.</p>',
    code: R`
#include <stdio.h>

int main() {
    int n;
    scanf("%d", &n);
    long long a = 0, b = 1;                 //> Lives outside the loops: the sequence keeps going across rows.
    for (int i = 1; i <= n; i++) {
        for (int j = 1; j <= i; j++) {
            printf("%lld ", a);
            long long c = a + b;
            a = b;
            b = c;
        }
        printf("\n");
    }
    return 0;
}` });

  P({ id: 'cl-h-func-diamond', group: 'cn:F', tag: 'Handout', sheet: 'pattern-printing-in-c · “1 / 121 / 12321”', title: 'Number diamond with a helper function', level: 'medium', input: '4',
    prompt: '<pre class="console">1\n121\n12321\n1234321\n12321\n121\n1</pre>',
    idea: '<p>The handout puts “print one row 1 2 … x … 2 1” into its own function <code>sequence(x)</code>. Then main only has to choose x for each row: up to the peak, then back down. Splitting a pattern into a row function makes complicated patterns much easier to read.</p>',
    code: R`
#include <stdio.h>

void sequence(int x) {                    //> Prints 1 … x … 1 on one line.
    for (int j = 1; j < x; j++) printf("%d", j);
    for (int j = x; j >= 1; j--) printf("%d", j);
    printf("\n");
}

int main() {
    int n;
    scanf("%d", &n);
    for (int i = 1; i <= 2 * n - 1; i++) {
        int x = (i <= n) ? i : 2 * n - i;   //> Up to the peak n, then back down.
        sequence(x);
    }
    return 0;
}` });

  P({ id: 'cl-h-multri', group: 'cn:F', tag: 'Handout', sheet: 'pattern-printing-in-c · “1 / 2 4 / 3 6 9 / 2 4 / 1”', title: 'Multiplication triangle', level: 'easy', input: '3',
    prompt: '<pre class="console"> 1\n 2 4\n 3 6 9\n 2 4\n 1</pre>',
    idea: '<p>Row i prints <code>i × j</code> for j = 1 … i (the i-times table). The bottom half reuses the same row rule with i counting back down, which is why the handout says they “share the same base”.</p>',
    code: R`
#include <stdio.h>

int main() {
    int n;
    scanf("%d", &n);
    for (int i = 1; i <= n; i++) {
        for (int j = 1; j <= i; j++) printf("%2d", i * j);   //> Row i is the i-times table up to i × i.
        printf("\n");
    }
    for (int i = n - 1; i >= 1; i--) {                         //> The same rows backwards, without repeating the widest one.
        for (int j = 1; j <= i; j++) printf("%2d", i * j);
        printf("\n");
    }
    return 0;
}` });

  P({ id: 'cl-h-arrow10', group: 'cn:F', tag: 'Handout', sheet: 'pattern-printing-in-c · “1 / 1 0 / 1 0 0 …”', title: 'Arrow of 1 0 0 0', level: 'easy', input: '5',
    prompt: '<p>Each row is a 1 followed by zeros. The rows grow to n and then shrink.</p>',
    idea: '<p>Inside the row: <b>the first cell is special</b> (<code>j == 1</code> prints 1), every other cell prints 0. The shape is the half diamond: grow, then shrink.</p>',
    code: R`
#include <stdio.h>

int main() {
    int n;
    scanf("%d", &n);
    for (int i = 1; i <= 2 * n - 1; i++) {
        int len = (i <= n) ? i : 2 * n - i;          //> Half diamond: 1, 2, …, n, …, 1.
        for (int j = 1; j <= len; j++) printf(j == 1 ? " 1" : " 0");   //> The first cell is 1, the rest are 0.
        printf("\n");
    }
    return 0;
}` });

  P({ id: 'cl-h-seven', group: 'cn:F', tag: 'Handout', sheet: 'pattern-printing-in-c · “77777777777”', title: 'Hollow triangle of 7s', level: 'easy', input: '11',
    prompt: '<p>A full row of n sevens on top, then one 7 per row walking diagonally to the left.</p>',
    idea: '<p>The rows shrink: row length i goes from n down to 1. In the first row every cell is 7. In the other rows only the <b>last</b> cell (<code>j == i</code>) is 7 and the rest are spaces, which makes it hollow.</p>',
    code: R`
#include <stdio.h>

int main() {
    int n;
    scanf("%d", &n);
    for (int i = n; i >= 1; i--) {
        for (int j = 1; j <= i; j++) {
            if (i == n || j == i) printf("7");   //> The full top row, or the last cell of the row.
            else printf(" ");
        }
        printf("\n");
    }
    return 0;
}` });

  P({ id: 'cl-h-oddnum', group: 'cn:F', tag: 'Handout', sheet: 'pattern-printing-in-c · Pattern 12', title: 'Number pyramid 1 / 1 2 3 / 1 2 3 4 5', level: 'easy', input: '5',
    prompt: '<p>A pyramid whose row i prints 1 … 2i−1.</p>',
    idea: '<p>The pyramid shape (n − i spaces, 2i − 1 items) with the <b>column number</b> as the value. Each number takes 3 characters (<code>" %d "</code>), so the indent is 3 spaces per level.</p>',
    code: R`
#include <stdio.h>

int main() {
    int n;
    scanf("%d", &n);
    for (int i = 1; i <= n; i++) {
        for (int s = 1; s <= n - i; s++) printf("   ");        //> Indent 3 spaces per level: one cell is 3 wide.
        for (int k = 1; k <= 2 * i - 1; k++) printf(" %d ", k);
        printf("\n");
    }
    return 0;
}` });

  P({ id: 'cl-h-pascal2d', group: 'cn:F', tag: 'Handout', sheet: 'Pattern Coding Series · Problem 4', title: 'Pascal’s triangle with a 2D array', level: 'medium', input: '6', grid: false,
    prompt: '<p>Print n rows of Pascal’s triangle, storing it in <code>arr[n][n]</code>.</p>',
    idea: '<p>The handout’s approach: every row starts and ends with 1, and an inner value is <b>the sum of the two values above it</b>: <code>arr[line−1][i−1] + arr[line−1][i]</code>. Storing the rows in a 2D array lets you look back at the previous one. Open the <b>Arrays</b> tab to watch it fill.</p>',
    code: R`
#include <stdio.h>

int main() {
    int n;
    scanf("%d", &n);
    int arr[n][n];
    for (int line = 0; line < n; line++) {
        for (int i = 0; i <= line; i++) {
            if (i == 0 || i == line) arr[line][i] = 1;                    //> The edges of every row are 1.
            else arr[line][i] = arr[line - 1][i - 1] + arr[line - 1][i];  //> The two numbers above.
            printf("%d ", arr[line][i]);
        }
        printf("\n");
    }
    return 0;
}`,
    tryit: ['The patterns page has a version with no array at all, using C(r, k+1) = C(r, k)·(r−k)/(k+1).'] });
})();
