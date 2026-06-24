import { profile, sidebarLanguages } from "../data";
import { Mail, GitHub } from "./icons";

export default function Sidebar() {
  return (
    <aside className="flex flex-col gap-4">
      {/* Profile language / quick facts */}
      <section className="card p-5">
        <h2 className="text-base font-semibold text-ink">Profile summary</h2>
        <p className="mt-2 text-sm leading-relaxed text-ink-soft">
          {profile.summary}
        </p>
      </section>

      {/* Contact info */}
      <section className="card p-5">
        <h2 className="text-base font-semibold text-ink">Contact</h2>
        <ul className="mt-3 space-y-3 text-sm">
          <li>
            <a
              href={`mailto:${profile.email}`}
              className="flex items-center gap-2 text-ink-soft transition-colors hover:text-brand"
            >
              <Mail className="h-4 w-4 text-brand" />
              {profile.email}
            </a>
          </li>
          <li>
            <a
              href={profile.links.github}
              target="_blank"
              rel="noreferrer"
              className="flex items-center gap-2 text-ink-soft transition-colors hover:text-brand"
            >
              <GitHub className="h-4 w-4 text-brand" />
              github.com/{profile.githubUser}
            </a>
          </li>
        </ul>
      </section>

      {/* Languages */}
      <section className="card p-5">
        <h2 className="text-base font-semibold text-ink">Languages</h2>
        <ul className="mt-3 space-y-3">
          {sidebarLanguages.map((l) => (
            <li key={l.label}>
              <p className="text-sm font-semibold text-ink">{l.label}</p>
              <p className="text-xs text-ink-faint">{l.level}</p>
            </li>
          ))}
        </ul>
      </section>
    </aside>
  );
}
