// Class sheets: "Array related problems" (1D, 16 questions) and "Multi-Dimensional Array related problems" (15).
// The sheets write inputs like 78132643 for eight one-digit numbers; here they are typed with spaces.
(function () {
  const P = CN.add, R = String.raw;

  // ===================================================================== A. traverse & accumulate
  P({ id: 'cl-a1', group: 'ca:A', tag: 'Array 1', sheet: 'Array related problems · Q1', stars: 1, title: 'Print an array in reverse order', level: 'easy', input: '5 1 2 3 4 5', tests: ['6 2 8 3 9 0 1'], expect: ['5 4 3 2 1', '1 0 9 3 8 2'],
    prompt: '<p>Read n integers into an array and print them from the last index down to 0.</p>',
    idea: '<p>The last valid index is <b>n − 1</b>, not n. Loop <code>i = n − 1</code> down to <code>0</code>. The array itself is not changed: only the order of printing.</p>',
    code: R`
#include <stdio.h>

int main() {
    int n;
    scanf("%d", &n);
    int a[n];
    for (int i = 0; i < n; i++) scanf("%d", &a[i]);
    for (int i = n - 1; i >= 0; i--) printf("%d ", a[i]);   //> From the last valid index (n − 1) down to 0.
    printf("\n");
    return 0;
}`,
    traps: ['Starting at <code>i = n</code> reads one element past the end of the array, which is garbage or a crash.'] });

  P({ id: 'cl-a2', group: 'ca:A', tag: 'Array 2', sheet: 'Array related problems · Q2', stars: 1, title: 'Sum of all elements', level: 'easy', input: '5 1 2 3 4 5', tests: ['6 2 8 3 9 0 1'], expect: ['15', '23'],
    prompt: '<p>Read n integers into an array and add them all up.</p>',
    idea: '<p>The accumulator pattern over an array: <code>sum = 0</code>, then <code>sum += a[i]</code> for every index.</p>',
    code: R`
#include <stdio.h>

int main() {
    int n, sum = 0;
    scanf("%d", &n);
    int a[n];
    for (int i = 0; i < n; i++) scanf("%d", &a[i]);
    for (int i = 0; i < n; i++) sum += a[i];
    printf("%d\n", sum);
    return 0;
}` });

  P({ id: 'cl-a3', group: 'ca:A', tag: 'Array 3', sheet: 'Array related problems · Q3', stars: 1, title: 'Sum of the even values', level: 'easy', input: '5 1 2 3 4 5', tests: ['6 2 8 3 9 0 1'], expect: ['6', '10'],
    prompt: '<p>Add up only the elements whose <b>value</b> is even.</p>',
    idea: '<p>Filter on the <b>value</b>: <code>if (a[i] % 2 == 0)</code>. Compare it with the next problem, which filters on the <b>index</b>. Mixing the two up is the most common mistake on this sheet.</p>',
    code: R`
#include <stdio.h>

int main() {
    int n, sum = 0;
    scanf("%d", &n);
    int a[n];
    for (int i = 0; i < n; i++) scanf("%d", &a[i]);
    for (int i = 0; i < n; i++) {
        if (a[i] % 2 == 0) sum += a[i];       //> Test the value a[i], not the index i.
    }
    printf("%d\n", sum);
    return 0;
}` });

  P({ id: 'cl-a4', group: 'ca:A', tag: 'Array 4', sheet: 'Array related problems · Q4', stars: 1, title: 'Sum of the even-indexed elements', level: 'easy', input: '5 1 2 3 4 5', tests: ['6 2 8 3 9 0 1'], expect: ['9', '5'],
    prompt: '<p>Add up a[0] + a[2] + a[4] + …</p>',
    idea: '<p>Filter on the <b>index</b>. The cleanest way is to let the loop skip the odd indices itself: <code>i += 2</code>.</p>',
    code: R`
#include <stdio.h>

int main() {
    int n, sum = 0;
    scanf("%d", &n);
    int a[n];
    for (int i = 0; i < n; i++) scanf("%d", &a[i]);
    for (int i = 0; i < n; i += 2) sum += a[i];   //> Indices 0, 2, 4, … only.
    printf("%d\n", sum);
    return 0;
}` });

  // ===================================================================== B. search, extremes, counting
  P({ id: 'cl-a6', group: 'ca:B', tag: 'Array 6', sheet: 'Array related problems · Q6', stars: 2, title: 'Maximum and minimum with their indices', level: 'easy', input: '5 1 2 3 4 5', tests: ['6 2 8 3 9 0 1'], expect: ['Max: 5, Index: 4\nMin: 1, Index: 0', 'Max: 9, Index: 3\nMin: 0, Index: 4'],
    prompt: '<p>Find the largest and smallest values and where they are.</p>',
    idea: '<p>Track the <b>index</b> of the best element, not just its value. The value is always <code>a[maxI]</code>. Start both at index 0 (a real element, never 0 or a guess) and use a strict <code>&gt;</code> so ties keep the first occurrence.</p>',
    code: R`
#include <stdio.h>

int main() {
    int n;
    scanf("%d", &n);
    int a[n];
    for (int i = 0; i < n; i++) scanf("%d", &a[i]);
    int maxI = 0, minI = 0;                  //> Index of the best so far, starting with element 0.
    for (int i = 1; i < n; i++) {
        if (a[i] > a[maxI]) maxI = i;        //> Strict > keeps the first position when there are ties.
        if (a[i] < a[minI]) minI = i;
    }
    printf("Max: %d, Index: %d\n", a[maxI], maxI);
    printf("Min: %d, Index: %d\n", a[minI], minI);
    return 0;
}` });

  P({ id: 'cl-a8', group: 'ca:B', tag: 'Array 8', sheet: 'Array related problems · Q8', stars: 1, title: 'Search: print every index where it occurs', level: 'easy', input: '8 7 8 1 3 2 6 4 3 3', tests: ['8 7 8 1 3 2 6 4 3 5'], expect: ['FOUND at index position: 3, 7', 'NOT FOUND'],
    prompt: '<p>Search for a key. Print all the positions where it appears, or NOT FOUND.</p>',
    idea: '<p>Don’t <code>break</code> at the first match, because we need all of them. A <b>count</b> of matches does double duty: it decides whether to print a comma first, and at the end, whether anything was found at all.</p>',
    code: R`
#include <stdio.h>

int main() {
    int n, key, found = 0;
    scanf("%d", &n);
    int a[n];
    for (int i = 0; i < n; i++) scanf("%d", &a[i]);
    scanf("%d", &key);
    for (int i = 0; i < n; i++) {
        if (a[i] == key) {
            if (found == 0) printf("FOUND at index position: ");
            else printf(", ");                      //> A comma between positions.
            printf("%d", i);
            found++;
        }
    }
    if (found == 0) printf("NOT FOUND");
    printf("\n");
    return 0;
}` });

  P({ id: 'cl-a7', group: 'ca:B', tag: 'Array 7', sheet: 'Array related problems · Q7', stars: 1, title: 'Count the vowels in a char array', level: 'easy', input: '7 AKIOUEH', tests: ['29 UNITEDINTERNATIONALUNIVERSITY'], expect: ['Count: 5', 'Count: 13'],
    prompt: '<p>Read n letters into a char array and count the vowels.</p>',
    idea: '<p><code>" %c"</code> reads one character at a time, even when they are typed together as AKIOUEH. Count with a <code>switch</code> whose vowel cases <b>fall through</b> into one <code>count++</code>.</p>',
    code: R`
#include <stdio.h>

int main() {
    int n, count = 0;
    scanf("%d", &n);
    char s[n];
    for (int i = 0; i < n; i++) scanf(" %c", &s[i]);   //> One character per slot.
    for (int i = 0; i < n; i++) {
        switch (s[i]) {
            case 'A': case 'E': case 'I': case 'O': case 'U':
            case 'a': case 'e': case 'i': case 'o': case 'u':
                count++;                               //> All ten cases fall through to here.
        }
    }
    printf("Count: %d\n", count);
    return 0;
}` });

  // ===================================================================== C. copy, reverse, swap
  P({ id: 'cl-a5', group: 'ca:C', tag: 'Array 5', sheet: 'Array related problems · Q5', stars: 2, title: 'Reverse an array in place', level: 'easy', input: '5 1 2 3 4 5', tests: ['6 2 8 3 9 0 1'], expect: ['5 4 3 2 1', '1 0 9 3 8 2'], range: ['l', 'r'],
    prompt: '<p>Reverse the array itself (not just the printing order), then print it from index 0.</p>',
    idea: '<p><b>Two pointers</b> from both ends: swap <code>a[l]</code> with <code>a[r]</code> and move them inwards until they meet. Only n/2 swaps are needed. Going all the way would swap everything back again.</p>',
    code: R`
#include <stdio.h>

int main() {
    int n;
    scanf("%d", &n);
    int a[n];
    for (int i = 0; i < n; i++) scanf("%d", &a[i]);
    int l = 0, r = n - 1;
    while (l < r) {              //> Stop in the middle: going further would undo the swaps.
        int t = a[l];
        a[l] = a[r];
        a[r] = t;
        l++;
        r--;
    }
    for (int i = 0; i < n; i++) printf("%d ", a[i]);
    printf("\n");
    return 0;
}` });

  P({ id: 'cl-a9', group: 'ca:C', tag: 'Array 9', sheet: 'Array related problems · Q9', stars: 1, title: 'Copy A into B in reverse order', level: 'easy', input: '8 7 8 1 3 2 6 4 3', tests: ['3 3 2 1'], expect: ['Array A : 7 8 1 3 2 6 4 3\nArray B : 3 4 6 2 3 1 8 7', 'Array A : 3 2 1\nArray B : 1 2 3'],
    prompt: '<p>Copy the elements of A into B, last element first.</p>',
    idea: '<p>The <b>index mapping</b>: B’s slot i takes A’s slot <code>n − 1 − i</code>. Check the ends: i = 0 → n − 1, and i = n − 1 → 0.</p>',
    code: R`
#include <stdio.h>

int main() {
    int n;
    scanf("%d", &n);
    int A[n], B[n];
    for (int i = 0; i < n; i++) scanf("%d", &A[i]);
    for (int i = 0; i < n; i++) B[i] = A[n - 1 - i];   //> The mirror position.
    printf("Array A : ");
    for (int i = 0; i < n; i++) printf("%d ", A[i]);
    printf("\nArray B : ");
    for (int i = 0; i < n; i++) printf("%d ", B[i]);
    printf("\n");
    return 0;
}` });

  P({ id: 'cl-a10', group: 'ca:C', tag: 'Array 10', sheet: 'Array related problems · Q10', stars: 2, title: 'Swap two arrays of different sizes', level: 'medium', input: '8 7 8 1 3 2 6 4 3 3 3 2 1', expect: ['Array A : 3 2 1\nArray B : 7 8 1 3 2 6 4 3'],
    prompt: '<p>A has n elements, B has m. Swap their contents, so A gets B’s elements and B gets A’s.</p>',
    idea: '<p>Give both arrays room for the bigger size. Swap element by element up to <code>max(n, m)</code>, using a temp for each pair, and then swap the <b>sizes</b> too. Without that, you would print the wrong number of elements.</p>',
    code: R`
#include <stdio.h>

int main() {
    int n, m;
    int A[100], B[100];                       //> Big enough for either array.
    scanf("%d", &n);
    for (int i = 0; i < n; i++) scanf("%d", &A[i]);
    scanf("%d", &m);
    for (int i = 0; i < m; i++) scanf("%d", &B[i]);
    int big = n > m ? n : m;
    for (int i = 0; i < big; i++) {           //> Swap slot by slot.
        int t = A[i];
        A[i] = B[i];
        B[i] = t;
    }
    int t = n; n = m; m = t;                  //> The sizes swap too.
    printf("Array A : ");
    for (int i = 0; i < n; i++) printf("%d ", A[i]);
    printf("\nArray B : ");
    for (int i = 0; i < m; i++) printf("%d ", B[i]);
    printf("\n");
    return 0;
}` });

  // ===================================================================== D. modify in place
  P({ id: 'cl-a11', group: 'ca:D', tag: 'Array 11', sheet: 'Array related problems · Q11', stars: 1, title: 'Replace multiples of 3 with −1', level: 'easy', input: '8 7 8 1 3 2 6 4 3', tests: ['3 3 2 1'], expect: ['7 8 1 -1 2 -1 4 -1', '-1 2 1'],
    prompt: '<p>Replace every element divisible by 3 with −1.</p>',
    idea: '<p>Scan, test, and <b>write back into the same slot</b>. Watch the yellow (written) cells in the Arrays tab.</p>',
    code: R`
#include <stdio.h>

int main() {
    int n;
    scanf("%d", &n);
    int a[n];
    for (int i = 0; i < n; i++) scanf("%d", &a[i]);
    for (int i = 0; i < n; i++) {
        if (a[i] % 3 == 0) a[i] = -1;      //> Overwrite in place.
    }
    for (int i = 0; i < n; i++) printf("%d ", a[i]);
    printf("\n");
    return 0;
}` });

  // ===================================================================== E. sorting
  P({ id: 'cl-a12', group: 'ca:E', tag: 'Array 12', sheet: 'Array related problems · Q12', stars: 3, title: 'Bubble sort', level: 'medium', input: '8 7 8 1 3 2 6 4 3', tests: ['3 3 2 1'], expect: ['1 2 3 3 4 6 7 8', '1 2 3'], bars: true,
    prompt: '<p>Sort the array in ascending order (bubble sort).</p>',
    idea: '<p>Compare <b>neighbours</b> and swap them if they are in the wrong order. One full pass carries the largest value to the end, like a bubble rising. After pass p the last p elements are final, so each pass can stop earlier (<code>j &lt; n − 1 − p</code>). If a pass makes <b>no swaps</b>, the array is already sorted, so stop early. The bar chart shows the big values bubbling right.</p>',
    code: R`
#include <stdio.h>

int main() {
    int n;
    scanf("%d", &n);
    int a[n];
    for (int i = 0; i < n; i++) scanf("%d", &a[i]);
    for (int p = 0; p < n - 1; p++) {                //> n − 1 passes at most.
        int swapped = 0;
        for (int j = 0; j < n - 1 - p; j++) {        //> The last p elements are already in place.
            if (a[j] > a[j + 1]) {                   //> Neighbours out of order → swap them.
                int t = a[j];
                a[j] = a[j + 1];
                a[j + 1] = t;
                swapped = 1;
            }
        }
        if (!swapped) break;                         //> A pass with no swaps → already sorted.
    }
    for (int i = 0; i < n; i++) printf("%d ", a[i]);
    printf("\n");
    return 0;
}`,
    complexity: 'O(n²) comparisons in the worst case, O(n) if the array is already sorted (thanks to the swapped flag).' });

  // ===================================================================== F. set operations
  P({ id: 'cl-a13', group: 'ca:F', tag: 'Array 13', sheet: 'Array related problems · Q13', stars: 2, title: 'Remove duplicates (keep the first occurrence)', level: 'medium', input: '8 2 8 1 3 2 6 4 3', tests: ['3 3 3 3', '4 6 7 8 9'], expect: ['2 8 1 3 6 4', '3', '6 7 8 9'],
    prompt: '<p>Remove repeated numbers in place, keeping the first time each appears, then print the array.</p>',
    idea: '<p>Build the answer at the <b>front of the same array</b>: k is the number of unique values kept so far. For each a[i], search the kept part a[0..k−1]. If it is not there, copy it to <code>a[k]</code> and grow k. The original order is preserved.</p>',
    code: R`
#include <stdio.h>

int main() {
    int n;
    scanf("%d", &n);
    int a[n];
    for (int i = 0; i < n; i++) scanf("%d", &a[i]);
    int k = 0;                                   //> a[0..k−1] holds the unique values found so far.
    for (int i = 0; i < n; i++) {
        int seen = 0;
        for (int j = 0; j < k; j++) {
            if (a[j] == a[i]) { seen = 1; break; }   //> Already kept → it is a duplicate.
        }
        if (!seen) {
            a[k] = a[i];                         //> Keep it.
            k++;
        }
    }
    for (int i = 0; i < k; i++) printf("%d ", a[i]);
    printf("\n");
    return 0;
}`,
    complexity: 'O(n²). (On a sorted array, or with hashing, it can be O(n). See the Arrays page.)' });

  P({ id: 'cl-a14', group: 'ca:F', tag: 'Array 14', sheet: 'Array related problems · Q14', stars: 2, title: 'Intersection A ∩ B', level: 'medium', input: '8 7 8 1 5 2 6 4 3 6 1 3 6 0 9 2', tests: ['3 1 2 3 2 4 5'], expect: ['1 2 6 3', 'Empty set'],
    prompt: '<p>Print the elements that are in both A and B, in A’s order.</p>',
    idea: '<p>For each element of A, <b>search B</b> for it (a nested loop with a flag). Keep it if it is found. Count what you print, so you can print “Empty set” when nothing was common.</p>',
    code: R`
#include <stdio.h>

int main() {
    int n, m, printed = 0;
    scanf("%d", &n);
    int A[n];
    for (int i = 0; i < n; i++) scanf("%d", &A[i]);
    scanf("%d", &m);
    int B[m];
    for (int i = 0; i < m; i++) scanf("%d", &B[i]);
    for (int i = 0; i < n; i++) {
        int inB = 0;
        for (int j = 0; j < m; j++) if (A[i] == B[j]) { inB = 1; break; }   //> Is A[i] somewhere in B?
        if (inB) { printf("%d ", A[i]); printed++; }
    }
    if (printed == 0) printf("Empty set");
    printf("\n");
    return 0;
}` });

  P({ id: 'cl-a15', group: 'ca:F', tag: 'Array 15', sheet: 'Array related problems · Q15', stars: 2, title: 'Union A ∪ B', level: 'medium', input: '8 7 8 1 5 2 6 4 3 6 1 3 6 0 9 2', tests: ['3 1 2 3 2 4 5'], expect: ['7 8 1 5 2 6 4 3 0 9', '1 2 3 4 5'],
    prompt: '<p>Print every element that is in A or B, each once.</p>',
    idea: '<p>Union = <b>all of A</b>, then the elements of B that are <b>not in A</b>. The second part is the same “search the other array” loop as the intersection, with the test reversed.</p>',
    code: R`
#include <stdio.h>

int main() {
    int n, m;
    scanf("%d", &n);
    int A[n];
    for (int i = 0; i < n; i++) scanf("%d", &A[i]);
    scanf("%d", &m);
    int B[m];
    for (int i = 0; i < m; i++) scanf("%d", &B[i]);
    for (int i = 0; i < n; i++) printf("%d ", A[i]);       //> Everything in A.
    for (int j = 0; j < m; j++) {
        int inA = 0;
        for (int i = 0; i < n; i++) if (B[j] == A[i]) { inA = 1; break; }
        if (!inA) printf("%d ", B[j]);                     //> Plus B’s elements that are new.
    }
    printf("\n");
    return 0;
}` });

  P({ id: 'cl-a16', group: 'ca:F', tag: 'Array 16', sheet: 'Array related problems · Q16', stars: 2, title: 'Difference A − B', level: 'medium', input: '8 7 8 1 5 2 6 4 3 6 1 3 6 0 9 2', tests: ['3 1 2 3 2 4 5'], expect: ['7 8 5 4', '1 2 3'],
    prompt: '<p>Print the elements of A that are not in B.</p>',
    idea: '<p>Exactly the intersection loop with the condition <b>flipped</b>: keep A[i] when it is <code>!inB</code>. All three set operations share one helper idea: “is x in that array?”.</p>',
    code: R`
#include <stdio.h>

int main() {
    int n, m;
    scanf("%d", &n);
    int A[n];
    for (int i = 0; i < n; i++) scanf("%d", &A[i]);
    scanf("%d", &m);
    int B[m];
    for (int i = 0; i < m; i++) scanf("%d", &B[i]);
    for (int i = 0; i < n; i++) {
        int inB = 0;
        for (int j = 0; j < m; j++) if (A[i] == B[j]) { inB = 1; break; }
        if (!inB) printf("%d ", A[i]);        //> In A but not in B.
    }
    printf("\n");
    return 0;
}`,
    tryit: ['Write <code>int contains(int arr[], int len, int x)</code> once and use it in all three set problems.'] });

  // ===================================================================== G. 2D input & display
  P({ id: 'cl-m1', group: 'ca:G', tag: 'MultiD 1', sheet: 'Multi-Dimensional Array related problems · Q1', stars: 1, title: 'n numbers → √n × √n matrix', level: 'easy', input: '9 9 8 7 6 5 4 3 2 1', tests: ['9 1 1 1 2 2 2 3 3 3'], expect: ['9 8 7\n6 5 4\n3 2 1', '1 1 1\n2 2 2\n3 3 3'],
    prompt: '<p>Read n numbers (n is a perfect square) into a √n × √n 2D array and print it as a matrix.</p>',
    idea: '<p>The side is <code>s = sqrt(n)</code>. Fill the matrix <b>row by row</b> with two nested loops. The k-th number read lands in row <code>k / s</code>, column <code>k % s</code>.</p>',
    code: R`
#include <stdio.h>
#include <math.h>

int main() {
    int n;
    scanf("%d", &n);
    int s = (int)sqrt(n);                 //> 9 → 3.
    int a[s][s];
    for (int i = 0; i < s; i++)
        for (int j = 0; j < s; j++)
            scanf("%d", &a[i][j]);        //> Row by row, left to right.
    for (int i = 0; i < s; i++) {
        for (int j = 0; j < s; j++) printf("%d ", a[i][j]);
        printf("\n");                     //> One matrix row per line.
    }
    return 0;
}` });

  P({ id: 'cl-m2', group: 'ca:G', tag: 'MultiD 2', sheet: 'Multi-Dimensional Array related problems · Q2', stars: 1, title: 'Print row-wise and column-wise', level: 'easy', input: '2 3 1 2 3 6 5 4', tests: ['3 3 1 1 1 2 2 2 3 3 3'], expect: ['Row-wise: 1 2 3 6 5 4\nColumn-wise: 1 6 2 5 3 4', 'Row-wise: 1 1 1 2 2 2 3 3 3\nColumn-wise: 1 2 3 1 2 3 1 2 3'],
    prompt: '<p>Print an m × n matrix in row-major and in column-major order.</p>',
    idea: '<p>The only difference is <b>which loop is outside</b>. Row-wise: rows outside, columns inside. Column-wise: swap the loops, but still index as <code>a[i][j]</code> (row first).</p>',
    code: R`
#include <stdio.h>

int main() {
    int m, n;
    scanf("%d %d", &m, &n);
    int a[m][n];
    for (int i = 0; i < m; i++) for (int j = 0; j < n; j++) scanf("%d", &a[i][j]);
    printf("Row-wise: ");
    for (int i = 0; i < m; i++)              //> Outer loop: rows
        for (int j = 0; j < n; j++) printf("%d ", a[i][j]);
    printf("\nColumn-wise: ");
    for (int j = 0; j < n; j++)              //> Outer loop: columns
        for (int i = 0; i < m; i++) printf("%d ", a[i][j]);   //> Still a[row][col].
    printf("\n");
    return 0;
}` });

  P({ id: 'cl-m5', group: 'ca:G', tag: 'MultiD 5', sheet: 'Multi-Dimensional Array related problems · Q5', stars: 1, title: 'Identity matrix', level: 'easy', input: '5', tests: ['3'], expect: ['1 0 0 0 0\n0 1 0 0 0\n0 0 1 0 0\n0 0 0 1 0\n0 0 0 0 1', '1 0 0\n0 1 0\n0 0 1'],
    prompt: '<p>Build an n × n identity matrix in a 2D array and print it.</p>',
    idea: '<p>1 on the main diagonal (<code>i == j</code>), 0 everywhere else. A comparison is already 1 or 0, so <code>a[i][j] = (i == j)</code> works directly.</p>',
    code: R`
#include <stdio.h>

int main() {
    int n;
    scanf("%d", &n);
    int a[n][n];
    for (int i = 0; i < n; i++)
        for (int j = 0; j < n; j++)
            a[i][j] = (i == j);               //> 1 on the diagonal, 0 elsewhere.
    for (int i = 0; i < n; i++) {
        for (int j = 0; j < n; j++) printf("%d ", a[i][j]);
        printf("\n");
    }
    return 0;
}` });

  P({ id: 'cl-m15', group: 'ca:G', tag: 'MultiD 15', sheet: 'Multi-Dimensional Array related problems · Q15', stars: 1, title: 'Sum of all matrix elements', level: 'easy', input: '3 3 1 7 3 7 4 5 3 5 6', tests: ['2 6 2 2 2 2 2 2 6 5 4 3 2 1'], expect: ['41', '33'],
    prompt: '<p>Add every element of an m × n matrix.</p>',
    idea: '<p>The 1D accumulator, with two loops instead of one.</p>',
    code: R`
#include <stdio.h>

int main() {
    int m, n, sum = 0;
    scanf("%d %d", &m, &n);
    int a[m][n];
    for (int i = 0; i < m; i++) for (int j = 0; j < n; j++) scanf("%d", &a[i][j]);
    for (int i = 0; i < m; i++)
        for (int j = 0; j < n; j++) sum += a[i][j];
    printf("%d\n", sum);
    return 0;
}` });

  // ===================================================================== H. matrix arithmetic
  P({ id: 'cl-m6', group: 'ca:H', tag: 'MultiD 6', sheet: 'Multi-Dimensional Array related problems · Q6', stars: 1, title: 'Matrix addition C = A + B', level: 'easy', input: '2 3 1 2 3 2 3 4 1 1 1 2 2 2', expect: ['2 3 4\n4 5 6'],
    prompt: '<p>Add two m × n matrices.</p>',
    idea: '<p>Addition is <b>cell by cell</b>: <code>C[i][j] = A[i][j] + B[i][j]</code>. Both matrices must have the same shape.</p>',
    code: R`
#include <stdio.h>

int main() {
    int m, n;
    scanf("%d %d", &m, &n);
    int A[m][n], B[m][n], C[m][n];
    for (int i = 0; i < m; i++) for (int j = 0; j < n; j++) scanf("%d", &A[i][j]);
    for (int i = 0; i < m; i++) for (int j = 0; j < n; j++) scanf("%d", &B[i][j]);
    for (int i = 0; i < m; i++)
        for (int j = 0; j < n; j++)
            C[i][j] = A[i][j] + B[i][j];          //> The same position in all three.
    for (int i = 0; i < m; i++) {
        for (int j = 0; j < n; j++) printf("%d ", C[i][j]);
        printf("\n");
    }
    return 0;
}` });

  P({ id: 'cl-m7', group: 'ca:H', tag: 'MultiD 7', sheet: 'Multi-Dimensional Array related problems · Q7', stars: 3, title: 'Matrix multiplication C = A × B (3 × 3)', level: 'medium', input: '1 2 3 4 5 6 7 8 9 2 2 2 2 2 2 1 1 1', expect: ['9 9 9\n24 24 24\n39 39 39'],
    prompt: '<p>Multiply two 3 × 3 matrices.</p>',
    idea: '<p>Unlike addition, <code>C[i][j]</code> is <b>row i of A · column j of B</b>: <code>Σₖ A[i][k] × B[k][j]</code>. That needs a <b>third</b> loop over k. Reset the sum to 0 for every cell. In the Arrays tab, watch k walk along A’s row and down B’s column together.</p>',
    code: R`
#include <stdio.h>

int main() {
    int A[3][3], B[3][3], C[3][3];
    for (int i = 0; i < 3; i++) for (int j = 0; j < 3; j++) scanf("%d", &A[i][j]);
    for (int i = 0; i < 3; i++) for (int j = 0; j < 3; j++) scanf("%d", &B[i][j]);
    for (int i = 0; i < 3; i++) {
        for (int j = 0; j < 3; j++) {
            C[i][j] = 0;                          //> Start every cell at 0.
            for (int k = 0; k < 3; k++)
                C[i][j] += A[i][k] * B[k][j];     //> Row i of A times column j of B.
        }
    }
    for (int i = 0; i < 3; i++) {
        for (int j = 0; j < 3; j++) printf("%d ", C[i][j]);
        printf("\n");
    }
    return 0;
}`,
    traps: ['<code>C[i][j] = A[i][j] * B[i][j]</code> is element-wise multiplication, not the matrix product.'] });

  P({ id: 'cl-m3', group: 'ca:H', tag: 'MultiD 3', sheet: 'Multi-Dimensional Array related problems · Q3', stars: 1, title: 'Determinant of a 3 × 3 matrix', level: 'easy', input: '1 2 3 4 5 6 7 8 9', tests: ['2 0 1 1 3 2 1 1 1'], expect: ['0'],
    prompt: '<p>Compute the determinant of a 3 × 3 matrix.</p>',
    idea: '<p>Expand along the first row with <b>alternating signs</b> + − +. Each term is a top-row element times the 2 × 2 determinant left after deleting its row and column (ad − bc).</p>',
    formula: [['term', 'sign', '2×2 minor'], ['a[0][0]', '+', 'a11·a22 − a12·a21'], ['a[0][1]', '−', 'a10·a22 − a12·a20'], ['a[0][2]', '+', 'a10·a21 − a11·a20']],
    code: R`
#include <stdio.h>

int main() {
    int a[3][3];
    for (int i = 0; i < 3; i++) for (int j = 0; j < 3; j++) scanf("%d", &a[i][j]);
    int det = a[0][0] * (a[1][1] * a[2][2] - a[1][2] * a[2][1])     //> + a·(ei − fh)
            - a[0][1] * (a[1][0] * a[2][2] - a[1][2] * a[2][0])     //> − b·(di − fg)
            + a[0][2] * (a[1][0] * a[2][1] - a[1][1] * a[2][0]);    //> + c·(dh − eg)
    printf("%d\n", det);
    return 0;
}` });

  // ===================================================================== I. diagonals & position masks
  P({ id: 'cl-m4', group: 'ca:I', tag: 'MultiD 4', sheet: 'Multi-Dimensional Array related problems · Q4', stars: 1, title: 'The two diagonals', level: 'easy', input: '5 1 2 3 4 5 5 4 3 2 1 2 2 2 2 2 6 7 8 9 0 1 9 3 7 4', expect: ['Major diagonal: 1 4 2 9 4\nMinor diagonal: 5 2 2 7 1'],
    prompt: '<p>Print the major (\\) and minor (/) diagonals of an n × n matrix.</p>',
    idea: '<p>Each diagonal is a <b>single loop</b>, not a nested one: the major diagonal is <code>a[i][i]</code> and the minor diagonal is <code>a[i][n−1−i]</code>. A nested loop with an if would visit all n² cells to find n of them.</p>',
    code: R`
#include <stdio.h>

int main() {
    int n;
    scanf("%d", &n);
    int a[n][n];
    for (int i = 0; i < n; i++) for (int j = 0; j < n; j++) scanf("%d", &a[i][j]);
    printf("Major diagonal: ");
    for (int i = 0; i < n; i++) printf("%d ", a[i][i]);           //> Row = column.
    printf("\nMinor diagonal: ");
    for (int i = 0; i < n; i++) printf("%d ", a[i][n - 1 - i]);   //> Row + column = n − 1.
    printf("\n");
    return 0;
}` });

  const odd5 = '5 1 2 3 4 5 2 3 4 1 6 3 4 9 6 7 4 2 6 7 8 5 4 3 2 1';
  const ones7 = '7 ' + Array(49).fill(1).join(' ');
  P({ id: 'cl-m9', group: 'ca:I', tag: 'MultiD 9', sheet: 'Multi-Dimensional Array related problems · Q9', stars: 2, title: 'Sum of first row, last row and both diagonals (no overlap)', level: 'medium', input: odd5, tests: [ones7], expect: ['52', '23'],
    prompt: '<pre class="console">[1 2 3 4 5]\n 2[3]4[1]6\n 3 4[9]6 7\n 4[2]6[7]8\n[5 4 3 2 1]</pre><p>Sum the boxed cells, each counted once.</p>',
    idea: '<p>The trick that guarantees <b>no overlap</b>: don’t add the four lines separately. Visit every cell <b>once</b> and ask one combined question: “is it on any of the lines?” <code>i == 0 || i == n−1 || i == j || i + j == n−1</code>. A cell on two lines (a corner, the centre) is still visited, and added, only once.</p>',
    code: R`
#include <stdio.h>

int main() {
    int n, sum = 0;
    scanf("%d", &n);
    int a[n][n];
    for (int i = 0; i < n; i++) for (int j = 0; j < n; j++) scanf("%d", &a[i][j]);
    for (int i = 0; i < n; i++)
        for (int j = 0; j < n; j++)
            if (i == 0 || i == n - 1 || i == j || i + j == n - 1)   //> On any of the four lines → counted exactly once.
                sum += a[i][j];
    printf("%d\n", sum);
    return 0;
}` });

  P({ id: 'cl-m10', group: 'ca:I', tag: 'MultiD 10', sheet: 'Multi-Dimensional Array related problems · Q10', stars: 2, title: 'Pinwheel sum', level: 'hard', input: odd5, tests: [ones7], expect: ['71', '25'],
    prompt: '<pre class="console">[1 2 3]4[5]\n 2 3[4]1[6]\n[3 4 9 6 7]\n[4]2[6]7 8\n[5]4[3 2 1]</pre><p>Sum the boxed cells.</p>',
    idea: '<p>Describe the shape as <b>lines</b>, with m = n/2:</p><ul><li>the full middle row <code>i == m</code> and middle column <code>j == m</code>;</li><li>top row, left half: <code>i == 0 &amp;&amp; j &lt; m</code>;</li><li>right column, top half: <code>j == n−1 &amp;&amp; i &lt; m</code>;</li><li>left column, bottom half: <code>j == 0 &amp;&amp; i &gt; m</code>;</li><li>bottom row, right half: <code>i == n−1 &amp;&amp; j &gt; m</code>.</li></ul><p>OR them together and use the same visit-once loop as Q9.</p>',
    formula: [['part', 'condition'], ['middle row / column', 'i == m || j == m'], ['top-left arm', 'i == 0 && j < m'], ['top-right arm', 'j == n−1 && i < m'], ['bottom-left arm', 'j == 0 && i > m'], ['bottom-right arm', 'i == n−1 && j > m']],
    code: R`
#include <stdio.h>

int main() {
    int n, sum = 0;
    scanf("%d", &n);
    int a[n][n];
    for (int i = 0; i < n; i++) for (int j = 0; j < n; j++) scanf("%d", &a[i][j]);
    int m = n / 2;
    for (int i = 0; i < n; i++) {
        for (int j = 0; j < n; j++) {
            int on = (i == m || j == m)                    //> The cross through the centre.
                  || (i == 0 && j < m) || (j == n - 1 && i < m)      //> The two top arms.
                  || (j == 0 && i > m) || (i == n - 1 && j > m);     //> The two bottom arms.
            if (on) sum += a[i][j];
        }
    }
    printf("%d\n", sum);
    return 0;
}` });

  P({ id: 'cl-m11', group: 'ca:I', tag: 'MultiD 11', sheet: 'Multi-Dimensional Array related problems · Q11', stars: 2, title: 'Odd-row / odd-column grid sum', level: 'medium', input: odd5, tests: [ones7], expect: ['65', '33'],
    prompt: '<pre class="console"> 1[2]3[4]5\n[2 3 4 1 6]\n 3[4]9[6]7\n[4 2 6 7 8]\n 5[4]3[2]1</pre><p>Sum the boxed cells.</p>',
    idea: '<p>Look at the indices of the boxed cells: <b>whole odd rows</b> (1, 3) and <b>odd columns</b> on the other rows. Together that is just <code>i % 2 == 1 || j % 2 == 1</code>. Check it on the 7×7 all-ones sample: 49 cells minus the 4 × 4 = 16 cells where both indices are even gives 33 ✓.</p>',
    code: R`
#include <stdio.h>

int main() {
    int n, sum = 0;
    scanf("%d", &n);
    int a[n][n];
    for (int i = 0; i < n; i++) for (int j = 0; j < n; j++) scanf("%d", &a[i][j]);
    for (int i = 0; i < n; i++)
        for (int j = 0; j < n; j++)
            if (i % 2 == 1 || j % 2 == 1) sum += a[i][j];   //> An odd row OR an odd column.
    printf("%d\n", sum);
    return 0;
}` });

  // ===================================================================== J. transform, search, check
  P({ id: 'cl-m8', group: 'ca:J', tag: 'MultiD 8', sheet: 'Multi-Dimensional Array related problems · Q8', stars: 1, title: 'Maximum element and its location', level: 'easy', input: '3 3 1 2 3 4 5 6 2 9 2', tests: ['2 3 9 8 7 3 4 5'], expect: ['Max: 9\nLocation: [2][1]', 'Max: 9\nLocation: [0][0]'],
    prompt: '<p>Find the largest element of an m × n matrix and its [row][column].</p>',
    idea: '<p>As in 1D, remember the <b>position</b> of the best cell, here two indices <code>(bi, bj)</code>. Start at [0][0].</p>',
    code: R`
#include <stdio.h>

int main() {
    int m, n;
    scanf("%d %d", &m, &n);
    int a[m][n];
    for (int i = 0; i < m; i++) for (int j = 0; j < n; j++) scanf("%d", &a[i][j]);
    int bi = 0, bj = 0;                           //> The position of the best cell so far.
    for (int i = 0; i < m; i++)
        for (int j = 0; j < n; j++)
            if (a[i][j] > a[bi][bj]) { bi = i; bj = j; }
    printf("Max: %d\nLocation: [%d][%d]\n", a[bi][bj], bi, bj);
    return 0;
}` });

  P({ id: 'cl-m12', group: 'ca:J', tag: 'MultiD 12', sheet: 'Multi-Dimensional Array related problems · Q12', stars: 2, title: 'Reverse the columns (mirror the matrix)', level: 'medium', input: '3 3 1 2 3 4 5 6 2 9 2', tests: ['2 6 1 2 3 4 5 6 9 8 7 6 5 4'], expect: ['3 2 1\n6 5 4\n2 9 2', '6 5 4 3 2 1\n4 5 6 7 8 9'],
    prompt: '<p>Swap the 1st column with the nth, the 2nd with the (n−1)th, and so on, in place.</p>',
    idea: '<p>Swapping column j with column n−1−j means reversing <b>every row</b> with the two-pointer swap from Array Q5. Loop j only over the <b>left half</b> (<code>j &lt; n/2</code>), or every pair would be swapped back.</p>',
    code: R`
#include <stdio.h>

int main() {
    int m, n;
    scanf("%d %d", &m, &n);
    int a[m][n];
    for (int i = 0; i < m; i++) for (int j = 0; j < n; j++) scanf("%d", &a[i][j]);
    for (int i = 0; i < m; i++) {
        for (int j = 0; j < n / 2; j++) {            //> Only the left half.
            int t = a[i][j];
            a[i][j] = a[i][n - 1 - j];              //> Swap with the mirror column.
            a[i][n - 1 - j] = t;
        }
    }
    for (int i = 0; i < m; i++) {
        for (int j = 0; j < n; j++) printf("%d ", a[i][j]);
        printf("\n");
    }
    return 0;
}` });

  P({ id: 'cl-m13', group: 'ca:J', tag: 'MultiD 13', sheet: 'Multi-Dimensional Array related problems · Q13', stars: 2, title: 'Is the matrix symmetric?', level: 'easy', input: '3 1 7 3 7 4 5 3 5 6', tests: ['2 1 3 4 2'], expect: ['Yes', 'No'],
    prompt: '<p>A matrix is symmetric if a[i][j] == a[j][i] for every i, j.</p>',
    idea: '<p>Assume it is symmetric (a flag set to 1) and look for <b>one counter-example</b>. You only need the cells above the diagonal (<code>j &gt; i</code>), because each pair is compared once.</p>',
    code: R`
#include <stdio.h>

int main() {
    int n;
    scanf("%d", &n);
    int a[n][n];
    for (int i = 0; i < n; i++) for (int j = 0; j < n; j++) scanf("%d", &a[i][j]);
    int sym = 1;                                     //> Innocent until proven guilty.
    for (int i = 0; i < n; i++)
        for (int j = i + 1; j < n; j++)              //> The upper triangle only.
            if (a[i][j] != a[j][i]) sym = 0;
    printf(sym ? "Yes\n" : "No\n");
    return 0;
}` });

  P({ id: 'cl-m14', group: 'ca:J', tag: 'MultiD 14', sheet: 'Multi-Dimensional Array related problems · Q14', stars: 3, title: 'Replace duplicates with −1', level: 'hard', input: '3 3 1 7 3 7 4 5 3 5 6', tests: ['2 6 2 2 2 2 2 2 6 5 4 3 2 1'], expect: ['1 7 3\n-1 4 5\n-1 -1 6', '2 -1 -1 -1 -1 -1\n6 5 4 3 -1 1'],
    prompt: '<p>Keep the first occurrence of every value (in row-major order) and replace later repeats with −1.</p>',
    idea: '<p>Think of the matrix as one long row-major list: cell (i, j) is number <code>i·n + j</code>. A cell is a duplicate if its value appears at any <b>earlier</b> position. Compare against a <b>copy</b> of the original values, because earlier cells may already have been changed to −1.</p>',
    code: R`
#include <stdio.h>

int main() {
    int m, n;
    scanf("%d %d", &m, &n);
    int a[m][n], orig[m][n];
    for (int i = 0; i < m; i++) for (int j = 0; j < n; j++) { scanf("%d", &a[i][j]); orig[i][j] = a[i][j]; }
    for (int p = 0; p < m * n; p++) {                    //> Walk the cells in row-major order.
        int i = p / n, j = p % n;                        //> Position number → (row, column).
        for (int q = 0; q < p; q++) {                    //> Every earlier position.
            if (orig[q / n][q % n] == orig[i][j]) { a[i][j] = -1; break; }   //> Seen before → duplicate.
        }
    }
    for (int i = 0; i < m; i++) {
        for (int j = 0; j < n; j++) printf("%d ", a[i][j]);
        printf("\n");
    }
    return 0;
}`,
    complexity: 'O((mn)²) comparisons, which is fine for small matrices. A frequency array or set makes it O(mn).' });

  // ===================================================================== K. more practice
  P({ id: 'cl-x-freq', group: 'ca:K', title: 'Frequency of every element (no hashing)', level: 'medium', input: '8 2 8 1 3 2 6 4 3',
    prompt: '<p>Print how many times each distinct value appears, in first-seen order.</p>',
    idea: '<p>A parallel <b>visited</b> array marks elements that were already counted. For each unvisited a[i], count its copies to the right and mark them visited.</p>',
    code: R`
#include <stdio.h>

int main() {
    int n;
    scanf("%d", &n);
    int a[n], vis[n];
    for (int i = 0; i < n; i++) { scanf("%d", &a[i]); vis[i] = 0; }
    for (int i = 0; i < n; i++) {
        if (vis[i]) continue;                    //> Already counted as a copy of an earlier value.
        int cnt = 1;
        for (int j = i + 1; j < n; j++) {
            if (a[j] == a[i]) { cnt++; vis[j] = 1; }
        }
        printf("%d occurs %d time(s)\n", a[i], cnt);
    }
    return 0;
}` });

  P({ id: 'cl-x-rotk', group: 'ca:K', title: 'Left-rotate an array by k', level: 'medium', input: '7 1 2 3 4 5 6 7 3',
    prompt: '<p>Shift every element k places to the left; the ones that fall off come back at the end.</p>',
    idea: '<p><b>Modulo indexing</b>: the new element at position i is the old element at <code>(i + k) % n</code>. % wraps the index around the end. Write into a second array so nothing is overwritten too early.</p>',
    code: R`
#include <stdio.h>

int main() {
    int n, k;
    scanf("%d", &n);
    int a[n], b[n];
    for (int i = 0; i < n; i++) scanf("%d", &a[i]);
    scanf("%d", &k);
    for (int i = 0; i < n; i++) b[i] = a[(i + k) % n];   //> Wrap around the end with %.
    for (int i = 0; i < n; i++) printf("%d ", b[i]);
    printf("\n");
    return 0;
}` });

  P({ id: 'cl-x-merge', group: 'ca:K', title: 'Merge two sorted arrays', level: 'medium', input: '4 1 4 7 9 3 2 4 8',
    prompt: '<p>Merge two sorted arrays into one sorted array.</p>',
    idea: '<p>One pointer per array. Always take the <b>smaller front element</b> and move that pointer. When one array runs out, copy the rest of the other. This is the heart of merge sort.</p>',
    code: R`
#include <stdio.h>

int main() {
    int n, m;
    scanf("%d", &n);
    int A[n];
    for (int i = 0; i < n; i++) scanf("%d", &A[i]);
    scanf("%d", &m);
    int B[m], C[n + m];
    for (int j = 0; j < m; j++) scanf("%d", &B[j]);
    int i = 0, j = 0, k = 0;
    while (i < n && j < m) {
        if (A[i] <= B[j]) C[k++] = A[i++];     //> Take the smaller front element.
        else C[k++] = B[j++];
    }
    while (i < n) C[k++] = A[i++];             //> Leftovers.
    while (j < m) C[k++] = B[j++];
    for (int t = 0; t < k; t++) printf("%d ", C[t]);
    printf("\n");
    return 0;
}` });

  P({ id: 'cl-x-selsort', group: 'ca:K', title: 'Selection sort', level: 'medium', input: '6 29 10 14 37 13 5', bars: true,
    prompt: '<p>Sort by repeatedly selecting the smallest remaining element.</p>',
    idea: '<p>Pass i finds the <b>minimum</b> of a[i..n−1] (remembering its index) and swaps it into position i. Unlike bubble sort it makes at most n − 1 swaps.</p>',
    code: R`
#include <stdio.h>

int main() {
    int n;
    scanf("%d", &n);
    int a[n];
    for (int i = 0; i < n; i++) scanf("%d", &a[i]);
    for (int i = 0; i < n - 1; i++) {
        int mi = i;                               //> Index of the smallest value in a[i..n−1].
        for (int j = i + 1; j < n; j++) if (a[j] < a[mi]) mi = j;
        int t = a[i]; a[i] = a[mi]; a[mi] = t;    //> Put it in its final place.
    }
    for (int i = 0; i < n; i++) printf("%d ", a[i]);
    printf("\n");
    return 0;
}` });

  P({ id: 'cl-x-bsearch', group: 'ca:K', title: 'Binary search in a sorted array', level: 'medium', input: '8 2 5 8 12 16 23 38 56 23', tests: ['8 2 5 8 12 16 23 38 56 7'],
    prompt: '<p>Find a key in a sorted array in O(log n).</p>',
    idea: '<p>Compare the key with the <b>middle</b> element and throw away the half that cannot contain it. The shaded range in the Arrays tab is the part still being searched, and it halves every step.</p>',
    code: R`
#include <stdio.h>

int main() {
    int n, key;
    scanf("%d", &n);
    int a[n];
    for (int i = 0; i < n; i++) scanf("%d", &a[i]);
    scanf("%d", &key);
    int low = 0, high = n - 1, pos = -1;
    while (low <= high) {
        int mid = (low + high) / 2;
        if (a[mid] == key) { pos = mid; break; }
        if (a[mid] < key) low = mid + 1;          //> The key can only be in the right half.
        else high = mid - 1;                      //> … or only in the left half.
    }
    if (pos >= 0) printf("found at index %d\n", pos);
    else printf("not found\n");
    return 0;
}` });

  P({ id: 'cl-x-transpose', group: 'ca:K', title: 'Transpose a square matrix in place', level: 'easy', input: '3 1 2 3 4 5 6 7 8 9',
    prompt: '<p>Turn rows into columns without a second matrix.</p>',
    idea: '<p>Swap <code>a[i][j]</code> with <code>a[j][i]</code> for cells <b>above the diagonal only</b> (<code>j &gt; i</code>), the same idea as the symmetry check.</p>',
    code: R`
#include <stdio.h>

int main() {
    int n;
    scanf("%d", &n);
    int a[n][n];
    for (int i = 0; i < n; i++) for (int j = 0; j < n; j++) scanf("%d", &a[i][j]);
    for (int i = 0; i < n; i++)
        for (int j = i + 1; j < n; j++) {         //> The upper triangle: each pair is swapped once.
            int t = a[i][j]; a[i][j] = a[j][i]; a[j][i] = t;
        }
    for (int i = 0; i < n; i++) {
        for (int j = 0; j < n; j++) printf("%d ", a[i][j]);
        printf("\n");
    }
    return 0;
}` });
})();
