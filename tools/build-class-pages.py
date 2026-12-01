# Generates the class-sheet pages (class*.html) from one template.
import re, pathlib
root = pathlib.Path(__file__).resolve().parent.parent
head_src = (root / 'loops.html').read_text().split('<body>')[0]
V = re.search(r'\?v=(\d+)', head_src).group(1)

SUB = [('class.html', 'Overview'), ('class-basics.html', 'Intro & Operators'), ('class-conditions.html', 'Conditions'),
       ('class-loops.html', 'Loops'), ('class-patterns.html', 'Nested loops & patterns'), ('class-arrays.html', 'Arrays (1D & 2D)')]

def page(fname, title, desc, badge, h1, lead, body, data):
    head = re.sub(r'<title>.*?</title>', '<title>' + title + ' — C / C++ Notes</title>', head_src)
    head = re.sub(r'<meta name="description" content=".*?">', '<meta name="description" content="' + desc + '">', head)
    sub = '<nav class="subnav">' + ''.join('<a href="%s"%s>%s</a>' % (h, ' class="on"' if h == fname else '', l) for h, l in SUB) + '</nav>'
    scripts = ''.join('<script src="assets/%s?v=%s"></script>\n' % (s, V) for s in ['js/cinterp.js', 'js/site.js', 'js/viz.js'] + ['data/' + d for d in data])
    html = head + '<body>\n<div class="wrap layout">\n  <aside class="sidebar"></aside>\n  <main class="main">\n    ' + sub + '\n    <span class="badge">' + badge + '</span>\n    <h1>' + h1 + '</h1>\n    <p class="lead">' + lead + '</p>\n' + body + '\n  </main>\n</div>\n' + scripts + '</body>\n</html>\n'
    (root / fname).write_text(html)

def sec(gid, letter, short, title, desc):
    return '''    <section><h2 id="%s" data-short="%s · %s"><span class="secnum">%s</span>%s</h2>
      <p class="muted">%s</p>
      <div class="plist" data-group="%s" data-prefix="%s"></div></section>
''' % (gid.replace(':', '-'), letter, short, letter, title, desc, gid, letter)

def tips(items, title='Tricks & tips for this sheet', id_='tips'):
    return '    <h2 id="%s"><span class="secnum">★</span>%s</h2>\n' % (id_, title) + '\n'.join(items) + '\n'

def card(kind, t, body):
    return '    <div class="callout %s"><div class="callout-title">%s</div>%s</div>' % (kind, t, body)

