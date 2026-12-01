// Class sheet: "Condition Related Problems" (15 questions) + extra practice.
(function () {
  const R = String.raw;
  const P = d => CN.add(Object.assign({ decisions: true }, d));

  // ===================================================================== A. sign, parity, comparison
  P({ id: 'cl-c1', group: 'cc:A', tag: 'Cond 1', sheet: 'Condition Related Problems · Q1', stars: 1, title: 'Positive or not', level: 'easy', input: '100', tests: ['-11.11', '0'], expect: ['Positive', 'Negative', 'Positive'],
    prompt: '<p>Decide whether a number is positive or not (the sheet counts 0 as positive).</p>',
    idea: '<p>Two outcomes → one <code>if</code> / <code>else</code>. Read a <code>double</code>, because the input can be −11.11. The sheet puts 0 in the “Positive” group, so the test is <code>x &gt;= 0</code>.</p>',
    code: R`
#include <stdio.h>

int main() {
    double x;
    scanf("%lf", &x);
    if (x >= 0) {                 //> >= so that 0 goes with "Positive", as the sheet wants.
        printf("Positive\n");
    } else {
        printf("Negative\n");
    }
    return 0;
}`,
    traps: ['Mathematically 0 is neither positive nor negative. Read the question to see which group it belongs to.'] });

  P({ id: 'cl-c2', group: 'cc:A', tag: 'Cond 2', sheet: 'Condition Related Problems · Q2', stars: 1, title: 'Even or odd', level: 'easy', input: '50', tests: ['-77', '0'], expect: ['Even', 'Odd', 'Even'],
    prompt: '<p>Decide whether an integer is even or odd.</p>',
    idea: '<p>Test <code>n % 2 == 0</code>. Never test <code>n % 2 == 1</code> for odd, because −77 % 2 is <b>−1</b> in C.</p>',
    code: R`
#include <stdio.h>

int main() {
    int n;
    scanf("%d", &n);
    if (n % 2 == 0) printf("Even\n");     //> Remainder 0 → even. This also works for negative numbers.
    else printf("Odd\n");
    return 0;
}` });

  P({ id: 'cl-c7', group: 'cc:A', tag: 'Cond 7', sheet: 'Condition Related Problems · Q7', stars: 1, title: 'Greater than, less than or equal', level: 'easy', input: '5 -10', tests: ['5 10', '5 5'], expect: ['5 is greater than -10', '5 is less than 10', '5 is equal to 5'],
    prompt: '<p>Compare X and Y.</p>',
    idea: '<p>Three outcomes → an if / else if / else ladder. The final <code>else</code> needs no test: it can only be “equal”.</p>',
    code: R`
#include <stdio.h>

int main() {
    int x, y;
    scanf("%d %d", &x, &y);
    if (x > y) printf("%d is greater than %d\n", x, y);
    else if (x < y) printf("%d is less than %d\n", x, y);
    else printf("%d is equal to %d\n", x, y);       //> Not greater, not less → equal.
    return 0;
}` });

  // ===================================================================== B. ranges & classification
  P({ id: 'cl-c9', group: 'cc:B', tag: 'Cond 9', sheet: 'Condition Related Problems · Q9', stars: 1, title: 'Alphabet, digit or special character', level: 'easy', input: 'z', tests: ['A', '8', '*'], expect: ['Alphabet', 'Alphabet', 'Digit', 'Special'],
    prompt: '<p>Classify one character, without math.h or ctype.h.</p>',
    idea: '<p>Letters and digits are <b>consecutive</b> in the ASCII table, so a range check with character literals does it: <code>ch &gt;= \'a\' &amp;&amp; ch &lt;= \'z\'</code>. There is no need to memorise the codes.</p>',
    code: R`
#include <stdio.h>

int main() {
    char ch;
    scanf(" %c", &ch);
    if ((ch >= 'a' && ch <= 'z') || (ch >= 'A' && ch <= 'Z')) {   //> Lowercase OR uppercase range.
        printf("Alphabet\n");
    } else if (ch >= '0' && ch <= '9') {                          //> The digit characters (codes 48 … 57).
        printf("Digit\n");
    } else {
        printf("Special\n");
    }
    return 0;
}` });

  P({ id: 'cl-c11', group: 'cc:B', tag: 'Cond 11', sheet: 'Condition Related Problems · Q11', stars: 1, title: 'Letter grade from marks', level: 'easy', input: '91.5', tests: ['50', '84', '73.5', '55'], expect: ['Grade: A', 'Grade: F', 'Grade: B+', 'Grade: C+', 'Grade: D'],
    prompt: '<p>Turn marks into a letter grade (A ≥ 90, A- 86–89, B+ 82–85, B 78–81, B- 74–77, C+ 70–73, C 66–69, C- 62–65, D+ 58–61, D 55–57, F &lt; 55).</p>',
    idea: '<p>Go <b>from the top down</b> and test only the <b>lower bound</b> of each band. Every earlier test that failed already guarantees the upper bound. This also handles marks like 89.5, which fall into none of the integer ranges in the table.</p>',
    code: R`
#include <stdio.h>

int main() {
    double m;
    scanf("%lf", &m);
    if (m >= 90) printf("Grade: A\n");
    else if (m >= 86) printf("Grade: A-\n");   //> Here we already know m < 90.
    else if (m >= 82) printf("Grade: B+\n");
    else if (m >= 78) printf("Grade: B\n");
    else if (m >= 74) printf("Grade: B-\n");
    else if (m >= 70) printf("Grade: C+\n");
    else if (m >= 66) printf("Grade: C\n");
    else if (m >= 62) printf("Grade: C-\n");
    else if (m >= 58) printf("Grade: D+\n");
    else if (m >= 55) printf("Grade: D\n");
    else printf("Grade: F\n");                 //> Everything below 55.
    return 0;
}`,
    traps: ['Writing both bounds (<code>m &gt;= 86 &amp;&amp; m &lt;= 89</code>) leaves gaps such as 89.5. Lower bounds only, top to bottom, has no gaps.'] });

  P({ id: 'cl-c4', group: 'cc:B', tag: 'Cond 4', sheet: 'Condition Related Problems · Q4', stars: 1, title: 'Valid triangle from three angles', level: 'easy', input: '90 45 45', tests: ['30 110 40', '160 20 30', '0 180 0'], expect: ['Yes', 'Yes', 'No', 'No'],
    prompt: '<p>Three angles form a triangle if each is between 0 and 180 (exclusive) and they add up to 180.</p>',
    idea: '<p>Combine every requirement with <code>&amp;&amp;</code>: <b>all</b> must hold. “0 180 0” adds up to 180 but has zero angles, which is why the per-angle check is needed.</p>',
    code: R`
#include <stdio.h>

int main() {
    int a, b, c;
    scanf("%d %d %d", &a, &b, &c);
    if (a > 0 && b > 0 && c > 0 && a + b + c == 180) {   //> Every angle positive AND the sum is exactly 180.
        printf("Yes\n");
    } else {
        printf("No\n");
    }
    return 0;
}` });

  // ===================================================================== C. value → word with switch
  P({ id: 'cl-c3', group: 'cc:C', tag: 'Cond 3', sheet: 'Condition Related Problems · Q3', stars: 1, title: 'Digit in English', level: 'easy', input: '9', tests: ['0', '4'], expect: ['nine', 'zero', 'four'], decisions: false,
    prompt: '<p>Read a single digit and print it as a word.</p>',
    idea: '<p>One variable compared against many <b>constant</b> values is exactly what <code>switch</code> is for. Every case ends with <code>break</code>, and <code>default</code> catches invalid input.</p>',
    code: R`
#include <stdio.h>

int main() {
    int d;
    scanf("%d", &d);
    switch (d) {                                //> Jump straight to the matching case.
        case 0: printf("zero\n"); break;
        case 1: printf("one\n"); break;
        case 2: printf("two\n"); break;
        case 3: printf("three\n"); break;
        case 4: printf("four\n"); break;
        case 5: printf("five\n"); break;
        case 6: printf("six\n"); break;
        case 7: printf("seven\n"); break;
        case 8: printf("eight\n"); break;
        case 9: printf("nine\n"); break;
        default: printf("not a single digit\n");   //> Anything else.
    }
    return 0;
}`,
    traps: ['Forgetting <code>break</code> makes the program fall through and print every word after the matching one.'] });

  // ===================================================================== D. validation chains
  P({ id: 'cl-c8', group: 'cc:D', tag: 'Cond 8', sheet: 'Condition Related Problems · Q8', stars: 1, title: 'Leap year', level: 'easy', input: '2000', tests: ['2004', '2014', '1900'], expect: ['Yes', 'Yes', 'No', 'No'],
    prompt: '<p>Leap year if (divisible by 4 and not by 100) or divisible by 400.</p>',
    idea: '<p>Copy the rule straight into C. The brackets make the grouping clear: <code>(y%4==0 &amp;&amp; y%100!=0) || y%400==0</code>. Test 1900 too: it is divisible by 4 but <b>not</b> a leap year.</p>',
    code: R`
#include <stdio.h>

int main() {
    int y;
    scanf("%d", &y);
    if ((y % 4 == 0 && y % 100 != 0) || y % 400 == 0) {   //> Every 4 years, except centuries, except every 400 years.
        printf("Yes\n");
    } else {
        printf("No\n");
    }
    return 0;
}` });

  P({ id: 'cl-c5', group: 'cc:D', tag: 'Cond 5', sheet: 'Condition Related Problems · Q5', stars: 2, title: 'Power of 2 (no loop)', level: 'medium', input: '512', tests: ['1', '1022', '96'], expect: ['Yes', 'Yes', 'No', 'No'],
    prompt: '<p>Is a positive number a power of 2? Use only a condition.</p>',
    idea: '<p>A power of 2 has <b>exactly one 1-bit</b> in binary (512 = 1000000000₂). Subtracting 1 flips that bit and turns every bit below it into 1 (511 = 0111111111₂), so <code>n &amp; (n − 1)</code> is 0 <b>only</b> for powers of two. That is one condition and no loop.</p>',
    formula: [['n', 'binary', 'n − 1', 'n & (n−1)'], ['8', '1000', '0111', '0000 → yes'], ['12', '1100', '1011', '1000 → no']],
    code: R`
#include <stdio.h>

int main() {
    int n;
    scanf("%d", &n);
    if ((n & (n - 1)) == 0) {      //> Bitwise AND: clears the lowest 1-bit. Nothing left → there was only one.
        printf("Yes\n");
    } else {
        printf("No\n");
    }
    return 0;
}`,
    traps: ['<code>n &amp; n - 1 == 0</code> without brackets is parsed as <code>n &amp; ((n − 1) == 0)</code>, because <code>==</code> binds tighter than <code>&amp;</code>.'] });

  P({ id: 'cl-c6', group: 'cc:D', tag: 'Cond 6', sheet: 'Condition Related Problems · Q6', stars: 3, title: 'Power of 2 with input validation', level: 'medium', input: '0', tests: ['1', '512', '1022', '-512'], expect: ['Zero is not a valid input', 'Yes', 'Yes', 'No', 'Negative input is not valid'],
    prompt: '<p>Check the number first: if it is positive, test power of 2. Otherwise print a message for zero or for a negative number.</p>',
    idea: '<p><b>Validate first, then compute.</b> The power-of-2 test is <b>nested</b> inside the “valid input” branch, so it only ever runs on valid numbers. Errors are handled in the else-if chain.</p>',
    code: R`
#include <stdio.h>

int main() {
    int n;
    scanf("%d", &n);
    if (n > 0) {
        if ((n & (n - 1)) == 0) printf("Yes\n");   //> Nested: only reached for positive numbers.
        else printf("No\n");
    } else if (n == 0) {
        printf("Zero is not a valid input\n");
    } else {
        printf("Negative input is not valid\n");
    }
    return 0;
}` });

  // ===================================================================== E. calculators & menus
  P({ id: 'cl-c10', group: 'cc:E', tag: 'Cond 10', sheet: 'Condition Related Problems · Q10', stars: 2, title: 'Expression evaluator: number op number', level: 'medium', input: '100 * 55.5', tests: ['100 / -5.5', '100 / 0', '7 + 2.5'], expect: ['Multiplication: 5550', 'Division: -18.181818', 'Division: Zero as divisor is not valid!', 'Addition: 9.5'],
    prompt: '<p>Read <code>&lt;number&gt; &lt;operator&gt; &lt;number&gt;</code> and evaluate it. For <code>/</code>, refuse a zero divisor.</p>',
    idea: '<p>Read the operator as a <code>char</code> with <code>" %c"</code> (note the space). A <code>switch</code> on the operator picks the operation. The zero check is a <b>nested if</b> inside <code>case \'/\'</code>.</p>',
    code: R`
#include <stdio.h>

int main() {
    double a, b;
    char op;
    scanf("%lf %c %lf", &a, &op, &b);
    switch (op) {
        case '+': printf("Addition: %g\n", a + b); break;
        case '-': printf("Subtraction: %g\n", a - b); break;
        case '*': printf("Multiplication: %g\n", a * b); break;   //> {%g} prints 5550 instead of 5550.000000.
        case '/':
            if (b == 0) printf("Division: Zero as divisor is not valid!\n");   //> Guard before dividing.
            else printf("Division: %f\n", a / b);
            break;
        default: printf("Unknown operator\n");
    }
    return 0;
}` });

  P({ id: 'cl-c12', group: 'cc:E', tag: 'Cond 12', sheet: 'Condition Related Problems · Q12', stars: 1, title: 'Menu calculator (choice 1–4)', level: 'easy', input: '5 10 3', tests: ['-5 10.5 4', '2.5 4 1'], expect: ['Multiplication: 50', 'Quotient: 0', 'Addition: 6.5'],
    prompt: '<p>Read two real numbers and a choice: 1 add, 2 subtract, 3 multiply, 4 quotient.</p>',
    idea: '<p>A menu is a <code>switch</code> on the choice number. “Quotient” means the <b>whole-number part</b> of a/b, so cast the result: <code>(int)(a / b)</code>. −5 / 10.5 = −0.476…, which becomes 0.</p>',
    code: R`
#include <stdio.h>

int main() {
    double a, b;
    int choice;
    scanf("%lf %lf %d", &a, &b, &choice);
    switch (choice) {
        case 1: printf("Addition: %g\n", a + b); break;
        case 2: printf("Subtraction: %g\n", a - b); break;
        case 3: printf("Multiplication: %g\n", a * b); break;
        case 4: printf("Quotient: %d\n", (int)(a / b)); break;   //> Cast: keep only the whole part.
        default: printf("Invalid choice\n");
    }
    return 0;
}` });

  P({ id: 'cl-c13', group: 'cc:E', tag: 'Cond 13', sheet: 'Condition Related Problems · Q13', stars: 2, title: 'Menu with a second menu for division', level: 'medium', input: '5 10 3', tests: ['-5 10.5 4 1', '-5 10.5 4 2'], expect: ['Multiplication: 50', 'Quotient: 0', null],
    prompt: '<p>Same menu, but choice 4 asks a second question: case 1 quotient, case 2 remainder.</p>',
    idea: '<p>A <b>switch inside a case</b>. The second <code>scanf</code> only runs when choice 4 is picked, so the extra input is only needed then. A remainder needs integers, so convert both numbers with <code>(int)</code> before using <code>%</code>.</p>',
    code: R`
#include <stdio.h>

int main() {
    double a, b;
    int choice, sub;
    scanf("%lf %lf %d", &a, &b, &choice);
    switch (choice) {
        case 1: printf("Addition: %g\n", a + b); break;
        case 2: printf("Subtraction: %g\n", a - b); break;
        case 3: printf("Multiplication: %g\n", a * b); break;
        case 4:
            scanf("%d", &sub);                                     //> Asked only for choice 4.
            switch (sub) {                                         //> A second, nested switch.
                case 1: printf("Quotient: %d\n", (int)(a / b)); break;
                case 2: printf("Reminder: %d\n", (int)a % (int)b); break;   //> % needs ints: −5 % 10 = −5.
                default: printf("Invalid case\n");
            }
            break;                                                 //> Ends case 4 of the outer switch.
        default: printf("Invalid choice\n");
    }
    return 0;
}`,
    sheetNote: 'The sheet’s “Reminder: -48” for <code>-5 10.5</code> is not a real result. <code>%</code> cannot take a 10.5, and with integers −5 % 10 = <b>−5</b>.' });

  P({ id: 'cl-c14', group: 'cc:E', tag: 'Cond 14', sheet: 'Condition Related Problems · Q14', stars: 3, title: 'Menu with a zero-divisor check', level: 'medium', input: '5 10 3', tests: ['-5 10.5 4 1', '-5 0 4'], expect: ['Multiplication: 50', 'Quotient: 0', 'Error: Divisor is zero'],
    prompt: '<p>As before, but for choice 4 first check that b ≠ 0. If it is zero, print “Error: Divisor is zero” and stop without asking the second question.</p>',
    idea: '<p>Put the <b>guard before the second scanf</b>. If b is zero, the program never asks for the case, which is exactly what “halt” means here.</p>',
    code: R`
#include <stdio.h>

int main() {
    double a, b;
    int choice, sub;
    scanf("%lf %lf %d", &a, &b, &choice);
    if (choice == 1) printf("Addition: %g\n", a + b);
    else if (choice == 2) printf("Subtraction: %g\n", a - b);
    else if (choice == 3) printf("Multiplication: %g\n", a * b);
    else if (choice == 4) {
        if (b == 0) {
            printf("Error: Divisor is zero\n");     //> Stop here: the second question is never asked.
        } else {
            scanf("%d", &sub);
            if (sub == 1) printf("Quotient: %d\n", (int)(a / b));
            else printf("Reminder: %d\n", (int)a % (int)b);
        }
    } else {
        printf("Invalid choice\n");
    }
    return 0;
}` });

  // ===================================================================== F. games with flags
  P({ id: 'cl-c15', group: 'cc:F', tag: 'Cond 15', sheet: 'Condition Related Problems · Q15', stars: 3, title: 'Guessing game with 3 tries (no loops)', level: 'hard', input: '5 12 8 5', tests: ['100 50 100', '20 12 8 5'], expect: ['Wrong, 2 Chance(s) Left!\nWrong, 1 Chance(s) Left!\nRight, Player-2 wins!', 'Wrong, 2 Chance(s) Left!\nRight, Player-2 wins!', 'Wrong, 2 Chance(s) Left!\nWrong, 1 Chance(s) Left!\nWrong, 0 Chance(s) Left!\nPlayer-1 wins!'],
    prompt: '<p>Player 1 picks X. Player 2 gets 3 guesses. After a wrong guess print the chances left, and stop as soon as a guess is right. No loops, break or continue.</p>',
    idea: '<p>A <b>flag</b> variable <code>won</code> remembers whether the game is already decided. Each later try is wrapped in <code>if (!won)</code>, so it is skipped, including its scanf, once someone has won. That is why the second sample needs only two guesses.</p>',
    code: R`
#include <stdio.h>

int main() {
    int x, g, won = 0;              //> The flag: 0 = still playing, 1 = Player 2 has won.
    scanf("%d", &x);
    scanf("%d", &g);                 //> Try 1
    if (g == x) { won = 1; printf("Right, Player-2 wins!\n"); }
    else printf("Wrong, 2 Chance(s) Left!\n");
    if (!won) {                      //> Try 2 only happens if the game is not decided yet.
        scanf("%d", &g);
        if (g == x) { won = 1; printf("Right, Player-2 wins!\n"); }
        else printf("Wrong, 1 Chance(s) Left!\n");
    }
    if (!won) {                      //> Try 3
        scanf("%d", &g);
        if (g == x) { won = 1; printf("Right, Player-2 wins!\n"); }
        else printf("Wrong, 0 Chance(s) Left!\n");
    }
    if (!won) printf("Player-1 wins!\n");   //> All three tries failed.
    return 0;
}`,
    tryit: ['The Loop sheet’s Q6 is the same game with N tries, and there a loop + <code>break</code> replaces the copy-pasted blocks.'] });

  // ===================================================================== G. more practice
  P({ id: 'cl-x-circle', group: 'cc:G', title: 'Point inside, on or outside a circle', level: 'easy', input: '3 4 5', tests: ['1 1 5', '6 0 5'],
    prompt: '<p>Given a point (x, y) and a radius r centred at the origin, where is the point?</p>',
    idea: '<p>Compare <b>squared</b> distances, <code>x² + y²</code> with <code>r²</code>. That avoids <code>sqrt</code> and stays in exact integers, so the “on the circle” case is an exact <code>==</code>.</p>',
    code: R`
#include <stdio.h>

int main() {
    int x, y, r;
    scanf("%d %d %d", &x, &y, &r);
    int d2 = x * x + y * y;            //> The squared distance from the centre.
    if (d2 < r * r) printf("inside\n");
    else if (d2 == r * r) printf("on the circle\n");
    else printf("outside\n");
    return 0;
}` });

  P({ id: 'cl-x-tax', group: 'cc:G', title: 'Income tax with slabs', level: 'medium', input: '650000', tests: ['300000', '1200000'],
    prompt: '<p>Tax: first 350 000 free, next 100 000 at 5%, next 400 000 at 10%, the rest at 15%.</p>',
    idea: '<p>Each slab only taxes the money <b>inside</b> it. Walk the ladder from the top: the part above a threshold pays that slab’s rate, plus the full tax of every slab below (a constant you can work out by hand).</p>',
    code: R`
#include <stdio.h>

int main() {
    double inc;
    scanf("%lf", &inc);
    double tax;
    if (inc <= 350000) tax = 0;
    else if (inc <= 450000) tax = (inc - 350000) * 0.05;
    else if (inc <= 850000) tax = 5000 + (inc - 450000) * 0.10;      //> 5000 = the full 5% slab.
    else tax = 5000 + 40000 + (inc - 850000) * 0.15;                 //> plus the full 10% slab.
    printf("tax = %.2f\n", tax);
    return 0;
}` });

  P({ id: 'cl-x-12h', group: 'cc:G', title: '24-hour time → 12-hour time with AM/PM', level: 'easy', input: '0 15', tests: ['12 5', '13 45', '23 59'],
    prompt: '<p>Convert hh mm (24-hour) to 12-hour format.</p>',
    idea: '<p>Two special cases: hour 0 becomes 12 AM, and hour 12 is already PM. Otherwise subtract 12 for the afternoon.</p>',
    code: R`
#include <stdio.h>

int main() {
    int h, m;
    scanf("%d %d", &h, &m);
    int h12 = h % 12;
    if (h12 == 0) h12 = 12;             //> 0 → 12 AM and 12 → 12 PM.
    printf("%d:%02d %s\n", h12, m, h < 12 ? "AM" : "PM");   //> Morning before 12:00: the ternary picks the string.
    return 0;
}`, });

  P({ id: 'cl-x-max4', group: 'cc:G', title: 'Largest of four with nested ternaries', level: 'easy', input: '7 19 3 12', tests: ['-1 -5 -2 -9'],
    prompt: '<p>Find the largest of four numbers using only <code>?:</code>.</p>',
    idea: '<p>Split it into a <b>tournament</b>: the max of (a, b), the max of (c, d), then the max of the two winners. Three comparisons, and easy to read.</p>',
    code: R`
#include <stdio.h>

int main() {
    int a, b, c, d;
    scanf("%d %d %d %d", &a, &b, &c, &d);
    int m1 = a > b ? a : b;       //> Semi-final 1
    int m2 = c > d ? c : d;       //> Semi-final 2
    printf("max = %d\n", m1 > m2 ? m1 : m2);   //> Final
    return 0;
}` });
})();
