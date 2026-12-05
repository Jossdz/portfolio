export const reducedMotion = () => matchMedia("(prefers-reduced-motion: reduce)").matches;
export const coarsePointer = () => matchMedia("(hover: none) and (pointer: coarse)").matches;
