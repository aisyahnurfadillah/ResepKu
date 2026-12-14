import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { useEffect, useState } from "react";

interface SplashIntroLogoProps {
  playKey: number;
  onComplete?: () => void;
}

/**
 * Unhurried opening logo choreography inspired by Dribbble 27855832 (Spooky AI Companion):
 * 1. Glossy Warm Coffee droplet descends & squashes smoothly in the center (0 - 0.62s).
 * 2. Elastic spring bloom into the official ResepKu logo (/logo-resepku.png) with calm float & wordmark (0.62 - 2.55s).
 * 3. Smooth upward glide & dissolve revealing the chocolate ResepKu portfolio (2.55 - 3.25s).
 */
export function SplashIntroLogo({ playKey, onComplete }: SplashIntroLogoProps) {
  const reduceMotion = useReducedMotion();
  const [phase, setPhase] = useState<"drop" | "bloom" | "exit" | "done">(() =>
    reduceMotion ? "done" : "drop",
  );

  useEffect(() => {
    if (reduceMotion) {
      setPhase("done");
      onComplete?.();
      return;
    }

    setPhase("drop");

    const tBloom = window.setTimeout(() => setPhase("bloom"), 620);
    const tExit = window.setTimeout(() => setPhase("exit"), 2550);
    const tDone = window.setTimeout(() => {
      setPhase("done");
      onComplete?.();
    }, 3250);

    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setPhase("done");
        onComplete?.();
      }
    };
    window.addEventListener("keydown", onKeyDown);

    return () => {
      window.clearTimeout(tBloom);
      window.clearTimeout(tExit);
      window.clearTimeout(tDone);
      window.removeEventListener("keydown", onKeyDown);
    };
  }, [playKey, reduceMotion, onComplete]);

  return (
    <AnimatePresence>
      {phase !== "done" && (
        <motion.div
          key={`intro-${playKey}`}
          role="presentation"
          onClick={() => {
            setPhase("done");
            onComplete?.();
          }}
          initial={{ opacity: 1 }}
          animate={{ opacity: phase === "exit" ? 0 : 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.68, ease: [0.22, 1, 0.36, 1] }}
          className="fixed inset-0 z-[80] flex cursor-pointer flex-col items-center justify-center overflow-hidden bg-[#FAF8F4]"
        >
          {/* Soft Taste Cream ambient radial glow */}
          <motion.div
            aria-hidden="true"
            initial={{ opacity: 0, scale: 0.72 }}
            animate={{
              opacity: phase === "bloom" ? 0.9 : phase === "exit" ? 0 : 0.28,
              scale: phase === "bloom" ? 1.15 : 0.85,
            }}
            transition={{ duration: 1.0, ease: "easeOut" }}
            className="pointer-events-none absolute size-[380px] rounded-full bg-[radial-gradient(circle,rgba(223,176,132,0.36)_0%,rgba(241,196,174,0.22)_45%,transparent_72%)] blur-2xl sm:size-[500px]"
          />

          <div className="relative flex flex-col items-center">
            {/* Stage 1: Falling glossy Warm Coffee droplet (Dribbble 27855832 frame 1) */}
            {phase === "drop" && (
              <motion.div
                key="droplet"
                initial={{ y: -110, scaleX: 0.58, scaleY: 1.6, opacity: 0.2 }}
                animate={{
                  y: [-110, 8, 0],
                  scaleX: [0.58, 1.28, 0.94],
                  scaleY: [1.6, 0.7, 1.06],
                  opacity: 1,
                }}
                transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
                className="relative h-14 w-7 rounded-full shadow-[0_14px_30px_-6px_rgba(42,33,28,0.45)]"
                style={{
                  background:
                    "radial-gradient(circle at 35% 28%, #7C5C49 0%, #4A372C 45%, #211814 100%)",
                }}
              >
                <span
                  aria-hidden="true"
                  className="absolute left-1.5 top-2 h-4 w-1.5 rounded-full bg-white/45 blur-[0.5px]"
                />
              </motion.div>
            )}

            {/* Stage 2 & 3: Official ResepKu logo elastic bloom + gentle float + upward glide */}
            {(phase === "bloom" || phase === "exit") && (
              <motion.div
                key="emblem-stage"
                initial={{ scale: 0.3, y: 18, rotate: -8, opacity: 0.5 }}
                animate={
                  phase === "exit"
                    ? { scale: 0.4, y: -190, rotate: 0, opacity: 0 }
                    : {
                        scale: [0.3, 1.12, 0.96, 1.02, 1],
                        y: [18, -10, 2, -6, 0],
                        rotate: [-8, 5, -3, 1.5, 0],
                        opacity: 1,
                      }
                }
                transition={
                  phase === "exit"
                    ? { duration: 0.68, ease: [0.4, 0, 0.2, 1] }
                    : { duration: 1.35, ease: [0.22, 1, 0.36, 1] }
                }
                className="flex flex-col items-center"
              >
                <div className="relative flex size-32 items-center justify-center rounded-[34px] shadow-[0_28px_64px_-14px_rgba(42,33,28,0.42)] ring-2 ring-[#DFB084]/40 sm:size-36 sm:rounded-[38px]">
                  <img
                    src="/logo-resepku.png"
                    alt="Logo ResepKu"
                    width={144}
                    height={144}
                    className="size-full rounded-[34px] object-cover sm:rounded-[38px]"
                  />
                  {/* Subtle glossy top sheen */}
                  <div
                    aria-hidden="true"
                    className="pointer-events-none absolute inset-x-4 top-2 h-7 rounded-full bg-gradient-to-b from-white/25 to-transparent blur-[2px]"
                  />
                </div>

                {/* Clean Wordmark Reveal */}
                <motion.div
                  initial={{ opacity: 0, y: 12 }}
                  animate={
                    phase === "exit"
                      ? { opacity: 0, y: -14 }
                      : { opacity: 1, y: 0 }
                  }
                  transition={{ duration: 0.48, delay: phase === "exit" ? 0 : 0.35 }}
                  className="mt-5 text-center"
                >
                  <p className="font-resepku text-2xl font-bold tracking-tight text-[#2A211C] sm:text-3xl">
                    Resep<span className="text-[#7C5C49]">Ku</span>
                  </p>
                  <p className="mt-1 text-xs font-semibold uppercase tracking-[0.18em] text-[#7C5C49]">
                    UI/UX Portfolio
                  </p>
                </motion.div>
              </motion.div>
            )}
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