# ------------------------------------------------------------------ hub
hub_body = '''    <h2 id="materials"><span class="secnum">1</span>What was in your folder</h2>
    <table class="tbl">
      <tr><th>file</th><th>what it is</th><th>where it went</th></tr>
      <tr><td>01 Intro.pdf</td><td>15 introductory problems (printf, types, scanf, constants, scope)</td><td><a href="class-basics.html">Intro &amp; Operators</a></td></tr>
      <tr><td>02 Operators.pdf</td><td>15 operator problems (arithmetic, ++/--, casting, logic, formulas)</td><td><a href="class-basics.html">Intro &amp; Operators</a></td></tr>
      <tr><td>03 Conditions.pdf</td><td>15 condition problems (ladders, switch, menus, flags)</td><td><a href="class-conditions.html">Conditions</a></td></tr>
      <tr><td>04 Loop.pdf</td><td>20 loop problems (series, digits, number theory, games)</td><td><a href="class-loops.html">Loops</a></td></tr>
      <tr><td>06 Nested loop.pdf</td><td>18 pattern problems</td><td><a href="class-patterns.html">Nested loops &amp; patterns</a></td></tr>
      <tr><td>Note for Patterns in C.pdf · Pattern Coding Series.pdf · pattern-printing-in-c.pdf</td><td>pattern handouts: worked patterns and their logic</td><td><a href="class-patterns.html#cn-F">Patterns · section F</a> (the new ones) and the main <a href="patterns.html">Patterns</a> page</td></tr>
      <tr><td>1D_Array_related_problems.pdf</td><td>16 one-dimensional array problems</td><td><a href="class-arrays.html">Arrays</a> A–F</td></tr>
      <tr><td>MultiD Array_related_problems.pdf</td><td>15 matrix problems</td><td><a href="class-arrays.html#ca-G">Arrays</a> G–J</td></tr>
      <tr><td>Introduction to C Basics and Conditionals.pdf · Introduction to Loop.pdf · Introduction to Array.pdf</td><td>CSE 1112 lab slides (theory)</td><td>covered in the notes of <a href="basics.html">C Basics</a>, <a href="loops.html">Loops</a>, <a href="arrays.html">Arrays</a></td></tr>
    </table>

    <h2 id="topics"><span class="secnum">2</span>Topic pages</h2>
    <div class="cards">
      <a class="card" href="class-basics.html"><span class="ic">1</span><h3>Intro &amp; Operators</h3><p>Output and escapes, data types, scanf, constants and scope, printf formatting, arithmetic, ++/--, casting, formulas, logic.</p><span class="pill accent" data-count="cb"></span></a>
      <a class="card" href="class-conditions.html"><span class="ic">2</span><h3>Conditions</h3><p>Comparisons, range ladders, switch, validation chains, calculators and menus, a game with flags.</p><span class="pill accent" data-count="cc"></span></a>
      <a class="card" href="class-loops.html"><span class="ic">3</span><h3>Loops</h3><p>Printing series, sums of series, reading many inputs, simulations, digits, number theory, Fibonacci.</p><span class="pill accent" data-count="clp"></span></a>
      <a class="card" href="class-patterns.html"><span class="ic">4</span><h3>Nested loops &amp; patterns</h3><p>Blocks, triangles, right alignment, pyramids and diamonds, grid-condition shapes, plus the handout patterns.</p><span class="pill accent" data-count="cn"></span></a>
      <a class="card" href="class-arrays.html"><span class="ic">5</span><h3>Arrays (1D &amp; 2D)</h3><p>Traversal, search, reverse/copy/swap, bubble sort, set operations, matrix arithmetic, diagonals and position masks.</p><span class="pill accent" data-count="ca"></span></a>
    </div>

    <h2 id="map"><span class="secnum">3</span>Every sheet question → where it is solved</h2>
    <p class="muted">Each question is grouped with the ones solved by the same technique. Click one to open its solution.</p>
    <div id="sheetmap"></div>

    <h2 id="how"><span class="secnum">4</span>How to use these with the lab</h2>
    <div class="steps-row">
''' + card('', '1 · Try first', 'Read the question and the “How to think about it” box, close it, and write your own code. The sheet’s difficulty stars are shown on every card.') + '\n' + card('tip', '2 · Compare', 'Run your input in the visualiser’s input box. The “sheet’s sample” column shows what the sheet expects for each input.') + '\n' + card('idea', '3 · Trace', 'Use the Trace table / Decisions / Arrays tabs to see why it works, and 🎯 Trace it myself before your lab quiz.') + '''
    </div>
    <div class="callout trap"><div class="callout-title">Mistakes found in the sheets</div>A few sample outputs on the sheets are wrong (Operators Q9, Q11, Q13, Q14 and Conditions Q13, for example). Those problems have a red “About the sheet’s sample” box explaining the correct answer, so a correct program won’t look wrong to you.</div>
    <script>
    document.addEventListener('DOMContentLoaded', function () {
      var pages = { cb: 'class-basics.html', cc: 'class-conditions.html', clp: 'class-loops.html', cn: 'class-patterns.html', ca: 'class-arrays.html' };
      var names = { cb: { A: 'Output & escapes', B: 'Variables & types', C: 'Input with scanf', D: 'Constants & scope', E: 'printf formatting', F: 'Arithmetic', G: '++ / compound', H: 'Conversions', I: 'Formulas', J: 'Logic', K: 'Extra' },
        cc: { A: 'Comparisons', B: 'Ranges & classification', C: 'switch', D: 'Validation', E: 'Calculators & menus', F: 'Flags', G: 'Extra' },
        clp: { A: 'Printing series', B: 'Sums of series', C: 'Many inputs', D: 'Simulations', E: 'Digits', F: 'Number theory', G: 'Fibonacci', H: 'Extra' },
        cn: { A: 'Square blocks', B: 'Left triangles', C: 'Right-aligned', D: 'Pyramids & diamonds', E: 'Grid shapes', F: 'Handouts' },
        ca: { A: 'Traverse', B: 'Search & extremes', C: 'Copy/reverse/swap', D: 'Modify', E: 'Sorting', F: 'Set operations', G: '2D input/output', H: 'Matrix arithmetic', I: 'Diagonals & masks', J: 'Transform & check', K: 'Extra' } };
      var bySheet = {}, extra = {};
      CN.items.forEach(function (d) {
        if (!d.group) return;
        var g = d.group.split(':'), key = g[0];
        if (!pages[key]) return;
        extra[key] = (extra[key] || 0) + 1;
        if (!d.sheet) return;
        var s = d.sheet.split(' · ')[0];
        (bySheet[s] = bySheet[s] || []).push(d);
      });
      document.querySelectorAll('[data-count]').forEach(function (el) { el.textContent = (extra[el.dataset.count] || 0) + ' problems'; });
      var h = '';
      Object.keys(bySheet).forEach(function (s) {
        var list = bySheet[s].slice().sort(function (a, b) { return (parseInt(a.sheet.split('Q')[1]) || 99) - (parseInt(b.sheet.split('Q')[1]) || 99); });
        h += '<h3>' + s + ' <span class="muted small">(' + list.length + ')</span></h3><div class="table-scroll"><table class="tbl sheet-map"><tr><th>question</th><th>solution</th><th>category</th><th>difficulty</th></tr>';
        list.forEach(function (d) {
          var g = d.group.split(':');
          h += '<tr><td>' + d.sheet.split(' · ')[1] + '</td><td><a href="' + pages[g[0]] + '#' + d.id + '">' + CN.esc(d.title) + '</a></td><td>' + g[1] + ' · ' + names[g[0]][g[1]] + '</td><td>' + (d.stars ? '★'.repeat(d.stars) : '') + '</td></tr>';
        });
        h += '</table></div>';
      });
      document.getElementById('sheetmap').innerHTML = h;
    });
    </script>'''
