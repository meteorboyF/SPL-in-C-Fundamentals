// Class sheet: "Loop related problems" (20 questions) + extra practice.
(function () {
  const P = CN.add, R = String.raw;

  // ===================================================================== A. printing a series
  P({ id: 'cl-l1', group: 'clp:A', tag: 'Loop 1', sheet: 'Loop related problems · Q1', stars: 1, title: 'Print 1, 2, 3, …, N', level: 'easy', input: '5', tests: ['2', '11'], expect: ['1, 2, 3, 4, 5', '1, 2', '1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11'], watch: ['i'], at: 'printf("%d", i);',
    prompt: '<p>Print the first N natural numbers separated by commas.</p>',
    idea: '<p>The hard part is the <b>separator</b>: “1, 2, 3” has a comma <i>between</i> numbers but not after the last one. Print <code>", "</code> <b>before</b> every number except the first (<code>if (i &gt; 1)</code>).</p>',
    code: R`
#include <stdio.h>

int main() {
    int n;
    scanf("%d", &n);
    for (int i = 1; i <= n; i++) {
        if (i > 1) printf(", ");     //> A separator before every term except the first, so there is no trailing comma.
        printf("%d", i);
    }
    printf("\n");
    return 0;
}`,
    tryit: ['The other way: print the number, then <code>if (i &lt; n) printf(", ");</code>.'] });

  P({ id: 'cl-l2', group: 'clp:A', tag: 'Loop 2', sheet: 'Loop related problems · Q2', stars: 1, title: 'Print 1, 3, 5, … (N odd numbers)', level: 'easy', input: '5', tests: ['2', '11'], expect: ['1, 3, 5, 7, 9', '1, 3', '1, 3, 5, 7, 9, 11, 13, 15, 17, 19, 21'],
    prompt: '<p>Print the first N odd numbers.</p>',
    idea: '<p>Loop over the <b>term number</b> i = 1 … N and print the formula for that term: the i-th odd number is <code>2i − 1</code>. (Or loop x = 1, 3, 5 … with <code>x += 2</code>, but then the count is harder to control.)</p>',
    code: R`
#include <stdio.h>

int main() {
    int n;
    scanf("%d", &n);
    for (int i = 1; i <= n; i++) {
        if (i > 1) printf(", ");
        printf("%d", 2 * i - 1);      //> Term i → 2i − 1.
    }
    printf("\n");
    return 0;
}` });

  P({ id: 'cl-l3', group: 'clp:A', tag: 'Loop 3', sheet: 'Loop related problems · Q3', stars: 2, title: 'Print 1, 0, 1, 0, …', level: 'easy', input: '7', tests: ['1', '4', '13'], expect: ['1, 0, 1, 0, 1, 0, 1', '1', '1, 0, 1, 0', '1, 0, 1, 0, 1, 0, 1, 0, 1, 0, 1, 0, 1'],
    prompt: '<p>Print N terms of 1, 0, 1, 0, …</p>',
    idea: '<p>An <b>alternating</b> pattern is a job for <code>% 2</code>. Term i (from 1) is <code>i % 2</code>: odd positions give 1 and even positions give 0. (Or keep a variable and flip it with <code>v = 1 − v</code>.)</p>',
    code: R`
#include <stdio.h>

int main() {
    int n;
    scanf("%d", &n);
    for (int i = 1; i <= n; i++) {
        if (i > 1) printf(", ");
        printf("%d", i % 2);          //> 1 % 2 = 1, 2 % 2 = 0, 3 % 2 = 1 …
    }
    printf("\n");
    return 0;
}` });

  // ===================================================================== B. sums of series
  P({ id: 'cl-l10', group: 'clp:B', tag: 'Loop 10', sheet: 'Loop related problems · Q10', stars: 2, title: 'Sum of 1 − 2 + 3 − 4 + …', level: 'easy', input: '2', tests: ['3', '4'], expect: ['Result: -1', 'Result: 2', 'Result: -2'], watch: ['i', 'sum'], at: 'else sum -= i;',
    prompt: '<p>Sum the first N terms of 1, −2, 3, −4, …</p>',
    idea: '<p>The sign depends on whether i is odd or even: add odd terms, subtract even ones.</p>',
    code: R`
#include <stdio.h>

int main() {
    int n, sum = 0;
    scanf("%d", &n);
    for (int i = 1; i <= n; i++) {
        if (i % 2 == 1) sum += i;      //> Odd position → +
        else sum -= i;                 //> Even position → −
    }
    printf("Result: %d\n", sum);
    return 0;
}`,
    tryit: ['O(1) answer: odd N → (N+1)/2, even N → −N/2.'] });

  P({ id: 'cl-l11', group: 'clp:B', tag: 'Loop 11', sheet: 'Loop related problems · Q11', stars: 2, title: '1²·2 + 2²·3 + 3²·4 + …', level: 'easy', input: '2', tests: ['3', '4', '7'], expect: ['Result: 14', 'Result: 50', 'Result: 130', 'Result: 924'], watch: ['i', 'sum'], at: 'sum += i * i * (i + 1);',
    prompt: '<p>Sum N terms of i² · (i + 1).</p>',
    idea: '<p>Write the general term first: term i = <b>i² × (i + 1)</b>. Then it is a plain accumulator loop. Check it against the samples by hand: 1·2 + 4·3 = 14 ✓.</p>',
    code: R`
#include <stdio.h>

int main() {
    int n;
    long long sum = 0;
    scanf("%d", &n);
    for (int i = 1; i <= n; i++) {
        sum += i * i * (i + 1);        //> The i-th term.
    }
    printf("Result: %lld\n", sum);
    return 0;
}` });

  P({ id: 'cl-l20', group: 'clp:B', tag: 'Loop 20', sheet: 'Loop related problems · Q20', stars: 2, title: '1 + 12 + 123 + 1234 + …', level: 'medium', input: '4', tests: ['1', '2', '3'], expect: ['1370', '1', '13', '136'], watch: ['i', 'term', 'sum'], at: 'sum += term;',
    prompt: '<p>Sum N terms of 1, 12, 123, 1234, …</p>',
    idea: '<p>Each term is the previous one with the next digit <b>appended</b>: <code>term = term × 10 + i</code> (1 → 12 → 123). Keep the term in a variable declared outside the loop.</p>',
    code: R`
#include <stdio.h>

int main() {
    int n;
    long long term = 0, sum = 0;
    scanf("%d", &n);
    for (int i = 1; i <= n; i++) {
        term = term * 10 + i;          //> Shift left one decimal place and append i.
        sum += term;
    }
    printf("%lld\n", sum);
    return 0;
}`,
    traps: ['This only works while i ≤ 9 (a single digit). Term 10 would be 12345678910, which is not “× 10 + 10”.'] });

  P({ id: 'cl-l19', group: 'clp:B', tag: 'Loop 19', sheet: 'Loop related problems · Q19', stars: 3, title: 'sin x with the Taylor series', level: 'hard', input: '1', tests: ['2', '3'], expect: ['0.841', '0.909', '0.141'], watch: ['k', 'term', 'sum'], at: 'sum += term;',
    prompt: '<p>Compute sin x = x − x³/3! + x⁵/5! − x⁷/7! + … using only the series.</p>',
    idea: '<p>Don’t compute powers and factorials separately. Each term comes from the previous one: <code>term(k) = −term(k−1) × x² / ((2k)(2k+1))</code>. This flips the sign, adds two powers of x and two factorial factors in one step. Stop when a term is too small to matter.</p>',
    formula: [['k', 'term', 'from previous'], ['0', 'x', '—'], ['1', '−x³/3!', '× (−x²) / (2·3)'], ['2', '+x⁵/5!', '× (−x²) / (4·5)']],
    code: R`
#include <stdio.h>

int main() {
    double x;
    scanf("%lf", &x);
    double term = x, sum = x;                 //> The first term is x itself.
    int k = 1;
    while (term > 1e-7 || term < -1e-7) {     //> Keep going while the terms still matter (|term| ≥ 10⁻⁷).
        term = -term * x * x / ((2 * k) * (2 * k + 1));   //> The next term, built from the previous one.
        sum += term;
        k++;
    }
    printf("%.3f\n", sum);
    return 0;
}`,
    complexity: 'Converges in about 10 to 15 terms for small x.' });

  // ===================================================================== C. reading many inputs
  P({ id: 'cl-l4', group: 'clp:C', tag: 'Loop 4', sheet: 'Loop related problems · Q4', stars: 1, title: 'Average of N numbers (no array)', level: 'easy', input: '3 10 20 30.5', tests: ['2 22.4 11.1'], expect: ['AVG of 3 inputs: 20.166667', 'AVG of 2 inputs: 16.750000'],
    prompt: '<p>Read N numbers and print their average, without storing them in an array.</p>',
    idea: '<p>You never need all the numbers at once, only their <b>running sum</b>. Read one, add it and forget it. Divide at the end.</p>',
    code: R`
#include <stdio.h>

int main() {
    int n;
    double x, sum = 0;
    scanf("%d", &n);
    for (int i = 1; i <= n; i++) {
        scanf("%lf", &x);        //> Reuse the same variable for every number.
        sum += x;
    }
    printf("AVG of %d inputs: %f\n", n, sum / n);
    return 0;
}` });

  P({ id: 'cl-l9', group: 'clp:C', tag: 'Loop 9', sheet: 'Loop related problems · Q9', stars: 1, title: 'Grades of N students (weighted marks)', level: 'medium', input: '2 5 10 15 44.5 92.5 0 7.5 5 20 55.5', expect: ['Student 1 : A\nStudent 2 : F'],
    prompt: '<p>For each student read attendance (/5), assignment (/10), class test (/15), midterm (/50) and final (/100). Weights: 5%, 10%, 15%, 30%, 40%. Print the letter grade.</p>',
    idea: '<p>Scale each mark to its weight: a mark out of M worth W% contributes <code>mark × W / M</code>. Attendance, HW and CT are already out of their weights, the midterm needs <code>× 30/50</code> and the final <code>× 40/100</code>. Then reuse the grade ladder from Conditions Q11 inside the loop.</p>',
    code: R`
#include <stdio.h>

int main() {
    int n;
    scanf("%d", &n);
    for (int s = 1; s <= n; s++) {
        double a, hw, ct, mt, tf;
        scanf("%lf %lf %lf %lf %lf", &a, &hw, &ct, &mt, &tf);
        double t = a + hw + ct + mt * 30 / 50 + tf * 40 / 100;   //> Convert everything to a mark out of 100.
        printf("Student %d : ", s);
        if (t >= 90) printf("A\n");
        else if (t >= 86) printf("A-\n");
        else if (t >= 82) printf("B+\n");
        else if (t >= 78) printf("B\n");
        else if (t >= 74) printf("B-\n");
        else if (t >= 70) printf("C+\n");
        else if (t >= 66) printf("C\n");
        else if (t >= 62) printf("C-\n");
        else if (t >= 58) printf("D+\n");
        else if (t >= 55) printf("D\n");
        else printf("F\n");
    }
    return 0;
}` });

  P({ id: 'cl-l7', group: 'clp:C', tag: 'Loop 7', sheet: 'Loop related problems · Q7', stars: 1, title: 'Echo input until the user types A', level: 'easy', input: 'X 1 a A', tests: ['b c A z'], expect: ['Input 1: X\nInput 2: 1\nInput 3: a', 'Input 1: b\nInput 2: c'],
    prompt: '<p>Keep reading characters and echo them until the user types <code>A</code>.</p>',
    idea: '<p>A <b>sentinel loop</b>: you don’t know how many inputs there will be, only which value means “stop”. Loop forever with <code>while (1)</code> and <code>break</code> when the sentinel arrives, before echoing it.</p>',
    code: R`
#include <stdio.h>

int main() {
    char ch;
    int count = 0;
    while (1) {                     //> Runs until a break.
        scanf(" %c", &ch);
        if (ch == 'A') break;       //> The sentinel: stop without printing it.
        count++;
        printf("Input %d: %c\n", count, ch);
    }
    return 0;
}`,
    tryit: ['Rewrite it with a <code>do { … } while (ch != \'A\');</code> loop. Where does the check have to go so that A is not echoed?'] });

  // ===================================================================== D. simulations & games
  P({ id: 'cl-l5', group: 'clp:D', tag: 'Loop 5', sheet: 'Loop related problems · Q5', stars: 1, title: 'Walk X towards Y printing squares', level: 'easy', input: '10 5', tests: ['5 10', '10 10'], expect: ['100, 81, 64, 49, 36, Reached!', '25, 36, 49, 64, 81, Reached!', 'Reached!'],
    prompt: '<p>Print X², then move X one step towards Y. Repeat until X equals Y, then print “Reached!”.</p>',
    idea: '<p>A <code>while (x != y)</code> loop. The <b>direction</b> of each step depends on which side of Y x is, so put an if-else inside the loop. When the loop ends, x == y.</p>',
    code: R`
#include <stdio.h>

int main() {
    int x, y;
    scanf("%d %d", &x, &y);
    while (x != y) {
        printf("%d, ", x * x);
        if (x < y) x++;            //> Step towards y from below …
        else x--;                  //> … or from above.
    }
    printf("Reached!\n");
    return 0;
}` });

  P({ id: 'cl-l6', group: 'clp:D', tag: 'Loop 6', sheet: 'Loop related problems · Q6', stars: 2, title: 'Guessing game with N tries (break)', level: 'medium', input: '5 3 12 8 5', tests: ['100 5 50 100', '20 3 12 8 5'], expect: ['Wrong, 2 Choice(s) Left!\nWrong, 1 Choice(s) Left!\nRight, Player-2 wins!', 'Wrong, 4 Choice(s) Left!\nRight, Player-2 wins!', 'Wrong, 2 Choice(s) Left!\nWrong, 1 Choice(s) Left!\nWrong, 0 Choice(s) Left!\nPlayer-1 wins!'],
    prompt: '<p>Player 1 picks X, Player 2 has N tries. Read X, N, then the guesses. Stop at the first correct guess.</p>',
    idea: '<p>Compare this with Conditions Q15: the three copy-pasted blocks become one loop body. <code>break</code> leaves the loop at the right guess, and a <b>flag</b> remembers whether that happened, so we know whether to print “Player-1 wins!” afterwards.</p>',
    code: R`
#include <stdio.h>

int main() {
    int x, n, g, won = 0;
    scanf("%d %d", &x, &n);
    for (int t = 1; t <= n; t++) {
        scanf("%d", &g);                          //> One guess per try, read only when needed.
        if (g == x) {
            printf("Right, Player-2 wins!\n");
            won = 1;
            break;                                //> Game over: stop asking.
        }
        printf("Wrong, %d Choice(s) Left!\n", n - t);
    }
    if (!won) printf("Player-1 wins!\n");
    return 0;
}` });

  // ===================================================================== E. digits
  P({ id: 'cl-l8', group: 'clp:E', tag: 'Loop 8', sheet: 'Loop related problems · Q8', stars: 2, title: 'Reverse the digits of a number', level: 'easy', input: '13579', tests: ['4321'], expect: ['97531', '1234'], watch: ['n', 'rev'], at: 'n /= 10;',
    prompt: '<p>Print the number with its digits reversed.</p>',
    idea: '<p>Two moves repeated: <b>take</b> the last digit (<code>n % 10</code>) and <b>append</b> it to the answer (<code>rev = rev × 10 + d</code>), then <b>drop</b> it from n (<code>n /= 10</code>). Watch the Sequence tab: n shrinks while rev grows.</p>',
    code: R`
#include <stdio.h>

int main() {
    int n, rev = 0;
    scanf("%d", &n);
    while (n > 0) {
        int d = n % 10;          //> Last digit.
        rev = rev * 10 + d;      //> Append it on the right of rev.
        n /= 10;                 //> Remove it from n.
    }
    printf("%d\n", rev);
    return 0;
}`,
    traps: ['For 120 this prints 21: a number has no leading zeros. To print “021”, print each digit inside the loop instead.'] });

  P({ id: 'cl-l18', group: 'clp:E', tag: 'Loop 18', sheet: 'Loop related problems · Q18', stars: 2, title: 'Palindrome number', level: 'easy', input: '12321', tests: ['9', '91', '222', '110'], expect: ['Yes', 'Yes', 'No', 'Yes', 'No'],
    prompt: '<p>Is the number the same when reversed?</p>',
    idea: '<p>Reverse it (Q8) and compare with the original. The loop destroys n, so <b>keep a copy</b> before the loop.</p>',
    code: R`
#include <stdio.h>

int main() {
    int n, rev = 0;
    scanf("%d", &n);
    int original = n;              //> Save it, because the loop turns n into 0.
    while (n > 0) {
        rev = rev * 10 + n % 10;
        n /= 10;
    }
    printf(rev == original ? "Yes\n" : "No\n");
    return 0;
}` });

  // ===================================================================== F. number theory
  P({ id: 'cl-l13', group: 'clp:F', tag: 'Loop 13', sheet: 'Loop related problems · Q13', stars: 2, title: 'Factorial with the expansion printed', level: 'easy', input: '4', tests: ['1', '2', '3'], expect: ['4! = 4 X 3 X 2 X 1 = 24', '1! = 1 = 1', '2! = 2 X 1 = 2', '3! = 3 X 2 X 1 = 6'],
    prompt: '<p>Print N! with its expansion, e.g. <code>4! = 4 X 3 X 2 X 1 = 24</code>.</p>',
    idea: '<p>Count <b>down</b> from n so the factors are printed in the sheet’s order, multiplying as you go. Print <code>" X "</code> between factors, using the same separator trick as Q1.</p>',
    code: R`
#include <stdio.h>

int main() {
    int n;
    long long f = 1;
    scanf("%d", &n);
    printf("%d! = ", n);
    for (int i = n; i >= 1; i--) {
        printf("%d", i);
        if (i > 1) printf(" X ");     //> A separator between factors, not after the last.
        f *= i;
    }
    printf(" = %lld\n", f);
    return 0;
}` });

  P({ id: 'cl-l14', group: 'clp:F', tag: 'Loop 14', sheet: 'Loop related problems · Q14', stars: 2, title: 'nCr', level: 'medium', input: '5 2', tests: ['10 3', '7 7', '6 1'], expect: ['10', '120', '1', '6'], watch: ['i', 'res'], at: 'res = res * (n - r + i) / i;',
    prompt: '<p>Compute nCr = n! / (r!(n−r)!).</p>',
    idea: '<p>Computing three factorials overflows fast (20! is already close to the limit). Build the answer step by step instead: <code>res = res × (n − r + i) / i</code> for i = 1 … r. After step i, res equals C(n−r+i, i), which is always a whole number, so the division is exact.</p>',
    code: R`
#include <stdio.h>

int main() {
    int n, r;
    scanf("%d %d", &n, &r);
    long long res = 1;
    for (int i = 1; i <= r; i++) {
        res = res * (n - r + i) / i;   //> Multiply first, then divide: the result stays an integer at every step.
    }
    printf("%lld\n", res);
    return 0;
}`,
    tryit: ['Use <code>r = n − r</code> when that is smaller: C(100, 98) needs only 2 steps.'] });

  P({ id: 'cl-l15', group: 'clp:F', tag: 'Loop 15', sheet: 'Loop related problems · Q15', stars: 1, title: 'x to the power y', level: 'easy', input: '5 2', tests: ['2 0', '6 1', '0 5'], expect: ['25', '1', '6', '0'],
    prompt: '<p>Compute xʸ for non-negative integers with a loop.</p>',
    idea: '<p>Start the product at <b>1</b> (anything to the power 0 is 1) and multiply by x, y times. Use integers, not <code>pow()</code>, which returns a double and can be off by one for big values.</p>',
    code: R`
#include <stdio.h>

int main() {
    int x, y;
    scanf("%d %d", &x, &y);
    long long p = 1;               //> x⁰ = 1, so y = 0 needs no special case.
    for (int i = 1; i <= y; i++) p *= x;
    printf("%lld\n", p);
    return 0;
}` });

  P({ id: 'cl-l16', group: 'clp:F', tag: 'Loop 16', sheet: 'Loop related problems · Q16', stars: 2, title: 'GCD and LCM', level: 'easy', input: '12 32', tests: ['5 7', '12 12'], expect: ['GCD: 4\nLCM: 96', 'GCD: 1\nLCM: 35', 'GCD: 12\nLCM: 12'],
    prompt: '<p>Find the GCD and LCM of two positive integers.</p>',
    idea: '<p><b>Euclid</b>: gcd(a, b) = gcd(b, a % b) until b becomes 0. Then <code>lcm = a × b / gcd</code>. Keep copies of a and b, because the loop changes them.</p>',
    code: R`
#include <stdio.h>

int main() {
    int a, b;
    scanf("%d %d", &a, &b);
    int x = a, y = b;              //> Copies for Euclid to work on.
    while (y != 0) {
        int r = x % y;
        x = y;
        y = r;                     //> (x, y) → (y, x % y)
    }
    printf("GCD: %d\n", x);
    printf("LCM: %d\n", a / x * b);   //> Divide first so the intermediate value stays small.
    return 0;
}` });

  P({ id: 'cl-l17', group: 'clp:F', tag: 'Loop 17', sheet: 'Loop related problems · Q17', stars: 2, title: 'Prime or not', level: 'easy', input: '101', tests: ['1', '2', '11', '39'], expect: ['Prime', 'Not prime', 'Prime', 'Prime', 'Not prime'],
    prompt: '<p>Is n prime?</p>',
    idea: '<p>Test divisors only up to √n (<code>i * i &lt;= n</code>): if n = a × b, one of a or b is at most √n. Handle n &lt; 2 separately, since 1 is not prime. Stop at the first divisor with <code>break</code>.</p>',
    code: R`
#include <stdio.h>

int main() {
    int n;
    scanf("%d", &n);
    int prime = (n >= 2);              //> 0 and 1 are not prime.
    for (int i = 2; i * i <= n; i++) {
        if (n % i == 0) {
            prime = 0;
            break;                     //> One divisor is enough.
        }
    }
    printf(prime ? "Prime\n" : "Not prime\n");
    return 0;
}` });

  // ===================================================================== G. Fibonacci
  P({ id: 'cl-l12', group: 'clp:G', tag: 'Loop 12', sheet: 'Loop related problems · Q12', stars: 2, title: 'Fibonacci series 1, 1, 2, 3, 5, …', level: 'easy', input: '7', tests: ['1', '2', '4'], expect: ['1, 1, 2, 3, 5, 8, 13', '1', '1, 1', '1, 1, 2, 3'], watch: ['i', 'a', 'b'], at: 'b = c;',
    prompt: '<p>Print the first N Fibonacci numbers (starting 1, 1).</p>',
    idea: '<p>Keep only the <b>last two</b> numbers, a and b. Print a, then slide the pair forward: (a, b) → (b, a + b). You need a temporary variable, because a changes before you can use it.</p>',
    code: R`
#include <stdio.h>

int main() {
    int n;
    scanf("%d", &n);
    long long a = 1, b = 1;
    for (int i = 1; i <= n; i++) {
        if (i > 1) printf(", ");
        printf("%lld", a);
        long long c = a + b;       //> The next number after b.
        a = b;
        b = c;
    }
    printf("\n");
    return 0;
}` });

  // ===================================================================== H. more practice
  P({ id: 'cl-x-strong', group: 'clp:H', title: 'Strong number (sum of factorials of digits)', level: 'easy', input: '145', tests: ['123', '40585'],
    prompt: '<p>145 is strong because 1! + 4! + 5! = 145.</p>',
    idea: '<p>Digit loop on the outside, factorial loop on the inside. The digits are only 0–9, so you could also precompute a table <code>fact[10]</code> first.</p>',
    code: R`
#include <stdio.h>

int main() {
    int n;
    scanf("%d", &n);
    int sum = 0;
    for (int t = n; t > 0; t /= 10) {
        int d = t % 10, f = 1;
        for (int k = 2; k <= d; k++) f *= k;   //> d!
        sum += f;
    }
    printf(sum == n ? "Strong\n" : "Not strong\n");
    return 0;
}` });

  P({ id: 'cl-x-perfect', group: 'clp:H', title: 'Perfect number', level: 'easy', input: '28', tests: ['12', '496'],
    prompt: '<p>A perfect number equals the sum of its proper divisors (6 = 1 + 2 + 3).</p>',
    idea: '<p>Sum every i from 1 to n/2 that divides n. No proper divisor can be bigger than n/2.</p>',
    code: R`
#include <stdio.h>

int main() {
    int n, sum = 0;
    scanf("%d", &n);
    for (int i = 1; i <= n / 2; i++) {
        if (n % i == 0) sum += i;
    }
    printf(sum == n ? "Perfect\n" : "Not perfect\n");
    return 0;
}` });

  P({ id: 'cl-x-prime-range', group: 'clp:H', title: 'All primes between A and B', level: 'medium', input: '10 40',
    prompt: '<p>Print every prime in [A, B].</p>',
    idea: '<p>Put the prime test from Q17 <b>inside</b> a loop over the range. Reset the flag for every candidate.</p>',
    code: R`
#include <stdio.h>

int main() {
    int a, b;
    scanf("%d %d", &a, &b);
    for (int x = a; x <= b; x++) {
        int prime = (x >= 2);              //> A fresh flag for every x.
        for (int i = 2; i * i <= x; i++) {
            if (x % i == 0) { prime = 0; break; }
        }
        if (prime) printf("%d ", x);
    }
    printf("\n");
    return 0;
}` });

  P({ id: 'cl-x-cos', group: 'clp:H', title: 'cos x with the Taylor series', level: 'medium', input: '1', tests: ['3.14159'],
    prompt: '<p>cos x = 1 − x²/2! + x⁴/4! − …</p>',
    idea: '<p>Same trick as sin (Loop Q19), with even powers: start at term = 1, and the ratio is <code>−x² / ((2k−1)(2k))</code>.</p>',
    code: R`
#include <stdio.h>

int main() {
    double x;
    scanf("%lf", &x);
    double term = 1, sum = 1;
    for (int k = 1; k <= 15; k++) {
        term = -term * x * x / ((2 * k - 1) * (2 * k));   //> From x^(2k−2)/(2k−2)! to x^(2k)/(2k)!
        sum += term;
    }
    printf("%.4f\n", sum);
    return 0;
}` });

  P({ id: 'cl-x-binary', group: 'clp:H', title: 'Print the binary form of a number', level: 'medium', input: '13', tests: ['255', '1'],
    prompt: '<p>Print n in base 2.</p>',
    idea: '<p>Find the <b>highest power of 2</b> not bigger than n, then walk the powers downwards. Each power either fits (print 1 and subtract it) or doesn’t (print 0). This prints the bits left to right, with no array and no reversing.</p>',
    code: R`
#include <stdio.h>

int main() {
    int n;
    scanf("%d", &n);
    int p = 1;
    while (p * 2 <= n) p *= 2;          //> The highest power of 2 that is ≤ n.
    while (p > 0) {
        if (n >= p) { printf("1"); n -= p; }   //> This power is part of n.
        else printf("0");
        p /= 2;
    }
    printf("\n");
    return 0;
}` });
})();
