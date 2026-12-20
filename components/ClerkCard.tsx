"use client"

import { IconX } from "@tabler/icons-react";
import { PlusIcon } from "lucide-react";
import Image from "next/image";
import { AnimatePresence, motion } from "motion/react";
import { useState } from "react";
import { ClerkIcon, ClerkLogoIcon, GreenCheckIcon, RadioWaveIcon } from "./icons";

export function ClerkCard() {
  const [showCard, setShowCard] = useState(true);
  return (
    <AnimatePresence>
        {showCard && (
          <motion.div
            initial={{
              opacity: 0,
              scale: 0.95,
              filter: "blur(10px)",
            }}
            animate={{
              opacity: 1,
              scale: 1,
              filter: "blur(0px)",
            }}
            exit={{
              opacity: 0,
              scale: 0.95,
              filter: "blur(10px)",
            }}
            transition={{
              type: "spring",
              stiffness: 100,
              damping: 20,
            }}
            className="flex w-full max-w-100 flex-col gap-4 rounded-2xl border bg-card text-card-foreground shadow-sm p-4 sm:p-6 cursor-default"
          >
            <div className="flex flex-col gap-2">
              <h2 className="font-heading text-2xl">
                Organization UI Components
              </h2>
              <p className="text-sm leading-snug tracking-tight text-muted-foreground">
                Clerk&apos;s UI components add turn-key simplicity to complex
                Organization management tasks.
              </p>
            </div>
            <div className="flex flex-1 flex-col items-center gap-5 sm:p-4">
              <button className="flex items-center gap-1 rounded-lg border bg-background px-2.5 py-1 text-foreground shadow-sm">
                <ClerkIcon className="size-3.5" />
                Clerk
                <IconX
                  onClick={() => setShowCard(false)}
                  className="ml-1.5 size-3.5 cursor-pointer stroke-muted-foreground hover:stroke-foreground"
                />
              </button>
              <div className="relative w-full flex-1">
                <div className="absolute inset-0 rounded-xl border border-dashed border-ring bg-muted" />
                <motion.div
                  initial={{
                    opacity: 0,
                    scale: 0.95,
                    filter: "blur(10px)",
                  }}
                  tabIndex={0}
                  whileHover="visible"
                  whileFocus="visible"
                  variants={{ visible: { opacity: 1, scale: 1, filter: "blur(0px)" } }}
                  transition={{
                    type: "spring",
                    stiffness: 200,
                    damping: 25,
                  }}
                  className="hover-preview relative inset-0 flex h-full w-full flex-col rounded-xl bg-muted ring ring-border"
                >
                  <div className="flex-1 divide-y divide-border rounded-xl bg-popover text-popover-foreground">
                    <div className="flex items-center gap-3 px-4 py-3">
                      <div className="flex aspect-square size-10 items-center justify-center rounded-lg bg-muted">
                        <GreenCheckIcon />
                      </div>
                      <div className="flex flex-col">
                        <h3 className="text-sm">Bluth Company</h3>
                        <p className="text-xs text-muted-foreground">Mr. Manager</p>
                      </div>
                    </div>
                    <div className="flex items-center gap-3 px-4 py-3">
                      <div className="flex aspect-square size-10 items-center justify-center rounded-lg bg-muted">
                        <RadioWaveIcon />
                      </div>
                      <div className="flex flex-col">
                        <h3 className="text-sm">Dunder Mifflin</h3>
                        <p className="text-xs text-muted-foreground">
                          Asst (to the) Regional Manager
                        </p>
                      </div>
                    </div>
                    <div className="flex items-center gap-3 px-4 py-3">
                      <div className="flex aspect-square size-10 items-center justify-center rounded-lg border bg-muted p-px">
                        <Image
                          alt="Profile Picture"
                          src="https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?w=1200&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8Mnx8YXZhdGFyfGVufDB8fDB8fHww"
                          width={36}
                          height={36}
                          className="rounded-md"
                        />
                      </div>
                      <h3 className="text-sm">Personal account</h3>
                    </div>

                    <div className="flex items-center gap-3 px-4 py-3">
                      <div className="flex aspect-square size-10 items-center justify-center">
                        <div className="flex size-6 items-center justify-center rounded-full bg-muted">
                          <PlusIcon className="size-3.5" />
                        </div>
                      </div>
                      <h3 className="text-sm">Create organization</h3>
                    </div>
                  </div>
                  <div className="flex h-10 items-center justify-center gap-1.5 text-xs font-medium text-muted-foreground">
                    Secured by <ClerkLogoIcon />
                  </div>
                </motion.div>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
  )
}
