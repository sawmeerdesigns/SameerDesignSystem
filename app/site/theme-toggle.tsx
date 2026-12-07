"use client";

import { useEffect, useState } from "react";
import { RiMoonLine, RiSunLine } from "@remixicon/react";
import { IconButton } from "@/components/base/buttons/icon-button";

/** Light / dark switch for the docs. Remembers the choice; the inline script in the root layout applies it before paint. */
export function ThemeToggle() {
  const [dark, setDark] = useState(false);
  useEffect(() => setDark(document.documentElement.classList.contains("dark")), []);
  const toggle = () => {
    const next = !dark;
    document.documentElement.classList.toggle("dark", next);
    localStorage.setItem("theme", next ? "dark" : "light");
    setDark(next);
  };
  return <IconButton icon={dark ? RiSunLine : RiMoonLine} label={dark ? "Switch to light mode" : "Switch to dark mode"} onPress={toggle} />;
}
