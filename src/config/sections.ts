/** Single source of truth for page sections: order, number and anchor. Titles live in the dictionaries (`sections`). */
export const sections = [
  { key: "01", slug: "about-me" },
  { key: "02", slug: "projects" },
  { key: "03", slug: "skills" },
  { key: "04", slug: "experience" },
] as const;

export type SectionSlug = (typeof sections)[number]["slug"];

export interface Section {
  key: string;
  slug: SectionSlug;
  title: string;
}
