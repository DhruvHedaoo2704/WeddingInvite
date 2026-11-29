import { BRIDE_SKIN as SK, HAIR, LINE, type BrideOutfit } from "./palette";
import type { FigureProps } from "./Groom";

const stroke = { stroke: LINE, strokeWidth: 1.1, strokeOpacity: 0.5, strokeLinejoin: "round" as const };

function Blossom({ x, y, r, c1, c2 }: { x: number; y: number; r: number; c1: string; c2: string }) {
  return (
    <g transform={`translate(${x} ${y})`}>
      {[0, 72, 144, 216, 288].map((a) => (
        <circle key={a} cx="0" cy={-r} r={r * 0.72} fill={c1} stroke={c2} strokeWidth="0.6" transform={`rotate(${a})`} />
      ))}
      <circle r={r * 0.5} fill="#F7D774" />
    </g>
  );
}

function Arm({ o }: { o: BrideOutfit }) {
  return (
    <g>
      {/* forearm */}
      <path d="M-48,-302 C-48,-282 -34,-262 -14,-250 L-6,-259 C-24,-270 -34,-284 -36,-300Z" fill={SK.base} {...stroke} />
      {/* henna on forearm */}
      {o.henna && (
        <path d="M-44,-292 q4,-4 8,0 q4,4 8,0 M-40,-278 q4,-4 8,0 q4,4 8,0" stroke="#9A4A26" strokeWidth="1.1" fill="none" opacity="0.8" />
      )}
      {/* sleeve to elbow */}
      <path d="M-38,-353 C-52,-347 -54,-318 -49,-298 L-35,-297 C-36,-318 -34,-336 -30,-347Z" fill={o.blouse} {...stroke} />
      <path d="M-50,-303 L-34,-302" stroke={o.trim} strokeWidth="3" />
      {/* bangles */}
      {[0, 1, 2, 3, 4].map((i) => (
        <ellipse
          key={i}
          cx={-22 + i * 2.6}
          cy={-256 - i * 1.4}
          rx="2.3"
          ry="8"
          transform={`rotate(-48 ${-22 + i * 2.6} ${-256 - i * 1.4})`}
          fill={i % 2 ? o.bangles : "#E3C27A"}
          stroke="#8F6F2F"
          strokeWidth="0.4"
        />
      ))}
    </g>
  );
}

