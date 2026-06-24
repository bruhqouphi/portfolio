import type { ReactNode } from "react";
import {
  about,
  education,
  experience,
  featured,
  skills,
  type Job,
  type Project,
  type School,
} from "../data";
import { External, Pencil, Plus } from "./icons";

/* Shared LinkedIn-style card with a titled header. */
function Card({
  id,
  title,
  action,
  children,
}: {
  id?: string;
  title: string;
  action?: "edit" | "add";
  children: ReactNode;
}) {
  return (
    <section id={id} className="card scroll-mt-20 p-5 sm:p-6">
      <div className="mb-3 flex items-center justify-between">
        <h2 className="text-xl font-semibold text-ink">{title}</h2>
        <button
          type="button"
          aria-label={action === "add" ? "Add" : "Edit"}
          className="flex h-8 w-8 items-center justify-center rounded-full text-ink-soft transition-colors hover:bg-brand-soft"
        >
          {action === "add" ? (
            <Plus className="h-5 w-5" />
          ) : (
            <Pencil className="h-5 w-5" />
          )}
        </button>
      </div>
      {children}
    </section>
  );
}

/* Square "logo" block built from initials. */
function Logo({ text }: { text: string }) {
  return (
    <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-md bg-brand-soft text-sm font-bold text-brand">
      {text}
    </div>
  );
}

export function About() {
  return (
    <Card id="about" title="About">
      <p className="text-[15px] leading-relaxed text-ink">{about}</p>
    </Card>
  );
}

function ProjectCard({ p }: { p: Project }) {
  return (
    <article className="overflow-hidden rounded-lg border border-hairline">
      <div className="flex h-24 items-center justify-center bg-gradient-to-br from-brand-soft to-canvas">
        <span className="text-lg font-bold text-brand/70">{p.name}</span>
      </div>
      <div className="p-4">
        <div className="flex items-start justify-between gap-2">
          <h3 className="font-semibold text-ink">{p.name}</h3>
          {p.link && (
            <a
              href={p.link}
              aria-label={`Open ${p.name}`}
              className="text-ink-soft transition-colors hover:text-brand"
            >
              <External className="h-4 w-4" />
            </a>
          )}
        </div>
        <p className="text-xs font-medium text-ink-faint">
          {p.role} · {p.period}
        </p>
        <p className="mt-2 text-sm leading-relaxed text-ink-soft">
          {p.description}
        </p>
        <ul className="mt-3 flex flex-wrap gap-1.5">
          {p.tags.map((t) => (
            <li
              key={t}
              className="rounded-full bg-brand-soft px-2.5 py-0.5 text-xs font-medium text-brand"
            >
              {t}
            </li>
          ))}
        </ul>
      </div>
    </article>
  );
}

export function Featured() {
  return (
    <Card id="featured" title="Featured" action="add">
      <div className="grid gap-4 sm:grid-cols-2">
        {featured.map((p) => (
          <ProjectCard key={p.name} p={p} />
        ))}
      </div>
    </Card>
  );
}

function ExperienceItem({ job, last }: { job: Job; last: boolean }) {
  return (
    <li className="flex gap-3">
      <div className="flex flex-col items-center">
        <Logo text={job.logo} />
        {!last && <span className="mt-1 w-px flex-1 bg-hairline" />}
      </div>
      <div className={last ? "" : "pb-5"}>
        <h3 className="font-semibold text-ink">{job.role}</h3>
        <p className="text-sm text-ink">{job.company}</p>
        <p className="text-xs text-ink-faint">{job.period}</p>
        <p className="text-xs text-ink-faint">{job.location}</p>
        <ul className="mt-2 space-y-1">
          {job.bullets.map((b) => (
            <li
              key={b}
              className="relative pl-4 text-sm leading-relaxed text-ink-soft before:absolute before:left-0 before:top-2 before:h-1 before:w-1 before:rounded-full before:bg-ink-faint"
            >
              {b}
            </li>
          ))}
        </ul>
      </div>
    </li>
  );
}

export function Experience() {
  return (
    <Card id="experience" title="Experience" action="add">
      <ul>
        {experience.map((job, i) => (
          <ExperienceItem
            key={job.company}
            job={job}
            last={i === experience.length - 1}
          />
        ))}
      </ul>
    </Card>
  );
}

function EducationItem({ school, last }: { school: School; last: boolean }) {
  return (
    <li className={`flex gap-3 ${last ? "" : "border-b border-hairline pb-4"}`}>
      <Logo text={school.logo} />
      <div>
        <h3 className="font-semibold text-ink">{school.school}</h3>
        <p className="text-sm text-ink-soft">{school.degree}</p>
        <p className="text-xs text-ink-faint">{school.period}</p>
      </div>
    </li>
  );
}

export function Education() {
  return (
    <Card id="education" title="Education" action="add">
      <ul className="space-y-4">
        {education.map((s, i) => (
          <EducationItem
            key={s.school}
            school={s}
            last={i === education.length - 1}
          />
        ))}
      </ul>
    </Card>
  );
}

export function Skills() {
  return (
    <Card id="skills" title="Skills" action="add">
      <ul className="flex flex-wrap gap-2">
        {skills.map((s) => (
          <li
            key={s}
            className="rounded-full border border-hairline bg-canvas px-3 py-1.5 text-sm font-medium text-ink transition-colors hover:border-brand hover:bg-brand-soft hover:text-brand"
          >
            {s}
          </li>
        ))}
      </ul>
    </Card>
  );
}
