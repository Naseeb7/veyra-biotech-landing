"use client";

import { motion } from "framer-motion";
import { useA11yPreferences } from "@/components/A11yPreferences";
import { Button } from "@/components/ui/Button";

export function FinalCta() {
  const { reduceMotion } = useA11yPreferences();

  return (
    <section
      id="final-cta"
      className="border-t border-border py-20 md:py-40 lg:py-48"
      aria-labelledby="final-cta-title"
    >
      <div className="flex flex-col gap-16 lg:flex-row lg:items-center lg:gap-20">
        <div className="lg:w-3/5">
          <motion.p
            className="m-0 mb-8 text-xs uppercase tracking-[0.2em] text-accent"
            initial={reduceMotion ? false : { opacity: 0 }}
            animate={reduceMotion ? { opacity: 1 } : undefined}
            whileInView={reduceMotion ? undefined : { opacity: 1 }}
            viewport={{ once: true, amount: 0.25 }}
            transition={{
              duration: 0.7,
              ease: "easeOut",
            }}
          >
            Look deeper
          </motion.p>

          <motion.h2
            id="final-cta-title"
            className="m-0 max-w-4xl text-5xl font-medium leading-none tracking-tight text-foreground md:text-7xl lg:text-8xl"
            initial={reduceMotion ? false : { opacity: 0, y: 28 }}
            animate={reduceMotion ? { opacity: 1, y: 0 } : undefined}
            whileInView={reduceMotion ? undefined : { opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.25 }}
            transition={{
              duration: 0.8,
              delay: 0.08,
              ease: "easeOut",
            }}
          >
            The next breakthrough starts at the smallest scale.
          </motion.h2>

          <motion.p
            className="m-0 mt-10 max-w-xl text-lg leading-relaxed text-muted md:mt-12"
            initial={reduceMotion ? false : { opacity: 0, y: 20 }}
            animate={reduceMotion ? { opacity: 1, y: 0 } : undefined}
            whileInView={reduceMotion ? undefined : { opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.25 }}
            transition={{
              duration: 0.8,
              delay: 0.18,
              ease: "easeOut",
            }}
          >
            See living systems more precisely, and move biological discovery
            forward with greater intention.
          </motion.p>
        </div>

        <motion.div
          className="lg:flex-1 lg:justify-items-end"
          initial={reduceMotion ? false : { opacity: 0, y: 32, scale: 0.97 }}
          animate={reduceMotion ? { opacity: 1, y: 0, scale: 1 } : undefined}
          whileInView={
            reduceMotion ? undefined : { opacity: 1, y: 0, scale: 1 }
          }
          viewport={{ once: true, amount: 0.2 }}
          transition={{
            duration: 0.9,
            delay: 0.28,
            ease: "easeOut",
          }}
        >
          <Button
            href="#research"
            variant="primary"
            size="large"
            className="group flex w-full max-w-md flex-col items-start justify-between gap-12 p-8 text-left md:p-10 lg:min-h-72 lg:p-12"
            icon={
              <span
                aria-hidden="true"
                className="self-end text-4xl transition-transform duration-200 group-hover:translate-x-1 group-hover:-translate-y-1"
              >
                ↗
              </span>
            }
          >
            <span className="text-xl md:text-2xl">Explore our research</span>
          </Button>
        </motion.div>
      </div>
    </section>
  );
}