function Upper({ o }: { o: BrideOutfit }) {
  const garland = (c: string, off: number, w: number) => (
    <path
      d="M-14,-358 Q-34,-338 -28,-302 Q0,-274 28,-302 Q34,-338 14,-358"
      fill="none"
      stroke={c}
      strokeWidth={w}
      strokeLinecap="round"
      strokeDasharray="0.1 8.2"
      strokeDashoffset={off}
    />
  );
  return (
    <g>
      {/* long hair behind shoulders */}
      <path d="M-32,-398 C-54,-372 -50,-322 -38,-288 C-18,-278 18,-278 38,-288 C50,-322 54,-372 32,-398Z" fill={HAIR} />
      <path d="M-36,-380 C-42,-342 -36,-312 -29,-292" stroke="#54413A" strokeWidth="1.4" fill="none" opacity="0.6" />
      <path d="M38,-372 C44,-340 40,-312 32,-292" stroke="#54413A" strokeWidth="1.4" fill="none" opacity="0.5" />

      {/* blouse (choli) */}
      <path d="M-38,-353 Q0,-367 38,-353 L33,-300 Q31,-286 29,-272 L-29,-272 Q-31,-286 -33,-300Z" fill={o.blouse} {...stroke} />
      <path d="M-38,-353 Q0,-367 38,-353 L33,-300 Q31,-286 29,-272 L-29,-272 Q-31,-286 -33,-300Z" fill="url(#embroidery)" opacity="0.7" />
      {/* skin of neck / neckline */}
      <rect x="-9" y="-374" width="18" height="26" rx="6" fill={SK.base} />
      <path d="M-18,-354 Q0,-326 18,-354 Q0,-362 -18,-354Z" fill={SK.base} />
      <path d="M-18,-354 Q0,-326 18,-354" stroke={o.trim} strokeWidth="2.6" fill="none" />
      <path d="M-9,-364 Q0,-356 9,-364 L9,-356 L-9,-356Z" fill={SK.shade} opacity="0.35" />
      {/* waist band */}
      <path d="M-30,-278 L30,-278 L32,-268 L-32,-268Z" fill={o.trim} opacity="0.95" />

      {/* arms (clasped in front) */}
      <Arm o={o} />
      <g transform="scale(-1 1)">
        <Arm o={o} />
      </g>
      <g>
        <ellipse cx="0" cy="-246" rx="15" ry="9.5" fill={SK.base} {...stroke} />
        {o.henna && (
          <g stroke="#9A4A26" strokeWidth="1" fill="none" opacity="0.85" strokeLinecap="round">
            <path d="M-10,-248 q3,-4 6,0 q3,4 6,0 q3,-4 6,0 q3,4 6,0" />
            <circle cx="0" cy="-244" r="2.4" />
          </g>
        )}
        <circle cx="8" cy="-248" r="1.8" fill="none" stroke="#C6A15B" strokeWidth="1.2" />
      </g>

      {/* sheer dupatta */}
      <g>
        <path
          d="M24,-356 C48,-342 56,-300 54,-268 C62,-190 92,-100 112,-14 L64,-8 C52,-100 36,-190 22,-262 C16,-292 12,-330 6,-350Z"
          fill={o.dupatta}
          opacity="0.72"
          stroke={o.trim}
          strokeWidth="1.2"
          strokeOpacity="0.7"
        />
        <path d="M54,-268 C62,-190 92,-100 112,-14" stroke={o.trim} strokeWidth="3.4" fill="none" opacity="0.95" />
        <path d="M24,-356 C4,-336 -18,-306 -34,-272" stroke={o.dupatta} strokeWidth="11" fill="none" opacity="0.55" strokeLinecap="round" />
        <path d="M24,-356 C4,-336 -18,-306 -34,-272" stroke={o.trim} strokeWidth="1.4" fill="none" opacity="0.7" strokeDasharray="2 4" />
      </g>

      {/* veil / chunari over the head */}
      {o.veil && (
        <path
          fillRule="evenodd"
          d="M-36,-398 C-44,-452 44,-452 36,-398 C50,-370 54,-330 60,-286 L-60,-286 C-54,-330 -50,-370 -36,-398Z M-24,-400 C-24,-372 -16,-352 0,-342 C16,-352 24,-372 24,-400 C24,-421 14,-429 0,-429 C-14,-429 -24,-421 -24,-400Z"
          fill={o.veil}
          opacity="0.88"
          stroke={o.trim}
          strokeWidth="2.2"
        />
      )}

      {/* garland */}
      {o.garland && (
        <g>
          {garland(o.garland[0], 0, 11)}
          {garland(o.garland[1], 4, 7)}
        </g>
      )}

      {/* pearl necklace */}
      <path d="M-15,-356 Q0,-338 15,-356" fill="none" stroke="#F4ECD2" strokeWidth="3.4" strokeLinecap="round" strokeDasharray="0.1 5" />
      <path d="M-13,-352 Q0,-332 13,-352" fill="none" stroke="#E6C77E" strokeWidth="1.4" />
      <circle cx="0" cy="-337" r="2.8" fill="#E6C77E" stroke="#8F6F2F" strokeWidth="0.6" />

      {/* haldi smudges on clothes */}
      {o.haldi && (
        <g fill="#F2B100" opacity="0.55">
          <ellipse cx="-20" cy="-322" rx="8" ry="5" />
          <ellipse cx="22" cy="-300" rx="6" ry="8" />
          <circle cx="-8" cy="-282" r="4" />
        </g>
      )}

      {/* ---------- HEAD ---------- */}
      {/* ears + earrings */}
      <ellipse cx="-24" cy="-393" rx="4" ry="6.5" fill={SK.base} {...stroke} />
      <ellipse cx="24" cy="-393" rx="4" ry="6.5" fill={SK.base} {...stroke} />
      <circle cx="-24" cy="-384" r="2.8" fill="#E6C77E" stroke="#8F6F2F" strokeWidth="0.5" />
      <circle cx="24" cy="-384" r="2.8" fill="#E6C77E" stroke="#8F6F2F" strokeWidth="0.5" />
      {/* face */}
      <path
        d="M-24.5,-397 C-24.5,-372 -14,-364 0,-364 C14,-364 24.5,-372 24.5,-397 C24.5,-417 12,-424 0,-424 C-12,-424 -24.5,-417 -24.5,-397Z"
        fill={SK.base}
        {...stroke}
      />
      <path d="M10,-419 C20,-414 24.5,-406 24.5,-396 C24.5,-376 17,-367 7,-364.5 C14,-378 14,-406 10,-419Z" fill={SK.shade} opacity="0.26" />
      {o.haldi && (
        <g fill="#F2B100" opacity="0.65">
          <ellipse cx="-15" cy="-388" rx="6.5" ry="4.5" />
          <ellipse cx="15" cy="-385" rx="6" ry="4" />
        </g>
      )}
      {/* eyes */}
      {[-1, 1].map((s) => (
        <g key={s} transform={`translate(${s * 9.6} -397) scale(${s} 1)`}>
          <path d="M-5.6,0 Q0,-5.8 6,0 Q0,4.2 -5.6,0Z" fill="#fff" />
          <circle cx="0.3" cy="-0.5" r="3.1" fill="#2A1710" />
          <circle cx="1.3" cy="-1.6" r="1" fill="#fff" />
          <path d="M-6.4,-0.2 Q0,-7 7,-1.2 L9,-3" stroke="#1D1210" strokeWidth="1.7" fill="none" strokeLinecap="round" />
          <path d="M-6,-9.2 Q1,-12.6 8,-9.4" stroke={HAIR} strokeWidth="1.6" fill="none" strokeLinecap="round" />
        </g>
      ))}
      {/* nose, nath, lips, cheeks, bindi */}
      <path d="M0,-396 Q-2.2,-389 -3.6,-386.6 Q0,-384.4 3.6,-386.6" stroke="#A5683F" strokeWidth="1.2" fill="none" strokeLinecap="round" />
      <circle cx="3.9" cy="-385.6" r="1.9" fill="none" stroke="#E6C77E" strokeWidth="1.1" />
      <path d="M-6.4,-376 Q0,-371 6.4,-376 Q0,-379.6 -6.4,-376Z" fill="#B84A58" />
      <path d="M-6.4,-376 Q0,-371 6.4,-376" stroke="#8E2E3B" strokeWidth="0.8" fill="none" />
      <circle cx="-15" cy="-383" r="5.8" fill={SK.blush} opacity="0.26" />
      <circle cx="15" cy="-383" r="5.8" fill={SK.blush} opacity="0.26" />
      <circle cx="0" cy="-409.6" r="2.3" fill="#B3182F" />

      {/* hair front with centre parting */}
      <path
        d="M-27,-398 C-31,-430 -8,-441 3,-438 C22,-437 33,-423 27,-395 C22,-413 14,-419 3,-420 C-12,-421 -22,-411 -27,-398Z"
        fill={HAIR}
      />
      <path d="M-18,-428 C-8,-436 8,-436 18,-428" stroke="#5B4640" strokeWidth="1.5" fill="none" opacity="0.65" strokeLinecap="round" />
      <path d="M3,-438 L3,-421" stroke="#E3C69B" strokeWidth="1" opacity="0.6" />
      {/* maang tikka */}
      <path d="M3,-421 Q1,-416 0,-413.5" stroke="#E6C77E" strokeWidth="1.2" fill="none" />
      <circle cx="0" cy="-412" r="2.6" fill="#E6C77E" stroke="#8F6F2F" strokeWidth="0.6" />

      {/* flowers in the hair + gajra */}
      <path d="M26,-404 C38,-384 42,-358 38,-330" fill="none" stroke="#FFFFFF" strokeWidth="5.4" strokeLinecap="round" strokeDasharray="0.1 5.6" />
      <path d="M26,-404 C38,-384 42,-358 38,-330" fill="none" stroke={o.flowers[1]} strokeWidth="3.2" strokeLinecap="round" strokeDasharray="0.1 11" strokeDashoffset="3" />
      <Blossom x={24} y={-413} r={4.4} c1={o.flowers[0]} c2={o.flowers[1]} />
      <Blossom x={31} y={-405} r={3.8} c1={o.flowers[1]} c2="#fff" />
      <Blossom x={22} y={-402} r={3.4} c1={o.flowers[0]} c2={o.flowers[1]} />
    </g>
  );
}

