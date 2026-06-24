import { profile } from "../data";
import { Check, Document, GitHub, Mail, MapPin } from "./icons";

export default function ProfileHeader() {
  return (
    <section className="card overflow-hidden animate-rise">
      {/* Cover banner */}
      <div className="relative h-32 bg-gradient-to-r from-brand to-brand-hover sm:h-44">
        <div
          aria-hidden
          className="absolute inset-0 opacity-20"
          style={{
            backgroundImage:
              "radial-gradient(circle at 20% 30%, white 1px, transparent 1.5px)",
            backgroundSize: "22px 22px",
          }}
        />
      </div>

      <div className="px-5 pb-5 sm:px-6">
        {/* Avatar overlapping the banner */}
        <div className="-mt-12 flex items-end justify-between sm:-mt-16">
          <div className="relative">
            <div className="flex h-24 w-24 items-center justify-center rounded-full bg-brand-hover text-3xl font-bold text-white ring-4 ring-card sm:h-32 sm:w-32 sm:text-4xl">
              {profile.initials}
            </div>
            {/* Open-to-work ring badge */}
            <span className="absolute -bottom-1 left-1/2 -translate-x-1/2 whitespace-nowrap rounded-full bg-success px-2.5 py-0.5 text-[11px] font-semibold text-white ring-2 ring-card">
              {profile.availability}
            </span>
          </div>

          <div className="hidden gap-2 sm:flex">
            <a
              href={profile.links.github}
              target="_blank"
              rel="noreferrer"
              aria-label="GitHub"
              className="flex h-10 w-10 items-center justify-center rounded-full border border-hairline text-ink-soft transition-colors hover:border-brand hover:bg-brand-soft hover:text-brand"
            >
              <GitHub className="h-5 w-5" />
            </a>
          </div>
        </div>

        {/* Name + headline */}
        <div className="mt-4">
          <div className="flex flex-wrap items-center gap-2">
            <h1 className="text-2xl font-bold tracking-tight text-ink sm:text-3xl">
              {profile.name}
            </h1>
            <span className="text-sm text-ink-faint">{profile.pronouns}</span>
            <span className="inline-flex items-center gap-1 rounded-full bg-brand-soft px-2 py-0.5 text-xs font-semibold text-brand">
              <Check className="h-3 w-3" /> Verified
            </span>
          </div>
          <p className="mt-1 max-w-2xl text-[15px] text-ink">{profile.headline}</p>

          <div className="mt-2 flex flex-wrap items-center gap-x-2 gap-y-1 text-sm text-ink-faint">
            <span className="inline-flex items-center gap-1">
              <MapPin className="h-4 w-4" />
              {profile.location}
            </span>
            <span aria-hidden>·</span>
            <a
              href={profile.links.github}
              target="_blank"
              rel="noreferrer"
              className="font-semibold text-brand hover:underline"
            >
              @{profile.githubUser}
            </a>
          </div>

          <p className="mt-1 text-sm font-semibold text-brand">
            {profile.repoCount} on GitHub
          </p>
        </div>

        {/* Action buttons */}
        <div className="mt-4 flex flex-wrap gap-2">
          <a
            href={`mailto:${profile.email}`}
            className="inline-flex items-center gap-1.5 rounded-full bg-brand px-4 py-1.5 text-sm font-semibold text-white transition-colors hover:bg-brand-hover"
          >
            <Mail className="h-4 w-4" /> Message
          </a>
          <a
            href={profile.links.resume}
            className="inline-flex items-center gap-1.5 rounded-full border border-brand px-4 py-1.5 text-sm font-semibold text-brand transition-colors hover:bg-brand-soft"
          >
            <Document className="h-4 w-4" /> Resume
          </a>
          <a
            href={profile.links.github}
            target="_blank"
            rel="noreferrer"
            className="inline-flex items-center gap-1.5 rounded-full border border-hairline px-4 py-1.5 text-sm font-semibold text-ink-soft transition-colors hover:border-ink-soft hover:bg-brand-soft/40 sm:hidden"
          >
            <GitHub className="h-4 w-4" /> GitHub
          </a>
        </div>
      </div>
    </section>
  );
}
