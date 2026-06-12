import { notFound } from "next/navigation";
import Link from "next/link";
import { projects, toSlug } from "../../data/projects";
import ProjectCarousel from "./ProjectCarousel";

export async function generateStaticParams() {
  return projects.map((p) => ({ slug: toSlug(p.title) }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const project = projects.find((p) => toSlug(p.title) === slug);
  return {
    title: project ? `${project.title} — Sydney Tsay` : "Sydney Tsay",
  };
}

export default async function ProjectPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const project = projects.find((p) => toSlug(p.title) === slug);
  if (!project) notFound();

  return (
    <div className="min-h-screen bg-[#f8f7f4]">
      <header className="fixed top-0 left-0 right-0 h-[60px] flex items-center justify-between px-8 md:px-16 z-40 bg-[#f8f7f4] border-b border-neutral-200">
        <Link
          href="/#work"
          className="text-[10px] tracking-[0.2em] uppercase text-neutral-500 hover:text-neutral-900 transition-colors duration-200 font-light"
        >
          ← Highlighted Works
        </Link>
        <p className="text-[10px] tracking-[0.2em] uppercase text-neutral-500 font-light">
          {project.year}
        </p>
      </header>

      <main className="pt-[60px]">
        <ProjectCarousel images={project.images} />

        <div className="px-8 md:px-16 py-16 max-w-3xl">
          <p className="text-[9px] tracking-[0.32em] uppercase text-neutral-500 font-light mb-3">
            {project.category}
          </p>
          <h1
            className="font-light tracking-tight text-neutral-900 mb-10"
            style={{ fontSize: "clamp(1.8rem, 4vw, 3rem)" }}
          >
            {project.title}
          </h1>
          <div className="space-y-5 text-[14px] font-normal leading-[1.85] text-neutral-700 max-w-[560px]">
            {project.description.split("\n\n").map((para, i) => (
              <p key={i}>{para}</p>
            ))}
          </div>
        </div>
      </main>
    </div>
  );
}
