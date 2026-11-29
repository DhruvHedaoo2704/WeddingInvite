import { useEffect } from "react";

/** Adds `page-hidden` to <html> while the tab is hidden so CSS animations pause. */
export function usePageVisibility() {
  useEffect(() => {
    const apply = () => document.documentElement.classList.toggle("page-hidden", document.hidden);
    apply();
    document.addEventListener("visibilitychange", apply);
    return () => document.removeEventListener("visibilitychange", apply);
  }, []);
}
