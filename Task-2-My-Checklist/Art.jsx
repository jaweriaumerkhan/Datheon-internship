export const Spark=({x,y,s=6,c='#fff'})=><path d={`M${x} ${y-s}Q${x} ${y} ${x+s} ${y}Q${x} ${y} ${x} ${y+s}Q${x} ${y} ${x-s} ${y}Q${x} ${y} ${x} ${y-s}Z`} fill={c}/>;
export function Astro({style}){return <svg className="astro" style={style} viewBox="0 0 220 160">
<defs>
<linearGradient id="cl" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#fff"/><stop offset="1" stopColor="#c6adff"/></linearGradient>
<radialGradient id="hm" cx=".35" cy=".3" r=".9"><stop offset="0" stopColor="#fff"/><stop offset="1" stopColor="#c9d2ff"/></radialGradient>
<radialGradient id="vz" cx=".3" cy=".25" r=".95"><stop offset="0" stopColor="#4a35a8"/><stop offset="1" stopColor="#0d0730"/></radialGradient>
<radialGradient id="sg"><stop offset="0" stopColor="#ffe68a" stopOpacity=".95"/><stop offset="1" stopColor="#ffd34d" stopOpacity="0"/></radialGradient>
</defs>
<ellipse cx="110" cy="132" rx="108" ry="26" fill="#9a6bff" opacity=".35"/>
<rect x="116" y="58" width="32" height="50" rx="12" fill="#4a3aa6"/>
<rect x="84" y="78" width="50" height="56" rx="22" fill="#f3f1ff"/>
<rect x="96" y="96" width="14" height="9" rx="3" fill="#b9b2f0"/>
<rect x="44" y="104" width="64" height="24" rx="12" fill="#e6e3ff" transform="rotate(-6 44 104)"/>
<circle cx="48" cy="112" r="9" fill="#fff"/>
<line x1="94" y1="92" x2="58" y2="82" stroke="#d9d5ff" strokeWidth="15" strokeLinecap="round"/>
<line x1="94" y1="90" x2="58" y2="80" stroke="#fff" strokeWidth="12" strokeLinecap="round"/>
<circle cx="50" cy="78" r="30" fill="url(#sg)"/>
<polygon points="48,52 53.9,65.9 68.9,67.2 57.5,77.1 60.9,91.8 48,84 35.1,91.8 38.5,77.1 27.1,67.2 42.1,65.9" fill="#ffe27a" stroke="#ffd04d" strokeWidth="5" strokeLinejoin="round"/>
<circle cx="107" cy="52" r="35" fill="url(#hm)"/>
<ellipse cx="102" cy="54" rx="25" ry="21" fill="url(#vz)"/>
<ellipse cx="92" cy="45" rx="8" ry="4" fill="#fff" opacity=".25" transform="rotate(-25 92 45)"/>
<circle cx="141" cy="54" r="7" fill="#5b8cff"/><circle cx="141" cy="54" r="3" fill="#bcd2ff"/>
<g fill="url(#cl)"><circle cx="32" cy="136" r="26"/><circle cx="80" cy="128" r="32"/><circle cx="140" cy="132" r="30"/><circle cx="192" cy="138" r="24"/><rect x="14" y="138" width="204" height="24"/></g>
<Spark x={198} y={36} s={8} c="#cdbbff"/><Spark x={20} y={30} s={5}/><Spark x={170} y={14} s={4} c="#ffe27a"/>
</svg>}
export function Robot(){return <svg className="rb" viewBox="0 0 60 60">
<defs><radialGradient id="rg"><stop offset="0" stopColor="#6f9bff"/><stop offset="1" stopColor="#1b2380"/></radialGradient></defs>
<circle cx="30" cy="30" r="29" fill="url(#rg)" stroke="#6fd6ff" strokeOpacity=".6" strokeWidth="1.5"/>
<line x1="30" y1="14" x2="30" y2="21" stroke="#cfe3ff" strokeWidth="2"/><circle cx="30" cy="12.5" r="3" fill="#ffd34d"/>
<rect x="14" y="20" width="32" height="26" rx="11" fill="#f2f6ff"/>
<circle cx="12" cy="33" r="3.5" fill="#7fa8ff"/><circle cx="48" cy="33" r="3.5" fill="#7fa8ff"/>
<rect x="18" y="25" width="24" height="16" rx="7" fill="#161c5c"/>
<ellipse cx="25" cy="32" rx="2.6" ry="3.2" fill="#5fe3ff"/><ellipse cx="35" cy="32" rx="2.6" ry="3.2" fill="#5fe3ff"/>
<path d="M26 37q4 3 8 0" stroke="#5fe3ff" strokeWidth="1.5" fill="none" strokeLinecap="round"/>
</svg>}
export function LogoIc(){return <svg className="ic" viewBox="0 0 48 48">
<defs><linearGradient id="lg" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stopColor="#7c5cff"/><stop offset="1" stopColor="#ff8fd0"/></linearGradient></defs>
<circle cx="24" cy="26" r="17" fill="#1a1250" stroke="url(#lg)" strokeWidth="3.5"/>
<path d="M15 26l7 7 12-14" stroke="#d9ccff" strokeWidth="4.5" fill="none" strokeLinecap="round" strokeLinejoin="round"/>
<Spark x={38} y={9} s={8} c="#ffd34d"/></svg>}
export function Planets(){return <svg className="planet2" viewBox="0 0 326 284">
<defs>
<radialGradient id="p1" cx=".7" cy=".3" r=".9"><stop offset="0" stopColor="#8b7bff"/><stop offset=".6" stopColor="#4a3bc4"/><stop offset="1" stopColor="#241a78"/></radialGradient>
<radialGradient id="p2" cx=".35" cy=".3" r=".9"><stop offset="0" stopColor="#a99bff"/><stop offset="1" stopColor="#3a2a9a"/></radialGradient>
<radialGradient id="p3" cx=".4" cy=".25" r=".9"><stop offset="0" stopColor="#8f86ff"/><stop offset="1" stopColor="#3a2fa0"/></radialGradient>
<radialGradient id="gl"><stop offset="0" stopColor="#ffb3a0"/><stop offset=".45" stopColor="#ff8fd8" stopOpacity=".8"/><stop offset="1" stopColor="#7a4dff" stopOpacity="0"/></radialGradient>
</defs>
<circle cx="10" cy="175" r="125" fill="url(#p1)"/>
<path d="M-100 150q80-40 190 0M-100 190q90-30 200 10M-90 230q100-20 190 20" stroke="#b9a8ff" strokeOpacity=".25" strokeWidth="6" fill="none"/>
<circle cx="40" cy="285" r="100" fill="url(#gl)"/>
<circle cx="168" cy="290" r="62" fill="url(#p3)"/>
<path d="M120 255q50-20 100 5" stroke="#cbbcff" strokeOpacity=".3" strokeWidth="5" fill="none"/>
<circle cx="215" cy="70" r="26" fill="url(#p2)"/>
<ellipse cx="215" cy="74" rx="48" ry="9" fill="none" stroke="#a9b8ff" strokeWidth="4" transform="rotate(-14 215 74)" strokeOpacity=".85"/>
<path d="M215 52a26 26 0 0 1 24 18" stroke="#d6c8ff" strokeOpacity=".5" strokeWidth="3" fill="none"/>
<Spark x={60} y={102} s={9} c="#ffe9a8"/><Spark x={275} y={50} s={7} c="#ffb86b"/><Spark x={52} y={200} s={8} c="#ffe27a"/><Spark x={275} y={202} s={7} c="#ffb86b"/><Spark x={190} y={186} s={8}/><Spark x={268} y={268} s={4} c="#c48bff"/><Spark x={20} y={20} s={4}/>
<text x="90" y="160" fill="#fff" fontFamily="Caveat,cursive" fontSize="22" transform="rotate(-6 90 160)">Small steps</text>
<text x="82" y="184" fill="#fff" fontFamily="Caveat,cursive" fontSize="22" transform="rotate(-6 82 184)">create big results</text>
</svg>}
