/* Original SVG illustrations */
const ART = {
robot:(s=120)=>`<svg viewBox="0 0 120 130" width="${s}" height="${s*1.08}" aria-hidden="true">
 <defs><linearGradient id="rb1" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#fff"/><stop offset="1" stop-color="#dfe9f7"/></linearGradient>
 <linearGradient id="rb2" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#1e3a64"/><stop offset="1" stop-color="#0f2142"/></linearGradient>
 <linearGradient id="rb3" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#4a95f5"/><stop offset="1" stop-color="#1d5fc2"/></linearGradient></defs>
 <line x1="60" y1="10" x2="60" y2="22" stroke="#9fb6d6" stroke-width="3"/><circle cx="60" cy="9" r="5" fill="#4a95f5"/>
 <rect x="22" y="22" width="76" height="62" rx="28" fill="url(#rb1)" stroke="#c4d4ea" stroke-width="2"/>
 <rect x="12" y="40" width="14" height="28" rx="7" fill="url(#rb3)"/><rect x="94" y="40" width="14" height="28" rx="7" fill="url(#rb3)"/>
 <path d="M19 44 Q20 14 60 14 Q100 14 101 44" fill="none" stroke="url(#rb3)" stroke-width="5" stroke-linecap="round"/>
 <rect x="32" y="36" width="56" height="36" rx="17" fill="url(#rb2)"/>
 <ellipse cx="48" cy="54" rx="7" ry="8" fill="#5ee6ff"/><ellipse cx="72" cy="54" rx="7" ry="8" fill="#5ee6ff"/>
 <circle cx="50" cy="51" r="2.2" fill="#fff"/><circle cx="74" cy="51" r="2.2" fill="#fff"/>
 <path d="M52 64 Q60 69 68 64" stroke="#5ee6ff" stroke-width="2.5" fill="none" stroke-linecap="round"/>
 <rect x="34" y="86" width="52" height="38" rx="18" fill="url(#rb1)" stroke="#c4d4ea" stroke-width="2"/>
 <rect x="50" y="96" width="20" height="14" rx="5" fill="url(#rb3)"/><circle cx="60" cy="103" r="3" fill="#5ee6ff"/>
</svg>`,
robotMini:()=>`<svg viewBox="0 0 100 132" class="wb-svg" aria-hidden="true">
 <defs><linearGradient id="wgB" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#fff"/><stop offset="1" stop-color="#dfe9f7"/></linearGradient>
 <linearGradient id="wgV" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#1e3a64"/><stop offset="1" stop-color="#0f2142"/></linearGradient>
 <linearGradient id="wgA" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#4a95f5"/><stop offset="1" stop-color="#1d5fc2"/></linearGradient></defs>
 <g class="wb-legs"><rect class="wb-legL" x="36" y="94" width="11" height="22" rx="5" fill="url(#wgA)"/><rect class="wb-legR" x="53" y="94" width="11" height="22" rx="5" fill="url(#wgA)"/></g>
 <g class="wb-torso">
  <g class="wb-armL"><rect x="17" y="66" width="14" height="28" rx="7" fill="url(#wgB)" stroke="#c4d4ea" stroke-width="1.5"/><circle cx="24" cy="95" r="6" fill="url(#wgA)"/></g>
  <g class="wb-armR"><rect x="69" y="66" width="14" height="28" rx="7" fill="url(#wgB)" stroke="#c4d4ea" stroke-width="1.5"/><circle cx="76" cy="95" r="6" fill="url(#wgA)"/><g class="wb-thumb"><rect x="72" y="83" width="8" height="12" rx="4" fill="#1d5fc2"/></g></g>
  <rect x="28" y="60" width="44" height="40" rx="16" fill="url(#wgB)" stroke="#c4d4ea" stroke-width="1.5"/>
  <rect x="42" y="72" width="16" height="11" rx="4" fill="url(#wgA)"/><circle cx="50" cy="77.5" r="2.6" fill="#5ee6ff"/>
  <g class="wb-head">
   <line x1="50" y1="6" x2="50" y2="15" stroke="#9fb6d6" stroke-width="3"/><circle cx="50" cy="5" r="4" fill="#4a95f5"/>
   <rect x="16" y="13" width="68" height="50" rx="24" fill="url(#wgB)" stroke="#c4d4ea" stroke-width="1.5"/>
   <rect x="9" y="28" width="9" height="20" rx="4.5" fill="url(#wgA)"/><rect x="82" y="28" width="9" height="20" rx="4.5" fill="url(#wgA)"/>
   <rect x="24" y="22" width="52" height="33" rx="15" fill="url(#wgV)"/>
   <g class="f f-normal"><ellipse cx="39" cy="36" rx="5.5" ry="6.5" fill="#5ee6ff"/><ellipse cx="61" cy="36" rx="5.5" ry="6.5" fill="#5ee6ff"/><path d="M42 46 Q50 51 58 46" stroke="#5ee6ff" stroke-width="2.6" fill="none" stroke-linecap="round"/></g>
   <g class="f f-great"><path d="M33 38 Q39 30 45 38 M55 38 Q61 30 67 38" stroke="#5ee6ff" stroke-width="3" fill="none" stroke-linecap="round"/><path d="M40 44 Q50 55 60 44 Z" fill="#5ee6ff"/></g>
   <g class="f f-good"><ellipse cx="39" cy="36" rx="5.5" ry="6.5" fill="#5ee6ff"/><path d="M56 37 Q61 32 66 37" stroke="#5ee6ff" stroke-width="3" fill="none" stroke-linecap="round"/><path d="M41 45 Q50 52 59 45" stroke="#5ee6ff" stroke-width="2.6" fill="none" stroke-linecap="round"/></g>
   <g class="f f-nervous"><circle cx="39" cy="36" r="4" fill="#5ee6ff"/><circle cx="61" cy="36" r="4" fill="#5ee6ff"/><path d="M40 48 l4 -3 l4 3 l4 -3 l4 3 l4 -3" stroke="#5ee6ff" stroke-width="2.4" fill="none" stroke-linecap="round" stroke-linejoin="round"/></g>
   <g class="f f-tired"><path d="M33 38 h12 M55 38 h12" stroke="#5ee6ff" stroke-width="3" stroke-linecap="round"/><path d="M33 34 h12 M55 34 h12" stroke="#2c4a78" stroke-width="2" stroke-linecap="round"/><ellipse cx="50" cy="47" rx="4" ry="3" fill="#5ee6ff"/></g>
  </g>
 </g>
 <g class="p p-great"><path d="M8 20 l2.5 5 5 2.5 -5 2.5 -2.5 5 -2.5 -5 -5 -2.5 5 -2.5z" fill="#f6c443"/><path d="M92 14 l2 4 4 2 -4 2 -2 4 -2 -4 -4 -2 4 -2z" fill="#f6c443"/><path d="M90 48 l1.6 3.2 3.2 1.6 -3.2 1.6 -1.6 3.2 -1.6 -3.2 -3.2 -1.6 3.2 -1.6z" fill="#f2b33d"/></g>
 <g class="p p-nervous"><path d="M83 20 Q88 28 83 31 Q78 28 83 20Z" fill="#7cc4ff"/></g>
 <g class="p p-tired"><text x="76" y="14" font-size="13" font-weight="900" fill="#6a44c2" font-family="Inter,sans-serif">z</text><text x="86" y="6" font-size="10" font-weight="900" fill="#8a63e0" font-family="Inter,sans-serif">z</text></g>
</svg>`,
robotBig:()=>`<svg id="rbSvg" viewBox="0 0 260 280" class="rb-svg" aria-hidden="true">
 <defs><linearGradient id="rgB" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#fff"/><stop offset="1" stop-color="#dfe9f7"/></linearGradient>
 <linearGradient id="rgV" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#1e3a64"/><stop offset="1" stop-color="#0f2142"/></linearGradient>
 <linearGradient id="rgA" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#4a95f5"/><stop offset="1" stop-color="#1d5fc2"/></linearGradient></defs>
 <ellipse cx="110" cy="268" rx="62" ry="9" fill="#cfdcf0" class="rb-shadow"/>
 <g class="rb-body">
  <rect x="80" y="226" width="22" height="30" rx="10" fill="url(#rgA)"/><rect x="118" y="226" width="22" height="30" rx="10" fill="url(#rgA)"/>
  <g id="rbWave" class="rb-wave"><rect x="34" y="150" width="46" height="18" rx="9" fill="url(#rgB)" stroke="#c4d4ea" stroke-width="2" transform="rotate(35 76 159)"/><circle cx="42" cy="134" r="12" fill="url(#rgA)"/></g>
  <rect x="68" y="140" width="84" height="92" rx="32" fill="url(#rgB)" stroke="#c4d4ea" stroke-width="2"/>
  <rect x="94" y="164" width="32" height="22" rx="8" fill="url(#rgA)"/><circle cx="110" cy="175" r="5" fill="#5ee6ff" class="rb-chest"/>
  <g id="rbPoint" class="rb-point"><rect x="146" y="150" width="64" height="18" rx="9" fill="url(#rgB)" stroke="#c4d4ea" stroke-width="2"/><circle cx="214" cy="159" r="13" fill="url(#rgA)"/><rect x="220" y="154" width="20" height="10" rx="5" fill="#1d5fc2"/></g>
  <g class="rb-head">
   <line x1="110" y1="16" x2="110" y2="36" stroke="#9fb6d6" stroke-width="4"/><circle cx="110" cy="12" r="8" fill="#4a95f5" class="rb-ant"/>
   <rect x="98" y="128" width="24" height="16" rx="6" fill="#c4d4ea"/>
   <rect x="46" y="36" width="128" height="100" rx="46" fill="url(#rgB)" stroke="#c4d4ea" stroke-width="2"/>
   <rect x="32" y="66" width="20" height="40" rx="10" fill="url(#rgA)"/><rect x="168" y="66" width="20" height="40" rx="10" fill="url(#rgA)"/>
   <path d="M40 72 Q42 24 110 24 Q178 24 180 72" fill="none" stroke="url(#rgA)" stroke-width="7" stroke-linecap="round"/>
   <rect x="62" y="56" width="96" height="62" rx="28" fill="url(#rgV)"/>
   <g class="rb-eyes"><ellipse cx="90" cy="84" rx="11" ry="13" fill="#5ee6ff"/><ellipse cx="130" cy="84" rx="11" ry="13" fill="#5ee6ff"/><circle cx="93" cy="79" r="3.5" fill="#fff"/><circle cx="133" cy="79" r="3.5" fill="#fff"/></g>
   <path class="rb-mouth" d="M96 102 Q110 112 124 102" stroke="#5ee6ff" stroke-width="4" fill="none" stroke-linecap="round"/>
  </g>
 </g>
</svg>`,
atom:(s=56)=>`<svg viewBox="0 0 64 64" width="${s}" height="${s}" aria-hidden="true"><g fill="none" stroke="#fff" stroke-width="3"><ellipse cx="32" cy="32" rx="28" ry="11"/><ellipse cx="32" cy="32" rx="28" ry="11" transform="rotate(60 32 32)"/><ellipse cx="32" cy="32" rx="28" ry="11" transform="rotate(120 32 32)"/></g><circle cx="32" cy="32" r="5" fill="#fff"/><g class="atom-e"><g transform="rotate(0 32 32)"><circle r="4" fill="#ff3b3b"><animateMotion dur="2.4s" begin="0s" repeatCount="indefinite" path="M4 32a28 11 0 1 0 56 0a28 11 0 1 0 -56 0"/></circle></g><g transform="rotate(60 32 32)"><circle r="4" fill="#ff3b3b"><animateMotion dur="2.4s" begin="-0.8s" repeatCount="indefinite" path="M4 32a28 11 0 1 0 56 0a28 11 0 1 0 -56 0"/></circle></g><g transform="rotate(120 32 32)"><circle r="4" fill="#ff3b3b"><animateMotion dur="2.4s" begin="-1.6s" repeatCount="indefinite" path="M4 32a28 11 0 1 0 56 0a28 11 0 1 0 -56 0"/></circle></g></g></svg>`,
books:()=>`<svg viewBox="0 0 200 140" class="ill" aria-hidden="true">
 <ellipse cx="100" cy="128" rx="78" ry="9" fill="#d9e4f5"/>
 <g><rect x="38" y="88" width="128" height="30" rx="7" fill="#1d5fc2"/><rect x="44" y="92" width="116" height="12" rx="3" fill="#fff"/><rect x="38" y="104" width="128" height="14" rx="5" fill="#2f7be6"/></g>
 <g transform="rotate(-4 100 70)"><rect x="46" y="58" width="116" height="28" rx="7" fill="#f2b33d"/><rect x="52" y="62" width="104" height="11" rx="3" fill="#fff"/><rect x="46" y="73" width="116" height="13" rx="5" fill="#f6c768"/></g>
 <g transform="rotate(3 100 40)"><rect x="54" y="30" width="100" height="26" rx="7" fill="#e9a72d"/><rect x="58" y="34" width="90" height="10" rx="3" fill="#fff3d6"/><rect x="88" y="20" width="30" height="20" rx="4" fill="#d9921f"/></g>
</svg>`,
target:()=>`<svg viewBox="0 0 200 140" class="ill" aria-hidden="true">
 <path d="M30 120 Q30 92 60 96 Q66 70 98 80 Q120 60 146 82 Q176 80 172 120Z" fill="#dbe8fb"/>
 <circle cx="100" cy="72" r="50" fill="#e0474c"/><circle cx="100" cy="72" r="40" fill="#fff"/><circle cx="100" cy="72" r="30" fill="#e0474c"/><circle cx="100" cy="72" r="19" fill="#fff"/><circle cx="100" cy="72" r="9" fill="#e0474c"/>
 <line x1="100" y1="72" x2="150" y2="24" stroke="#1d3a66" stroke-width="5" stroke-linecap="round"/>
 <path d="M146 16 L160 14 L158 28 Z" fill="#2f7be6"/><path d="M152 20 L166 22 L156 30Z" fill="#1d5fc2"/>
 <g fill="#f2b33d"><path d="M36 40 l4 10 l10 4 l-10 4 l-4 10 l-4 -10 l-10 -4 l10 -4z"/><path d="M168 54 l3 7 l7 3 l-7 3 l-3 7 l-3 -7 l-7 -3 l7 -3z"/></g>
</svg>`,
rocket:()=>`<svg viewBox="0 0 200 140" class="ill" aria-hidden="true">
 <path d="M24 122 Q24 98 52 102 Q60 80 92 90 Q112 74 136 94 Q170 88 176 122Z" fill="#e3ecfb"/>
 <g transform="rotate(38 104 66)">
  <path d="M104 6 C126 26 130 60 124 96 L84 96 C78 60 82 26 104 6Z" fill="#2f7be6"/>
  <path d="M104 6 C114 15 120 26 123 38 L85 38 C88 26 94 15 104 6Z" fill="#e0474c"/>
  <circle cx="104" cy="58" r="13" fill="#fff"/><circle cx="104" cy="58" r="8" fill="#5ec8ff"/>
  <path d="M84 76 L66 102 L86 96Z" fill="#e0474c"/><path d="M124 76 L142 102 L122 96Z" fill="#e0474c"/>
  <path d="M90 96 Q104 132 118 96Z" fill="#f2b33d"/><path d="M96 96 Q104 118 112 96Z" fill="#fff1b8"/>
 </g>
 <g fill="#f2b33d"><path d="M40 30 l4 10 l10 4 l-10 4 l-4 10 l-4 -10 l-10 -4 l10 -4z"/><path d="M170 40 l3 7 l7 3 l-7 3 l-3 7 l-3 -7 l-7 -3 l7 -3z"/></g>
</svg>`,
flasks:()=>`<svg viewBox="0 0 220 150" width="210" aria-hidden="true">
 <path d="M18 140 Q8 100 30 92 Q24 120 40 140Z" fill="#9bd1a8"/><path d="M30 140 Q34 108 56 104 Q44 124 48 140Z" fill="#7cc08f"/>
 <path d="M70 20 h30 v40 l34 66 a10 10 0 0 1 -9 14 h-80 a10 10 0 0 1 -9 -14 l34 -66z" fill="#eaf4ff" stroke="#b9cfe8" stroke-width="3"/>
 <path d="M58 94 h54 l18 34 a8 8 0 0 1 -7 11 h-76 a8 8 0 0 1 -7 -11z" fill="#3d8df0" opacity=".85"/>
 <rect x="66" y="12" width="38" height="10" rx="4" fill="#cfe0f5"/>
 <path d="M152 52 h20 v26 l26 50 a8 8 0 0 1 -7 12 h-58 a8 8 0 0 1 -7 -12 l26 -50z" fill="#fdf0f5" stroke="#e8c4d3" stroke-width="3"/>
 <path d="M140 104 h44 l12 24 a7 7 0 0 1 -6 10 h-56 a7 7 0 0 1 -6 -10z" fill="#ef7fa8" opacity=".85"/>
 <rect x="148" y="44" width="28" height="9" rx="4" fill="#f3d6e2"/>
 <circle cx="80" cy="112" r="4" fill="#fff" opacity=".6"/><circle cx="92" cy="122" r="3" fill="#fff" opacity=".6"/><circle cx="160" cy="118" r="3" fill="#fff" opacity=".6"/>
</svg>`,
spark:(c='#f2b33d')=>`<svg viewBox="0 0 46 30" class="spark" aria-hidden="true"><g stroke="${c}" stroke-width="4" stroke-linecap="round"><line x1="4" y1="6" x2="16" y2="12"/><line x1="2" y1="18" x2="16" y2="18"/><line x1="4" y1="28" x2="16" y2="24"/></g></svg>`,
check:(c='#15a46d')=>`<svg viewBox="0 0 22 22" width="20" height="20" aria-hidden="true"><circle cx="11" cy="11" r="10" fill="${c}"/><path d="M6 11.5l3.2 3 6.5-7" stroke="#fff" stroke-width="2.4" fill="none" stroke-linecap="round" stroke-linejoin="round"/></svg>`,
i:{home:'<svg viewBox="0 0 24 24" fill="currentColor"><path d="M12 3 2 12h3v8h5v-6h4v6h5v-8h3z"/></svg>',
   chart:'<svg viewBox="0 0 24 24" fill="currentColor"><rect x="4" y="12" width="4" height="8" rx="1"/><rect x="10" y="7" width="4" height="13" rx="1"/><rect x="16" y="3" width="4" height="17" rx="1"/></svg>',
   help:'<svg viewBox="0 0 24 24" fill="currentColor"><path d="M12 2a10 10 0 1 0 0 20 10 10 0 0 0 0-20zm1 17h-2v-2h2zm2.1-7.7-.9.9c-.7.8-1.2 1.4-1.2 2.8h-2v-.5c0-1.1.5-2.1 1.2-2.8l1.2-1.3A2 2 0 1 0 10 9H8a4 4 0 1 1 7.1 2.3z"/></svg>',
   out:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M10 17l5-5-5-5M15 12H3M14 3h5a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2h-5"/></svg>',
   globe:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><circle cx="12" cy="12" r="9"/><path d="M3 12h18M12 3c3 3 3 15 0 18M12 3c-3 3-3 15 0 18"/></svg>',
   play:'<svg viewBox="0 0 24 24" width="18" fill="currentColor"><path d="M7 4v16l13-8z"/></svg>',
   book:'<svg viewBox="0 0 24 24" width="26" fill="none" stroke="currentColor" stroke-width="2"><path d="M2 5h7a3 3 0 0 1 3 3v12a2 2 0 0 0-2-2H2zM22 5h-7a3 3 0 0 0-3 3v12a2 2 0 0 1 2-2h8z"/></svg>',
   cycle:'<svg viewBox="0 0 24 24" width="26" fill="none" stroke="currentColor" stroke-width="2.4"><path d="M20 8a8 8 0 0 0-14-2L4 8M4 4v4h4M4 16a8 8 0 0 0 14 2l2-2M20 20v-4h-4"/></svg>',
   star:'<svg viewBox="0 0 24 24" width="26" fill="#f6c443"><path d="M12 2l3 7 7 .6-5.3 4.7L18.3 22 12 18l-6.3 4 1.6-7.7L2 9.6 9 9z"/></svg>',
   send:'<svg viewBox="0 0 24 24" width="20" fill="currentColor"><path d="M3 20l18-8L3 4v6l12 2-12 2z"/></svg>'}
};

