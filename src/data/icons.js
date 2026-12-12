export const STAR = (on, s = 22) =>
  `<svg viewBox="0 0 24 24" width="${s}" height="${s}"><path d="M12 2.5l2.9 6 6.6.8-4.9 4.5 1.3 6.5L12 17l-5.9 3.3 1.3-6.5L2.5 9.3l6.6-.8z" fill="${on ? '#f0b543' : 'none'}" stroke="${on ? '#8a5a1a' : 'currentColor'}" stroke-width="1.6" stroke-linejoin="round" opacity="${on ? 1 : 0.45}"/></svg>`;

export const starsHTML = (n) =>
  `<span class="stars" aria-label="${n}/3">${[0, 1, 2].map((i) => STAR(i < n)).join('')}</span>`;

export const BADGE = (i) => {
  const c = ['#c3cca7', '#a7c4cf', '#7896b0', '#e3ad62', '#d98f7f', '#f0b543'][i];
  return `<svg class="badge" viewBox="0 0 58 64"><path d="M29 3 54 12v20c0 16-11 25-25 29C15 57 4 48 4 32V12z" fill="${c}" stroke="#463629" stroke-width="2.5"/><path d="M29 10 47 17v15c0 11-8 18-18 21-10-3-18-10-18-21V17z" fill="#fff" opacity=".35"/><text x="29" y="41" text-anchor="middle" font-family="Fredoka,sans-serif" font-size="22" font-weight="700" fill="#463629">${i + 1}</text></svg>`;
};

export const ICON = {
  wheel: '<svg viewBox="0 0 48 48"><circle cx="24" cy="24" r="21" fill="#a7c4cf" stroke="#463629" stroke-width="2.5"/><circle cx="24" cy="24" r="13" fill="none" stroke="#463629" stroke-width="5"/><circle cx="24" cy="24" r="4" fill="#463629"/><path d="M11 24h9m8 0h9M24 28v9" stroke="#463629" stroke-width="4"/></svg>',
  check: '<svg viewBox="0 0 48 48"><rect x="6" y="5" width="36" height="40" rx="7" fill="#e3ad62" stroke="#463629" stroke-width="2.5"/><path d="M13 17l4 4 7-8M13 31l4 4 7-8M28 18h8M28 32h8" fill="none" stroke="#463629" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"/></svg>',
  book: '<svg viewBox="0 0 48 48"><path d="M24 11c-6-4-13-4-19-2v30c6-2 13-2 19 2 6-4 13-4 19-2V9c-6-2-13-2-19 2z" fill="#d98f7f" stroke="#463629" stroke-width="2.5" stroke-linejoin="round"/><path d="M24 11v30" stroke="#463629" stroke-width="2.5"/><path d="M33 16l5 9h-10z" fill="#fff" stroke="#c9443b" stroke-width="2"/></svg>',
  round: '<svg viewBox="0 0 48 48"><circle cx="24" cy="24" r="21" fill="#3d6fb0" stroke="#463629" stroke-width="2.5"/><g fill="none" stroke="#fff" stroke-width="3.5" stroke-linecap="round"><path d="M16 15a12 12 0 0 1 14-3"/><path d="M36 21a12 12 0 0 1-5 13"/><path d="M21 36a12 12 0 0 1-9-11"/></g><g fill="#fff"><path d="M28 7l5 5-7 2z"/><path d="M36 36l-6 1 3-6z"/><path d="M9 21l3 6 3-5z"/></g></svg>',
  road: '<svg viewBox="0 0 48 48"><path d="M4 44h40L30 4h-12z" fill="#c3cca7" stroke="#463629" stroke-width="2.5" stroke-linejoin="round"/><path d="M20 44l3-40h2l3 40z" fill="#d6cfd2"/><path d="M24 8v6m0 6v6m0 6v8" stroke="#e3ad62" stroke-width="2"/></svg>',
  city: '<svg viewBox="0 0 48 48"><rect x="5" y="16" width="14" height="28" rx="2" fill="#a7c4cf" stroke="#463629" stroke-width="2.5"/><rect x="19" y="6" width="14" height="38" rx="2" fill="#e3ad62" stroke="#463629" stroke-width="2.5"/><rect x="33" y="22" width="11" height="22" rx="2" fill="#d98f7f" stroke="#463629" stroke-width="2.5"/><path d="M23 12h6M23 19h6M23 26h6M9 23h6M9 30h6" stroke="#463629" stroke-width="2"/></svg>',
  mway: '<svg viewBox="0 0 48 48"><rect x="4" y="4" width="40" height="40" rx="8" fill="#4f8a4c" stroke="#463629" stroke-width="2.5"/><path d="M16 38l4-26M32 38l-4-26M24 14v24" stroke="#fff" stroke-width="3" stroke-linecap="round"/><path d="M10 14h28" stroke="#fff" stroke-width="3" stroke-linecap="round"/></svg>'
};

export const LOCK = '<svg width="20" height="20" viewBox="0 0 24 24"><rect x="5" y="10" width="14" height="11" rx="2" fill="currentColor"/><path d="M8 10V7a4 4 0 0 1 8 0v3" fill="none" stroke="currentColor" stroke-width="2.5"/></svg>';

