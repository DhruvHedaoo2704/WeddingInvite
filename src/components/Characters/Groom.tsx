import { GROOM_SKIN as SK, HAIR, LINE, type GroomOutfit } from "./palette";

export interface FigureProps {
  pose?: "standing" | "seated";
  /** Apply the hand-painted edge filter (disable for animated parents) */
  paint?: boolean;
}

const stroke = { stroke: LINE, strokeWidth: 1.1, strokeOpacity: 0.55, strokeLinejoin: "round" as const };

function Arm({ o }: { o: GroomOutfit }) {
  return (
    <g>
      <path
        d="M-46,-384 C-62,-378 -66,-340 -64,-300 C-63,-272 -62,-252 -60,-236 L-42,-236 C-43,-258 -42,-290 -40,-336Z"
        fill={o.coat}
        {...stroke}
      />
      <path d="M-64,-300 C-63,-272 -62,-252 -60,-236 L-52,-236 C-54,-262 -54,-282 -56,-300Z" fill={o.coatShade} opacity="0.4" />
      <path d="M-63,-246 L-60,-234 L-42,-234 L-41,-246Z" fill={o.trim} opacity="0.9" />
      <ellipse cx="-51" cy="-224" rx="9" ry="12" fill={SK.base} {...stroke} />
      <path d="M-55,-216 q4,5 9,0" stroke={SK.shade} strokeWidth="1" fill="none" />
    </g>
  );
}

