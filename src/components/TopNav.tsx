import { profile } from "../data";
import {
  Bell,
  Briefcase,
  Home,
  Message,
  Network,
  Search,
} from "./icons";

const NAV = [
  { label: "Home", href: "#top", Icon: Home },
  { label: "Projects", href: "#featured", Icon: Briefcase },
  { label: "Network", href: "#experience", Icon: Network },
  { label: "Messaging", href: `mailto:${profile.email}`, Icon: Message },
  { label: "Notifications", href: "#about", Icon: Bell },
];

/** LinkedIn-style sticky global navigation bar. */
export default function TopNav() {
  return (
    <header className="sticky top-0 z-50 border-b border-hairline bg-card/95 backdrop-blur">
      <div className="mx-auto flex h-13 max-w-[1128px] items-center gap-3 px-4 py-2">
        {/* Logo mark (LinkedIn-style rounded square) */}
        <a
          href="#top"
          className="flex h-8 w-8 shrink-0 items-center justify-center rounded bg-brand font-bold text-white"
          aria-label="Home"
        >
          in
        </a>

        {/* Search */}
        <div className="hidden items-center gap-2 rounded bg-brand-soft/70 px-3 py-1.5 sm:flex">
          <Search className="h-4 w-4 text-ink-soft" />
          <input
            placeholder="Search"
            className="w-40 bg-transparent text-sm text-ink placeholder:text-ink-soft focus:outline-none md:w-56"
          />
        </div>

        {/* Nav items */}
        <nav className="ml-auto flex items-center">
          {NAV.map(({ label, href, Icon }) => (
            <a
              key={label}
              href={href}
              className="group flex w-14 flex-col items-center gap-0.5 px-1 py-1 text-ink-soft transition-colors hover:text-ink sm:w-16"
            >
              <Icon className="h-5 w-5" />
              <span className="hidden text-[11px] leading-none lg:block">
                {label}
              </span>
            </a>
          ))}
        </nav>

        {/* Avatar */}
        <a
          href="#top"
          className="ml-1 flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-brand text-xs font-semibold text-white"
          aria-label="Profile"
        >
          {profile.initials}
        </a>
      </div>
    </header>
  );
}
