"use client";

import { motion, useMotionValue, useSpring, useTransform } from "framer-motion";
import { useA11yPreferences } from "@/components/A11yPreferences";
import { useEffect, useState } from "react";

export function CellularVisual() {
  const { reduceMotion } = useA11yPreferences();
  const [finePointer, setFinePointer] = useState(false);
  const pointerX = useMotionValue(0);
  const pointerY = useMotionValue(0);

  const springX = useSpring(pointerX, {
    stiffness: 75,
    damping: 20,
    mass: 0.8,
  });

  const springY = useSpring(pointerY, {
    stiffness: 75,
    damping: 20,
    mass: 0.8,
  });

  const rotateY = useTransform(springX, [-1, 1], [-7, 7]);
  const rotateX = useTransform(springY, [-1, 1], [5, -5]);
  const cellX = useTransform(springX, [-1, 1], [-8, 8]);
  const cellY = useTransform(springY, [-1, 1], [-6, 6]);

  const innerX = useTransform(springX, [-1, 1], [-14, 14]);
  const innerY = useTransform(springY, [-1, 1], [-10, 10]);

  const nucleusX = useTransform(springX, [-1, 1], [-42, 42]);
  const nucleusY = useTransform(springY, [-1, 1], [-28, 28]);
  const shouldAnimate = finePointer && !reduceMotion;

  useEffect(() => {
    const mediaQuery = window.matchMedia("(hover: hover) and (pointer: fine)");
    const updatePointerCapability = () => setFinePointer(mediaQuery.matches);

    updatePointerCapability();
    mediaQuery.addEventListener("change", updatePointerCapability);

    return () => {
      mediaQuery.removeEventListener("change", updatePointerCapability);
    };
  }, []);

  useEffect(() => {
    if (!shouldAnimate) {
      pointerX.set(0);
      pointerY.set(0);
      return;
    }

    const handlePointerMove = (event: PointerEvent) => {
      if (event.pointerType !== "mouse") return;

      pointerX.set((event.clientX / window.innerWidth) * 2 - 1);
      pointerY.set((event.clientY / window.innerHeight) * 2 - 1);
    };

    const reset = () => {
      pointerX.set(0);
      pointerY.set(0);
    };

    window.addEventListener("pointermove", handlePointerMove, {
      passive: true,
    });
    window.addEventListener("blur", reset);
    window.addEventListener("mouseleave", reset);

    return () => {
      window.removeEventListener("pointermove", handlePointerMove);
      window.removeEventListener("blur", reset);
      window.removeEventListener("mouseleave", reset);
    };
  }, [pointerX, pointerY, shouldAnimate]);

  return (
    <div
      className="pointer-events-none relative aspect-square w-full max-w-3xl perspective-distant"
      aria-hidden="true"
    >
      <motion.div
        className="relative h-full w-full"
        style={
          shouldAnimate
            ? {
                rotateX,
                rotateY,
                x: cellX,
                y: cellY,
                transformStyle: "preserve-3d",
              }
            : { transformStyle: "preserve-3d" }
        }
        animate={{
          rotateZ: shouldAnimate ? [-1.5, 1.5, -1.5] : 0,
          scale: shouldAnimate ? [1, 1.012, 1] : 1,
        }}
        transition={
          shouldAnimate
            ? {
                rotateZ: {
                  duration: 14,
                  repeat: Infinity,
                  ease: "easeInOut",
                },
                scale: {
                  duration: 10,
                  repeat: Infinity,
                  ease: "easeInOut",
                },
              }
            : undefined
        }
      >
        <svg
          viewBox="0 0 800 800"
          className="h-full w-full overflow-visible"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
        >
          <defs>
            <radialGradient id="cell-body" cx="35%" cy="28%" r="76%">
              <stop offset="0" stopColor="var(--color-foreground)" stopOpacity="0.72" />
              <stop offset="0.22" stopColor="var(--color-accent)" stopOpacity="0.58" />
              <stop offset="0.55" stopColor="var(--color-accent)" stopOpacity="0.3" />
              <stop offset="0.82" stopColor="var(--color-accent)" stopOpacity="0.12" />
              <stop offset="1" stopColor="var(--color-accent)" stopOpacity="0" />
            </radialGradient>

            <radialGradient id="cell-depth" cx="45%" cy="38%" r="65%">
              <stop offset="0" stopColor="var(--color-accent)" stopOpacity="0.34" />
              <stop offset="0.5" stopColor="var(--color-accent)" stopOpacity="0.16" />
              <stop offset="1" stopColor="var(--color-background)" stopOpacity="0" />
            </radialGradient>

            <radialGradient id="cell-nucleus" cx="32%" cy="28%" r="75%">
              <stop offset="0" stopColor="var(--color-foreground)" stopOpacity="0.76" />
              <stop offset="0.3" stopColor="var(--color-accent)" stopOpacity="0.52" />
              <stop offset="0.7" stopColor="var(--color-accent)" stopOpacity="0.2" />
              <stop offset="1" stopColor="var(--color-accent)" stopOpacity="0" />
            </radialGradient>

            <linearGradient id="membrane" x1="110" y1="110" x2="690" y2="690">
              <stop offset="0" stopColor="var(--color-foreground)" stopOpacity="0.7" />
              <stop offset="0.25" stopColor="var(--color-accent)" stopOpacity="0.28" />
              <stop offset="0.55" stopColor="var(--color-accent)" stopOpacity="0.08" />
              <stop offset="0.82" stopColor="var(--color-accent)" stopOpacity="0.4" />
              <stop offset="1" stopColor="var(--color-foreground)" stopOpacity="0.16" />
            </linearGradient>

            <filter
              id="large-glow"
              x="-50%"
              y="-50%"
              width="200%"
              height="200%"
            >
              <feGaussianBlur stdDeviation="22" />
            </filter>

            <filter id="soft-glow" x="-50%" y="-50%" width="200%" height="200%">
              <feGaussianBlur stdDeviation="9" />
            </filter>

            <filter
              id="tiny-glow"
              x="-100%"
              y="-100%"
              width="300%"
              height="300%"
            >
              <feGaussianBlur stdDeviation="4" />
            </filter>

            <clipPath id="cell-shape">
              <path d="M405 58C493 53 588 86 653 148C716 208 749 298 738 386C727 478 682 572 611 641C539 711 443 744 349 730C254 716 165 672 110 600C57 531 43 438 63 350C84 260 137 177 213 119C268 77 335 61 405 58Z" />
            </clipPath>
          </defs>

          <path
            d="M405 88C494 82 580 115 640 171C700 228 728 309 716 388C704 476 662 558 597 621C531 684 445 716 357 704C269 692 184 652 132 585C83 521 70 435 88 354C107 274 155 201 225 147C276 108 340 92 405 88Z"
            fill="var(--color-accent)"
            fillOpacity="0.08"
            filter="url(#large-glow)"
          />

          <path
            d="M405 58C493 53 588 86 653 148C716 208 749 298 738 386C727 478 682 572 611 641C539 711 443 744 349 730C254 716 165 672 110 600C57 531 43 438 63 350C84 260 137 177 213 119C268 77 335 61 405 58Z"
            fill="url(#cell-body)"
            stroke="url(#membrane)"
            strokeWidth="2.5"
          />

          <path
            d="M391 102C466 94 546 116 605 165C661 211 689 281 685 355C680 434 643 509 584 568C526 627 447 657 368 649C287 641 211 606 166 545C122 485 111 409 128 338C146 265 191 203 252 157C294 126 343 108 391 102Z"
            fill="url(#cell-depth)"
            fillOpacity="0.65"
            stroke="var(--color-foreground)"
            strokeOpacity="0.1"
            strokeWidth="1.5"
          />

          <motion.g
            style={
              shouldAnimate
                ? {
                    x: innerX,
                    y: innerY,
                    transformOrigin: "400px 400px",
                  }
                : { transformOrigin: "400px 400px" }
            }
          >
            <path
              d="M190 341C238 291 292 278 338 304C366 320 366 353 338 374C300 402 246 397 204 371"
              stroke="var(--color-foreground)"
              strokeOpacity="0.2"
              strokeWidth="7"
              strokeLinecap="round"
            />

            <path
              d="M466 166C513 191 542 228 533 267C526 297 496 314 466 298"
              stroke="var(--color-foreground)"
              strokeOpacity="0.16"
              strokeWidth="7"
              strokeLinecap="round"
            />

            <path
              d="M492 516C544 476 596 475 620 510C640 540 621 571 580 581C536 592 502 570 492 538"
              stroke="var(--color-foreground)"
              strokeOpacity="0.17"
              strokeWidth="8"
              strokeLinecap="round"
            />

            <path
              d="M247 535C278 501 322 491 351 513C372 529 369 558 343 574C310 594 269 580 247 554"
              stroke="var(--color-foreground)"
              strokeOpacity="0.13"
              strokeWidth="6"
              strokeLinecap="round"
            />

            <ellipse
              cx="410"
              cy="394"
              rx="205"
              ry="180"
              fill="var(--color-accent)"
              fillOpacity="0.1"
              filter="url(#soft-glow)"
            />

            <motion.g
              style={
                shouldAnimate
                  ? {
                      x: nucleusX,
                      y: nucleusY,
                      transformOrigin: "400px 400px",
                    }
                  : { transformOrigin: "400px 400px" }
              }
            >
              <path
                d="M469 246C530 264 563 316 552 378C542 435 505 478 451 492C393 507 332 483 307 434C282 385 299 323 342 283C376 251 424 232 469 246Z"
                fill="url(#cell-nucleus)"
                fillOpacity="0.68"
                stroke="var(--color-foreground)"
                strokeOpacity="0.2"
                strokeWidth="2"
              />

              <path
                d="M443 292C480 303 499 329 494 359C490 388 466 408 436 410C405 412 377 393 372 365C367 336 386 307 412 296C423 291 432 289 443 292Z"
                fill="var(--color-foreground)"
                fillOpacity="0.1"
                filter="url(#soft-glow)"
              />

              <ellipse
                cx="423"
                cy="337"
                rx="35"
                ry="25"
                fill="var(--color-foreground)"
                fillOpacity="0.22"
                filter="url(#tiny-glow)"
              />
            </motion.g>

            <g fill="var(--color-foreground)">
              <ellipse
                cx="236"
                cy="258"
                rx="11"
                ry="6"
                transform="rotate(-28 236 258)"
                fillOpacity="0.34"
              />
              <ellipse
                cx="592"
                cy="317"
                rx="13"
                ry="7"
                transform="rotate(22 592 317)"
                fillOpacity="0.28"
              />
              <ellipse
                cx="275"
                cy="571"
                rx="12"
                ry="6"
                transform="rotate(20 275 571)"
                fillOpacity="0.25"
              />
              <ellipse
                cx="597"
                cy="550"
                rx="10"
                ry="5"
                transform="rotate(-25 597 550)"
                fillOpacity="0.3"
              />
            </g>
          </motion.g>

          <g clipPath="url(#cell-shape)">
            <path
              d="M118 327C157 203 274 112 393 92"
              stroke="var(--color-foreground)"
              strokeOpacity="0.32"
              strokeWidth="5"
              strokeLinecap="round"
            />
            <path
              d="M575 650C652 590 698 511 712 421"
              stroke="var(--color-foreground)"
              strokeOpacity="0.16"
              strokeWidth="6"
              strokeLinecap="round"
            />
            <path
              d="M97 474C92 421 99 377 116 337"
              stroke="var(--color-foreground)"
              strokeOpacity="0.12"
              strokeWidth="3"
              strokeLinecap="round"
            />
          </g>

          <g fill="var(--color-accent)">
            <circle cx="113" cy="304" r="5" fillOpacity="0.45" />
            <circle cx="683" cy="278" r="4" fillOpacity="0.32" />
            <circle cx="641" cy="638" r="5" fillOpacity="0.3" />
            <circle cx="184" cy="614" r="3" fillOpacity="0.38" />
          </g>
        </svg>
      </motion.div>
    </div>
  );
}
