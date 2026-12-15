"use client";

import { useEffect, useRef } from "react";
import styles from "./Experience.module.scss";
import SectionTitle from "@/components/SectionTitle";
import type { Dictionary } from "@/locales/translations";

interface ExperienceProps {
  number: string;
  title: string;
  experiences: Dictionary["experiences"];
}

const Experience: React.FC<ExperienceProps> = ({ number, title, experiences }) => {
  const experienceRefs = useRef<(HTMLDivElement | null)[]>([]);

  useEffect(() => {
    const items = experienceRefs.current.filter(Boolean) as HTMLDivElement[];

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            (entry.target as HTMLElement).classList.add(styles.visible);
            observer.unobserve(entry.target);
          }
        });
      },
      { rootMargin: "0px 0px -10% 0px" }
    );

    items.forEach((item, index) => {
      item.style.transitionDelay = `${index * 0.15}s`;
      observer.observe(item);
    });

    return () => observer.disconnect();
  }, [experiences]);

  return (
    <section className="section" id="experience">
      <SectionTitle number={number} title={title} />

      {experiences.map((exp, index) => (
        <div
          key={exp.id}
          className={styles.experienceItem}
          ref={(el) => {
            experienceRefs.current[index] = el;
          }}>
          <div className={styles.header}>
            <div className={styles.headerLeft}>
              <h3 className={styles.company}>{exp.company}</h3>
              <div className={styles.title}>{exp.title}</div>
            </div>
            <div className={styles.period}>{exp.period}</div>
          </div>
          <ul className={styles.details}>
            {exp.details.map((detail, index) => (
              <li key={index}>{detail}</li>
            ))}
          </ul>
        </div>
      ))}
    </section>
  );
};

export default Experience;
