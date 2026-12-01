// Class sheets: "Basic Introductory Problems" (Intro) + "Operator Related Problems" (Operators).
// sheet / tag = where the question comes from, stars = the sheet's difficulty, expect = the sheet's sample outputs.
(function () {
  const P = CN.add, R = String.raw;

  // ===================================================================== A. output & escape sequences
  P({ id: 'cl-i1', group: 'cb:A', tag: 'Intro 1', sheet: 'Basic Introductory Problems · Q1', stars: 1, title: 'Print “Hello World”', level: 'easy', expect: ['Hello World'],
    prompt: '<p>Print <code>Hello World</code>.</p>',
    idea: '<p>Every C program has the same skeleton: <code>#include</code>, <code>int main()</code>, statements, <code>return 0;</code>. <code>printf</code> prints its text exactly as written, and <code>\\n</code> moves to the next line.</p>',
    code: R`
#include <stdio.h>

int main() {
    printf("Hello World\n");   //> The text between the quotes is printed exactly. {\n} ends the line.
    return 0;
}` });

  P({ id: 'cl-i2', group: 'cb:A', tag: 'Intro 2', sheet: 'Basic Introductory Problems · Q2', stars: 1, title: 'Newline and tab', level: 'easy', expect: ['Hello World.\nThis is my first program. C is fun.'],
    prompt: '<p>Use <code>\\n</code> and <code>\\t</code> to print:</p><pre class="console">Hello World.\nThis is my first program.	C is fun.</pre>',
    idea: '<p><b>Escape sequences</b> are two characters in the source that stand for one special character: <code>\\n</code> = new line, <code>\\t</code> = jump to the next tab stop (usually every 8 columns).</p>',
    code: R`
#include <stdio.h>

int main() {
    printf("Hello World.\n");                          //> {\n}: the next text starts on a new line.
    printf("This is my first program.\tC is fun.\n");  //> {\t}: a tab, which pushes "C is fun." to the next tab stop.
    return 0;
}`,
    traps: ['Writing <code>/n</code> (forward slash) prints the two characters “/n”. Escapes always use the <b>back</b>slash.'] });

  P({ id: 'cl-i3', group: 'cb:A', tag: 'Intro 3', sheet: 'Basic Introductory Problems · Q3', stars: 1, title: 'Printing quotes and a backslash', level: 'easy', expect: ['The question is - "How to write a \\comment/ in C programming language?"'],
    prompt: '<p>Print: <code>The question is - "How to write a \\comment/ in C programming language?"</code></p>',
    idea: '<p>Inside a string, <code>"</code> would end the string and <code>\\</code> starts an escape. To print them literally, escape them: <code>\\"</code> prints <code>"</code> and <code>\\\\</code> prints one <code>\\</code>. (A <code>%</code> in printf is written <code>%%</code>.)</p>',
    code: R`
#include <stdio.h>

int main() {
    printf("The question is - \"How to write a \\comment/ in C programming language?\"\n"); //> {\"} prints a double quote, {\\} prints one backslash.
    return 0;
}`,
    tryit: ['Print <code>100% sure</code> with printf. (Hint: <code>%%</code>.)'] });

  // ===================================================================== B. variables & data types
  P({ id: 'cl-i4', group: 'cb:B', tag: 'Intro 4', sheet: 'Basic Introductory Problems · Q4', stars: 1, title: 'Declare, initialise and print int, float, char', level: 'easy', expect: ['The integer value: 5\nThe floating point value: 3.141593\nThe character value: a'],
    prompt: '<p>Declare an integer, a float and a character, give them values and print them.</p>',
    idea: '<p>Each type has its own format specifier: <code>%d</code> for int, <code>%f</code> for float (6 decimals by default), <code>%c</code> for char. A char literal uses <b>single</b> quotes: <code>\'a\'</code>.</p>',
    code: R`
#include <stdio.h>

int main() {
    int i = 5;                //> A whole number.
    float f = 3.141593;       //> A number with a fractional part (about 7 significant digits).
    char c = 'a';             //> One character, in single quotes.
    printf("The integer value: %d\n", i);
    printf("The floating point value: %f\n", f);   //> {%f} prints 6 digits after the point.
    printf("The character value: %c\n", c);
    return 0;
}` });

  P({ id: 'cl-i5', group: 'cb:B', tag: 'Intro 5', sheet: 'Basic Introductory Problems · Q5', stars: 1, title: 'Four ways to declare variables', level: 'easy',
    prompt: '<p>(a) declare a variable uninitialised, (b) declare and initialise in one statement, (c) several variables with different values in one statement, (d) several variables with the same value in one statement.</p>',
    idea: '<p>(d) uses <b>chained assignment</b>: <code>x = y = z = 7</code> works right to left (z gets 7, then y gets z, then x gets y). An uninitialised local variable holds <b>garbage</b>, so give it a value before you read it.</p>',
    code: R`
#include <stdio.h>

int main() {
    int a;                    //> (a) Uninitialised: its value is garbage until assigned.
    int b = 10;               //> (b) Declared and initialised together.
    int c = 1, d = 2, e = 3;  //> (c) Several variables, different values.
    int x, y, z;
    x = y = z = 7;            //> (d) Chained assignment, evaluated right to left.
    a = 99;                   //> Now a has a real value and can be printed.
    printf("a=%d b=%d c=%d d=%d e=%d x=%d y=%d z=%d\n", a, b, c, d, e, x, y, z);
    return 0;
}`,
    traps: ['<code>int x = y = z = 7;</code> does not compile when y and z are not declared yet. Declare first, then chain.'] });

  P({ id: 'cl-i9', group: 'cb:B', tag: 'Intro 9', sheet: 'Basic Introductory Problems · Q9', stars: 1, title: 'double and bool', level: 'easy', expect: ['The double value: 3.140000e+00\nThe boolean value: 1'],
    prompt: '<p>Declare a double and a boolean, give them values and print them.</p>',
    idea: '<p><code>bool</code> needs <code>&lt;stdbool.h&gt;</code> in C. A bool is stored as 1 (true) or 0 (false), so print it with <code>%d</code>. <code>%e</code> prints a double in scientific notation: <code>3.140000e+00</code> means 3.14 × 10⁰.</p>',
    code: R`
#include <stdio.h>
#include <stdbool.h>

int main() {
    double d = 3.14;
    bool flag = true;                            //> true is stored as 1.
    printf("The double value: %e\n", d);         //> {%e}: mantissa e exponent.
    printf("The boolean value: %d\n", flag);     //> There is no %b in C: print a bool with %d.
    return 0;
}` });

  P({ id: 'cl-i10', group: 'cb:B', tag: 'Intro 10', sheet: 'Basic Introductory Problems · Q10', stars: 2, title: 'long, long long, long double, short', level: 'medium', noTrace: true,
    staticOut: 'The long int value: 2147483647\nThe long long int value: 9223372036854775807\nThe long double value: 1.1E+4932\nThe short int value: 32767\n',
    prompt: '<p>Declare a long int, a long long int, a long double and a short int, give them their largest values and print them.</p>',
    idea: '<p>Each type has its own <b>length modifier</b> in printf: <code>%ld</code> long, <code>%lld</code> long long, <code>%Lf/%Le/%LG</code> long double, <code>%hd</code> short. The limits come from <code>&lt;limits.h&gt;</code> and <code>&lt;float.h&gt;</code>.</p>',
    code: R`
#include <stdio.h>
#include <limits.h>

int main() {
    long int li = 2147483647;              //> Fits in a 4-byte long (Windows). On Linux/Mac long is 8 bytes and LONG_MAX is much bigger.
    long long int lli = LLONG_MAX;         //> 2⁶³ − 1 = 9223372036854775807.
    long double ld = 1.1e4932L;            //> The L suffix makes the literal a long double.
    short int si = SHRT_MAX;               //> 2¹⁵ − 1 = 32767.
    printf("The long int value: %ld\n", li);
    printf("The long long int value: %lld\n", lli);
    printf("The long double value: %.1LE\n", ld);  //> {L} = long double, {E} = capital-E scientific notation.
    printf("The short int value: %hd\n", si);      //> {h} = short.
    return 0;
}`,
    sheetNote: 'The sheet’s second sample (the minimum values) works the same way with <code>LONG_MIN</code>, <code>LLONG_MIN</code>, <code>SHRT_MIN</code>. Its “-2,147,483,648” with commas cannot come from printf, which never prints thousands separators.' });

  P({ id: 'cl-i11', group: 'cb:B', tag: 'Intro 11', sheet: 'Basic Introductory Problems · Q11', stars: 2, title: 'unsigned types', level: 'medium', noTrace: true,
    staticOut: 'The unsigned int value: 4294967295\nThe unsigned long int value: 4294967295\nThe unsigned long long int value: 18446744073709551615\nThe unsigned short int value: 65535\n',
    prompt: '<p>Declare unsigned int, unsigned long int, unsigned long long int and unsigned short int with their largest values and print them.</p>',
    idea: '<p><b>Unsigned</b> types have no sign bit, so they hold 0 … 2ᵇ−1 instead of −2ᵇ⁻¹ … 2ᵇ⁻¹−1. Print them with <code>%u</code>, <code>%lu</code>, <code>%llu</code>, <code>%hu</code>. A neat trick: assigning −1 to an unsigned variable gives its maximum value (it wraps around).</p>',
    code: R`
#include <stdio.h>
#include <limits.h>

int main() {
    unsigned int ui = UINT_MAX;               //> 2³² − 1.
    unsigned long int ul = 4294967295UL;
    unsigned long long int ull = ULLONG_MAX;  //> 2⁶⁴ − 1.
    unsigned short int us = USHRT_MAX;        //> 2¹⁶ − 1 = 65535.
    printf("The unsigned int value: %u\n", ui);
    printf("The unsigned long int value: %lu\n", ul);
    printf("The unsigned long long int value: %llu\n", ull);
    printf("The unsigned short int value: %hu\n", us);
    return 0;
}`,
    tryit: ['<code>unsigned int u = 0; u = u - 1;</code> What is printed? (It wraps around to 4294967295.)'] });

  // ===================================================================== C. input with scanf
  P({ id: 'cl-i6', group: 'cb:C', tag: 'Intro 6', sheet: 'Basic Introductory Problems · Q6', stars: 1, title: 'Read your age', level: 'easy', input: '20', tests: ['21'], expect: ['My age is: 20', 'My age is: 21'],
    prompt: '<p>Read your age and print it.</p>',
    idea: '<p><code>scanf("%d", &amp;age)</code>: the format says what to read, and <code>&amp;age</code> says <b>where</b> to store it (the variable’s address).</p>',
    code: R`
#include <stdio.h>

int main() {
    int age;
    scanf("%d", &age);              //> Without the {&}, scanf would get the (garbage) value instead of the address, and crash.
    printf("My age is: %d\n", age);
    return 0;
}` });

  P({ id: 'cl-i7', group: 'cb:C', tag: 'Intro 7', sheet: 'Basic Introductory Problems · Q7', stars: 1, title: 'Read an int, a float and a char', level: 'easy', input: '5 3.141593 A', tests: ['100 1.618 z'], expect: [null, 'The integer value: 100\nThe floating point value: 1.618000\nThe character value: z'],
    prompt: '<p>Read an integer, a float and a character, then print them.</p>',
    idea: '<p>Put a <b>space before <code>%c</code></b>: <code>" %c"</code>. <code>%d</code> and <code>%f</code> skip leading whitespace automatically, but <code>%c</code> does not, so without the space it would read the space or newline left over after the number.</p>',
    code: R`
#include <stdio.h>

int main() {
    int i;
    float f;
    char c;
    scanf("%d %f %c", &i, &f, &c);     //> The space before {%c} skips any whitespace left over from the previous input.
    printf("The integer value: %d\n", i);
    printf("The floating point value: %f\n", f);
    printf("The character value: %c\n", c);
    return 0;
}`,
    sheetNote: 'The sheet’s first sample reads <code>A</code> but prints <code>a</code>. A program that simply prints what it read shows <code>A</code>. To print lowercase you would need <code>tolower(c)</code> or <code>c + 32</code>.' });

  P({ id: 'cl-i8', group: 'cb:C', tag: 'Intro 8', sheet: 'Basic Introductory Problems · Q8', stars: 2, title: 'Read three numbers but keep only the first and last', level: 'medium', input: '20 50 100', tests: ['33 75 22'], expect: ['First Value = 20, Last Value = 100', 'First Value = 33, Last Value = 22'],
    prompt: '<p>Read three integers but store only the first and the last.</p>',
    idea: '<p>The <b>assignment-suppression</b> flag: <code>%*d</code> tells scanf to read an integer and <b>throw it away</b>. It needs no matching variable.</p>',
    code: R`
#include <stdio.h>

int main() {
    int first, last;
    scanf("%d %*d %d", &first, &last);   //> {%*d} reads the middle number and discards it, so only two addresses are passed.
    printf("First Value = %d, Last Value = %d\n", first, last);
    return 0;
}` });

  // ===================================================================== D. constants & scope
  P({ id: 'cl-i12', group: 'cb:D', tag: 'Intro 12', sheet: 'Basic Introductory Problems · Q12', stars: 2, title: 'Constants with const', level: 'easy', expect: ['The value of pi: 3.14\nThe value of golden ratio: 1.62'],
    prompt: '<p>Define constants with <code>const</code> and print them with 2 decimals.</p>',
    idea: '<p><code>const</code> makes a variable <b>read-only</b>: any later assignment is a compile error. It has a type and a scope, unlike <code>#define</code>.</p>',
    code: R`
#include <stdio.h>

int main() {
    const float PI = 3.14159;           //> Read-only: {PI = 3;} would not compile.
    const float GOLDEN = 1.61803;
    printf("The value of pi: %.2f\n", PI);             //> {%.2f} rounds to 2 decimals.
    printf("The value of golden ratio: %.2f\n", GOLDEN);
    return 0;
}` });

  P({ id: 'cl-i13', group: 'cb:D', tag: 'Intro 13', sheet: 'Basic Introductory Problems · Q13', stars: 2, title: 'Constants with #define', level: 'easy', expect: ['The value of HEIGHT: 200\nThe value of PI: 3.14'],
    prompt: '<p>Define constants with <code>#define</code> and print them.</p>',
    idea: '<p><code>#define NAME value</code> is <b>text replacement</b> done by the preprocessor before compiling: every <code>HEIGHT</code> in the code becomes <code>200</code>. There is no <code>=</code> and no <code>;</code>.</p>',
    code: R`
#include <stdio.h>
#define HEIGHT 200
#define PI 3.14

int main() {
    printf("The value of HEIGHT: %d\n", HEIGHT);   //> The compiler sees {printf("…", 200)}.
    printf("The value of PI: %.2f\n", PI);
    return 0;
}`,
    traps: ['<code>#define PI = 3.14;</code> replaces PI with <code>= 3.14;</code>, which breaks every line that uses PI.'] });

  P({ id: 'cl-i14', group: 'cb:D', tag: 'Intro 14', sheet: 'Basic Introductory Problems · Q14', stars: 2, title: 'Global vs local variable with the same name', level: 'medium', expect: ['A. Global: 10\nB. Local: 20\nC. Global: 10'],
    prompt: '<p>A global and a local variable share a name. Print (A) the value before the local is declared, (B) after it is declared, (C) the global explicitly.</p>',
    idea: '<p>A local variable <b>shadows</b> a global with the same name from the point where it is declared until the end of its block. To reach the global again: read it from a function that has no local copy (below), or in C use <code>{ extern int x; … }</code> inside an inner block, or in C++ write <code>::x</code>.</p>',
    code: R`
#include <stdio.h>

int x = 10;                         //> Global: visible in every function below.

int globalX() {
    return x;                       //> No local x here, so this is the global.
}

int main() {
    printf("A. Global: %d\n", x);   //> The local x does not exist yet, so this is the global.
    int x = 20;                     //> From here on, {x} in main means the local one (it shadows the global).
    printf("B. Local: %d\n", x);
    printf("C. Global: %d\n", globalX());
    return 0;
}` });

  // ===================================================================== E. printf formatting & sizeof
  P({ id: 'cl-i15', group: 'cb:E', tag: 'Intro 15', sheet: 'Basic Introductory Problems · Q15', stars: 2, title: 'Formatting a float with printf', level: 'medium', input: '123.098', expect: ['(a) Val: 123.098000\n(b) Val:123.098000\n(c) Val:123.10\n(d) Val:123\n(e) Val: 1.230980e+02'],
    prompt: '<p>Read a float and print it (a) right-justified in 10 columns, (b) in 2 columns, (c) with 2 decimals, (d) rounded to an integer without casting, (e) in scientific notation.</p>',
    idea: '<p>The pieces of a specifier are <code>%[width].[precision]f</code>. The <b>width</b> is the minimum number of columns: if the number is shorter, spaces are added on the left, and if it is longer (case b) the width is ignored, never cut. <b>Precision</b> is the number of digits after the point, and <code>%.0f</code> rounds to an integer without any cast.</p>',
    formula: [['specifier', 'meaning', 'result'], ['%10f', 'at least 10 columns', '123.098000'], ['%2f', 'width too small → ignored', '123.098000'], ['%.2f', '2 decimals (rounded)', '123.10'], ['%.0f', '0 decimals (rounded)', '123'], ['%e', 'scientific', '1.230980e+02']],
    code: R`
#include <stdio.h>

int main() {
    float x;
    scanf("%f", &x);
    printf("(a) Val: %10f\n", x);   //> Width 10. "123.098000" is already 10 characters, so no padding is visible. Try {%15f}.
    printf("(b) Val:%2f\n", x);    //> Width 2 is smaller than the number, so it is simply ignored.
    printf("(c) Val:%.2f\n", x);   //> Round to 2 digits after the point.
    printf("(d) Val:%.0f\n", x);   //> Round to a whole number, no cast needed.
    printf("(e) Val: %e\n", x);     //> 1.230980 × 10².
    return 0;
}`,
    tryit: ['Left-justify with a minus sign: <code>%-15f|</code>.'] });

  P({ id: 'cl-o15', group: 'cb:E', tag: 'Operators 15', sheet: 'Operator Related Problems · Q15', stars: 2, title: 'Size of int, float, double, char', level: 'easy', expect: ['Size of int in byte(s) = 4\nSize of float in byte(s) = 4\nSize of double in byte(s) = 8\nSize of char in byte(s) = 1'],
    prompt: '<p>Print the size of each basic type on this system.</p>',
    idea: '<p><code>sizeof</code> is an <b>operator</b> (not a function) that gives a size in bytes. It returns a <code>size_t</code>, so the exact specifier is <code>%zu</code>. Casting it to int and printing with <code>%d</code> also works.</p>',
    code: R`
#include <stdio.h>

int main() {
    printf("Size of int in byte(s) = %d\n", (int)sizeof(int));       //> {sizeof(type)} is worked out at compile time.
    printf("Size of float in byte(s) = %d\n", (int)sizeof(float));
    printf("Size of double in byte(s) = %d\n", (int)sizeof(double));
    printf("Size of char in byte(s) = %d\n", (int)sizeof(char));     //> char is always exactly 1 byte.
    return 0;
}` });

  // ===================================================================== F. arithmetic, division, modulo, precedence
  P({ id: 'cl-o1', group: 'cb:F', tag: 'Operators 1', sheet: 'Operator Related Problems · Q1', stars: 1, title: 'Add, subtract, multiply, divide (quotient and remainder)', level: 'easy', input: '5 10', tests: ['-14 3', '14 -3', '-14 -3'], expect: ['Addition: 15\nSubtraction: -5\nMultiplication: 50\nQuotient: 0\nReminder: 5'],
    prompt: '<p>Read X and Y and print X+Y, X−Y, X×Y, the quotient X/Y and the remainder X%Y.</p>',
    idea: '<p>For ints, <code>/</code> gives the <b>quotient</b> (the fraction is dropped, rounding <b>towards zero</b>) and <code>%</code> gives the <b>remainder</b>. They always satisfy <code>X == (X/Y)*Y + X%Y</code>. That means the remainder takes the <b>sign of X</b>: −14 % 3 = −2, 14 % −3 = 2, −14 % −3 = −2 (the cases shown on the sheet).</p>',
    code: R`
#include <stdio.h>

int main() {
    int x, y;
    scanf("%d %d", &x, &y);
    printf("Addition: %d\n", x + y);
    printf("Subtraction: %d\n", x - y);
    printf("Multiplication: %d\n", x * y);
    printf("Quotient: %d\n", x / y);        //> Integer division drops the fraction: 5 / 10 = 0.
    printf("Reminder: %d\n", x % y);        //> The remainder has the sign of x.
    return 0;
}`,
    sheetNote: 'The sheet’s second sample (<code>-5 10.5</code>) mixes a float with <code>%</code>, which C does not allow (<code>%</code> needs integers). Its “Reminder: -48” is not a real result. With integers, −5 % 10 = −5. For floats, use <code>fmod(x, y)</code> from math.h.' });

  P({ id: 'cl-o9', group: 'cb:F', tag: 'Operators 9', sheet: 'Operator Related Problems · Q9', stars: 1, title: 'Operator precedence', level: 'easy', input: '9 12 3',
    prompt: '<p>Evaluate X = a − b / 3 + c * 2 − 1, Y = a − ( b / ( 3 + c ) * 2) − 1, Z = a − ( ( b / 3) + c * 2) − 1.</p>',
    idea: '<p><b>* / % before + −</b>, then left to right among operators of the same level. Brackets override everything. Work it out by hand first: X = 9 − 4 + 6 − 1 = 10. Y = 9 − (12/6·2) − 1 = 9 − 4 − 1 = 4. Z = 9 − (4 + 6) − 1 = −2.</p>',
    code: R`
#include <stdio.h>

int main() {
    int a, b, c;
    scanf("%d %d %d", &a, &b, &c);
    int X = a - b / 3 + c * 2 - 1;          //> b/3 and c*2 first, then left to right: 9 − 4 + 6 − 1.
    int Y = a - (b / (3 + c) * 2) - 1;      //> Innermost bracket first: 3 + c = 6, then 12/6 = 2, then 2*2 = 4.
    int Z = a - ((b / 3) + c * 2) - 1;      //> (4 + 6) = 10, then 9 − 10 − 1.
    printf("X = %d\nY = %d\nZ = %d\n", X, Y, Z);
    return 0;
}`,
    sheetNote: 'The sheet prints <b>Z = −1</b>, but 9 − ((12 / 3) + 3 × 2) − 1 = 9 − 10 − 1 = <b>−2</b>. Run it and check the Trace table.' });

  P({ id: 'cl-o2', group: 'cb:F', tag: 'Operators 2', sheet: 'Operator Related Problems · Q2', stars: 1, title: 'Circumference of a circle', level: 'easy', input: '5', tests: ['10.5'], expect: ['Area: 31.4', 'Area: 65.94'],
    prompt: '<p>Compute 2πr for radius r (the sheet calls it “Area” and uses π = 3.14).</p>',
    idea: '<p>Read r as a float. <code>%g</code> prints a number in its shortest natural form (31.4 instead of 31.400000), which matches the sheet’s output.</p>',
    code: R`
#include <stdio.h>

int main() {
    float r;
    scanf("%f", &r);
    float c = 2 * 3.14 * r;          //> The sheet’s formula with π ≈ 3.14.
    printf("Area: %g\n", c);         //> {%g} drops trailing zeros.
    return 0;
}`,
    sheetNote: '2πr is the <b>circumference</b>. The area of a circle is πr².' });

  // ===================================================================== G. increment / compound assignment
  P({ id: 'cl-o4', group: 'cb:G', tag: 'Operators 4', sheet: 'Operator Related Problems · Q4', stars: 2, title: 'x++, ++x, x--, --x inside printf', level: 'medium', input: '5', tests: ['-5'], expect: ['X++ : 5\n++X : 6\nX-- : 5\n--X : 4', 'X++ : -5\n++X : -4\nX-- : -5\n--X : -6'],
    prompt: '<p>Show what x++, ++x, x−− and −−x give inside printf.</p>',
    idea: '<p><b>Postfix</b> (<code>x++</code>) gives the <b>old</b> value and then changes x. <b>Prefix</b> (<code>++x</code>) changes x first and gives the <b>new</b> value. The sheet’s sample starts each line from the original value, so reset <code>t</code> before each one. Never use two of them on the same variable in one printf: the order in which arguments are evaluated is unspecified.</p>',
    code: R`
#include <stdio.h>

int main() {
    int x, t;
    scanf("%d", &x);
    t = x; printf("X++ : %d\n", t++);   //> Prints the old value 5 (t becomes 6 afterwards).
    t = x; printf("++X : %d\n", ++t);   //> t becomes 6 first, then 6 is printed.
    t = x; printf("X-- : %d\n", t--);   //> Old value 5.
    t = x; printf("--X : %d\n", --t);   //> New value 4.
    return 0;
}`,
    traps: ['<code>printf("%d %d", x++, ++x);</code> is undefined behaviour: different compilers print different things.'] });

  P({ id: 'cl-o5', group: 'cb:G', tag: 'Operators 5', sheet: 'Operator Related Problems · Q5', stars: 1, title: 'X += Y and X -= Y', level: 'easy', input: '5 10', tests: ['-5 5'], expect: ['Incremented Value: 15\nDecremented Value: -5', 'Incremented Value: 0\nDecremented Value: -10'],
    prompt: '<p>Increment and decrement X by Y with <code>+=</code> and <code>−=</code>.</p>',
    idea: '<p><code>x += y</code> is short for <code>x = x + y</code>. Each result in the sample starts from the original X, so work on copies.</p>',
    code: R`
#include <stdio.h>

int main() {
    int x, y;
    scanf("%d %d", &x, &y);
    int inc = x, dec = x;
    inc += y;                 //> inc = inc + y
    dec -= y;                 //> dec = dec − y
    printf("Incremented Value: %d\n", inc);
    printf("Decremented Value: %d\n", dec);
    return 0;
}` });

  P({ id: 'cl-o6', group: 'cb:G', tag: 'Operators 6', sheet: 'Operator Related Problems · Q6', stars: 1, title: 'X *= Y and X /= Y', level: 'easy', input: '56 10', tests: ['-56 -10'], expect: ['Multiplication: 560\nDivision: 5', 'Multiplication: 560\nDivision: 5'],
    prompt: '<p>Multiply and divide X by Y with <code>*=</code> and <code>/=</code>.</p>',
    idea: '<p><code>/=</code> on ints is integer division (56 / 10 = 5). A negative divided by a negative is positive.</p>',
    code: R`
#include <stdio.h>

int main() {
    int x, y;
    scanf("%d %d", &x, &y);
    int m = x, d = x;
    m *= y;                   //> m = m × y
    d /= y;                   //> d = d / y (the fraction is dropped)
    printf("Multiplication: %d\n", m);
    printf("Division: %d\n", d);
    return 0;
}` });

  // ===================================================================== H. type conversion & rounding
  P({ id: 'cl-o7', group: 'cb:H', tag: 'Operators 7', sheet: 'Operator Related Problems · Q7', stars: 2, title: 'int ↔ float: assignment vs casting', level: 'medium', input: '-150 123.125',
    prompt: '<p>Convert float→int and int→float, once by assignment and once with a type cast.</p>',
    idea: '<p><b>Implicit</b> conversion happens when you assign a value to a variable of another type. A <b>cast</b> <code>(type)expr</code> does it explicitly inside an expression. float → int <b>truncates</b> (drops the fraction, towards zero): 123.125 → 123, −7.9 → −7.</p>',
    code: R`
#include <stdio.h>

int main() {
    int i;
    float f;
    scanf("%d %f", &i, &f);
    int fromFloat = f;                 //> Implicit conversion: the fraction is cut off.
    float fromInt = i;                 //> Implicit conversion: −150 becomes −150.0.
    printf("Assignment: %f assigned to an int produces %d\n", f, fromFloat);
    printf("Assignment: %d assigned to a float produces %f\n", i, fromInt);
    printf("Type Casting: (float) %d produces %f\n", i, (float)i);   //> Explicit cast inside an expression.
    printf("Type Casting: (int) %.3f produces %d\n", f, (int)f);
    return 0;
}`,
    sheetNote: 'The sheet’s last line says <code>(int) 123.125 produces -123</code>. Casting does not change the sign: the result is <b>123</b>.' });

  P({ id: 'cl-o14', group: 'cb:H', tag: 'Operators 14', sheet: 'Operator Related Problems · Q14', stars: 2, title: 'ceil, floor, absolute value', level: 'medium', input: '10.6', tests: ['-77.9'], expect: ['A = 11, B = 10, C = 10.6'],
    prompt: '<p>For a float X print A = X rounded <b>up</b>, B = X rounded <b>down</b>, C = |X|.</p>',
    idea: '<p><code>ceil</code> goes up towards +∞, <code>floor</code> goes down towards −∞, and <code>fabs</code> is the absolute value of a double (<code>abs</code> is for ints). For negative numbers “up” means towards zero: ceil(−77.9) = −77, floor(−77.9) = −78.</p>',
    code: R`
#include <stdio.h>
#include <math.h>

int main() {
    double x;
    scanf("%lf", &x);
    printf("A = %.0f, B = %.0f, C = %g\n", ceil(x), floor(x), fabs(x)); //> {ceil}/{floor} return doubles, so print them with %.0f.
    return 0;
}`,
    sheetNote: 'For −77.9 the sheet prints A = 78, B = 77, which has the signs wrong. The correct values are A = ceil(−77.9) = <b>−77</b> and B = floor(−77.9) = <b>−78</b>.' });

  // ===================================================================== I. formulas
  P({ id: 'cl-o3', group: 'cb:I', tag: 'Operators 3', sheet: 'Operator Related Problems · Q3', stars: 1, title: 'Evaluate a formula without math.h', level: 'easy', input: '5 10.5', tests: ['100 -250'], expect: ['X = 2.315475', 'X = -12.766287'],
    prompt: '<p>X = (3.31·a² + 2.01·b³) / (7.16·b² + 2.01·a³), without <code>pow()</code>.</p>',
    idea: '<p>Powers become repeated multiplication: a² = <code>a*a</code>, b³ = <code>b*b*b</code>. Brackets around the numerator and the denominator make sure the whole top is divided by the whole bottom.</p>',
    code: R`
#include <stdio.h>

int main() {
    double a, b;
    scanf("%lf %lf", &a, &b);
    double top = 3.31 * a * a + 2.01 * b * b * b;      //> 3.31a² + 2.01b³
    double bottom = 7.16 * b * b + 2.01 * a * a * a;   //> 7.16b² + 2.01a³
    printf("X = %f\n", top / bottom);
    return 0;
}`,
    traps: ['<code>3.31*a*a + 2.01*b*b*b / 7.16*b*b + …</code> without brackets divides only the last term.'] });

  P({ id: 'cl-o12', group: 'cb:I', tag: 'Operators 12', sheet: 'Operator Related Problems · Q12', stars: 3, title: 'Roots of a quadratic equation', level: 'medium', input: '2 4 -16', tests: ['1 2 3', '1 2 1'], expect: ['2.00 -4.00', 'Imaginary'],
    prompt: '<p>Solve ax² + bx + c = 0 with root = (−b ± √(b² − 4ac)) / 2a.</p>',
    idea: '<p>Compute the <b>discriminant</b> d = b² − 4ac first. If d &lt; 0, the square root of a negative number is not real, so print “Imaginary”. Divide by <code>(2 * a)</code> <b>in brackets</b>.</p>',
    code: R`
#include <stdio.h>
#include <math.h>

int main() {
    double a, b, c;
    scanf("%lf %lf %lf", &a, &b, &c);
    double d = b * b - 4 * a * c;            //> The discriminant decides the case.
    if (d < 0) {
        printf("Imaginary\n");
    } else {
        double r1 = (-b + sqrt(d)) / (2 * a);
        double r2 = (-b - sqrt(d)) / (2 * a);
        printf("%.2f %.2f\n", r1, r2);
    }
    return 0;
}` });

  P({ id: 'cl-o13', group: 'cb:I', tag: 'Operators 13', sheet: 'Operator Related Problems · Q13', stars: 3, title: 'Evaluate 2cos²x − √3·sin x + sin(x/2)', level: 'medium', input: '30', tests: ['120', '180'],
    prompt: '<p>Evaluate 2cos²x − √3 sin x + sin(x/2) for 1 ≤ x ≤ 180 degrees.</p>',
    idea: '<p>C’s <code>sin</code>/<code>cos</code> work in <b>radians</b>, so convert first: <code>rad = x × π / 180</code>. cos²x means <code>cos(rad) * cos(rad)</code>, the square of the cosine, not cos(x²).</p>',
    code: R`
#include <stdio.h>
#include <math.h>

int main() {
    double x;
    scanf("%lf", &x);
    double r = x * M_PI / 180;                    //> Degrees → radians. M_PI is π from math.h.
    double v = 2 * cos(r) * cos(r) - sqrt(3) * sin(r) + sin(r / 2);
    printf("%f\n", v);
    return 0;
}`,
    sheetNote: 'The sheet’s sample outputs (1.810066, 0.778151, 3.954243) cannot be produced by this formula, whether x is read in degrees or in radians. For example, at x = 180°: 2·1 − 0 + sin 90° = <b>3</b>. Trust the formula, and check by hand at 180.' });

  // ===================================================================== J. relational & logical
  P({ id: 'cl-o8', group: 'cb:J', tag: 'Operators 8', sheet: 'Operator Related Problems · Q8', stars: 2, title: 'Maximum with the conditional operator ?:', level: 'easy', input: '20 100', tests: ['50 -20'], expect: ['Max: 100', 'Max: 50'],
    prompt: '<p>Print the larger of two numbers using <code>?:</code>.</p>',
    idea: '<p><code>cond ? a : b</code> is an expression that <b>gives a value</b>: a if cond is true, otherwise b. It fits wherever a value is expected, even inside printf.</p>',
    code: R`
#include <stdio.h>

int main() {
    int x, y;
    scanf("%d %d", &x, &y);
    printf("Max: %d\n", x > y ? x : y);    //> If x > y, the value is x, otherwise y.
    return 0;
}` });

  P({ id: 'cl-o10', group: 'cb:J', tag: 'Operators 10', sheet: 'Operator Related Problems · Q10', stars: 2, title: 'True (1) or false (0): (a+b) ≤ 80, !(a+c), a != 0', level: 'easy', input: '10 -10 0', expect: ['a) 1\nb) 0\nc) 1'],
    prompt: '<p>Print 1/0 for: a) (a + b) ≤ 80, b) !(a + c), c) a ≠ 0.</p>',
    idea: '<p>In C every relational or logical expression <b>is</b> an int: 1 for true, 0 for false, so you can print it directly with <code>%d</code>. <code>!x</code> is 1 only when x is 0.</p>',
    code: R`
#include <stdio.h>

int main() {
    int a, b, c;
    scanf("%d %d %d", &a, &b, &c);
    printf("a) %d\n", (a + b) <= 80);   //> 0 ≤ 80 → 1
    printf("b) %d\n", !(a + c));        //> !(10) → 0, because any non-zero value is true and ! flips it.
    printf("c) %d\n", a != 0);          //> 10 ≠ 0 → 1
    return 0;
}` });

  P({ id: 'cl-o11', group: 'cb:J', tag: 'Operators 11', sheet: 'Operator Related Problems · Q11', stars: 3, title: 'Combining && and ||', level: 'medium', input: '10 -10 0',
    prompt: '<p>Print 1/0 for: 1) (a + b) ≤ 80 &amp;&amp; b ≥ 0, 2) (a − b) == 0 || c != 0, 3) a != b || (b &lt; a) &amp;&amp; c &gt; 0.</p>',
    idea: '<p><code>&amp;&amp;</code> binds <b>tighter</b> than <code>||</code>, so (3) means <code>a != b || ((b &lt; a) &amp;&amp; c &gt; 0)</code>. And because of short-circuiting, once <code>a != b</code> is true the rest is not even evaluated.</p>',
    code: R`
#include <stdio.h>

int main() {
    int a, b, c;
    scanf("%d %d %d", &a, &b, &c);
    printf("1) %d\n", (a + b) <= 80 && b >= 0);     //> 1 && 0 → 0
    printf("2) %d\n", (a - b) == 0 || c != 0);      //> 20 == 0 is 0, c != 0 is 0 → 0
    printf("3) %d\n", a != b || (b < a) && c > 0);  //> a != b is already 1, so || stops → 1
    return 0;
}`,
    sheetNote: 'The sheet says 2) is <b>1</b>, but with a = 10, b = −10, c = 0 both parts are false: (10 − (−10)) == 0 is false and 0 != 0 is false, so the answer is <b>0</b>. The sheet probably meant <code>!c</code> (which is 1 when c = 0).' });

  // ===================================================================== K. more practice
  P({ id: 'cl-x-seconds', group: 'cb:K', title: 'Seconds → hours, minutes, seconds', level: 'easy', input: '7384', tests: ['59', '86399'],
    prompt: '<p>Convert a number of seconds into h:m:s.</p>',
    idea: '<p>Unit conversion with <code>/</code> and <code>%</code>: <code>/ 3600</code> gives whole hours, <code>% 3600</code> is what is left over, and so on. This “divide, then keep the remainder” idea is used for digits, weeks, money and more.</p>',
    code: R`
#include <stdio.h>

int main() {
    int t;
    scanf("%d", &t);
    int h = t / 3600;               //> Whole hours.
    int m = (t % 3600) / 60;        //> The leftover seconds, turned into whole minutes.
    int s = t % 60;                 //> The leftover seconds.
    printf("%02d:%02d:%02d\n", h, m, s);   //> {%02d}: at least 2 digits, padded with 0.
    return 0;
}` });

  P({ id: 'cl-x-digits3', group: 'cb:K', title: 'Sum and reverse of a 3-digit number (no loop)', level: 'easy', input: '472', tests: ['905'],
    prompt: '<p>For a 3-digit number print the sum of its digits and the number reversed.</p>',
    idea: '<p>Pull out each digit with <code>/</code> and <code>%</code>: hundreds = n / 100, tens = n / 10 % 10, units = n % 10. Then rebuild the number in any order.</p>',
    code: R`
#include <stdio.h>

int main() {
    int n;
    scanf("%d", &n);
    int h = n / 100;            //> 472 / 100 = 4
    int t = n / 10 % 10;        //> 47 % 10 = 7
    int u = n % 10;             //> 2
    printf("sum = %d\n", h + t + u);
    printf("reverse = %d\n", u * 100 + t * 10 + h);
    return 0;
}` });

  P({ id: 'cl-x-temp', group: 'cb:K', title: 'Celsius ↔ Fahrenheit', level: 'easy', input: '37',
    prompt: '<p>Convert Celsius to Fahrenheit and back.</p>',
    idea: '<p>F = C × 9/5 + 32. Watch out for <b>integer division</b>: <code>9/5</code> is 1. Write <code>9.0/5</code> or <code>1.8</code>.</p>',
    code: R`
#include <stdio.h>

int main() {
    double c;
    scanf("%lf", &c);
    double f = c * 9.0 / 5 + 32;          //> 9.0 makes the division a double division.
    printf("%.2f C = %.2f F\n", c, f);
    printf("back: %.2f C\n", (f - 32) * 5 / 9);
    printf("wrong: %d\n", (int)c * (9 / 5) + 32);  //> 9 / 5 == 1, so this gives 69 instead of 98.6.
    return 0;
}` });

  P({ id: 'cl-x-ascii', group: 'cb:K', title: 'ASCII codes and character arithmetic', level: 'easy', input: 'g',
    prompt: '<p>Read a character and print its ASCII code, the next character and its uppercase form.</p>',
    idea: '<p>A <code>char</code> is a small integer. <code>%c</code> shows it as a character and <code>%d</code> as its code. Lowercase and uppercase letters are exactly 32 apart (\'a\' = 97, \'A\' = 65).</p>',
    code: R`
#include <stdio.h>

int main() {
    char ch;
    scanf(" %c", &ch);
    printf("code of %c = %d\n", ch, ch);   //> Same value, two formats.
    printf("next = %c\n", ch + 1);         //> 'g' + 1 = 'h'
    printf("upper = %c\n", ch - 32);       //> 'g' − 32 = 'G' (only for lowercase letters).
    return 0;
}` });

  P({ id: 'cl-x-heron', group: 'cb:K', title: 'Area of a triangle (Heron’s formula)', level: 'easy', input: '3 4 5',
    prompt: '<p>Given three sides, print the area.</p>',
    idea: '<p>s = (a + b + c) / 2, area = √(s(s−a)(s−b)(s−c)). Use doubles throughout, because s is often fractional.</p>',
    code: R`
#include <stdio.h>
#include <math.h>

int main() {
    double a, b, c;
    scanf("%lf %lf %lf", &a, &b, &c);
    double s = (a + b + c) / 2;                       //> Half the perimeter.
    double area = sqrt(s * (s - a) * (s - b) * (s - c));
    printf("area = %.2f\n", area);
    return 0;
}` });

  P({ id: 'cl-x-interest', group: 'cb:K', title: 'Simple and compound interest', level: 'easy', input: '10000 5 3',
    prompt: '<p>Principal P, rate R% per year, T years: print the simple and the compound interest.</p>',
    idea: '<p>Simple interest = P·R·T/100. Compound amount = P(1 + R/100)ᵀ, so compound interest = amount − P. <code>pow</code> from math.h does the power.</p>',
    code: R`
#include <stdio.h>
#include <math.h>

int main() {
    double p, r, t;
    scanf("%lf %lf %lf", &p, &r, &t);
    double si = p * r * t / 100;
    double amount = p * pow(1 + r / 100, t);   //> (1 + R/100) raised to the power T.
    printf("simple = %.2f\ncompound = %.2f\n", si, amount - p);
    return 0;
}` });
})();
