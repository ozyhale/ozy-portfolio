import type { Metadata } from "next"
import Header from "@/components/Header"
import Introduction from "@/components/Introduction"
import About from "@/components/About"
import Experience from "@/components/Experience"
import Projects from "@/components/Projects"
import Skills from "@/components/Skills"
import Contact from "@/components/Contact"

export const metadata: Metadata = {
  title: "Ozy Hale Manipis | Senior PHP / WordPress Developer",
  description:
    "Ozy Hale Manipis builds production PHP systems that last, including WordPress applications and CRM customizations.",
}

export default function Home() {
  return (
    <main className="min-h-screen bg-gray-900 text-white">
      <Header />
      <Introduction />
      <About />
      <Experience />
      <Projects />
      <Skills />
      <Contact />
    </main>
  )
}
