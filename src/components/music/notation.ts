// ציור תווים (SVG) לכל איורי התווים באתר.
// כללים קבועים: קוראים משמאל לימין, מפתח בתחילת כל חמשה, כיוון קנים לפי הקו האמצעי,
// קווי עזר, וקו סיום כפול בסוף (מימין). לא לצייר תווים ידנית בעמודים – להשתמש כאן.
//
// step = מקום על החמשה: 0 = הקו התחתון, 1 = הרווח הראשון, 8 = הקו העליון, -2 = קו עזר אחד מתחת.
// במפתח סול: דו אמצעי = -2, מי = 0. במפתח פה: סול = 0, דו = 3. במפתח דו (אלט): דו אמצעי = 4.
// צורות המפתחות וראשי התווים: מהגופן Noto Music (רישיון OFL), יחידה אחת = רווח אחד בחמשה.

const GLYPH = {
  "treble": "M1.082 -3.284Q1.025 -3.501 0.988 -3.715Q0.951 -3.928 0.951 -4.149Q0.951 -4.342 0.978 -4.512Q1.004 -4.682 1.054 -4.826Q1.107 -4.99 1.193 -5.135Q1.279 -5.281 1.376 -5.375Q1.472 -5.469 1.546 -5.469Q1.644 -5.469 1.816 -5.121Q1.902 -4.945 1.943 -4.74Q1.984 -4.535 1.984 -4.301Q1.984 -4.01 1.907 -3.721Q1.829 -3.432 1.679 -3.178Q1.529 -2.923 1.32 -2.731L1.464 -2.042Q1.525 -2.05 1.566 -2.054Q1.607 -2.058 1.628 -2.058Q1.878 -2.058 2.075 -1.917Q2.271 -1.775 2.388 -1.546Q2.505 -1.316 2.505 -1.041Q2.505 -0.726 2.343 -0.474Q2.181 -0.221 1.857 -0.103Q1.878 -0.033 1.976 0.48Q2.001 0.603 2.013 0.674Q2.025 0.746 2.03 0.8Q2.034 0.853 2.034 0.923Q2.034 1.128 1.933 1.289Q1.833 1.451 1.663 1.542Q1.492 1.632 1.283 1.632Q1.07 1.632 0.906 1.552Q0.742 1.472 0.648 1.33Q0.554 1.189 0.554 1.005Q0.554 0.808 0.662 0.677Q0.771 0.545 0.972 0.545Q1.144 0.545 1.253 0.67Q1.361 0.795 1.361 0.968Q1.361 1.115 1.259 1.226Q1.156 1.337 0.992 1.337H0.951Q1.058 1.497 1.287 1.497Q1.57 1.497 1.73 1.312Q1.89 1.128 1.89 0.841Q1.89 0.771 1.874 0.654Q1.857 0.537 1.816 0.373Q1.775 0.209 1.753 0.103Q1.73 -0.004 1.722 -0.049Q1.583 -0.008 1.394 -0.008Q1.041 -0.008 0.705 -0.213Q0.377 -0.418 0.189 -0.754Q0 -1.091 0 -1.48Q0 -1.849 0.168 -2.173Q0.336 -2.497 0.584 -2.768Q0.832 -3.038 1.082 -3.284ZM1.193 -3.387Q1.287 -3.436 1.394 -3.569Q1.501 -3.702 1.599 -3.875Q1.697 -4.047 1.759 -4.221Q1.82 -4.395 1.82 -4.535Q1.82 -4.682 1.775 -4.768Q1.73 -4.854 1.62 -4.854Q1.521 -4.854 1.429 -4.764Q1.337 -4.674 1.265 -4.524Q1.193 -4.375 1.152 -4.19Q1.111 -4.006 1.111 -3.813Q1.111 -3.682 1.138 -3.575Q1.164 -3.469 1.193 -3.387ZM1.825 -0.226Q2.226 -0.398 2.226 -0.931Q2.226 -1.107 2.136 -1.253Q2.046 -1.398 1.894 -1.484Q1.743 -1.57 1.554 -1.57ZM1.427 -1.554Q1.316 -1.529 1.218 -1.449Q1.119 -1.369 1.06 -1.257Q1 -1.144 1 -1.017Q1 -0.914 1.054 -0.806Q1.107 -0.697 1.185 -0.631Q1.238 -0.582 1.292 -0.558Q1.353 -0.529 1.353 -0.504Q1.353 -0.492 1.312 -0.48Q1.156 -0.517 1.031 -0.619Q0.906 -0.722 0.834 -0.867Q0.763 -1.013 0.763 -1.177Q0.763 -1.353 0.834 -1.517Q0.906 -1.681 1.035 -1.812Q1.164 -1.943 1.328 -2.009L1.21 -2.628Q0.734 -2.243 0.51 -1.872Q0.287 -1.501 0.287 -1.136Q0.287 -0.869 0.426 -0.64Q0.566 -0.41 0.808 -0.269Q1.05 -0.127 1.353 -0.127Q1.435 -0.127 1.519 -0.144Q1.603 -0.16 1.697 -0.185Z",
  "bass": "M0 -0.504Q0.681 -0.947 0.976 -1.234Q1.173 -1.427 1.324 -1.675Q1.476 -1.923 1.564 -2.198Q1.652 -2.472 1.652 -2.743Q1.652 -2.985 1.579 -3.171Q1.505 -3.358 1.365 -3.465Q1.226 -3.571 1.033 -3.571Q0.959 -3.571 0.879 -3.555Q0.8 -3.538 0.713 -3.506Q0.537 -3.44 0.443 -3.335Q0.348 -3.231 0.348 -3.137Q0.348 -3.1 0.381 -3.083Q0.414 -3.067 0.443 -3.067Q0.484 -3.067 0.545 -3.083Q0.574 -3.091 0.601 -3.096Q0.627 -3.1 0.656 -3.1Q0.812 -3.1 0.91 -3.007Q1.009 -2.915 1.009 -2.763Q1.009 -2.616 0.886 -2.509Q0.763 -2.403 0.595 -2.403Q0.394 -2.403 0.25 -2.53Q0.107 -2.657 0.107 -2.858Q0.107 -3.1 0.242 -3.288Q0.377 -3.477 0.609 -3.583Q0.841 -3.69 1.123 -3.69Q1.435 -3.69 1.681 -3.555Q1.927 -3.419 2.073 -3.184Q2.218 -2.948 2.218 -2.649Q2.218 -2.259 2.001 -1.902Q1.89 -1.718 1.749 -1.554Q1.607 -1.39 1.39 -1.22Q1.173 -1.05 0.845 -0.853Q0.517 -0.656 0.029 -0.414ZM2.612 -3.317Q2.706 -3.317 2.772 -3.251Q2.837 -3.186 2.837 -3.091Q2.837 -2.997 2.772 -2.934Q2.706 -2.87 2.612 -2.87Q2.517 -2.87 2.452 -2.934Q2.386 -2.997 2.386 -3.091Q2.386 -3.186 2.452 -3.251Q2.517 -3.317 2.612 -3.317ZM2.612 -2.415Q2.706 -2.415 2.772 -2.349Q2.837 -2.284 2.837 -2.189Q2.837 -2.095 2.772 -2.032Q2.706 -1.968 2.612 -1.968Q2.517 -1.968 2.452 -2.032Q2.386 -2.095 2.386 -2.189Q2.386 -2.284 2.452 -2.349Q2.517 -2.415 2.612 -2.415Z",
  "alto": "M0 0V-4.1H0.48V0ZM0.722 0V-4.1H0.873V-2.091Q0.947 -2.128 1.029 -2.239Q1.111 -2.349 1.185 -2.495Q1.259 -2.64 1.312 -2.786Q1.365 -2.932 1.378 -3.042Q1.419 -2.759 1.546 -2.597Q1.673 -2.435 1.857 -2.435Q2.042 -2.435 2.132 -2.587Q2.226 -2.739 2.226 -3.178Q2.226 -3.354 2.216 -3.479Q2.206 -3.604 2.181 -3.682Q2.128 -3.862 2.013 -3.938Q1.898 -4.014 1.722 -4.014Q1.628 -4.014 1.574 -3.975Q1.521 -3.936 1.521 -3.899Q1.521 -3.87 1.55 -3.829Q1.579 -3.788 1.611 -3.747Q1.681 -3.665 1.681 -3.596Q1.681 -3.497 1.609 -3.417Q1.538 -3.337 1.402 -3.337Q1.279 -3.337 1.199 -3.426Q1.119 -3.514 1.119 -3.637Q1.119 -3.788 1.22 -3.903Q1.32 -4.018 1.482 -4.084Q1.644 -4.149 1.833 -4.149Q2.095 -4.149 2.304 -4.026Q2.513 -3.903 2.638 -3.686Q2.763 -3.469 2.763 -3.186Q2.763 -3.009 2.724 -2.862Q2.686 -2.714 2.604 -2.595Q2.493 -2.44 2.321 -2.351Q2.148 -2.263 1.956 -2.263Q1.865 -2.263 1.769 -2.286Q1.673 -2.308 1.587 -2.353L1.394 -2.05L1.587 -1.747Q1.681 -1.784 1.779 -1.804Q1.878 -1.825 1.976 -1.825Q2.202 -1.825 2.38 -1.697Q2.558 -1.57 2.661 -1.361Q2.763 -1.152 2.763 -0.898Q2.763 -0.644 2.64 -0.428Q2.517 -0.213 2.308 -0.086Q2.099 0.041 1.833 0.041Q1.488 0.041 1.304 -0.096Q1.119 -0.234 1.119 -0.472Q1.119 -0.595 1.199 -0.683Q1.279 -0.771 1.402 -0.771Q1.538 -0.771 1.609 -0.691Q1.681 -0.611 1.681 -0.513Q1.681 -0.435 1.611 -0.361Q1.574 -0.32 1.548 -0.283Q1.521 -0.246 1.521 -0.213Q1.521 -0.164 1.574 -0.129Q1.628 -0.094 1.722 -0.094Q1.976 -0.094 2.105 -0.281Q2.235 -0.467 2.235 -0.898Q2.235 -1.275 2.148 -1.47Q2.062 -1.665 1.857 -1.665Q1.669 -1.665 1.546 -1.505Q1.423 -1.345 1.386 -1.066Q1.349 -1.267 1.271 -1.456Q1.193 -1.644 1.091 -1.792Q0.988 -1.939 0.873 -2.017V0Z",
  "fermataBelow": "M0.135 0Q0.148 0.221 0.254 0.408Q0.361 0.595 0.533 0.736Q0.705 0.877 0.918 0.955Q1.132 1.033 1.353 1.033Q1.57 1.033 1.779 0.953Q1.989 0.873 2.161 0.732Q2.333 0.59 2.437 0.404Q2.542 0.217 2.554 0H2.698Q2.673 0.295 2.565 0.558Q2.456 0.82 2.28 1.021Q2.103 1.222 1.87 1.337Q1.636 1.451 1.353 1.451Q0.996 1.451 0.703 1.263Q0.41 1.074 0.223 0.746Q0.037 0.418 0 0ZM1.345 0Q1.456 0 1.517 0.062Q1.579 0.123 1.579 0.209Q1.579 0.291 1.513 0.351Q1.447 0.41 1.345 0.41Q1.259 0.41 1.193 0.351Q1.127 0.291 1.127 0.209Q1.127 0.123 1.189 0.062Q1.25 0 1.345 0Z",
  "whole": "M-0.849 -0.004Q-0.849 -0.156 -0.738 -0.271Q-0.627 -0.385 -0.437 -0.451Q-0.246 -0.517 -0.014 -0.517Q0.217 -0.517 0.414 -0.453Q0.611 -0.39 0.73 -0.275Q0.849 -0.16 0.849 -0.004Q0.849 0.156 0.734 0.273Q0.619 0.389 0.428 0.453Q0.238 0.517 0.008 0.517Q-0.221 0.517 -0.416 0.455Q-0.611 0.394 -0.73 0.277Q-0.849 0.16 -0.849 -0.004ZM0.094 0.435Q0.234 0.435 0.285 0.332Q0.336 0.23 0.336 0.09Q0.336 -0.053 0.277 -0.172Q0.217 -0.291 0.119 -0.363Q0.02 -0.435 -0.103 -0.435Q-0.242 -0.435 -0.289 -0.332Q-0.336 -0.23 -0.336 -0.09Q-0.336 0.049 -0.279 0.168Q-0.221 0.287 -0.125 0.361Q-0.029 0.435 0.094 0.435Z",
  "half": "M-0.162 0.553Q-0.359 0.553 -0.484 0.461Q-0.609 0.369 -0.609 0.18Q-0.609 -0.029 -0.492 -0.195Q-0.375 -0.361 -0.187 -0.457Q0.002 -0.553 0.215 -0.553Q0.396 -0.553 0.502 -0.457Q0.609 -0.361 0.609 -0.185Q0.609 0.016 0.502 0.184Q0.396 0.353 0.221 0.453Q0.047 0.553 -0.162 0.553ZM-0.498 0.279Q-0.498 0.32 -0.467 0.353Q-0.437 0.385 -0.383 0.385Q-0.24 0.385 -0.027 0.266Q0.117 0.184 0.234 0.084Q0.351 -0.016 0.42 -0.117Q0.49 -0.217 0.49 -0.287Q0.49 -0.332 0.467 -0.363Q0.445 -0.394 0.387 -0.394Q0.31 -0.394 0.199 -0.344Q0.088 -0.295 -0.033 -0.217Q-0.154 -0.139 -0.26 -0.047Q-0.367 0.045 -0.433 0.131Q-0.498 0.217 -0.498 0.279Z",
  "black": "M-0.162 0.553Q-0.359 0.553 -0.484 0.461Q-0.609 0.369 -0.609 0.18Q-0.609 -0.029 -0.492 -0.195Q-0.375 -0.361 -0.187 -0.457Q0.002 -0.553 0.215 -0.553Q0.396 -0.553 0.502 -0.457Q0.609 -0.361 0.609 -0.185Q0.609 0.016 0.502 0.184Q0.396 0.353 0.221 0.453Q0.047 0.553 -0.162 0.553Z",
  "x": "M-0.01 -0.111 0.51 -0.615 0.617 -0.496 0.113 0 0.609 0.504 0.498 0.615 -0.002 0.119 -0.506 0.615 -0.609 0.488 -0.113 0 -0.617 -0.496 -0.506 -0.607Z"
} as const;

