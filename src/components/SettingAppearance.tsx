"use client";

import React, { useSyncExternalStore } from "react";
import Link from "next/link";
import { Sun, Moon, Globe } from "lucide-react";
import { useTheme } from "next-themes";
import type { Locale } from "@/i18n/config";
import styles from "./SettingAppearance.module.scss";

const subscribe = () => () => {};

interface SettingAppearanceProps {
  lang: Locale;
}

const SettingAppearance: React.FC<SettingAppearanceProps> = ({ lang }) => {
  // false on the server and during hydration, true afterwards (the theme is only known on the client)
  const mounted = useSyncExternalStore(subscribe, () => true, () => false);
  const { theme, setTheme } = useTheme();

  const otherLang: Locale = lang === "en" ? "ja" : "en";

  return (
    <div className={styles.settingAppearance}>
      <button
        className={styles.themeToggle}
        onClick={() => setTheme(theme === "light" ? "dark" : "light")}
        aria-label="Toggle theme"
        disabled={!mounted}>
        {mounted ? theme === "light" ? <Moon size={22} /> : <Sun size={22} /> : <div style={{ width: "22px", height: "22px" }} />}
      </button>
      <Link className={styles.switcherButton} href={`/${otherLang}`} hrefLang={otherLang} lang={otherLang} aria-label="Switch language">
        <Globe size={21} />
        <span className={styles.switcherButtonLang}>{otherLang.toUpperCase()}</span>
      </Link>
    </div>
  );
};

export default SettingAppearance;
