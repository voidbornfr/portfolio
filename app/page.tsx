import HomeClient from "@/components/HomeClient";
import { getProjectsWithImages } from "@/lib/discoverProjects";

export const dynamic = "force-dynamic";

export default function Home() {
  const projects = getProjectsWithImages();
  return <HomeClient projects={projects} />;
}
