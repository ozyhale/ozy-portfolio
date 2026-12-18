"use client"

import Image from "next/image"
import { X } from "lucide-react"
import { useLayoutEffect, useRef, useState } from "react"

type LightboxImageProps = {
  src: string
  alt: string
  sizes: string
  wrapperClassName: string
}

export default function LightboxImage({
  src,
  alt,
  sizes,
  wrapperClassName,
}: LightboxImageProps) {
  const [open, setOpen] = useState(false)
  const dialogRef = useRef<HTMLDialogElement>(null)
  const triggerRef = useRef<HTMLButtonElement>(null)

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
        className={`relative block cursor-zoom-in overflow-hidden rounded focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-teal-300 ${wrapperClassName}`}
      >
        <Image src={src} alt="" fill sizes={sizes} className="object-cover" />
      </button>

      {open ? (
        <dialog
          ref={dialogRef}
          aria-label={alt}
          className="m-auto h-fit w-fit max-h-[92vh] max-w-[92vw] border-0 bg-transparent p-0 text-white outline-none backdrop:bg-black/80"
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
