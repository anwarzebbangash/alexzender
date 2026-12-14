import type { Metadata } from "next";
import Link from "next/link";
import { Sparkles, Code2, Users, Target } from "lucide-react";

export const metadata: Metadata = {
  title: "About",
  description:
    "About AlexxTech — practical tutorials on AI tools, web development, JavaScript, Next.js, Node.js and SaaS for beginners and intermediate developers.",
};

const values = [
  {
    icon: Sparkles,
    title: "Practical Tutorials",
    description:
      "Every article focuses on real, actionable knowledge you can apply immediately.",
  },
  {
    icon: Code2,
    title: "Modern Tech Stack",
    description:
      "We cover the tools and frameworks developers actually use in production today.",
  },
  {
    icon: Users,
    title: "Beginner Friendly",
    description:
      "Complex topics explained clearly, without unnecessary jargon.",
  },
  {
    icon: Target,
    title: "Focused Content",
    description:
      "No fluff — just AI, web development, JavaScript, Next.js, Node.js and SaaS.",
  },
];

export default function AboutPage() {
  return (
    <main className="mx-auto max-w-4xl px-4 py-10 sm:px-6">
      <div className="mb-12 text-center">
        <h1 className="text-3xl font-bold tracking-tight text-gray-900 sm:text-4xl dark:text-white">
          About AlexxTech
        </h1>
        <p className="mt-4 text-lg text-gray-600 dark:text-gray-400">
          Practical tutorials on AI tools, web development, JavaScript,
          Next.js, Node.js and SaaS — written for beginners and intermediate
          developers.
        </p>
      </div>

      <div className="mb-16 space-y-4 text-gray-700 dark:text-gray-300">
        <p>
          AlexxTech helps beginners and intermediate developers learn modern
          software development through practical, step-by-step tutorials.
        </p>
        <p>
          We write about AI tools, JavaScript, Next.js, Node.js, and building
          real web applications and SaaS products. Every tutorial focuses on
          clear explanations, working code, and the common errors you may face
          — and how to fix them.
        </p>
        <p>
          Our goal is simple: help you build real projects with confidence, one
          tutorial at a time.
        </p>
        <p>
          Have a question or a topic request?{" "}
          <Link
            href="/contact"
            className="font-medium text-blue-600 hover:underline dark:text-blue-400"
          >
            Contact us through our Contact page
          </Link>
          .
        </p>
      </div>

      <div className="grid grid-cols-1 gap-6 sm:grid-cols-2">
        {values.map((value) => (
          <div
            key={value.title}
            className="flex gap-4 rounded-xl border border-gray-200 p-6 dark:border-gray-800"
          >
            <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-lg bg-blue-50 text-blue-600 dark:bg-blue-950 dark:text-blue-400">
              <value.icon className="h-5 w-5" />
            </div>
            <div>
              <h3 className="font-semibold text-gray-900 dark:text-white">
                {value.title}
              </h3>
              <p className="mt-1 text-sm text-gray-600 dark:text-gray-400">
                {value.description}
              </p>
            </div>
          </div>
        ))}
      </div>
    </main>
  );
}
