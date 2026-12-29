const POINTS = 26
const DROPS = 6

/** x offset of the liquid edge at height v (0..1): long tongues plus small ripples. */
function edgeOffset(v, p, amp) {
  const tongues = Math.sin(v * 17 + 0.6) * 0.55 + Math.sin(v * 29 + p * 3.2) * 0.3
  return amp * (tongues + Math.sin(v * 7 - p * 2.4 + 1) * 0.55)
}

function edgePoints(w, h, p, dir, shift = 0) {
  const amp = Math.max(34, w * 0.055)
  const lead = -amp * 2 + (w + amp * 4) * p + shift
  return Array.from({ length: POINTS + 1 }, (_, i) => {
    const v = i / POINTS
    const x = lead + edgeOffset(v, p, amp)
    return [dir > 0 ? x : w - x, v * h]
  })
}

function curve(points) {
  let d = `L${points[0][0].toFixed(1)} ${points[0][1].toFixed(1)}`
  for (let i = 1; i < points.length - 1; i += 1) {
    const [x, y] = points[i]
    const mx = (x + points[i + 1][0]) / 2
    const my = (y + points[i + 1][1]) / 2
    d += `Q${x.toFixed(1)} ${y.toFixed(1)} ${mx.toFixed(1)} ${my.toFixed(1)}`
  }
  const last = points.at(-1)
  return `${d}L${last[0].toFixed(1)} ${last[1].toFixed(1)}`
}

/**
 * Draws one frame of the liquid wipe: clips `scene` to the wet side and moves
 * the two rim strokes and the droplets inside `svg`.
 */
export function drawLiquid({ scene, svg, progress, direction }) {
  const { clientWidth: w, clientHeight: h } = scene
  const start = direction > 0 ? 0 : w
  const body = curve(edgePoints(w, h, progress, direction))
  scene.style.clipPath = `path("M${start} 0${body}L${start} ${h}Z")`

  svg.style.visibility = progress > 0 && progress < 1 ? 'visible' : 'hidden'
  const [rimA, rimB] = svg.querySelectorAll('path')
  rimA.setAttribute('d', curve(edgePoints(w, h, progress, direction, -7)).replace('L', 'M'))
  rimB.setAttribute('d', curve(edgePoints(w, h, progress, direction, -17)).replace('L', 'M'))

  const drops = svg.querySelectorAll('circle')
  for (let i = 0; i < DROPS && i < drops.length; i += 1) {
    const v = (i + 0.4) / DROPS
    const [[x]] = [edgePoints(w, h, progress, direction)[Math.round(v * POINTS)]]
    const gap = (22 + ((i * 37) % 30)) * direction
    drops[i].setAttribute('cx', (x + gap).toFixed(1))
    drops[i].setAttribute('cy', (v * h).toFixed(1))
  }
}

export function clearLiquid(scene, svg) {
  scene.style.clipPath = ''
  svg.style.visibility = 'hidden'
}