export type Clef = 'treble' | 'bass' | 'alto' | 'perc';
export interface Note {
  /** מקום על החמשה; מערך = אקורד */
  s: number | number[];
  /** משך: 1 שלם, 2 חצי, 4 רבע, 8 שמינית */
  d: 1 | 2 | 4 | 8;
  /** ראש X (מצילות) */
  x?: boolean;
  /** כיוון קנה כפוי (לשני קולות בחמשה אחד) */
  stem?: 'up' | 'down';
  color?: string;
  /** טקסט מעל החמשה (סימון אקורד) / מתחת (מילים) */
  above?: string;
  below?: string;
  /** ארטיקולציה, בצד ראש התו: סטקטו, טנוטו, אקצנט */
  art?: 'stacc' | 'ten' | 'accent';
  /** דינמיקה מתחת לחמשה: p, mf, f; ומילת הבעה נטויה אחריה (dolce) */
  dyn?: string;
  expr?: string;
  /** הוראת נגינה מעל החמשה (pizz., arco) */
  tech?: string;
  /** קשת לגאטו מעל התווים: תחילה וסוף. לתווים שהקנה שלהם למטה */
  slur?: 'start' | 'end';
  /** קרשנדו: מתחיל כאן ונסגר בתו שמסומן end */
  cresc?: 'start' | 'end';
}
/** פריט = תו בודד, או קבוצת שמיניות עם קורה משותפת */
export type Item = Note | Note[];
export interface Staff {
  clef: Clef;
  /** תיבות; כל תיבה = קול אחד או יותר, כל קול = רשימת פריטים */
  bars: Item[][][];
}
export interface Score {
  width: number;
  /** רווח בין קווי החמשה */
  sp: number;
  staves: Staff[];
  /** המרחק בין חמשה לחמשה, ברווחים */
  gap?: number;
  top?: number;
  time?: [number, number];
  /** סוגר בתחילת המערכת */
  group?: 'brace' | 'bracket';
  final?: boolean;
  /** רוחב יחסי לכל תיבה (ברירת מחדל: שווה) */
  widths?: number[];
  /** מפעם, מעל תחילת המערכת */
  tempo?: string;
  ink?: string;
  line?: string;
}

