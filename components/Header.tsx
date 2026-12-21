"use client"

import Link from "next/link"
import { usePathname } from "next/navigation"
import { useEffect, useId, useState } from "react"
import { Menu, X } from "lucide-react"
import { experience, profile } from "@/lib/portfolio"

const sectionLinks = [
  { href: "#home", label: "Home" },
  { href: "#about", label: "About" },
  { href: "#projects", label: "Work" },
  { href: "#skills", label: "Skills" },
  { href: "/contact", label: "Contact" },
]

function toHref(href: string, pathname: string) {
  if (href.startsWith("#")) {
    return pathname === "/" ? href : `/${href}`
  }
  return href
}

export default function Header() {
  const pathname = usePathname()
  const menuId = useId()
  const [open, setOpen] = useState(false)
  const links =
    experience.length > 0
      ? [
          sectionLinks[0],
          sectionLinks[1],
          { href: "#experience", label: "Experience" },
          ...sectionLinks.slice(2),
        ]
      : sectionLinks

  useEffect(() => {
    setOpen(false)
  }, [pathname])

  useEffect(() => {
    if (!open) return

    function onKeyDown(event: KeyboardEvent) {
      if (event.key === "Escape") setOpen(false)
    }

    window.addEventListener("keydown", onKeyDown)
    return () => window.removeEventListener("keydown", onKeyDown)
  }, [open])

  function closeMenu() {
    setOpen(false)
  }

  return (
    <header className="fixed top-0 left-0 right-0 z-50 border-b border-gray-800 bg-gray-900/90 backdrop-blur-sm">
      <nav className="container mx-auto flex items-center justify-between gap-x-6 px-6 py-4">
        <Link
          href={toHref("#home", pathname)}
          className="text-xl font-semibold tracking-tight text-teal-300"
          onClick={closeMenu}
        >
          {profile.wordmark}
        </Link>
        <ul className="hidden items-center gap-x-6 text-sm md:flex">
          {links.map((link) => (
            <li key={link.href}>
              <Link href={toHref(link.href, pathname)} className="transition-colors hover:text-teal-300">
                {link.label}
              </Link>
            </li>
          ))}
          {profile.resumeUrl ? (
            <li>
              <a
                href={profile.resumeUrl}
                className="transition-colors hover:text-teal-300"
                target="_blank"
              >
                Resume
              </a>
            </li>
          ) : null}
        </ul>
        <button
          type="button"
          className="inline-flex items-center justify-center rounded-md p-2 text-gray-200 transition-colors hover:text-teal-300 md:hidden"
          aria-expanded={open}
          aria-controls={menuId}
          aria-label={open ? "Close menu" : "Open menu"}
          onClick={() => setOpen((value) => !value)}
        >
          {open ? <X className="h-6 w-6" aria-hidden="true" /> : <Menu className="h-6 w-6" aria-hidden="true" />}
        </button>
      </nav>
      <div id={menuId} hidden={!open} className="border-t border-gray-800 bg-gray-900 md:hidden">
        <ul className="container mx-auto flex flex-col px-4 py-2 text-base">
          {links.map((link) => (
            <li key={link.href}>
              <Link
                href={toHref(link.href, pathname)}
                className="block rounded-md px-2 py-3 transition-colors hover:bg-gray-800 hover:text-teal-300"
                onClick={closeMenu}
              >
                {link.label}
              </Link>
            </li>
          ))}
          {profile.resumeUrl ? (
            <li>
              <a
                href={profile.resumeUrl}
                className="block rounded-md px-2 py-3 transition-colors hover:bg-gray-800 hover:text-teal-300"
                target="_blank"
                onClick={closeMenu}
              >
                Resume
              </a>
            </li>
          ) : null}
        </ul>
      </div>
    </header>
  )
}
