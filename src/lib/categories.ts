// Category values stored in the database are slugs (e.g. "ai-ml").
// This maps them to the proper names and descriptions shown to readers.
export const CATEGORY_INFO: Record<
  string,
  { name: string; description: string }
> = {
  "ai-ml": {
    name: "AI & ML",
    description:
      "Practical tutorials on AI tools, APIs, and machine learning for developers.",
  },
  frontend: {
    name: "Frontend",
    description:
      "Tutorials on React, Next.js, JavaScript, and modern user interfaces.",
  },
  backend: {
    name: "Backend",
    description:
      "Tutorials on Node.js, APIs, databases, and server-side development.",
  },
  devops: {
    name: "DevOps",
    description: "Tutorials on deployment, CI/CD, and cloud infrastructure.",
  },
  database: {
    name: "Database",
    description: "Tutorials on SQL, NoSQL, and database design.",
  },
  other: {
    name: "Other Tech",
    description: "More technology tutorials and guides.",
  },
};

export function categoryName(slug: string): string {
  return (
    CATEGORY_INFO[slug.toLowerCase()]?.name ??
    slug.replace(/-/g, " ").replace(/\b\w/g, (c) => c.toUpperCase())
  );
}

export function categoryDescription(slug: string): string {
  return CATEGORY_INFO[slug.toLowerCase()]?.description ?? "";
}