const r = (n: number) => Math.round(n * 100) / 100;
const glyph = (name: keyof typeof GLYPH, x: number, y: number, sp: number, fill: string) =>
  `<path transform="translate(${r(x)} ${r(y)}) scale(${r(sp)})" d="${GLYPH[name]}" fill="${fill}"/>`;

/** מפתח; y = הקו התחתון של החמשה */
export function clef(c: Clef, x: number, y: number, sp: number, fill = '#111111') {
  if (c === 'perc')
    return [0.5, 1.3].map((k) => `<rect x="${r(x + sp * k)}" y="${r(y - 3 * sp)}" width="${r(sp * 0.42)}" height="${2 * sp}" fill="${fill}"/>`).join('');
  return glyph(c, x, y, sp, fill);
}
export const staffLines = (x1: number | string, x2: number | string, y: number, sp: number, color = '#111111', w = 1) =>
  [0, 1, 2, 3, 4].map((i) => `<line x1="${x1}" y1="${r(y - i * sp)}" x2="${x2}" y2="${r(y - i * sp)}" stroke="${color}" stroke-width="${w}"/>`).join('');

/** ראש תו + קווי עזר; y = הקו התחתון */
export function head(step: number, kind: 'whole' | 'half' | 'black' | 'x', x: number, y: number, sp: number, fill = '#111111') {
  const w = sp * (kind === 'whole' ? 1.35 : 1.05);
  let out = '';
  for (let l = -2; l >= step; l -= 2) out += ledger(x, y - (l * sp) / 2, w, sp, fill);
  for (let l = 10; l <= step; l += 2) out += ledger(x, y - (l * sp) / 2, w, sp, fill);
  return out + glyph(kind, x, y - (step * sp) / 2, sp, fill);
}
const ledger = (x: number, y: number, w: number, sp: number, c: string) =>
  `<line x1="${r(x - w)}" y1="${r(y)}" x2="${r(x + w)}" y2="${r(y)}" stroke="${c}" stroke-width="${r(sp * 0.13)}"/>`;

