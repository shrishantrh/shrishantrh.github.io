import { useEffect, useState } from "react";

const isDark = () => document.documentElement.classList.contains("dark");

/** Whether the site is in its dark theme (the `dark` class on <html>). */
export function useIsDark() {
  const [dark, setDark] = useState(isDark);
  useEffect(() => {
    setDark(isDark());
    const obs = new MutationObserver(() => setDark(isDark()));
    obs.observe(document.documentElement, { attributes: true, attributeFilter: ["class"] });
    return () => obs.disconnect();
  }, []);
  return dark;
}