export const HERO = `<svg class="hero-art" viewBox="0 0 400 290" role="img" aria-label="A blue car with a driver and a happy dog on a winding country road">
<rect width="400" height="290" fill="#efe7d8"/><g class="drift" fill="#fbf8f1" stroke="#cfc3b0" stroke-width="1.5"><path d="M60 52q4-14 18-12 6-10 18-4 12-2 12 10 8 2 6 10H58q-6-2 2-4z"/><path d="M270 34q4-12 16-10 6-8 16-3 10 0 10 9 7 2 5 8h-50q-5-2 3-4z"/></g>
<path d="M0 150q70-48 150-26t140-18 110 20V290H0z" fill="#d3d8b6" stroke="#8d8a6c" stroke-width="1.5"/><path d="M0 196q90-40 200-14t200-6V290H0z" fill="#c3cca7" stroke="#8d8a6c" stroke-width="1.5"/>
<path d="M400 150q-60 6-80 30t-110 40-210 40" fill="none" stroke="#8d8a6c" stroke-width="46" stroke-linecap="round" opacity=".35"/><path d="M400 150q-60 6-80 30t-110 40-210 40" fill="none" stroke="#d9d1d3" stroke-width="42" stroke-linecap="round"/>
<g stroke="#7a6a5b" stroke-width="1.5"><ellipse cx="70" cy="96" rx="18" ry="28" fill="#a9b6a3"/><path d="M70 150v-40m0 12-8-8m8 0 8-8" fill="none"/><ellipse cx="108" cy="116" rx="13" ry="20" fill="#bfc2a0"/><path d="M108 150v-30" fill="none"/><ellipse cx="330" cy="92" rx="11" ry="18" fill="#bfc6b6"/><path d="M330 126v-30" fill="none"/><ellipse cx="356" cy="88" rx="10" ry="17" fill="#bfc6b6"/><path d="M356 122v-30" fill="none"/></g>
<g class="bob"><ellipse cx="205" cy="246" rx="110" ry="8" fill="#7a6a5b" opacity=".18"/>
<g class="spin"><circle cx="150" cy="226" r="20" fill="#5b4636"/><circle cx="150" cy="226" r="9" fill="#d8dde0" stroke="#5b4636" stroke-width="1.5"/><path d="M150 218v16M142 226h16" stroke="#5b4636" stroke-width="2"/></g>
<g class="spin"><circle cx="262" cy="226" r="20" fill="#5b4636"/><circle cx="262" cy="226" r="9" fill="#d8dde0" stroke="#5b4636" stroke-width="1.5"/><path d="M262 218v16M254 226h16" stroke="#5b4636" stroke-width="2"/></g>
<path d="M104 214q-2-28 26-34l30-4q16-40 58-40 40 0 58 40l18 4q20 4 20 30v6q0 8-8 8h-12a24 24 0 0 0-46 0H174a24 24 0 0 0-46 0h-16q-8 0-8-10z" fill="#7896b0" stroke="#463629" stroke-width="2"/>
<path d="M168 176q12-30 42-32v32z" fill="#e8eef2" stroke="#463629" stroke-width="1.8"/><path d="M218 144q30 0 44 32h-44z" fill="#e8eef2" stroke="#463629" stroke-width="1.8"/><path d="M214 144v70" stroke="#463629" stroke-width="1.5"/>
<path d="M180 176c0-14 6-22 15-22s14 8 14 22" fill="#6b4a33"/><circle cx="196" cy="164" r="8" fill="#f6dcc8" stroke="#463629" stroke-width="1.2"/><circle cx="200" cy="166" r="1.8" fill="#e9a3a0"/><path d="M184 176q12-6 24 0" fill="#e9e4da" stroke="#463629" stroke-width="1.2"/>
<ellipse cx="244" cy="154" rx="15" ry="13" fill="#e3ad62" stroke="#463629" stroke-width="1.5"/><path class="ear" d="M256 146q16-6 22 4-8 2-16 8z" fill="#d6984a" stroke="#463629" stroke-width="1.3"/>
<circle cx="240" cy="151" r="1.6" fill="#463629"/><circle cx="248" cy="151" r="1.6" fill="#463629"/><ellipse cx="244" cy="157" rx="3" ry="2.2" fill="#463629"/><path d="M243 161q1 8 5 6 2-2 0-7" fill="#e98a95" stroke="#463629" stroke-width="1"/>
<circle cx="306" cy="200" r="6" fill="#fff4d6" stroke="#463629" stroke-width="1.5"/><path d="M226 196h14" stroke="#463629" stroke-width="2" stroke-linecap="round"/></g></svg>`;

export const SIGN = {
  yield: '<svg viewBox="0 0 100 100"><path d="M8 14h84L50 90z" fill="#fff" stroke="#c9443b" stroke-width="9" stroke-linejoin="round"/></svg>',
  stop: '<svg viewBox="0 0 100 100"><path d="M30 4h40l26 26v40L70 96H30L4 70V30z" fill="#c9443b" stroke="#fff" stroke-width="4"/><text x="50" y="60" text-anchor="middle" font-family="Nunito,sans-serif" font-weight="800" font-size="26" fill="#fff">STOP</text></svg>',
  priority: '<svg viewBox="0 0 100 100"><rect x="18" y="18" width="64" height="64" transform="rotate(45 50 50)" fill="#fff" stroke="#222" stroke-width="2"/><rect x="28" y="28" width="44" height="44" transform="rotate(45 50 50)" fill="#f2c230"/></svg>',
  endpri: '<svg viewBox="0 0 100 100"><rect x="18" y="18" width="64" height="64" transform="rotate(45 50 50)" fill="#fff" stroke="#222" stroke-width="2"/><rect x="28" y="28" width="44" height="44" transform="rotate(45 50 50)" fill="#f2c230"/><path d="M22 78 78 22" stroke="#222" stroke-width="9"/></svg>',
  cross: '<svg viewBox="0 0 100 100"><rect x="6" y="6" width="88" height="88" rx="8" fill="#3d6fb0"/><path d="M50 14 88 84H12z" fill="#fff"/><circle cx="52" cy="40" r="5" fill="#222"/><path d="M50 47l-6 18m6-18 7 16m-7-16-9 8m9-8 10 6M44 65l-5 12m14-14 4 14" stroke="#222" stroke-width="4" stroke-linecap="round"/><path d="M28 80h44" stroke="#222" stroke-width="3" stroke-dasharray="5 4"/></svg>',
  noentry: '<svg viewBox="0 0 100 100"><circle cx="50" cy="50" r="44" fill="#c9443b" stroke="#fff" stroke-width="4"/><rect x="20" y="42" width="60" height="16" fill="#fff"/></svg>',
  round: '<svg viewBox="0 0 100 100"><circle cx="50" cy="50" r="44" fill="#3d6fb0" stroke="#fff" stroke-width="4"/><g fill="none" stroke="#fff" stroke-width="7" stroke-linecap="round"><path d="M34 32a24 24 0 0 1 26-6"/><path d="M73 47a24 24 0 0 1-10 25"/><path d="M42 74a24 24 0 0 1-17-21"/></g><g fill="#fff"><path d="M58 14l11 10-14 5z"/><path d="M72 76l-13 2 6-12z"/><path d="M18 44l7 12 7-11z"/></g></svg>'
};

