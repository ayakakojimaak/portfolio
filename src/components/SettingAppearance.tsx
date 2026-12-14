"use client";

import React from "react";
import Link from "next/link";
import { Sun, Moon, Globe } from "lucide-react";
import { useTheme } from "@/lib/theme";
import type { Locale } from "@/i18n/config";
import styles from "./SettingAppearance.module.scss";

interface SettingAppearanceProps {
  lang: Locale;
}

const SettingAppearance: React.FC<SettingAppearanceProps> = ({ lang }) => {
  const { theme, setTheme } = useTheme();
  const otherLang: Locale = lang === "en" ? "ja" : "en";

  return (
    <div className={styles.settingAppearance}>
      <button
        className={styles.themeToggle}
        onClick={() => setTheme(theme === "light" ? "dark" : "light")}
        aria-label="Toggle theme">
        {theme === "light" ? <Moon size={22} /> : <Sun size={22} />}
      </button>
      <Link className={styles.switcherButton} href={`/${otherLang}`} hrefLang={otherLang} lang={otherLang} aria-label="Switch language">
        <Globe size={21} />
        <span className={styles.switcherButtonLang}>{otherLang.toUpperCase()}</span>
      </Link>
    </div>
  );
};

export default SettingAppearance;
