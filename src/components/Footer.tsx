import { profile } from "../data";

const LINKS = [
  "About",
  "Accessibility",
  "Privacy",
  "Careers",
  "Help",
];

export default function Footer() {
  return (
    <footer className="mx-auto max-w-[1128px] px-4 py-8 text-center text-xs text-ink-faint">
      <ul className="flex flex-wrap items-center justify-center gap-x-4 gap-y-2">
        {LINKS.map((l) => (
          <li key={l}>
            <a href="#top" className="transition-colors hover:text-brand hover:underline">
              {l}
            </a>
          </li>
        ))}
      </ul>
      <p className="mt-3">
        <span className="font-semibold text-ink-soft">{profile.name}</span> ·
        Portfolio © {new Date().getFullYear()}
      </p>
      <p className="mt-1">
        Built with React, Vite &amp; Tailwind — design inspired by LinkedIn.
      </p>
    </footer>
  );
}
