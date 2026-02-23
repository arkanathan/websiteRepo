"use client"

import { useEffect, useRef, useState } from "react"
import { Globe, Crosshair, Zap, ShieldCheck, Activity, Terminal, Play, Lock, Wifi, AlertOctagon } from "lucide-react"

// --- CONFIGURATION ---
const MAX_ARCS = 12
const MISSILE_SPEED = 0.08 // Fast, kinetic strike
const PARTICLE_COUNT = 600 // Thicker landmasses

declare global {
  interface Window {
    THREE: any
  }
}

// --- MISSION LOGS ---
const LOGS = {
  IDLE: [
    "GLOBAL_SENSORS: ONLINE",
    "INTERCEPTING DARK_WEB TRAFFIC...",
    "PATTERN ANALYSIS: PASSIVE",
  ],
  SCANNING: [
    "INITIATING SONAR PULSE...",
    "MAPPING HOSTILE NODES...",
    "DECRYPTING SIGNATURES...",
  ],
  LOCKED: [
    "THREAT CONFIRMED: APT-29",
    "CALCULATING INTERCEPTION VECTORS...",
    "TARGETS ACQUIRED. WEAPONS FREE.",
  ],
  STRIKING: [
    "CORE DISCHARGE DETECTED.",
    "KINETIC IMPACT IMMINENT...",
    "NEUTRALIZING TARGETS...",
  ],
  CLEAN: [
    "CONFIRMED KILL: ALL TARGETS.",
    "NETWORK SECURED.",
    "SYSTEM STATUS: GREEN.",
  ],
}

