"use client"

import {
  useRef,
  type ComponentPropsWithoutRef,
  type FC,
  type ReactNode,
} from "react"
import { motion, MotionValue, useScroll, useTransform } from "motion/react"

import { cn } from "@/lib/utils"

export interface TextRevealProps extends ComponentPropsWithoutRef<"div"> {
  /** Text to reveal as the user scrolls. */
  children: string
  /** Words (exact, punctuation included) painted in gold once revealed. */
  highlight?: string[]
}

export const TextReveal: FC<TextRevealProps> = ({
  children,
  className,
  highlight = [],
}) => {
  const sectionRef = useRef<HTMLDivElement | null>(null)
  const { scrollYProgress } = useScroll({
    target: sectionRef,
  })

  if (typeof children !== "string") {
    throw new Error("TextReveal: children must be a string")
  }

  const words = children.split(" ")

  return (
    <div ref={sectionRef} className={cn("relative z-0 h-[200vh]", className)}>
      <div
        className={
          "sticky top-0 mx-auto flex h-screen max-w-5xl items-center bg-transparent px-4"
        }
      >
        <span
          className={
            "flex flex-wrap p-5 text-3xl leading-[1.25] font-extrabold tracking-tight text-foreground/15 md:p-8 md:text-5xl lg:p-10 lg:text-6xl"
          }
        >
          {words.map((word, i) => {
            const start = i / words.length
            const end = start + 1 / words.length
            return (
              <Word
                key={i}
                progress={scrollYProgress}
                range={[start, end]}
                gold={highlight.includes(word)}
              >
                {word}
              </Word>
            )
          })}
        </span>
      </div>
    </div>
  )
}

interface WordProps {
  children: ReactNode
  progress: MotionValue<number>
  range: [number, number]
  gold?: boolean
}

const Word: FC<WordProps> = ({ children, progress, range, gold }) => {
  const opacity = useTransform(progress, range, [0, 1])
  return (
    <span className="relative mx-1 lg:mx-2">
      <span className="absolute opacity-30" aria-hidden>{children}</span>
      <motion.span
        style={{ opacity: opacity }}
        className={
          gold
            ? "animate-gradient bg-linear-to-r from-[#E0B34A] via-[#FFF3C4] to-[#E0B34A] bg-size-[300%_100%] bg-clip-text text-transparent motion-reduce:animate-none"
            : "text-foreground"
        }
      >
        {children}
      </motion.span>
    </span>
  )
}
