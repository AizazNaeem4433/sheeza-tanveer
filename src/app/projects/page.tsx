   /* eslint-disable */
"use client";
import { useEffect, useState } from "react";
import { motion } from "framer-motion";
import strapi from "@/lib/strapi";

interface ThumbnailFormat {
  url: string;
  width: number;
  height: number;
}

interface ThumbnailAttributes {
  url: string;
  formats?: {
    small?: ThumbnailFormat;
    medium?: ThumbnailFormat;
    large?: ThumbnailFormat;
  };
}

interface Thumbnail {
  data?: {
    id: number;
    attributes: ThumbnailAttributes;
  } | null;
  url?: string;
  formats?: {
    small?: ThumbnailFormat;
    medium?: ThumbnailFormat;
    large?: ThumbnailFormat;
  };
}

interface Project {
  id: number;
  Title: string;
  ShortDescription?: string;
  TechStack?: string;
  LiveDemoLink?: string;
  Thumbnail?: Thumbnail | null;
}

interface Category {
  id: number;
  Name: string;
  projects?: Project[];
}

const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.1,
    },
  },
};

const itemVariants = {
  hidden: { y: 20, opacity: 0 },
  visible: {
    y: 0,
    opacity: 1,
    transition: { stiffness: 100 },
  },
};

const cardHoverVariants = {
  hover: {
    y: -8,
    scale: 1.02,
    transition: { stiffness: 300 },
  },
};

const buttonVariants = {
  hover: {
    scale: 1.05,
    transition: { stiffness: 400 },
  },
};

