import { socialLinks } from "@/config/social";
import styles from "./Footer.module.scss";

/** Shown below 1300px, where the fixed sidebar (with its social icons) is hidden. */
const Footer: React.FC = () => (
  <footer className={styles.footer}>
    <ul className={styles.social}>
      {socialLinks.map(({ label, href, Icon }) => (
        <li key={label}>
          <a href={href} target="_blank" rel="noopener noreferrer" aria-label={label}>
            <Icon size={25} />
          </a>
        </li>
      ))}
    </ul>
    <p className={styles.copy}>© {new Date().getFullYear()} Ayaka Kojima</p>
  </footer>
);

export default Footer;
