/**
 * Splits Devanagari text into typeable "letters" (aksharas): a consonant together with its
 * matras, nasal signs and any virama-joined conjunct — so the typewriter never shows a broken glyph.
 */
const MARK = /[\u0900-\u0903\u093A-\u094F\u0951-\u0957\u0962\u0963]/;

export function splitClusters(text: string): string[] {
  const out: string[] = [];
  let cur = "";
  for (const ch of Array.from(text)) {
    const joinsPrevious = cur !== "" && (MARK.test(ch) || cur.endsWith("\u094D"));
    if (joinsPrevious) {
      cur += ch;
    } else {
      if (cur) out.push(cur);
      cur = ch;
    }
  }
  if (cur) out.push(cur);
  return out;
}
