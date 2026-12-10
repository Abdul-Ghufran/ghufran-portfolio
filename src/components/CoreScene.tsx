import { Canvas, useFrame, useThree } from '@react-three/fiber'
import { useMemo, useRef } from 'react'
import * as THREE from 'three'
import { coreState, prefersReducedMotion } from '../lib/motion'

/*
  The "neural core": one point cloud that morphs through six shapes as the
  visitor scrolls. Every particle carries its position in all six shapes as
  vertex attributes, and the vertex shader blends between them.

  0 latent sphere (hero)   1 neural net layers (about)   2 double helix (experience)
  3 data terrain (work)    4 galaxy (skills / lab)       5 portal ring (contact)
*/

const SHAPES = 6

function buildShapes(count: number) {
  const shapes = Array.from({ length: SHAPES }, () => new Float32Array(count * 3))
  const rand = new Float32Array(count)
  const color = new Float32Array(count * 3)
  const palette = [new THREE.Color('#4D5BFF'), new THREE.Color('#A3ACFF'), new THREE.Color('#E6EAFF'), new THREE.Color('#FF9F6B')]
  const golden = Math.PI * (3 - Math.sqrt(5))

  for (let i = 0; i < count; i++) {
    const t = i / count
    const r = Math.random()
    rand[i] = r
    const c = r < 0.55 ? palette[0] : r < 0.82 ? palette[1] : r < 0.97 ? palette[2] : palette[3]
    color.set([c.r, c.g, c.b], i * 3)

    // 0 sphere: fibonacci shell with a sparse inner volume
    {
      const y = 1 - t * 2
      const rad = Math.sqrt(1 - y * y)
      const th = golden * i
      const R = r < 0.85 ? 2.1 : 2.1 * Math.cbrt(Math.random())
      shapes[0].set([Math.cos(th) * rad * R, y * R, Math.sin(th) * rad * R], i * 3)
    }
    // 1 neural network: 5 layers of nodes plus particles travelling along edges
    {
      const layers = [6, 10, 12, 10, 4]
      const lx = (l: number) => (l - 2) * 1.55
      const ly = (l: number, n: number) => (n - (layers[l] - 1) / 2) * (3.6 / Math.max(...layers))
      if (r < 0.45) {
        const l = (Math.random() * 5) | 0
        const n = (Math.random() * layers[l]) | 0
        const j = 0.07
        shapes[1].set([lx(l) + (Math.random() - 0.5) * j, ly(l, n) * 1.5 + (Math.random() - 0.5) * j, (Math.random() - 0.5) * j], i * 3)
      } else {
        const l = (Math.random() * 4) | 0
        const a = (Math.random() * layers[l]) | 0
        const b = (Math.random() * layers[l + 1]) | 0
        const s = Math.random()
        shapes[1].set([THREE.MathUtils.lerp(lx(l), lx(l + 1), s), THREE.MathUtils.lerp(ly(l, a), ly(l + 1, b), s) * 1.5, 0], i * 3)
      }
    }
    // 2 double helix
    {
      const strand = i % 2
      const a = t * Math.PI * 10 + strand * Math.PI
      const y = (t - 0.5) * 7
      const rr = r < 0.8 ? 1.05 : 1.05 * Math.random()
      shapes[2].set([Math.cos(a) * rr, y, Math.sin(a) * rr], i * 3)
    }
    // 3 terrain grid
    {
      const side = Math.ceil(Math.sqrt(count))
      const gx = (i % side) / side - 0.5
      const gz = Math.floor(i / side) / side - 0.5
      const x = gx * 9
      const z = gz * 6
      const y = Math.sin(x * 0.9) * 0.35 + Math.cos(z * 1.3 + x * 0.4) * 0.35 - 1.2
      shapes[3].set([x, y, z], i * 3)
    }
    // 4 galaxy
    {
      const arms = 3
      const arm = i % arms
      const d = Math.pow(Math.random(), 1.6) * 3.4
      const ang = (arm / arms) * Math.PI * 2 + d * 1.25
      const spread = 0.35 * (1 - d / 4)
      shapes[4].set(
        [Math.cos(ang) * d + (Math.random() - 0.5) * spread, (Math.random() - 0.5) * 0.25, Math.sin(ang) * d + (Math.random() - 0.5) * spread],
        i * 3,
      )
    }
    // 5 portal ring
    {
      const a = t * Math.PI * 2 * 37
      const rr = 2.3 + (Math.random() - 0.5) * (r < 0.7 ? 0.18 : 0.9)
      shapes[5].set([Math.cos(a) * rr, Math.sin(a) * rr, (Math.random() - 0.5) * 0.3], i * 3)
    }
  }
  return { shapes, rand, color }
}

