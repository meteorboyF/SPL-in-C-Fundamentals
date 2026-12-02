// switch-case: worked examples for the notes + practice problems.
(function () {
  const R = String.raw;
  const P = d => CN.add(Object.assign({ decisions: true }, d));

  // ------------------------------------------------------------ examples used in the notes
  P({ id: 'ex-sw-basic', example: true, title: 'A switch, step by step', input: '3', tests: ['6', '9'],
    prompt: '<p>Press Step. The <code>switch</code> line works out <code>day</code> once and <b>jumps straight</b> to the matching <code>case</code>. No other case is tested. Try 6 (shared case) and 9 (goes to <code>default</code>).</p>',
    code: R`
#include <stdio.h>

int main() {
    int day;
    scanf("%d", &day);
    switch (day) {                        //> Evaluate day once, then jump to the matching label.
        case 1: printf("Monday\n"); break;     //> break: leave the switch, so the next case does not run.
        case 2: printf("Tuesday\n"); break;
        case 3: printf("Wednesday\n"); break;
        case 4: printf("Thursday\n"); break;
        case 5: printf("Friday\n"); break;
        case 6:
        case 7: printf("Weekend\n"); break;    //> 6 has no body of its own, so it falls into 7’s body.
        default: printf("Invalid day\n");      //> No case matched.
    }
    printf("after the switch\n");
    return 0;
}` });

  P({ id: 'ex-sw-fall', example: true, title: 'Forgetting break: fall-through', input: '2', tests: ['1', '4'],
    prompt: '<p>Predict the output for 2 before you run it. Once a case matches, C keeps running <b>every statement below</b> (through the following cases too) until a <code>break</code> or the closing <code>}</code>.</p>',
    code: R`
#include <stdio.h>

int main() {
    int n;
    scanf("%d", &n);
    switch (n) {
        case 1: printf("one\n");      //> No break …
        case 2: printf("two\n");      //> … so after "one" this runs too (and after "two", the next one).
        case 3: printf("three\n");
            break;                    //> The first break stops the fall.
        default: printf("other\n");
    }
    return 0;
}`,
    tryit: ['Input 1 prints one, two, three. Input 4 prints only other. Add a <code>break</code> after each printf and compare.'] });

  P({ id: 'ex-sw-default', example: true, title: 'default can go anywhere (and can fall through too)', input: '9', tests: ['2', '3'],
    prompt: '<p><code>default</code> is just another label. It is used only when nothing matches, wherever it is written. Without a break, it falls into the case below it.</p>',
    code: R`
#include <stdio.h>

int main() {
    int x;
    scanf("%d", &x);
    switch (x) {
        default: printf("no match, ");    //> Placed first, but only chosen when no case matches.
        case 2: printf("two-or-default\n"); break;   //> default has no break → falls into here.
        case 3: printf("three\n"); break;
    }
    return 0;
}` });

  P({ id: 'ex-sw-loop', example: true, title: 'break inside a switch inside a loop', input: '5', grid: false,
    prompt: '<p><code>break</code> leaves only the <b>nearest</b> switch or loop. Inside a switch it ends the switch, not the loop. <code>continue</code> ignores the switch and goes to the loop’s next iteration.</p>',
    code: R`
#include <stdio.h>

int main() {
    int n;
    scanf("%d", &n);
    for (int i = 1; i <= n; i++) {
        switch (i % 3) {
            case 0: printf("%d fizz\n", i); break;   //> Leaves the switch only. The loop carries on.
            case 1: continue;                         //> Skips to i++: nothing below runs for this i.
            default: printf("%d other\n", i);
        }
        printf("  end of iteration %d\n", i);         //> Reached after break, but not after continue.
    }
    return 0;
}` });

  P({ id: 'ex-sw-or', example: true, title: 'Trap: case 1 || 2 is not “1 or 2”', input: '2', tests: ['1'],
    prompt: '<p>This compiles without a warning, but <code>1 || 2</code> is a logical expression whose value is <b>1</b>. So the label is just <code>case 1:</code> and input 2 goes to <code>default</code>. The right way is two labels: <code>case 1: case 2:</code>.</p>',
    code: R`
#include <stdio.h>

int main() {
    int x;
    scanf("%d", &x);
    switch (x) {
        case 1 || 2: printf("wrong: one or two\n"); break;   //> 1 || 2 evaluates to 1, so this is really case 1.
        default: printf("wrong version fell to default\n");
    }
    switch (x) {
        case 1:
        case 2: printf("right: one or two\n"); break;        //> Two labels sharing one body.
        default: printf("right: something else\n");
    }
    return 0;
}` });

  // ------------------------------------------------------------ practice problems
  P({ id: 'sw-calc', group: 'sw:A', title: 'Calculator on the operator character', level: 'easy', input: '12 / 4', tests: ['7 * 6', '5 % 2', '9 / 0', '3 ^ 2'],
    prompt: '<p>Read <code>a op b</code> and evaluate it. Refuse division by zero and unknown operators.</p>',
    idea: '<p>A <code>char</code> is an integer, so it can be switched on. The case labels are <b>character constants</b> like <code>\'+\'</code>. Extra checks (division by zero) go <b>inside</b> the case, as an if, because a case label can’t hold a condition.</p>',
    code: R`
#include <stdio.h>

int main() {
    int a, b;
    char op;
    scanf("%d %c %d", &a, &op, &b);
    switch (op) {
        case '+': printf("%d\n", a + b); break;
        case '-': printf("%d\n", a - b); break;
        case '*': printf("%d\n", a * b); break;
        case '/':
        case '%':                                    //> Both need a non-zero divisor, so they share the check.
            if (b == 0) { printf("cannot divide by zero\n"); break; }   //> A break inside an if still leaves the switch.
            printf("%d\n", op == '/' ? a / b : a % b);
            break;
        default: printf("unknown operator %c\n", op);
    }
    return 0;
}` });

  P({ id: 'sw-grade', group: 'sw:A', title: 'Grade with switch (the marks / 10 trick)', level: 'medium', input: '87', tests: ['100', '73', '64', '41'],
    prompt: '<p>90–100 → A, 80–89 → B, 70–79 → C, 60–69 → D, below 60 → F, using switch.</p>',
    idea: '<p>switch can’t test ranges. Turn each range into <b>one integer</b> first: <code>marks / 10</code> maps 80–89 to 8, 70–79 to 7, and so on. 100 gives 10, so it shares the A body with 9 through fall-through.</p>',
    code: R`
#include <stdio.h>

int main() {
    int marks;
    scanf("%d", &marks);
    switch (marks / 10) {                    //> Integer division squeezes each band of ten into one value.
        case 10:                             //> 100 → 10, which falls into the A case.
        case 9: printf("A\n"); break;
        case 8: printf("B\n"); break;
        case 7: printf("C\n"); break;
        case 6: printf("D\n"); break;
        default: printf("F\n");              //> 0–5 → below 60.
    }
    return 0;
}`,
    traps: ['This only works for bands of exactly 10. For bands like 86–89 (A−), use an else-if ladder.'] });

  P({ id: 'sw-month', group: 'sw:A', title: 'Days in a month (grouped cases + nested if)', level: 'medium', input: '2 2024', tests: ['2 2023', '9 2023', '12 2023', '13 2023'],
    prompt: '<p>Given month and year, print how many days the month has.</p>',
    idea: '<p><b>Stack labels</b> that share an answer, so the seven 31-day months use one body. February needs a leap-year test, which is a range-style condition, so it is an <code>if</code> inside the case.</p>',
    code: R`
#include <stdio.h>

int main() {
    int m, y, days = 0;
    scanf("%d %d", &m, &y);
    switch (m) {
        case 1: case 3: case 5: case 7: case 8: case 10: case 12:
            days = 31; break;                       //> Seven labels, one body.
        case 4: case 6: case 9: case 11:
            days = 30; break;
        case 2:
            if ((y % 4 == 0 && y % 100 != 0) || y % 400 == 0) days = 29;   //> Conditions live inside the case.
            else days = 28;
            break;
        default:
            printf("invalid month\n");
    }
    if (days) printf("%d days\n", days);
    return 0;
}` });

  P({ id: 'sw-vowels', group: 'sw:A', title: 'Count vowels, consonants and others in a word', level: 'easy', input: '8 Hello42!',
    prompt: '<p>Read n characters and count vowels, consonants and other characters.</p>',
    idea: '<p>A switch inside a loop. The ten vowel labels (upper and lower case) all fall into one <code>vowels++</code>. In <code>default</code>, an if separates letters (consonants) from everything else.</p>',
    code: R`
#include <stdio.h>

int main() {
    int n, v = 0, c = 0, o = 0;
    scanf("%d", &n);
    for (int i = 0; i < n; i++) {
        char ch;
        scanf(" %c", &ch);
        switch (ch) {
            case 'a': case 'e': case 'i': case 'o': case 'u':
            case 'A': case 'E': case 'I': case 'O': case 'U':
                v++; break;                                  //> Ten labels share one counter.
            default:
                if ((ch >= 'a' && ch <= 'z') || (ch >= 'A' && ch <= 'Z')) c++;   //> A letter that isn’t a vowel.
                else o++;
        }
    }
    printf("vowels=%d consonants=%d others=%d\n", v, c, o);
    return 0;
}` });

  P({ id: 'sw-roman', group: 'sw:A', title: 'Roman numeral to number', level: 'medium', input: '7 MCMXCIV', tests: ['3 XIV', '4 LVII'], lc: { n: 13, slug: 'roman-to-integer' },
    prompt: '<p>Convert a Roman numeral (given as its length and its letters) to an integer.</p>',
    idea: '<p>switch maps each letter to its value, a classic “lookup table” use. The rule: if a value is <b>smaller than the next one</b> (IV, IX, CM), subtract it, otherwise add it. Read all the letters first, because each one needs to look at its neighbour.</p>',
    code: R`
#include <stdio.h>

int value(char c) {
    switch (c) {                    //> One constant → one value: a perfect switch.
        case 'I': return 1;         //> return also leaves the switch (and the function), so no break is needed.
        case 'V': return 5;
        case 'X': return 10;
        case 'L': return 50;
        case 'C': return 100;
        case 'D': return 500;
        case 'M': return 1000;
        default: return 0;
    }
}

int main() {
    int n, total = 0;
    scanf("%d", &n);
    char s[n];
    for (int i = 0; i < n; i++) scanf(" %c", &s[i]);
    for (int i = 0; i < n; i++) {
        int cur = value(s[i]);
        if (i + 1 < n && cur < value(s[i + 1])) total -= cur;   //> A smaller value before a bigger one: subtract it (the I in IV).
        else total += cur;
    }
    printf("%d\n", total);
    return 0;
}` });

  P({ id: 'sw-menu', group: 'sw:A', title: 'Shape-area menu with a nested switch', level: 'medium', input: '2 1 4', tests: ['1 5', '2 2 3 4', '3'],
    prompt: '<p>Menu: 1 = circle (read r), 2 = a sub-menu (1 = square with side a, 2 = rectangle a b). Print the area.</p>',
    idea: '<p>A switch inside a case of another switch, for two-level menus. Each inner switch needs its <b>own</b> breaks, and the outer case still needs its break after the inner switch ends.</p>',
    code: R`
#include <stdio.h>

int main() {
    int choice, sub;
    double a, b;
    scanf("%d", &choice);
    switch (choice) {
        case 1:
            scanf("%lf", &a);
            printf("circle area = %.2f\n", 3.14159 * a * a);
            break;
        case 2:
            scanf("%d", &sub);
            switch (sub) {                                 //> Inner switch: its breaks only leave this one.
                case 1: scanf("%lf", &a); printf("square area = %.2f\n", a * a); break;
                case 2: scanf("%lf %lf", &a, &b); printf("rectangle area = %.2f\n", a * b); break;
                default: printf("bad sub-choice\n");
            }
            break;                                         //> Leaves the outer switch.
        default:
            printf("bad choice\n");
    }
    return 0;
}` });

  P({ id: 'sw-season', group: 'sw:A', title: 'Month → season (expression in the switch)', level: 'easy', input: '7', tests: ['12', '4', '10'],
    prompt: '<p>Seasons: Dec–Feb winter, Mar–May spring, Jun–Aug summer, Sep–Nov autumn.</p>',
    idea: '<p>The switch value can be <b>any integer expression</b>, not just a variable. <code>(m % 12) / 3</code> sends 12, 1, 2 → 0, then 3–5 → 1, 6–8 → 2, 9–11 → 3. That turns twelve cases into four.</p>',
    code: R`
#include <stdio.h>

int main() {
    int m;
    scanf("%d", &m);
    switch ((m % 12) / 3) {          //> 12 % 12 = 0, so December joins January and February.
        case 0: printf("winter\n"); break;
        case 1: printf("spring\n"); break;
        case 2: printf("summer\n"); break;
        case 3: printf("autumn\n"); break;
    }
    return 0;
}` });
})();
