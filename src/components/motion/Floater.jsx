/**
 * Positions one drifting ingredient. x and y are percentages of the scene,
 * size is a share of its width, depth sets how far it travels in transitions.
 * The image itself stays in the calling section so it can be replaced there.
 * data-crowded marks the spots that phones need for the copy and the badge.
 */
export default function Floater({ x, y, size, depth = 1, blur = 0, turn = 0, children }) {
  return (
    <span
      className="floater"
      data-depth={depth}
      data-crowded={y > 50 || (y < 26 && x > 66) || undefined}
      style={{ '--x': x, '--y': y, '--size': size, '--blur': `${blur}px`, '--turn': `${turn}deg`, '--beat': `${5 + depth * 2}s` }}
    >
      <span className="floater-bob">{children}</span>
    </span>
  )
}
