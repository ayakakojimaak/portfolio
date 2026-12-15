import Link from "next/link";
import type { Dictionary } from "@/locales/translations";
import type { Locale } from "@/i18n/config";
import SettingAppearance from "@/components/SettingAppearance";
import Illustration from "./Illustration";
import { ExternalLink } from "lucide-react";
import styles from "./Hero.module.scss";

interface HeroProps {
  lang: Locale;
  t: Dictionary["hero"];
}

const Hero: React.FC<HeroProps> = ({ lang, t }) => {
  return (
    <div id="hero" className={styles.container}>
      <SettingAppearance lang={lang} />
      <div className={styles.content}>
        <h1 className={styles.title}>{t.title}</h1>
        <h2 className={styles.role}>
          {t.role1}
          <br />
          {t.role2}
        </h2>
        <p className={styles.description}>{t.description}</p>
        <Link
          className={styles.contact}
          href={t.link}
          target="_blank"
          rel="noopener noreferrer">
          <span>{t.contact}</span>
          <ExternalLink width={20} />
        </Link>
      </div>
      <Illustration />
    </div>
  );
};

export default Hero;
