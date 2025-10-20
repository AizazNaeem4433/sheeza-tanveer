import { getProjects } from "@/utils/getProjects";
import ProjectsGrid from "../components/ProjectsGrid";

export default async function ProjectsPage() {
  const projects = await getProjects();

  return (
    <main className="relative min-h-screen bg-black overflow-hidden py-10 sm:py-16 lg:py-20">
      {/* 🌈 Right Blob (bottom corner) */}
      <div className="blob-outer-container absolute opacity-20 right-[-100px] bottom-[-200px] sm:right-[-150px] sm:bottom-[-300px] lg:right-[-200px] lg:bottom-[-350px]">
        <div className="blob-inner-container">
          <div className="blob scale-[0.8] sm:scale-100 lg:scale-125"></div>
        </div>
      </div>

      {/* Title */}
      <h1
  className="text-center tracking-widest uppercase text-2xl sm:text-3xl md:text-4xl font-bold text-[#9b8cff] pt-12 sm:pt-16 lg:pt-20 relative z-10 opacity-0 fade-in-up"
>
  Things I&lsquo;ve Built
</h1>


      {/* Projects Grid */}
      <div className="relative z-10 px-4 sm:px-8 lg:px-16">
        <ProjectsGrid projects={projects} />
      </div>
    </main>
  );
}
