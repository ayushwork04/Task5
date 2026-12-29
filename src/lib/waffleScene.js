import {
  BufferAttribute,
  BufferGeometry,
  DirectionalLight,
  DoubleSide,
  AmbientLight,
  Mesh,
  MeshStandardMaterial,
  OrthographicCamera,
  Scene,
  SRGBColorSpace,
  Texture,
  WebGLRenderer,
} from 'three'

const RADIAL = 24
const ANGULAR = 90
export const WEDGE = (104 * Math.PI) / 180
const FINAL_HALF_ANGLE = Math.asin(WEDGE / (Math.PI * 2 * 1.12))

/**
 * Rolls a flat waffle wedge into a cone. The surface is a true developable
 * cone at every step, so the grid pattern never stretches.
 * The texture is read from the page's <img>, and re-read whenever it loads.
 */
export function createWaffleRoll(canvas, image) {
  const renderer = new WebGLRenderer({ canvas, alpha: true, antialias: true })
  const scene = new Scene()
  scene.add(new AmbientLight(0xffffff, 2.1))
  const key = new DirectionalLight(0xffffff, 1.7)
  key.position.set(-2, 3, 4)
  scene.add(key)
  const camera = new OrthographicCamera(-1, 1, 1, -1, -10, 10)

  const count = (RADIAL + 1) * (ANGULAR + 1)
  const geometry = new BufferGeometry()
  geometry.setAttribute('position', new BufferAttribute(new Float32Array(count * 3), 3))
  const uv = new Float32Array(count * 2)
  const index = []
  for (let i = 0; i <= RADIAL; i += 1) {
    for (let j = 0; j <= ANGULAR; j += 1) {
      const n = i * (ANGULAR + 1) + j
      const phi = (j / ANGULAR - 0.5) * WEDGE
      const rho = (i / RADIAL) * 0.488
      uv[n * 2] = 0.5 + Math.sin(phi) * rho
      uv[n * 2 + 1] = 0.5 + Math.cos(phi) * rho
      if (i < RADIAL && j < ANGULAR) {
        const m = n + ANGULAR + 1
        index.push(n, m, n + 1, n + 1, m, m + 1)
      }
    }
  }
  geometry.setAttribute('uv', new BufferAttribute(uv, 2))
  geometry.setIndex(index)

  const texture = new Texture(image)
  texture.colorSpace = SRGBColorSpace
  const material = new MeshStandardMaterial({ map: texture, side: DoubleSide, roughness: 0.8, alphaTest: 0.4 })
  const mesh = new Mesh(geometry, material)
  mesh.frustumCulled = false
  scene.add(mesh)

  const refresh = () => {
    texture.image = image
    texture.needsUpdate = true
  }
  if (image.complete && image.naturalWidth) refresh()
  image.addEventListener('load', refresh)

  return {
    /** roll 0..1 bends the wedge; spin, x, y and scale place it (units: half canvas height). */
    render({ roll, spin, y, scale }) {
      const ratio = Math.min(window.devicePixelRatio || 1, 2)
      const w = canvas.clientWidth
      const h = canvas.clientHeight
      if (!w || !h) return
      renderer.setPixelRatio(ratio)
      renderer.setSize(w, h, false)
      camera.left = -w / h
      camera.right = w / h
      camera.updateProjectionMatrix()

      const beta = Math.PI / 2 + (FINAL_HALF_ANGLE - Math.PI / 2) * roll
      const sin = Math.sin(beta)
      const cos = Math.cos(beta)
      const position = geometry.attributes.position
      for (let i = 0; i <= RADIAL; i += 1) {
        for (let j = 0; j <= ANGULAR; j += 1) {
          const psi = ((j / ANGULAR - 0.5) * WEDGE) / sin
          const rho = i / RADIAL
          const lap = roll * 0.012 * (j / ANGULAR)
          const around = sin + lap
          // Axis is (0, cos, -sin); e1 is chosen so psi = 0 always points straight up.
          const c = around * Math.cos(psi)
          position.setXYZ(
            i * (ANGULAR + 1) + j,
            rho * around * Math.sin(psi),
            rho * (cos * cos + c * sin),
            rho * (-cos * sin + c * cos),
          )
        }
      }
      position.needsUpdate = true
      geometry.computeVertexNormals()
      mesh.rotation.set(roll * beta, 0, spin)
      mesh.position.set(0, y, 0)
      mesh.scale.setScalar(scale)
      renderer.render(scene, camera)
    },
    dispose() {
      image.removeEventListener('load', refresh)
      geometry.dispose()
      material.dispose()
      texture.dispose()
      renderer.dispose()
    },
  }
}
