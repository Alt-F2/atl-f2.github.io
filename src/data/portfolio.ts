export const github = "https://github.com/Alt-F2";
export const linkedin = "https://www.linkedin.com/in/andrew-i-a078a12a4";
export const email = "andrewized@hotmail.com";

export const technologies = {
  Python: "python",
  Java: "java",
  TypeScript: "typescript",
  React: "react",
  "Spring Boot": "spring",
  Docker: "docker",
  Kubernetes: "kubernetes",
};

export interface Project {
  repo: string;
  title: string;
  description: string;
  tags: string[];
  image?: string;
}

export const projects: Project[] = [
  {
    repo: "Simple-RayTracer",
    title: "Simple Ray Tracer",
    description: "A small renderer I built to explore how light rays and geometry turn a 3D scene into pixels.",
    tags: ["C++", "Graphics"],
    image: "/projects/rays.svg",
  },
  {
    repo: "Clearing-Boulders",
    title: "Clearing Boulders",
    description: "A side-scrolling game where a well-timed tap of the space bar gets you over the next boulder.",
    tags: ["C++", "SFML"],
    image: "/projects/boulders.svg",
  },
  {
    repo: "atl-f2.github.io",
    title: "Portfolio Website",
    description: "The site you’re visiting, built with reusable Astro components and deployed through GitHub Actions.",
    tags: ["Astro", "TypeScript"],
    image: "/projects/site.svg",
  },
];
