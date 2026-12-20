"use client";

import { IconTrashFilled, IconX } from "@tabler/icons-react";
import { useState } from "react";
import { AnimatePresence, LayoutGroup, motion } from "motion/react";

export function DeleteConfirmationButton() {
  const [open, setOpen] = useState(false);
  const sharedTransition = {
    type: "spring",
    stiffness: 200,
    damping: 20,
  } as const;
  return (
    <div className="relative flex h-68 w-full max-w-sm items-end justify-end">
      <LayoutGroup>
        <AnimatePresence mode="popLayout">
          {!open ? (
            <motion.button
              layoutId="container"
              style={{borderRadius:100}}
                transition={sharedTransition}
              aria-label="Delete item"
              className="flex size-14 cursor-pointer items-center justify-center border bg-card shadow-sm hover:bg-muted"
              onClick={() => setOpen(!open)}
            >
              <motion.span
                layoutId="icon"
                transition={sharedTransition}
                className="flex size-6 shrink-0 items-center justify-center leading-none"
              >
                <IconTrashFilled className="size-6 text-destructive" />
              </motion.span>
            </motion.button>
          ) : (
            <motion.div
              layoutId="container"
                transition={sharedTransition}
              style={{borderRadius:28}}
              className="absolute right-0 bottom-10 flex w-full max-w-xs flex-col gap-6 border bg-card text-card-foreground shadow-lg sm:right-10 p-6 text-lg"
            >
              <div className="flex items-start justify-between">
                <motion.p
                initial={{ filter:"blur(10px)"}}
                animate={{ filter: "blur(0px)"}}
                exit={{ filter: "blur(10px)"}}
                transition={sharedTransition}
                 className="max-w-[80%] leading-snug">
                  Are you sure you want to delete this item?
                </motion.p>
                <button
                  aria-label="Cancel deletion"
                  className="flex cursor-pointer items-center justify-center rounded-full bg-muted p-1 text-muted-foreground hover:text-foreground"
                  onClick={(e) => {
                    e.stopPropagation();
                    setOpen(false);
                  }}
                >
                  <IconX className="size-3.5" />
                </button>
              </div>

              <motion.button className="flex items-center justify-between gap-2 rounded-full bg-destructive/10 px-5 py-3 font-medium text-destructive">
                Delete Item
                <motion.span
                  layoutId="icon"
                  transition={sharedTransition}
                  className="flex size-6 shrink-0 items-center justify-center leading-none"
                >
                  <IconTrashFilled className="size-6 text-destructive" />
                </motion.span>
              </motion.button>
            </motion.div>
          )}
        </AnimatePresence>
      </LayoutGroup>
    </div>
  );
}