const vertex = /* glsl */ `
uniform float uTime;
uniform float uMorph;
uniform vec3 uPointer;
uniform float uSize;
uniform float uPulse;
attribute vec3 s1; attribute vec3 s2; attribute vec3 s3; attribute vec3 s4; attribute vec3 s5;
attribute float aRand;
attribute vec3 aColor;
varying vec3 vColor;
varying float vAlpha;

vec3 hash3(vec3 p){ p = fract(p * vec3(.1031,.1030,.0973)); p += dot(p, p.yxz+33.33); return fract((p.xxy+p.yxx)*p.zyx) - .5; }

void main(){
  float m = uMorph;
  vec3 p = position;
  p = mix(p, s1, smoothstep(0.,1.,clamp(m,0.,1.)));
  p = mix(p, s2, smoothstep(0.,1.,clamp(m-1.,0.,1.)));
  p = mix(p, s3, smoothstep(0.,1.,clamp(m-2.,0.,1.)));
  p = mix(p, s4, smoothstep(0.,1.,clamp(m-3.,0.,1.)));
  p = mix(p, s5, smoothstep(0.,1.,clamp(m-4.,0.,1.)));

  // transitional turbulence: particles scatter mid-morph, then settle
  float mid = sin(fract(m) * 3.14159);
  p += hash3(position * 13.1) * mid * 1.6;

  // breathing drift
  float t = uTime * .35 + aRand * 6.28;
  p += vec3(sin(t + p.y), cos(t * 1.3 + p.x), sin(t * .7 + p.z)) * .035;

  vec4 world = modelMatrix * vec4(p, 1.);
  // cursor repulsion in world space
  vec2 d = world.xy - uPointer.xy;
  float dist = length(d);
  float push = smoothstep(1.4, 0., dist) * (0.55 + uPulse);
  world.xy += normalize(d + 1e-4) * push;

  vec4 mv = viewMatrix * world;
  gl_Position = projectionMatrix * mv;
  float size = uSize * (0.55 + aRand * 0.9) * (1. + push * .8);
  gl_PointSize = size * (8. / -mv.z);
  vColor = mix(aColor, vec3(1.,.62,.42), push * .6);
  vAlpha = .55 + aRand * .45;
}
`

const fragment = /* glsl */ `
varying vec3 vColor;
varying float vAlpha;
uniform float uOpacity;
void main(){
  vec2 c = gl_PointCoord - .5;
  float d = length(c);
  float a = smoothstep(.5, .0, d);
  a *= a;
  gl_FragColor = vec4(vColor, a * vAlpha * uOpacity);
}
`

// per-shape placement: [x offset, opacity, scale]
const LAYOUT: [number, number, number][] = [
  [2.4, 1, 1],
  [2.6, 0.55, 0.9],
  [-4.2, 0.5, 0.85],
  [0, 0.45, 1],
  [2.8, 0.6, 1],
  [0, 0.9, 1],
]

