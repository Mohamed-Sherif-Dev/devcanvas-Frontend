"use client"

import { useEffect, useRef } from "react"
import Link from "next/link"
import { motion } from "framer-motion"
import { Code2, Play, Sparkles, Zap, LayoutTemplate, Github } from "lucide-react"
import * as THREE from "three"

function ThreeBackground() {
  const mountRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    if (!mountRef.current) return

    // Scene
    const scene = new THREE.Scene()
    const camera = new THREE.PerspectiveCamera(75, window.innerWidth / window.innerHeight, 0.1, 1000)
    const renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true })
    renderer.setSize(window.innerWidth, window.innerHeight)
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2))
    mountRef.current.appendChild(renderer.domElement)

    // Particles
    const geometry = new THREE.BufferGeometry()
    const count = 2000
    const positions = new Float32Array(count * 3)
    const colors = new Float32Array(count * 3)

    for (let i = 0; i < count * 3; i++) {
      positions[i] = (Math.random() - 0.5) * 20
    }

    for (let i = 0; i < count; i++) {
      const rand = Math.random()
      if (rand < 0.33) {
        // Blue
        colors[i * 3] = 0.23
        colors[i * 3 + 1] = 0.51
        colors[i * 3 + 2] = 1
      } else if (rand < 0.66) {
        // Purple
        colors[i * 3] = 0.54
        colors[i * 3 + 1] = 0.36
        colors[i * 3 + 2] = 1
      } else {
        // Cyan
        colors[i * 3] = 0.13
        colors[i * 3 + 1] = 0.83
        colors[i * 3 + 2] = 1
      }
    }

    geometry.setAttribute("position", new THREE.BufferAttribute(positions, 3))
    geometry.setAttribute("color", new THREE.BufferAttribute(colors, 3))

    const material = new THREE.PointsMaterial({
      size: 0.03,
      vertexColors: true,
      transparent: true,
      opacity: 0.6,
      sizeAttenuation: true,
    })

    const particles = new THREE.Points(geometry, material)
    scene.add(particles)

    // Lines
    const lineMaterial = new THREE.LineBasicMaterial({
      color: 0x3b82f6,
      transparent: true,
      opacity: 0.05,
    })

    for (let i = 0; i < 30; i++) {
      const lineGeo = new THREE.BufferGeometry()
      const linePositions = new Float32Array(6)
      for (let j = 0; j < 6; j++) {
        linePositions[j] = (Math.random() - 0.5) * 20
      }
      lineGeo.setAttribute("position", new THREE.BufferAttribute(linePositions, 3))
      scene.add(new THREE.Line(lineGeo, lineMaterial))
    }

    camera.position.z = 5

    // Mouse
    let mouseX = 0
    let mouseY = 0
    const handleMouse = (e: MouseEvent) => {
      mouseX = (e.clientX / window.innerWidth - 0.5) * 0.5
      mouseY = (e.clientY / window.innerHeight - 0.5) * 0.5
    }
    window.addEventListener("mousemove", handleMouse)

    // Resize
    const handleResize = () => {
      camera.aspect = window.innerWidth / window.innerHeight
      camera.updateProjectionMatrix()
      renderer.setSize(window.innerWidth, window.innerHeight)
    }
    window.addEventListener("resize", handleResize)

    // Animate
    let frame: number
    const animate = () => {
      frame = requestAnimationFrame(animate)
      particles.rotation.y += 0.0003
      particles.rotation.x += 0.0001
      camera.position.x += (mouseX - camera.position.x) * 0.02
      camera.position.y += (-mouseY - camera.position.y) * 0.02
      camera.lookAt(scene.position)
      renderer.render(scene, camera)
    }
    animate()

    return () => {
      cancelAnimationFrame(frame)
      window.removeEventListener("mousemove", handleMouse)
      window.removeEventListener("resize", handleResize)
      if (mountRef.current) {
        mountRef.current.removeChild(renderer.domElement)
      }
      geometry.dispose()
      material.dispose()
      renderer.dispose()
    }
  }, [])

  return <div ref={mountRef} className="fixed inset-0 pointer-events-none" />
}

