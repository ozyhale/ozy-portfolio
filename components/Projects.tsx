import LightboxImage from "@/components/LightboxImage"
import { earlierWork, featuredProjects, type Project } from "@/lib/portfolio"

function CaseStudy({ project }: { project: Project }) {
  return (
    <article className="flex flex-col rounded-lg border border-gray-700 bg-gray-800 p-5">
      {project.image ? (
        <LightboxImage
          src={project.image}
          alt={project.title}
          sizes="(min-width: 1024px) 33vw, (min-width: 768px) 50vw, 100vw"
          wrapperClassName="mb-4 h-40 w-full"
        />
      ) : null}
      <h3 className="text-xl font-semibold">{project.title}</h3>
      <p className="mt-1 text-sm text-gray-400">{project.years}</p>
      {project.problem ? (
        <p className="mt-4 text-gray-300">
          <span className="text-gray-400">Problem. </span>
          {project.problem}
        </p>
      ) : null}
      {project.role ? (
        <p className="mt-2 text-gray-300">
          <span className="text-gray-400">Role. </span>
          {project.role}
        </p>
      ) : null}
      {project.built ? <p className="mt-4 text-gray-300">{project.built}</p> : null}
      {project.result ? (
        <p className="mt-2 text-gray-300">
          <span className="text-gray-400">Result. </span>
          {project.result}
        </p>
      ) : null}
      {project.stack && project.stack.length > 0 ? (
        <p className="mt-4 text-sm text-teal-300">{project.stack.join(", ")}</p>
      ) : null}
      {project.href ? (
        <a
          href={project.href}
          target="_blank"
          rel="noopener noreferrer"
          className="mt-4 inline-block text-sm text-teal-300 hover:underline"
        >
          View project
        </a>
      ) : null}
      {project.footnote ? (
        <p className="mt-4 text-xs text-gray-500">{project.footnote}</p>
      ) : null}
    </article>
  )
}

export default function Projects() {
  return (
    <section id="projects" className="scroll-mt-24 px-6 py-20">
      <div className="container mx-auto">
        <h2 className="mb-8 text-3xl font-bold">Featured work</h2>
        <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
          {featuredProjects.map((project) => (
            <CaseStudy key={project.title} project={project} />
          ))}
        </div>

        <h2 className="mb-2 mt-16 text-3xl font-bold">Earlier work</h2>
        <ul className="divide-y divide-gray-800">
          {earlierWork.map((project) => (
            <li key={project.title} className="flex items-start gap-4 py-4">
              {project.image ? (
                <LightboxImage
                  src={project.image}
                  alt={project.title}
                  sizes="80px"
                  wrapperClassName="h-14 w-20 shrink-0"
                />
              ) : null}
              <div className="min-w-0 flex-1">
                <div className="flex flex-wrap items-baseline justify-between gap-x-4 gap-y-1">
                  {project.href ? (
                    <a
                      href={project.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="font-medium hover:text-teal-300"
                    >
                      {project.title}
                    </a>
                  ) : (
                    <p className="font-medium">{project.title}</p>
                  )}
                  <p className="text-sm text-gray-400">
                    {project.years}
                    {project.archived ? " · Archived" : ""}
                  </p>
                </div>
                {project.built ? (
                  <p className="mt-1 text-sm text-gray-400">{project.built}</p>
                ) : null}
              </div>
            </li>
          ))}
        </ul>
      </div>
    </section>
  )
}
