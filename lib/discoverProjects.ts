import fs from "fs";
import path from "path";
import { PROJECTS, ProjectItem } from "@/data/projects";

const IMAGE_EXTS = new Set([".png", ".jpg", ".jpeg", ".webp", ".avif", ".gif", ".svg"]);

/**
 * Resolves project screenshots on the server. If a project defines `folder`
 * (or has an empty `images` array), any image files inside
 * `public/projects/<folder || id>` are automatically discovered in sorted order.
 */
export function getProjectsWithImages(): ProjectItem[] {
  const projectsRoot = path.join(process.cwd(), "public", "projects");

  return PROJECTS.map((project) => {
    if (project.images.length > 0) {
      return project;
    }

    const folderName = project.folder ?? project.id;
    const dirPath = path.join(projectsRoot, folderName);

    try {
      if (!fs.existsSync(dirPath)) {
        return project;
      }

      const files = fs
        .readdirSync(dirPath, { withFileTypes: true })
        .filter((entry) => entry.isFile() && IMAGE_EXTS.has(path.extname(entry.name).toLowerCase()))
        .map((entry) => entry.name)
        .sort((a, b) => a.localeCompare(b, undefined, { numeric: true, sensitivity: "base" }))
        .map((name) => `/projects/${folderName}/${name}`);

      return { ...project, images: files };
    } catch {
      return project;
    }
  });
}