export const COCKPIT = `<svg viewBox="0 0 400 320" aria-hidden="true"><defs>
<linearGradient id="ck-sky" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#b9d4e8"/><stop offset=".7" stop-color="#e6eef2"/><stop offset="1" stop-color="#f1efe8"/></linearGradient>
<linearGradient id="ck-dash" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#4a4d52"/><stop offset=".25" stop-color="#2c2e32"/><stop offset="1" stop-color="#1b1c1f"/></linearGradient>
<linearGradient id="ck-top" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#5d6167"/><stop offset="1" stop-color="#34363a"/></linearGradient>
<linearGradient id="ck-rim" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#3b3e43"/><stop offset=".5" stop-color="#18191b"/><stop offset="1" stop-color="#2d2f33"/></linearGradient>
<radialGradient id="ck-hub" cx=".45" cy=".35" r=".7"><stop offset="0" stop-color="#4a4d52"/><stop offset="1" stop-color="#1c1d20"/></radialGradient>
<linearGradient id="ck-scr" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#16324a"/><stop offset="1" stop-color="#0b1824"/></linearGradient>
<linearGradient id="ck-chrome" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#eef0f2"/><stop offset=".5" stop-color="#a9aeb4"/><stop offset="1" stop-color="#d4d8dc"/></linearGradient>
<linearGradient id="ck-cons" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#2b2d31"/><stop offset="1" stop-color="#151618"/></linearGradient>
<radialGradient id="ck-gauge" cx=".5" cy=".5" r=".55"><stop offset="0" stop-color="#1d2a36"/><stop offset="1" stop-color="#0a0f14"/></radialGradient>
<linearGradient id="ck-mirror" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#c9d9e4"/><stop offset="1" stop-color="#8ea4b3"/></linearGradient>
<linearGradient id="ck-body" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#93abc2"/><stop offset="1" stop-color="#5f7c96"/></linearGradient></defs>
<rect width="400" height="320" fill="#cfc9bf"/>
<path d="M30 0h340l-36 132H66z" fill="url(#ck-sky)"/>
<path d="M66 132l60-46h148l60 46z" fill="#b7c49a"/><path d="M150 132l34-46h32l34 46z" fill="#8f9399"/><path d="M200 132v-8m0-8v-7m0-7v-5m0-5v-3" stroke="#f2d27a" stroke-width="2.4"/>
<path d="M66 86h268" stroke="#9fab86" stroke-width="2"/><g fill="#7f9472"><ellipse cx="96" cy="80" rx="10" ry="14"/><ellipse cx="300" cy="78" rx="12" ry="16"/><ellipse cx="318" cy="82" rx="8" ry="11"/></g>
<rect x="191" y="98" width="18" height="10" rx="3" fill="#7c8ea0"/><rect x="193" y="100" width="14" height="4" rx="2" fill="#c4554a"/>
<path d="M0 0h30l36 132-28 14L0 150z" fill="#2a2b2e"/><path d="M400 0h-30l-36 132 28 14 38 4z" fill="#2a2b2e"/>
<path d="M0 0h400v14H0z" fill="#d9d4cb"/>
<rect x="196" y="12" width="8" height="12" fill="#2a2b2e"/><rect x="162" y="20" width="76" height="22" rx="9" fill="#1d1e21"/><rect x="167" y="24" width="66" height="14" rx="6" fill="url(#ck-mirror)"/><path d="M175 26l12 10" stroke="#fff" stroke-width="2" opacity=".45"/>
<path d="M0 118l26-6 10 30-36 14z" fill="url(#ck-body)"/><path d="M4 124l18-4 7 20-25 9z" fill="url(#ck-mirror)" stroke="#1d1e21" stroke-width="2"/>
<path d="M400 118l-26-6-10 30 36 14z" fill="url(#ck-body)"/><path d="M396 124l-18-4-7 20 25 9z" fill="url(#ck-mirror)" stroke="#1d1e21" stroke-width="2"/>
<path d="M0 150Q200 104 400 150v170H0z" fill="url(#ck-dash)"/><path d="M0 150Q200 104 400 150v10Q200 116 0 160z" fill="url(#ck-top)"/>
<path d="M70 168q0-30 32-34h96q32 4 32 34z" fill="#141517"/>
<rect x="78" y="140" width="146" height="58" rx="18" fill="#08090b" stroke="#3a3c40" stroke-width="2"/>
<circle cx="112" cy="170" r="25" fill="url(#ck-gauge)" stroke="#6c7076" stroke-width="2"/><circle cx="190" cy="170" r="25" fill="url(#ck-gauge)" stroke="#6c7076" stroke-width="2"/>
<g stroke="#cfd6dc" stroke-width="1.4"><path d="M93 182l4-3M90 170h5M93 157l4 3M104 148l2 4M120 148l-2 4M131 157l-4 3M134 170h-5"/><path d="M171 182l4-3M168 170h5M171 157l4 3M182 148l2 4M198 148l-2 4M209 157l-4 3M212 170h-5"/></g>
<path d="M112 170l14-12" stroke="#ff6a4d" stroke-width="2.6" stroke-linecap="round"/><path d="M190 170l-10-14" stroke="#ff6a4d" stroke-width="2.6" stroke-linecap="round"/><circle cx="112" cy="170" r="3.5" fill="#cfd6dc"/><circle cx="190" cy="170" r="3.5" fill="#cfd6dc"/>
<text x="112" y="188" text-anchor="middle" font-family="Nunito,sans-serif" font-size="8" fill="#9fc6e6" font-weight="800">km/h</text><text x="190" y="188" text-anchor="middle" font-family="Nunito,sans-serif" font-size="7" fill="#9fc6e6" font-weight="800">x1000</text>
<rect x="138" y="148" width="26" height="40" rx="4" fill="#0f1a24"/><text x="151" y="173" text-anchor="middle" font-family="Nunito,sans-serif" font-size="13" fill="#e8f3fb" font-weight="800">50</text>
<rect x="141" y="152" width="5" height="4" rx="1" fill="#e04b3c"/><rect x="148" y="152" width="5" height="4" rx="1" fill="#f0b543"/><rect x="155" y="152" width="5" height="4" rx="1" fill="#3d7fd6"/><rect x="148" y="180" width="5" height="4" rx="1" fill="#4fb36a"/>
<g fill="#111214" stroke="#45484d" stroke-width="1.5"><rect x="14" y="156" width="42" height="20" rx="6"/><rect x="246" y="124" width="36" height="14" rx="5"/><rect x="310" y="124" width="36" height="14" rx="5"/><rect x="346" y="156" width="42" height="20" rx="6"/></g>
<g stroke="#2e3034" stroke-width="2"><path d="M18 163h34M18 169h34M250 129h28M314 129h28M350 163h34M350 169h34"/></g>
<rect x="286" y="122" width="20" height="18" rx="5" fill="#16171a" stroke="#45484d" stroke-width="1.5"/><path d="M290 136l6-10 6 10z" fill="none" stroke="#e04b3c" stroke-width="2.2" stroke-linejoin="round"/>
<rect x="248" y="146" width="96" height="54" rx="8" fill="#0b0c0e" stroke="#45484d" stroke-width="1.5"/><rect x="252" y="150" width="88" height="46" rx="5" fill="url(#ck-scr)"/>
<path d="M258 186q16-14 30-10t26-16 22-8" fill="none" stroke="#5aa0d8" stroke-width="2.4"/><path d="M262 158h30M262 164h20" stroke="#8fb8d6" stroke-width="2"/><circle cx="296" cy="178" r="3" fill="#f0b543"/>
<rect x="248" y="206" width="96" height="30" rx="8" fill="#1a1b1e" stroke="#45484d" stroke-width="1.5"/>
<circle cx="264" cy="221" r="10" fill="url(#ck-chrome)" stroke="#2a2b2e" stroke-width="1.5"/><circle cx="264" cy="221" r="6" fill="#2a2c30"/><circle cx="328" cy="221" r="10" fill="url(#ck-chrome)" stroke="#2a2b2e" stroke-width="1.5"/><circle cx="328" cy="221" r="6" fill="#2a2c30"/>
<rect x="284" y="212" width="24" height="18" rx="4" fill="#2a2c30" stroke="#55585e" stroke-width="1.2"/><path d="M289 219q7-5 14 0M289 223q7-5 14 0M289 227q7-5 14 0" fill="none" stroke="#f08a3c" stroke-width="1.5"/>
<path d="M236 242h120l26 78H210z" fill="url(#ck-cons)" stroke="#3a3c40" stroke-width="1.5"/>
<rect x="266" y="254" width="62" height="30" rx="10" fill="#101113" stroke="#3a3c40" stroke-width="1.5"/><path d="M290 262h14v30h-14z" fill="#0b0c0e"/><rect x="286" y="250" width="22" height="26" rx="9" fill="url(#ck-hub)" stroke="#55585e" stroke-width="1.5"/><text x="297" y="290" text-anchor="middle" font-family="Nunito,sans-serif" font-size="7" fill="#cfd6dc" font-weight="800">P R N D</text>
<rect x="328" y="290" width="22" height="16" rx="4" fill="#1d1e21" stroke="#55585e" stroke-width="1.2"/><circle cx="339" cy="298" r="5" fill="none" stroke="#e04b3c" stroke-width="1.4"/><text x="339" y="300.5" text-anchor="middle" font-family="Nunito,sans-serif" font-size="6" fill="#e04b3c" font-weight="800">P</text>
<circle cx="258" cy="300" r="9" fill="#0b0c0e" stroke="#3a3c40" stroke-width="1.5"/>
<path d="M0 236h230l-14 84H0z" fill="#131416"/>
<rect x="124" y="284" width="34" height="22" rx="4" fill="#3a3c40" stroke="#62666c" stroke-width="1.4"/><path d="M128 290h26M128 296h26M128 302h26" stroke="#55585e" stroke-width="1.2"/>
<rect x="172" y="276" width="16" height="36" rx="4" fill="#3a3c40" stroke="#62666c" stroke-width="1.4"/><path d="M176 282v24M184 282v24" stroke="#55585e" stroke-width="1.2"/>
<path d="M14 248h16l4 6H14z" fill="#33353a" stroke="#62666c" stroke-width="1.2"/>
<circle cx="32" cy="196" r="13" fill="url(#ck-chrome)" stroke="#2a2b2e" stroke-width="1.5"/><circle cx="32" cy="196" r="8" fill="#2a2c30"/><path d="M32 188v6" stroke="#f2f2f2" stroke-width="2"/><path d="M14 186l4 2M50 186l-4 2" stroke="#9aa0a6" stroke-width="1.5"/>
<path d="M96 206l-36-12" stroke="#2c2e32" stroke-width="9" stroke-linecap="round"/><path d="M66 196l-8-3" stroke="#6c7076" stroke-width="9" stroke-linecap="round"/>
<path d="M206 206l36-12" stroke="#2c2e32" stroke-width="9" stroke-linecap="round"/><path d="M236 196l8-3" stroke="#6c7076" stroke-width="9" stroke-linecap="round"/>
<circle cx="151" cy="236" r="60" fill="none" stroke="url(#ck-rim)" stroke-width="15"/><circle cx="151" cy="236" r="67.5" fill="none" stroke="#0d0e10" stroke-width="1"/><path d="M110 196a60 60 0 0 1 82 0" fill="none" stroke="#5d6167" stroke-width="2" opacity=".7"/>
<path d="M96 238q20-10 34-8M206 238q-20-10-34-8" stroke="#202124" stroke-width="15" stroke-linecap="round"/><path d="M151 258v34" stroke="#202124" stroke-width="16"/>
<rect x="118" y="214" width="66" height="44" rx="18" fill="url(#ck-hub)" stroke="#3a3c40" stroke-width="1.5"/><ellipse cx="151" cy="234" rx="10" ry="7" fill="none" stroke="#8d9298" stroke-width="2"/>
<g fill="#5d6167"><circle cx="108" cy="236" r="3"/><circle cx="116" cy="232" r="3"/><circle cx="194" cy="236" r="3"/><circle cx="186" cy="232" r="3"/></g></svg>`;

