/* Resource cover illustrations: one hand-drawn pastel scene per resource (viewBox 240x150). */
(function(){
  function star(x, y, s, c, d){ return '<g transform="translate(' + x + ' ' + y + ') scale(' + s + ')"><path class="twinkle ' + c + ' s-ink" stroke-width="1.3" style="--d:' + (d || 0) + 's" d="M0 -9 C1 -2 2 -1 9 0 C2 1 1 2 0 9 C-1 2 -2 1 -9 0 C-2 -1 -1 -2 0 -9Z"/></g>'; }
  function svg(inner){ return '<svg class="ill res-art" viewBox="0 0 240 150" preserveAspectRatio="xMidYMid meet" aria-hidden="true">' +
    '<circle class="f-surface" opacity=".5" cx="206" cy="26" r="46"/><circle class="f-surface" opacity=".35" cx="22" cy="136" r="34"/>' + inner + '</svg>'; }
  function shade(cx, w){ return '<ellipse class="shade" cx="' + cx + '" cy="136" rx="' + w + '" ry="6"/>'; }
  function enDoc(x, y, r, head, label){
    return '<g transform="translate(' + x + ' ' + y + ') rotate(' + r + ')"><rect class="f-white s-ink" x="-34" y="-46" width="68" height="92" rx="7"/>' +
      '<path class="' + head + '" opacity=".75" d="M-34 -39a7 7 0 0 1 7-7h54a7 7 0 0 1 7 7v8h-68z"/><text class="t" x="-22" y="-23" font-size="12">' + label + '</text>' +
      '<path class="s-thin" d="M-24 -10h48M-24 0h48M-24 10h36M-24 20h42"/><path class="s-ink nf" d="M8 32l6 6 12-12"/></g>';
  }
  function arrow(x, y, d){ return '<g class="float" style="--d:' + d + 's"><path class="f-butter s-ink" d="M' + x + ' ' + y + 'h16v-8l15 13-15 13v-8h-16z"/></g>'; }
  function cells(){
    var s = '';
    for (var r = 0; r < 3; r++) for (var c = 0; c < 4; c++){
      var x = 80 + c * 22, y = 60 + r * 20, done = r === 0 || (r === 1 && c < 2), now = r === 1 && c === 2;
      s += '<rect class="' + (done ? 'f-mint' : now ? 'f-butter' : 'f-lav-soft') + (now ? ' s-ink' : '') + '" x="' + x + '" y="' + y + '" width="16" height="13" rx="4"/>';
      if (done) s += '<path class="s-ink nf" stroke-width="1.5" d="M' + (x + 4) + ' ' + (y + 7) + 'l3 3 6-6"/>';
    }
    return s;
  }
  var ART = {
    timeline: svg(shade(122, 66) +
      '<g class="float" style="--d:-.5s"><rect class="f-white s-ink" x="70" y="30" width="104" height="94" rx="10"/>' +
      '<path class="f-lav s-ink" d="M70 40a10 10 0 0 1 10-10h84a10 10 0 0 1 10 10v12H70z"/>' +
      '<rect class="f-white s-ink" x="88" y="22" width="6" height="16" rx="3"/><rect class="f-white s-ink" x="150" y="22" width="6" height="16" rx="3"/>' + cells() + '</g>' +
      '<g transform="translate(190 50) rotate(28)"><rect class="f-butter s-ink" x="-5" y="0" width="10" height="56" rx="2"/><path class="f-peach-soft s-ink" d="M-5 56l5 11 5-11z"/><rect class="f-rose s-ink" x="-5" y="-8" width="10" height="9" rx="3"/></g>' +
      '<g transform="translate(44 88) rotate(-8)"><g class="float" style="--d:-2s"><rect class="f-peach s-ink" x="-18" y="-18" width="36" height="36" rx="4"/><path class="s-thin" d="M-11 -7h22M-11 1h16M-11 9h10"/></g></g>' +
      star(212, 112, 1, 'f-butter', .3) + star(52, 40, .8, 'f-lav', 1.1)),
    colearn: svg(shade(120, 64) +
      '<path class="s-ink nf" d="M86 112l-10 24M154 112l10 24"/>' +
      '<rect class="f-mint s-ink" x="58" y="22" width="124" height="88" rx="10"/><rect class="f-mint-soft" x="66" y="30" width="108" height="72" rx="6"/>' +
      '<text class="t" x="78" y="60" font-size="24">ABC</text><path class="s-thin" d="M78 70c14-6 28 6 46 0"/><text class="t" x="80" y="92" font-size="13" opacity=".7">Hello!</text>' +
      '<rect class="f-peach-soft s-ink" x="66" y="106" width="108" height="7" rx="3"/><rect class="f-white s-ink" x="142" y="100" width="18" height="6" rx="2"/>' +
      '<g class="float" style="--d:-1s"><path class="f-lav s-ink" d="M178 16h40a8 8 0 0 1 8 8v14a8 8 0 0 1-8 8h-24l-10 8v-8h-6a8 8 0 0 1-8-8V24a8 8 0 0 1 8-8z"/><text class="t" x="188" y="37" font-size="13">Hi!</text></g>' +
      '<g transform="translate(38 112)"><circle class="f-rose s-ink" r="12"/><path class="s-ink nf" d="M0 -12v-6"/><path class="f-mint s-ink" d="M1 -16c4-5 10-3 10-3-3 5-7 5-10 3z"/><path class="shine" d="M-7 -4a7 7 0 0 1 4-5 5 5 0 0 0-4 5z"/></g>' +
      star(34, 40, .9, 'f-butter', .5)),
    tests: svg(shade(128, 62) +
      '<g transform="translate(100 78) rotate(-12)"><rect class="f-peach s-ink" x="-34" y="-44" width="68" height="88" rx="8"/><text class="t" x="-24" y="-22" font-size="11">IELTS</text></g>' +
      '<g transform="translate(124 74) rotate(3)"><rect class="f-sky s-ink" x="-34" y="-44" width="68" height="88" rx="8"/><text class="t" x="-24" y="-22" font-size="11">TOEFL</text></g>' +
      '<g transform="translate(146 80) rotate(13)"><rect class="f-white s-ink" x="-34" y="-44" width="68" height="88" rx="8"/><text class="t" x="-24" y="-24" font-size="10">Duolingo</text><path class="s-thin" d="M-24 -12h40M-24 -2h48M-24 8h34"/><circle class="f-butter s-ink" cx="14" cy="26" r="13"/><text class="t" x="5" y="31" font-size="13">A+</text></g>' +
      '<g class="float" style="--d:-1.5s"><path class="s-ink nf" stroke-width="3" d="M26 72a22 22 0 0 1 44 0"/><rect class="f-lav s-ink" x="20" y="68" width="12" height="20" rx="5"/><rect class="f-lav s-ink" x="64" y="68" width="12" height="20" rx="5"/></g>' +
      star(204, 26, 1, 'f-butter', 0) + star(214, 108, .7, 'f-rose', 1)),
    edusa: svg(shade(120, 78) +
      '<rect class="f-white s-ink" x="64" y="24" width="112" height="78" rx="8"/><rect class="f-sky-soft" x="72" y="32" width="96" height="62" rx="4"/>' +
      '<circle class="f-peach s-ink" cx="120" cy="56" r="11"/><path class="f-lav s-ink" d="M100 94c0-16 9-24 20-24s20 8 20 24z"/><circle class="f-mint" cx="160" cy="40" r="3.5"/>' +
      '<path class="f-lav-soft s-ink" d="M52 102h136l-8 12H60z"/>' +
      '<g class="float"><path class="f-butter s-ink" d="M14 30h34a7 7 0 0 1 7 7v12a7 7 0 0 1-7 7H28l-9 7v-7h-5a7 7 0 0 1-7-7V37a7 7 0 0 1 7-7z"/><text class="t" x="26" y="50" font-size="15">?</text></g>' +
      '<g class="float" style="--d:-2s"><path class="f-mint s-ink" d="M186 50h36a7 7 0 0 1 7 7v12a7 7 0 0 1-7 7h-5v7l-9-7h-22a7 7 0 0 1-7-7V57a7 7 0 0 1 7-7z"/><path class="s-ink nf" d="M197 63l5 5 10-10"/></g>' +
      '<g transform="translate(206 112)"><rect class="f-peach-soft s-ink" x="-10" y="-14" width="20" height="22" rx="4"/><path class="s-ink nf" d="M10 -8a5 5 0 0 1 0 10"/><path class="s-thin" d="M-3 -20c-3-4 3-6 0-10M4 -20c-3-4 3-6 0-10"/></g>' +
      star(34, 110, .9, 'f-lav', .6)),
    cn: svg(shade(126, 76) +
      '<g transform="translate(76 78) rotate(-6)"><rect class="f-white s-ink" x="-36" y="-48" width="72" height="96" rx="7"/>' +
      '<path class="f-rose" opacity=".6" d="M-36 -41a7 7 0 0 1 7-7h58a7 7 0 0 1 7 7v8h-72z"/><text class="t" x="-13" y="-25" font-size="12">成绩单</text>' +
      '<path class="s-thin" d="M-26 -10h52M-26 0h52M-26 10h40M-26 20h46"/><circle class="f-rose" opacity=".8" cx="18" cy="33" r="11"/><text class="t" x="12" y="37" font-size="10" opacity=".8">章</text></g>' +
      arrow(114, 64, -1) + enDoc(178, 80, 5, 'f-sky', 'EN') + star(214, 22, .9, 'f-butter', 0) + star(26, 30, .7, 'f-lav', .8)),
    vn: svg(shade(126, 76) +
      '<g transform="translate(78 78) rotate(-5)"><rect class="f-sky s-ink" x="-36" y="-48" width="72" height="96" rx="6"/><rect class="f-white" opacity=".35" x="-28" y="-42" width="58" height="84" rx="4"/>' +
      '<rect class="f-lav" opacity=".7" x="-36" y="-48" width="9" height="96"/><circle class="f-butter s-ink" cx="2" cy="-14" r="13"/>' +
      '<path class="f-rose" d="M2 -22l2.4 5 5.4.6-4 3.6 1.1 5.3-4.9-2.7-4.9 2.7 1.1-5.3-4-3.6 5.4-.6z"/><text class="t" x="-18" y="20" font-size="10">HỌC BẠ</text><path class="s-thin" d="M-16 30h36"/></g>' +
      arrow(116, 64, -1.4) + enDoc(178, 80, 6, 'f-mint', 'EN') + star(212, 24, .9, 'f-butter', .2) + star(26, 112, .7, 'f-peach', 1)),
    sits: svg(shade(126, 74) +
      '<g transform="translate(86 80) rotate(-8)"><rect class="f-lav s-ink" x="-30" y="-42" width="60" height="84" rx="7"/><circle class="s-ink nf" cx="0" cy="-8" r="13"/>' +
      '<path class="s-ink nf" d="M-13 -8h26M0 -21c-6 6-6 20 0 26 6-6 6-20 0-26"/><path class="s-thin" d="M-16 18h32M-12 26h24"/></g>' +
      '<g transform="translate(160 74) rotate(6)"><rect class="f-white s-ink" x="-36" y="-46" width="72" height="92" rx="7"/><text class="t" x="-26" y="-24" font-size="14">I-20</text>' +
      '<path class="s-thin" d="M-26 -12h52M-26 -2h52M-26 8h34"/><path class="s-ink nf" stroke-width="1.4" d="M-26 22v14M-22 22v14M-17 22v14M-14 22v14M-9 22v14M-5 22v14M0 22v14"/></g>' +
      '<g class="float" style="--d:-1.2s"><g transform="translate(200 118) rotate(-12)"><rect class="f-mint s-ink" x="-22" y="-12" width="44" height="24" rx="6"/><text class="t" x="-12" y="5" font-size="12">F-1</text></g></g>' +
      star(34, 30, .9, 'f-butter', .4) + star(214, 30, .7, 'f-rose', 1.2)),
    aid: svg(shade(120, 80) +
      '<g class="float" style="--d:-.6s"><rect class="f-white s-ink" x="56" y="22" width="116" height="82" rx="6"/><rect class="f-butter-soft" x="64" y="30" width="100" height="66" rx="4"/>' +
      '<text class="t" x="76" y="52" font-size="10" letter-spacing="1">SCHOLARSHIP</text><path class="s-thin" d="M78 64h70M78 74h48"/>' +
      '<g transform="translate(150 92)"><path class="f-rose s-ink" d="M-7 6l-4 15 7-4 3 6 3-15z"/><circle class="f-rose s-ink" r="11"/><circle class="f-white" opacity=".6" r="5"/></g></g>' +
      '<g transform="translate(200 122)"><ellipse class="f-butter s-ink" rx="18" ry="6"/><ellipse class="f-butter s-ink" cy="-8" rx="18" ry="6"/><ellipse class="f-butter s-ink" cy="-16" rx="18" ry="6"/><text class="t" x="-3.5" y="-12.5" font-size="9">$</text></g>' +
      '<g class="float" style="--d:-1.8s"><circle class="f-butter s-ink" cx="208" cy="44" r="9"/><path class="s-ink nf" d="M208 40v8"/></g>' +
      '<g transform="translate(36 104)"><g class="float" style="--d:-2.4s"><path class="f-primary" d="M-20 0L0 -9 20 0 0 9z"/><path class="f-primary" d="M-11 4v8q11 6 22 0V4L0 9z"/><path class="s-ink nf" d="M14 2v11"/><circle class="f-butter s-ink" cx="14" cy="14" r="2.5"/></g></g>' +
      star(30, 30, 1, 'f-lav', .2)),
    summer: svg(shade(120, 60) +
      '<path class="s-ink nf" d="M92 42H80a14 14 0 0 0 16 20M148 42h12a14 14 0 0 1-16 20"/>' +
      '<path class="f-butter s-ink" d="M92 30h56v26a28 28 0 0 1-56 0z"/><path class="shine" d="M100 36h6v20a14 14 0 0 1-6-10z"/>' +
      '<path class="f-white s-ink" stroke-width="1" d="M120 40l3 6 6.6.8-4.9 4.4 1.3 6.5-6-3.3-6 3.3 1.3-6.5-4.9-4.4 6.6-.8z"/>' +
      '<rect class="f-lav s-ink" x="114" y="84" width="12" height="14"/><rect class="f-peach s-ink" x="98" y="98" width="44" height="14" rx="4"/><rect class="f-lav-soft s-ink" x="92" y="112" width="56" height="10" rx="3"/>' +
      '<g class="float" style="--d:-1s"><path class="f-sky s-ink" d="M182 28l8 22h12l8-22z"/><circle class="f-butter s-ink" cx="196" cy="64" r="14"/><text class="t" x="192" y="69" font-size="13">1</text></g>' +
      '<rect class="f-rose" x="54" y="34" width="9" height="4" rx="1.5" transform="rotate(30 58 36)"/><rect class="f-mint" x="66" y="64" width="9" height="4" rx="1.5" transform="rotate(-25 70 66)"/>' +
      '<rect class="f-sky" x="44" y="92" width="9" height="4" rx="1.5" transform="rotate(60 48 94)"/><rect class="f-peach" x="168" y="96" width="9" height="4" rx="1.5" transform="rotate(-40 172 98)"/>' +
      star(40, 60, .8, 'f-butter', .3) + star(214, 112, .8, 'f-lav', 1))
  };
  ART.head = '<svg class="ill res-head-ill" viewBox="0 0 230 150" aria-hidden="true">' +
    '<ellipse class="shade" cx="112" cy="138" rx="96" ry="6"/>' +
    '<rect class="f-lav s-ink" x="36" y="50" width="16" height="66" rx="3"/><rect class="f-mint s-ink" x="54" y="60" width="14" height="56" rx="3"/>' +
    '<rect class="f-peach s-ink" x="70" y="44" width="18" height="72" rx="3"/><path class="s-thin" d="M74 56h10M74 102h10"/>' +
    '<rect class="f-butter s-ink" x="90" y="58" width="13" height="58" rx="3"/><rect class="f-sky s-ink" x="105" y="50" width="16" height="66" rx="3"/>' +
    '<g transform="rotate(16 128 116)"><rect class="f-rose s-ink" x="124" y="62" width="14" height="54" rx="3"/></g>' +
    '<rect class="f-peach-soft s-ink" x="22" y="116" width="186" height="11" rx="4"/>' +
    '<g transform="translate(186 116)"><path class="f-lav-soft s-ink" d="M-12 0h24l-3-16h-18z"/><g class="sway"><path class="f-mint s-ink" d="M0 -16c-8 0-12-8-10-14 8 1 11 7 10 14z"/><path class="f-mint s-ink" d="M0 -16c7 0 11-9 9-16-7 2-10 9-9 16z"/></g></g>' +
    '<g class="float"><path class="s-ink nf" stroke-width="5" d="M168 72l18 18"/><circle class="f-white s-ink" cx="152" cy="56" r="24"/><circle class="f-sky-soft" cx="152" cy="56" r="18"/><path class="s-ink nf" stroke-width="2.4" d="M143 56l6 6 12-12"/><path class="shine" d="M138 46a16 16 0 0 1 8-6 12 12 0 0 0-8 6z"/></g>' +
    star(30, 30, 1, 'f-butter', 0) + star(206, 30, .8, 'f-lav', .9) + '</svg>';
  window.PF_ART = ART;
})();