page('class.html', 'Class sheets', 'UIU CSE 1112 lab practice sheets organised topic-wise, every problem solved, explained line by line and visualised.',
     'UIU CSE 1112 · Structured Programming Language Lab', 'Your class sheets, solved',
     'All the practice problems from your class folder (Intro, Operators, Conditions, Loop, Nested loop, 1D and multi-dimensional arrays, plus three pattern handouts), <b>organised by technique</b>. Every problem has an idea box with tricks, a solution where every line is explained, the real output next to the sheet’s sample, and the line-by-line visualiser. Each topic also has extra related problems.',
     hub_body, ['class-basics.js', 'class-conditions.js', 'class-loops.js', 'class-patterns.js', 'class-arrays.js'])

# ------------------------------------------------------------------ basics & operators
b = tips([
 '    <table class="tbl"><tr><th>type</th><th>printf</th><th>scanf</th><th>note</th></tr>'
 '<tr><td>int / short / long / long long</td><td><code>%d %hd %ld %lld</code></td><td>same</td><td><b>long is 4 bytes on Windows, 8 on Linux/Mac</b></td></tr>'
 '<tr><td>unsigned …</td><td><code>%u %hu %lu %llu</code></td><td>same</td><td>0 … 2ᵇ−1, and −1 wraps to the maximum</td></tr>'
 '<tr><td>float / double / long double</td><td><code>%f %f %Lf</code> (or <code>%e %g</code>)</td><td><code>%f %lf %Lf</code></td><td>scanf needs <code>%lf</code> for double, printf doesn’t</td></tr>'
 '<tr><td>char</td><td><code>%c</code> (or <code>%d</code> for its code)</td><td><code>" %c"</code></td><td>the space skips the leftover newline</td></tr>'
 '<tr><td>skip an input</td><td>—</td><td><code>%*d</code></td><td>reads and discards</td></tr>'
 '<tr><td>a literal %</td><td><code>%%</code></td><td>—</td><td></td></tr></table>',
 card('idea', 'Integer division and %', '<code>7/2 = 3</code>, <code>−7/2 = −3</code> (rounds towards zero), and <code>a % b</code> has the <b>sign of a</b>. Need a decimal answer? Make one operand a double: <code>7.0/2</code> or <code>(double)a/b</code>.'),
 card('idea', 'Precedence in one line', '<code>! ++ -- (cast)</code> → <code>* / %</code> → <code>+ -</code> → <code>&lt; &lt;= &gt; &gt;=</code> → <code>== !=</code> → <code>&amp;&amp;</code> → <code>||</code> → <code>?:</code> → <code>= += …</code>. When in doubt, add brackets.'),
 card('trap', 'Classic mistakes on these sheets', '<ul><li>Missing <code>&amp;</code> in scanf.</li><li><code>%d</code> used for a float.</li><li><code>9/5</code> is 1.</li><li><code>x++</code> and <code>++x</code> on the same variable inside one printf (undefined behaviour).</li><li>The <code>-77.9</code> rounding signs.</li></ul>'),
 card('tip', 'Turbo C leftovers', 'Some handouts use <code>void main()</code>, <code>#include &lt;conio.h&gt;</code>, <code>clrscr()</code>, <code>getch()</code> and <code>gotoxy()</code>. Those are old Turbo C / Windows-only and won’t compile with gcc. Use <code>int main()</code> and leave them out.')])
