import FeaturedWork from "@/components/FeaturedWork"
import LightboxImage from "@/components/LightboxImage"
import { earlierWork } from "@/lib/portfolio"

export default function Projects() {
  return (
    <section id="projects" className="scroll-mt-24 px-6 py-20">
      <div className="container mx-auto">
        <h2 className="mb-8 text-5xl md:text-7xl font-bold text-center">Featured <span className="text-teal-300">Work</span></h2>
        <p className="mb-10 text-gray-300 text-center">A selection of projects I&apos;ve worked on. Some are live, some are not.</p>
        <FeaturedWork />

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
