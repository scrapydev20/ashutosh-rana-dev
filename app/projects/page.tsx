import type { Metadata } from 'next'
import ExternalLink from '@/components/ExternalLink'
import { projects, projectsIntro } from '@/data/projects'

export const metadata: Metadata = { title: 'Projects', description: projectsIntro }

export default function Projects() {
  return (
    <>
      <h1 className="sr-only">Projects</h1>
      <p className="mb-9 max-w-[62ch] text-[1.02rem] leading-[1.75] text-muted">{projectsIntro}</p>

      <ul className="flex flex-col">
        {projects.map((project) => (
          <li key={project.id} className="row py-5">
            <div className="mb-1.5 flex items-baseline justify-between gap-4">
              <h2 className="row-title text-[1.06rem] font-medium">
                {project.href ? (
                  <ExternalLink href={project.href} className="hover:underline hover:underline-offset-4">
                    {project.name}
                  </ExternalLink>
                ) : (
                  project.name
                )}
              </h2>
              {project.status && (
                <span className="shrink-0 font-mono text-[0.76rem] text-muted">{project.status}</span>
              )}
            </div>
            <p className="mb-3 text-[0.96rem] leading-[1.65] text-muted">{project.description}</p>
            {project.tags && project.tags.length > 0 && (
              <ul aria-label="Tags" className="flex flex-wrap gap-2 font-mono text-[0.72rem]">
                {project.tags.map((tag) => (
                  <li key={tag} className="rounded-md border border-border bg-surface px-2 py-0.5 text-muted">
                    {tag}
                  </li>
                ))}
              </ul>
            )}
          </li>
        ))}
      </ul>
    </>
  )
}
