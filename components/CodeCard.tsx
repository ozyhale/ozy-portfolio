"use client"

import { useEffect, useMemo, useState } from "react"
import { profile } from "@/lib/portfolio"

type Token = {
  text: string
  className?: string
}

function buildTokens(): Token[] {
  const { name, availability, codeCard } = profile
  const tokens: Token[] = [
    { text: "const", className: "text-teal-300" },
    { text: " developer = {\n" },
    { text: "  name: " },
    { text: `'${name}'`, className: "text-amber-200" },
    { text: ",\n" },
    { text: "  skills: [" },
  ]

  codeCard.skills.forEach((skill, index) => {
    tokens.push({ text: `'${skill}'`, className: "text-amber-200" })
    if (index < codeCard.skills.length - 1) tokens.push({ text: ", " })
  })

  tokens.push(
    { text: "],\n" },
    { text: "  focus: " },
    { text: `'${codeCard.focus}'`, className: "text-amber-200" },
    { text: ",\n" },
  )

  if (availability) {
    tokens.push(
      { text: "  status: " },
      { text: `'${availability}'`, className: "text-amber-200" },
      { text: ",\n" },
    )
  }

  tokens.push({ text: "};" })
  return tokens
}

function visibleTokens(tokens: Token[], count: number) {
  let remaining = count
  const visible: Token[] = []

  for (const token of tokens) {
    if (remaining <= 0) break
    const text = token.text.slice(0, remaining)
    remaining -= text.length
    visible.push({ text, className: token.className })
  }

  return visible
}

function TokenText({ tokens }: { tokens: Token[] }) {
  return tokens.map((token, index) => (
    <span key={index} className={token.className}>
      {token.text}
    </span>
  ))
}

export default function CodeCard() {
  const tokens = useMemo(() => buildTokens(), [])
  const fullText = useMemo(() => tokens.map((token) => token.text).join(""), [tokens])
  const [count, setCount] = useState(0)

  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return

    let current = 0
    let timer = 0

    const step = () => {
      current += 1
      setCount(current)
      if (current >= fullText.length) return
      const delay = fullText[current - 1] === "\n" ? 90 : 18
      timer = window.setTimeout(step, delay)
    }

    timer = window.setTimeout(step, 350)

    return () => window.clearTimeout(timer)
  }, [fullText])

  const typed = visibleTokens(tokens, count)

  return (
    <div className="overflow-hidden rounded-lg border border-gray-700 bg-gray-800">
      <div className="flex gap-2 border-b border-gray-700 px-4 py-3" aria-hidden="true">
        <span className="h-3 w-3 rounded-full bg-red-400" />
        <span className="h-3 w-3 rounded-full bg-yellow-300" />
        <span className="h-3 w-3 rounded-full bg-green-400" />
      </div>
      <pre className="relative overflow-x-auto p-5 font-mono text-sm leading-7 text-gray-200">
        <code className="block whitespace-pre motion-safe:invisible" aria-hidden="true">
          <TokenText tokens={tokens} />
        </code>
        <code
          className="absolute inset-5 whitespace-pre motion-reduce:hidden"
          aria-hidden="true"
        >
          <TokenText tokens={typed} />
          <span className="ml-px inline-block h-[1.05em] w-0.5 translate-y-[0.12em] bg-teal-300 align-[-0.05em] animate-caret-blink" />
        </code>
        <span className="sr-only">{fullText}</span>
      </pre>
    </div>
  )
}
