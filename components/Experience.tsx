import { experience } from "@/lib/portfolio"

export default function Experience() {
  if (experience.length === 0) return null

  return (
    <section id="experience" className="scroll-mt-24 px-6 py-20">
      <div className="container mx-auto">
        <h2 className="mb-8 text-3xl font-bold">Experience</h2>
        <ol className="flex flex-col gap-6">
          {experience.map((job) => (
            <li key={`${job.company}-${job.dates}`} className="rounded-lg border border-gray-700 bg-gray-800 p-5">
              <h3 className="text-xl font-semibold">{job.title}</h3>
              <p className="mt-1 text-gray-300">{job.company}</p>
              <p className="mt-1 text-sm text-gray-400">{job.dates}</p>
              <ul className="mt-4 list-disc space-y-2 pl-5 text-gray-300">
                {job.bullets.map((bullet) => (
                  <li key={bullet}>{bullet}</li>
                ))}
              </ul>
            </li>
          ))}
        </ol>
      </div>
    </section>
  )
}
