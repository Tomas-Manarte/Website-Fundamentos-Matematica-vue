function evalFormula(formula, values){
  let js = formula
    .replace(/¬|~/g, '!')
    .replace(/\bxor\b/gi, '__XOR__')
    .replace(/\bnxor\b/gi, '__NXOR__')
    .replace(/∧|&/g, '&&')
    .replace(/∨|\|/g, '||')
    .replace(/→|>/g, '__IMPL__')
    .replace(/↔|=/g, '__EQUIV__');

  Object.keys(values).forEach(v => {
    js = js.replace(new RegExp('\\b'+v+'\\b','g'), values[v]);
  });

  // support parenthesized expressions as operands
  js = js.replace(/(\([^()]*\)|\w+)\s*__IMPL__\s*(\([^()]*\)|\w+)/g, '(!$1 || $2)');
  js = js.replace(/(\w+)\s*__XOR__\s*(\w+)/gi, '($1 !== $2)');
  js = js.replace(/(\w+)\s*__NXOR__\s*(\w+)/gi, '($1 === $2)');
  js = js.replace(/(\w+)\s*__EQUIV__\s*(\w+)/g, '($1 === $2)');

  try {
    return { formula, js, result: eval(js) };
  } catch (e) {
    return { formula, js, error: String(e) };
  }
}

const tests = [
  ['p xor q', {p:true,q:false}],
  ['p nxor q', {p:true,q:true}],
  ['(p & q) > p', {p:true,q:true}],
  ['!p | q', {p:false,q:false}],
  ['p xor q', {p:false,q:false}],
  ['p nxor q', {p:false,q:true}]
];

for (const [f, vals] of tests) {
  console.log(evalFormula(f, vals));
}
