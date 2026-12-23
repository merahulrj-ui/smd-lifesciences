/**
 * Turns the small LaTeX subset used in the insight articles into plain HTML (sub/sup, stacked
 * fractions, Greek letters) on the server, so readers never see raw `$\text{...}$` source.
 */

const SYMBOLS: Record<string, string> = {
  times: '×', cdot: '·', pm: '±', circ: '°', approx: '≈', le: '≤', leq: '≤', ge: '≥', geq: '≥',
  to: '→', longrightarrow: '⟶', alpha: 'α', beta: 'β', gamma: 'γ', epsilon: 'ε', varepsilon: 'ε',
  zeta: 'ζ', eta: 'η', theta: 'θ', lambda: 'λ', mu: 'μ', pi: 'π', sigma: 'σ', tau: 'τ', Delta: 'Δ',
  ln: 'ln', exp: 'exp', cos: 'cos', max: 'max', min: 'min', log: 'log', left: '', right: '',
};

const escapeHtml = (s: string) => s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');

const decodeEntities = (s: string) =>
  s.replace(/&lt;/g, '<').replace(/&gt;/g, '>').replace(/&nbsp;/g, ' ').replace(/&amp;/g, '&');

function texToHtml(tex: string): string {
  let pos = 0;

  /** Raw text of a `{...}` group, or of the single token that stands in for one. */
  const readGroup = (): string => {
    while (tex[pos] === ' ') pos++;
    if (tex[pos] === '{') {
      const start = ++pos;
      for (let depth = 1; pos < tex.length; pos++) {
        if (tex[pos] === '{') depth++;
        else if (tex[pos] === '}' && --depth === 0) break;
      }
      return tex.slice(start, pos++);
    }
    const command = /^\\[A-Za-z]+/.exec(tex.slice(pos));
    const token = command ? command[0] : tex.charAt(pos);
    pos += token.length;
    return token;
  };

  let out = '';
  while (pos < tex.length) {
    const ch = tex[pos];
    if (ch === '\\') {
      const name = /^\\([A-Za-z]+)/.exec(tex.slice(pos))?.[1];
      if (!name) {
        // Escaped character: "\%" is a literal, "\," and "\ " are spaces.
        const next = tex.charAt(pos + 1);
        out += next === ',' || next === ' ' ? ' ' : escapeHtml(next);
        pos += 2;
        continue;
      }
      pos += name.length + 1;
      if (name === 'text') {
        out += escapeHtml(readGroup().replace(/\\([%_&])/g, '$1'));
      } else if (name === 'frac') {
        const top = texToHtml(readGroup());
        const bottom = texToHtml(readGroup());
        out += `<span class="inline-flex flex-col items-center align-middle mx-1 leading-tight"><span class="border-b border-current px-1">${top}</span><span class="px-1">${bottom}</span></span>`;
      } else if (name === 'xrightarrow') {
        out += `<span class="inline-flex flex-col items-center align-middle mx-1 leading-none"><span class="text-[0.7em]">${texToHtml(readGroup())}</span><span>⟶</span></span>`;
      } else {
        out += SYMBOLS[name] ?? escapeHtml(name);
      }
    } else if (ch === '^' || ch === '_') {
      pos++;
      const group = readGroup();
      // "37^\circ" already reads as a raised symbol.
      if (ch === '^' && group.trim() === '\\circ') out += '°';
      else out += ch === '^' ? `<sup>${texToHtml(group)}</sup>` : `<sub>${texToHtml(group)}</sub>`;
    } else if (ch === '{' || ch === '}') {
      pos++;
    } else {
      out += escapeHtml(ch);
      pos++;
    }
  }
  return out;
}

// Inline math follows the pandoc rule: no space just inside the dollars and no digit right after
// the closing one, which leaves prices such as "$350–$650" alone.
const MATH = /\$\$([\s\S]+?)\$\$|\$(?!\s)([^$|\n]*[^$|\n\s])\$(?!\d)/g;

/** Replaces every formula in `source` with `wrap(html)`; anything that reads as prose is left as is. */
export function replaceMath(source: string, wrap: (html: string) => string = (html) => html): string {
  return source.replace(MATH, (match, block?: string, inline?: string) => {
    if (block !== undefined) {
      return wrap(
        `<span class="block my-4 overflow-x-auto text-center text-slate-900 font-medium">${texToHtml(decodeEntities(block.trim()))}</span>`
      );
    }
    const tex = decodeEntities(inline ?? '');
    // Without LaTeX markup, words mean prose; "NaIO_4" is still a formula.
    const isFormula = /\\/.test(tex) || (/[_^]/.test(tex) && !tex.includes(' ')) || !/[A-Za-z]{4,}|₹/.test(tex);
    if (!isFormula) return match;
    return wrap(`<span class="text-slate-900">${texToHtml(tex)}</span>`);
  });
}
