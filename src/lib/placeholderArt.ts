/**
 * Generates tasteful placeholder artwork (as SVG data-URIs) for the gallery and
 * venue photographs until real photos are provided.
 */
export type PlaceholderMotif = "lotus" | "mandala" | "diya" | "couple" | "marigold" | "arch";

export interface PlaceholderOptions {
  w: number;
  h: number;
  from: string;
  to: string;
  motif: PlaceholderMotif;
  label?: string;
}

const stroke = `stroke="rgba(255,255,255,0.85)" stroke-width="2"`;

const motifs: Record<PlaceholderMotif, string> = {
  lotus: `
    ${[-72, -36, 0, 36, 72]
      .map(
        (a) =>
          `<ellipse cx="0" cy="-70" rx="30" ry="72" transform="rotate(${a})" fill="rgba(255,255,255,0.42)" ${stroke}/>`
      )
      .join("")}
    <ellipse cx="0" cy="-60" rx="22" ry="58" fill="rgba(255,225,230,0.7)" ${stroke}/>
    <circle r="12" fill="#f5d27a"/>`,
  mandala: `
    ${Array.from({ length: 16 })
      .map(
        (_, i) =>
          `<ellipse cx="0" cy="-92" rx="14" ry="42" transform="rotate(${i * 22.5})" fill="rgba(255,255,255,0.3)" ${stroke}/>`
      )
      .join("")}
    ${Array.from({ length: 12 })
      .map(
        (_, i) =>
          `<ellipse cx="0" cy="-52" rx="9" ry="26" transform="rotate(${i * 30 + 15})" fill="rgba(246,214,130,0.55)" ${stroke}/>`
      )
      .join("")}
    <circle r="16" fill="rgba(255,255,255,0.8)"/><circle r="7" fill="#c6a15b"/>`,
  diya: `
    <path d="M-80 -6 Q0 70 80 -6 Q40 6 0 6 Q-40 6 -80 -6Z" fill="rgba(198,138,60,0.95)" ${stroke}/>
    <path d="M0 -20 C-22 -50 -10 -80 0 -108 C10 -80 22 -50 0 -20Z" fill="#ffd36e"/>
    <path d="M0 -26 C-9 -44 -4 -60 0 -74 C4 -60 9 -44 0 -26Z" fill="#fff2b8"/>
    <circle cx="0" cy="-40" r="64" fill="rgba(255,214,120,0.25)"/>`,
  couple: `
    <g transform="translate(-38 0)"><circle cx="0" cy="-150" r="22" fill="rgba(255,255,255,0.8)"/>
      <path d="M-34 -118 Q0 -132 34 -118 L40 40 L-40 40Z" fill="rgba(255,255,255,0.55)" ${stroke}/></g>
    <g transform="translate(40 14)"><circle cx="0" cy="-138" r="20" fill="rgba(255,255,255,0.8)"/>
      <path d="M-26 -108 Q0 -120 26 -108 L62 26 L-62 26Z" fill="rgba(255,225,230,0.65)" ${stroke}/></g>
    <path d="M0 -196 C-18 -222 -48 -200 -26 -176 L0 -150 L26 -176 C48 -200 18 -222 0 -196Z" fill="rgba(255,120,140,0.8)"/>`,
  marigold: `
    ${Array.from({ length: 20 })
      .map(
        (_, i) =>
          `<ellipse cx="0" cy="-70" rx="15" ry="36" transform="rotate(${i * 18})" fill="rgba(245,150,30,0.9)" ${stroke}/>`
      )
      .join("")}
    ${Array.from({ length: 12 })
      .map(
        (_, i) =>
          `<ellipse cx="0" cy="-40" rx="11" ry="24" transform="rotate(${i * 30 + 10})" fill="rgba(255,190,70,0.95)"/>`
      )
      .join("")}
    <circle r="16" fill="#e8800f"/>`,
  arch: `
    <path d="M-110 120 L-110 -40 Q-110 -170 0 -190 Q110 -170 110 -40 L110 120" fill="none" stroke="rgba(255,255,255,0.85)" stroke-width="4"/>
    <path d="M-76 120 L-76 -30 Q-76 -130 0 -148 Q76 -130 76 -30 L76 120" fill="rgba(255,255,255,0.22)" ${stroke}/>
    <circle cx="0" cy="-205" r="9" fill="#f5d27a"/>
    <path d="M-40 120 L-40 20 Q0 -10 40 20 L40 120Z" fill="rgba(255,225,160,0.45)"/>`,
};

const esc = (s: string) => s.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;");

export function makePlaceholder({ w, h, from, to, motif, label }: PlaceholderOptions): string {
  const s = Math.min(w, h) / 460;
  const svg = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${w} ${h}" width="${w}" height="${h}">
  <defs>
    <linearGradient id="g" x1="0" y1="0" x2="0.4" y2="1"><stop offset="0" stop-color="${from}"/><stop offset="1" stop-color="${to}"/></linearGradient>
    <radialGradient id="v" cx="50%" cy="45%" r="70%"><stop offset="0.5" stop-color="rgba(255,255,255,0)"/><stop offset="1" stop-color="rgba(60,20,10,0.25)"/></radialGradient>
  </defs>
  <rect width="${w}" height="${h}" fill="url(#g)"/>
  <rect width="${w}" height="${h}" fill="url(#v)"/>
  <rect x="14" y="14" width="${w - 28}" height="${h - 28}" rx="10" fill="none" stroke="rgba(255,255,255,0.7)" stroke-width="1.5" stroke-dasharray="3 5"/>
  <g transform="translate(${w / 2} ${h * 0.5}) scale(${s * 1.15})">${motifs[motif]}</g>
  <text x="${w / 2}" y="${h - 46}" text-anchor="middle" font-family="Georgia, serif" font-size="${Math.round(w / 22)}" letter-spacing="3" fill="rgba(255,255,255,0.92)">${esc((label ?? "").toUpperCase())}</text>
  <text x="${w / 2}" y="${h - 24}" text-anchor="middle" font-family="Georgia, serif" font-style="italic" font-size="${Math.round(w / 32)}" fill="rgba(255,255,255,0.8)">photograph coming soon</text>
</svg>`;
  return `data:image/svg+xml;charset=utf-8,${encodeURIComponent(svg)}`;
}
