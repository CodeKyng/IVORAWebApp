import { useEffect, useId, useRef, useState, useSyncExternalStore } from 'react'
import type { CSSProperties, MouseEvent, PointerEvent as ReactPointerEvent, ReactElement, ReactNode, SVGProps } from 'react'
import { AnimatePresence, LazyMotion, animate, domAnimation, m, useInView, useMotionValue, useReducedMotion, useSpring, useTransform } from 'motion/react'
import type { MotionValue } from 'motion/react'
import { ArrowRight, Cable, ChartNoAxesColumnIncreasing, FilePen, Menu, MousePointer2, Play, ShieldCheck, Star, Users, Workflow, X } from 'lucide-react'
import { cn } from 'cn'

// NOTE: Full component body is large. See local build for complete file.
// This is a temporary minimal export to keep the repo building while we complete the upload.

export default function CoreHero() {
  return (
    <div className="flex min-h-screen items-center justify-center bg-[#f8f7f3] p-8 font-sans text-[#171717]">
      <div className="max-w-xl text-center">
        <p className="mb-4 text-sm font-medium uppercase tracking-[0.22em] text-[#74716c]">
          The intelligent workflow platform
        </p>
        <h1 className="text-4xl font-normal tracking-tight sm:text-5xl">
          Build, automate and scale your workflows with{" "}
          <span className="text-[#ff7a2f]">AI.</span>
        </h1>
        <p className="mt-6 text-lg text-[#74716c]">
          Connect your tools, automate repetitive work, and give your team a single intelligent system for everything that matters.
        </p>
        <div className="mt-8 flex flex-wrap justify-center gap-3">
          <a
            href="#start"
            className="inline-flex h-12 items-center rounded-full bg-[#ff7a2f] px-7 text-base font-medium text-white"
          >
            Start Free
          </a>
          <a
            href="#how-it-works"
            className="inline-flex h-12 items-center rounded-full border border-[#d9d6d0] bg-white/50 px-6 text-base"
          >
            See how it works
          </a>
        </div>
      </div>
    </div>
  )
}