const steps = (n: Note) => (Array.isArray(n.s) ? n.s : [n.s]);
const isUp = (ns: Note[]) => {
  if (ns[0].stem) return ns[0].stem === 'up';
  const all = ns.flatMap(steps).map((s) => s - 4);
  const far = all.reduce((a, b) => (Math.abs(b) > Math.abs(a) || (Math.abs(b) === Math.abs(a) && b > a) ? b : a));
  return far < 0; // על הקו האמצעי – קנה למטה
};

export function score(o: Score): { svg: string; height: number } {
  const { width: W, sp, staves, time, group, final = true } = o;
  const ink = o.ink ?? '#111111', line = o.line ?? ink;
  const top = o.top ?? 3 * sp;
  const gap = (o.gap ?? 5) * sp;
  const lw = Math.max(sp * 0.09, 0.6);
  const x0 = group ? sp * 1.5 : 0;
  const base = (i: number) => top + 4 * sp + i * (4 * sp + gap); // הקו התחתון
  const yTop = top, yBot = base(staves.length - 1);
  const right = W - lw / 2;
  let out = '';
  const vline = (x: number, w = lw, y1 = yTop, y2 = yBot) =>
    `<line x1="${r(x)}" y1="${r(y1 - lw / 2)}" x2="${r(x)}" y2="${r(y2 + lw / 2)}" stroke="${ink}" stroke-width="${r(w)}"/>`;

  staves.forEach((_, i) => (out += staffLines(r(x0), r(W), base(i), sp, line, r(lw))));
  if (staves.length > 1) out += vline(x0 + lw / 2);
  if (group === 'bracket') {
    out += vline(x0 - sp * 0.7, sp * 0.45, yTop - sp * 0.3, yBot + sp * 0.3);
    for (const [y, d] of [[yTop - sp * 0.3, -1], [yBot + sp * 0.3, 1]])
      out += `<path d="M${r(x0 - sp * 0.9)} ${r(y)} Q${r(x0 - sp * 0.1)} ${r(y)} ${r(x0 + sp * 0.3)} ${r(y + d * sp * 0.7)}" fill="none" stroke="${ink}" stroke-width="${r(sp * 0.2)}"/>`;
  }
  if (group === 'brace') {
    const h = yBot - yTop, m = (yTop + yBot) / 2, a = x0 - sp * 0.4, b = x0 - sp * 1.45;
    out += `<path d="M${r(a)} ${r(yTop)} C${r(b - sp * 0.4)} ${r(yTop + h * 0.12)} ${r(a + sp * 0.2)} ${r(yTop + h * 0.38)} ${r(b)} ${r(m)} C${r(a + sp * 0.2)} ${r(yBot - h * 0.38)} ${r(b - sp * 0.4)} ${r(yBot - h * 0.12)} ${r(a)} ${r(yBot)} C${r(b + sp * 0.2)} ${r(yBot - h * 0.15)} ${r(a + sp * 0.6)} ${r(yBot - h * 0.36)} ${r(b)} ${r(m)} C${r(a + sp * 0.6)} ${r(yTop + h * 0.36)} ${r(b + sp * 0.2)} ${r(yTop + h * 0.15)} ${r(a)} ${r(yTop)} Z" fill="${ink}"/>`;
  }

  let x = x0 + sp * 0.5;
  staves.forEach((s, i) => (out += clef(s.clef, x, base(i), sp, ink)));
  x += sp * 3.3;
  if (time) {
    staves.forEach((_, i) =>
      time.forEach((n, k) => (out += `<text x="${r(x + sp * 0.9)}" y="${r(base(i) - (k ? 0.06 : 2.06) * sp)}" text-anchor="middle" font-family="'Times New Roman', Georgia, serif" font-weight="700" font-size="${r(sp * 2.85)}" fill="${ink}">${n}</text>`)));
    x += sp * 2.2;
  }

  const serif = "direction=\"ltr\" font-family=\"'Times New Roman', Georgia, serif\"";
  if (o.tempo) out += `<text x="${r(x0 + sp * 3.8)}" y="${r(top - sp * 2.4)}" ${serif} font-weight="700" font-size="${r(sp * 1.9)}" fill="${ink}">${o.tempo}</text>`;
  const open = staves.map(() => ({ slur: null as null | [number, number], hair: 0 }));
  const n = staves[0].bars.length;
  const w = o.widths ?? staves[0].bars.map(() => 1);
  const unit = (right - (final ? sp * 0.9 : 0) - x) / w.reduce((a, b) => a + b, 0);
  const beats = time ? time[0] / time[1] : 1;
  for (let b = 0; b < n; b++) {
    const barW = unit * w[b];
    const bx = x + unit * w.slice(0, b).reduce((a, c) => a + c, 0);
    const pad = sp * 1.7;
    // ריווח כמו בהוצאה לאור: תו קצר מקבל יותר מחלקו היחסי, וכל הקולות והחמשות מיושרים זה לזה
    const on = new Set([0, beats]);
    staves.forEach((st) => st.bars[b].forEach((v) => { let t = 0; v.flat().forEach((nt) => on.add((t += 1 / nt.d))); }));
    const ts = [...on].sort((p, q) => p - q);
    const cum = [0];
    ts.slice(1).forEach((t, k) => cum.push(cum[k] + (t - ts[k]) ** 0.55));
    const at = (t: number) => bx + pad + (cum[ts.indexOf(t)] / cum[cum.length - 1]) * (barW - pad);
    staves.forEach((st, i) => {
      const y = base(i);
      for (const voice of st.bars[b]) {
        let t = 0;
        for (const item of voice) {
          const ns = Array.isArray(item) ? item : [item];
          const up = isUp(ns);
          const xs = ns.map((nt) => { const v = at(t); t += 1 / nt.d; return v; });
          const stemX = (k: number) => xs[k] + (up ? 1 : -1) * sp * 0.54;
          const near = ns.map((nt) => y - ((up ? Math.min(...steps(nt)) : Math.max(...steps(nt))) * sp) / 2);
          const farY = ns.map((nt) => y - ((up ? Math.max(...steps(nt)) : Math.min(...steps(nt))) * sp) / 2);
          const dir = up ? -1 : 1;
          let ends = farY.map((v) => v + dir * 3.5 * sp);
          if (ns.length > 1) {
            // קורה: שיפוע מתון, ואף קנה לא קצר משלושה רווחים
            const last = ns.length - 1;
            const slope = Math.max(-sp * 0.6, Math.min(sp * 0.6, farY[last] - farY[0]));
            const lin = xs.map((v) => ((v - xs[0]) / (xs[last] - xs[0])) * slope);
            const off = up ? Math.min(...farY.map((v, k) => v - lin[k])) - 3.1 * sp : Math.max(...farY.map((v, k) => v - lin[k])) + 3.1 * sp;
            ends = lin.map((v) => off + v);
            const th = sp * 0.5 * -dir, c = ns[0].color ?? ink;
            out += `<path d="M${r(stemX(0) - lw / 2)} ${r(ends[0])} L${r(stemX(last) + lw / 2)} ${r(ends[last])} v${r(th)} L${r(stemX(0) - lw / 2)} ${r(ends[0] + th)} Z" fill="${c}"/>`;
          }
          ns.forEach((nt, k) => {
            const c = nt.color ?? ink;
            const kind = nt.x ? 'x' : nt.d === 1 ? 'whole' : nt.d === 2 ? 'half' : 'black';
            steps(nt).forEach((s) => (out += head(s, kind, xs[k], y, sp, c)));
            if (nt.d !== 1) out += `<line x1="${r(stemX(k))}" y1="${r(near[k])}" x2="${r(stemX(k))}" y2="${r(ends[k])}" stroke="${c}" stroke-width="${r(sp * 0.13)}"/>`;
            const hi = Math.max(...steps(nt)), lo = Math.min(...steps(nt));
            if (nt.art) {
              // סטקטו וטנוטו נכנסים לרווח הקרוב; אקצנט תמיד מעל החמשה
              let a = up ? lo - 2 : hi + 2;
              if (a % 2 === 0 && a >= 0 && a <= 8) a += up ? -1 : 1;
              if (nt.art === 'accent') a = Math.max(hi + 2.4, 10);
              const ay = y - (a * sp) / 2;
              out += nt.art === 'stacc' ? `<circle cx="${r(xs[k])}" cy="${r(ay)}" r="${r(sp * 0.2)}" fill="${c}"/>`
                : nt.art === 'ten' ? `<line x1="${r(xs[k] - sp * 0.55)}" y1="${r(ay)}" x2="${r(xs[k] + sp * 0.55)}" y2="${r(ay)}" stroke="${c}" stroke-width="${r(sp * 0.18)}"/>`
                : `<path d="M${r(xs[k] - sp * 0.7)} ${r(ay - sp * 0.42)} L${r(xs[k] + sp * 0.7)} ${r(ay)} L${r(xs[k] - sp * 0.7)} ${r(ay + sp * 0.42)}" fill="none" stroke="${c}" stroke-width="${r(sp * 0.17)}"/>`;
            }
            if (nt.slur) {
              const sy = y - (hi * sp) / 2 - sp * 0.95, from = open[i].slur;
              if (nt.slur === 'start') open[i].slur = [xs[k], sy];
              else if (from) {
                const m = (from[0] + xs[k]) / 2, h = Math.min(from[1], sy) - sp * 2.5;
                out += `<path d="M${r(from[0])} ${r(from[1])} Q${r(m)} ${r(h)} ${r(xs[k])} ${r(sy)} Q${r(m)} ${r(h + sp * 0.5)} ${r(from[0])} ${r(from[1])} Z" fill="${ink}" stroke="${ink}" stroke-width="${r(sp * 0.08)}"/>`;
              }
            }
            if (nt.cresc === 'start') open[i].hair = xs[k] - sp * 0.3;
            if (nt.cresc === 'end') {
              const a = open[i].hair, b2 = xs[k] - sp * 1.5, hy = y + sp * 2.75;
              out += `<path d="M${r(b2)} ${r(hy - sp * 0.65)} L${r(a)} ${r(hy)} L${r(b2)} ${r(hy + sp * 0.65)}" fill="none" stroke="${ink}" stroke-width="${r(Math.max(sp * 0.13, 0.5))}"/>`;
            }
            if (nt.dyn) out += `<text x="${r(xs[k])}" y="${r(y + sp * 3.3)}" text-anchor="middle" ${serif} font-style="italic" font-weight="700" font-size="${r(sp * 2.4)}" fill="${ink}">${nt.dyn}</text>`;
            if (nt.expr) out += `<text x="${r(xs[k] + sp * 1.3)}" y="${r(y + sp * 3.2)}" ${serif} font-style="italic" font-size="${r(sp * 1.8)}" fill="${ink}">${nt.expr}</text>`;
            if (nt.tech) out += `<text x="${r(xs[k] + sp * 1.3)}" y="${r(y - sp * 4.9)}" ${serif} font-style="italic" font-size="${r(sp * 1.8)}" fill="${ink}">${nt.tech}</text>`;
            if (nt.above) out += `<text x="${r(xs[k] - sp * 0.6)}" y="${r(y - 6.1 * sp)}" font-family="Heebo, sans-serif" font-weight="700" font-size="${r(sp * 2)}" fill="${ink}">${nt.above}</text>`;
            if (nt.below) out += `<text x="${r(xs[k])}" y="${r(y + 3.4 * sp)}" text-anchor="middle" font-family="Heebo, sans-serif" font-size="${r(sp * 1.9)}" fill="${ink}">${nt.below}</text>`;
          });
        }
      }
    });
    if (b < n - 1) out += vline(bx + barW);
  }
  if (final) out += vline(W - sp * 0.95) + vline(W - sp * 0.25, sp * 0.5);
  else out += vline(right);
  return { svg: out, height: yBot + 3 * sp };
}