export default function HeroGlobe() {
  const containerRef = useRef<HTMLDivElement>(null)
  const [phase, setPhase] = useState<"IDLE" | "SCANNING" | "LOCKED" | "STRIKING" | "CLEAN">("IDLE")
  const [narrative, setNarrative] = useState("")
  
  const sceneRef = useRef<any>(null)
  const initRef = useRef(false)

  // --- NARRATIVE ENGINE ---
  useEffect(() => {
    let lineIdx = 0
    let charIdx = 0
    let currentText = ""
    let timeout: NodeJS.Timeout

    const typeWriter = () => {
      const lines = LOGS[phase]
      const targetLine = lines[lineIdx % lines.length]

      if (charIdx < targetLine.length) {
        currentText += targetLine[charIdx]
        setNarrative(currentText)
        charIdx++
        timeout = setTimeout(typeWriter, 30)
      } else {
        timeout = setTimeout(() => {
          currentText = ""
          setNarrative("")
          charIdx = 0
          lineIdx++
          typeWriter()
        }, 2000)
      }
    }

    typeWriter()
    return () => clearTimeout(timeout)
  }, [phase])

  // --- THREE.JS INIT ---
  useEffect(() => {
    if (initRef.current) return
    initRef.current = true

    const loadThree = () => {
      return new Promise<void>((resolve) => {
        if (window.THREE) { resolve(); return }
        const script = document.createElement("script")
        script.src = "https://cdnjs.cloudflare.com/ajax/libs/three.js/r128/three.min.js"
        script.onload = () => {
           const controls = document.createElement("script")
           controls.src = "https://cdn.jsdelivr.net/npm/three@0.128.0/examples/js/controls/OrbitControls.js"
           controls.onload = () => resolve()
           document.head.appendChild(controls)
        }
        document.head.appendChild(script)
      })
    }

    loadThree().then(() => setTimeout(initScene, 100))
  }, [])

  const initScene = () => {
    if (!containerRef.current || !window.THREE) return
    const THREE = window.THREE
    const w = containerRef.current.clientWidth
    const h = containerRef.current.clientHeight

    // 1. SCENE SETUP
    const scene = new THREE.Scene()
    scene.fog = new THREE.FogExp2(0x020617, 0.02) // Dark atmosphere

    const camera = new THREE.PerspectiveCamera(45, w / h, 0.1, 1000)
    camera.position.set(0, 1.5, 6.0)

    const renderer = new THREE.WebGLRenderer({ alpha: true, antialias: true })
    renderer.setSize(w, h)
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2))
    containerRef.current.appendChild(renderer.domElement)

    const controls = new (THREE as any).OrbitControls(camera, renderer.domElement)
    controls.enableDamping = true
    controls.autoRotate = true
    controls.autoRotateSpeed = 0.8
    controls.enableZoom = false
    controls.enablePan = false

    // 2. MACAN CORE (The Singularity)
    const coreGroup = new THREE.Group()
    scene.add(coreGroup)

    const nGeo = new THREE.OctahedronGeometry(0.3, 0)
    const nMat = new THREE.MeshBasicMaterial({ color: 0xffffff, wireframe: true })
    const nucleus = new THREE.Mesh(nGeo, nMat)
    coreGroup.add(nucleus)

    // 3. GLOBE (High Visibility)
    const globeGroup = new THREE.Group()
    scene.add(globeGroup)

    // A. Occlusion Sphere (Solid Black inside to hide back lines)
    const occMesh = new THREE.Mesh(
        new THREE.IcosahedronGeometry(1.75, 4),
        new THREE.MeshBasicMaterial({ color: 0x020617 })
    )
    globeGroup.add(occMesh)

    // B. The Grid (Bright & Clear)
    const shell = new THREE.Mesh(
        new THREE.IcosahedronGeometry(1.8, 3),
        new THREE.MeshBasicMaterial({ 
            color: 0x1e293b, // Slate Blue
            wireframe: true, 
            transparent: true, 
            opacity: 0.3 // Increased visibility
        })
    )
    globeGroup.add(shell)

    // C. Landmass Points (Continents)
    const pGeo = new THREE.BufferGeometry()
    const pPos = []
    // Simple noise-like generation
    for(let i=0; i<PARTICLE_COUNT; i++) {
        const phi = Math.acos(-1 + (2*i)/PARTICLE_COUNT)
        const theta = Math.sqrt(PARTICLE_COUNT * Math.PI) * phi
        // Masking to create "Islands"
        if(Math.sin(phi*5) * Math.cos(theta*5) > -0.2) {
            const r = 1.82 // Slightly above shell
            const x = r * Math.sin(phi) * Math.cos(theta)
            const y = r * Math.sin(phi) * Math.sin(theta)
            const z = r * Math.cos(phi)
            pPos.push(x,y,z)
        }
    }
    pGeo.setAttribute('position', new THREE.Float32BufferAttribute(pPos, 3))
    const points = new THREE.Points(pGeo, new THREE.PointsMaterial({ color: 0x00f3ff, size: 0.02 }))
    globeGroup.add(points)

    // D. Atmosphere Glow (Halo)
    const haloGeo = new THREE.IcosahedronGeometry(1.9, 3)
    const haloMat = new THREE.MeshBasicMaterial({
        color: 0x00f3ff,
        transparent: true,
        opacity: 0.05,
        side: THREE.BackSide,
        blending: THREE.AdditiveBlending
    })
    globeGroup.add(new THREE.Mesh(haloGeo, haloMat))

    // 4. THREAT ARCS (The Attackers)
    const arcsGroup = new THREE.Group()
    globeGroup.add(arcsGroup)
    const activeArcs: any[] = []

    const spawnArc = () => {
        if (sceneRef.current?.phase !== 'IDLE') return
        if (activeArcs.length >= MAX_ARCS) return

        const r = 1.8
        const getPoint = () => {
            const phi = Math.acos(2 * Math.random() - 1)
            const theta = Math.random() * Math.PI * 2
            return new THREE.Vector3(
                r * Math.sin(phi) * Math.cos(theta),
                r * Math.sin(phi) * Math.sin(theta),
                r * Math.cos(phi)
            )
        }
        const start = getPoint()
        const end = getPoint()
        const mid = start.clone().add(end).multiplyScalar(0.5).normalize().multiplyScalar(r + 0.8)

        const curve = new THREE.QuadraticBezierCurve3(start, mid, end)
        const points = curve.getPoints(40)
        const geo = new THREE.BufferGeometry().setFromPoints(points)
        
        const line = new THREE.Line(geo, new THREE.LineBasicMaterial({ color: 0xff006e, transparent: true, opacity: 0.1 }))
        const dot = new THREE.Mesh(new THREE.SphereGeometry(0.04), new THREE.MeshBasicMaterial({ color: 0xff006e }))
        
        // Target Reticle (Hidden until LOCK)
        const retGeo = new THREE.RingGeometry(0.06, 0.08, 16)
        const retMat = new THREE.MeshBasicMaterial({ color: 0x00f3ff, side: THREE.DoubleSide, transparent: true, opacity: 0 })
        const reticle = new THREE.Mesh(retGeo, retMat)
        reticle.position.copy(end)
        reticle.lookAt(0,0,0)

        arcsGroup.add(line); arcsGroup.add(dot); globeGroup.add(reticle)
        
        activeArcs.push({ line, dot, reticle, curve, progress: 0, speed: 0.005 + Math.random()*0.005 })
    }

    // 5. SCANNER WAVE (Phase 1)
    const scannerMesh = new THREE.Mesh(
        new THREE.SphereGeometry(1.9, 32, 32),
        new THREE.MeshBasicMaterial({ color: 0x00f3ff, wireframe: true, transparent: true, opacity: 0 })
    )
    globeGroup.add(scannerMesh)

    // 6. MISSILES (Phase 3)
    const missileGroup = new THREE.Group()
    scene.add(missileGroup)

    // 7. ANIMATION LOOP
    let frame = 0
    const animate = () => {
        frame++
        controls.update()
        const currPhase = sceneRef.current?.phase || 'IDLE'

        // A. Core Pulse (Heartbeat)
        const pulseSpeed = currPhase === 'LOCKED' ? 0.2 : 0.05
        const s = 1 + Math.sin(frame * pulseSpeed) * 0.05
        coreGroup.scale.set(s,s,s)
        nucleus.rotation.y += 0.02
        nucleus.rotation.z -= 0.01

        // B. Arcs Logic
        if (currPhase === 'IDLE' && Math.random() > 0.9) spawnArc()

        for (let i = activeArcs.length - 1; i >= 0; i--) {
            const arc = activeArcs[i]
            arc.progress += arc.speed
            
            if (arc.progress <= 1) {
                arc.dot.position.copy(arc.curve.getPoint(arc.progress))
                
                // PHASE 2: LOCKING VISUALS
                if (currPhase === 'LOCKED' || currPhase === 'STRIKING') {
                    arc.line.material.color.setHex(0x00f3ff); arc.line.material.opacity = 0.3
                    arc.dot.material.color.setHex(0x00f3ff)
                    arc.reticle.material.opacity = 0.8
                    arc.reticle.rotation.z += 0.1
                } else {
                    arc.line.material.color.setHex(0xff006e); arc.line.material.opacity = 0.1
                    arc.dot.material.color.setHex(0xff006e)
                    arc.reticle.material.opacity = 0
                }
            } else {
                if (currPhase === 'IDLE') arc.progress = 0
                else if (currPhase === 'CLEAN') { /* Fading out handled in clean phase */ }
                else {
                    // Only remove if loop finished and we aren't locking
                    if(currPhase === 'SCANNING') arc.progress = 0
                }
            }
        }

        // C. PHASE 1: SCANNING (Sonar Pulse)
        if (currPhase === 'SCANNING') {
            const wave = (frame % 60) / 60
            scannerMesh.scale.setScalar(1 + wave * 0.2)
            scannerMesh.material.opacity = (1 - wave) * 0.3
        } else {
            scannerMesh.material.opacity = 0
        }

        // D. PHASE 3: STRIKING (Missiles)
        if (currPhase === 'STRIKING') {
            // Fire logic
            if (frame % 15 === 0 && activeArcs.length > 0) {
                const idx = Math.floor(Math.random() * activeArcs.length)
                const target = activeArcs[idx]
                
                // Launch Missile
                const start = new THREE.Vector3(0,0,0)
                const end = target.dot.position.clone().applyMatrix4(globeGroup.matrixWorld)
                
                // Simple projectile mesh
                const mGeo = new THREE.SphereGeometry(0.03)
                const mMat = new THREE.MeshBasicMaterial({ color: 0x00f3ff })
                const missile = new THREE.Mesh(mGeo, mMat)
                missile.position.copy(start)
                
                // Store animation data on object
                missile.userData = { 
                    start, end, 
                    progress: 0, 
                    targetObj: target 
                }
                missileGroup.add(missile)
            }

            // Update Missiles
            for(let i=missileGroup.children.length-1; i>=0; i--) {
                const m = missileGroup.children[i]
                m.userData.progress += MISSILE_SPEED
                
                // Linear Interpolation
                m.position.lerpVectors(m.userData.start, m.userData.end, m.userData.progress)
                
                if (m.userData.progress >= 1) {
                    // Impact
                    createExplosion(m.userData.end)
                    
                    // Destroy Threat
                    const t = m.userData.targetObj
                    arcsGroup.remove(t.line); arcsGroup.remove(t.dot); globeGroup.remove(t.reticle)
                    const tIdx = activeArcs.indexOf(t)
                    if(tIdx > -1) activeArcs.splice(tIdx, 1)
                    
                    missileGroup.remove(m)
                }
            }

            if (activeArcs.length === 0 && missileGroup.children.length === 0) {
                setPhase("CLEAN"); sceneRef.current.phase = "CLEAN"
                setTimeout(() => { setPhase("IDLE"); sceneRef.current.phase = "IDLE" }, 4000)
            }
        }

        renderer.render(scene, camera)
        requestAnimationFrame(animate)
    }

    const createExplosion = (pos: any) => {
        const geo = new THREE.RingGeometry(0.05, 0.1, 16)
        const mat = new THREE.MeshBasicMaterial({ color: 0x00f3ff, side: THREE.DoubleSide, transparent: true })
        const ring = new THREE.Mesh(geo, mat)
        ring.position.copy(pos)
        ring.lookAt(0,0,0)
        scene.add(ring)
        
        let s = 1
        const exp = setInterval(() => {
            s += 0.3; ring.scale.set(s,s,1); ring.material.opacity -= 0.15
            if(ring.material.opacity <= 0) { scene.remove(ring); clearInterval(exp) }
        }, 30)
    }

    animate()
    sceneRef.current = { phase: 'IDLE' }

    const handleResize = () => {
        if(!containerRef.current) return
        camera.aspect = containerRef.current.clientWidth / containerRef.current.clientHeight
        camera.updateProjectionMatrix()
        renderer.setSize(containerRef.current.clientWidth, containerRef.current.clientHeight)
        // Adaptive Camera
        camera.position.z = containerRef.current.clientWidth < 768 ? 8.5 : 6.0
    }
    window.addEventListener('resize', handleResize)
    handleResize()
  }

  // --- CONTROLLER ---
  const handleAction = async () => {
      if (phase !== "IDLE" || !sceneRef.current) return
      
      setPhase("SCANNING"); sceneRef.current.phase = "SCANNING"
      await new Promise(r => setTimeout(r, 2000))
      
      setPhase("LOCKED"); sceneRef.current.phase = "LOCKED"
      await new Promise(r => setTimeout(r, 1500))
      
      setPhase("STRIKING"); sceneRef.current.phase = "STRIKING"
  }

  return (
    <div className="relative w-full h-full bg-[#020617] overflow-hidden font-mono group selection:bg-[#00f3ff] selection:text-black">
      
      {/* 3D CANVAS */}
      <div ref={containerRef} className="absolute inset-0 z-0" />
      
      {/* CINEMATIC OVERLAYS */}
      <div className="absolute inset-0 pointer-events-none bg-[radial-gradient(circle_at_center,transparent_0%,#020617_90%)] z-10" />
      <div className="absolute inset-0 pointer-events-none opacity-10 bg-[linear-gradient(rgba(18,16,16,0)_50%,rgba(0,0,0,0.1)_50%)] bg-[length:100%_4px] z-10" />

      {/* TOP LEFT: MISSION LOG */}
      <div className="absolute top-8 left-8 z-20 w-80 pointer-events-none">
         <div className="flex items-center gap-2 text-[#00f3ff] mb-2 border-b border-[#00f3ff]/30 pb-2">
            <Terminal className="w-4 h-4" />
            <span className="text-xs font-bold tracking-[0.2em]">LIVE_INTEL_FEED</span>
         </div>
         <div className="text-xs text-[#00f3ff]/80 font-bold h-16 leading-relaxed typing-effect">
            {narrative}
         </div>
      </div>

      {/* TOP RIGHT: METRICS */}
      <div className="absolute top-8 right-8 z-20 text-right pointer-events-none hidden md:block">
         <div className="flex flex-col gap-1">
            <div className="flex items-center justify-end gap-2 text-slate-500 text-[10px]">
               GEO_NODES: <span className="text-[#00f3ff]">2,491</span>
            </div>
            <div className="flex items-center justify-end gap-2 text-slate-500 text-[10px]">
               THREAT_INDEX: <span className={phase === 'IDLE' ? "text-[#ff006e]" : "text-[#00f3ff]"}>CRITICAL</span>
            </div>
         </div>
      </div>

      {/* BOTTOM LEFT: STATUS */}
      <div className="absolute bottom-12 left-8 z-20 pointer-events-none hidden md:flex items-center gap-2 bg-[#0f172a]/80 px-4 py-2 border-l-2 border-[#00f3ff]">
         <Wifi className="w-4 h-4 text-[#00f3ff]" />
         <span className="text-[#00f3ff] text-xs font-bold tracking-widest">UPLINK: SECURE</span>
      </div>

      {/* BOTTOM RIGHT: ACTION DECK */}
      <div className="absolute bottom-12 right-8 z-30 flex flex-col items-end gap-4">
         <div className="h-8 w-[1px] bg-[#00f3ff]/30 mr-8" />
         
         <button 
            onClick={handleAction}
            disabled={phase !== "IDLE"}
            className={`
               relative group flex items-center gap-4 px-10 py-4 bg-[#0f172a]/90 backdrop-blur-xl border-r-4 border-t border-b transition-all duration-500
               ${phase === "CLEAN" ? "border-r-[#39ff14] border-y-[#39ff14]/30 shadow-[0_0_40px_rgba(57,255,20,0.2)]" : 
                (phase === "IDLE" ? "border-r-[#00f3ff] border-y-[#00f3ff]/30 shadow-[0_0_40px_rgba(0,243,255,0.2)] hover:pr-14" : "border-r-[#00f3ff] border-y-[#00f3ff]/30 opacity-80 cursor-wait")}
            `}
            style={{ clipPath: "polygon(10% 0, 100% 0, 100% 100%, 0% 100%)" }}
         >
            <div className="absolute inset-0 bg-[linear-gradient(transparent_50%,rgba(0,243,255,0.1)_50%)] bg-[length:100%_4px] opacity-50 pointer-events-none" />

            {phase === "IDLE" && (
                <>
                   <span className="text-[#00f3ff] text-xs font-black tracking-[0.25em]">INITIATE DEFENSE</span>
                   <Play className="w-5 h-5 text-[#00f3ff] fill-current" />
                </>
            )}
            
            {(phase === "SCANNING" || phase === "LOCKED") && (
                <>
                   <span className="text-[#00f3ff] text-xs font-black tracking-[0.25em]">ANALYZING...</span>
                   <Activity className="w-5 h-5 text-[#00f3ff] animate-pulse" />
                </>
            )}

            {phase === "STRIKING" && (
                <>
                   <span className="text-[#00f3ff] text-xs font-black tracking-[0.25em]">ENGAGED</span>
                   <Zap className="w-5 h-5 text-[#00f3ff] animate-bounce" />
                </>
            )}

            {phase === "CLEAN" && (
                <>
                   <span className="text-[#39ff14] text-xs font-black tracking-[0.25em]">SECURE</span>
                   <ShieldCheck className="w-5 h-5 text-[#39ff14]" />
                </>
            )}
         </button>
      </div>

    </div>
  )
}
