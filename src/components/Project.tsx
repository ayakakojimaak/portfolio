"use client";
import React, { useState, useRef } from "react";
import Image from "next/image";
import { ChevronLeft, ChevronRight, ExternalLink, X } from "lucide-react";
import styles from "./Project.module.scss";
import SectionTitle from "@/components/SectionTitle";
import type { Dictionary, ProjectItem } from "@/locales/translations";
import { useMediaQuery } from "@/components/hooks/useMediaQuery";

interface ProjectProps {
  number: string;
  title: string;
  projects: Dictionary["projects"];
  labels: Dictionary["labels"];
}

const Project: React.FC<ProjectProps> = ({ number, title, projects, labels }) => {
  const [selectedProject, setSelectedProject] = useState<ProjectItem | null>(null);
  const [index, setIndex] = useState(0);
  const dialogRef = useRef<HTMLDialogElement>(null);
  // Matches the max-width breakpoint in Project.module.scss: below it, images are stacked instead of a carousel
  const isStacked = useMediaQuery("(max-width: 1200px)");

  const handleShow = (project: ProjectItem) => {
    setSelectedProject(project);
    setIndex(0);
    dialogRef.current?.showModal();
  };

  const handleClose = () => dialogRef.current?.close();

  const handlePrev = () => {
    if (!selectedProject) return;
    setIndex((i) => (i - 1 + selectedProject.images.length) % selectedProject.images.length);
  };

  const handleNext = () => {
    if (!selectedProject) return;
    setIndex((i) => (i + 1) % selectedProject.images.length);
  };

  const handleBackdropClick = (e: React.MouseEvent<HTMLDialogElement>) => {
    if (e.target === dialogRef.current) handleClose();
  };

  return (
    <section className="section" id="projects">
      <SectionTitle number={number} title={title} />

      <div className={styles.projectGrid}>
        {projects.map((project: ProjectItem) => (
          <div key={project.id} className={styles.projectCard} onClick={() => handleShow(project)}>
            <Image
              className={styles.cardImg}
              src={project.images[0] || "/placeholder.svg"}
              alt={project.title}
              width={400}
              height={220}
            />
            <div className={styles.cardBody}>
              <h3 className={styles.cardTitle}>{project.title}</h3>
              <p className={styles.cardSummary}>{project.summary}</p>
              <div className={styles.cardCategory}>
                {project.tech.map((item) => (
                  <span key={item}>{item}</span>
                ))}
              </div>
            </div>
          </div>
        ))}
      </div>

      <dialog ref={dialogRef} className={styles.dialog} onClick={handleBackdropClick}>
        <div className={styles.dialogContent}>
          <div className={styles.dialogHeader}>
            <h3 className={styles.dialogTitle}>{selectedProject?.title}</h3>
            <button className={styles.dialogClose} onClick={handleClose} aria-label={labels.close}>
              <X size={20} />
            </button>
          </div>
          <div className={styles.dialogBody}>
            <div className={styles.dialogRow}>
              <div className={styles.projectInfo}>
                {selectedProject && (
                  <>
                    <p className={styles.projectDescription}>{selectedProject.summary}</p>

                    {(selectedProject.role || selectedProject.period) && (
                      <dl className={styles.projectMeta}>
                        {selectedProject.role && (
                          <div>
                            <dt>{labels.role}</dt>
                            <dd>{selectedProject.role}</dd>
                          </div>
                        )}
                        {selectedProject.period && (
                          <div>
                            <dt>{labels.period}</dt>
                            <dd>{selectedProject.period}</dd>
                          </div>
                        )}
                      </dl>
                    )}

                    {selectedProject.requirements && selectedProject.requirements.length > 0 && (
                      <section className={styles.projectSection}>
                        <h4>{labels.requirements}</h4>
                        <ul>
                          {selectedProject.requirements.map((item) => (
                            <li key={item}>{item}</li>
                          ))}
                        </ul>
                      </section>
                    )}

                    <section className={styles.projectSection}>
                      <h4>{labels.highlights}</h4>
                      <ul>
                        {selectedProject.highlights.map((item) => (
                          <li key={item}>{item}</li>
                        ))}
                      </ul>
                    </section>

                    {selectedProject.links && selectedProject.links.length > 0 && (
                      <ul className={styles.projectLinks}>
                        {selectedProject.links.map((link) => (
                          <li key={link.url}>
                            <a href={link.url} target="_blank" rel="noopener noreferrer">
                              <span>{link.label}</span>
                              <ExternalLink size={16} />
                            </a>
                          </li>
                        ))}
                      </ul>
                    )}

                    <div className={styles.projectCategory}>
                      {selectedProject.tech.map((item) => (
                        <span key={item}>{item}</span>
                      ))}
                    </div>
                  </>
                )}
              </div>

              {selectedProject?.images && (
                <div className={styles.projectImages}>
                  {!isStacked && (
                    <div className={styles.carouselWrapper}>
                      <div className={styles.carouselMain}>
                        <Image
                          src={selectedProject.images[index] || "/placeholder.svg"}
                          alt={`${selectedProject.title} - ${index + 1}`}
                          fill
                          sizes="(max-width: 1200px) 90vw, 600px"
                          className={styles.carouselImage}
                        />
                        {selectedProject.images.length > 1 && (
                          <>
                            <button className={`${styles.carouselBtn} ${styles.carouselPrev}`} onClick={handlePrev} aria-label={labels.previous}>
                              <ChevronLeft size={20} />
                            </button>
                            <button className={`${styles.carouselBtn} ${styles.carouselNext}`} onClick={handleNext} aria-label={labels.next}>
                              <ChevronRight size={20} />
                            </button>
                          </>
                        )}
                      </div>
                      {selectedProject.images.length > 1 && (
                        <div className={styles.thumbnailContainer}>
                          {selectedProject.images.map((image, idx) => (
                            <div
                              key={idx}
                              onClick={() => setIndex(idx)}
                              className={`${styles.thumbnail} ${idx === index ? styles.active : ""}`}
                            >
                              <Image src={image} alt={`img ${idx + 1}`} width={60} height={40} />
                            </div>
                          ))}
                        </div>
                      )}
                    </div>
                  )}

                  {isStacked && (
                    <div className={styles.verticalImageContainer}>
                      {selectedProject.images.map((image, idx) => (
                        <div key={idx} className={styles.verticalImage}>
                          <Image
                            src={image}
                            alt={`${selectedProject.title} - ${idx + 1}`}
                            width={600}
                            height={400}
                            style={{ width: "100%", height: "auto" }}
                          />
                        </div>
                      ))}
                    </div>
                  )}
                </div>
              )}
            </div>
          </div>
        </div>
      </dialog>
    </section>
  );
};

export default Project;