function Skirt({ o }: { o: BrideOutfit }) {
  const d =
    "M-34,-274 C-44,-180 -82,-90 -106,-10 q13,10 26,0 q13,10 26,0 q13,10 26,0 q13,10 26,0 q13,10 26,0 q13,10 26,0 q13,10 26,0 q13,10 26,0 C82,-90 44,-180 34,-274Z";
  return (
    <g>
      <path d={d} fill={o.skirt} {...stroke} />
      <path d={d} fill="url(#embroidery)" opacity="0.75" />
      <path d="M0,-274 C0,-180 6,-90 -2,-8 M-20,-270 C-30,-180 -52,-90 -66,-10 M20,-270 C30,-180 52,-90 66,-10" stroke={o.skirtShade} strokeWidth="2" fill="none" opacity="0.45" />
      <path d="M-100,-24 q13,8 26,0 q13,8 26,0 q13,8 26,0 q13,8 26,0 q13,8 26,0 q13,8 26,0 q13,8 26,0 q13,8 26,0" stroke={o.trim} strokeWidth="3" fill="none" />
      <path d="M-40,-262 Q0,-250 40,-262" stroke={o.trim} strokeWidth="2" fill="none" opacity="0.8" />
    </g>
  );
}

/**
 * The bride — 5′2″ (434 units). Origin = centre of the hem/feet; grows upward (negative y).
 */
