// One illustration per roadmap stage, in the site's clay style (ink outlines, pastel fills, soft floor shadow).
// viewBox 0 0 220 150. Classes come from the site styles: f-* fills, s-ink / s-thin strokes, float / sway / twinkle motion.
const star = (x: number, y: number, s: number, c: string, d = 0) =>
  `<g transform="translate(${x} ${y}) scale(${s})"><path class="twinkle ${c} s-ink" stroke-width="1.3" style="--d:${d}s" d="M0 -9 C1 -2 2 -1 9 0 C2 1 1 2 0 9 C-1 2 -2 1 -9 0 C-2 -1 -1 -2 0 -9Z"/></g>`;
const dot = (x: number, y: number, c: string, d = 0) => `<circle class="twinkle ${c}" style="--d:${d}s" cx="${x}" cy="${y}" r="3"/>`;
const wrap = (inner: string, label = "") =>
  `<svg class="ill stage-art" viewBox="0 0 220 150" aria-hidden="true"${label}>` +
  `<circle class="f-surface" opacity=".55" cx="178" cy="34" r="40"/><circle class="f-surface" opacity=".4" cx="34" cy="122" r="30"/>` + inner + `</svg>`;
const shade = (cx: number, rx: number) => `<ellipse class="shade" cx="${cx}" cy="140" rx="${rx}" ry="6"/>`;

