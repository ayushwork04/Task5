/**
 * An irregular but fixed number from -1 to 1 for each index. Unlike a random
 * one it is the same every time, so a scroll position always looks the same.
 */
export function scatter(index) {
  const noise = Math.sin((index + 1) * 12.9898) * 43758.5453
  return (noise - Math.floor(noise)) * 2 - 1
}

/** Stagger function: starts the targets in a scattered order, `each` seconds apart on average. */
export const scatterDelay = (each) => (index, _, targets) => (scatter(index + 50) + 1) / 2 * each * targets.length
