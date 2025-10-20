export interface Category {
  _id: string;
  title: string;
  slug: { current: string };
}

export interface Project {
  _id: string;
  title: string;
  slug?: { current: string };
  shortDescription: string;
  thumbnails: { asset: { _ref: string; _type: string } }[];
  techStack: string[];
  categories: Category[]; // ✅ multiple categories supported
  liveDemo?: string;
  github?: string;
  createdAt: string;
}
