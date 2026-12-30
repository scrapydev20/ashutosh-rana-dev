import type { Metadata } from 'next'
import ExternalLink from '@/components/ExternalLink'
import {
  currentlyBuildingProjects,
  earlierProjects,
  projectsIntro,
  shippedProjects,
  type Project,
} from '@/data/projects'
import { profile, SITE_URL } from '@/data/siteData'

export const metadata: Metadata = {
  title: 'Projects',
  description: projectsIntro,
  alternates: { canonical: `${SITE_URL}/projects` },
  openGraph: {
    title: `Projects · ${profile.fullName}`,
    description: projectsIntro,
    url: `${SITE_URL}/projects`,
    type: 'website',
  },
}

function ProjectRow({ project }: { project: Project }) {
  return (
    <li className="row py-5">
      <div className="mb-1.5 flex flex-wrap items-baseline justify-between gap-2">
        <h3 className="row-title text-[1.06rem] font-semibold">
          {project.href ? (
            <ExternalLink href={project.href} className="hover:underline hover:underline-offset-4">
              {project.name}
            </ExternalLink>
          ) : (
            project.name
          )}
        </h3>
        {project.status && (
          <span className="shrink-0 font-mono text-[0.76rem] text-muted">{project.status}</span>
        )}
      </div>

      <p className="mb-3 text-[0.96rem] leading-[1.68] text-muted">{project.description}</p>

      <div className="flex flex-wrap items-center justify-between gap-3">
        {project.tags && project.tags.length > 0 && (
          <ul aria-label="Technologies and focus areas" className="flex flex-wrap gap-1.5 font-mono text-[0.72rem]">
            {project.tags.map((tag) => (
              <li key={tag} className="rounded border border-border bg-surface px-2 py-0.5 text-muted">
                {tag}
              </li>
            ))}
          </ul>
        )}

        {project.links && project.links.length > 0 && (
          <ul aria-label={`${project.name} links`} className="flex flex-wrap gap-4 font-mono text-[0.78rem]">
            {project.links.map((link) => (
              <li key={link.href}>
                <ExternalLink
                  href={link.href}
                  className="text-link underline underline-offset-4 transition-colors hover:text-accent"
                >
                  {link.label}
                </ExternalLink>
              </li>
            ))}
          </ul>
        )}
      </div>
    </li>
  )
}

function ProjectGroup({
  id,
  heading,
  items,
  spaced = false,
}: {
  id: string
  heading: string
  items: Project[]
  spaced?: boolean
}) {
  if (items.length === 0) return null

  return (
    <section
      aria-labelledby={id}
      className={spaced ? 'mt-12 border-t border-border pt-8' : undefined}
    >
      <h2 id={id} className="mb-2 font-mono text-[0.76rem] uppercase tracking-wider text-muted">
        {heading}
      </h2>
      <ul className="flex flex-col">
        {items.map((project) => (
          <ProjectRow key={project.id} project={project} />
        ))}
      </ul>
    </section>
  )
}

export default function Projects() {
  const groups = [
    { id: 'currently-building-heading', heading: 'Currently Building', items: currentlyBuildingProjects },
    { id: 'shipped-heading', heading: 'Shipped', items: shippedProjects },
    { id: 'earlier-projects-heading', heading: 'Earlier Projects', items: earlierProjects },
  ].filter((group) => group.items.length > 0)

  return (
    <>
      <h1 className="mb-3 text-[1.5rem] font-semibold tracking-tight">Projects</h1>
      <p className="mb-9 max-w-[64ch] text-[1rem] leading-[1.72] text-muted">{projectsIntro}</p>

      {groups.map((group, idx) => (
        <ProjectGroup
          key={group.id}
          id={group.id}
          heading={group.heading}
          items={group.items}
          spaced={idx > 0}
        />
      ))}
    </>
  )
}
