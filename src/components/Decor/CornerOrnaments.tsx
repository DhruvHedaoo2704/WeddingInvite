/** Gold floral corner flourishes for framed sections. */
function Corner({ className, color }: { className: string; color: string }) {
  return (
    <svg viewBox="0 0 70 70" className={`pointer-events-none absolute h-16 w-16 ${className}`} aria-hidden="true" fill="none" stroke={color} strokeWidth="1.2" strokeLinecap="round">
      <path d="M3,66 L3,3 L66,3" />
      <path d="M10,52 L10,10 L52,10" opacity="0.7" />
      <path d="M16,16 C34,16 42,24 42,42" opacity="0.8" />
      <circle cx="16" cy="16" r="3.2" fill={color} stroke="none" />
      {[0, 72, 144, 216, 288].map((a) => (
        <ellipse key={a} cx="16" cy="9" rx="2.4" ry="4.2" transform={`rotate(${a} 16 16)`} fill={color} stroke="none" opacity="0.8" />
      ))}
      <path d="M26,22 q4,-6 9,-1 q-3,5 -9,1z M22,28 q-6,3 -6,9 q6,-1 6,-9z" fill={color} stroke="none" opacity="0.7" />
    </svg>
  );
}

export function CornerOrnaments({ color = "#C6A15B", inset = "left-3 top-3" }: { color?: string; inset?: string }) {
  void inset;
  return (
    <>
      <Corner color={color} className="left-3 top-3" />
      <Corner color={color} className="right-3 top-3 rotate-90" />
      <Corner color={color} className="bottom-3 right-3 rotate-180" />
      <Corner color={color} className="bottom-3 left-3 -rotate-90" />
    </>
  );
}
