import type { Metadata } from 'next'
import Link from 'next/link'
import ExternalLink from '@/components/ExternalLink'
import PostList from '@/components/PostList'
import TopicLinks from '@/components/TopicLinks'
import { projects } from '@/data/projects'
import { profile, SITE_URL } from '@/data/siteData'
import { CORE_TOPICS } from '@/data/topics'
import { getAllWriting } from '@/lib/posts'

export const metadata: Metadata = {
  alternates: { canonical: SITE_URL },
}

export default function Home() {
  const writing = getAllWriting()

  return (
    <>
      <h1 className="sr-only">{profile.fullName}</h1>

      <p className="mb-9 max-w-[64ch] text-[1.02rem] leading-[1.75] text-muted">{profile.tagline}</p>

      <nav aria-label="Filter by topic" className="mb-7">
        <TopicLinks topics={CORE_TOPICS} allActive />
      </nav>

      <section aria-labelledby="writing-heading">
        <h2 id="writing-heading" className="sr-only">
          Writing
        </h2>
        <PostList posts={writing} showKind />
      </section>

      <section aria-labelledby="projects-heading" className="mt-14 border-t border-border pt-9">
        <div className="mb-3 flex items-baseline justify-between gap-4">
          <h2 id="projects-heading" className="font-mono text-[0.76rem] uppercase tracking-wider text-muted">
            Projects
          </h2>
          <Link
            href="/projects"
            className="font-mono text-[0.76rem] text-link underline underline-offset-4 transition-colors hover:text-accent"
          >
            All details
          </Link>
        </div>

        <ul className="flex flex-col">
          {projects.map((project) => (
            <li key={project.id} className="row py-4">
              <div className="flex flex-wrap items-baseline justify-between gap-2">
                <h3 className="row-title text-[1rem] font-medium">
                  {project.href ? (
                    <ExternalLink href={project.href} className="hover:underline hover:underline-offset-4">
                      {project.name}
                    </ExternalLink>
                  ) : (
                    project.name
                  )}
                </h3>
                {project.status && (
                  <span className="font-mono text-[0.74rem] text-muted">{project.status}</span>
                )}
              </div>
              <p className="mt-1 text-[0.93rem] leading-[1.62] text-muted">{project.description}</p>
            </li>
          ))}
        </ul>
      </section>
    </>
  )
}
