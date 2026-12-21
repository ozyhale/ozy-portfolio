"use client"

import { useEffect, useLayoutEffect, useRef, useState } from "react"
import {
  motion,
  useMotionValueEvent,
  useScroll,
  useSpring,
} from "framer-motion"
import type { ExperienceEntry } from "@/lib/portfolio"
import { cn } from "@/lib/utils"

const ACQUISITION_NOTE =
  "PlayON! Sports acquired Distributed Website Corporation in 2023."

type ExperienceTimelineProps = {
  entries: ExperienceEntry[]
}

type LineMetrics = {
  top: number
  height: number
  markerOffsets: number[]
}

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

export default function ExperienceTimeline({ entries }: ExperienceTimelineProps) {
  const listRef = useRef<HTMLOListElement>(null)
  const markerRefs = useRef<Array<HTMLSpanElement | null>>([])
  const itemRefs = useRef<Array<HTMLLIElement | null>>([])
  const reduceMotion = usePrefersReducedMotion()
  const [mounted, setMounted] = useState(false)
  const [metrics, setMetrics] = useState<LineMetrics>({
    top: 0,
    height: 0,
    markerOffsets: [],
  })
  const [progressPx, setProgressPx] = useState(0)
  const [revealed, setRevealed] = useState<boolean[]>(() =>
    entries.map(() => true),
  )

  const { scrollYProgress } = useScroll({
    target: listRef,
    offset: ["start 0.7", "end 0.4"],
  })
  const smoothProgress = useSpring(scrollYProgress, {
    stiffness: 90,
    damping: 24,
    restDelta: 0.001,
  })

  const motionEnabled = mounted && !reduceMotion

  useEffect(() => {
    setMounted(true)
  }, [])

  useLayoutEffect(() => {
    const list = listRef.current
    if (!list) return

    function measure() {
      const listNode = listRef.current
      if (!listNode) return

      const listBox = listNode.getBoundingClientRect()
      const offsets = markerRefs.current.map((marker) => {
        if (!marker) return 0
        const box = marker.getBoundingClientRect()
        return box.top + box.height / 2 - listBox.top
      })

      const first = offsets[0] ?? 0
      const last = offsets[offsets.length - 1] ?? first

      setMetrics({
        top: first,
        height: Math.max(last - first, 0),
        markerOffsets: offsets,
      })
    }

    measure()

    const observer = new ResizeObserver(measure)
    observer.observe(list)
    window.addEventListener("resize", measure)

    return () => {
      observer.disconnect()
      window.removeEventListener("resize", measure)
    }
  }, [entries])

  useMotionValueEvent(smoothProgress, "change", (value) => {
    if (!motionEnabled) return
    setProgressPx(value * metrics.height)
  })

  useEffect(() => {
    if (!motionEnabled) {
      setProgressPx(metrics.height)
      setRevealed(entries.map(() => true))
      return
    }

    setProgressPx(smoothProgress.get() * metrics.height)

    const pending = entries.map((_, index) => {
      const item = itemRefs.current[index]
      if (!item) return false
      const box = item.getBoundingClientRect()
      return box.top < window.innerHeight * 0.92 && box.bottom > 0
    })
    setRevealed(pending)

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

    return () => observer.disconnect()
  }, [entries, metrics.height, motionEnabled, smoothProgress])

  return (
    <ol ref={listRef} className="relative">
      <div
        aria-hidden="true"
        className="absolute left-3 w-px -translate-x-1/2 bg-gray-700 md:left-1/2"
        style={{ top: metrics.top, height: metrics.height }}
      >
        <motion.div
          className="h-full w-full origin-top bg-teal-300"
          style={{
            scaleY: motionEnabled && metrics.height > 0 ? progressPx / metrics.height : 1,
          }}
        />
      </div>

      {entries.map((job, index) => {
        const isRight = index % 2 === 0
        const next = entries[index + 1]
        const showAcquisition =
          job.thread === "dwc-playon" && next?.thread === "dwc-playon"
        const markerOffset = metrics.markerOffsets[index] ?? 0
        const reached =
          !motionEnabled || markerOffset - metrics.top <= progressPx + 4
        const isRevealed = revealed[index] !== false

        return (
          <li
            key={`${job.company}-${job.dates}`}
            ref={(node) => {
              itemRefs.current[index] = node
            }}
            className={cn(
              "relative",
              index < entries.length - 1 && "pb-12 md:pb-16",
              motionEnabled && "transition-[opacity,transform] duration-500 ease-out",
              motionEnabled && !isRevealed && "translate-y-3 opacity-0",
            )}
          >
            <div className="grid grid-cols-[1.5rem_minmax(0,1fr)] items-start gap-x-4 md:grid-cols-2 md:gap-x-0">
              <p
                aria-hidden="true"
                className={cn(
                  "hidden select-none text-7xl font-bold leading-none text-gray-800 lg:text-8xl md:block",
                  isRight
                    ? "md:col-start-1 md:pr-14 md:text-right"
                    : "md:col-start-2 md:row-start-1 md:pl-14 md:text-left",
                )}
              >
                {job.years}
              </p>

              <div
                className={cn(
                  "relative col-start-2",
                  isRight ? "md:col-start-2 md:pl-14" : "md:col-start-1 md:row-start-1 md:pr-14",
                )}
              >
                <p className="mb-2 text-2xl font-bold text-gray-600 md:hidden">
                  {job.years}
                </p>
                <article
                  className={cn(
                    "group relative rounded-lg border border-gray-700 bg-gray-800 p-5",
                    "transition-colors duration-200",
                    "[@media(hover:hover)_and_(pointer:fine)]:hover:border-teal-300",
                  )}
                >
                  <h3 className="text-xl font-semibold text-white">{job.title}</h3>
                  <p className="mt-1 text-gray-400">{job.company}</p>
                  <p className="mt-1 text-sm text-gray-400">{job.dates}</p>
                  {job.bullets.length === 1 ? (
                    <p className="mt-4 text-gray-300">{job.bullets[0]}</p>
                  ) : (
                    <ul className="mt-4 space-y-2 text-gray-300">
                      {job.bullets.map((bullet) => (
                        <li key={bullet}>{bullet}</li>
                      ))}
                    </ul>
                  )}
                  {job.technologies && job.technologies.length > 0 ? (
                    <ul className="mt-4 flex flex-wrap gap-2">
                      {job.technologies.map((tech) => (
                        <li
                          key={tech}
                          className="rounded-full border border-gray-600 px-2 py-0.5 text-xs text-gray-400"
                        >
                          {tech}
                        </li>
                      ))}
                    </ul>
                  ) : null}
                  <span
                    ref={(node) => {
                      markerRefs.current[index] = node
                    }}
                    aria-hidden="true"
                    className={cn(
                      "absolute top-6 h-3 w-3 -translate-x-1/2 rounded-full border-2 transition-colors duration-200",
                      "left-[-1.75rem] md:top-auto md:bottom-[-0.4rem] md:translate-x-0",
                      isRight
                        ? "md:left-[-3.5rem] md:-translate-x-1/2"
                        : "md:left-auto md:right-[-3.5rem] md:translate-x-1/2",
                      reached
                        ? "border-teal-300 bg-teal-300"
                        : "border-gray-500 bg-gray-900",
                      "[@media(hover:hover)_and_(pointer:fine)]:group-hover:border-teal-200 [@media(hover:hover)_and_(pointer:fine)]:group-hover:bg-teal-200",
                    )}
                  />
                </article>
              </div>
            </div>

            {showAcquisition ? (
              <p className="relative z-10 mt-8 pl-10 text-sm text-teal-300 md:mt-10 md:pl-0 md:text-center">
                {ACQUISITION_NOTE}
              </p>
            ) : null}
          </li>
        )
      })}
    </ol>
  )
}
