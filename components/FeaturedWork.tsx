"use client"

import { ArrowUpRight } from "lucide-react"
import { useEffect, useRef, useState } from "react"
import LightboxImage from "@/components/LightboxImage"
import { featuredProjects, type Project } from "@/lib/portfolio"
import { cn } from "@/lib/utils"

function usePrefersReducedMotion() {
  const [reduced, setReduced] = useState(false)

  useEffect(() => {
    const media = window.matchMedia("(prefers-reduced-motion: reduce)")
    const update = () => setReduced(media.matches)
    update()
    media.addEventListener("change", update)
    return () => media.removeEventListener("change", update)
  }, [])

  return reduced
}

function CaseStudy({
  project,
  revealed,
  motionEnabled,
  delayMs,
  itemRef,
}: {
  project: Project
  revealed: boolean
  motionEnabled: boolean
  delayMs: number
  itemRef: (node: HTMLElement | null) => void
}) {
  const [lightboxOpen, setLightboxOpen] = useState(false)

  return (
    <article
      ref={itemRef}
      style={
        motionEnabled && !revealed ? { transitionDelay: `${delayMs}ms` } : undefined
      }
      className={cn(
        "group flex flex-col rounded-lg border border-gray-700 bg-gray-800 p-5",
        "transition-[border-color] duration-200",
        "focus-within:border-teal-300",
        "[@media(hover:hover)_and_(pointer:fine)]:hover:border-teal-300",
        motionEnabled && "transition-[border-color,opacity,transform] duration-500 ease-out",
        motionEnabled && !revealed && "translate-y-3 opacity-0",
      )}
    >
      {project.image ? (
        <LightboxImage
          src={project.image}
          alt={project.title}
          sizes="(min-width: 768px) 50vw, 100vw"
          wrapperClassName="mb-4 h-48 w-full md:h-56"
          showHoverHint
          open={lightboxOpen}
          onOpenChange={setLightboxOpen}
        />
      ) : null}
      <h3 className="text-xl font-semibold">{project.title}</h3>
      <p className="mt-1 text-sm text-gray-400">{project.years}</p>
      {project.problem ? (
        <p className="mt-4 text-gray-300">
          <span className="text-gray-400">Problem. </span>
          {project.problem}
        </p>
      ) : null}
      {project.role ? (
        <p className="mt-2 text-gray-300">
          <span className="text-gray-400">Role. </span>
          {project.role}
        </p>
      ) : null}
      {project.built ? <p className="mt-4 text-gray-300">{project.built}</p> : null}
      {project.result ? (
        <p className="mt-2 text-gray-300">
          <span className="text-gray-400">Result. </span>
          {project.result}
        </p>
      ) : null}
      {project.stack && project.stack.length > 0 ? (
        <ul className="mt-4 flex flex-wrap gap-2">
          {project.stack.map((tech) => (
            <li
              key={tech}
              className={cn(
                "rounded-full border border-gray-600 px-2 py-0.5 text-xs text-gray-400",
                "transition-colors duration-200",
                "[@media(hover:hover)_and_(pointer:fine)]:group-hover:border-teal-300/50 [@media(hover:hover)_and_(pointer:fine)]:group-hover:text-teal-200",
              )}
            >
              {tech}
            </li>
          ))}
        </ul>
      ) : null}
      {project.href ? (
        <a
          href={project.href}
          target="_blank"
          rel="noopener noreferrer"
          className="mt-4 inline-flex items-center gap-1 text-sm text-teal-300 hover:underline"
        >
          View project
          <ArrowUpRight
            className={cn(
              "h-4 w-4 transition-transform duration-200",
              "[@media(hover:hover)_and_(pointer:fine)]:group-hover:translate-x-0.5 [@media(hover:hover)_and_(pointer:fine)]:group-hover:-translate-y-0.5",
            )}
            aria-hidden="true"
          />
        </a>
      ) : project.image ? (
        <button
          type="button"
          onClick={() => setLightboxOpen(true)}
          className="mt-4 inline-flex items-center gap-1 text-sm text-teal-300 hover:underline"
        >
          View screenshot
          <ArrowUpRight
            className={cn(
              "h-4 w-4 transition-transform duration-200",
              "[@media(hover:hover)_and_(pointer:fine)]:group-hover:translate-x-0.5 [@media(hover:hover)_and_(pointer:fine)]:group-hover:-translate-y-0.5",
            )}
            aria-hidden="true"
          />
        </button>
      ) : null}
      {project.footnote ? (
        <p className="mt-4 text-xs text-gray-500">{project.footnote}</p>
      ) : null}
    </article>
  )
}

export default function FeaturedWork() {
  const itemRefs = useRef<Array<HTMLElement | null>>([])
  const reduceMotion = usePrefersReducedMotion()
  const [mounted, setMounted] = useState(false)
  const [motionReady, setMotionReady] = useState(false)
  const [revealed, setRevealed] = useState<boolean[]>(() =>
    featuredProjects.map(() => true),
  )
  const motionEnabled = mounted && !reduceMotion && motionReady

  useEffect(() => {
    setMounted(true)
  }, [])

  useEffect(() => {
    if (!mounted) return

    if (reduceMotion) {
      setMotionReady(false)
      setRevealed(featuredProjects.map(() => true))
      return
    }

    const pending = featuredProjects.map((_, index) => {
      const item = itemRefs.current[index]
      if (!item) return false
      const box = item.getBoundingClientRect()
      return box.top < window.innerHeight * 0.92 && box.bottom > 0
    })
    setRevealed(pending)
    const frame = window.requestAnimationFrame(() => setMotionReady(true))

    const observer = new IntersectionObserver(
      (records) => {
        setRevealed((current) => {
          const next = [...current]
          for (const record of records) {
            const index = itemRefs.current.findIndex((item) => item === record.target)
            if (index >= 0 && record.isIntersecting) next[index] = true
          }
          return next
        })
      },
      { rootMargin: "0px 0px -8% 0px", threshold: 0.15 },
    )

    for (const item of itemRefs.current) {
      if (item) observer.observe(item)
    }

    return () => {
      window.cancelAnimationFrame(frame)
      observer.disconnect()
    }
  }, [mounted, reduceMotion])

  return (
    <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
      {featuredProjects.map((project, index) => (
        <CaseStudy
          key={project.title}
          project={project}
          revealed={revealed[index] !== false}
          motionEnabled={motionEnabled}
          delayMs={index * 80}
          itemRef={(node) => {
            itemRefs.current[index] = node
          }}
        />
      ))}
    </div>
  )
}
