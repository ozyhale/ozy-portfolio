import { skillGroups } from "@/lib/portfolio"

export default function Skills() {
  return (
    <section id="skills" className="scroll-mt-24 px-6 py-20">
      <div className="container mx-auto">
        <h2 className="mb-8 text-3xl font-bold">Skills</h2>
        <div className="grid grid-cols-1 gap-6 md:grid-cols-3">
          {skillGroups.map((group) => (
            <article key={group.name} className="rounded-lg border border-gray-700 bg-gray-800 p-5">
              <h3 className="text-xl font-semibold">{group.name}</h3>
              <p className="mt-3 text-gray-200">{group.tools.join(", ")}</p>
              <p className="mt-3 text-sm text-gray-400">{group.proof}</p>
            </article>
          ))}
        </div>
      </div>
    </section>
  )
}
