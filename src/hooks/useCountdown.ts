import { useEffect, useState } from "react";

export interface CountdownState {
  days: number;
  hours: number;
  minutes: number;
  seconds: number;
  over: boolean;
}

const compute = (target: Date): CountdownState => {
  const diff = target.getTime() - Date.now();
  if (diff <= 0) return { days: 0, hours: 0, minutes: 0, seconds: 0, over: true };
  const s = Math.floor(diff / 1000);
  return {
    days: Math.floor(s / 86400),
    hours: Math.floor((s % 86400) / 3600),
    minutes: Math.floor((s % 3600) / 60),
    seconds: s % 60,
    over: false,
  };
};

/** Live countdown. Ticks once a second and switches `over` to true once the date has passed. */
export function useCountdown(target: Date): CountdownState {
  const [state, setState] = useState<CountdownState>(() => compute(target));
  useEffect(() => {
    setState(compute(target));
    const id = window.setInterval(() => {
      if (document.hidden) return;
      setState(compute(target));
    }, 1000);
    return () => window.clearInterval(id);
  }, [target]);
  return state;
}
