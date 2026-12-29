import {
  BufferAttribute,
  BufferGeometry,
  Color,
  DoubleSide,
  Mesh,
  MeshPhysicalMaterial,
  OrthographicCamera,
  Plane,
  PMREMGenerator,
  Scene,
  Vector3,
  WebGLRenderer,
} from 'three'
import { RoomEnvironment } from 'three/examples/jsm/environments/RoomEnvironment.js'

const SEGMENTS = 200
const RING = 12
const UP = new Vector3(0, 1, 0)
const FRONT = [new Plane(new Vector3(0, 0, 1), 0)]
const BACK = [new Plane(new Vector3(0, 0, -1), 0)]

/** Paths use a box 2 units tall; x grows with the canvas aspect ratio. */
const PATHS = {
  // One and a half turns around a cone: a long tail, then tighter toward the tip.
  wrap(t, _aspect, out) {
    const angle = -0.12 * Math.PI + t * Math.PI * 3.05
    const tail = Math.max(0, 1 - t / 0.2)
    const r = 0.43 + 0.42 * tail * tail - 0.17 * t
    return out.set(Math.cos(angle) * r, 0.27 - 0.92 * t - 0.14 * t * t, Math.sin(angle) * r)
  },
  // Tighter coil used around the scoops of the live cone.
  coil(t, _aspect, out) {
    const angle = 0.1 * Math.PI + t * Math.PI * 3.2
    const r = 0.8 + 0.05 * Math.sin(t * 9)
    return out.set(Math.cos(angle) * r, 0.56 - 1.1 * t, Math.sin(angle) * r)
  },
  infinity(t, aspect, out) {
    const a = Math.PI * 0.5 + t * Math.PI * 2.06
    const k = 1 + Math.sin(a) ** 2
    const s = Math.min(1.35, aspect * 0.86)
    const x = (s * Math.cos(a)) / k
    const y = (s * 1.25 * Math.sin(a) * Math.cos(a)) / k
    return out.set(x * 0.97 - y * 0.24, y * 0.97 + x * 0.24, Math.sin(a) * 0.35)
  },
  wave(t, aspect, out) {
    const x = (t * 2 - 1) * aspect * 1.04
    return out.set(x, 0.12 * Math.cos(t * 3) - 0.34 * Math.sin(t * 5.4 - 0.9), Math.cos(t * 9.5 + 0.5))
  },
}
const WIDTHS = { wrap: 0.085, coil: 0.075, infinity: 0.13, wave: 0.1 }

let shared = null

function getShared() {
  if (shared) return shared
  const renderer = new WebGLRenderer({ alpha: true, antialias: true, preserveDrawingBuffer: true })
  const pmrem = new PMREMGenerator(renderer)
  const environment = pmrem.fromScene(new RoomEnvironment(), 0.02).texture
  pmrem.dispose()
  shared = { renderer, environment, width: 0, height: 0 }
  return shared
}

function fillGeometry(geometry, path, aspect, start, end, width) {
  const position = geometry.attributes.position
  const p = new Vector3()
  const q = new Vector3()
  const tangent = new Vector3()
  const side = new Vector3()
  const normal = new Vector3()
  const span = Math.max(1e-4, end - start)

  for (let i = 0; i <= SEGMENTS; i += 1) {
    const k = i / SEGMENTS
    const t = start + span * k
    path(t, aspect, p)
    path(t + 0.002, aspect, q)
    tangent.subVectors(q, p).normalize()
    side.copy(UP).addScaledVector(normal.set(p.x, 0, p.z), 0.7)
    side.addScaledVector(tangent, -side.dot(tangent)).normalize()
    normal.crossVectors(tangent, side)
    const taper = Math.sin(Math.PI * Math.min(1, Math.max(0, k))) ** 0.75
    const w = width * taper + 0.002
    const h = 0.014 * taper + 0.001
    for (let j = 0; j < RING; j += 1) {
      const a = (j / RING) * Math.PI * 2
      const c = Math.cos(a) * w
      const s = Math.sin(a) * h
      position.setXYZ(
        i * RING + j,
        p.x + side.x * c + normal.x * s,
        p.y + side.y * c + normal.y * s,
        p.z + side.z * c + normal.z * s,
      )
    }
  }
  position.needsUpdate = true
  geometry.computeVertexNormals()
}

function buildGeometry() {
  const geometry = new BufferGeometry()
  geometry.setAttribute('position', new BufferAttribute(new Float32Array((SEGMENTS + 1) * RING * 3), 3))
  const index = []
  for (let i = 0; i < SEGMENTS; i += 1) {
    for (let j = 0; j < RING; j += 1) {
      const a = i * RING + j
      const b = i * RING + ((j + 1) % RING)
      index.push(a, a + RING, b, b, a + RING, b + RING)
    }
  }
  geometry.setIndex(index)
  return geometry
}

/**
 * Renders a ribbon into two 2D canvases, one behind and one in front of the
 * page's own <img>, so the image itself never has to live inside WebGL.
 */
export function createRibbon({ variant, back, front, finish }) {
  const { renderer, environment } = getShared()
  const scene = new Scene()
  scene.environment = environment
  const geometry = buildGeometry()
  const material = new MeshPhysicalMaterial({ side: DoubleSide, metalness: 1, roughness: 0.1 })
  const mesh = new Mesh(geometry, material)
  // The shape changes every frame, so bounds cached from the first one would hide it.
  mesh.frustumCulled = false
  scene.add(mesh)
  const camera = new OrthographicCamera(-1, 1, 1, -1, -10, 10)
  camera.position.set(0, 0.22, 1)
  camera.lookAt(0, 0, 0)

  const api = {
    /** Polished metal, or a glossy sauce in one of the drizzle colours. */
    setFinish({ color, metal }) {
      material.color = new Color(color)
      material.metalness = metal ? 1 : 0.1
      material.roughness = metal ? 0.1 : 0.24
      material.envMapIntensity = metal ? 1.25 : 1
      material.clearcoat = metal ? 0 : 1
    },
    render(start, end) {
      const ratio = Math.min(window.devicePixelRatio || 1, 2)
      const w = Math.round(back.clientWidth * ratio)
      const h = Math.round(back.clientHeight * ratio)
      if (!w || !h) return
      if (w > shared.width || h > shared.height) {
        shared.width = Math.max(w, shared.width)
        shared.height = Math.max(h, shared.height)
        renderer.setSize(shared.width, shared.height, false)
      }
      const aspect = w / h
      camera.left = -aspect
      camera.right = aspect
      camera.updateProjectionMatrix()
      const visible = end - start > 0.004
      if (visible) fillGeometry(geometry, PATHS[variant], aspect, start, end, WIDTHS[variant])

      for (const [canvas, planes] of [[back, BACK], [front, FRONT]]) {
        if (canvas.width !== w || canvas.height !== h) {
          canvas.width = w
          canvas.height = h
        }
        const context = canvas.getContext('2d')
        context.clearRect(0, 0, w, h)
        if (!visible) continue
        renderer.clippingPlanes = planes
        renderer.setViewport(0, 0, w, h)
        renderer.clear()
        renderer.render(scene, camera)
        context.drawImage(renderer.domElement, 0, shared.height - h, w, h, 0, 0, w, h)
      }
    },
    dispose() {
      geometry.dispose()
      material.dispose()
    },
  }
  api.setFinish(finish)
  return api
}
