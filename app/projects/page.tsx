import type { Metadata } from 'next'

// Hidden for now: this page is not linked from the nav, and search engines are
// asked not to index it or follow its links. To make it public, add a
// "Projects" link in app/layout.tsx and remove the `robots` entry below.
export const metadata: Metadata = {
  title: 'Projects',
  robots: { index: false, follow: false },
}

type Project = {
  name: string
  summary: string
  highlights: string[]
  stack: string[]
  status: string
  href?: string
}

// DRAFT copy: edit freely before this page goes live.
const projects: Project[] = [
  {
    name: 'Prayer list',
    summary:
      'A mobile-first web app for keeping a prayer list and actually coming back to it.',
    highlights: [
      'Quick capture, search and filters, with answered prayers kept as a record',
      'Sorts by what has gone longest without being prayed for',
      'Version 2 adds accounts and sync; the database rules and sync design are tested before any of it is built',
    ],
    stack: ['HTML', 'JavaScript', 'Supabase', 'Postgres', 'Vercel'],
    status: 'Prototype built; version 2 in design',
  },
  {
    name: 'Jellyfin History',
    summary:
      'A small service that keeps a permanent history of a Jellyfin media server, including titles and files that have since been removed.',
    highlights: [
      'Records every title, file and file change the library has ever had',
      'Runs as one container with one SQLite file, opens no ports and only makes outbound calls',
      'Tested against a mocked Jellyfin server in CI',
    ],
    stack: ['TypeScript', 'Node.js', 'SQLite', 'Drizzle', 'Docker'],
    status: 'Library sync done; play tracking next',
  },
  {
    name: 'Poop Log',
    summary:
      'A native Android app with exactly one job: log it with one tap.',
    highlights: [
      'Log from the app, a Home screen widget or a Quick Settings tile',
      'No internet permission; everything stays on the phone, with CSV export',
      'Plain Java built without Gradle or libraries, plus an offline web version for iPhone',
    ],
    stack: ['Java', 'Android', 'SQLite', 'JavaScript'],
    status: 'In daily use',
  },
  {
    name: 'This website',
    summary: 'My personal site and blog.',
    highlights: [
      'Blog posts are Markdown files with a small script to start a new one',
      'Static pages, deployed on every push',
    ],
    stack: ['Next.js', 'React', 'TypeScript', 'Tailwind CSS', 'Vercel'],
    status: 'Live',
    href: 'https://github.com/Erkin-George/website',
  },
]

export default function Projects() {
  return (
    <div className="space-y-10">
      <section>
        <h1 className="text-3xl font-bold tracking-tight mb-3">Projects</h1>
        <p className="text-lg text-slate-600 dark:text-slate-400">
          Things I build on the side, mostly small tools I use myself.
        </p>
      </section>

      <ul className="divide-y divide-slate-200 dark:divide-slate-800">
        {projects.map(project => (
          <li key={project.name} className="py-8 first:pt-0 space-y-3">
            <div className="flex justify-between items-baseline gap-4">
              <h2 className="text-xl font-semibold tracking-tight">
                {project.href ? (
                  <a
                    href={project.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="hover:text-blue-600 dark:hover:text-blue-400 transition-colors"
                  >
                    {project.name}
                  </a>
                ) : (
                  project.name
                )}
              </h2>
              <span className="shrink-0 text-sm text-slate-400 dark:text-slate-500">
                {project.status}
              </span>
            </div>
            <p className="text-slate-600 dark:text-slate-400">{project.summary}</p>
            <ul className="list-disc pl-5 space-y-1 text-sm text-slate-600 dark:text-slate-400">
              {project.highlights.map(item => (
                <li key={item}>{item}</li>
              ))}
            </ul>
            <ul className="flex flex-wrap gap-2 pt-1">
              {project.stack.map(tech => (
                <li
                  key={tech}
                  className="text-xs rounded-full border border-slate-200 dark:border-slate-800 px-2.5 py-0.5 text-slate-500 dark:text-slate-400"
                >
                  {tech}
                </li>
              ))}
            </ul>
          </li>
        ))}
      </ul>
    </div>
  )
}
