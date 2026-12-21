import Image from "next/image"
import { profile } from "@/lib/portfolio"

export default function About() {
  return (
    <section id="about" className="scroll-mt-24 px-6 py-20">
      <div className="container mx-auto">
        <h2 className="mb-8 text-6xl font-bold">More than just writing <span className="text-teal-300">code</span>.</h2>
        <div className="grid items-center gap-10 md:grid-cols-[minmax(0,22rem)_1fr] lg:gap-14">
          <div className="relative mx-auto aspect-[1024/819] w-full max-w-md overflow-hidden rounded-lg border border-gray-700 bg-gray-800 md:mx-0 md:max-w-none">
            <Image
              src={profile.portrait}
              alt={`${profile.name} portrait`}
              fill
              sizes="(min-width: 768px) 22rem, 100vw"
              className="object-cover"
            />
          </div>
          <div>
            <p className="mb-4 text-xs font-medium tracking-[0.18em] text-teal-300">
              {"// "}
              {profile.role.toUpperCase()}
            </p>
            <div className="space-y-4 text-gray-300">
              {profile.about.map((paragraph) => (
                <p key={paragraph}>{paragraph}</p>
              ))}
            </div>
            <ul className="mt-8 flex flex-wrap items-center gap-2">
              {profile.aboutBadges.map((badge) => (
                <li
                  key={badge}
                  className="rounded-full border border-teal-300/40 bg-teal-300/10 px-2 py-1.5 text-xs font-medium text-teal-200"
                >
                  {badge}
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </section>
  )
}