export default function HomePage() {
  return (
    <div className="min-h-screen bg-[#0a0a0f] text-white overflow-hidden relative">

      {/* Three.js Background */}
      <ThreeBackground />

      {/* Gradient Overlays */}
      <div className="fixed inset-0 pointer-events-none">
        <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-blue-600/8 rounded-full blur-3xl" />
        <div className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-purple-600/8 rounded-full blur-3xl" />
      </div>

      {/* Navbar */}
      <nav className="relative z-10 max-w-7xl mx-auto px-6 h-16 flex items-center justify-between">
        <div className="flex items-center gap-2">
          <div className="w-8 h-8 bg-gradient-to-br from-blue-500 to-purple-600 rounded-lg flex items-center justify-center">
            <Code2 className="w-4 h-4 text-white" />
          </div>
          <span className="font-bold text-lg">
            Dev<span className="text-blue-400">Canvas</span>
          </span>
        </div>
        <div className="flex items-center gap-4">
          <Link href="/templates" className="text-sm text-gray-400 hover:text-white transition-colors">
            Templates
          </Link>
          <Link
            href="/editor"
            className="flex items-center gap-2 bg-blue-500 hover:bg-blue-400 text-white font-semibold px-5 py-2 rounded-xl transition-all hover:scale-105 text-sm"
          >
            <Play className="w-4 h-4" />
            Open Editor
          </Link>
        </div>
      </nav>

      {/* Hero */}
      <section className="relative z-10 max-w-5xl mx-auto px-6 pt-24 pb-20 text-center">

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="inline-flex items-center gap-2 bg-blue-500/10 border border-blue-500/20 text-blue-400 text-sm px-4 py-1.5 rounded-full mb-8"
        >
          <Sparkles className="w-4 h-4" />
          AI-Powered Code Editor
        </motion.div>

        <motion.h1
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1 }}
          className="text-6xl md:text-8xl font-bold mb-6 leading-none tracking-tight"
        >
          Code. Preview.
          <span className="block bg-gradient-to-r from-blue-400 via-purple-400 to-cyan-400 bg-clip-text text-transparent">
            Ship.
          </span>
        </motion.h1>

        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
          className="text-gray-400 text-xl mb-10 max-w-2xl mx-auto leading-relaxed"
        >
          A live code editor with real-time preview, AI code generation,
          and 6+ ready-to-use templates. Built for developers who move fast.
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3 }}
          className="flex flex-col sm:flex-row gap-4 justify-center mb-20"
        >
          <Link
            href="/editor"
            className="group flex items-center justify-center gap-2 bg-blue-500 hover:bg-blue-400 text-white font-bold px-8 py-4 rounded-2xl transition-all hover:scale-105 text-lg"
          >
            <Play className="w-5 h-5" />
            Start Coding Free
          </Link>
          <Link
            href="/templates"
            className="flex items-center justify-center gap-2 bg-white/5 border border-white/10 hover:bg-white/10 text-white font-semibold px-8 py-4 rounded-2xl transition-all text-lg"
          >
            <LayoutTemplate className="w-5 h-5" />
            Browse Templates
          </Link>
        </motion.div>

        {/* Editor Preview */}
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.4 }}
          className="relative mx-auto max-w-4xl"
        >
          <div className="bg-[#111] border border-white/10 rounded-2xl overflow-hidden shadow-2xl">
            {/* Fake Editor Bar */}
            <div className="flex items-center gap-2 px-4 py-3 bg-[#0d0d0d] border-b border-white/8">
              <div className="flex gap-1.5">
                <div className="w-3 h-3 rounded-full bg-red-500/50" />
                <div className="w-3 h-3 rounded-full bg-yellow-500/50" />
                <div className="w-3 h-3 rounded-full bg-green-500/50" />
              </div>
              <div className="flex gap-1 ml-4">
                {["HTML", "CSS", "JS"].map((tab, i) => (
                  <div
                    key={tab}
                    className={`px-3 py-1 rounded-md text-xs font-medium ${
                      i === 0
                        ? "bg-orange-500/20 text-orange-400"
                        : "text-gray-600"
                    }`}
                  >
                    {tab}
                  </div>
                ))}
              </div>
              <div className="ml-auto text-xs text-gray-600">Live Preview ●</div>
            </div>

            {/* Fake Code */}
            <div className="grid grid-cols-2 divide-x divide-white/5">
              <div className="p-4 text-left font-mono text-xs leading-relaxed">
                <div><span className="text-purple-400">{"<div"}</span> <span className="text-blue-400">class</span><span className="text-gray-400">{"="}</span><span className="text-green-400">"hero"</span><span className="text-purple-400">{">"}</span></div>
                <div className="ml-4"><span className="text-purple-400">{"<h1>"}</span><span className="text-gray-300">Hello World</span><span className="text-purple-400">{"</h1>"}</span></div>
                <div className="ml-4"><span className="text-purple-400">{"<p>"}</span><span className="text-gray-300">Built with DevCanvas</span><span className="text-purple-400">{"</p>"}</span></div>
                <div className="ml-4"><span className="text-purple-400">{"<button"}</span> <span className="text-blue-400">onclick</span><span className="text-gray-400">{"="}</span><span className="text-green-400">"run()"</span><span className="text-purple-400">{">"}</span><span className="text-gray-300">Click me</span><span className="text-purple-400">{"</button>"}</span></div>
                <div><span className="text-purple-400">{"</div>"}</span></div>
                <div className="mt-3 text-gray-700">{"// Live preview updates"}</div>
                <div className="text-gray-700">{"// as you type... ✨"}</div>
              </div>
              <div className="bg-gradient-to-br from-[#0a0a1a] to-[#1a1a2e] p-4 flex items-center justify-center">
                <div className="text-center">
                  <div className="text-2xl font-bold bg-gradient-to-r from-blue-400 to-purple-400 bg-clip-text text-transparent mb-2">
                    Hello World
                  </div>
                  <div className="text-gray-500 text-sm mb-3">Built with DevCanvas</div>
                  <div className="bg-gradient-to-r from-blue-500 to-purple-600 text-white text-xs px-4 py-2 rounded-xl">
                    Click me
                  </div>
                </div>
              </div>
            </div>
          </div>
          <div className="absolute inset-0 bg-gradient-to-t from-[#0a0a0f] via-transparent to-transparent pointer-events-none rounded-2xl" />
        </motion.div>
      </section>

      {/* Features */}
      <section className="relative z-10 max-w-5xl mx-auto px-6 py-20">
        <motion.h2
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          className="text-3xl font-bold text-center mb-12"
        >
          Everything you need to code faster
        </motion.h2>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
          {[
            { icon: Code2, title: "Smart Editor", desc: "Syntax highlighting, autocomplete, error detection with CodeMirror 6", color: "text-blue-400", bg: "bg-blue-500/10", border: "border-blue-500/20" },
            { icon: Zap, title: "Live Preview", desc: "Instant preview updates as you type. See changes in real-time", color: "text-green-400", bg: "bg-green-500/10", border: "border-green-500/20" },
            { icon: Sparkles, title: "AI Assistant", desc: "Describe what you want and AI writes the HTML, CSS & JS", color: "text-purple-400", bg: "bg-purple-500/10", border: "border-purple-500/20" },
            { icon: LayoutTemplate, title: "Templates", desc: "6+ ready-to-use templates to jumpstart your projects", color: "text-amber-400", bg: "bg-amber-500/10", border: "border-amber-500/20" },
          ].map((f, i) => (
            <motion.div
              key={f.title}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1 }}
              className={`bg-gradient-to-br ${f.bg}/50 border ${f.border} rounded-2xl p-6`}
            >
              <div className={`w-10 h-10 ${f.bg} rounded-xl flex items-center justify-center mb-4`}>
                <f.icon className={`w-5 h-5 ${f.color}`} />
              </div>
              <h3 className="font-bold mb-2">{f.title}</h3>
              <p className="text-gray-500 text-sm leading-relaxed">{f.desc}</p>
            </motion.div>
          ))}
        </div>
      </section>

      {/* CTA */}
      <section className="relative z-10 max-w-3xl mx-auto px-6 py-20 text-center">
        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          className="bg-gradient-to-br from-blue-500/10 to-purple-500/10 border border-blue-500/20 rounded-3xl p-12"
        >
          <div className="text-5xl mb-4">🚀</div>
          <h2 className="text-3xl font-bold mb-4">Ready to start coding?</h2>
          <p className="text-gray-400 mb-8">
            No signup required. Open the editor and start building instantly.
          </p>
          <Link
            href="/editor"
            className="inline-flex items-center gap-2 bg-blue-500 hover:bg-blue-400 text-white font-bold px-10 py-4 rounded-2xl transition-all hover:scale-105 text-lg"
          >
            <Play className="w-5 h-5" />
            Open Editor Free
          </Link>
        </motion.div>
      </section>

      {/* Footer */}
      <footer className="relative z-10 border-t border-white/5 py-8 px-6">
        <div className="max-w-7xl mx-auto flex items-center justify-between">
          <div className="flex items-center gap-2">
            <div className="w-6 h-6 bg-gradient-to-br from-blue-500 to-purple-600 rounded-md flex items-center justify-center">
              <Code2 className="w-3 h-3 text-white" />
            </div>
            <span className="font-bold text-sm">DevCanvas</span>
          </div>
          <p className="text-gray-600 text-sm">Built by Mohammed Sherif</p>
        </div>
      </footer>
    </div>
  )
}