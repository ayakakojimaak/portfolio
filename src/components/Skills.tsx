import React from "react";
import SectionTitle from "@/components/SectionTitle";
import type { Dictionary } from "@/locales/translations";
import styles from "./Skills.module.scss";

interface SkillsProps {
  number: string;
  title: string;
  groups: Dictionary["skills"];
}

const Skills: React.FC<SkillsProps> = ({ number, title, groups }) => {
  return (
    <section className="section" id="skills">
      <SectionTitle number={number} title={title} />
      <div>
        {groups.map(({ category, items }) => (
          <div className={styles.skillCategory} key={category}>
            <div className={styles.categoryTitle}>{category}</div>
            <ul className={styles.skillsList}>
              {items.map((skill) => (
                <li className={styles.skillItem} key={skill}>
                  {skill}
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>
    </section>
  );
};

export default Skills;