export const ENGINE = `<svg viewBox="0 0 400 300" aria-hidden="true"><defs>
<linearGradient id="en-bay" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#2c2e31"/><stop offset="1" stop-color="#17181a"/></linearGradient>
<linearGradient id="en-hood" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#6a7f92"/><stop offset="1" stop-color="#4b5d6e"/></linearGradient>
<linearGradient id="en-cover" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#4d5157"/><stop offset=".45" stop-color="#2a2c30"/><stop offset="1" stop-color="#1b1c1f"/></linearGradient>
<linearGradient id="en-fender" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="#5f7c96"/><stop offset="1" stop-color="#93abc2"/></linearGradient>
<linearGradient id="en-tank" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="#e9e6df"/><stop offset=".5" stop-color="#fbfaf6"/><stop offset="1" stop-color="#d6d2c9"/></linearGradient>
<linearGradient id="en-batt" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#3a3c40"/><stop offset="1" stop-color="#111214"/></linearGradient></defs>
<rect width="400" height="300" fill="#cfc9bf"/>
<path d="M20 0h360l-12 46H32z" fill="url(#en-hood)"/><path d="M40 8h320M44 20h312M48 32h304" stroke="#3f4f5e" stroke-width="1.5" opacity=".6"/>
<path d="M360 40l-40 90" stroke="#b9bec4" stroke-width="3"/>
<path d="M0 46h400v254H0z" fill="url(#en-fender)"/><path d="M28 50h344l-6 226H34z" fill="url(#en-bay)"/>
<ellipse cx="62" cy="80" rx="26" ry="18" fill="#26282b" stroke="#3d4044" stroke-width="2"/><circle cx="62" cy="80" r="7" fill="#4b4f55"/><ellipse cx="340" cy="80" rx="26" ry="18" fill="#26282b" stroke="#3d4044" stroke-width="2"/><circle cx="340" cy="80" r="7" fill="#4b4f55"/>
<path d="M112 98h176l16 18v84l-14 20H110l-14-20v-84z" fill="url(#en-cover)" stroke="#55585e" stroke-width="2"/>
<path d="M126 132h148M126 148h148M126 164h148M126 180h148" stroke="#1a1b1d" stroke-width="3"/><path d="M126 130h148M126 146h148M126 162h148M126 178h148" stroke="#5a5e64" stroke-width="1"/>
<rect x="176" y="108" width="48" height="14" rx="4" fill="#3a3d42"/><text x="200" y="118.5" text-anchor="middle" font-family="Nunito,sans-serif" font-size="8" fill="#9aa0a6" font-weight="800">1.5 TSI</text>
<circle cx="232" cy="198" r="12" fill="#111214" stroke="#4d5157" stroke-width="2"/><path d="M225 198q6-6 12 0l3-2" fill="none" stroke="#f0b543" stroke-width="2"/><path d="M226 201h11" stroke="#f0b543" stroke-width="2"/>
<path d="M140 102q-6-20 4-28" fill="none" stroke="#e3c14a" stroke-width="3"/><circle cx="147" cy="66" r="9" fill="none" stroke="#f2c230" stroke-width="5"/>
<rect x="74" y="58" width="38" height="36" rx="7" fill="url(#en-tank)" stroke="#8a857c" stroke-width="1.5"/><rect x="74" y="66" width="38" height="20" fill="#e9d9a3" opacity=".75"/><path d="M76 70h8M76 84h8" stroke="#463629" stroke-width="1.2"/><rect x="82" y="50" width="22" height="10" rx="3" fill="#f2c230" stroke="#463629" stroke-width="1.2"/>
<rect x="292" y="56" width="52" height="44" rx="10" fill="url(#en-tank)" stroke="#8a857c" stroke-width="1.5"/><rect x="292" y="70" width="52" height="24" fill="#f3b7c4" opacity=".8"/><path d="M296 74h10M296 90h10" stroke="#463629" stroke-width="1.2"/><text x="318" y="66" text-anchor="middle" font-family="Nunito,sans-serif" font-size="6" fill="#463629" font-weight="800">MAX</text><rect x="308" y="46" width="22" height="12" rx="4" fill="#202124" stroke="#3a3c40" stroke-width="1.2"/>
<rect x="44" y="150" width="64" height="48" rx="5" fill="url(#en-batt)" stroke="#3a3c40" stroke-width="1.5"/><rect x="50" y="142" width="16" height="10" rx="2" fill="#c4554a" stroke="#463629" stroke-width="1"/><rect x="86" y="142" width="14" height="10" rx="2" fill="#202124" stroke="#55585e" stroke-width="1"/><text x="58" y="176" font-family="Nunito,sans-serif" font-size="16" font-weight="800" fill="#e8e8e8">+</text><text x="88" y="176" font-family="Nunito,sans-serif" font-size="16" font-weight="800" fill="#e8e8e8">−</text><rect x="52" y="184" width="48" height="8" rx="2" fill="#2a2c30"/>
<rect x="50" y="108" width="48" height="30" rx="5" fill="#16171a" stroke="#3a3c40" stroke-width="1.5"/><path d="M58 118h32M58 126h32" stroke="#3a3c40" stroke-width="2"/>
<path d="M236 224h64q10 0 10 10v14q0 8-10 8h-64q-10 0-10-8v-14q0-10 10-10z" fill="#1c1d20" stroke="#3d4044" stroke-width="1.5"/><path d="M226 240q-30 0-40-24" fill="none" stroke="#202124" stroke-width="14" stroke-linecap="round"/>
<rect x="314" y="196" width="40" height="50" rx="8" fill="#16171a" stroke="#3a3c40" stroke-width="1.5"/><circle cx="334" cy="196" r="10" fill="#3d7fd6" stroke="#1d3f6e" stroke-width="2"/><path d="M329 196q5-6 10 0M330 199l-1 3M334 199v3M338 199l1 3" stroke="#fff" stroke-width="1.3" fill="none"/>
<rect x="34" y="262" width="332" height="14" rx="4" fill="#3a3c40"/><path d="M44 266h312M44 272h312" stroke="#2a2c30" stroke-width="2"/><rect x="188" y="254" width="24" height="12" rx="3" fill="#8d9298" stroke="#2a2c30" stroke-width="1.5"/>
<path d="M0 276h400v24H0z" fill="#5f7c96"/><path d="M80 284h240v10H80z" fill="#1c1d20" rx="4"/></svg>`;

