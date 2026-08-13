"use client";

import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useA11yPreferences } from "@/components/A11yPreferences";
import { useEffect, useRef } from "react";

gsap.registerPlugin(ScrollTrigger);

export function Impact() {
  const sectionRef = useRef<HTMLElement>(null);
  const firstLineRef = useRef<HTMLSpanElement>(null);
  const secondLineRef = useRef<HTMLSpanElement>(null);
  const { reduceMotion } = useA11yPreferences();

  useEffect(() => {
    const section = sectionRef.current;
    const firstLine = firstLineRef.current;
    const secondLine = secondLineRef.current;

    if (!section || !firstLine || !secondLine) return;

    if (reduceMotion) {
      gsap.set([firstLine, secondLine], { clearProps: "clipPath" });
      return;
    }

    const context = gsap.context(() => {
      gsap.set([firstLine, secondLine], {
        clipPath: "inset(0 100% 0 0)",
      });

      gsap
        .timeline({
          scrollTrigger: {
            trigger: section,
            start: "top 80%",
            once: true,
          },
        })
        .to(firstLine, {
          clipPath: "inset(0 0% 0 0)",
          duration: 1.0,
          ease: "power3.out",
        })
        .to(
          secondLine,
          {
            clipPath: "inset(0 0% 0 0)",
            duration: 1.0,
            ease: "power3.out",
          },
          "-=0.55",
        );
    }, section);

    return () => {
      context.revert();
    };
  }, [reduceMotion]);

  return (
    <section
      ref={sectionRef}
      id="impact"
      className="border-t border-border py-16 md:py-32"
      aria-labelledby="impact-title"
    >
      <div className="grid gap-10 lg:grid-cols-12 lg:gap-8">
        <div className="lg:col-span-4">
          <p className="m-0 max-w-xs text-lg leading-relaxed text-muted">
            A clearer view of living systems opens a more precise way forward.
          </p>
        </div>

        <div className="lg:col-span-8">
          <h2
            id="impact-title"
            className="m-0 max-w-4xl text-5xl font-medium leading-none tracking-tight text-foreground md:text-6xl lg:text-7xl"
          >
            <span ref={firstLineRef} className="block">
              Understanding life more precisely
            </span>

            <span ref={secondLineRef} className="block text-muted">
              makes better intervention possible.
            </span>
          </h2>
        </div>
      </div>
    </section>
  );
}