export default function ProjectsPage() {
  const [categories, setCategories] = useState<Category[]>([]);
  const [activeCategory, setActiveCategory] = useState<number | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    async function fetchCategories() {
      try {
        const res = await strapi.get(
          "/api/categories?populate[projects][populate][Thumbnail][populate]=*"
        );
        const data = res.data.data;
        console.log("✅ Fetched categories:", data);
        setCategories(data);
        if (data.length > 0) setActiveCategory(data[0].id);
      } catch (error: any) {
        console.error("❌ Error fetching from Strapi:", error.response?.data || error);
      } finally {
        setLoading(false);
      }
    }

    fetchCategories();
  }, []);

  const getStrapiImageUrl = (thumb: any) => {
    const base = process.env.NEXT_PUBLIC_STRAPI_URL;
    if (!thumb) return null;

    // Strapi v4 default
    const v4Url = thumb?.data?.attributes?.formats?.medium?.url || thumb?.data?.attributes?.url;
    if (v4Url) return `${base}${v4Url}`;

    // Strapi v3 or flat media
    const v3Url = thumb?.formats?.medium?.url || thumb?.url;
    if (v3Url) return `${base}${v3Url}`;

    return null;
  };

  if (loading) {
    return (
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        className="min-h-screen flex items-center justify-center bg-black text-white"
      >
        <motion.div
          animate={{ rotate: 360 }}
          transition={{ duration: 1, repeat: Infinity, ease: "linear" }}
          className="w-8 h-8 border-4 border-[#e81cff] border-t-transparent rounded-full"
        />
        <span className="ml-2">Loading projects...</span>
      </motion.div>
    );
  }

  const activeCat = categories.find((cat) => cat.id === activeCategory);

  return (
    <section className="min-h-screen bg-gradient-to-br from-[#111] via-[#0a0a0a] to-[#111] text-white py-20 px-6 overflow-hidden">
      <motion.div
        initial="hidden"
        animate="visible"
        variants={containerVariants}
        className="max-w-7xl mx-auto"
      >
        <motion.h1
          variants={itemVariants}
          className="text-5xl md:text-6xl font-bold mb-16 text-center bg-gradient-to-r from-[#e81cff] via-[#40c9ff] to-[#e81cff] bg-clip-text text-transparent drop-shadow-lg"
        >
          Projects
        </motion.h1>

        {/* --- Category Row --- */}
        <motion.div
          variants={containerVariants}
          className="flex flex-wrap justify-start gap-4 mb-5"
        >
          {categories.map((category) => (
            <motion.button
              key={category.id}
              onClick={() => setActiveCategory(category.id)}
              variants={buttonVariants}
              whileHover="hover"
              className={`px-8 py-3 rounded-xl border-2 font-medium transition-all duration-300 cursor-pointer ${
                activeCategory === category.id
                  ? "bg-gradient-to-r from-[#e81cff] to-[#40c9ff] text-white border-transparent shadow-lg shadow-pink-500/25"
                  : "border-[#2b2b2b] text-gray-400 hover:border-[#e81cff] hover:text-white hover:shadow-md hover:shadow-pink-500/20 backdrop-blur-sm"
              }`}
            >
              {category.Name}
            </motion.button>
          ))}
        </motion.div>

        {/* --- Active Category Projects --- */}
        {activeCat ? (
          <motion.div variants={containerVariants}>
            <motion.h2
              initial={{ opacity: 0, y: -10 }}
              animate={{ opacity: 1, y: 0 }}
              className="text-3xl font-semibold mb-12 border-b border-[#2b2b2b]/50 pb-4 text-center tracking-wide"
            >
              {activeCat.Name}
            </motion.h2>

            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
              {activeCat.projects && activeCat.projects.length > 0 ? (
                activeCat.projects.map((project, index) => {
                  console.log("🔍 Thumbnail object for", project.Title, ":", project.Thumbnail);
                  const imgUrl = getStrapiImageUrl(project.Thumbnail);
                  console.log("🖼️ Thumbnail URL for", project.Title, ":", imgUrl);

                  return (
                    <motion.div
                      key={project.id}
                      variants={cardHoverVariants}
                      whileHover="hover"
                      initial="hidden"
                      animate="visible"
                      transition={{ delay: index * 0.1 }}
                      className="group"
                    >
                      <div className="bg-[#1a1a1a] p-6 rounded-2xl border border-[#2b2b2b]/50 hover:border-[#e81cff]/50 transition-all duration-300 overflow-hidden relative">
                        {/* --- Project Thumbnail --- */}
                        <motion.div
                          initial={{ scale: 1 }}
                          whileHover={{ scale: 1.05 }}
                          className="overflow-hidden rounded-xl mb-6"
                        >
                          {imgUrl ? (
                            <img
                              src={imgUrl}
                              alt={project.Title}
                              className="w-full h-48 object-cover transition-transform duration-300 group-hover:scale-110"
                            />
                          ) : (
                            <div className="w-full h-48 bg-gradient-to-br from-[#222] to-[#333] flex items-center justify-center text-gray-600 rounded-xl">
                              <span className="text-sm">No Image</span>
                            </div>
                          )}
                        </motion.div>

                        <motion.h3
                          whileHover={{ color: "#e81cff" }}
                          className="text-xl font-semibold mb-3 text-white group-hover:text-[#e81cff] transition-colors duration-300"
                        >
                          {project.Title}
                        </motion.h3>

                        <p className="text-sm text-[#9b9b9b] mb-4 line-clamp-3 leading-relaxed">
                          {project.ShortDescription || "No description available."}
                        </p>

                        {project.TechStack && (
                          <p className="text-xs text-[#888] mb-6 italic bg-[#222]/50 px-2 py-1 rounded-full inline-block">
                            {project.TechStack}
                          </p>
                        )}

                        <div className="flex items-center justify-between">
                          {project.LiveDemoLink ? (
                            <motion.a
                              href={project.LiveDemoLink}
                              target="_blank"
                              rel="noopener noreferrer"
                              whileHover={{ x: 4 }}
                              className="text-[#40c9ff] font-medium hover:underline flex items-center gap-1 transition-all duration-300"
                            >
                              Live Demo
                              <span className="text-lg">→</span>
                            </motion.a>
                          ) : (
                            <span className="text-gray-500 text-sm">Demo not available</span>
                          )}
                          <motion.div
                            className="w-2 h-2 bg-[#e81cff]/30 rounded-full"
                            animate={{ scale: [1, 1.2, 1] }}
                            transition={{ duration: 2, repeat: Infinity }}
                          />
                        </div>
                      </div>
                    </motion.div>
                  );
                })
              ) : (
                <motion.p
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  className="text-gray-500 text-center col-span-full py-12 italic"
                >
                  No projects in this category yet.
                </motion.p>
              )}
            </div>
          </motion.div>
        ) : (
          <motion.p
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="text-gray-500 text-center py-12"
          >
            No category selected.
          </motion.p>
        )}
      </motion.div>
    </section>
  );
}