"use client"

import { useEditorStore } from "@/store/editorStore"
import { useEffect, useRef, useState } from "react"
import { RefreshCw, ExternalLink, Monitor, Smartphone, Tablet } from "lucide-react"

const VIEWPORTS = {
  desktop: "100%",
  tablet: "768px",
  mobile: "375px",
}

export default function Preview() {
  const { html, css, js, autoRun } = useEditorStore()
  const iframeRef = useRef<HTMLIFrameElement>(null)
  const [viewport, setViewport] = useState<"desktop" | "tablet" | "mobile">("desktop")
  const [isLoading, setIsLoading] = useState(false)

  const buildDocument = () => `
    <!DOCTYPE html>
    <html lang="en">
    <head>
      <meta charset="UTF-8">
      <meta name="viewport" content="width=device-width, initial-scale=1.0">
      <style>${css}</style>
    </head>
    <body>
      ${html.includes("<body") ? html.match(/<body[^>]*>([\s\S]*)<\/body>/i)?.[1] || html : html}
      <script>
        window.onerror = function(msg, src, line, col, err) {
          window.parent.postMessage({ type: 'error', message: msg, line }, '*');
          return false;
        };
        console.log = function(...args) {
          window.parent.postMessage({ type: 'log', message: args.join(' ') }, '*');
        };
        try {
          ${js}
        } catch(e) {
          window.parent.postMessage({ type: 'error', message: e.message }, '*');
        }
      </script>
    </body>
    </html>
  `

  function runCode() {
    setIsLoading(true)
    if (iframeRef.current) {
      iframeRef.current.srcdoc = buildDocument()
    }
    setTimeout(() => setIsLoading(false), 500)
  }

  useEffect(() => {
    if (autoRun) {
      const timer = setTimeout(runCode, 800)
      return () => clearTimeout(timer)
    }
  }, [html, css, js, autoRun])

  function openInNewTab() {
    const win = window.open()
    if (win) {
      win.document.write(buildDocument())
      win.document.close()
    }
  }

  return (
    <div className="flex flex-col h-full bg-[#0a0a0f]">

      {/* Preview Toolbar */}
      <div className="flex items-center gap-2 px-4 h-11 border-b border-white/8 bg-[#0d0d0d]">
        <span className="text-xs text-gray-500 font-medium uppercase tracking-wider">Preview</span>

        {/* Viewport */}
        <div className="flex items-center gap-1 ml-4">
          {[
            { key: "desktop", icon: Monitor },
            { key: "tablet", icon: Tablet },
            { key: "mobile", icon: Smartphone },
          ].map(({ key, icon: Icon }) => (
            <button
              key={key}
              onClick={() => setViewport(key as any)}
              className={`p-1.5 rounded-lg transition-colors ${
                viewport === key
                  ? "bg-white/10 text-white"
                  : "text-gray-600 hover:text-gray-400"
              }`}
            >
              <Icon className="w-3.5 h-3.5" />
            </button>
          ))}
        </div>

        <div className="ml-auto flex items-center gap-2">
          {isLoading && (
            <div className="w-2 h-2 rounded-full bg-green-400 animate-pulse" />
          )}
          <button
            onClick={runCode}
            className="flex items-center gap-1.5 text-xs text-gray-400 hover:text-white transition-colors px-2 py-1 rounded-lg hover:bg-white/5"
          >
            <RefreshCw className="w-3.5 h-3.5" />
            Run
          </button>
          <button
            onClick={openInNewTab}
            className="flex items-center gap-1.5 text-xs text-gray-400 hover:text-white transition-colors px-2 py-1 rounded-lg hover:bg-white/5"
          >
            <ExternalLink className="w-3.5 h-3.5" />
            Open
          </button>
        </div>
      </div>

      {/* iframe Container */}
      <div className="flex-1 overflow-hidden flex items-center justify-center bg-[#111] p-2">
        <div
          className="h-full bg-white rounded-lg overflow-hidden transition-all duration-300 shadow-2xl"
          style={{ width: VIEWPORTS[viewport] }}
        >
          <iframe
            ref={iframeRef}
            title="preview"
            className="w-full h-full border-0"
            sandbox="allow-scripts allow-same-origin allow-modals"
          />
        </div>
      </div>
    </div>
  )
}