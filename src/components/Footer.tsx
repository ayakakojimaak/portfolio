import { socialLinks } from "@/config/social";
import styles from "./Footer.module.scss";

/** Social icons are shown below 1300px, where the fixed sidebar is hidden. The copyright is always shown. */
const Footer: React.FC = () => (
  <footer className={styles.footer}>
    <p className={styles.message}>Let’s make something amazing together!</p>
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
