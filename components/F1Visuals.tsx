import { useId } from "react";
import { teamStyle } from "@/lib/ui/f1Style";

function initials(value?: string) {
  const parts = (value ?? "F1").split(/\s+/).filter(Boolean);
  return parts.slice(0, 2).map((part) => part[0]).join("").toUpperCase();
}

export function TeamLogo({ name, className = "" }: { name?: string; className?: string }) {
  const style = teamStyle(name);

  return (
    <span
      className={`inline-flex items-center justify-center rounded-[4px] border border-white/20 text-[0.62rem] font-black text-white shadow-[0_8px_22px_rgba(0,0,0,0.28)] ${className}`}
      style={{ backgroundColor: style.primary }}
      aria-label={`${name ?? "Team"} team mark`}
      title={name ?? "Team"}
    >
      {initials(name)}
    </span>
  );
}

type DriverPortraitProps = {
  name?: string;
  code?: string;
  number?: string;
  teamName?: string;
  className?: string;
};

export function DriverPortrait({ name, code, number, teamName, className = "" }: DriverPortraitProps) {
  const { primary, secondary } = teamStyle(teamName);
  const id = useId();
  const label = code || initials(name);
  return (
    <svg className={className} viewBox="0 0 300 225" role="img" aria-label={`${name ?? label} racing helmet`} fontFamily="Arial, sans-serif">
      <defs>
        <radialGradient id={`${id}-shell`} cx="58%" cy="9%" r="86%">
          <stop stopColor="#fff" stopOpacity=".8" />
          <stop offset=".32" stopColor="#fff" stopOpacity=".06" />
          <stop offset=".62" stopColor={primary} stopOpacity="0" />
          <stop offset=".94" stopColor={secondary} stopOpacity=".57" />
          <stop offset="1" stopColor="#03060c" stopOpacity=".88" />
        </radialGradient>
        <linearGradient id={`${id}-visor`} x2="0" y2="1">
          <stop stopColor="#080e16" />
          <stop offset=".28" stopColor="#283d50" />
          <stop offset=".44" stopColor="#648498" />
          <stop offset=".49" stopColor="#293e53" />
          <stop offset=".77" stopColor="#080f1c" />
          <stop offset="1" stopColor="#1c2b3e" />
        </linearGradient>
        <clipPath id={`${id}-profile`}>
          <path d="M56 177C46 160 40 132 42 106 46 49 85 19 142 19 186 19 214 39 231 76L236 121Q249 139 257 174L253 184 198 196 134 176 65 184Z" />
        </clipPath>
      </defs>
      <ellipse cx="155" cy="204" rx="99" ry="5" fill="#000" opacity=".32" />
      <path d="M59 166L61 183 69 189 133 182 197 202 254 189 257 176Z" fill="#080b11" stroke="#424c58" />
      <path d="M45 95L28 117 33 126 51 129Z" fill={secondary} stroke={primary} strokeWidth="2" />
      <g clipPath={`url(#${id}-profile)`}>
        <path fill={primary} d="M40 17H260V197H40Z" />
        <path fill={secondary} d="M40 97Q96 67 119 18H174Q132 77 40 116ZM40 119L110 92 163 142 219 146 257 132V169L193 178 113 151 40 177Z" />
        <path fill="#f1f4fa" d="M40 85Q76 71 106 19H115Q88 69 40 92ZM42 117L108 92 161 147 205 151 265 136 209 160 158 156 106 105ZM45 178L124 154 195 180 263 165 196 189 125 161Z" />
        <path fill={`url(#${id}-shell)`} d="M40 17H260V197H40Z" />
        <path d="M51 80Q73 24 145 23 185 22 211 51Q182 29 144 29 77 32 51 80" fill="white" opacity=".48" />
        <path d="M51 148Q43 123 48 102" fill="none" stroke="white" strokeOpacity=".25" strokeWidth="2" />
        <g transform="translate(87 140) rotate(-10) skewX(-10)" fill="white" textAnchor="middle" fontWeight="900">
          <text fontSize="21">{label}</text>
          <path d="M-19 5H19" stroke={primary} strokeWidth="2" />
        </g>
        {number && <text transform="translate(182 64) skewX(-14)" textAnchor="middle" fontWeight="900" fontSize="27" stroke="#070b14" strokeWidth="3" paintOrder="stroke" fill="white">{number}</text>}
        <path d="M210 163L243 154 245 157 214 165ZM220 166L246 160 247 163Z" fill="#090e17" />
      </g>
      {/* Recessed, fully opaque shield with a reflected horizon. */}
      <path d="M117 83Q157 63 230 69L237 76 242 115 236 128Q206 138 165 134L117 108Z" fill="#060910" stroke="#687481" strokeWidth="1.3" />
      <path d="M141 86Q169 78 233 78L239 115 234 123Q204 132 169 129L145 113Z" fill={`url(#${id}-visor)`} />
      <path d="M147 88Q172 81 231 80L232 84Q182 83 147 88M168 94L180 87 165 119 159 116ZM187 86L191 86 173 123 170 122Z" fill="#d8f3ff" opacity=".3" />
      <path d="M157 103Q195 96 236 100" stroke="#bfe3fc" fill="none" strokeOpacity=".65" />
      <path d="M162 127Q201 137 235 125" stroke={primary} fill="none" strokeWidth="2" />
      <circle cx="126" cy="96" r="15" fill="#10161f" stroke="#768592" strokeWidth="1.5" />
      <circle cx="126" cy="96" r="10" fill="none" stroke={primary} strokeWidth="2" strokeDasharray="36 5 8 14" />
      <circle cx="126" cy="96" r="5" fill="#b3bdc6" />
      <path d="M123 98L129 94" stroke="#323d4c" strokeWidth="2" />
      <path d="M192 141L229 136M200 145L222 142" fill="none" stroke="#080c15" strokeWidth="2.2" strokeLinecap="round" />
    </svg>
  );
}

