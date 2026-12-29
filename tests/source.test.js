// Source audit: every authored text and image must be a literal, uniquely named
// target inside a literal section, and colours must come from the theme.
import assert from 'node:assert/strict'
import { existsSync, readdirSync, readFileSync } from 'node:fs'
import { join } from 'node:path'
import test from 'node:test'

const files = (dir, end) => readdirSync(dir, { recursive: true }).map((f) => join(dir, f)).filter((f) => f.endsWith(end))
const strip = (text) => text.replace(/\/\*[\s\S]*?\*\//g, '').replace(/^\s*\/\/.*$/gm, '')
const jsx = files('src', '.jsx').map((file) => ({ file, code: strip(readFileSync(file, 'utf8')) }))
const all = (code, pattern) => [...code.matchAll(pattern)].map((m) => m[1] ?? m[0])

test('markers are literal, well formed and unique', () => {
  const seen = new Map()
  for (const { file, code } of jsx) {
    assert.doesNotMatch(code, /data-(editable|section-id|page-id)=\{/, `${file} computes a marker`)
    for (const key of all(code, /data-editable="([^"]+)"/g)) {
      assert.match(key, /^[\w-]+$/, key)
      assert.ok(!seen.has(key), `${key} is used in ${seen.get(key)} and ${file}`)
      seen.set(key, file)
    }
  }
  assert.ok(seen.size > 200, `only ${seen.size} markers found`)
})

test('every file with editable content declares its own section', () => {
  for (const { file, code } of jsx.filter(({ code }) => code.includes('data-editable='))) {
    const sections = all(code, /data-section-id="([^"]+)"/g)
    assert.ok(sections.length, `${file} has no section`)
    const shared = sections.every((id) => id.startsWith('shared-'))
    assert.equal(/data-page-id="[a-z0-9-]+"/.test(code), !shared, `${file} has the wrong page context`)
    const keys = all(code, /data-editable="([^"]+)"/g)
    for (const key of keys) assert.ok(sections.some((id) => key.startsWith(id.split('-')[0])), `${key} does not belong to ${sections}`)
  }
})

test('every image is a marked native element with a literal, existing file', () => {
  for (const { file, code } of jsx) {
    for (const tag of all(code, /<img\b[\s\S]*?\/>/g)) {
      assert.match(tag, /data-editable="/, `${file}: unmarked image`)
      assert.match(tag, /alt="/, `${file}: image without alt`)
      const [src] = all(tag, /src="([^"]+)"/g)
      assert.ok(src && existsSync(join('public', src)), `${file}: ${src} is missing`)
      assert.match(src, src.includes('logo') ? /\.svg$/ : /\.webp$/)
    }
  }
})

test('images other than the header logo and opening cone load lazily', () => {
  const eager = jsx.flatMap(({ code }) => all(code, /<img\b[\s\S]*?\/>/g)).filter((tag) => !tag.includes('loading="lazy"'))
  const names = eager.map((tag) => all(tag, /data-editable="([^"]+)"/g)[0])
  assert.deepEqual(names.filter((n) => !/^(shared-header-logo|home-hero-heatwave-)/.test(n)), [])
})

test('public images are used, and only WebP or SVG', () => {
  const source = jsx.map(({ code }) => code).join('') + readFileSync('index.html', 'utf8')
  for (const name of readdirSync('public/images')) {
    assert.match(name, /\.(webp|svg)$/)
    assert.ok(source.includes(`/images/${name}`), `${name} is not used`)
  }
})

test('colours live only in the theme file and never in CSS images', () => {
  const others = [...files('src', '.css').filter((f) => !f.endsWith('index.css')), ...files('src', '.jsx'), ...files('src', '.js')]
  for (const file of others) {
    const code = strip(readFileSync(file, 'utf8')).replace(/url\(['"]?#[\w-]+['"]?\)/g, '')
    assert.doesNotMatch(code, /url\(/, `${file} uses a CSS image`)
    assert.deepEqual(all(code, /#[0-9a-f]{3,8}\b/gi).filter((c) => /^#([0-9a-f]{3}|[0-9a-f]{6}|[0-9a-f]{8})$/i.test(c)), [], `${file} has a literal colour`)
  }
})