export const POLESTAR_COCKPIT = `<svg viewBox="0 0 400 320" aria-hidden="true"><defs>
<linearGradient id="ps-sky" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#b9d4e8"/><stop offset=".7" stop-color="#e6eef2"/><stop offset="1" stop-color="#f1efe8"/></linearGradient>
<linearGradient id="ps-dash" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#3c4045"/><stop offset=".3" stop-color="#232528"/><stop offset="1" stop-color="#141517"/></linearGradient>
<linearGradient id="ps-top" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#555a60"/><stop offset="1" stop-color="#2d3034"/></linearGradient>
<linearGradient id="ps-scr" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#142330"/><stop offset="1" stop-color="#0b1117"/></linearGradient>
<linearGradient id="ps-body" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#c6cbd0"/><stop offset="1" stop-color="#7f8790"/></linearGradient>
<linearGradient id="ps-mirror" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#c9d9e4"/><stop offset="1" stop-color="#8ea4b3"/></linearGradient>
<linearGradient id="ps-gold" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#f0c45a"/><stop offset="1" stop-color="#b68324"/></linearGradient></defs>
<rect width="400" height="320" fill="#cfc9bf"/>
<path d="M30 0h340l-36 130H66z" fill="url(#ps-sky)"/>
<path d="M66 130l60-44h148l60 44z" fill="#b7c49a"/><path d="M150 130l34-44h32l34 44z" fill="#8f9399"/><path d="M200 130v-8m0-8v-7m0-7v-5m0-5v-3" stroke="#f2d27a" stroke-width="2.4"/>
<path d="M66 86h268" stroke="#9fab86" stroke-width="2"/><g fill="#7f9472"><ellipse cx="96" cy="80" rx="10" ry="14"/><ellipse cx="300" cy="78" rx="12" ry="16"/></g>
<path d="M0 0h30l36 130-28 14L0 148z" fill="#222427"/><path d="M400 0h-30l-36 130 28 14 38 4z" fill="#222427"/>
<path d="M0 0h400v13H0z" fill="#d9d4cb"/>
<rect x="197" y="11" width="6" height="12" fill="#222427"/><rect x="164" y="20" width="72" height="19" rx="5" fill="#0d0e10" stroke="#4a4e54" stroke-width="1.2"/><rect x="166" y="22" width="68" height="15" rx="4" fill="url(#ps-mirror)"/><path d="M174 24l10 11" stroke="#fff" stroke-width="1.8" opacity=".45"/>
<path d="M0 118l25-6 9 28-34 14z" fill="url(#ps-body)"/><path d="M4 123l17-4 6 19-23 9z" fill="url(#ps-mirror)" stroke="#1d1e21" stroke-width="1.5"/>
<path d="M400 118l-25-6-9 28 34 14z" fill="url(#ps-body)"/><path d="M396 123l-17-4-6 19 23 9z" fill="url(#ps-mirror)" stroke="#1d1e21" stroke-width="1.5"/>
<path d="M0 148Q200 108 400 148v172H0z" fill="url(#ps-dash)"/><path d="M0 148Q200 108 400 148v10Q200 120 0 158z" fill="url(#ps-top)"/>
<text x="366" y="142" text-anchor="end" font-family="Nunito,sans-serif" font-size="7" fill="#cfd6dc" font-weight="800" letter-spacing="1.2">POLESTAR 2</text>
<rect x="80" y="138" width="142" height="58" rx="12" fill="#090b0d" stroke="#45494f" stroke-width="2"/>
<rect x="85" y="143" width="132" height="48" rx="8" fill="url(#ps-scr)"/>
<path d="M95 178a22 22 0 1 1 36 0" fill="none" stroke="#2c4b66" stroke-width="4" stroke-linecap="round"/><path d="M95 178a22 22 0 0 1 18-26" fill="none" stroke="#6ec1ff" stroke-width="4" stroke-linecap="round"/>
<text x="113" y="172" text-anchor="middle" font-family="Nunito,sans-serif" font-size="15" fill="#f3f8fc" font-weight="800">50</text><text x="113" y="182" text-anchor="middle" font-family="Nunito,sans-serif" font-size="6.5" fill="#8fb8d6" font-weight="800">km/h</text>
<path d="M174 178a22 22 0 1 1 36 0" fill="none" stroke="#2c4b66" stroke-width="4" stroke-linecap="round"/><path d="M174 178a22 22 0 0 1 10-22" fill="none" stroke="#53c882" stroke-width="4" stroke-linecap="round"/>
<text x="192" y="170" text-anchor="middle" font-family="Nunito,sans-serif" font-size="9" fill="#d9f5e4" font-weight="800">84%</text><text x="192" y="181" text-anchor="middle" font-family="Nunito,sans-serif" font-size="6" fill="#8fb8d6" font-weight="800">390 km</text>
<rect x="139" y="149" width="24" height="36" rx="4" fill="#101b26"/><path d="M145 178l6-18 6 18" fill="none" stroke="#5aa0d8" stroke-width="1.6"/>
<rect x="141" y="152" width="5" height="4" rx="1" fill="#e04b3c"/><rect x="148" y="152" width="5" height="4" rx="1" fill="#f0b543"/><rect x="155" y="152" width="5" height="4" rx="1" fill="#3d7fd6"/>
<g fill="#16181a" stroke="#45484d" stroke-width="1.3"><rect x="14" y="154" width="42" height="18" rx="4"/><rect x="242" y="130" width="26" height="24" rx="4"/><rect x="330" y="130" width="26" height="24" rx="4"/><rect x="346" y="154" width="42" height="18" rx="4"/></g>
<rect x="270" y="122" width="58" height="94" rx="7" fill="#0c0d0f" stroke="#52565c" stroke-width="1.8"/>
<rect x="274" y="126" width="50" height="86" rx="4" fill="url(#ps-scr)"/>
<path d="M279 144h40M279 166h40M279 188h40" stroke="#223447" stroke-width="1"/>
<path d="M282 158q10-10 18-6t16-10" fill="none" stroke="#5aa0d8" stroke-width="2"/><circle cx="304" cy="150" r="2.5" fill="#f0b543"/>
<text x="299" y="137" text-anchor="middle" font-family="Nunito,sans-serif" font-size="6.5" fill="#9fc6e6" font-weight="800">Google Maps</text>
<path d="M282 178q6-4 12 0M304 178q6-4 12 0" fill="none" stroke="#f08a3c" stroke-width="1.8"/><text x="299" y="202" text-anchor="middle" font-family="Nunito,sans-serif" font-size="6.5" fill="#cfd6dc" font-weight="800">21° · AUTO · MAX</text>
<rect x="287" y="222" width="24" height="16" rx="4" fill="#17181b" stroke="#45484d" stroke-width="1.2"/><path d="M294 234l5-8 5 8z" fill="none" stroke="#e04b3c" stroke-width="1.8" stroke-linejoin="round"/>
<path d="M238 242h122l24 78H214z" fill="#1c1e21" stroke="#3c4046" stroke-width="1.5"/>
<rect x="274" y="248" width="50" height="38" rx="10" fill="#101113" stroke="#45484d" stroke-width="1.4"/>
<path d="M288 250h22l4 20h-30z" fill="#2a2d32" stroke="#62666c" stroke-width="1.4"/><path d="M299 253l2 4 4 2-4 2-2 4-2-4-4-2 4-2z" fill="url(#ps-gold)"/><text x="299" y="281" text-anchor="middle" font-family="Nunito,sans-serif" font-size="6.5" fill="#cfd6dc" font-weight="800">R · N · D</text>
<rect x="332" y="288" width="22" height="16" rx="4" fill="#1b1c1f" stroke="#55585e" stroke-width="1.2"/><circle cx="343" cy="296" r="5" fill="none" stroke="#e04b3c" stroke-width="1.4"/><text x="343" y="298.5" text-anchor="middle" font-family="Nunito,sans-serif" font-size="6" fill="#e04b3c" font-weight="800">P</text>
<path d="M0 236h228l-14 84H0z" fill="#121315"/>
<rect x="124" y="284" width="34" height="22" rx="4" fill="#3a3c40" stroke="#62666c" stroke-width="1.4"/><path d="M128 290h26M128 296h26M128 302h26" stroke="#55585e" stroke-width="1.2"/>
<rect x="172" y="276" width="16" height="36" rx="4" fill="#3a3c40" stroke="#62666c" stroke-width="1.4"/><path d="M176 282v24M184 282v24" stroke="#55585e" stroke-width="1.2"/>
<path d="M14 248h16l4 6H14z" fill="#33353a" stroke="#62666c" stroke-width="1.2"/>
<path d="M96 206l-36-12" stroke="#2c2e32" stroke-width="9" stroke-linecap="round"/><path d="M66 196l-8-3" stroke="#6c7076" stroke-width="9" stroke-linecap="round"/>
<path d="M206 206l36-12" stroke="#2c2e32" stroke-width="9" stroke-linecap="round"/><path d="M236 196l8-3" stroke="#6c7076" stroke-width="9" stroke-linecap="round"/>
<circle cx="151" cy="236" r="58" fill="none" stroke="#1b1c1f" stroke-width="14"/><circle cx="151" cy="236" r="65" fill="none" stroke="#0c0d0e" stroke-width="1"/>
<path d="M96 238q20-8 34-6M206 238q-20-8-34-6" stroke="#232528" stroke-width="14" stroke-linecap="round"/><path d="M151 258v32" stroke="#232528" stroke-width="14"/>
<rect x="122" y="216" width="58" height="42" rx="14" fill="#232528" stroke="#45484d" stroke-width="1.5"/><path d="M151 229l2.5 5.5 5.5 2.5-5.5 2.5-2.5 5.5-2.5-5.5-5.5-2.5 5.5-2.5z" fill="#e6eaee"/>
<g fill="#5d6167"><circle cx="109" cy="235" r="3"/><circle cx="117" cy="232" r="3"/><circle cx="193" cy="235" r="3"/><circle cx="185" cy="232" r="3"/></g></svg>`;

