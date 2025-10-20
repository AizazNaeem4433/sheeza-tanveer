"use client";

import { useState } from "react";
import { Project } from "@/types/project";
import { motion, AnimatePresence } from "framer-motion";
import Image from "next/image";
import { urlFor } from "@/sanity/lib/image";

interface ProjectsProps {
  projects: Project[];
}

export default function Projects({ projects }: ProjectsProps) {
  const allCategories = [
    "All",
    ...new Set(projects.flatMap((p) => p.categories.map((c) => c.title))),
  ];
  const [activeCategory, setActiveCategory] = useState("All");

  const handleCategoryClick = (category: string) => {
    setActiveCategory((prev) => (prev === category ? "All" : category));
  };

  const filteredProjects =
    activeCategory === "All"
      ? projects
      : projects.filter((p) =>
          p.categories.some((c) => c.title === activeCategory)
        );

  return (
    <section className="py-10 px-4 sm:px-6 md:px-10 text-white">
      {/* Category Row */}
      <div
        className="flex flex-wrap justify-center sm:justify-start gap-6 sm:gap-10 mb-10 opacity-0 fade-in-up [animation-delay:0.1s]"
      >
        {allCategories.map((cat) => (
          <div key={cat} className="flex flex-col items-center">
            <div className="flex items-center gap-2">
              <h3
                className={`text-base sm:text-lg font-medium transition-colors ${
                  activeCategory === cat ? "text-purple-500" : "text-gray-300"
                }`}
              >
                {cat}
              </h3>
              <button
                title={`Show ${cat} Projects`}
                onClick={() => handleCategoryClick(cat)}
                className="cursor-pointer outline-none"
              >
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  width="32px"
                  height="32px"
                  viewBox="0 0 24 24"
                  className={`stroke-purple-400 fill-none transition-transform duration-300 ${
                    activeCategory === cat
                      ? "rotate-45 fill-purple-700 stroke-purple-300"
                      : ""
                  }`}
                >
                  <path
                    d="M12 22C17.5 22 22 17.5 22 12C22 6.5 17.5 2 12 2C6.5 2 2 6.5 2 12C2 17.5 6.5 22 12 22Z"
                    strokeWidth="1.5"
                  ></path>
                  <path d="M8 12H16" strokeWidth="1.5"></path>
                  <path d="M12 16V8" strokeWidth="1.5"></path>
                </svg>
              </button>
            </div>
          </div>
        ))}
      </div>

      {/* Projects Grid */}
      <AnimatePresence mode="wait">
        <motion.div
          key={activeCategory}
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -30 }}
          transition={{ duration: 0.4 }}
          className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8"
        >
          {filteredProjects.map((project) => (
            <motion.div
              key={project._id}
              whileHover={{ scale: 1.02 }}
              className="bg-zinc-900 border border-zinc-800 rounded-2xl overflow-hidden shadow-md hover:shadow-lg transition-all"
            >
              {project.thumbnails?.[0] && (
                <Image
                  src={urlFor(project.thumbnails[0])
                    .width(800)
                    .height(500)
                    .url()}
                  alt={project.title}
                  width={800}
                  height={500}
                  className="w-full h-48 sm:h-52 object-cover"
                />
              )}
              <div className="p-4 sm:p-5 space-y-3">
                <h2 className="text-lg sm:text-xl font-semibold">
                  {project.title}
                </h2>
                <p className="text-zinc-400 text-sm line-clamp-3">
                  {project.shortDescription}
                </p>

                <div className="flex flex-wrap gap-2">
                  {project.techStack.map((tech) => (
                    <span
                      key={tech}
                      className="text-xs bg-purple-900/40 text-purple-300 px-2 py-1 rounded-md"
                    >
                      {tech}
                    </span>
                  ))}
                </div>

                <div className="flex gap-4 pt-3 items-center">
                  {project.liveDemo && (
                    <a
                      href={project.liveDemo}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="group inline-flex items-center text-sm text-purple-400 hover:text-purple-200 transition"
                    >
                      Live Demo
                      <motion.span
                        className="ml-1 inline-block"
                        initial={{ x: 0 }}
                        whileHover={{ x: 3 }}
                        transition={{ type: "spring", stiffness: 300 }}
                      >
                        ↗
                      </motion.span>
                    </a>
                  )}
                  {project.github && (
                    <a
                      href={project.github}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-sm text-purple-400 hover:text-purple-200 transition"
                    >
                      GitHub
                    </a>
                  )}
                </div>
              </div>
            </motion.div>
          ))}
        </motion.div>
      </AnimatePresence>
    </section>
  );
}