b += ''.join([sec('cb:A', 'A', 'Output & escapes', 'Output and escape sequences', 'printf, \\n, \\t, \\", \\\\ and %%.'),
 sec('cb:B', 'B', 'Variables & types', 'Variables and data types', 'Declaring, initialising, and the length modifiers of every type.'),
 sec('cb:C', 'C', 'Input with scanf', 'Reading input with scanf', 'Addresses, " %c", and skipping values with %*d.'),
 sec('cb:D', 'D', 'Constants & scope', 'Constants and scope', 'const vs #define, and global vs local shadowing.'),
 sec('cb:E', 'E', 'printf formatting', 'printf formatting and sizeof', 'Width, precision, scientific notation, sizes in bytes.'),
 sec('cb:F', 'F', 'Arithmetic', 'Arithmetic, division, modulo, precedence', 'Integer division, the sign of %, and the order of evaluation.'),
 sec('cb:G', 'G', '++ / compound', 'Increment, decrement and compound assignment', 'Prefix vs postfix, +=, −=, *=, /=.'),
 sec('cb:H', 'H', 'Conversions', 'Type conversion and rounding', 'Implicit conversion, casts, ceil / floor / fabs.'),
 sec('cb:I', 'I', 'Formulas', 'Formulas with math', 'Turning maths into C: powers, roots, trigonometry in degrees.'),
 sec('cb:J', 'J', 'Logic', 'Relational and logical operators', 'Expressions that are 1 or 0, ?:, &&/|| precedence, short-circuit.'),
 sec('cb:K', 'K', 'Extra practice', 'Extra practice (not on the sheet)', 'More problems using the same tools.')])
page('class-basics.html', 'Intro & Operators', 'UIU CSE 1112 Intro and Operator problem sheets solved and explained line by line.', 'Class sheets · 01 Intro + 02 Operators', 'Intro &amp; Operators',
     'The first two sheets: printing, types, input, constants, formatting and every kind of operator, <b>grouped by what they teach</b> rather than by question number.', b, ['class-basics.js'])