function Points() {
  const { size, camera } = useThree()
  const isMobile = size.width < 760
  const count = isMobile ? 9000 : 22000
  const data = useMemo(() => buildShapes(count), [count])
  const ref = useRef<THREE.Points>(null)
  const mat = useRef<THREE.ShaderMaterial>(null)
  const pointerWorld = useMemo(() => new THREE.Vector3(), [])
  const tmp = useMemo(() => new THREE.Vector3(), [])
  const reduced = prefersReducedMotion()

  const uniforms = useMemo(
    () => ({
      uTime: { value: 0 },
      uMorph: { value: 0 },
      uPointer: { value: new THREE.Vector3(99, 99, 0) },
      uSize: { value: isMobile ? 3 : 3.8 },
      uOpacity: { value: 1 },
      uPulse: { value: 0 },
    }),
    [isMobile],
  )

  if (import.meta.env.DEV) (window as unknown as { __u: typeof uniforms }).__u = uniforms

  useFrame((state, delta) => {
    const u = uniforms
    const dt = Math.min(delta, 0.05)
    u.uTime.value += reduced ? 0 : dt
    // ease morph toward the active section's shape
    u.uMorph.value += (coreState.shape - u.uMorph.value) * (1 - Math.exp(-Math.min(delta, 0.5) * 2.4))
    u.uPulse.value += (coreState.pulse - u.uPulse.value) * (1 - Math.exp(-dt * 6))
    coreState.pulse *= 0.94

    const m = u.uMorph.value
    const lo = Math.floor(m)
    const hi = Math.min(lo + 1, SHAPES - 1)
    const f = m - lo
    const L = (k: number) => THREE.MathUtils.lerp(LAYOUT[lo][k], LAYOUT[hi][k], f)
    const xOff = isMobile ? 0 : L(0)
    u.uOpacity.value = isMobile ? L(1) * 0.7 : L(1)

    const g = ref.current!
    g.position.x += (xOff - g.position.x) * 0.08
    const s = L(2) * (isMobile ? 0.78 : 1)
    g.scale.setScalar(s)
    g.rotation.y += reduced ? 0 : dt * (lo === 3 ? 0.02 : 0.08)
    g.rotation.x = THREE.MathUtils.lerp(g.rotation.x, lo >= 3 && lo < 5 ? 0.35 : 0, 0.05)

    // project pointer onto z=0 plane
    tmp.set(coreState.pointer.x, coreState.pointer.y, 0.5).unproject(camera)
    tmp.sub(camera.position).normalize()
    const dist = -camera.position.z / tmp.z
    pointerWorld.copy(camera.position).add(tmp.multiplyScalar(dist))
    u.uPointer.value.lerp(pointerWorld, 0.15)

    // gentle camera parallax
    state.camera.position.x += (coreState.pointer.x * 0.35 - state.camera.position.x) * 0.03
    state.camera.position.y += (coreState.pointer.y * 0.25 - state.camera.position.y) * 0.03
    state.camera.lookAt(0, 0, 0)
  })

  return (
    <points ref={ref} frustumCulled={false}>
      <bufferGeometry>
        <bufferAttribute attach="attributes-position" args={[data.shapes[0], 3]} />
        <bufferAttribute attach="attributes-s1" args={[data.shapes[1], 3]} />
        <bufferAttribute attach="attributes-s2" args={[data.shapes[2], 3]} />
        <bufferAttribute attach="attributes-s3" args={[data.shapes[3], 3]} />
        <bufferAttribute attach="attributes-s4" args={[data.shapes[4], 3]} />
        <bufferAttribute attach="attributes-s5" args={[data.shapes[5], 3]} />
        <bufferAttribute attach="attributes-aRand" args={[data.rand, 1]} />
        <bufferAttribute attach="attributes-aColor" args={[data.color, 3]} />
      </bufferGeometry>
      <shaderMaterial
        ref={mat}
        vertexShader={vertex}
        fragmentShader={fragment}
        uniforms={uniforms}
        transparent
        depthWrite={false}
        blending={THREE.AdditiveBlending}
      />
    </points>
  )
}

export default function CoreScene() {
  return (
    <div className="core-scene" aria-hidden="true">
      <Canvas
        camera={{ position: [0, 0, 8], fov: 45 }}
        dpr={[1, 1.5]}
        gl={{ antialias: false, alpha: true, powerPreference: 'high-performance' }}
      >
        <Points />
      </Canvas>
    </div>
  )
}
