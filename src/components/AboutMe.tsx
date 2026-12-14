"use client";
import React from "react";
import Image from "next/image";
import Link from "next/link";
import { useTranslation } from "@/components/hooks/useTranslation";
import styles from "./AboutMe.module.scss";

const AboutMe: React.FC = () => {
  const t = useTranslation();

  return (
    <section className="section" id="about-me">
      <h2 className="section-title">
        <span className="section-number">01</span>
        <span>About Me</span>
      </h2>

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
            <h3 className={styles.name}>{t.summary.title}</h3>
            <div className={styles.role}>{t.summary.role}</div>
          </div>
          <ul className={styles.experienceList}>
            {t.summary.experience.map((item, index) => (
              <li key={index} className={styles.experienceItem}>
                {item}
              </li>
            ))}
          </ul>
          <div className={styles.resumeLink}>
            <Link href={t.summary.link} target="_blank" rel="noopener noreferrer">
              <span>{t.summary.resume}</span>
            </Link>
          </div>
        </div>
      </div>

      {t.about.subtitle && (
        <h4 className={styles.subtitle} dangerouslySetInnerHTML={{ __html: t.about.subtitle }}></h4>
      )}
      <p
        className={styles.description}
        dangerouslySetInnerHTML={{ __html: t.about.description.replace(/\n/g, "<br />") }}></p>
    </section>
  );
};

export default AboutMe;
