import React from "react";
import Image from "next/image";
import Link from "next/link";
import SectionTitle from "@/components/SectionTitle";
import type { Dictionary } from "@/locales/translations";
import styles from "./AboutMe.module.scss";

interface AboutMeProps {
  number: string;
  title: string;
  summary: Dictionary["summary"];
  about: Dictionary["about"];
}

const AboutMe: React.FC<AboutMeProps> = ({ number, title, summary, about }) => {
  return (
    <section className="section" id="about-me">
      <SectionTitle number={number} title={title} />

      <div className={styles.profileSection}>
        <div className={styles.profileImageCol}>
          <div className={styles.imageWrapper}>
            <Image
              src="/assets/images/headshot.jpg"
              alt="headshot"
              width={400}
              height={400}
              className={styles.profileImage}
            />
          </div>
        </div>
        <div className={styles.profileInfoCol}>
          <div>
            <h3 className={styles.name}>{summary.title}</h3>
            <div className={styles.role}>{summary.role}</div>
          </div>
          <ul className={styles.experienceList}>
            {summary.experience.map((item, index) => (
              <li key={index} className={styles.experienceItem}>
                {item}
              </li>
            ))}
          </ul>
          <div className={styles.resumeLink}>
            <Link href={summary.link} target="_blank" rel="noopener noreferrer">
              <span>{summary.resume}</span>
            </Link>
          </div>
        </div>
      </div>

      {about.subtitle && (
        <h4 className={styles.subtitle} dangerouslySetInnerHTML={{ __html: about.subtitle }}></h4>
      )}
      <p
        className={styles.description}
        dangerouslySetInnerHTML={{ __html: about.description.replace(/\n/g, "<br />") }}></p>
    </section>
  );
};

export default AboutMe;
