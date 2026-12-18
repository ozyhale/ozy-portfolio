import { contactLinks } from "@/lib/portfolio"

export default function Contact() {
  return (
    <section id="contact" className="scroll-mt-24 px-6 py-20">
      <div className="container mx-auto">
        <h2 className="mb-8 text-3xl font-bold">Contact</h2>
        <ul className="flex flex-col gap-3">
          {contactLinks.map((link) => (
            <li key={link.href}>
              <a
                href={link.href}
                className="text-teal-300 hover:underline"
                {...(link.href.startsWith("mailto:")
                  ? {}
                  : { target: "_blank", rel: "noopener noreferrer" })}
              >
                {link.label}
              </a>
            </li>
          ))}
        </ul>
      </div>
    </section>
  )
}
