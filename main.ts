const fs = require('node:fs');
const dig = c => c >= '0' && c <= '9';
function cmp(a, b) {
  let i = 0, j = 0;
  while (i < a.length && j < b.length) {
    if (dig(a[i]) && dig(b[j])) {
      let x = '', y = '';
      while (i < a.length && dig(a[i])) x += a[i++];
      while (j < b.length && dig(b[j])) y += b[j++];
      x = x.replace(/^0+/, '');
      y = y.replace(/^0+/, '');
      if (x.length !== y.length) return x.length - y.length;
      if (x !== y) return x < y ? -1 : 1;
    } else {
      if (a[i] !== b[j]) return a.charCodeAt(i) - b.charCodeAt(j);
      i++; j++;
    }
  }
  return (i < a.length) - (j < b.length);
}
const name = fs.readdirSync('/input')[0];
const text = fs.readFileSync('/input/' + name, 'utf8');
const rows = text.split('\n');
if (rows[rows.length - 1] === '') rows.pop();
const tagged = rows.map((r, n) => [r.split('\t')[1] ?? '', n, r]);
tagged.sort((x, y) => cmp(x[0], y[0]) || x[1] - y[1]);
fs.mkdirSync('/output', { recursive: true });
fs.writeFileSync('/output/' + name.slice(0, -3) + '.out',
  tagged.map(t => t[2]).join('\n') + '\n');
