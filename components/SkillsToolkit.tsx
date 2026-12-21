"use client"

import { ArrowUpRight } from "lucide-react"
import {
  SiCss,
  SiHtml5,
  SiJavascript,
  SiMysql,
  SiPhp,
  SiWordpress,
} from "react-icons/si"
import { useEffect, useId, useMemo, useRef, useState } from "react"
import {
  primarySkillIds,
  profile,
  skillCategories,
  skills,
  skillTickerItems,
  type Skill,
  type SkillCategory,
  type SkillWork,
} from "@/lib/portfolio"
import { cn } from "@/lib/utils"

const skillById = new Map(skills.map((skill) => [skill.id, skill]))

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

function sourceLabel(source: SkillWork["source"]) {
  if (source === "featured") return "Featured work"
  if (source === "earlier") return "Earlier work"
  return "Experience"
}

function sourceHref(source: SkillWork["source"]) {
  return source === "experience" ? "#experience" : "#projects"
}

function homePanelId(skillId: string) {
  if (skillId === "php" || skillId === "wordpress") return `primary-${skillId}`
  const category = skillCategories.find((item) => item.skillIds.includes(skillId))
  return category?.id ?? skillId
}

function SkillDetail({
  skill,
  panelId,
  open,
  motionEnabled,
  showSummary = true,
  onSelectSkill,
}: {
  skill: Skill
  panelId: string
  open: boolean
  motionEnabled: boolean
  showSummary?: boolean
  onSelectSkill: (skillId: string) => void
}) {
  const related = (skill.related ?? [])
    .map((id) => skillById.get(id))
    .filter((item): item is Skill => Boolean(item))

  return (
    <div
      id={panelId}
      role="region"
      aria-labelledby={`${panelId}-label`}
      aria-hidden={!open}
      inert={!open}
      className={cn(
        "grid",
        motionEnabled && "transition-[grid-template-rows] duration-300 ease-out",
        open ? "grid-rows-[1fr]" : "grid-rows-[0fr]",
      )}
    >
      <div className="overflow-hidden">
        <div className="mt-4 border-t border-gray-700 pt-4">
          <p id={`${panelId}-label`} className="text-sm font-medium text-teal-300">
            {skill.name}
          </p>
          {showSummary ? (
            <p className="mt-2 text-sm leading-6 text-gray-300">{skill.summary}</p>
          ) : null}

          {related.length > 0 ? (
            <div className="mt-4">
              <p className="text-xs font-medium tracking-[0.14em] text-gray-500">
                RELATED
              </p>
              <ul className="mt-2 flex flex-wrap gap-2">
                {related.map((item) => (
                  <li key={item.id}>
                    <button
                      type="button"
                      onClick={() => onSelectSkill(item.id)}
                      className={cn(
                        "rounded-full border border-gray-600 px-2.5 py-1 text-xs text-gray-300",
                        "transition-colors duration-200",
                        "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-teal-300",
                        "[@media(hover:hover)_and_(pointer:fine)]:hover:border-teal-300 [@media(hover:hover)_and_(pointer:fine)]:hover:text-teal-200",
                      )}
                    >
                      {item.name}
                    </button>
                  </li>
                ))}
              </ul>
            </div>
          ) : null}

          {skill.work && skill.work.length > 0 ? (
            <div className="mt-4">
              <p className="text-xs font-medium tracking-[0.14em] text-gray-500">
                RELATED WORK
              </p>
              <ul className="mt-2 space-y-2">
                {skill.work.map((item) => (
                  <li key={`${item.source}-${item.title}`} className="text-sm">
                    <a
                      href={sourceHref(item.source)}
                      className="text-teal-300 hover:underline focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-teal-300"
                    >
                      {item.title}
                    </a>
                    <span className="text-gray-500"> · {sourceLabel(item.source)}</span>
                    {item.href ? (
                      <a
                        href={item.href}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="ml-2 inline-flex items-center gap-1 text-xs text-gray-400 hover:text-teal-300 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-teal-300"
                      >
                        View project
                        <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                      </a>
                    ) : null}
                  </li>
                ))}
              </ul>
            </div>
          ) : null}
        </div>
      </div>
    </div>
  )
}

function SkillChip({
  skill,
  selected,
  controlsId,
  onToggle,
}: {
  skill: Skill
  selected: boolean
  controlsId: string
  onToggle: () => void
}) {
  return (
    <button
      type="button"
      aria-expanded={selected}
      aria-controls={controlsId}
      onClick={onToggle}
      className={cn(
        "rounded-full border px-3 py-1.5 text-sm transition-[border-color,background-color,color,transform] duration-200",
        "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-teal-300",
        skill.primary
          ? "border-teal-300/50 bg-teal-300/10 text-teal-100"
          : "border-gray-600 text-gray-300",
        selected && "border-teal-300 bg-teal-300/15 text-teal-100",
        "[@media(hover:hover)_and_(pointer:fine)]:hover:-translate-y-0.5 [@media(hover:hover)_and_(pointer:fine)]:hover:border-teal-300 [@media(hover:hover)_and_(pointer:fine)]:hover:text-teal-100",
      )}
    >
      {skill.name}
    </button>
  )
}