# ------------------------------------------------------------------ conditions
c = tips([
 card('tip', 'The case-table method', 'List every possible output, write the condition for each, pick a test input for each, then order the tests from the <b>most specific</b> to the most general. Every problem here has <b>try:</b> buttons that run each branch, and a <b>Decisions</b> tab.'),
 card('idea', 'Range ladders: lower bounds only', 'Test <code>m &gt;= 90</code>, then <code>m &gt;= 86</code>, and so on. Each else already guarantees the upper bound, and decimals like 89.5 can’t fall into a gap.'),
 card('idea', 'switch vs if', 'Use <code>switch</code> for one variable against fixed constants (digits, menu choices, operators). Use <code>if</code> for ranges or for conditions on several variables. Stack cases with no <code>break</code> to share one body.'),
 card('idea', 'Flags', 'A 0/1 variable that remembers “has this already happened?”. It lets later code (or later tries in a game) be skipped without loops.'),
 card('trap', 'Traps', '<ul><li><code>=</code> instead of <code>==</code>.</li><li><code>n % 2 == 1</code> is wrong for negative numbers.</li><li><code>n &amp; n-1 == 0</code> needs brackets.</li><li>Comparing doubles with <code>==</code>.</li><li>A forgotten <code>break</code> in a switch.</li></ul>')])
c += ''.join([sec('cc:A', 'A', 'Comparisons', 'Sign, parity and comparison', 'Two or three outcomes from one comparison.'),
 sec('cc:B', 'B', 'Ranges', 'Ranges and classification', 'Grade ladders, character ranges, combined requirements.'),
 sec('cc:C', 'C', 'switch', 'Value → word with switch', 'One variable, many constants.'),
 sec('cc:D', 'D', 'Validation', 'Validation chains and bit tricks', 'Validate first, then compute. Leap years, powers of two.'),
 sec('cc:E', 'E', 'Calculators & menus', 'Calculators and menus', 'switch on an operator or choice, nested menus, guarding a division.'),
 sec('cc:F', 'F', 'Flags', 'Games with flags (no loops)', 'Remembering state with a flag variable.'),
 sec('cc:G', 'G', 'Extra practice', 'Extra practice (not on the sheet)', 'More decision problems.')])
page('class-conditions.html', 'Conditions', 'UIU CSE 1112 Condition problem sheet solved: ladders, switch, menus, flags, explained line by line.', 'Class sheets · 03 Conditions', 'Conditions',
     'All 15 condition problems grouped by pattern, with every branch runnable using the <b>try:</b> buttons, and the <b>Decisions</b> tab showing which checks were true or false.', c, ['class-conditions.js'])

# ------------------------------------------------------------------ loops
l = tips([
 card('tip', 'Which loop?', '<code>for</code> when you know how many times (N terms, N students). <code>while</code> when you stop on a condition (digits left, until X reaches Y). <code>while (1)</code> + <code>break</code> for sentinel input (“until the user types A”).'),
 card('idea', 'The separator trick', 'To print “1, 2, 3” with no trailing comma, print <code>", "</code> <b>before</b> every item except the first: <code>if (i &gt; 1) printf(", ");</code>.'),
 card('idea', 'Series: formula or carry?', 'If term i has a formula (2i−1, i²(i+1)), compute it from i. If each term grows from the last one (1, 12, 123 or xⁿ/n!), keep it in a variable declared <b>outside</b> the loop and update it.'),
 card('idea', 'The digit toolkit', '<code>n % 10</code> is the last digit, <code>n /= 10</code> drops it, and <code>rev = rev*10 + d</code> appends a digit. Copy n first if you still need it afterwards.'),
 card('trap', 'Traps', '<ul><li>Factorials and nCr overflow an int quickly (use <code>long long</code>, and build nCr step by step).</li><li>1 is not prime.</li><li>A <code>;</code> right after <code>for (…)</code>.</li><li>Forgetting to reset an accumulator inside an outer loop.</li></ul>')])
