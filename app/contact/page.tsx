import type { Metadata } from "next"
import Header from "@/components/Header"
import { contactLinks, profile } from "@/lib/portfolio"

export const metadata: Metadata = {
  title: "Contact | Ozy Hale Manipis",
  description:
    "Get in touch with Ozy Hale Manipis, a senior PHP and WordPress developer.",
}

export default function ContactPage() {
  return (
    <main className="min-h-screen bg-gray-900 text-white">
      <Header />
      <section className="px-6 pb-20 pt-28 md:flex md:min-h-screen md:items-center">
        <div className="container mx-auto max-w-3xl">
          <p className="mb-4 text-xs font-medium tracking-[0.18em] text-teal-300">
            {"// CONTACT"}
          </p>
          <h1 className="text-4xl font-bold leading-[1.05] tracking-tight sm:text-5xl lg:text-7xl">
            Get in touch
          </h1>
          <p className="mt-6 max-w-md text-gray-300">
            {profile.availability}. Email is the fastest way to reach me. GitHub and LinkedIn are here too.
          </p>
          <ul className="mt-10 flex flex-col gap-4">
            {contactLinks.map((link) => (
              <li key={link.href}>
                <a
                  href={link.href}
                  className="block rounded-lg border border-gray-700 bg-gray-800 p-5 transition-colors hover:border-teal-300"
                  {...(link.href.startsWith("mailto:")
                    ? {}
                    : { target: "_blank", rel: "noopener noreferrer" })}
                >
                  <span className="block text-sm text-gray-400">{link.name}</span>
                  <span className="mt-1 block text-teal-300">{link.label}</span>
                </a>
              </li>
            ))}
          </ul>
        </div>
      </section>
    </main>
  )
}
