"use client";

import { motion, useMotionValue, useSpring, useTransform } from "framer-motion";
import type { PointerEvent as ReactPointerEvent } from "react";
import { useRef } from "react";

export function CellularVisual() {
  const containerRef = useRef<HTMLDivElement>(null);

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

  const rotateY = useTransform(springX, [-1, 1], [-9, 9]);
  const rotateX = useTransform(springY, [-1, 1], [7, -7]);

  const cellX = useTransform(springX, [-1, 1], [-12, 12]);
  const cellY = useTransform(springY, [-1, 1], [-9, 9]);

  const innerX = useTransform(springX, [-1, 1], [-20, 20]);
  const innerY = useTransform(springY, [-1, 1], [-14, 14]);

  const nucleusX = useTransform(springX, [-1, 1], [-30, 30]);
  const nucleusY = useTransform(springY, [-1, 1], [-20, 20]);

  const handlePointerMove = (event: ReactPointerEvent<HTMLDivElement>) => {
    if (event.pointerType !== "mouse") return;

    const bounds = containerRef.current?.getBoundingClientRect();

    if (!bounds) return;

    const x = ((event.clientX - bounds.left) / bounds.width) * 2 - 1;

    const y = ((event.clientY - bounds.top) / bounds.height) * 2 - 1;

    pointerX.set(Math.max(-1, Math.min(1, x)));
    pointerY.set(Math.max(-1, Math.min(1, y)));
  };

  const handlePointerLeave = () => {
    pointerX.set(0);
    pointerY.set(0);
  };

  return (
    <div
      ref={containerRef}
      className="pointer-events-auto absolute inset-0 flex items-center justify-center overflow-visible"
      style={{ perspective: "1400px" }}
      onPointerMove={handlePointerMove}
      onPointerLeave={handlePointerLeave}
      aria-hidden="true"
    >
      <motion.div
        className="
  relative
  aspect-square
  w-[min(100%,820px)]
  max-w-[820px]
  sm:max-w-[560px]
  md:max-w-[620px]
  lg:max-w-[700px]
  xl:max-w-[760px]
  2xl:max-w-[820px]
"
        style={{
          rotateX,
          rotateY,
          x: cellX,
          y: cellY,
          transformStyle: "preserve-3d",
        }}
        animate={{
          rotateZ: [-1.5, 1.5, -1.5],
          scale: [1, 1.012, 1],
        }}
        transition={{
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
        }}
      >
        <svg
          viewBox="0 0 800 800"
          className="h-full w-full overflow-visible"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
        >
          <defs>
            {/* Main cellular body */}
            <radialGradient id="cell-body" cx="35%" cy="28%" r="76%">
              <stop offset="0" stopColor="#e7f3d3" stopOpacity="0.72" />
              <stop offset="0.22" stopColor="#c5dfa8" stopOpacity="0.58" />
              <stop offset="0.55" stopColor="#a8c78d" stopOpacity="0.3" />
              <stop offset="0.82" stopColor="#a8c78d" stopOpacity="0.12" />
              <stop offset="1" stopColor="#a8c78d" stopOpacity="0" />
            </radialGradient>

            {/* Deep internal volume */}
            <radialGradient id="cell-depth" cx="45%" cy="38%" r="65%">
              <stop offset="0" stopColor="#d8ebbe" stopOpacity="0.34" />
              <stop offset="0.5" stopColor="#a8c78d" stopOpacity="0.16" />
              <stop offset="1" stopColor="#0b0c0b" stopOpacity="0" />
            </radialGradient>

            {/* Nucleus */}
            <radialGradient id="cell-nucleus" cx="32%" cy="28%" r="75%">
              <stop offset="0" stopColor="#f0f7e7" stopOpacity="0.76" />
              <stop offset="0.3" stopColor="#cfe4b1" stopOpacity="0.52" />
              <stop offset="0.7" stopColor="#a8c78d" stopOpacity="0.2" />
              <stop offset="1" stopColor="#a8c78d" stopOpacity="0" />
            </radialGradient>

            <linearGradient id="membrane" x1="110" y1="110" x2="690" y2="690">
              <stop offset="0" stopColor="#f0f7e7" stopOpacity="0.7" />
              <stop offset="0.25" stopColor="#cfe4b1" stopOpacity="0.28" />
              <stop offset="0.55" stopColor="#a8c78d" stopOpacity="0.08" />
              <stop offset="0.82" stopColor="#a8c78d" stopOpacity="0.4" />
              <stop offset="1" stopColor="#dcebc9" stopOpacity="0.16" />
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

          {/* Ambient halo */}
          <path
            d="M405 88C494 82 580 115 640 171C700 228 728 309 716 388C704 476 662 558 597 621C531 684 445 716 357 704C269 692 184 652 132 585C83 521 70 435 88 354C107 274 155 201 225 147C276 108 340 92 405 88Z"
            fill="#a8c78d"
            fillOpacity="0.08"
            filter="url(#large-glow)"
          />

          {/* Outer membrane */}
          <path
            d="M405 58C493 53 588 86 653 148C716 208 749 298 738 386C727 478 682 572 611 641C539 711 443 744 349 730C254 716 165 672 110 600C57 531 43 438 63 350C84 260 137 177 213 119C268 77 335 61 405 58Z"
            fill="url(#cell-body)"
            stroke="url(#membrane)"
            strokeWidth="2.5"
          />

          {/* Glass-like inner membrane */}
          <path
            d="M391 102C466 94 546 116 605 165C661 211 689 281 685 355C680 434 643 509 584 568C526 627 447 657 368 649C287 641 211 606 166 545C122 485 111 409 128 338C146 265 191 203 252 157C294 126 343 108 391 102Z"
            fill="url(#cell-depth)"
            fillOpacity="0.65"
            stroke="#dcebc9"
            strokeOpacity="0.1"
            strokeWidth="1.5"
          />

          {/* Internal volume / parallax layer */}
          <motion.g
            style={{
              x: innerX,
              y: innerY,
              transformOrigin: "400px 400px",
            }}
          >
            {/* Organic internal folds */}
            <path
              d="M190 341C238 291 292 278 338 304C366 320 366 353 338 374C300 402 246 397 204 371"
              stroke="#dcebc9"
              strokeOpacity="0.2"
              strokeWidth="7"
              strokeLinecap="round"
            />

            <path
              d="M466 166C513 191 542 228 533 267C526 297 496 314 466 298"
              stroke="#eef6df"
              strokeOpacity="0.16"
              strokeWidth="7"
              strokeLinecap="round"
            />

            <path
              d="M492 516C544 476 596 475 620 510C640 540 621 571 580 581C536 592 502 570 492 538"
              stroke="#dcebc9"
              strokeOpacity="0.17"
              strokeWidth="8"
              strokeLinecap="round"
            />

            <path
              d="M247 535C278 501 322 491 351 513C372 529 369 558 343 574C310 594 269 580 247 554"
              stroke="#dcebc9"
              strokeOpacity="0.13"
              strokeWidth="6"
              strokeLinecap="round"
            />

            {/* Soft internal glow */}
            <ellipse
              cx="410"
              cy="394"
              rx="205"
              ry="180"
              fill="#a8c78d"
              fillOpacity="0.1"
              filter="url(#soft-glow)"
            />

            {/* Offset nucleus */}
            <motion.g
              style={{
                x: nucleusX,
                y: nucleusY,
                transformOrigin: "400px 400px",
              }}
            >
              <path
                d="M469 246C530 264 563 316 552 378C542 435 505 478 451 492C393 507 332 483 307 434C282 385 299 323 342 283C376 251 424 232 469 246Z"
                fill="url(#cell-nucleus)"
                fillOpacity="0.68"
                stroke="#e8f2da"
                strokeOpacity="0.2"
                strokeWidth="2"
              />

              <path
                d="M443 292C480 303 499 329 494 359C490 388 466 408 436 410C405 412 377 393 372 365C367 336 386 307 412 296C423 291 432 289 443 292Z"
                fill="#eff7e5"
                fillOpacity="0.1"
                filter="url(#soft-glow)"
              />

              <ellipse
                cx="423"
                cy="337"
                rx="35"
                ry="25"
                fill="#f2f8ea"
                fillOpacity="0.22"
                filter="url(#tiny-glow)"
              />
            </motion.g>

            {/* Small biological bodies */}
            <g fill="#e8f2da">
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

          {/* Membrane light sweep */}
          <g clipPath="url(#cell-shape)">
            <path
              d="M118 327C157 203 274 112 393 92"
              stroke="#f2f8ea"
              strokeOpacity="0.32"
              strokeWidth="5"
              strokeLinecap="round"
            />

            <path
              d="M575 650C652 590 698 511 712 421"
              stroke="#dcebc9"
              strokeOpacity="0.16"
              strokeWidth="6"
              strokeLinecap="round"
            />

            <path
              d="M97 474C92 421 99 377 116 337"
              stroke="#eef6df"
              strokeOpacity="0.12"
              strokeWidth="3"
              strokeLinecap="round"
            />
          </g>

          {/* A few floating biological particles */}
          <g fill="#a8c78d">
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
