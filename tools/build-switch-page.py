import re
head=open('loops.html').read().split('<body>')[0]
V=re.search(r'\?v=(\d+)',head).group(1)
head=re.sub(r'<title>.*?</title>','<title>switch-case — C / C++ Notes</title>',head)
head=re.sub(r'<meta name="description" content=".*?">','<meta name="description" content="switch-case in C: syntax, if-else vs switch side by side, fall-through, default, what switch can and cannot do, with traced examples.">',head)
E=lambda s: s.replace('&','&amp;').replace('<','&lt;').replace('>','&gt;')
def pair(title, left, right, note):
    return ('    <h3>'+title+'</h3>\n    <div class="vs">\n      <div><div class="vs-h">if / else</div><pre class="c">'+E(left)+'</pre></div>\n'
            '      <div><div class="vs-h sw">switch</div><pre class="c">'+E(right)+'</pre></div>\n    </div>\n    <p class="vs-note">'+note+'</p>\n')
pairs = ''.join([
 pair('1 · A number → a name', '''if (day == 1)
    printf("Mon");
else if (day == 2)
    printf("Tue");
else if (day == 3)
    printf("Wed");
else
    printf("Invalid");''', '''switch (day) {
    case 1: printf("Mon"); break;
    case 2: printf("Tue"); break;
    case 3: printf("Wed"); break;
    default: printf("Invalid");
}''', 'Every test is <code>day == constant</code>, which is the ideal case for switch. <code>day</code> is written once, and each <code>case</code> reads like a row of a table.'),
 pair('2 · Several values, one answer', '''if (ch == 'a' || ch == 'e' ||
    ch == 'i' || ch == 'o' ||
    ch == 'u')
    printf("vowel");
else
    printf("consonant");''', '''switch (ch) {
    case 'a': case 'e': case 'i':
    case 'o': case 'u':
        printf("vowel"); break;
    default:
        printf("consonant");
}''', 'The <code>||</code> chain becomes <b>stacked labels</b>: a case with no body falls through to the next one. Never write <code>case \'a\' || \'e\':</code> (see the traps below).'),
 pair('3 · A character operator', '''if (op == '+')
    r = a + b;
else if (op == '-')
    r = a - b;
else if (op == '*')
    r = a * b;
else
    printf("bad op");''', '''switch (op) {
    case '+': r = a + b; break;
    case '-': r = a - b; break;
    case '*': r = a * b; break;
    default: printf("bad op");
}''', 'A <code>char</code> is an integer, so it can be switched on. The labels are character constants.'),
 pair('4 · Ranges (if is natural, switch needs a trick)', '''if (marks >= 90)
    printf("A");
else if (marks >= 80)
    printf("B");
else if (marks >= 70)
    printf("C");
else
    printf("F");''', '''switch (marks / 10) {
    case 10:
    case 9: printf("A"); break;
    case 8: printf("B"); break;
    case 7: printf("C"); break;
    default: printf("F");
}''', 'switch cannot test <code>&gt;=</code>. It only works here because each range is exactly 10 wide, so <code>marks / 10</code> turns every range into a single integer. For uneven ranges (86–89, 82–85 …) stay with if-else.'),
 pair('5 · Positive, negative or zero (switch on a computed value)', '''if (x > 0)
    printf("positive");
else if (x < 0)
    printf("negative");
else
    printf("zero");''', '''switch ((x > 0) - (x < 0)) {
    case 1:  printf("positive"); break;
    case -1: printf("negative"); break;
    case 0:  printf("zero"); break;
}''', 'Comparisons give 1 or 0, so <code>(x &gt; 0) − (x &lt; 0)</code> is 1, −1 or 0 (the “sign” of x). It is clever, but the if version is clearer. Use switch when it makes the code <b>simpler</b>.'),
])
can = [('switch on <code>int</code>, <code>char</code>, <code>short</code>, <code>long</code>, <code>long long</code>, <code>unsigned</code>, <code>enum</code>', '<code>switch (op)</code> with a char'),
 ('switch on any <b>integer expression</b>', '<code>switch (marks / 10)</code>, <code>switch (n % 3)</code>, <code>switch ((m % 12) / 3)</code>'),
 ('case labels that are <b>constant expressions</b>', '<code>case \'a\' + 1:</code>, <code>case 2 * 5:</code>, <code>case MAX:</code> (with <code>#define MAX 10</code>)'),
 ('several labels sharing one body', '<code>case 6: case 7: printf("weekend");</code>'),
 ('deliberate fall-through', 'case 10 falls into case 9 in the grade example'),
 ('labels in any order, <code>default</code> anywhere (or no default)', '<code>default:</code> first, last or missing'),
 ('a block with local variables inside a case', '<code>case 1: { int y = 5; … break; }</code>'),
 ('nested switches, and switch inside loops', 'the menu example; switch inside for'),
 ('<code>return</code> instead of <code>break</code> inside a function', 'the Roman numeral value() function')]
