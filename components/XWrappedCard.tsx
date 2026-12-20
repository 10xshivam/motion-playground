"use client";

import { BadgeCheck } from "lucide-react";
import Image from "next/image";
import { AnimatePresence, motion } from "motion/react";
import { useState } from "react";

export function XWrappedCard() {
  const [showWrapped, setShowWrapped] = useState(false);
  return (
    <>
      <div className="flex w-full max-w-lg justify-end">
        <button
          onClick={() => setShowWrapped((prev) => !prev)}
          className="relative cursor-pointer overflow-hidden border border-dashed border-neutral-500 px-3 py-2 text-foreground transition-all duration-300 hover:bg-accent active:-translate-y-0.5 active:scale-95"
        >
          <AnimatePresence mode="wait">
            <motion.span
              key={showWrapped ? "close" : "open"}
              initial={{ opacity: 0, y: -10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: 10 }}
              transition={{ duration: 0.2 }}
              className="inline-block"
            >
              {showWrapped ? "Close" : "Open"}
            </motion.span>
          </AnimatePresence>
        </button>
      </div>
      <AnimatePresence>
        {showWrapped && (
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
              damping: 10,
            }}
            className="flex w-full max-w-lg flex-col bg-card text-card-foreground border border-dashed border-ring"
          >
            <div className="flex min-h-28 items-center w-full border-b border-dashed border-neutral-500">
              <Image src={"/pfp.png"} alt="pfp" height={110} width={110} className="size-16 sm:size-[110px]" />
              <div className="flex flex-1 flex-col gap-1 p-3 sm:flex-row sm:justify-between sm:p-5">
                <div className="flex flex-col">
                  <span className="flex items-center gap-0.5">
                    <p className="text-2xl leading-6 font-bold tracking-wide">
                      shivam
                    </p>
                    <BadgeCheck className="size-5 fill-blue-500 stroke-card" />
                  </span>
                  <p className="font-semibold text-muted-foreground">@10xshivam</p>
                  <p className="mt-1 text-lg text-foreground">
                    21 y/o Developer |{" "}
                    <span className="text-blue-700 dark:text-blue-400">#100xdev</span>
                  </p>
                </div>
                <div className="flex flex-col">
                  <p className="text-muted-foreground">
                    <span className="font-semibold text-foreground">405</span>{" "}
                    Following
                  </p>
                  <p className="text-muted-foreground">
                    <span className="font-semibold text-foreground">1035</span>{" "}
                    Followers
                  </p>
                </div>
              </div>
            </div>
            <div className="flex-1 p-2 sm:p-5">
              <div className="h-full w-full border border-dashed border-neutral-500 bg-muted transition-colors duration-200 hover:border-transparent hover:bg-transparent">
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
                    stiffness: 50,
                    damping: 10,
                  }}
                  className="hover-preview flex flex-col items-center gap-5 border border-dashed border-blue-500/50 bg-blue-500/5 px-4 py-5"
                >
                  <h2 className="text-center text-3xl font-semibold text-blue-700 dark:text-blue-400">
                    2025 Wrapped
                  </h2>
                  <div className="flex flex-wrap justify-center gap-4">
                    <div className="flex min-w-32 flex-col border border-dashed border-blue-500/50 bg-blue-500/10 p-3">
                      Impressions{" "}
                      <span className="text-2xl font-semibold text-blue-700 dark:text-blue-400">
                        648.5K
                      </span>
                    </div>
                    <div className="flex min-w-32 flex-col border border-dashed border-blue-500/50 bg-blue-500/10 p-3">
                      Likes{" "}
                      <span className="text-2xl font-semibold text-blue-700 dark:text-blue-400">
                        12.3K
                      </span>
                    </div>
                    <div className="flex min-w-32 flex-col border border-dashed border-blue-500/50 bg-blue-500/10 p-3">
                      Profile visits{" "}
                      <span className="text-2xl font-semibold text-blue-700 dark:text-blue-400">
                        11.2K
                      </span>
                    </div>
                  </div>
                </motion.div>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
