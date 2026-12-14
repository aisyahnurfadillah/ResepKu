import { motion, useReducedMotion } from "framer-motion";
import { type ReactNode, useState } from "react";

export interface BounceCardItem {
  id: string;
  content: ReactNode;
  ariaLabel?: string;
  onClick?: () => void;
}

interface BounceCardsProps {
  items: BounceCardItem[];
  onActiveChange?: (id: string, index: number) => void;
  cardHeightClass?: string;
}

/**
 * React Bits-inspired Bounce Cards (reactbits.dev/components/bounce-cards):
 * - A fan of crisp white-framed cards that bounce into view with elastic spring physics.
 * - Hovering or focusing a card straightens it to 0deg, lifts it forward, and smoothly spreads
 *   sibling cards apart to the left and right.
 * - Automatically reflows into a tidy bounce grid on narrow mobile/tablet screens (< lg).
 */
export function BounceCards({
  items,
  onActiveChange,
  cardHeightClass = "h-[282px]",
}: BounceCardsProps) {
  const [hoveredIdx, setHoveredIdx] = useState<number | null>(null);
  const reduceMotion = useReducedMotion();

  const count = items.length;
  const isThree = count === 3;
  const cardWidth = isThree ? 278 : 244;
  const baseOffsets = isThree ? [-244, 0, 244] : [-278, -93, 93, 278];
  const baseRotations = isThree ? [-7, 0, 7] : [-7.5, -2.5, 2.5, 7.5];
  const pushDistance = isThree ? 64 : 66;

  const handleActivate = (idx: number) => {
    setHoveredIdx(idx);
    onActiveChange?.(items[idx].id, idx);
  };

  return (
    <div className="w-full overflow-x-clip">
      {/* Desktop Horizontal Fan Stage (lg+) */}
      <div
        onMouseLeave={() => setHoveredIdx(null)}
        className="relative hidden h-[338px] w-full items-center justify-center lg:flex"
      >
        {items.map((item, idx) => {
          const baseX = baseOffsets[idx] ?? 0;
          const baseRot = baseRotations[idx] ?? 0;
          const isHovered = hoveredIdx === idx;

          let targetX = baseX;
          let targetRot = baseRot;
          let targetScale = 1;
          let targetY = Math.abs(idx - (count - 1) / 2) * 5;
          let zIndex = 10 + idx;

          if (hoveredIdx !== null) {
            if (isHovered) {
              targetX = baseX;
              targetRot = 0;
              targetScale = 1.07;
              targetY = -12;
              zIndex = 30;
            } else if (idx < hoveredIdx) {
              targetX = baseX - pushDistance;
              targetRot = baseRot - 2.5;
              targetScale = 0.96;
              targetY = 6;
              zIndex = 10 + idx;
            } else {
              targetX = baseX + pushDistance;
              targetRot = baseRot + 2.5;
              targetScale = 0.96;
              targetY = 6;
              zIndex = 10 + (count - idx);
            }
          }

          return (
            <motion.div
              key={item.id}
              role="button"
              tabIndex={0}
              aria-label={item.ariaLabel}
              onMouseEnter={() => handleActivate(idx)}
              onFocus={() => handleActivate(idx)}
              onClick={() => {
                handleActivate(idx);
                item.onClick?.();
              }}
              onKeyDown={(e) => {
                if (e.key === "Enter" || e.key === " ") {
                  e.preventDefault();
                  handleActivate(idx);
                  item.onClick?.();
                }
              }}
              initial={
                reduceMotion
                  ? false
                  : { scale: 0.4, opacity: 0, x: baseX * 0.4, y: 24, rotate: baseRot * 1.4 }
              }
              whileInView={{
                scale: targetScale,
                opacity: 1,
                x: targetX,
                y: targetY,
                rotate: targetRot,
              }}
              viewport={{ once: true, amount: 0.25 }}
              animate={{
                scale: targetScale,
                opacity: 1,
                x: targetX,
                y: targetY,
                rotate: targetRot,
              }}
              transition={
                reduceMotion
                  ? { duration: 0.01 }
                  : {
                      type: "spring",
                      stiffness: 260,
                      damping: 20,
                      mass: 0.85,
                      delay: hoveredIdx === null ? idx * 0.04 : Math.abs(idx - hoveredIdx) * 0.03,
                    }
              }
              style={{ width: cardWidth, zIndex }}
              className={`absolute cursor-pointer overflow-hidden rounded-[24px] border-[5px] border-white bg-[#FAF8F4] shadow-[0_20px_44px_-14px_rgba(42,33,28,0.28)] ring-1 transition-shadow ${
                isHovered ? "ring-[#4A372C]/50 shadow-[0_28px_56px_-14px_rgba(42,33,28,0.38)]" : "ring-[#EAE2D8]"
              } ${cardHeightClass}`}
            >
              {item.content}
            </motion.div>
          );
        })}
      </div>

      {/* Mobile & Tablet Responsive Bounce Grid (< lg) */}
      <div className="grid gap-4 sm:grid-cols-2 lg:hidden">
        {items.map((item, idx) => {
          const isActive = hoveredIdx === idx;
          const restRot = idx % 2 === 0 ? -1.2 : 1.2;
          return (
            <motion.div
              key={item.id}
              role="button"
              tabIndex={0}
              aria-label={item.ariaLabel}
              onClick={() => {
                handleActivate(idx);
                item.onClick?.();
              }}
              onKeyDown={(e) => {
                if (e.key === "Enter" || e.key === " ") {
                  e.preventDefault();
                  handleActivate(idx);
                  item.onClick?.();
                }
              }}
              initial={reduceMotion ? false : { scale: 0.9, opacity: 0, y: 16 }}
              whileInView={{
                scale: isActive ? 1.02 : 1,
                opacity: 1,
                y: 0,
                rotate: isActive || reduceMotion ? 0 : restRot,
              }}
              viewport={{ once: true, amount: 0.15 }}
              transition={
                reduceMotion
                  ? { duration: 0.01 }
                  : { type: "spring", stiffness: 280, damping: 22, delay: idx * 0.05 }
              }
              className={`cursor-pointer overflow-hidden rounded-[22px] border-[4px] border-white bg-[#FAF8F4] shadow-[0_14px_32px_-12px_rgba(42,33,28,0.22)] ring-1 ${
                isActive ? "ring-[#4A372C]" : "ring-[#EAE2D8]"
              }`}
            >
              {item.content}
            </motion.div>
          );
        })}
      </div>
    </div>
  );
}
