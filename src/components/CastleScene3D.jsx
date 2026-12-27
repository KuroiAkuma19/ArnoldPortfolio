import { useEffect, useRef } from 'react'
import * as THREE from 'three'
import { useWindowStore } from '../store/useWindowStore'

function createFlatMat(color, opts = {}) {
  return new THREE.MeshStandardMaterial({
    color,
    flatShading: true,
    roughness: 0.85,
    metalness: 0.05,
    ...opts,
  })
}

export function CastleScene3D() {
  const mountRef = useRef(null)
  const theme = useWindowStore((s) => s.theme)
  const isDark = theme === 'dark'

  useEffect(() => {
    const mountNode = mountRef.current
    if (!mountNode) return undefined

    const scene = new THREE.Scene()
    const fogColor = isDark ? 0x0b1730 : 0xb8dcf0
    scene.fog = new THREE.FogExp2(fogColor, isDark ? 0.017 : 0.013)

    const camera = new THREE.PerspectiveCamera(42, 1, 0.5, 220)
    const baseCam = new THREE.Vector3(-4.5, 8.2, 34)
    camera.position.copy(baseCam)
    camera.lookAt(5.5, 4.2, -4)

    const renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true })
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2))
    renderer.setClearColor(0x000000, 0)
    renderer.toneMapping = THREE.ACESFilmicToneMapping
    renderer.toneMappingExposure = isDark ? 1.08 : 1.05
    mountNode.appendChild(renderer.domElement)

    const geometries = []
    const materials = []
    const trackGeo = (g) => {
      geometries.push(g)
      return g
    }
    const trackMat = (m) => {
      materials.push(m)
      return m
    }

    // ─── Lighting ───────────────────────────────────────────────────────
    const hemi = new THREE.HemisphereLight(
      isDark ? 0x6ea8fe : 0xdbeafe,
      isDark ? 0x0c2430 : 0x2d6a6a,
      isDark ? 0.72 : 1.15,
    )
    scene.add(hemi)

    const keyLight = new THREE.DirectionalLight(
      isDark ? 0xb8d4ff : 0xfff3d6,
      isDark ? 1.35 : 2.1,
    )
    keyLight.position.set(isDark ? -18 : -16, isDark ? 26 : 30, 20)
    scene.add(keyLight)

    const rimLight = new THREE.DirectionalLight(
      isDark ? 0x38bdf8 : 0x7dd3fc,
      isDark ? 0.65 : 0.45,
    )
    rimLight.position.set(22, 14, -18)
    scene.add(rimLight)

    // Warm golden glow emanating from the castle courtyard
    const castleGlow = new THREE.PointLight(0xffb85c, isDark ? 38 : 10, 28, 1.6)
    castleGlow.position.set(9.5, 8.5, -1)
    scene.add(castleGlow)

    // ─── Materials Palette ──────────────────────────────────────────────
    const stoneMat = trackMat(createFlatMat(isDark ? 0x5c6878 : 0xb8ad9c, { roughness: 0.9 }))
    const stoneDarkMat = trackMat(createFlatMat(isDark ? 0x3c4654 : 0x8f8576, { roughness: 0.92 }))
    const roofMat = trackMat(createFlatMat(isDark ? 0x273a4f : 0x3a556e, { roughness: 0.7, metalness: 0.12 }))
    const cliffMat = trackMat(createFlatMat(isDark ? 0x26323d : 0x59666e, { roughness: 0.95 }))
    const grassMat = trackMat(createFlatMat(isDark ? 0x163832 : 0x3b7a57, { roughness: 0.92 }))
    const pineMatA = trackMat(createFlatMat(isDark ? 0x0f2d2c : 0x1f5a4a))
    const pineMatB = trackMat(createFlatMat(isDark ? 0x163f3b : 0x2b6e56))
    const trunkMat = trackMat(createFlatMat(isDark ? 0x2c221d : 0x4a3728))
    const windowMat = trackMat(
      new THREE.MeshBasicMaterial({
        color: isDark ? 0xffd584 : 0x30475e,
      }),
    )
    const mountainFarMat = trackMat(createFlatMat(isDark ? 0x13263d : 0x6f9ec4, { roughness: 1 }))
    const mountainMidMat = trackMat(createFlatMat(isDark ? 0x122f3f : 0x4e86a8, { roughness: 1 }))
    const snowMat = trackMat(createFlatMat(isDark ? 0x9ec5e6 : 0xf1f5f9, { roughness: 0.85 }))

    // Helper: add a glowing window to a mesh/group
    const winGeo = trackGeo(new THREE.BoxGeometry(0.28, 0.5, 0.12))
    const addWindowRing = (parent, radius, y, count, offsetAngle = 0) => {
      for (let i = 0; i < count; i += 1) {
        const angle = offsetAngle + (i / count) * Math.PI * 2
        const w = new THREE.Mesh(winGeo, windowMat)
        w.position.set(Math.cos(angle) * radius, y, Math.sin(angle) * radius)
        w.lookAt(0, y, 0)
        parent.add(w)
      }
    }

    // Helper: build a gothic turret/tower
    const buildTower = (x, y, z, radius, height, roofHeight, windows = true) => {
      const group = new THREE.Group()
      group.position.set(x, y, z)

      const body = new THREE.Mesh(
        trackGeo(new THREE.CylinderGeometry(radius, radius * 1.07, height, 8)),
        stoneMat,
      )
      body.position.y = height / 2
      group.add(body)

      const crown = new THREE.Mesh(
        trackGeo(new THREE.CylinderGeometry(radius * 1.18, radius * 1.02, 0.55, 8)),
        stoneDarkMat,
      )
      crown.position.y = height + 0.1
      group.add(crown)

      const roof = new THREE.Mesh(
        trackGeo(new THREE.ConeGeometry(radius * 1.24, roofHeight, 8)),
        roofMat,
      )
      roof.position.y = height + 0.35 + roofHeight / 2
      group.add(roof)

      const spire = new THREE.Mesh(
        trackGeo(new THREE.CylinderGeometry(0.03, 0.08, 1.4, 5)),
        roofMat,
      )
      spire.position.y = height + 0.35 + roofHeight + 0.55
      group.add(spire)

      if (windows) {
        addWindowRing(group, radius * 1.03, height * 0.72, 6, 0.2)
        if (height > 5.5) {
          addWindowRing(group, radius * 1.04, height * 0.42, 6, 0.7)
        }
      }
      return group
    }

    // Helper: build a low-poly pine tree
    const coneGeoSmall = trackGeo(new THREE.ConeGeometry(0.95, 2.2, 6))
    const coneGeoMid = trackGeo(new THREE.ConeGeometry(0.75, 1.9, 6))
    const coneGeoTop = trackGeo(new THREE.ConeGeometry(0.5, 1.6, 6))
    const trunkGeo = trackGeo(new THREE.CylinderGeometry(0.12, 0.18, 0.9, 5))

    const addPine = (parent, x, y, z, scale = 1, alt = false) => {
      const tree = new THREE.Group()
      tree.position.set(x, y, z)
      tree.scale.setScalar(scale)
      const mat = alt ? pineMatB : pineMatA

      const trunk = new THREE.Mesh(trunkGeo, trunkMat)
      trunk.position.y = 0.45
      tree.add(trunk)

      const c1 = new THREE.Mesh(coneGeoSmall, mat)
      c1.position.y = 1.6
      tree.add(c1)

      const c2 = new THREE.Mesh(coneGeoMid, mat)
      c2.position.y = 2.75
      tree.add(c2)

      const c3 = new THREE.Mesh(coneGeoTop, mat)
      c3.position.y = 3.8
      tree.add(c3)

      parent.add(tree)
    }

    // ─── Animated Lake Surface ──────────────────────────────────────────
    const waterGeo = trackGeo(new THREE.PlaneGeometry(160, 120, 48, 36))
    waterGeo.rotateX(-Math.PI / 2)
    const waterPos = waterGeo.attributes.position
    const waterBaseY = new Float32Array(waterPos.count)
    for (let i = 0; i < waterPos.count; i += 1) {
      waterBaseY[i] = waterPos.getY(i)
    }
    const waterMat = trackMat(
      new THREE.MeshStandardMaterial({
        color: isDark ? 0x0b2d3d : 0x268da0,
        flatShading: true,
        roughness: 0.25,
        metalness: isDark ? 0.55 : 0.35,
        transparent: true,
        opacity: 0.92,
      }),
    )
    const water = new THREE.Mesh(waterGeo, waterMat)
    water.position.y = 0
    scene.add(water)

    // ─── Castle Cliff Island (Right Half) ───────────────────────────────
    const castleIsland = new THREE.Group()
    castleIsland.position.set(10.5, 0, -4.5)
    scene.add(castleIsland)

    const cliffSpecs = [
      { pos: [0, 1.8, 0], r: 7.4, sy: 0.58 },
      { pos: [-4.6, 1.0, 2.2], r: 4.5, sy: 0.55 },
      { pos: [4.8, 1.3, 1.4], r: 4.8, sy: 0.6 },
      { pos: [1.5, 1.5, -4.4], r: 5.5, sy: 0.64 },
      { pos: [-3.2, 2.6, -2.5], r: 4.1, sy: 0.72 },
      { pos: [3.2, 2.9, -1.2], r: 4.0, sy: 0.68 },
    ]
    cliffSpecs.forEach((c) => {
      const rock = new THREE.Mesh(trackGeo(new THREE.DodecahedronGeometry(c.r, 1)), cliffMat)
      rock.position.set(...c.pos)
      rock.scale.set(1.05, c.sy, 0.92)
      rock.rotation.set(0.15, c.r, 0.08)
      castleIsland.add(rock)
    })

    // Grassy cap
    const cap = new THREE.Mesh(trackGeo(new THREE.CylinderGeometry(6.8, 7.6, 0.9, 10)), grassMat)
    cap.position.set(0, 4.9, -0.4)
    castleIsland.add(cap)

    // ─── Grand Castle Architecture ──────────────────────────────────────
    const castle = new THREE.Group()
    castle.position.set(0, 5.2, -0.4)
    castleIsland.add(castle)

    // Main Keep Block
    const keep = new THREE.Mesh(trackGeo(new THREE.BoxGeometry(6.2, 3.8, 4.6)), stoneMat)
    keep.position.set(0.5, 1.9, 0)
    castle.add(keep)

    // Keep Pitched Roof (Great Hall style)
    const hall = new THREE.Mesh(trackGeo(new THREE.BoxGeometry(5.6, 3.0, 3.0)), stoneMat)
    hall.position.set(-3.2, 1.5, 1.1)
    castle.add(hall)

    const hallRoof = new THREE.Mesh(trackGeo(new THREE.ConeGeometry(2.6, 2.3, 4)), roofMat)
    hallRoof.position.set(-3.2, 4.15, 1.1)
    hallRoof.rotation.y = Math.PI / 4
    hallRoof.scale.set(1.65, 1, 0.9)
    castle.add(hallRoof)

    // Tall glowing windows along the Great Hall
    for (let i = -2; i <= 2; i += 1) {
      const hw = new THREE.Mesh(trackGeo(new THREE.BoxGeometry(0.4, 1.35, 0.14)), windowMat)
      hw.position.set(-3.2 + i * 1.0, 1.55, 2.62)
      castle.add(hw)
    }

    // Main Hero Tower & Flanking Gothic Turrets
    castle.add(buildTower(0.4, 0, -0.5, 1.95, 8.8, 4.9))
    castle.add(buildTower(3.4, 0, 1.1, 1.25, 6.2, 3.6))
    castle.add(buildTower(4.1, 0, -1.8, 1.15, 7.2, 3.9))
    castle.add(buildTower(-1.4, 0, -2.0, 1.05, 6.4, 3.4))
    castle.add(buildTower(-5.2, 0, 1.2, 0.95, 4.4, 2.7))
    castle.add(buildTower(-1.2, 0, 2.1, 0.82, 3.8, 2.4))
    castle.add(buildTower(1.9, 0, 2.4, 0.72, 3.2, 2.1))
    castle.add(buildTower(5.3, 0, 0.4, 0.78, 4.1, 2.4))

    // Courtyard retaining wall + battlements
    const wall = new THREE.Mesh(trackGeo(new THREE.BoxGeometry(11.4, 1.8, 0.7)), stoneDarkMat)
    wall.position.set(-0.2, 0.6, 3.4)
    castle.add(wall)

    // ─── Arched Stone Viaduct Bridge ────────────────────────────────────
    const bridge = new THREE.Group()
    bridge.position.set(-0.5, 0, -2.2)
    scene.add(bridge)

    const deck = new THREE.Mesh(trackGeo(new THREE.BoxGeometry(18.5, 0.7, 2.0)), stoneDarkMat)
    deck.position.set(-3.2, 5.2, 0)
    deck.rotation.z = 0.03
    bridge.add(deck)

    for (let i = 0; i < 6; i += 1) {
      const px = -10.8 + i * 3.1
      const pillar = new THREE.Mesh(trackGeo(new THREE.BoxGeometry(0.95, 6.2, 1.85)), stoneMat)
      pillar.position.set(px, 2.1, 0)
      bridge.add(pillar)

      if (i < 5) {
        const arch = new THREE.Mesh(
          trackGeo(new THREE.TorusGeometry(1.12, 0.3, 5, 10, Math.PI)),
          stoneDarkMat,
        )
        arch.position.set(px + 1.55, 3.95, 0)
        bridge.add(arch)
      }
    }

    // ─── Left Pine Shore Cliff ──────────────────────────────────────────
    const leftCliff = new THREE.Group()
    leftCliff.position.set(-15.5, 0, -2.5)
    scene.add(leftCliff)

    const lRock1 = new THREE.Mesh(trackGeo(new THREE.DodecahedronGeometry(6.2, 1)), cliffMat)
    lRock1.scale.set(1.25, 0.62, 1.0)
    lRock1.position.set(0, 1.6, 0)
    leftCliff.add(lRock1)

    const lRock2 = new THREE.Mesh(trackGeo(new THREE.DodecahedronGeometry(4.6, 1)), cliffMat)
    lRock2.scale.set(1.1, 0.5, 0.9)
    lRock2.position.set(3.5, 0.8, 3.8)
    leftCliff.add(lRock2)

    const lCap = new THREE.Mesh(trackGeo(new THREE.CylinderGeometry(5.6, 6.8, 0.9, 9)), grassMat)
    lCap.position.set(-0.2, 4.4, 0)
    leftCliff.add(lCap)

    // Pines on left shore & castle cliff edges
    const leftTreeSpots = [
      [-2.8, 4.7, 1.6, 1.15], [-1.1, 4.7, 2.4, 0.9], [1.4, 4.7, 1.8, 1.05],
      [-3.6, 4.7, -1.2, 1.28], [-1.8, 4.7, -2.2, 1.0], [2.4, 2.8, 3.8, 0.85],
    ]
    leftTreeSpots.forEach(([x, y, z, s], i) => addPine(leftCliff, x, y, z, s, i % 2 === 0))

    const rightTreeSpots = [
      [-6.0, 3.9, 2.6, 0.95], [5.8, 4.0, 2.2, 1.1], [6.6, 3.7, -1.2, 1.0],
      [-5.1, 4.1, -3.2, 1.15], [4.6, 4.4, -3.6, 0.92],
    ]
    rightTreeSpots.forEach(([x, y, z, s], i) => addPine(castleIsland, x, y, z, s, i % 2 === 1))

    // ─── Distant Layered Highland Mountains ─────────────────────────────
    const mtnSpecs = [
      { pos: [-28, 2, -38], r: 16, h: 18, mat: mountainFarMat, snow: true },
      { pos: [-10, 1, -44], r: 19, h: 19, mat: mountainFarMat, snow: true },
      { pos: [14, 2, -46], r: 22, h: 22, mat: mountainFarMat, snow: true },
      { pos: [36, 1, -40], r: 18, h: 20, mat: mountainFarMat, snow: true },
      { pos: [-22, 0.5, -28], r: 14, h: 13, mat: mountainMidMat, snow: false },
      { pos: [2, 0.5, -32], r: 15, h: 12.5, mat: mountainMidMat, snow: false },
      { pos: [28, 0.5, -30], r: 16, h: 14.5, mat: mountainMidMat, snow: false },
    ]
    mtnSpecs.forEach((m) => {
      const cone = new THREE.Mesh(trackGeo(new THREE.ConeGeometry(m.r, m.h, 7)), m.mat)
      cone.position.set(m.pos[0], m.h / 2 - 1.5, m.pos[2])
      cone.rotation.y = m.r * 0.3
      scene.add(cone)

      if (m.snow) {
        const capH = m.h * 0.28
        const capR = m.r * 0.29
        const snow = new THREE.Mesh(trackGeo(new THREE.ConeGeometry(capR, capH, 7)), snowMat)
        snow.position.set(m.pos[0], m.h - capH / 2 - 1.48, m.pos[2])
        snow.rotation.y = m.r * 0.3
        scene.add(snow)
      }
    })

    // ─── Floating Golden Lanterns (Night) / Boats ───────────────────────
    const lanterns = []
    const lanternGeo = trackGeo(new THREE.CylinderGeometry(0.18, 0.14, 0.34, 6))
    const lanternMat = trackMat(new THREE.MeshBasicMaterial({ color: isDark ? 0xffdf8e : 0xfff8dc }))
    const lanternPositions = [
      [-6.5, 0.25, 11.5], [-2.8, 0.25, 14.2], [1.4, 0.25, 10.8],
      [4.2, 0.25, 13.6], [7.8, 0.25, 9.8], [11.6, 0.25, 12.4],
      [-9.2, 0.25, 9.2], [0.2, 0.25, 7.6], [5.8, 0.25, 6.9],
      [-4.1, 0.25, 6.4], [14.2, 0.25, 8.8], [2.9, 0.25, 16.5],
    ]
    if (isDark) {
      lanternPositions.forEach(([x, y, z], idx) => {
        const l = new THREE.Mesh(lanternGeo, lanternMat)
        l.position.set(x, y, z)
        scene.add(l)
        lanterns.push({ mesh: l, baseY: y, baseX: x, phase: idx * 0.9 })
      })
    }

    // ─── Celestial Moon / Sun & Stars ───────────────────────────────────
    const skyGroup = new THREE.Group()
    scene.add(skyGroup)

    if (isDark) {
      const moonGeo = trackGeo(new THREE.SphereGeometry(2.1, 24, 24))
      const moonMat = trackMat(new THREE.MeshBasicMaterial({ color: 0xe6f2ff }))
      const moon = new THREE.Mesh(moonGeo, moonMat)
      moon.position.set(-10.5, 19.5, -42)
      skyGroup.add(moon)

      const starCount = 480
      const starPos = new Float32Array(starCount * 3)
      for (let i = 0; i < starCount; i += 1) {
        starPos[i * 3] = (Math.random() - 0.5) * 140
        starPos[i * 3 + 1] = 10 + Math.random() * 44
        starPos[i * 3 + 2] = -70 + Math.random() * 55
      }
      const starGeo = trackGeo(new THREE.BufferGeometry())
      starGeo.setAttribute('position', new THREE.BufferAttribute(starPos, 3))
      const starMat = trackMat(
        new THREE.PointsMaterial({
          color: 0xe0f2fe,
          size: 0.26,
          transparent: true,
          opacity: 0.85,
        }),
      )
      skyGroup.add(new THREE.Points(starGeo, starMat))
    } else {
      const sunGeo = trackGeo(new THREE.SphereGeometry(2.6, 24, 24))
      const sunMat = trackMat(new THREE.MeshBasicMaterial({ color: 0xfff3c4 }))
      const sun = new THREE.Mesh(sunGeo, sunMat)
      sun.position.set(-10.5, 20.5, -44)
      skyGroup.add(sun)

      // Stylized low-poly fluffy clouds
      const cloudMat = trackMat(
        new THREE.MeshBasicMaterial({ color: 0xffffff, transparent: true, opacity: 0.72 }),
      )
      const cloudCoords = [
        [-22, 16, -34, 1.3],
        [4, 18.5, -36, 1.15],
        [24, 16.5, -30, 1.4],
      ]
      cloudCoords.forEach(([x, y, z, s]) => {
        const cg = new THREE.Group()
        cg.position.set(x, y, z)
        cg.scale.setScalar(s)
        const p1 = new THREE.Mesh(trackGeo(new THREE.DodecahedronGeometry(1.7, 0)), cloudMat)
        const p2 = new THREE.Mesh(trackGeo(new THREE.DodecahedronGeometry(1.3, 0)), cloudMat)
        p2.position.set(-1.7, -0.35, 0)
        const p3 = new THREE.Mesh(trackGeo(new THREE.DodecahedronGeometry(1.2, 0)), cloudMat)
        p3.position.set(1.6, -0.4, 0)
        cg.add(p1, p2, p3)
        skyGroup.add(cg)
      })
    }

    // ─── Pointer Parallax & Animation Loop ──────────────────────────────
    const pointer = { x: 0, y: 0 }
    const handlePointerMove = (e) => {
      pointer.x = (e.clientX / window.innerWidth) * 2 - 1
      pointer.y = -(e.clientY / window.innerHeight) * 2 + 1
    }

    const resize = () => {
      const { width, height } = mountNode.getBoundingClientRect()
      if (!width || !height) return
      const isPortrait = width < height
      baseCam.set(isPortrait ? 3.5 : -4.5, isPortrait ? 9.5 : 8.2, isPortrait ? 48 : 34)
      camera.aspect = width / height
      camera.updateProjectionMatrix()
      renderer.setSize(width, height, false)
    }

    window.addEventListener('pointermove', handlePointerMove)
    window.addEventListener('resize', resize)
    resize()

    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    let frameId = 0
    const clock = new THREE.Clock()

    const renderFrame = (t) => {
      // Gentle lake ripples
      for (let i = 0; i < waterPos.count; i += 1) {
        const wx = waterPos.getX(i)
        const wz = waterPos.getZ(i)
        const ripple =
          Math.sin(wx * 0.28 + t * 1.1) * 0.08 +
          Math.cos(wz * 0.34 + t * 0.85) * 0.06
        waterPos.setY(i, waterBaseY[i] + ripple)
      }
      waterPos.needsUpdate = true

      // Bobbing lanterns
      lanterns.forEach((l) => {
        l.mesh.position.y = l.baseY + Math.sin(t * 1.4 + l.phase) * 0.09
        l.mesh.position.x = l.baseX + Math.cos(t * 0.5 + l.phase) * 0.14
      })

      // Subtle candlelight flicker
      if (isDark) {
        castleGlow.intensity = 36 + Math.sin(t * 3.1) * 3.5 + Math.cos(t * 5.7) * 1.8
      }

      // Smooth interactive camera parallax
      camera.position.x = THREE.MathUtils.lerp(camera.position.x, baseCam.x + pointer.x * 2.8, 0.04)
      camera.position.y = THREE.MathUtils.lerp(camera.position.y, baseCam.y + pointer.y * 1.2, 0.04)
      camera.lookAt(5.2, 4.4, -4)

      renderer.render(scene, camera)
    }

    if (prefersReduced) {
      renderFrame(0.5)
    } else {
      const animate = () => {
        renderFrame(clock.getElapsedTime())
        frameId = window.requestAnimationFrame(animate)
      }
      animate()
    }

    return () => {
      window.cancelAnimationFrame(frameId)
      window.removeEventListener('pointermove', handlePointerMove)
      window.removeEventListener('resize', resize)
      geometries.forEach((g) => g.dispose())
      materials.forEach((m) => m.dispose())
      renderer.dispose()

      if (renderer.domElement.parentNode === mountNode) {
        mountNode.removeChild(renderer.domElement)
      }
    }
  }, [isDark])

  return <div ref={mountRef} className="absolute inset-0" aria-hidden="true" />
}

export default CastleScene3D