l += ''.join([sec('clp:A', 'A', 'Printing series', 'Printing a series', 'One term per iteration, with clean separators.'),
 sec('clp:B', 'B', 'Sums of series', 'Sums of series', 'Accumulators, sign flips, appending digits, Taylor series.'),
 sec('clp:C', 'C', 'Many inputs', 'Reading many inputs', 'Running totals, per-record processing, sentinel loops.'),
 sec('clp:D', 'D', 'Simulations', 'Simulations and games', 'while loops with a moving state, break with a flag.'),
 sec('clp:E', 'E', 'Digits', 'Digit manipulation', 'Reverse and palindrome with % and /.'),
 sec('clp:F', 'F', 'Number theory', 'Number theory', 'Factorial, nCr, powers, GCD/LCM, primes.'),
 sec('clp:G', 'G', 'Fibonacci', 'Fibonacci', 'Sliding the last two values forward.'),
 sec('clp:H', 'H', 'Extra practice', 'Extra practice (not on the sheet)', 'Strong and perfect numbers, primes in a range, cos x, binary.')])
page('class-loops.html', 'Loops', 'UIU CSE 1112 Loop problem sheet solved: series, digits, number theory, games, explained line by line.', 'Class sheets · 04 Loop', 'Loops',
     'All 20 loop problems grouped by technique. Series problems have a <b>Sequence</b> tab that tabulates every term the loop produces.', l, ['class-loops.js'])

# ------------------------------------------------------------------ patterns
pt = tips([
 card('tip', 'Read the sheet’s “_” as a space', 'The nested-loop sheet draws spaces as underscores so you can count them. The programs here print real spaces, and the <b>Pattern grid</b> tab shows them as grey dots.'),
 card('idea', 'Three methods solve everything', '<b>Count method</b> (spaces, then items: triangles, pyramids). <b>Grid method</b> (visit every cell, <code>if</code> on its row/column: Z, X, H, ladders, $-diamond). <b>Mirror method</b> (distance from the middle with <code>abs()</code>: diamonds). The full guide is on the main <a href="patterns.html#method">Patterns page</a>.'),
 card('idea', 'Make the table first', 'For each row write down: how many spaces, how many items, the first value, the last value. Every formula comes from that table. The <b>Row analysis</b> tab builds it for you.'),
 card('trap', 'Traps', '<ul><li>Mixing 1-based and 0-based rows.</li><li><code>&lt;</code> vs <code>&lt;=</code>.</li><li>A newline inside the inner loop.</li><li>Printing nothing for “empty” cells in grid shapes (print a space).</li><li>Turbo C <code>gotoxy</code>/<code>clrscr</code> from the handouts.</li></ul>')])
pt += ''.join([sec('cn:A', 'A', 'Square blocks', 'Square blocks', 'Every row the same length. The value depends on the column, the row, or both.'),
 sec('cn:B', 'B', 'Left triangles', 'Left-aligned triangles', 'The inner limit depends on the row.'),
 sec('cn:C', 'C', 'Right-aligned', 'Right-aligned triangles', 'Spaces, then items.'),
 sec('cn:D', 'D', 'Pyramids & diamonds', 'Pyramids, diamonds and the number mountain', 'Odd widths and distance from the middle.'),
 sec('cn:E', 'E', 'Grid shapes', 'Grid-condition shapes', 'One if per cell: letters, ladders, the $-diamond.'),
 sec('cn:F', 'F', 'From the handouts', 'From your pattern handouts', 'The patterns from “Note for Patterns”, “Pattern Coding Series” and “pattern-printing-in-c” that are not on the main Patterns page.')])
page('class-patterns.html', 'Nested loops & patterns', 'UIU CSE 1112 Nested loop sheet and pattern handouts solved with a pattern-grid visualiser.', 'Class sheets · 06 Nested loop + pattern handouts', 'Nested loops &amp; patterns',
     'All 18 nested-loop patterns plus the new patterns from your three handouts, grouped by method. For 50 more patterns, see the main <a href="patterns.html">Patterns</a> page.', pt, ['class-patterns.js'])