function Upper({ o }: { o: GroomOutfit }) {
  const beads = (c: string, off: number, w: number) => (
    <path
      d="M-14,-394 Q-34,-372 -28,-334 Q0,-304 28,-334 Q34,-372 14,-394"
      fill="none"
      stroke={c}
      strokeWidth={w}
      strokeLinecap="round"
      strokeDasharray="0.1 8.5"
      strokeDashoffset={off}
    />
  );
  return (
    <g>
      {/* neck */}
      <rect x="-10" y="-404" width="20" height="26" rx="7" fill={SK.base} />
      <path d="M-10,-392 Q0,-384 10,-392 L10,-380 L-10,-380Z" fill={SK.shade} opacity="0.55" />

      {/* sherwani body */}
      <path
        d="M-48,-384 Q0,-398 48,-384 L47,-300 Q44,-232 55,-158 Q0,-146 -55,-158 Q-44,-232 -47,-300Z"
        fill={o.coat}
        {...stroke}
      />
      <path
        d="M-48,-384 Q0,-398 48,-384 L47,-300 Q44,-232 55,-158 Q0,-146 -55,-158 Q-44,-232 -47,-300Z"
        fill="url(#embroideryFine)"
        opacity="0.55"
      />
      <path d="M22,-390 Q40,-388 48,-384 L47,-300 Q44,-232 55,-158 Q40,-154 28,-153 Q36,-230 32,-300Z" fill={o.coatShade} opacity="0.4" />
      {/* placket */}
      <rect x="-4.5" y="-392" width="9" height="236" fill={o.trim} opacity="0.5" />
      {[-362, -330, -298, -266, -234, -202].map((y) => (
        <circle key={y} cx="0" cy={y} r="3.2" fill="#E8CF8E" stroke="#8F6F2F" strokeWidth="0.9" />
      ))}
      {/* hem band */}
      <path d="M-55,-170 Q0,-158 55,-170 L55.6,-158 Q0,-146 -55.6,-158Z" fill={o.trim} />
      {/* mandarin collar */}
      <path d="M-15,-398 L-14,-380 Q0,-374 14,-380 L15,-398 Q0,-393 -15,-398Z" fill={o.coat} stroke={o.trim} strokeWidth="1.6" />

      {/* arms */}
      <Arm o={o} />
      <g transform="scale(-1 1)">
        <Arm o={o} />
      </g>

      {/* stole over left shoulder */}
      {o.stole && (
        <g>
          <path
            d="M-44,-390 C-60,-346 -62,-250 -58,-122 L-34,-122 C-34,-250 -32,-330 -22,-386Z"
            fill={o.stole}
            stroke={o.trim}
            strokeWidth="1.4"
          />
          <path d="M-58,-122 L-34,-122" stroke={o.trim} strokeWidth="5" />
          <path d="M-46,-122 v14" stroke={o.trim} strokeWidth="2" />
          <circle cx="-46" cy="-105" r="3.5" fill={o.trim} />
        </g>
      )}

      {/* pocket square */}
      {o.pocket && <path d="M23,-352 L40,-355 L37,-343 L31,-348 L27,-340Z" fill={o.pocket} stroke={LINE} strokeWidth="0.6" strokeOpacity="0.4" />}

      {/* haldi splashes on clothes */}
      {o.haldi && (
        <g fill="#F2B100" opacity="0.6">
          <ellipse cx="-24" cy="-330" rx="9" ry="6" />
          <ellipse cx="28" cy="-290" rx="7" ry="9" />
          <ellipse cx="-12" cy="-250" rx="10" ry="6" />
          <circle cx="36" cy="-340" r="3.5" />
        </g>
      )}

      {/* garland */}
      {o.garland && (
        <g>
          {beads(o.garland[0], 0, 11)}
          {beads(o.garland[1], 4, 7)}
        </g>
      )}

      {/* ---------- HEAD ---------- */}
      {/* ears */}
      <ellipse cx="-26.5" cy="-428" rx="4.6" ry="7.5" fill={SK.base} {...stroke} />
      <ellipse cx="26.5" cy="-428" rx="4.6" ry="7.5" fill={SK.base} {...stroke} />
      {/* face */}
      <path
        d="M-26,-433 C-26,-404 -15,-395 0,-395 C15,-395 26,-404 26,-433 C26,-454 12,-461 0,-461 C-12,-461 -26,-454 -26,-433Z"
        fill={SK.base}
        {...stroke}
      />
      <path d="M10,-455 C22,-450 26,-440 26,-430 C26,-408 18,-399 8,-396 C16,-410 16,-440 10,-455Z" fill={SK.shade} opacity="0.28" />

      {/* haldi on face */}
      {o.haldi && (
        <g fill="#F2B100" opacity="0.7">
          <ellipse cx="-16" cy="-424" rx="7" ry="5" />
          <ellipse cx="17" cy="-420" rx="6" ry="4.5" />
          <path d="M-8,-452 q8,-5 16,0 l-1.5,4 q-6.5,-3 -13,0z" />
        </g>
      )}

      {/* beard (neatly trimmed) + moustache */}
      <path
        d="M-26,-432 C-27,-410 -20,-394 0,-391 C20,-394 27,-410 26,-432 C24,-420 21,-413 15,-410 C9,-413 -9,-413 -15,-410 C-21,-413 -24,-420 -26,-432Z"
        fill={HAIR}
        opacity="0.9"
      />
      <path d="M-13.5,-413 Q-6,-419.5 0,-415.5 Q6,-419.5 13.5,-413 Q6,-409.5 0,-411 Q-6,-409.5 -13.5,-413Z" fill={HAIR} />
      {/* smile */}
      <path d="M-7,-406 Q0,-399.5 7,-406 Q0,-403 -7,-406Z" fill="#7D3732" />
      <path d="M-4.6,-405.6 Q0,-402.6 4.6,-405.6 Q0,-404.6 -4.6,-405.6Z" fill="#fff" />

      {/* eyes + brows */}
      {[-1, 1].map((s) => (
        <g key={s} transform={`translate(${s * 10} -434) scale(${s} 1)`}>
          <path d="M-5.5,0 Q0,-5 6,0 Q0,3.4 -5.5,0Z" fill="#fff" />
          <circle cx="0.4" cy="-0.5" r="2.7" fill="#2A1710" />
          <circle cx="1.3" cy="-1.5" r="0.9" fill="#fff" />
          <path d="M-6.5,-0.4 Q0,-6.4 7,-0.8" stroke="#1D1210" strokeWidth="1.4" fill="none" strokeLinecap="round" />
          <path d="M-6,-8.5 Q1,-12.5 8,-9" stroke={HAIR} strokeWidth="2.5" fill="none" strokeLinecap="round" />
        </g>
      ))}
      {/* nose + cheeks */}
      <path d="M0,-433 Q-2.5,-425 -4.2,-422 Q0,-419.4 4.2,-422" stroke="#A5683F" strokeWidth="1.3" fill="none" strokeLinecap="round" />
      <circle cx="-16.5" cy="-421" r="6" fill={SK.blush} opacity="0.22" />
      <circle cx="16.5" cy="-421" r="6" fill={SK.blush} opacity="0.22" />

      {/* hair or turban */}
      {o.turban ? (
        <g>
          <path d="M-27,-441 C-31,-452 -30,-462 -22,-466 L22,-466 C30,-462 31,-452 27,-441 C20,-452 -20,-452 -27,-441Z" fill={HAIR} />
          <path
            d="M-30,-440 C-38,-472 -14,-490 6,-488 C32,-486 42,-462 31,-437 C22,-452 -18,-455 -30,-440Z"
            fill={o.turban}
            {...stroke}
          />
          <path d="M-27,-452 C-10,-466 14,-470 32,-452" stroke={o.trim} strokeWidth="1.4" fill="none" opacity="0.85" />
          <path d="M-22,-463 C-6,-479 18,-479 30,-461" stroke="#fff" strokeWidth="1" fill="none" opacity="0.4" />
          <path d="M-30,-440 Q0,-452 31,-437" stroke={o.trim} strokeWidth="3" fill="none" />
          <path d="M3,-480 q6,-16 15,-8 q-7,5 -15,8z" fill={o.trim} />
          <circle cx="3" cy="-474" r="3.2" fill="#E8D3A0" stroke="#8F6F2F" strokeWidth="0.8" />
        </g>
      ) : (
        <g>
          <path
            d="M-27.5,-437 C-31,-464 -14,-475 2,-473 C20,-473 31,-461 27.5,-435 C24,-449 15,-454 4,-454 C-10,-454 -22,-449 -27.5,-437Z"
            fill={HAIR}
          />
          <path d="M-14,-466 C-6,-471 8,-471 17,-464" stroke="#5B4640" strokeWidth="1.6" fill="none" strokeLinecap="round" opacity="0.7" />
        </g>
      )}
    </g>
  );
}

