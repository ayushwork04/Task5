import {
  AmbientLight,
  BufferAttribute,
  BufferGeometry,
  CylinderGeometry,
  DirectionalLight,
  DoubleSide,
  Mesh,
  MeshBasicMaterial,
  MeshStandardMaterial,
  OrthographicCamera,
  Scene,
  SRGBColorSpace,
  Texture,
  WebGLRenderer,
} from 'three'

const COLUMNS = 120
/** A label is as wide as the bottle is round. Lengths are in bottle radii. */
const LENGTH = Math.PI * 2
const HEIGHT = LENGTH / 3
/** Where the label sits on the bottle pictures, as shares of the picture's height. */
const BOTTLE = { radius: 0.1435, centre: 0.681, tilt: 0.077 }

const mix = (from, to, amount) => from + (to - from) * amount

/**
 * Wraps a flat label around a bottle. The paper only bends, so the print never stretches.
 * The texture is the middle third of the page's sheet <img>, and is re-read whenever it loads.
 */
export function createLabelWrap(canvas, sheet, bottle) {
  const renderer = new WebGLRenderer({ canvas, alpha: true, antialias: true })
  const scene = new Scene()
  scene.add(new AmbientLight(0xffffff, 1.9))
  const key = new DirectionalLight(0xffffff, 1.35)
  key.position.set(-2, 2, 5)
  scene.add(key)
  const camera = new OrthographicCamera(-1, 1, 1, -1, -5000, 5000)

  const geometry = new BufferGeometry()
  const uv = new Float32Array((COLUMNS + 1) * 4)
  const index = []
  for (let i = 0; i <= COLUMNS; i += 1) {
    uv.set([i / COLUMNS, 1 / 3, i / COLUMNS, 2 / 3], i * 4)
    const n = i * 2
    if (i < COLUMNS) index.push(n, n + 2, n + 1, n + 1, n + 2, n + 3)
  }
  geometry.setAttribute('position', new BufferAttribute(new Float32Array((COLUMNS + 1) * 6), 3))
  geometry.setAttribute('uv', new BufferAttribute(uv, 2))
  geometry.setIndex(index)

  const texture = new Texture(sheet)
  texture.colorSpace = SRGBColorSpace
  texture.anisotropy = renderer.capabilities.getMaxAnisotropy()
  const material = new MeshStandardMaterial({ map: texture, side: DoubleSide, roughness: 0.8 })
  const label = new Mesh(geometry, material)
  label.frustumCulled = false
  scene.add(label)

  // An invisible bottle: it hides the ends of the label once they are behind it.
  const solid = new CylinderGeometry(0.985, 0.985, HEIGHT * 1.6, 48)
  const hidden = new MeshBasicMaterial({ colorWrite: false })
  const body = new Mesh(solid, hidden)
  body.renderOrder = -1
  scene.add(body)

  const refresh = () => {
    texture.image = sheet
    texture.needsUpdate = true
  }
  if (sheet.complete && sheet.naturalWidth) refresh()
  sheet.addEventListener('load', refresh)

  return {
    /** wrap 0..1 bends the label; place 0..1 moves it from the sheet to the bottle; spin turns it. */
    render({ wrap, place, spin }) {
      const w = canvas.clientWidth
      const h = canvas.clientHeight
      if (!w || !h) return
      renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2))
      renderer.setSize(w, h, false)
      camera.left = -w / 2
      camera.right = w / 2
      camera.top = h / 2
      camera.bottom = -h / 2
      camera.updateProjectionMatrix()

      const bend = Math.max(wrap, 0.0001)
      const position = geometry.attributes.position
      for (let i = 0; i <= COLUMNS; i += 1) {
        const angle = (i / COLUMNS - 0.5) * LENGTH * bend
        const x = Math.sin(angle) / bend
        const z = 1 + (Math.cos(angle) - 1) / bend
        position.setXYZ(i * 2, x, -HEIGHT / 2, z)
        position.setXYZ(i * 2 + 1, x, HEIGHT / 2, z)
      }
      position.needsUpdate = true
      geometry.computeVertexNormals()

      const radius = bottle.clientHeight * BOTTLE.radius
      const onBottle = h / 2 - bottle.offsetTop - bottle.clientHeight * BOTTLE.centre
      const scale = mix(sheet.clientWidth / LENGTH, radius, place)
      label.scale.setScalar(scale)
      // On narrow screens the flat label is the smaller one: keep its face in front of the bottle.
      label.position.z = Math.max(0, radius - scale) + (1 - place) * radius
      label.position.y = mix(h / 2 - sheet.offsetTop, onBottle, place)
      label.rotation.set(BOTTLE.tilt * place, 0, spin)
      body.scale.setScalar(radius)
      body.position.y = onBottle
      body.rotation.x = BOTTLE.tilt
      body.visible = wrap > 0.25
      renderer.render(scene, camera)
    },
    dispose() {
      sheet.removeEventListener('load', refresh)
      geometry.dispose()
      solid.dispose()
      material.dispose()
      hidden.dispose()
      texture.dispose()
      renderer.dispose()
    },
  }
}