// ---- רביעיית מיתרים: דו מז׳ור, סול 7, דו מז׳ור. מ-p דרך קרשנדו אל f ----
const pulse = (s: number, first: Partial<Note>): Item[] =>
  [0, 1].map((g) => [0, 1, 2, 3].map((k) => ({ s, d: 8, art: 'stacc', ...(g + k === 0 ? first : {}) }) as Note));
const last = (s: number, more: Partial<Note> = {}): Item[][] => [[{ s, d: 1, art: 'accent', dyn: 'f', cresc: 'end', ...more }]];
export const QUARTET: Staff[] = [
  { clef: 'treble', bars: [
    [[{ s: 7, d: 4, slur: 'start', dyn: 'p', expr: 'dolce' }, [{ s: 8, d: 8 }, { s: 9, d: 8 }], { s: 7, d: 4, slur: 'end' }, { s: 5, d: 4, art: 'stacc' }]],
    [[[{ s: 6, d: 8, art: 'stacc', cresc: 'start' }, { s: 6, d: 8, art: 'stacc' }, { s: 8, d: 8, art: 'stacc' }, { s: 8, d: 8, art: 'stacc' }], { s: 6, d: 4, art: 'ten' }, { s: 4, d: 4, art: 'ten' }]],
    last(5)] },
  { clef: 'treble', bars: [[pulse(2, { dyn: 'p' })], [pulse(1, { cresc: 'start' })], last(0)] },
  { clef: 'alto', bars: [
    [[{ s: 4, d: 2, slur: 'start', dyn: 'p' }, { s: 6, d: 2, slur: 'end' }]],
    [[{ s: 3, d: 2, art: 'ten', cresc: 'start' }, { s: 5, d: 2, art: 'ten' }]],
    last(4)] },
  { clef: 'bass', bars: [
    [[{ s: 3, d: 4, dyn: 'p', tech: 'pizz.' }, { s: 7, d: 4 }, { s: 3, d: 4 }, { s: 7, d: 4 }]],
    [[{ s: 0, d: 4, cresc: 'start' }, { s: 4, d: 4 }, { s: 0, d: 4 }, { s: 0, d: 4 }]],
    last(3, { tech: 'arco' })] },
];