export const STAGE_ART: Record<string, string> = {
  // 1. Understand the system: a schoolhouse, a stack of books and a globe
  understand: wrap(
    shade(112, 82) +
    // schoolhouse
    `<g transform="translate(122 46)">
      <path class="f-peach s-ink" d="M-4 34 L38 6 L80 34 Z"/>
      <rect class="f-white s-ink" x="2" y="34" width="72" height="56" rx="3"/>
      <rect class="f-white s-ink" x="28" y="12" width="20" height="20" rx="2"/><circle class="f-butter s-ink" cx="38" cy="22" r="5.5"/><path class="s-ink nf" stroke-width="1.4" d="M38 22v-3M38 22l2.4 1.4"/>
      <path class="s-ink nf" d="M38 12V0"/><g class="sway" style="--d:-.6s"><path class="f-rose s-ink" d="M38 0 l14 4.5 -14 4.5z"/></g>
      <rect class="f-sky s-ink" x="10" y="44" width="14" height="14" rx="2"/><path class="s-thin" d="M17 44v14M10 51h14"/>
      <rect class="f-sky s-ink" x="52" y="44" width="14" height="14" rx="2"/><path class="s-thin" d="M59 44v14M52 51h14"/>
      <path class="f-butter s-ink" d="M30 90 V70 a8 8 0 0 1 16 0 V90 Z"/>
    </g>` +
    // books
    `<g transform="translate(26 92)">
      <rect class="f-lav s-ink" x="0" y="30" width="96" height="16" rx="3"/><path class="f-white s-ink" d="M84 30.8h10v14.4h-10z"/><path class="s-thin" d="M86 35h7M86 40h7"/>
      <rect class="f-mint s-ink" x="8" y="14" width="86" height="16" rx="3"/><path class="f-white s-ink" d="M10 14.8h-1v14.4h10V14.8z"/><path class="s-thin" d="M12 19h5M12 24h5"/>
      <rect class="f-rose s-ink" x="2" y="-2" width="80" height="16" rx="3"/><path class="f-white s-ink" d="M70 -1.2h10v14.4h-10z"/><rect class="f-white" opacity=".7" x="12" y="3" width="30" height="5" rx="2.5"/>
    </g>` +
    // globe
    `<g class="float" style="--d:-1.2s"><g transform="translate(66 56)">
      <path class="s-ink nf" stroke-width="2.4" d="M-27 2 a27 27 0 0 0 42 23"/><path class="s-ink nf" stroke-width="2.4" d="M-2 28v8"/><rect class="f-butter s-ink" x="-14" y="34" width="24" height="6" rx="3"/>
      <circle class="f-sky s-ink" r="22"/>
      <path class="f-mint s-ink" stroke-width="1.4" d="M-15 -10c4-5 10-6 13-3s1 7 5 8 6 6 2 10-9 2-12 6-7 2-9-3-3-14 1-18z"/>
      <path class="f-mint s-ink" stroke-width="1.4" d="M8 -18c5 1 10 5 11 10-3 1-6-2-9-1s-4-3-5-5 1-4 3-4z"/>
      <path class="s-thin" d="M-22 0a22 9 0 0 0 44 0"/><path class="shine" d="M-14 -14a17 17 0 0 1 9 -6 a12 12 0 0 0 -9 6z"/>
    </g></g>` +
    star(18, 34, .9, "f-butter", .3) + star(108, 18, .7, "f-lav", 1.1) + dot(200, 92, "f-rose", .6)
  ),

  // 2. Build your academic base: report card with grades, an AP sticker, a medal and a pencil
  academics: wrap(
    shade(104, 78) +
    `<g transform="rotate(-4 80 78)">
      <rect class="f-white s-ink" x="34" y="18" width="98" height="116" rx="8"/>
      <path class="f-mint s-ink" d="M34 30a12 12 0 0 1 12-12h74a12 12 0 0 1 12 12v8H34z"/>
      <rect class="f-white" opacity=".75" x="46" y="25" width="40" height="6" rx="3"/>
      <path class="s-thin" d="M46 54h44M46 74h44M46 94h44M46 114h30"/>
      <circle class="f-mint s-ink" cx="112" cy="54" r="9"/><text class="t" x="107.5" y="58.5" font-size="12">A</text>
      <circle class="f-lav s-ink" cx="112" cy="74" r="9"/><text class="t" x="107.5" y="78.5" font-size="12">A</text>
      <circle class="f-butter s-ink" cx="112" cy="94" r="9"/><text class="t" x="105" y="98.5" font-size="11">B+</text>
      <path class="s-ink nf" stroke-width="1.6" d="M104 116 l5 5 10-11"/>
    </g>` +
    `<g class="float" style="--d:-.4s"><g transform="translate(26 112) rotate(-12)"><circle class="f-rose s-ink" r="15"/><text class="t" x="-9" y="5" font-size="13">AP</text></g></g>` +
    // medal
    `<g class="sway" style="--d:-1.4s"><g transform="translate(170 26)">
      <path class="f-lav s-ink" d="M-12 0 L-2 22 H6 L-4 0Z"/><path class="f-mint s-ink" d="M12 0 L2 22 H-6 L4 0Z"/>
      <circle class="f-butter s-ink" cx="0" cy="36" r="15"/><circle class="s-thin" cx="0" cy="36" r="10"/>
      <path class="f-white s-ink" stroke-width="1.2" d="M0 29l2.2 4.6 5 .6-3.7 3.4 1 5-4.5-2.5-4.5 2.5 1-5-3.7-3.4 5-.6z"/>
    </g></g>` +
    // pencil
    `<g transform="translate(150 104) rotate(-38)">
      <rect class="f-butter s-ink" x="0" y="-6" width="54" height="12" rx="2"/><path class="s-thin" d="M4 0h44"/>
      <path class="f-peach-soft s-ink" d="M54 -6 L68 0 L54 6Z"/><path class="f-ink" d="M64 -1.7 L68 0 64 1.7Z"/>
      <rect class="f-rose s-ink" x="-10" y="-6" width="10" height="12" rx="3"/><rect class="f-lav s-ink" x="-2" y="-6" width="5" height="12"/>
    </g>` +
    star(196, 104, .8, "f-mint", .9) + star(150, 70, .55, "f-rose", .2)
  ),

  // 3. Take your tests: answer sheet, stopwatch, headphones
  tests: wrap(
    shade(110, 80) +
    `<g transform="rotate(3 76 80)">
      <rect class="f-white s-ink" x="28" y="22" width="92" height="112" rx="8"/>
      <rect class="f-lav s-ink" x="38" y="32" width="72" height="12" rx="4"/>
      ${[0, 1, 2, 3, 4].map(r => [0, 1, 2, 3].map(c => {
        const filled = (r === 0 && c === 1) || (r === 1 && c === 3) || (r === 2 && c === 0) || (r === 3 && c === 2) || (r === 4 && c === 1);
        return `<circle class="${filled ? "f-ink" : "f-white"} s-ink" stroke-width="1.3" cx="${50 + c * 16}" cy="${58 + r * 15}" r="4.6"/>`;
      }).join("")).join("")}
      <path class="s-thin" d="M38 58h-2M38 73h-2M38 88h-2M38 103h-2M38 118h-2"/>
    </g>` +
    // stopwatch
    `<g transform="translate(160 66)">
      <rect class="f-rose s-ink" x="-5" y="-38" width="10" height="9" rx="2"/><path class="s-ink nf" stroke-width="2.4" d="M18 -24l5-5"/>
      <circle class="f-butter s-ink" r="30"/><circle class="f-white s-ink" r="23"/>
      <path class="s-thin" d="M0 -19v4M0 15v4M-19 0h4M15 0h4"/>
      <path class="f-mint" opacity=".8" d="M0 0 V-20 A20 20 0 0 1 17.3 10 Z"/>
      <g class="tick-hand"><path class="s-ink nf" stroke-width="2.2" d="M0 0V-16"/></g><circle class="f-ink" r="2.8"/>
    </g>` +
    // headphones
    `<g class="float" style="--d:-2s"><g transform="translate(150 112)">
      <path class="s-ink nf" stroke-width="3" d="M-22 8 a22 20 0 0 1 44 0"/>
      <rect class="f-lav s-ink" x="-28" y="4" width="12" height="20" rx="5"/><rect class="f-lav s-ink" x="16" y="4" width="12" height="20" rx="5"/>
    </g></g>` +
    star(20, 36, .8, "f-butter", .5) + dot(132, 18, "f-lav", 1.2)
  ),

  // 4. Choose your colleges: folded map with pins and a magnifying glass
  choose: wrap(
    shade(110, 84) +
    `<g transform="translate(26 30)">
      <path class="f-mint-soft s-ink" d="M0 12 L46 0 L92 12 L138 0 V92 L92 104 L46 92 L0 104 Z"/>
      <path class="f-lav-soft" d="M46 0 L92 12 V104 L46 92 Z"/><path class="s-ink nf" d="M46 0 V92 M92 12 V104"/>
      <path class="s-ink nf" stroke-width="1.6" stroke-dasharray="3 5" stroke-linecap="round" d="M14 84 C34 70 30 52 52 50 S84 70 104 44 S126 28 128 20"/>
      <path class="f-mint" opacity=".8" d="M8 30 q14 -10 26 0 q-6 14 -26 0z"/><path class="f-sky" opacity=".9" d="M100 74 q16 -12 30 0 q-14 14 -30 0z"/>
    </g>` +
    // pins
    `<g class="float" style="--d:-.2s"><g transform="translate(40 108)"><path class="f-sky s-ink" d="M0 0 C-10 -10 -10 -24 0 -24 S10 -10 0 0Z"/><circle class="f-white s-ink" stroke-width="1.2" cx="0" cy="-15" r="3.5"/></g></g>` +
    `<g class="float" style="--d:-1.4s"><g transform="translate(78 82)"><path class="f-butter s-ink" d="M0 0 C-10 -10 -10 -24 0 -24 S10 -10 0 0Z"/><circle class="f-white s-ink" stroke-width="1.2" cx="0" cy="-15" r="3.5"/></g></g>` +
    `<g class="float" style="--d:-.8s"><g transform="translate(152 52)"><path class="f-rose s-ink" d="M0 0 C-12 -12 -12 -28 0 -28 S12 -12 0 0Z"/><path class="f-white s-ink" stroke-width="1.1" d="M0 -11 c-6 -4 -6 -9 -2.5 -10 2 -.5 2.5 1 2.5 2 0 -1 .5 -2.5 2.5 -2 3.5 1 3.5 6 -2.5 10z"/></g></g>` +
    // magnifier with a college inside
    `<g transform="translate(150 98)">
      <path class="s-ink nf" stroke-width="7" d="M16 16 L36 34"/><path class="f-rose" d="M18.5 18 l15 13.5 a3 3 0 0 1 -4 4 l-14 -13z"/>
      <circle class="f-white s-ink" r="24"/><circle class="f-sky-soft" r="19"/>
      <path class="f-white s-ink" stroke-width="1.2" d="M-12 -2 L0 -11 L12 -2 Z"/><rect class="f-white s-ink" stroke-width="1.2" x="-11" y="-2" width="22" height="14"/>
      <path class="s-ink nf" stroke-width="1.2" d="M-6 0v10M0 0v10M6 0v10"/>
      <path class="shine" d="M-15 -10a17 17 0 0 1 8 -7 a12 12 0 0 0 -8 7z"/>
    </g>` +
    star(196, 22, .8, "f-butter", .4) + dot(20, 30, "f-rose", 1)
  ),

  // 5. Apply: laptop with the application form and a paper plane taking off
  apply: wrap(
    shade(104, 84) +
    `<g transform="translate(22 38)">
      <rect class="f-white s-ink" x="10" y="0" width="128" height="82" rx="8"/>
      <path class="f-lav s-ink" d="M10 8a8 8 0 0 1 8 -8h112a8 8 0 0 1 8 8v8H10z"/>
      <circle class="f-white" cx="22" cy="8" r="2.4"/><circle class="f-white" cx="30" cy="8" r="2.4"/><circle class="f-white" cx="38" cy="8" r="2.4"/>
      <rect class="f-mint s-ink" stroke-width="1.3" x="22" y="26" width="10" height="10" rx="2.5"/><path class="s-ink nf" stroke-width="1.4" d="M24.5 31l2 2 3.5-4"/><path class="s-thin" d="M40 31h56"/>
      <rect class="f-mint s-ink" stroke-width="1.3" x="22" y="44" width="10" height="10" rx="2.5"/><path class="s-ink nf" stroke-width="1.4" d="M24.5 49l2 2 3.5-4"/><path class="s-thin" d="M40 49h44"/>
      <rect class="f-white s-ink" stroke-width="1.3" x="22" y="62" width="10" height="10" rx="2.5"/><path class="s-thin" d="M40 67h50"/>
      <rect class="f-rose s-ink" stroke-width="1.3" x="100" y="60" width="30" height="14" rx="7"/>
      <path class="f-sky-soft s-ink" d="M0 82 H148 L158 96 H-10 Z"/><path class="s-thin" d="M58 89h32"/>
    </g>` +
    // plane and trail
    `<path class="s-ink nf" stroke-width="1.6" stroke-dasharray="3 6" stroke-linecap="round" d="M118 70 C140 60 146 40 168 34"/>` +
    `<g class="float" style="--d:-.6s"><g transform="translate(176 28) rotate(-18)">
      <path class="f-white s-ink" d="M-20 -10 L20 0 L-20 10 L-12 0 Z"/><path class="f-sky s-ink" stroke-width="1.3" d="M-12 0 L20 0 L-6 6 Z"/>
    </g></g>` +
    // envelope
    `<g class="float" style="--d:-1.8s"><g transform="translate(186 108) rotate(8)">
      <rect class="f-butter s-ink" x="-16" y="-11" width="32" height="22" rx="3"/><path class="s-ink nf" d="M-16 -9 L0 3 L16 -9"/>
    </g></g>` +
    star(24, 30, .8, "f-rose", .3) + dot(150, 14, "f-mint", 1)
  ),

  // 6. Pay for college: scholarship certificate with a seal, a stack of coins and a calculator
  aid: wrap(
    shade(110, 84) +
    `<g transform="rotate(-5 84 66)">
      <rect class="f-white s-ink" x="24" y="22" width="112" height="78" rx="6"/>
      <rect class="nf s-thin" x="31" y="29" width="98" height="64" rx="3"/>
      <rect class="f-butter" x="44" y="40" width="72" height="8" rx="4"/>
      <path class="s-thin" d="M44 60h72M44 70h56M44 80h40"/>
      <g transform="translate(118 92)"><path class="f-rose s-ink" d="M-7 4 L-11 22 L-3 17 L0 24 L3 4Z"/><path class="f-rose s-ink" d="M7 4 L11 22 L3 17 L0 24 L-3 4Z"/><circle class="f-rose s-ink" r="11"/><circle class="f-white" opacity=".55" r="6"/></g>
    </g>` +
    // coins
    `<g transform="translate(166 120)">
      ${[0, 1, 2, 3].map(i => `<g transform="translate(0 ${-i * 9})"><ellipse class="f-butter s-ink" cx="0" cy="4" rx="22" ry="7"/><ellipse class="f-butter s-ink" cx="0" cy="0" rx="22" ry="7"/></g>`).join("")}
      <text class="t" x="-4.5" y="-23" font-size="11">$</text>
    </g>` +
    `<g class="float" style="--d:-1s"><g transform="translate(188 46)"><ellipse class="f-butter s-ink" rx="13" ry="13"/><circle class="s-thin" r="9"/><text class="t" x="-4" y="5" font-size="12">$</text></g></g>` +
    // calculator
    `<g transform="translate(30 104) rotate(-10)">
      <rect class="f-lav s-ink" x="0" y="0" width="34" height="42" rx="6"/><rect class="f-white s-ink" stroke-width="1.2" x="5" y="5" width="24" height="9" rx="2"/>
      ${[0, 1, 2].map(r => [0, 1, 2].map(c => `<rect class="${r === 2 && c === 2 ? "f-rose" : "f-white"}" x="${6 + c * 8}" y="${19 + r * 7}" width="6" height="5" rx="1.5"/>`).join("")).join("")}
    </g>` +
    star(20, 30, .8, "f-mint", .2) + star(148, 18, .6, "f-butter", 1.1)
  ),

  // 7. Get your student visa: passport, I-20 and a stamp
  visa: wrap(
    shade(110, 82) +
    // I-20
    `<g transform="rotate(6 128 76)">
      <rect class="f-white s-ink" x="96" y="20" width="84" height="108" rx="6"/>
      <text class="t" x="106" y="42" font-size="15">I-20</text>
      <path class="s-thin" d="M106 56h64M106 66h58M106 76h64M106 86h44"/>
      <rect class="f-ink" x="106" y="100" width="2" height="16"/><rect class="f-ink" x="111" y="100" width="4" height="16"/><rect class="f-ink" x="118" y="100" width="1.5" height="16"/><rect class="f-ink" x="122" y="100" width="3" height="16"/><rect class="f-ink" x="128" y="100" width="1.5" height="16"/><rect class="f-ink" x="132" y="100" width="4" height="16"/>
      <circle class="nf" stroke="#C95F95" stroke-width="2" stroke-dasharray="2 3" cx="152" cy="106" r="15"/><path fill="#C95F95" opacity=".85" d="M144 106 l16 -4 -11 9 -2 -3z"/>
    </g>` +
    // passport
    `<g transform="rotate(-8 64 80)">
      <rect class="f-lav s-ink" x="26" y="30" width="72" height="98" rx="7"/><rect class="f-sky" x="30" y="34" width="6" height="90" rx="2"/>
      <circle class="f-sky-soft s-ink" cx="64" cy="70" r="17"/><path class="s-ink nf" stroke-width="1.3" d="M47 70h34M64 53c-6 5-8 11-8 17s2 12 8 17c6-5 8-11 8-17s-2-12-8-17"/>
      <rect class="f-butter" x="46" y="98" width="36" height="5" rx="2.5"/><rect class="f-butter" opacity=".7" x="52" y="108" width="24" height="4" rx="2"/>
    </g>` +
    // stamp
    `<g class="float" style="--d:-.9s"><g transform="translate(178 34) rotate(18)">
      <rect class="f-rose s-ink" x="-14" y="8" width="28" height="10" rx="3"/><path class="f-white s-ink" d="M-6 8 V-4 a6 6 0 0 1 12 0 V8 Z"/><ellipse class="f-butter s-ink" cx="0" cy="-10" rx="10" ry="5"/>
    </g></g>` +
    star(22, 26, .8, "f-butter", .7) + dot(205, 96, "f-mint", .3)
  ),

  // 8. Get ready to leave: suitcase with stickers, boarding pass and a plane in the sky
  depart: wrap(
    shade(104, 80) +
    `<path class="s-ink nf" stroke-width="1.6" stroke-dasharray="3 6" stroke-linecap="round" d="M20 52 C60 30 100 44 150 22"/>` +
    `<g class="float" style="--d:-.5s"><g transform="translate(168 18) rotate(-14)">
      <path class="f-white s-ink" d="M-18 0 C-10 -3 10 -3 18 0 C10 3 -10 3 -18 0Z"/><path class="f-sky s-ink" stroke-width="1.3" d="M-2 -1 L-10 -12 H-5 L6 -1Z M-2 1 L-10 12 H-5 L6 1Z"/><path class="f-sky s-ink" stroke-width="1.2" d="M-16 0 L-20 -6 H-16 L-12 -1Z"/>
    </g></g>` +
    // cloud
    `<g class="float" style="--d:-2.4s"><path class="f-white s-ink" stroke-width="1.4" d="M18 30 a8 8 0 0 1 12 -7 a11 11 0 0 1 20 3 a7 7 0 0 1 -1 14 h-26 a7 7 0 0 1 -5 -10z"/></g>` +
    // suitcase
    `<g transform="translate(40 58)">
      <path class="nf s-ink" stroke-width="3" d="M28 4 V-6 a6 6 0 0 1 6 -6 h20 a6 6 0 0 1 6 6 V4"/>
      <rect class="f-peach s-ink" x="0" y="4" width="88" height="70" rx="10"/>
      <path class="s-thin" d="M22 4v70M66 4v70"/>
      <circle class="f-white s-ink" stroke-width="1.2" cx="20" cy="82" r="5"/><circle class="f-white s-ink" stroke-width="1.2" cx="68" cy="82" r="5"/>
      <g transform="translate(40 26) rotate(-10)"><rect class="f-mint s-ink" stroke-width="1.3" x="-12" y="-8" width="24" height="16" rx="4"/><path class="s-ink nf" stroke-width="1.2" d="M-6 0 h12 M2 -4 l4 4 -4 4"/></g>
      <circle class="f-lav s-ink" stroke-width="1.3" cx="66" cy="50" r="9"/><path class="s-ink nf" stroke-width="1" d="M57 50h18M66 41c-3 3-4 6-4 9s1 6 4 9c3-3 4-6 4-9s-1-6-4-9"/>
      <path class="f-rose s-ink" stroke-width="1.2" d="M18 58 c-6 -4 -6 -9 -2.5 -10 2 -.5 2.5 1 2.5 2 0 -1 .5 -2.5 2.5 -2 3.5 1 3.5 6 -2.5 10z"/>
    </g>` +
    // boarding pass
    `<g transform="translate(150 84) rotate(10)">
      <path class="f-white s-ink" d="M-26 -18 H26 a4 4 0 0 1 4 4 V14 a4 4 0 0 1 -4 4 H-26 a4 4 0 0 1 -4 -4 V-14 a4 4 0 0 1 4 -4Z"/>
      <rect class="f-sky" x="-29" y="-17" width="58" height="9" rx="3"/>
      <path class="s-ink nf" stroke-width="1" stroke-dasharray="2 2.5" d="M12 -8 V18"/>
      <path class="s-thin" d="M-22 0h26M-22 8h18"/><path class="f-ink" d="M17 2 l9 -2 -6 5 -1 -2z"/>
    </g>` +
    star(204, 70, .8, "f-butter", .3) + dot(132, 132, "f-rose", 1)
  )
};