# ------------------------------------------------------------------ arrays
a = tips([
 card('tip', 'Input format', 'The sheets write <code>78132643</code> for eight one-digit numbers. Type them with spaces (<code>8 7 8 1 3 2 6 4 3</code>), because <code>%d</code> reads whole numbers, not single digits.'),
 card('idea', 'Value or index?', '“Sum of even <b>integers</b>” tests <code>a[i] % 2</code>. “Sum of even-<b>indexed</b> integers” tests <code>i</code> (or uses <code>i += 2</code>). Read the question twice.'),
 card('idea', 'Track the position, not just the value', 'For max/min, keep the <b>index</b> of the best element: the value is always <code>a[best]</code>. Start at index 0, never with a guess like 0.'),
 card('idea', 'Set operations = one helper idea', 'Intersection, union and difference all ask “is x somewhere in the other array?”: an inner loop with a flag. Keep it, print it, or skip it.'),
 card('idea', '2D: masks and positions', 'For “sum of the boxed cells”, visit every cell <b>once</b> and OR together the conditions for each line (row, column, diagonal: <code>i == j</code>, <code>i + j == n−1</code>). Each cell is then counted exactly once. Position p in row-major order is cell <code>(p / n, p % n)</code>.'),
 card('trap', 'Traps', '<ul><li>Index n is out of bounds (the last index is n − 1).</li><li>Reversing all the way round (swap only up to the middle).</li><li>Forgetting to swap the sizes when swapping arrays.</li><li>Comparing against cells you have already overwritten (keep a copy).</li></ul>')])
a += ''.join([sec('ca:A', 'A', 'Traverse', 'Traverse and accumulate (1D)', 'Reverse printing, sums, filtering by value or by index.'),
 sec('ca:B', 'B', 'Search & extremes', 'Search, extremes and counting', 'Max/min with positions, all occurrences, vowels.'),
 sec('ca:C', 'C', 'Copy/reverse/swap', 'Copy, reverse and swap', 'Two pointers, mirror indices, swapping whole arrays.'),
 sec('ca:D', 'D', 'Modify', 'Modify in place', 'Write back into the same slot.'),
 sec('ca:E', 'E', 'Sorting', 'Sorting', 'Bubble sort with an early exit.'),
 sec('ca:F', 'F', 'Set operations', 'Set operations', 'Removing duplicates, intersection, union, difference.'),
 sec('ca:G', 'G', '2D input/output', '2D input and output', 'Filling and printing matrices, row-wise vs column-wise, identity.'),
 sec('ca:H', 'H', 'Matrix arithmetic', 'Matrix arithmetic', 'Addition, multiplication (three loops), determinant.'),
 sec('ca:I', 'I', 'Diagonals & masks', 'Diagonals and position masks', 'Single-loop diagonals, then “sum the boxed cells” with OR conditions.'),
 sec('ca:J', 'J', 'Transform & check', 'Transform, search and check', 'Max location, column mirroring, symmetry, duplicates.'),
 sec('ca:K', 'K', 'Extra practice', 'Extra practice (not on the sheet)', 'Frequencies, rotation, merging, selection sort, binary search, transpose.')])
page('class-arrays.html', 'Arrays (1D & 2D)', 'UIU CSE 1112 1D and multi-dimensional array sheets solved with an array visualiser.', 'Class sheets · 1D + Multi-dimensional arrays', 'Arrays (1D &amp; 2D)',
     'Both array sheets (16 + 15 problems) grouped by technique. The <b>Arrays</b> tab draws every array with index pointers, read/write highlights and a 2D crosshair. For LeetCode-style array problems, see the main <a href="arrays.html">Arrays</a> page.', a, ['class-arrays.js'])
print('pages written, asset version', V)