const toolkitHeadingIcons = [
  { name: "HTML", Icon: SiHtml5 },
  { name: "CSS", Icon: SiCss },
  { name: "PHP", Icon: SiPhp },
  { name: "WordPress", Icon: SiWordpress },
  { name: "JavaScript", Icon: SiJavascript },
  { name: "MySQL", Icon: SiMysql },
] as const

export default function SkillsToolkit() {
  const headingId = useId()
  const cardRefs = useRef<Array<HTMLElement | null>>([])
  const reduceMotion = usePrefersReducedMotion()
  const [mounted, setMounted] = useState(false)
  const [motionReady, setMotionReady] = useState(false)
  const [revealed, setRevealed] = useState<boolean[]>(() =>
    Array.from({ length: 7 }, () => true),
  )
  const [selection, setSelection] = useState<{
    skillId: string
    panelKey: string
  } | null>(null)
  const [panelSkills, setPanelSkills] = useState<Record<string, string>>({})
  const motionEnabled = mounted && !reduceMotion && motionReady

  const primarySkills = useMemo(
    () =>
      primarySkillIds
        .map((id) => skillById.get(id))
        .filter((skill): skill is Skill => Boolean(skill)),
    [],
  )

  useEffect(() => {
    setMounted(true)
  }, [])

  useEffect(() => {
    if (!mounted) return

    if (reduceMotion) {
      setMotionReady(false)
      setRevealed(Array.from({ length: 7 }, () => true))
      return
    }

    const pending = Array.from({ length: 7 }, (_, index) => {
      const item = cardRefs.current[index]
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
            const index = cardRefs.current.findIndex((item) => item === record.target)
            if (index >= 0 && record.isIntersecting) next[index] = true
          }
          return next
        })
      },
      { rootMargin: "0px 0px -8% 0px", threshold: 0.15 },
    )

    for (const item of cardRefs.current) {
      if (item) observer.observe(item)
    }

    return () => {
      window.cancelAnimationFrame(frame)
      observer.disconnect()
    }
  }, [mounted, reduceMotion])

  useEffect(() => {
    if (!selection) return

    function onKeyDown(event: KeyboardEvent) {
      if (event.key === "Escape") setSelection(null)
    }

    window.addEventListener("keydown", onKeyDown)
    return () => window.removeEventListener("keydown", onKeyDown)
  }, [selection])

  function toggleSkill(skillId: string, panelKey: string) {
    setPanelSkills((current) => ({ ...current, [panelKey]: skillId }))
    setSelection((current) =>
      current?.skillId === skillId && current.panelKey === panelKey
        ? null
        : { skillId, panelKey },
    )
  }

  function selectRelatedSkill(skillId: string) {
    const panelKey = homePanelId(skillId)
    setPanelSkills((current) => ({ ...current, [panelKey]: skillId }))
    setSelection({ skillId, panelKey })
    const target = document.getElementById(`skill-card-${panelKey}`)
    target?.scrollIntoView({
      behavior: reduceMotion ? "auto" : "smooth",
      block: "nearest",
    })
  }

  function revealStyle(index: number) {
    return motionEnabled && !revealed[index]
      ? { transitionDelay: `${index * 80}ms` }
      : undefined
  }

  function revealClass(index: number) {
    return cn(
      motionEnabled && "transition-[opacity,transform] duration-500 ease-out",
      motionEnabled && !revealed[index] && "translate-y-3 opacity-0",
    )
  }

  function renderCategoryCard(category: SkillCategory, index: number) {
    const categorySkills = category.skillIds
      .map((id) => skillById.get(id))
      .filter((skill): skill is Skill => Boolean(skill))
    const shownSkill = skillById.get(panelSkills[category.id] ?? "")
    const open = selection?.panelKey === category.id
    const panelId = `skill-panel-${category.id}`

    return (
      <article
        key={category.id}
        id={`skill-card-${category.id}`}
        ref={(node) => {
          cardRefs.current[index] = node
        }}
        style={revealStyle(index)}
        className={cn(
          "rounded-lg border border-gray-700 bg-gray-800 p-5",
          revealClass(index),
        )}
      >
        <h3 className="text-xl font-semibold">{category.name}</h3>
        <ul className="mt-4 flex flex-wrap gap-2">
          {categorySkills.map((skill) => (
            <li key={`${category.id}-${skill.id}`}>
              <SkillChip
                skill={skill}
                selected={
                  selection?.skillId === skill.id &&
                  selection.panelKey === category.id
                }
                controlsId={panelId}
                onToggle={() => toggleSkill(skill.id, category.id)}
              />
            </li>
          ))}
        </ul>
        {shownSkill ? (
          <SkillDetail
            skill={shownSkill}
            panelId={panelId}
            open={open}
            motionEnabled={motionEnabled}
            onSelectSkill={selectRelatedSkill}
          />
        ) : null}
      </article>
    )
  }

  return (
    <div>
      {/* <p className="mb-4 text-xs font-medium tracking-[0.18em] text-teal-300">
        {"// "}
        {profile.role.toUpperCase()}
      </p> */}
      <h2 id={headingId} className="mb-4 text-4xl md:text-7xl font-bold text-center">
        Developer <span className="text-teal-300">Toolkit</span> 
      </h2>

      <ul
        aria-label="HTML, CSS, PHP, WordPress, JavaScript, and MySQL"
        className="mb-10 flex flex-wrap items-center justify-center gap-3 md:gap-8"
      >
        {toolkitHeadingIcons.map(({ name, Icon }) => (
          <li key={name} className="flex flex-col items-center gap-2">
            <Icon
              aria-hidden="true"
              className="text-3xl md:text-5xl text-white"
            />
            {/* <span className="text-sm text-gray-400">{name}</span> */}
          </li>
        ))}
      </ul>

      {/* <p className="mb-10 max-w-2xl text-gray-300">{profile.summary}</p> */}

      <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
        {primarySkills.map((skill, index) => {
          const panelKey = `primary-${skill.id}`
          const panelId = `skill-panel-${panelKey}`
          const open = selection?.panelKey === panelKey

          return (
            <article
              key={skill.id}
              id={`skill-card-${panelKey}`}
              ref={(node) => {
                cardRefs.current[index] = node
              }}
              style={revealStyle(index)}
              className={cn(
                "rounded-lg border border-teal-300/40 bg-gray-800 p-6 md:p-7",
                "transition-[border-color] duration-200",
                "focus-within:border-teal-300",
                "[@media(hover:hover)_and_(pointer:fine)]:hover:border-teal-300",
                revealClass(index),
              )}
            >
              <p className="text-xs font-medium tracking-[0.18em] text-teal-300">
                PRIMARY
              </p>
              <h3 className="mt-3 text-3xl font-bold md:text-4xl">{skill.name}</h3>
              <p className="mt-3 text-gray-300">{skill.summary}</p>
              <button
                type="button"
                aria-expanded={open}
                aria-controls={panelId}
                onClick={() => toggleSkill(skill.id, panelKey)}
                className={cn(
                  "mt-5 inline-flex items-center rounded-lg border border-gray-600 px-4 py-2 text-sm font-medium",
                  "transition-colors duration-200",
                  "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-teal-300",
                  "[@media(hover:hover)_and_(pointer:fine)]:hover:border-teal-300 [@media(hover:hover)_and_(pointer:fine)]:hover:text-teal-300",
                  open && "border-teal-300 text-teal-300",
                )}
              >
                {open ? "Hide details" : "View details"}
              </button>
              <SkillDetail
                skill={skill}
                panelId={panelId}
                open={open}
                motionEnabled={motionEnabled}
                showSummary={false}
                onSelectSkill={selectRelatedSkill}
              />
            </article>
          )
        })}
      </div>

      <div className="mt-6 grid grid-cols-1 gap-6 md:grid-cols-2">
        {skillCategories.slice(0, 2).map((category, index) =>
          renderCategoryCard(category, index + 2),
        )}
      </div>

      <div className="mt-6 grid grid-cols-1 gap-6 md:grid-cols-2">
        {skillCategories.slice(2, 4).map((category, index) =>
          renderCategoryCard(category, index + 4),
        )}
      </div>

      <div className="mt-6">
        {renderCategoryCard(skillCategories[4], 6)}
      </div>

      <div
        aria-hidden="true"
        className="group relative mt-12 overflow-hidden border-y border-gray-800 py-4"
      >
        <div
          className={cn(
            "flex w-max gap-8 text-sm tracking-[0.18em] text-gray-500",
            motionEnabled && "animate-skill-ticker",
            "group-hover:[animation-play-state:paused] group-focus-within:[animation-play-state:paused]",
          )}
        >
          {[...skillTickerItems, ...skillTickerItems].map((item, index) => (
            <span key={`${item}-${index}`} className="whitespace-nowrap">
              {item}
            </span>
          ))}
        </div>
      </div>
    </div>
  )
}