export function CarSilhouette({ teamName, className = "" }: { teamName?: string; className?: string }) {
  const { primary, secondary } = teamStyle(teamName);
  const id = useId();

  return (
    <svg className={className} viewBox="0 0 520 150" role="img" aria-label={`${teamName ?? "Team"} single-seater illustration`} fontFamily="Arial, sans-serif">
      <defs>
        <linearGradient id={`${id}-paint`} x2="0" y2="1">
          <stop stopColor="#f3fcff" />
          <stop offset=".08" stopColor={primary} />
          <stop offset=".43" stopColor={primary} />
          <stop offset="1" stopColor={secondary} />
        </linearGradient>
        <linearGradient id={`${id}-carbon`} x2="0" y2="1">
          <stop stopColor="#657080" />
          <stop offset=".22" stopColor="#232b39" />
          <stop offset=".85" stopColor="#070b11" />
          <stop offset="1" stopColor="#38414c" />
        </linearGradient>
        <radialGradient id={`${id}-rubber`} cx=".5" cy=".59" r=".59">
          <stop offset=".58" stopColor="#0a0c10" />
          <stop offset=".8" stopColor="#161a20" />
          <stop offset=".95" stopColor="#30343b" />
          <stop offset="1" stopColor="#10131a" />
        </radialGradient>
        <g id={`${id}-wheel`}>
          <circle r="36" fill={`url(#${id}-rubber)`} stroke="#41464f" />
          <circle r="29.8" fill="none" stroke="#ececec" strokeOpacity=".82" strokeWidth="1.7" strokeDasharray="51 3 9 31" />
          <circle r="23" fill="#070a0f" stroke="#626e79" strokeWidth="1.4" />
          <circle r="17" fill="none" stroke="#272e39" strokeWidth="4" />
          {Array.from({ length: 10 }, (_, i) => (
            <path key={i} transform={`rotate(${36 * i})`} d="M-3-4L-1-21H2L1-7Z" fill={`url(#${id}-carbon)`} stroke="#505763" strokeWidth=".5" />
          ))}
          <circle r="6.8" fill="#15181e" stroke="#909ca7" />
          <circle r="3.5" fill={primary} />
          <circle r="1.8" fill="#0b1019" />
        </g>
      </defs>
      <ellipse cx="260" cy="136" rx="241" ry="5" fill="black" opacity=".5" />
      {/* Rear wing, pylons and floor */}
      <path d="M446 90L470 51H485L470 83 456 94ZM388 113H470L487 108 477 121 369 129Z" fill={`url(#${id}-carbon)`} />
      <path d="M446 41L506 34 500 65 476 72 455 63Z" fill={`url(#${id}-paint)`} />
      <path d="M446 41L502 36 495 44 449 48ZM451 52L497 47 489 54 454 57Z" fill={secondary} />
      <path d="M188 120L215 110H357L412 115 391 131H191L177 126Z" fill={`url(#${id}-carbon)`} />
      <path d="M184 128H391" stroke="#777f88" strokeWidth="1.2" />
      {/* Air intake, roll hoop, driver and halo */}
      <path d="M259 72L279 35Q282 27 299 30L401 64 417 81H258Z" fill={`url(#${id}-paint)`} />
      <path d="M274 63L296 39 367 61 324 60Z" fill={secondary} opacity=".83" />
      <path d="M277 44L283 32Q288 29 294 34L288 44Z" fill="#06080c" />
      <path d="M289 28V23M283 22H296" stroke="#b1bbc5" strokeWidth="3" />
      <path d="M240 71V60Q242 49 253 49 266 49 267 69Z" fill={primary} stroke="#afb7bf" />
      <path d="M240 59H254L251 64H239Z" fill="#0c111b" />
      <path d="M215 72L229 55Q237 52 266 56L278 68" fill="none" stroke="#151922" strokeWidth="6" strokeLinejoin="round" />
      <path d="M214 69L228 53Q237 49 268 54L280 67" fill="none" stroke="#8e99a4" strokeWidth="1.3" />
      <path d="M204 72L196 61H187V57H203L211 72Z" fill={primary} />
      {/* The nose meets the cockpit and the undercut sidepod. */}
      <path d="M31 111Q55 103 145 85L188 69 272 67 323 56Q355 57 432 76L461 87 476 109 402 108 367 123H210L169 98 40 118Z" fill={`url(#${id}-paint)`} />
      <path d="M45 108L148 85 189 70 276 68 331 57 388 66 312 64 281 72 190 73 152 87Z" fill="white" opacity=".7" />
      <path d="M136 94L192 79 220 79 216 98 173 93Z" fill={secondary} />
      <path d="M98 113L182 91 160 108M378 95L462 104M397 111L462 89" fill="none" stroke="#0a0e15" strokeWidth="4" />
      <path d="M220 96L247 83 290 86 368 70 418 83 379 110 345 123H221Z" fill={`url(#${id}-carbon)`} />
      <path d="M215 79Q257 72 299 77L377 91 316 93 272 114 215 121 199 103Z" fill={`url(#${id}-paint)`} />
      <path d="M207 85L242 78 228 93 206 99Z" fill="#060910" />
      <path d="M206 82L246 76 235 80 202 87Z" fill="#dbe7ef" />
      <path d="M214 119L271 108 345 83 399 80 367 96 288 115Z" fill={secondary} />
      <path d="M253 117L362 86 404 82 341 98 396 93 363 102 321 105Z" fill={primary} />
      <path d="M305 99L361 82 389 81Z" fill="white" opacity=".8" />
      <text transform="translate(267 101) skewX(-15)" fill="white" stroke={secondary} strokeWidth="2.6" paintOrder="stroke" fontSize="20" fontWeight="900" textAnchor="middle">{initials(teamName)}</text>
      {/* Stepped front wing and exposed wheels */}
      <path d="M15 118L66 99 87 104 74 126 25 131Z" fill={`url(#${id}-carbon)`} />
      <path d="M9 123L58 111 72 112 63 126 77 131 11 132Z" fill={`url(#${id}-paint)`} />
      <path d="M10 130L64 125 77 132H11ZM27 113L70 101 78 102 42 113Z" fill={secondary} />
      <path d="M12 124L60 114" stroke="white" strokeOpacity=".75" strokeWidth="1.2" />
      <use href={`#${id}-wheel`} x="125" y="100" />
      <use href={`#${id}-wheel`} x="427" y="100" />
    </svg>
  );
}