// ---- איורים קטנים לכרטיסי הקורסים ----
const q = (...s: number[]): Item[] => s.map((v) => ({ s: v, d: 4 }));
const wh = (s: number): Item[][][] => [[[{ s, d: 1 }]]];
const groove: Item[][] = [
  [[9, 9, 9, 9], [9, 9, 9, 9]].map((g) => g.map((s) => ({ s, d: 8, x: true, stem: 'up' }) as Note)),
  [1, 5, 1, 5].map((s) => ({ s, d: 4, stem: 'down' }) as Note),
];
const base = { width: 180, time: [4, 4] as [number, number], line: '#8a867e' };
export const MINI = {
  /** צ׳ארט: מנגינה עם סימוני אקורדים, C ואז G */
  chart: { ...base, sp: 7, top: 30, staves: [{ clef: 'treble', bars: [[[{ s: 0, d: 4, above: 'C' }, { s: 2, d: 4 }, { s: 4, d: 4, above: 'G' }, { s: 6, d: 4 }]]] }] },
/** ימין: אקורדים. שמאל: ליווי שבור בשמיניות. דו מז׳ור (דו-מי-סול), ואז סול מז׳ור (סול-סי-רה) */
  piano: { ...base, sp: 5, top: 14, gap: 4.5, group: 'brace', staves: [
    { clef: 'treble', bars: [[[{ s: [0, 2, 5], d: 2 }, { s: [-1, 2, 4], d: 4 }, { s: [-1, 2, 4], d: 4 }]]] },
    { clef: 'bass', bars: [[[[3, 7, 5, 7], [0, 4, 2, 4]].map((g) => g.map((s) => ({ s, d: 8 }) as Note))]] }] },
  drums: { ...base, sp: 7, top: 30, staves: [{ clef: 'perc', bars: [groove] }] },
  bass: { ...base, sp: 7, top: 30, staves: [{ clef: 'bass', bars: [[q(3, 3, 0, 1)]] }] },
  voice: { ...base, sp: 7, top: 30, staves: [{ clef: 'treble', bars: [[[{ s: 2, d: 4, below: 'la' }, { s: 3, d: 4, below: 'la' }, { s: 2, d: 2, below: 'la' }]]] }] },
  /** סופרן-אלט / טנור-בס: דו מז׳ור, סול מז׳ור */
  choir: { ...base, sp: 4, top: 12, gap: 7, group: 'bracket', staves: [
    { clef: 'treble', bars: [[[{ s: 5, d: 2, stem: 'up' }, { s: 4, d: 2, stem: 'up' }], [{ s: 0, d: 2, stem: 'down' }, { s: -1, d: 2, stem: 'down' }]]] },
    { clef: 'bass', bars: [[[{ s: 7, d: 2, stem: 'up' }, { s: 7, d: 2, stem: 'up' }], [{ s: 3, d: 2, stem: 'down' }, { s: 0, d: 2, stem: 'down' }]]] }] },
  /** שני כינורות, ויולה (מפתח אלט), צ׳לו */
  quartet: { ...base, sp: 2.35, top: 7, gap: 5.2, group: 'bracket', widths: [1, 0.36], staves: QUARTET.map((st, i) => ({ ...st, bars: [st.bars[1], st.bars[2].map((v) => v.map((n) => ({ ...(n as Note), tech: undefined, ...(i ? { art: undefined } : {}) })))] })) },
  orchestra: { ...base, sp: 2.3, top: 7, gap: 3.4, group: 'bracket', staves: [
    { clef: 'treble', bars: [[q(9, 7, 5, 7)]] }, { clef: 'treble', bars: wh(7) }, { clef: 'treble', bars: wh(5) },
    { clef: 'alto', bars: wh(6) }, { clef: 'bass', bars: [[q(3, 3, 3, 3)]] }] },
  playback: { ...base, sp: 7, top: 30, staves: [{ clef: 'treble', bars: [[q(0, 2, 5, 4)]] }] },
} satisfies Record<string, Score>;
export type MiniName = keyof typeof MINI;