export function Bride({ outfit, pose = "standing", paint = true }: { outfit: BrideOutfit } & FigureProps) {
  const filter = paint ? "url(#paint)" : undefined;
  if (pose === "seated") {
    return (
      <g filter={filter}>
        <g clipPath="url(#seatClip)">
          <g transform="translate(0 190)">
            <Skirt o={outfit} />
            <Upper o={outfit} />
          </g>
        </g>
        {/* spread lehenga on the floor */}
        <path
          d="M-124,-18 C-110,-58 -50,-70 0,-70 C50,-70 110,-58 124,-18 q-16,12 -32,0 q-16,12 -32,0 q-16,12 -32,0 q-16,12 -32,0 q-16,12 -32,0 q-16,12 -32,0 q-16,12 -32,0 q-16,12 -32,0Z"
          fill={outfit.skirt}
          {...stroke}
        />
        <path
          d="M-124,-18 C-110,-58 -50,-70 0,-70 C50,-70 110,-58 124,-18 q-16,12 -32,0 q-16,12 -32,0 q-16,12 -32,0 q-16,12 -32,0 q-16,12 -32,0 q-16,12 -32,0 q-16,12 -32,0 q-16,12 -32,0Z"
          fill="url(#embroidery)"
          opacity="0.75"
        />
        <path d="M-60,-62 C-50,-40 -40,-20 -34,0 M20,-66 C30,-40 38,-20 44,0 M-110,-34 C-90,-22 -70,-10 -64,0" stroke={outfit.skirtShade} strokeWidth="2" fill="none" opacity="0.5" />
        <path d="M-118,-24 q16,10 32,0 q16,10 32,0 q16,10 32,0 q16,10 32,0 q16,10 32,0 q16,10 32,0 q16,10 32,0 q16,10 32,0" stroke={outfit.trim} strokeWidth="2.6" fill="none" />
      </g>
    );
  }
  return (
    <g filter={filter}>
      <Skirt o={outfit} />
      <Upper o={outfit} />
    </g>
  );
}
