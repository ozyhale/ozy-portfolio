import ExperienceTimeline from "@/components/ExperienceTimeline"
import { experience } from "@/lib/portfolio"

export default function Experience() {
  if (experience.length === 0) return null

  return (
    <section id="experience" className="scroll-mt-24 px-6 py-20">
      <div className="container mx-auto">
        <h2 className="mb-12 text-5xl font-bold tracking-tight md:mb-16 md:text-7xl text-center">
          Career <span className="text-teal-300">Timeline</span>
        </h2>
        <ExperienceTimeline entries={experience} />
      </div>
    </section>
  )
}