function Lower({ o }: { o: GroomOutfit }) {
  const shoe = (
    <g>
      <path d="M-33,-30 L-5,-30 C-4,-18 4,-8 -10,-2 C-20,2 -36,2 -40,-4 C-42,-14 -36,-20 -33,-30Z" fill={o.shoes} {...stroke} />
      <path d="M-36,-12 Q-22,-20 -8,-14" stroke={o.trim} strokeWidth="1.6" fill="none" />
      <path d="M-40,-4 q-6,-2 -3,-9" stroke={o.trim} strokeWidth="1.4" fill="none" />
    </g>
  );
  return (
    <g>
      <path
        d="M-40,-172 C-42,-120 -34,-70 -30,-28 L-4,-28 C-2,-70 0,-120 0,-150 C0,-120 2,-70 4,-28 L30,-28 C34,-70 42,-120 40,-172Z"
        fill={o.pants}
        {...stroke}
      />
      <path d="M-30,-120 C-28,-90 -28,-60 -28,-30 M30,-120 C28,-90 28,-60 28,-30" stroke={LINE} strokeOpacity="0.2" strokeWidth="1.2" fill="none" />
      {shoe}
      <g transform="scale(-1 1)">{shoe}</g>
    </g>
  );
}

/**
 * The groom — 5′7″ (469 units). Origin = centre of the feet; the figure grows upward (negative y).
 */
export function Groom({ outfit, pose = "standing", paint = true }: { outfit: GroomOutfit } & FigureProps) {
  const filter = paint ? "url(#paint)" : undefined;
  if (pose === "seated") {
    return (
      <g filter={filter}>
        <g clipPath="url(#seatClip)">
          <g transform="translate(0 190)">
            <Upper o={outfit} />
          </g>
        </g>
        {/* cross-legged lap */}
        <path d="M-92,-30 Q0,-64 92,-30 Q96,-4 0,0 Q-96,-4 -92,-30Z" fill={outfit.coat} {...stroke} />
        <path d="M-92,-30 Q0,-64 92,-30 Q96,-4 0,0 Q-96,-4 -92,-30Z" fill="url(#embroideryFine)" opacity="0.55" />
        <path d="M-92,-16 Q0,6 92,-16 L92,-8 Q0,12 -92,-8Z" fill={outfit.trim} opacity="0.9" />
        <ellipse cx="-62" cy="-6" rx="22" ry="8" fill={outfit.shoes} {...stroke} />
        <ellipse cx="62" cy="-6" rx="22" ry="8" fill={outfit.shoes} {...stroke} />
      </g>
    );
  }
  return (
    <g filter={filter}>
      <Lower o={outfit} />
      <Upper o={outfit} />
    </g>
  );
}
