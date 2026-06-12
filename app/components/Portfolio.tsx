"use client";

import { useState } from "react";
import Link from "next/link";
import FadeIn from "./FadeIn";
import { projects, toSlug } from "../data/projects";
import type { Project } from "../data/projects";

function CursorPreview({
  project,
  visible,
  x,
  y,
}: {
  project: Project | null;
  visible: boolean;
  x: number;
  y: number;
}) {
  return (
    <div
      aria-hidden="true"
      className="pointer-events-none fixed z-30"
      style={{
        left: x + 24,
        top: y - 70,
        opacity: visible && project ? 1 : 0,
        transform: `scale(${visible && project ? 1 : 0.9}) rotate(-1.5deg)`,
        transition: "opacity 0.2s ease, transform 0.2s ease",
      }}
    >
      {project && (
        <img
          src={project.thumb}
          alt=""
          className="w-52 h-36 object-cover shadow-2xl"
        />
      )}
    </div>
  );
}

export default function Portfolio() {
  const [hovered, setHovered] = useState<number | null>(null);
  const [cursor, setCursor] = useState({ x: 0, y: 0 });

  const hoveredProject = projects.find((p) => p.id === hovered) ?? null;

  return (
    <>
      <CursorPreview
        project={hoveredProject}
        visible={hovered !== null}
        x={cursor.x}
        y={cursor.y}
      />

      <section
        id="work"
        onMouseMove={(e) => setCursor({ x: e.clientX, y: e.clientY })}
        className="px-8 md:px-16 py-24 md:py-32 border-t border-neutral-200"
        aria-labelledby="work-heading"
      >
        <FadeIn>
          <div className="flex items-end justify-between mb-0 max-w-4xl">
            <div>
              <p className="text-[9px] tracking-[0.32em] uppercase text-neutral-500 font-light mb-3">
                Selected Work
              </p>
              <h2
                id="work-heading"
                className="font-light tracking-tight text-neutral-900"
                style={{ fontSize: "clamp(1.8rem, 4vw, 3rem)" }}
              >
                Highlighted Works
              </h2>
            </div>
            <p className="text-[10px] tracking-[0.2em] uppercase text-neutral-500 font-light pb-1">
              {projects.length} works
            </p>
          </div>
        </FadeIn>

        <div className="max-w-4xl mt-12">
          {projects.map((project, index) => (
            <FadeIn key={project.id} delay={index * 100}>
              <Link
                href={`/work/${toSlug(project.title)}`}
                className="group w-full text-left py-6 flex items-center gap-6 border-t border-neutral-200 hover:border-neutral-900 transition-colors duration-300"
                onMouseEnter={() => setHovered(project.id)}
                onMouseLeave={() => setHovered(null)}
                aria-label={`${project.title} — ${project.category}`}
              >
                <span className="text-[10px] tracking-[0.2em] text-neutral-500 font-light w-8 shrink-0">
                  {String(index + 1).padStart(2, "0")}
                </span>
                <span
                  className="font-light tracking-tight text-neutral-900 flex-1 group-hover:translate-x-1 transition-transform duration-300"
                  style={{ fontSize: "clamp(1rem, 2.5vw, 1.4rem)" }}
                >
                  {project.title}
                </span>
                <span className="hidden sm:block text-[10px] tracking-[0.16em] uppercase text-neutral-500 font-light w-32 shrink-0">
                  {project.category}
                </span>
                <span className="text-[10px] tracking-[0.16em] text-neutral-500 font-light w-10 shrink-0 text-right">
                  {project.year}
                </span>
                <span className="text-neutral-400 text-sm shrink-0 group-hover:translate-x-0.5 transition-transform duration-300">
                  →
                </span>
              </Link>
              {index === projects.length - 1 && (
                <div className="border-t border-neutral-200" />
              )}
            </FadeIn>
          ))}
        </div>
      </section>
    </>
  );
}
