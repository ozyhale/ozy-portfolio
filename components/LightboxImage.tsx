"use client"

import Image from "next/image"
import { X } from "lucide-react"
import { useLayoutEffect, useRef, useState } from "react"
import { cn } from "@/lib/utils"

type LightboxImageProps = {
  src: string
  alt: string
  sizes: string
  wrapperClassName: string
  showHoverHint?: boolean
  open?: boolean
  onOpenChange?: (open: boolean) => void
}

export default function LightboxImage({
  src,
  alt,
  sizes,
  wrapperClassName,
  showHoverHint = false,
  open: openProp,
  onOpenChange,
}: LightboxImageProps) {
  const [uncontrolledOpen, setUncontrolledOpen] = useState(false)
  const isControlled = openProp !== undefined
  const open = isControlled ? openProp : uncontrolledOpen
  const dialogRef = useRef<HTMLDialogElement>(null)
  const triggerRef = useRef<HTMLButtonElement>(null)

  function setOpen(next: boolean) {
    if (!isControlled) setUncontrolledOpen(next)
    onOpenChange?.(next)
  }

  useLayoutEffect(() => {
    const dialog = dialogRef.current
    if (!open || !dialog) return

    if (!dialog.open) dialog.showModal()

    const previousOverflow = document.body.style.overflow
    document.body.style.overflow = "hidden"

    return () => {
      document.body.style.overflow = previousOverflow
      if (dialog.open) dialog.close()
      triggerRef.current?.focus()
    }
  }, [open])

  return (
    <>
      <button
        ref={triggerRef}
        type="button"
        onClick={() => setOpen(true)}
        aria-label={`View larger image of ${alt}`}
        className={cn(
          "group relative block cursor-zoom-in overflow-hidden rounded focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-teal-300",
          wrapperClassName,
        )}
      >
        <Image
          src={src}
          alt=""
          fill
          sizes={sizes}
          className={cn(
            "object-cover",
            showHoverHint &&
              "transition-transform duration-300 ease-out motion-reduce:transition-none",
            showHoverHint &&
              "[@media(hover:hover)_and_(pointer:fine)]:group-hover:scale-[1.04]",
          )}
        />
        {showHoverHint ? (
          <span
            aria-hidden="true"
            className={cn(
              "pointer-events-none absolute inset-0 flex items-end justify-center bg-gray-950/0 pb-3 opacity-0",
              "transition-[opacity,background-color] duration-200",
              "[@media(hover:hover)_and_(pointer:fine)]:group-hover:bg-gray-950/50 [@media(hover:hover)_and_(pointer:fine)]:group-hover:opacity-100",
              "group-focus-visible:bg-gray-950/50 group-focus-visible:opacity-100",
            )}
          >
            <span className="rounded-full bg-gray-900/90 px-3 py-1 text-xs font-medium text-teal-200">
              View screenshot
            </span>
          </span>
        ) : null}
      </button>

      {open ? (
        <dialog
          ref={dialogRef}
          aria-label={alt}
          className={cn(
            "m-auto h-fit w-fit max-h-[92vh] max-w-[92vw] border-0 bg-transparent p-0 text-white outline-none backdrop:bg-black/80",
            "motion-safe:animate-in motion-safe:fade-in motion-safe:zoom-in-95 motion-safe:duration-200",
            "motion-safe:backdrop:animate-in motion-safe:backdrop:fade-in motion-safe:backdrop:duration-200",
          )}
          onClose={() => setOpen(false)}
          onClick={(event) => {
            if (event.target === event.currentTarget) setOpen(false)
          }}
        >
          <button
            type="button"
            autoFocus
            onClick={() => setOpen(false)}
            aria-label="Close image"
            className="fixed right-4 top-4 rounded-full bg-gray-900/80 p-2 text-white hover:bg-gray-800 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-teal-300"
          >
            <X className="h-5 w-5" aria-hidden="true" />
          </button>
          <Image
            src={src}
            alt={alt}
            width={1600}
            height={1000}
            sizes="92vw"
            className="h-auto max-h-[85vh] w-auto max-w-[92vw] object-contain"
          />
          <p className="mt-3 text-center text-sm text-gray-200">{alt}</p>
        </dialog>
      ) : null}
    </>
  )
}