export const POLESTAR_ENGINE = `<svg viewBox="0 0 400 300" aria-hidden="true"><defs>
<linearGradient id="pe-hood" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#c6cbd0"/><stop offset="1" stop-color="#8b929a"/></linearGradient>
<linearGradient id="pe-bay" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#27292c"/><stop offset="1" stop-color="#151618"/></linearGradient>
<linearGradient id="pe-tank" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="#e9e6df"/><stop offset=".5" stop-color="#fbfaf6"/><stop offset="1" stop-color="#d6d2c9"/></linearGradient></defs>
<rect width="400" height="300" fill="#cfc9bf"/>
<path d="M20 0h360l-12 46H32z" fill="url(#pe-hood)"/><path d="M360 40l-40 90" stroke="#b9bec4" stroke-width="3"/>
<path d="M0 46h400v254H0z" fill="#9ea4ab"/><path d="M28 50h344l-6 226H34z" fill="url(#pe-bay)"/>
<rect x="98" y="88" width="204" height="132" rx="16" fill="#1b1c1f" stroke="#45484d" stroke-width="2"/>
<rect x="114" y="104" width="172" height="100" rx="10" fill="#121315" stroke="#34373c" stroke-width="1.5"/>
<text x="200" y="122" text-anchor="middle" font-family="Nunito,sans-serif" font-size="8" fill="#8d9298" font-weight="800" letter-spacing="1">FRUNK · POLESTAR 2</text>
<rect x="134" y="138" width="54" height="46" rx="7" fill="#2a2d32" stroke="#55585e" stroke-width="1.4"/><text x="161" y="164" text-anchor="middle" font-family="Nunito,sans-serif" font-size="7" fill="#cfd6dc" font-weight="800">TYRE KIT</text>
<rect x="204" y="144" width="60" height="34" rx="6" fill="#3a3d42" stroke="#62666c" stroke-width="1.4"/><path d="M214 156l6-6 6 6M220 150v14" stroke="#f0b543" stroke-width="2" fill="none"/><text x="242" y="164" text-anchor="middle" font-family="Nunito,sans-serif" font-size="6.5" fill="#e8e8e8" font-weight="800">TOW EYE</text>
<rect x="66" y="58" width="38" height="36" rx="7" fill="url(#pe-tank)" stroke="#8a857c" stroke-width="1.5"/><rect x="66" y="66" width="38" height="20" fill="#e9d9a3" opacity=".75"/><rect x="74" y="50" width="22" height="10" rx="3" fill="#f2c230" stroke="#463629" stroke-width="1.2"/>
<rect x="294" y="56" width="52" height="44" rx="10" fill="url(#pe-tank)" stroke="#8a857c" stroke-width="1.5"/><rect x="294" y="70" width="52" height="24" fill="#f3b7c4" opacity=".8"/><text x="320" y="66" text-anchor="middle" font-family="Nunito,sans-serif" font-size="6" fill="#463629" font-weight="800">MAX</text><rect x="310" y="46" width="22" height="12" rx="4" fill="#202124" stroke="#3a3c40" stroke-width="1.2"/>
<rect x="44" y="150" width="44" height="54" rx="5" fill="#1c1d20" stroke="#3a3c40" stroke-width="1.5"/><rect x="50" y="142" width="12" height="8" rx="2" fill="#c4554a"/><rect x="70" y="142" width="12" height="8" rx="2" fill="#202124"/><text x="56" y="178" font-family="Nunito,sans-serif" font-size="13" font-weight="800" fill="#e8e8e8">+</text><text x="72" y="178" font-family="Nunito,sans-serif" font-size="13" font-weight="800" fill="#e8e8e8">−</text>
<rect x="314" y="180" width="40" height="52" rx="8" fill="#16171a" stroke="#3a3c40" stroke-width="1.5"/><circle cx="334" cy="180" r="10" fill="#3d7fd6" stroke="#1d3f6e" stroke-width="2"/><path d="M329 180q5-6 10 0M330 183l-1 3M334 183v3M338 183l1 3" stroke="#fff" stroke-width="1.3" fill="none"/>
<path d="M54 114l14-24 14 24z" fill="#f0b543" stroke="#202124" stroke-width="1.5"/><path d="M69 101l-3 5h4l-2 5" stroke="#202124" stroke-width="1.5" fill="none"/>
<rect x="34" y="262" width="332" height="14" rx="4" fill="#3a3c40"/><rect x="188" y="254" width="24" height="12" rx="3" fill="#8d9298" stroke="#2a2c30" stroke-width="1.5"/>
<path d="M0 276h400v24H0z" fill="#8b929a"/><path d="M80 284h240v10H80z" fill="#1c1d20" rx="4"/></svg>`;