/* Figures used inside unit sections via {{art:name}} (labels follow the current language) */
const FIG = {
gauge:(v,label)=>{ const cx=160, cy=158, r=110, P=x=>{ const a=Math.PI*(1-x/2); return [cx+r*Math.cos(a), cy-r*Math.sin(a)]; };
  const arc=(a,b,c)=>{ const [x1,y1]=P(a),[x2,y2]=P(b); return `<path d="M${x1.toFixed(1)} ${y1.toFixed(1)} A${r} ${r} 0 0 1 ${x2.toFixed(1)} ${y2.toFixed(1)}" fill="none" stroke="${c}" stroke-width="24"/>`; };
  const on=v!=null, grey='#d3ddef';
  const zones=on?arc(0,0.7,'#e0474c')+arc(0.7,1.4,'#f2b33d')+arc(1.4,2,'#15a46d'):arc(0,2,grey);
  const ticks=[0,0.7,1.4,2].map(x=>{ const a=Math.PI*(1-x/2); const x1=cx+(r+24)*Math.cos(a), y1=cy-(r+24)*Math.sin(a); return `<text x="${x1.toFixed(1)}" y="${(y1+4).toFixed(1)}" font-size="12" fill="#5b6b82" text-anchor="middle">${x}</text>`; }).join('');
  const nv=on?Math.max(0,Math.min(2,v)):0, a=Math.PI*(1-nv/2), nx=cx+(r-30)*Math.cos(a), ny=cy-(r-30)*Math.sin(a);
  const needle=on?`<line x1="${cx}" y1="${cy}" x2="${nx.toFixed(1)}" y2="${ny.toFixed(1)}" stroke="#1b3358" stroke-width="5" stroke-linecap="round"/>`:'';
  const zc=on?(v<0.7?'#c53030':v<1.4?'#9a6a0e':'#0d8a5b'):'#5b6b82';
  return `<svg viewBox="0 0 320 222" width="100%" role="img" aria-label="${on?T({ar:'مؤشر الفهم العميق',en:'Deep-understanding index'})+': '+v.toFixed(1)+' / 2 — '+label:T({ar:'المؤشر لم يظهر بعد',en:'Index not available yet'})}" direction="ltr" font-family="Cairo,Inter,sans-serif" style="max-width:340px;display:block;margin:auto">
   ${zones}${ticks}${needle}<circle cx="${cx}" cy="${cy}" r="11" fill="#1b3358"/><circle cx="${cx}" cy="${cy}" r="4" fill="#fff"/>
   <text x="${cx}" y="${cy+40}" text-anchor="middle" font-size="30" font-weight="900" fill="${on?'#1c2a3f':'#9fb0c8'}">${on?v.toFixed(1):'—'}</text>
   <text x="${cx}" y="${cy+60}" text-anchor="middle" font-size="14" font-weight="800" fill="${zc}">${on?label:''}</text></svg>`; },
collision:()=>{ const ar=LANG==='ar';
  const A=(x,y)=>`<circle cx="${x}" cy="${y}" r="13" fill="#4a95f5" stroke="#1d5fc2" stroke-width="2"/>`, B=(x,y)=>`<circle cx="${x}" cy="${y}" r="13" fill="#f6a04d" stroke="#d9771f" stroke-width="2"/>`;
  const arr=(x1,y,x2,c='#5b6b82')=>`<line x1="${x1}" y1="${y}" x2="${x2}" y2="${y}" stroke="${c}" stroke-width="2.5"/><path d="M${x2} ${y} l${x2>x1?-8:8} -5 v10z" fill="${c}"/>`;
  const panel=(ox,ok)=>`<g transform="translate(${ox} 0)"><rect x="4" y="4" width="302" height="222" rx="16" fill="${ok?'#e8f7ef':'#fdecec'}" stroke="${ok?'#15a46d':'#e0474c'}" stroke-width="2"/>
   <text x="155" y="32" text-anchor="middle" font-size="15" font-weight="800" fill="${ok?'#0d8a5b':'#c53030'}">${ok?T({ar:'تصادم فعّال',en:'Effective collision'}):T({ar:'تصادم غير فعّال',en:'Ineffective collision'})}</text>
   ${A(38,88)}${A(64,88)}${arr(84,88,112)}
   ${ok?B(222,88)+B(248,88):B(240,74)+B(240,100)}${ok?arr(202,88,178):arr(222,88,196)}
   <text x="155" y="128" text-anchor="middle" font-size="12" fill="#5b6b82">${ok?T({ar:'طاقة كافية + اتجاه مناسب',en:'enough energy + right orientation'}):T({ar:'اتجاه غير مناسب',en:'wrong orientation'})}</text>
   <line x1="155" y1="138" x2="155" y2="160" stroke="#5b6b82" stroke-width="2.5"/><path d="M155 166 l-5 -8 h10z" fill="#5b6b82"/>
   ${ok?A(96,188)+B(122,188)+A(188,188)+B(214,188):A(66,188)+A(92,188)+arr(46,188,22)+B(222,176)+B(222,202)+arr(244,188,268)}
   <text x="155" y="219" text-anchor="middle" font-size="12" font-weight="700" fill="${ok?'#0d8a5b':'#c53030'}">${ok?T({ar:'تتكوّن نواتج',en:'products form'}):T({ar:'ترتد بدون تفاعل',en:'they bounce apart, no reaction'})}</text></g>`;
  return `<figure class="artfig" role="img" aria-label="${T({ar:'رسم توضيحي: تصادم فعّال بطاقة كافية واتجاه مناسب يكوّن نواتج، وتصادم غير فعّال باتجاه غير مناسب ترتد فيه الجسيمات بدون تفاعل.',en:'Illustration: an effective collision with enough energy and the right orientation forms products; an ineffective collision with the wrong orientation bounces apart with no reaction.'})}"><svg viewBox="0 0 640 232" width="100%" aria-hidden="true" direction="ltr" font-family="Cairo,Inter,sans-serif">${ar?panel(330,true)+panel(4,false):panel(4,true)+panel(330,false)}</svg><figcaption>${T({ar:'رسم توضيحي — جسيمات عامة، وليس تفاعلًا بعينه.',en:'Illustration — generic particles, not a specific reaction.'})}</figcaption></figure>`; },
energyEa:()=>`<figure class="artfig" role="img" aria-label="${T({ar:'منحنى طاقة: من المتفاعلات تصعد الطاقة حتى قمة المعقد النشط، والفرق بين المتفاعلات والقمة هو طاقة التنشيط، ثم تهبط إلى النواتج.',en:'Energy profile: energy rises from the reactants to the peak (activated complex); the gap from reactants to the peak is the activation energy; then it falls to the products.'})}"><svg viewBox="0 0 420 260" width="100%" aria-hidden="true" direction="ltr" font-family="Cairo,Inter,sans-serif" style="background:#fff;border:1px solid var(--line);border-radius:14px">
 <line x1="40" y1="20" x2="40" y2="236" stroke="#9fb0c8" stroke-width="2"/><line x1="40" y1="236" x2="406" y2="236" stroke="#9fb0c8" stroke-width="2"/>
 <text x="14" y="130" font-size="12" fill="#5b6b82" transform="rotate(-90 14 130)">${T({ar:'الطاقة',en:'Energy'})}</text><text x="400" y="252" font-size="12" fill="#5b6b82" text-anchor="end">${T({ar:'مسار التفاعل',en:'Reaction path'})}</text>
 <path d="M50 170 H122 C166 170 176 52 210 52 C250 52 260 195 310 195 H400" fill="none" stroke="#1d5fc2" stroke-width="3.5"/>
 <circle cx="210" cy="52" r="6" fill="#6a44c2"/><text x="210" y="38" text-anchor="middle" font-size="13" font-weight="800" fill="#6a44c2">${T({ar:'المعقد النشط',en:'Activated complex'})}</text>
 <line x1="64" y1="170" x2="64" y2="60" stroke="#e0474c" stroke-width="2"/><path d="M64 54 l-5 9 h10z" fill="#e0474c"/><path d="M64 176 l-5 -9 h10z" fill="#e0474c"/>
 <line x1="64" y1="52" x2="204" y2="52" stroke="#e0474c" stroke-width="1.2" stroke-dasharray="4 4"/>
 <text x="72" y="108" font-size="13" font-weight="800" fill="#e0474c">Ea</text><text x="72" y="126" font-size="12" font-weight="700" fill="#e0474c">${T({ar:'طاقة التنشيط',en:'Activation'})}</text>${LANG==='ar'?'':'<text x="72" y="141" font-size="12" font-weight="700" fill="#e0474c">energy</text>'}
 <text x="52" y="192" font-size="12" fill="#1c2a3f">${T({ar:'المتفاعلات',en:'Reactants'})}</text><text x="330" y="187" font-size="12" fill="#1c2a3f">${T({ar:'النواتج',en:'Products'})}</text></svg>
 <figcaption>${T({ar:'منحنى توضيحي لتفاعل عام.',en:'Illustrative profile for a generic reaction.'})}</figcaption></figure>`,
hiChart:()=>{ const X=t=>50+t*68, Y=c=>220-c*118.75;
  const h2=[1,.6,.35,.24,.22,.22], hi=[0,.8,1.3,1.52,1.56,1.56];
  const line=(d,c,dash)=>`<polyline points="${d.map((v,t)=>X(t)+','+Y(v)).join(' ')}" fill="none" stroke="${c}" stroke-width="3" ${dash?'stroke-dasharray="7 5"':''}/>`+d.map((v,t)=>`<circle cx="${X(t)}" cy="${Y(v)}" r="4" fill="${c}"/>`).join('');
  const yt=[0,.4,.8,1.2,1.6].map(v=>`<line x1="46" y1="${Y(v)}" x2="400" y2="${Y(v)}" stroke="#eef2f8"/><text x="42" y="${Y(v)+4}" font-size="11" fill="#5b6b82" text-anchor="end">${v}</text>`).join('');
  const xt=[0,1,2,3,4,5].map(t=>`<text x="${X(t)}" y="236" font-size="11" fill="#5b6b82" text-anchor="middle">${t}</text>`).join('');
  return `<figure class="artfig" role="img" aria-label="${T({ar:'رسم بياني من بيانات الجدول: تركيز H₂ و I₂ يقل من 1.00 إلى 0.22، وتركيز HI يزيد من صفر إلى 1.56، ومن الدقيقة 4 تثبت التركيزات.',en:'Chart of the table data: [H₂] and [I₂] fall from 1.00 to 0.22, [HI] rises from 0 to 1.56, and from minute 4 the concentrations stay constant.'})}"><svg viewBox="0 0 420 290" width="100%" aria-hidden="true" direction="ltr" font-family="Cairo,Inter,sans-serif" style="background:#fff;border:1px solid var(--line);border-radius:14px">
   ${yt}${xt}<line x1="50" y1="220" x2="400" y2="220" stroke="#9fb0c8" stroke-width="2"/><line x1="50" y1="20" x2="50" y2="220" stroke="#9fb0c8" stroke-width="2"/>
   <line x1="${X(4)}" y1="24" x2="${X(4)}" y2="220" stroke="#6a44c2" stroke-width="1.5" stroke-dasharray="4 4"/><text x="${X(4)-4}" y="20" font-size="11" font-weight="700" fill="#6a44c2" text-anchor="end">${T({ar:'الاتزان',en:'equilibrium'})}</text>
   ${line(h2,'#1d5fc2',false)}${line(hi,'#15a46d',true)}
   <text x="226" y="254" font-size="12" fill="#5b6b82" text-anchor="middle">${T({ar:'الزمن (دقيقة)',en:'Time (min)'})}</text>
   <text x="12" y="120" font-size="12" fill="#5b6b82" transform="rotate(-90 12 120)" text-anchor="middle">mol/L</text>
   <line x1="110" y1="276" x2="134" y2="276" stroke="#1d5fc2" stroke-width="3"/><text x="140" y="280" font-size="12" fill="#1c2a3f">[H₂] = [I₂]</text>
   <line x1="250" y1="276" x2="274" y2="276" stroke="#15a46d" stroke-width="3" stroke-dasharray="7 5"/><text x="280" y="280" font-size="12" fill="#1c2a3f">[HI]</text></svg>
   <figcaption>${T({ar:'بيانات توضيحية — نفس أرقام الجدول.',en:'Illustrative data — the same numbers as the table.'})}</figcaption></figure>`; },
levels:()=>{ const ar=LANG==='ar';
  const box=(i,title,inner)=>{ const x=ar?(436-i*214):(4+i*214); return `<g transform="translate(${x} 0)"><rect x="0" y="4" width="200" height="196" rx="16" fill="#f4f7fd" stroke="#dbe6f5" stroke-width="2"/><text x="100" y="30" text-anchor="middle" font-size="14" font-weight="800" fill="#1b3358">${title}</text>${inner}</g>`; };
  const no2=(x,y)=>`<circle cx="${x}" cy="${y}" r="9" fill="#4a95f5"/><circle cx="${x-12}" cy="${y+9}" r="7" fill="#e0474c"/><circle cx="${x+12}" cy="${y+9}" r="7" fill="#e0474c"/>`;
  const tube=`<rect x="80" y="48" width="40" height="112" rx="20" fill="#fff" stroke="#9fb0c8" stroke-width="2.5"/><rect x="83" y="84" width="34" height="73" rx="17" fill="#b5651d" opacity=".75"/><rect x="74" y="44" width="52" height="10" rx="4" fill="#9fb0c8"/><text x="100" y="184" text-anchor="middle" font-size="12" fill="#5b6b82">${T({ar:'لون بني',en:'brown colour'})}</text>`;
  const parts=`${no2(42,82)}${no2(42,122)}<text x="96" y="108" text-anchor="middle" font-size="22" fill="#1b3358">⇌</text><line x1="130" y1="96" x2="170" y2="96" stroke="#1b3358" stroke-width="3"/>${no2(130,96)}${no2(170,96)}<text x="42" y="160" text-anchor="middle" font-size="12" fill="#5b6b82">2NO₂</text><text x="150" y="160" text-anchor="middle" font-size="12" fill="#5b6b82">N₂O₄</text><text x="100" y="184" text-anchor="middle" font-size="12" fill="#5b6b82">${T({ar:'جزيئات',en:'molecules'})}</text>`;
  const sym=`<text x="100" y="98" text-anchor="middle" font-size="15" font-weight="700" fill="#1c2a3f" direction="ltr">2NO₂(g) ⇌ N₂O₄(g)</text><text x="74" y="124" text-anchor="middle" font-size="15" font-weight="700" fill="#1c2a3f">+</text><text x="106" y="124" text-anchor="middle" font-size="14" font-weight="700" fill="#1c2a3f">${T({ar:'حرارة',en:'heat'})}</text><text x="100" y="184" text-anchor="middle" font-size="12" fill="#5b6b82">${T({ar:'معادلة',en:'equation'})}</text>`;
  return `<figure class="artfig" role="img" aria-label="${T({ar:'المستويات الثلاثة لنفس التفاعل: عياني (أنبوبة لونها بني)، وجسيمي (جزيئان NO₂ يكوّنان جزيء N₂O₄ والعكس)، ورمزي (المعادلة 2NO₂ ⇌ N₂O₄ + حرارة).',en:'Three levels of the same reaction: macroscopic (a brown tube), particulate (two NO₂ molecules form one N₂O₄ molecule and back), symbolic (the equation 2NO₂ ⇌ N₂O₄ + heat).'})}"><svg viewBox="0 0 640 206" width="100%" aria-hidden="true" direction="ltr" font-family="Cairo,Inter,sans-serif">${box(0,T({ar:'عياني',en:'Macroscopic'}),tube)}${box(1,T({ar:'جسيمي',en:'Particulate'}),parts)}${box(2,T({ar:'رمزي',en:'Symbolic'}),sym)}</svg></figure>`; }
};
