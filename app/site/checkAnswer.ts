// Marks a student's typed answer.
// Accepts exact forms (e.g. 25√3/2, 24g/13, 2mg/11) and decimals given to 2 or more significant figures.
// g is taken as 9.8 unless the answer is "in terms of g".

export type AnswerSpec =
  | { kind: "number"; value: number }
  | { kind: "expression"; vars: string[]; fn: (v: Record<string, number>) => number }
  | { kind: "choice"; options: string[]; correct: string };

type Token = { t: "num"; v: number } | { t: "id"; v: string } | { t: "op"; v: string };

function tokenise(raw: string): Token[] | null {
  let s = raw.toLowerCase()
    .replace(/[×·]/g, "*").replace(/÷/g, "/").replace(/[−–]/g, "-")
    .replace(/μ/g, "mu").replace(/π/g, "pi").replace(/√/g, " sqrt ")
    .replace(/,/g, "");
  // Remove units and words students often add.
  s = s.replace(/(newtons?|degrees?|deg|kg|°|\bn\b)/g, " ");
  s = s.replace(/^\s*[a-z]+\s*=\s*/, ""); // "P = 21.7" -> "21.7"
  const tokens: Token[] = [];
  let i = 0;
  while (i < s.length) {
    const c = s[i];
    if (c === " ") { i++; continue; }
    if (/[0-9.]/.test(c)) {
      let j = i;
      while (j < s.length && /[0-9.]/.test(s[j])) j++;
      const v = Number(s.slice(i, j));
      if (Number.isNaN(v)) return null;
      tokens.push({ t: "num", v });
      i = j;
      continue;
    }
    if (/[a-z]/.test(c)) {
      let j = i;
      while (j < s.length && /[a-z]/.test(s[j])) j++;
      const word = s.slice(i, j);
      // Split runs like "mg" into single letters unless it is a known word.
      const known = ["sqrt", "mu", "pi"];
      let k = 0;
      while (k < word.length) {
        const kw = known.find((w) => word.startsWith(w, k));
        if (kw) { tokens.push({ t: "id", v: kw }); k += kw.length; }
        else { tokens.push({ t: "id", v: word[k] }); k += 1; }
      }
      i = j;
      continue;
    }
    if ("+-*/^()".includes(c)) { tokens.push({ t: "op", v: c }); i++; continue; }
    return null;
  }
  // Insert implicit multiplication: 2g, 3(…), 25 sqrt 3, )(
  const out: Token[] = [];
  for (const tok of tokens) {
    const prev = out[out.length - 1];
    const prevEnds = prev && (prev.t === "num" || (prev.t === "id" && prev.v !== "sqrt") || (prev.t === "op" && prev.v === ")"));
    const curStarts = tok.t === "num" || tok.t === "id" || (tok.t === "op" && tok.v === "(");
    if (prevEnds && curStarts) out.push({ t: "op", v: "*" });
    out.push(tok);
  }
  return out;
}

function evaluate(tokens: Token[], vars: Record<string, number>): number | null {
  let pos = 0;
  const peek = () => tokens[pos];
  const isOp = (v: string) => peek()?.t === "op" && peek()!.v === v;

  function expr(): number {
    let v = term();
    while (isOp("+") || isOp("-")) {
      const op = (tokens[pos++] as { v: string }).v;
      const r = term();
      v = op === "+" ? v + r : v - r;
    }
    return v;
  }
  function term(): number {
    let v = unary();
    while (isOp("*") || isOp("/")) {
      const op = (tokens[pos++] as { v: string }).v;
      const r = unary();
      v = op === "*" ? v * r : v / r;
    }
    return v;
  }
  function unary(): number {
    if (isOp("-")) { pos++; return -unary(); }
    if (isOp("+")) { pos++; return unary(); }
    return power();
  }
  function power(): number {
    const base = atom();
    if (isOp("^")) { pos++; return Math.pow(base, unary()); }
    return base;
  }
  function atom(): number {
    const tok = tokens[pos++];
    if (!tok) throw new Error("end");
    if (tok.t === "num") return tok.v;
    if (tok.t === "op" && tok.v === "(") {
      const v = expr();
      if (!isOp(")")) throw new Error("bracket");
      pos++;
      return v;
    }
    if (tok.t === "id") {
      if (tok.v === "sqrt") return Math.sqrt(atom());
      if (tok.v === "pi") return Math.PI;
      if (tok.v in vars) return vars[tok.v];
    }
    throw new Error("unknown");
  }
  try {
    const v = expr();
    if (pos !== tokens.length || !Number.isFinite(v)) return null;
    return v;
  } catch {
    return null;
  }
}

function roundSF(v: number, sf: number) {
  if (v === 0) return 0;
  const p = sf - Math.ceil(Math.log10(Math.abs(v)));
  const f = Math.pow(10, p);
  return Math.round(v * f) / f;
}

function sigFigs(text: string) {
  const digits = text.replace(/^[-+]/, "").replace(".", "").replace(/^0+/, "");
  return digits.length;
}

const close = (a: number, b: number) => Math.abs(a - b) <= 1e-9 * Math.max(1, Math.abs(b));

export type Mark = "correct" | "incorrect" | "unreadable";

export function checkAnswer(input: string, spec: AnswerSpec): Mark {
  const text = input.trim();
  if (!text) return "unreadable";
  if (spec.kind === "choice") return text === spec.correct ? "correct" : "incorrect";

  const tokens = tokenise(text);
  if (!tokens || tokens.length === 0) return "unreadable";

  if (spec.kind === "number") {
    const value = evaluate(tokens, { g: 9.8 });
    if (value === null) return "unreadable";
    if (Math.abs(value - spec.value) <= 1e-6 * Math.max(1, Math.abs(spec.value))) return "correct";
    // A plain decimal: accept the answer correctly rounded to 2 or more significant figures.
    const plain = text.replace(/^\s*[a-zA-Zα-ωθμ]+\s*=\s*/, "").replace(/\s*(newtons?|degrees?|deg|kg|°|N)\s*$/i, "").trim();
    if (/^-?\d+(\.\d+)?$/.test(plain)) {
      const sf = sigFigs(plain);
      if (sf >= 2 && close(roundSF(spec.value, sf), Number(plain))) return "correct";
    }
    return "incorrect";
  }

  // An expression in terms of letters such as m and g: test it at several values.
  const trials = [
    { m: 2, g: 9.8, mu: 0.3 },
    { m: 3.7, g: 11, mu: 0.45 },
    { m: 0.6, g: 7.3, mu: 0.15 },
  ];
  for (const t of trials) {
    const vars: Record<string, number> = {};
    for (const name of spec.vars) vars[name] = t[name as keyof typeof t];
    const got = evaluate(tokens, vars);
    if (got === null) return "unreadable";
    if (Math.abs(got - spec.fn(vars)) > 1e-6 * Math.max(1, Math.abs(spec.fn(vars)))) return "incorrect";
  }
  return "correct";
}
