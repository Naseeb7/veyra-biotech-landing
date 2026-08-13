"use client";

import { motion } from "framer-motion";
import { useA11yPreferences } from "@/components/A11yPreferences";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useEffect, useRef, useState } from "react";

gsap.registerPlugin(ScrollTrigger);

const PIN_DISTANCE = 2.5;

const stages = ["Observe", "Decode", "Transform"];

export function Innovation() {
  const sectionRef = useRef<HTMLElement>(null);
  const [activeStage, setActiveStage] = useState(0);
  const { reduceMotion } = useA11yPreferences();

  useEffect(() => {
    if (reduceMotion) {
      return;
    }

    const mediaQuery = gsap.matchMedia();

    mediaQuery.add(
      "(min-width: 768px)",
      () => {
        const section = sectionRef.current;

        if (!section) return;

        let lastStage = -1;

        ScrollTrigger.create({
          trigger: section,
          start: "top top",
          end: () => `+=${window.innerHeight * PIN_DISTANCE}`,
          pin: true,
          pinSpacing: true,
          anticipatePin: 1,
          invalidateOnRefresh: true,

          onUpdate: (self) => {
            const nextStage =
              self.progress < 0.33 ? 0 : self.progress < 0.66 ? 1 : 2;

            if (nextStage === lastStage) return;

            lastStage = nextStage;
            setActiveStage(nextStage);
          },
        });
      },
    );

    return () => {
      mediaQuery.revert();
    };
  }, [reduceMotion]);

  return (
    <section
      ref={sectionRef}
      id="approach"
      className="border-t border-border py-16 md:py-32 lg:py-32"
      aria-labelledby="innovation-title"
    >
      <div className="grid gap-12 lg:grid-cols-12 lg:gap-8">
        <motion.div
          className="lg:col-start-5 lg:col-span-8"
          initial={reduceMotion ? false : { opacity: 0, y: 20 }}
          animate={reduceMotion ? { opacity: 1, y: 0 } : undefined}
          whileInView={reduceMotion ? undefined : { opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{
            duration: 0.6,
            ease: "easeOut",
          }}
        >
          <h2
            id="innovation-title"
            className="m-0 max-w-4xl text-5xl font-medium leading-none tracking-tight text-foreground md:text-6xl lg:text-7xl"
          >
            Biology is complex.
            <span className="block text-muted">
              Discovery shouldn&apos;t be.
            </span>
          </h2>
        </motion.div>
      </div>

      <div className="mt-24 lg:mt-40">
        <div className="grid gap-16 lg:grid-cols-12 lg:gap-8">
          <div className="lg:col-span-4">
            <p className="m-0 max-w-sm text-lg leading-relaxed text-muted">
              Veyra studies the living systems beneath the visible — tracing the
              signals, relationships, and patterns that shape biological
              possibility.
            </p>
          </div>

          <div className="lg:col-span-8">
            <p className="m-0 max-w-2xl text-2xl leading-tight tracking-tight text-foreground md:text-3xl">
              We begin with attention. Understand the system first, then find a
              more precise way forward.
            </p>

            <div className="mt-16 border-t border-accent pt-6 md:mt-24 md:pt-8">
              <div
                className="flex flex-col items-start gap-3 text-3xl font-medium leading-none tracking-tight md:flex-row md:flex-wrap md:items-baseline md:gap-x-4 md:gap-y-2 md:text-5xl"
                aria-label="Observe, Decode, Transform"
              >
                {stages.map((stage, index) => (
                  <div
                    key={stage}
                    className="flex flex-col items-start gap-3 md:contents"
                  >
                    <span
                      className={
                        index === activeStage
                          ? "text-foreground transition-colors duration-300 ease-out"
                          : "text-muted transition-colors duration-300 ease-out"
                      }
                    >
                      {stage}
                    </span>

                    {index < stages.length - 1 && (
                      <span className="text-accent" aria-hidden="true">
                        <span className="hidden md:inline">→</span>
                        <span className="md:hidden">↓</span>
                      </span>
                    )}
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