cannot = [('switch on <code>float</code> / <code>double</code>', 'switch quantity not an integer', 'if-else, or scale first: <code>switch ((int)(x * 10))</code>'),
 ('switch on a string (<code>"hi"</code>)', 'switch quantity not an integer / pointers are not permitted as case values', 'if-else with <code>strcmp</code>, or switch on the first character'),
 ('a variable as a case label (<code>case k:</code>)', 'case label does not reduce to an integer constant', 'if-else (<code>if (x == k)</code>)'),
 ('the same value twice (<code>case 1: … case 1:</code>)', 'duplicate case value', 'merge the two bodies'),
 ('a condition as a label (<code>case &gt; 5:</code>)', 'expected expression before ‘&gt;’ token', 'if-else, or reduce the range to one integer (marks / 10)'),
 ('a range (<code>case 1 ... 5:</code>)', 'only a GCC extension: “ISO C does not support range expressions in switch statements” (with -pedantic)', 'stack labels, or if-else'),
 ('“or” in a label (<code>case 1 || 2:</code>)', 'no error at all: it silently means case 1:', '<code>case 1: case 2:</code>'),
 ('a declaration right after a label (<code>case 1: int y = 5;</code>)', 'C: “a label can only be part of a statement and a declaration is not a statement” · C++: “jump to case label”', 'wrap the case in braces <code>{ }</code>')]
can_t = '<table class="tbl"><tr><th>✔ switch CAN …</th><th>example</th></tr>' + ''.join('<tr><td>%s</td><td>%s</td></tr>' % x for x in can) + '</table>'
cannot_t = '<div class="table-scroll"><table class="tbl"><tr><th>✘ switch CANNOT …</th><th>what gcc says</th><th>do this instead</th></tr>' + ''.join('<tr><td>%s</td><td class="errcell"><code class="err">%s</code></td><td>%s</td></tr>' % x for x in cannot) + '</table></div>'
body = open('tools/switch-body.html').read()
body = body.replace('__PAIRS__', pairs).replace('__CAN__', can_t).replace('__CANNOT__', cannot_t).replace('__V__', V)
open('switch.html','w').write(head+body)
s=open('assets/js/site.js').read()
old="    { href: 'conditionals.html', label: '1b · Conditionals' },"
if "switch.html" not in s: s=s.replace(old, old+"\n    { href: 'switch.html', label: '1c · switch' },")
open('assets/js/site.js','w').write(s)
c=open('assets/css/style.css').read()
if '.vs {' not in c:
    c=c.replace("/* class-sheet sub navigation */","""/* side-by-side comparison (if-else vs switch) */
.vs { display: grid; grid-template-columns: 1fr 1fr; gap: 14px; align-items: start; margin: 8px 0; }
.vs > div > .codeblock { margin: 0; }
.vs-h { font: 700 .72rem var(--sans); text-transform: uppercase; letter-spacing: .07em; color: var(--muted); margin: 0 0 4px 2px; }
.vs-h.sw { color: var(--accent); }
.vs-note { margin: 4px 0 18px; color: var(--muted); font-size: .92rem; }
@media (max-width: 760px) { .vs { grid-template-columns: 1fr; } }

/* class-sheet sub navigation */""")
open('assets/css/style.css','w').write(c)
for f, old, new in [('conditionals.html','<p>For <code>switch</code> (with fall-through) see <a href="basics.html#switch">C basics § 6</a> and the “days in a month” problem below.</p>','<p>For <code>switch</code>, see the full <a href="switch.html">switch-case page</a>: syntax, if-else vs switch side by side, and what switch can and cannot do.</p>'),
 ('basics.html','<p>Use it when one value is compared against many <b>constants</b>. Each <code>case</code> is a jump target, and <code>break</code> leaves the switch.</p>','<p>Use it when one value is compared against many <b>constants</b>. Each <code>case</code> is a jump target, and <code>break</code> leaves the switch. The full guide is on the <a href="switch.html">switch-case page</a>.</p>'),
 ('index.html','      <a class="card" href="loops.html"><span class="ic">2</span>','      <a class="card" href="switch.html"><span class="ic">1c</span><h3>switch-case</h3><p>Syntax, if-else vs switch side by side, fall-through, default, what switch can and cannot do (with real gcc errors).</p><span class="pill easy">ready</span></a>\n      <a class="card" href="loops.html"><span class="ic">2</span>')]:
    t=open(f).read(); assert old in t, (f, old[:40]); open(f,'w').write(t.replace(old,new,1))
print('ok')
