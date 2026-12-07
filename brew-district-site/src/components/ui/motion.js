/** Shared motion presets. */

export const EASE = [0.16, 1, 0.3, 1]

/**
 * Product pop: a cut out springs up out of its well when the parent card
 * scrolls into view. Pass a delay through `custom` to stagger a row.
 * With reduced motion, MotionConfig keeps only the fade.
 */
export const POP = {
  hidden: { opacity: 0, y: 64, scale: 0.55 },
  show: (delay = 0) => ({
    opacity: 1,
    y: 0,
    scale: 1,
    transition: {
      type: 'spring',
      stiffness: 230,
      damping: 15,
      mass: 0.9,
      delay,
      opacity: { duration: 0.25, delay },
    },
  }),
}
