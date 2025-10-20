import { client } from "@/sanity/lib/client";
import { Project } from "@/types/project";

export async function getProjects(): Promise<Project[]> {
  const query = `
    *[_type == "project"] | order(createdAt desc) {
      _id,
      title,
      slug,
      shortDescription,
      thumbnails[],
      techStack,
      categories[]->{
        _id,
        title,
        slug
      },
      liveDemo,
      github,
      createdAt
    }
  `;
  return await client.fetch(query);
}
