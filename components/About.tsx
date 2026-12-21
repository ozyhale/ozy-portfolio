"use client"

import Image from "next/image"
import { useEffect, useRef, useState } from "react"
import { profile } from "@/lib/portfolio"
import { cn } from "@/lib/utils"

const TITLE_WORDS = ["More", "than", "just", "writing"] as const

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

function revealClass(motionEnabled: boolean, revealed: boolean) {
  return cn(
    motionEnabled && "transition-[opacity,transform] duration-500 ease-out",
    motionEnabled && !revealed && "translate-y-3 opacity-0",
  )
}

export default function About() {
  const sectionRef = useRef<HTMLElement>(null)
  const reduceMotion = usePrefersReducedMotion()
  const [mounted, setMounted] = useState(false)
  const [motionReady, setMotionReady] = useState(false)
  const [revealed, setRevealed] = useState(true)
  const [settled, setSettled] = useState(true)
  const motionEnabled = mounted && !reduceMotion && motionReady
  const stagger = motionEnabled && revealed && !settled

  useEffect(() => {
    setMounted(true)
  }, [])

  useEffect(() => {
    if (!mounted) return

    if (reduceMotion) {
      setMotionReady(false)
      setRevealed(true)
      return
    }

    const section = sectionRef.current
    if (section) {
      const box = section.getBoundingClientRect()
      setRevealed(box.top < window.innerHeight * 0.92 && box.bottom > 0)
    }

    const frame = window.requestAnimationFrame(() => setMotionReady(true))

    const observer = new IntersectionObserver(
      (records) => {
        if (records.some((record) => record.isIntersecting)) setRevealed(true)
      },
      { rootMargin: "0px 0px -8% 0px", threshold: 0.15 },
    )

    if (section) observer.observe(section)

    return () => {
      window.cancelAnimationFrame(frame)
      observer.disconnect()
    }
  }, [mounted, reduceMotion])

  useEffect(() => {
    if (!motionEnabled || !revealed) {
      setSettled(!motionEnabled)
      return
    }

    setSettled(false)
    const timer = window.setTimeout(() => setSettled(true), 1400)
    return () => window.clearTimeout(timer)
  }, [motionEnabled, revealed])

  return (
    <section id="about" ref={sectionRef} className="scroll-mt-24 px-6 py-20">
      <div className="container mx-auto">
        <h2 className="mb-8 text-6xl font-bold">
          {TITLE_WORDS.map((word, index) => (
            <span
              key={word}
              className={cn("inline-block", revealClass(motionEnabled, revealed))}
              style={stagger ? { transitionDelay: `${index * 70}ms` } : undefined}
            >
              {word}&nbsp;
            </span>
          ))}
          <span
            className={cn(
              "group/code relative inline-block text-teal-300",
              revealClass(motionEnabled, revealed),
            )}
            style={
              stagger ? { transitionDelay: `${TITLE_WORDS.length * 70}ms` } : undefined
            }
          >
            code.
            <span
              aria-hidden="true"
              className={cn(
                "absolute -bottom-1 left-0 h-[3px] w-[calc(100%-0.35em)] origin-left bg-teal-300/80",
                motionEnabled && "transition-transform duration-700 ease-out",
                motionEnabled && !revealed && "scale-x-0",
                motionEnabled && revealed && "scale-x-100",
              )}
              style={
                stagger
                  ? { transitionDelay: `${TITLE_WORDS.length * 70 + 180}ms` }
                  : undefined
              }
            />
            <span
              aria-hidden="true"
              className="ml-0.5 inline-block h-[0.85em] w-0.5 translate-y-[0.08em] bg-teal-300 align-[-0.05em] opacity-0 animate-caret-blink [@media(hover:hover)_and_(pointer:fine)]:group-hover/code:opacity-100"
            />
          </span>
        </h2>

        <div className="grid items-center gap-10 md:grid-cols-[minmax(0,22rem)_1fr] lg:gap-14">
          <div
            className={cn(revealClass(motionEnabled, revealed))}
            style={stagger ? { transitionDelay: "220ms" } : undefined}
          >
            <div className="relative mx-auto aspect-[1024/819] w-full max-w-md overflow-hidden rounded-lg border border-gray-700 bg-gray-800 md:mx-0 md:max-w-none">
              <Image
                src={profile.portrait}
                alt={`${profile.name} portrait`}
                fill
                sizes="(min-width: 768px) 22rem, 100vw"
                className="object-cover"
              />
            </div>
          </div>

          <div>
            <p
              className={cn(
                "mb-4 text-xs font-medium tracking-[0.18em] text-teal-300",
                revealClass(motionEnabled, revealed),
              )}
              style={stagger ? { transitionDelay: "280ms" } : undefined}
            >
              {"// "}
              {profile.role.toUpperCase()}
            </p>
            <div className="space-y-4 text-gray-300">
              {profile.about.map((paragraph, index) => (
                <p
                  key={paragraph}
                  className={revealClass(motionEnabled, revealed)}
                  style={
                    stagger
                      ? { transitionDelay: `${340 + index * 90}ms` }
                      : undefined
                  }
                >
                  {paragraph}
                </p>
              ))}
            </div>
            <ul className="mt-8 flex flex-wrap items-center gap-2">
              {profile.aboutBadges.map((badge, index) => (
                <li
                  key={badge}
                  className={cn(
                    "rounded-full border border-teal-300/40 bg-teal-300/10 px-2 py-1.5 text-xs font-medium text-teal-200",
                    "[@media(hover:hover)_and_(pointer:fine)]:hover:-translate-y-0.5 [@media(hover:hover)_and_(pointer:fine)]:hover:border-teal-300 [@media(hover:hover)_and_(pointer:fine)]:hover:bg-teal-300/20 [@media(hover:hover)_and_(pointer:fine)]:hover:text-teal-100",
                    motionEnabled && !settled
                      ? "transition-[opacity,transform,border-color,background-color,color] duration-500 ease-out"
                      : "transition-[border-color,background-color,color,transform] duration-200",
                    motionEnabled && !revealed && "translate-y-3 opacity-0",
                  )}
                  style={
                    stagger
                      ? { transitionDelay: `${620 + index * 80}ms` }
                      : undefined
                  }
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
