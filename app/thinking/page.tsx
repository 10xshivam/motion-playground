"use client"

import {motion} from "motion/react"

const letters = "Thinking".split("")
const cycle = 1.15
const stagger = 0.07

export default function Thinking() {
  return (
    <div className='w-full min-h-screen flex items-center justify-center'>
      <p className='tracking-tight text-foreground'>
        {letters.map((letter, index) => (
          <motion.span
            key={index}
            className='inline-block'
            initial={{opacity: 0.6}}
            animate={{
              opacity: [0.6, 1, 0.6, 0.6],
            }}
            transition={{
              duration: cycle,
              times: [0, 0.16, 0.33, 1],
              delay: index * stagger,
              repeat: Infinity,
              ease: "easeInOut",
            }}
          >
            {letter}
          </motion.span>
        ))}
      </p>
    </div>
  )
}
