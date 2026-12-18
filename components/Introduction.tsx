import Link from "next/link"
import CodeCard from "@/components/CodeCard"
import { profile } from "@/lib/portfolio"

export default function Introduction() {
  return (
    <section id="home" className="scroll-mt-24 px-6 pb-20 pt-28 md:flex md:min-h-screen md:items-center">
      <div className="container mx-auto grid items-center gap-12 md:grid-cols-2">
        <div>
          <p className="mb-4 text-xs font-medium tracking-[0.18em] text-teal-300">
            {"// "}
            {profile.role.toUpperCase()}
          </p>
          <h1 className="text-4xl font-bold leading-[1.05] tracking-tight sm:text-5xl lg:text-7xl">
            {profile.headline.map((line, index) => (
              <span
                key={line}
                className={index === 2 ? "block text-teal-300" : "block"}
              >
                {line}
              </span>
            ))}
          </h1>
          <p className="mt-6 max-w-md text-gray-300">{profile.summary}</p>
          <div className="mt-8 flex flex-wrap gap-3">
            <Link
              href="#projects"
              className="rounded-lg bg-teal-300 px-5 py-2.5 text-sm font-medium text-gray-950 transition-colors hover:bg-teal-200"
            >
              View work
            </Link>
            <Link
              href="/contact"
              className="rounded-lg border border-gray-600 px-5 py-2.5 text-sm font-medium transition-colors hover:border-teal-300 hover:text-teal-300"
            >
              Get in touch
            </Link>
          </div>
        </div>
        <CodeCard />
      </div>
    </section>
  )
}
