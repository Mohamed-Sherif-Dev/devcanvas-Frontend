"use client"

import { useState } from "react"
import { motion, AnimatePresence } from "framer-motion"
import { Sparkles, Send, Code2, Copy, Check, ArrowLeft, Wand2 } from "lucide-react"
import Link from "next/link"
import { useEditorStore } from "@/store/editorStore"
import { useRouter } from "next/navigation"

type Message = {
  role: "user" | "assistant"
  content: string
  code?: { html?: string; css?: string; js?: string }
}

const SUGGESTIONS = [
  "Create an animated gradient button",
  "Build a responsive navbar with hamburger menu",
  "Make a dark mode card component",
  "Create a CSS loading spinner",
  "Build a countdown timer",
  "Make an animated hero section",
  "Create a modal popup",
  "Build a CSS-only accordion",
]

export default function AIPage() {
  const [messages, setMessages] = useState<Message[]>([])
  const [input, setInput] = useState("")
  const [loading, setLoading] = useState(false)
  const [copied, setCopied] = useState<string | null>(null)
  const { setHtml, setCss, setJs } = useEditorStore()
  const router = useRouter()

  async function sendMessage(prompt: string) {
    if (!prompt.trim() || loading) return

    const userMessage: Message = { role: "user", content: prompt }
    setMessages((prev) => [...prev, userMessage])
    setInput("")
    setLoading(true)

    try {
      const res = await fetch("/api/ai", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ prompt }),
      })

      const data = await res.json()

      const assistantMessage: Message = {
        role: "assistant",
        content: data.explanation || "Here's your code!",
        code: data.code,
      }

      setMessages((prev) => [...prev, assistantMessage])
    } catch {
      setMessages((prev) => [
        ...prev,
        { role: "assistant", content: "Sorry, something went wrong. Please try again." },
      ])
    } finally {
      setLoading(false)
    }
  }

  function applyCode(code: { html?: string; css?: string; js?: string }) {
    if (code.html) setHtml(code.html)
    if (code.css) setCss(code.css)
    if (code.js) setJs(code.js)
    router.push("/editor")
  }

  function copyCode(text: string, id: string) {
    navigator.clipboard.writeText(text)
    setCopied(id)
    setTimeout(() => setCopied(null), 2000)
  }

  return (
    <div className="min-h-screen bg-[#0a0a0f] text-white flex flex-col">

      {/* Header */}
      <div className="border-b border-white/8 bg-[#0d0d0d] px-4 h-14 flex items-center gap-4">
        <Link href="/editor" className="flex items-center gap-2 text-gray-400 hover:text-white transition-colors">
          <ArrowLeft className="w-4 h-4" />
          <span className="text-sm">Back to Editor</span>
        </Link>
        <div className="flex items-center gap-2 ml-4">
          <div className="w-7 h-7 bg-gradient-to-br from-purple-500 to-pink-600 rounded-lg flex items-center justify-center">
            <Sparkles className="w-4 h-4 text-white" />
          </div>
          <span className="font-bold text-sm">
            AI <span className="text-purple-400">Assistant</span>
          </span>
        </div>
        <span className="ml-auto text-xs text-gray-600">Powered by LLaMA 3.1</span>
      </div>

      <div className="flex-1 flex flex-col max-w-4xl mx-auto w-full px-4 py-6">

        {/* Empty State */}
        {messages.length === 0 && (
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="flex-1 flex flex-col items-center justify-center text-center"
          >
            <div className="w-20 h-20 bg-gradient-to-br from-purple-500/20 to-pink-500/20 border border-purple-500/20 rounded-3xl flex items-center justify-center mb-6">
              <Wand2 className="w-10 h-10 text-purple-400" />
            </div>
            <h2 className="text-3xl font-bold mb-3">
              What do you want to <span className="text-purple-400">build?</span>
            </h2>
            <p className="text-gray-400 mb-10 max-w-md">
              Describe any UI component or effect and AI will write the HTML, CSS, and JavaScript for you.
            </p>

            {/* Suggestions */}
            <div className="grid grid-cols-2 md:grid-cols-4 gap-3 w-full max-w-2xl">
              {SUGGESTIONS.map((s) => (
                <button
                  key={s}
                  onClick={() => sendMessage(s)}
                  className="text-left text-xs bg-white/3 border border-white/8 hover:border-purple-500/30 hover:bg-purple-500/5 text-gray-400 hover:text-white px-3 py-2.5 rounded-xl transition-all"
                >
                  {s}
                </button>
              ))}
            </div>
          </motion.div>
        )}

        {/* Messages */}
        {messages.length > 0 && (
          <div className="flex-1 overflow-y-auto space-y-6 mb-6">
            <AnimatePresence>
              {messages.map((msg, i) => (
                <motion.div
                  key={i}
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  className={`flex ${msg.role === "user" ? "justify-end" : "justify-start"}`}
                >
                  <div className={`max-w-3xl ${msg.role === "user" ? "w-auto" : "w-full"}`}>
                    {/* User Message */}
                    {msg.role === "user" && (
                      <div className="bg-blue-500/15 border border-blue-500/20 text-white px-4 py-3 rounded-2xl rounded-tr-sm text-sm">
                        {msg.content}
                      </div>
                    )}

                    {/* Assistant Message */}
                    {msg.role === "assistant" && (
                      <div className="space-y-4">
                        <div className="flex items-start gap-3">
                          <div className="w-8 h-8 bg-gradient-to-br from-purple-500 to-pink-600 rounded-lg flex items-center justify-center shrink-0 mt-0.5">
                            <Sparkles className="w-4 h-4 text-white" />
                          </div>
                          <p className="text-gray-300 text-sm leading-relaxed pt-1">{msg.content}</p>
                        </div>

                        {/* Code Blocks */}
                        {msg.code && (
                          <div className="ml-11 space-y-3">
                            {(["html", "css", "js"] as const).map((lang) => {
                              if (!msg.code?.[lang]) return null
                              const copyId = `${i}-${lang}`
                              return (
                                <div key={lang} className="bg-[#111] border border-white/8 rounded-xl overflow-hidden">
                                  <div className="flex items-center justify-between px-4 py-2 border-b border-white/8 bg-[#0d0d0d]">
                                    <span className={`text-xs font-semibold uppercase ${
                                      lang === "html" ? "text-orange-400" :
                                      lang === "css" ? "text-blue-400" : "text-yellow-400"
                                    }`}>{lang}</span>
                                    <button
                                      onClick={() => copyCode(msg.code![lang]!, copyId)}
                                      className="flex items-center gap-1.5 text-xs text-gray-500 hover:text-white transition-colors"
                                    >
                                      {copied === copyId ? (
                                        <><Check className="w-3 h-3 text-green-400" /><span className="text-green-400">Copied!</span></>
                                      ) : (
                                        <><Copy className="w-3 h-3" />Copy</>
                                      )}
                                    </button>
                                  </div>
                                  <pre className="p-4 text-xs text-gray-300 overflow-x-auto max-h-48 font-mono leading-relaxed">
                                    <code>{msg.code![lang]}</code>
                                  </pre>
                                </div>
                              )
                            })}

                            {/* Apply Button */}
                            <button
                              onClick={() => applyCode(msg.code!)}
                              className="flex items-center gap-2 bg-purple-500 hover:bg-purple-400 text-white font-semibold px-5 py-2.5 rounded-xl transition-colors text-sm"
                            >
                              <Code2 className="w-4 h-4" />
                              Apply to Editor
                            </button>
                          </div>
                        )}
                      </div>
                    )}
                  </div>
                </motion.div>
              ))}
            </AnimatePresence>

            {/* Loading */}
            {loading && (
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                className="flex items-start gap-3"
              >
                <div className="w-8 h-8 bg-gradient-to-br from-purple-500 to-pink-600 rounded-lg flex items-center justify-center shrink-0">
                  <Sparkles className="w-4 h-4 text-white animate-pulse" />
                </div>
                <div className="flex gap-1.5 pt-3">
                  {[0, 1, 2].map((i) => (
                    <div
                      key={i}
                      className="w-2 h-2 bg-purple-400 rounded-full animate-bounce"
                      style={{ animationDelay: `${i * 0.15}s` }}
                    />
                  ))}
                </div>
              </motion.div>
            )}
          </div>
        )}

        {/* Input */}
        <div className="relative">
          <textarea
            value={input}
            onChange={(e) => setInput(e.target.value)}
            onKeyDown={(e) => {
              if (e.key === "Enter" && !e.shiftKey) {
                e.preventDefault()
                sendMessage(input)
              }
            }}
            placeholder="Describe what you want to build... (Enter to send)"
            rows={3}
            className="w-full bg-white/3 border border-white/10 rounded-2xl px-4 py-3 pr-14 text-white placeholder-gray-600 focus:outline-none focus:border-purple-500/50 resize-none text-sm"
          />
          <button
            onClick={() => sendMessage(input)}
            disabled={!input.trim() || loading}
            className="absolute right-3 bottom-3 w-9 h-9 bg-purple-500 hover:bg-purple-400 disabled:opacity-30 text-white rounded-xl flex items-center justify-center transition-all"
          >
            <Send className="w-4 h-4" />
          </button>
        </div>
      </div>
    </div>
  )
}