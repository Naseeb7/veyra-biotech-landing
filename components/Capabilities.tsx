"use client";

import { useA11yPreferences } from "@/components/A11yPreferences";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useEffect, useRef } from "react";

gsap.registerPlugin(ScrollTrigger);

const capabilities = [
  {
    number: "01",
    title: "Cellular Research",
    description:
      "Understanding cellular behavior, biological signals, and interactions at microscopic scale.",
  },
  {
    number: "02",
    title: "Precision Therapeutics",
    description:
      "Using biological understanding to explore more targeted and precise therapeutic possibilities.",
  },
  {
    number: "03",
    title: "Biological Discovery",
    description:
      "Connecting complex biological systems to uncover meaningful opportunities for research and development.",
  },
];

export function Capabilities() {
  const sectionRef = useRef<HTMLElement>(null);
  const itemContentRefs = useRef<(HTMLDivElement | null)[]>([]);
  const { reduceMotion } = useA11yPreferences();

  useEffect(() => {
    const section = sectionRef.current;
    const itemContents = itemContentRefs.current.filter(
      (item): item is HTMLDivElement => item !== null,
    );

    if (!section || itemContents.length !== capabilities.length) {
      return;
    }

    if (reduceMotion) {
      gsap.set(itemContents, { clearProps: "transform" });
      return;
    }

    const mediaQuery = gsap.matchMedia();

    mediaQuery.add(
      "(min-width: 768px)",
      () => {
        const context = gsap.context(() => {
          gsap.set(itemContents, {
            yPercent: -100,
          });

          const timeline = gsap.timeline({
            scrollTrigger: {
              trigger: section,
              start: "top -10%",
              end: () => `+=${window.innerHeight * capabilities.length}`,
              pin: true,
              pinSpacing: true,
              scrub: true,
              anticipatePin: 1,
              invalidateOnRefresh: true,
            },
          });

          itemContents.forEach((item, index) => {
            timeline.to(
              item,
              {
                yPercent: 0,
                duration: 1,
                ease: "none",
              },
              index,
            );
          });
        }, section);

        return () => {
          context.revert();
        };
      },
    );

    return () => {
      mediaQuery.revert();
    };
  }, [reduceMotion]);

  return (
    <section
      ref={sectionRef}
      id="capabilities"
      className="border-t border-border py-16 md:py-32 lg:py-40"
      aria-labelledby="capabilities-title"
    >
      <div className="grid gap-10 lg:grid-cols-12 lg:gap-8">
        <div className="lg:col-span-4">
          <p className="m-0 max-w-xs text-lg leading-relaxed text-muted">
            Three connected capabilities bring biological understanding closer
            to action.
          </p>
        </div>

        <div className="lg:col-span-8">
          <h2
            id="capabilities-title"
            className="m-0 max-w-4xl text-5xl font-medium leading-none tracking-tight text-foreground md:text-6xl lg:text-7xl"
          >
            From biological signal
            <span className="block text-muted">to meaningful possibility.</span>
          </h2>
        </div>
      </div>

      <ol className="m-0 mt-24 list-none p-0 lg:mt-40">
        {capabilities.map((capability, index) => (
          <li key={capability.number} className="overflow-hidden">
            <div
              ref={(item) => {
                itemContentRefs.current[index] = item;
              }}
              className="flex flex-col gap-6 border-t border-border py-8 last:border-b md:flex-row md:items-start md:gap-8 md:py-10"
            >
              <span className="text-xs text-accent md:w-8">
                {capability.number}
              </span>

              <h3 className="m-0 text-3xl font-medium leading-none tracking-tight text-foreground md:w-5/12 md:text-4xl lg:text-5xl">
                {capability.title}
              </h3>

              <p className="m-0 max-w-md text-base leading-relaxed text-muted md:ml-auto md:w-5/12">
                {capability.description}
              </p>
            </div>
          </li>
        ))}
      </ol>
    </section>
  );
}
