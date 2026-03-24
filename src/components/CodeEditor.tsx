"use client"

import CodeMirror from "@uiw/react-codemirror"
import { html } from "@codemirror/lang-html"
import { css } from "@codemirror/lang-css"
import { javascript } from "@codemirror/lang-javascript"
import { oneDark } from "@codemirror/theme-one-dark"
import { useEditorStore } from "@/store/editorStore"

const extensions = {
  html: [html()],
  css: [css()],
  js: [javascript()],
}

const TAB_COLORS = {
  html: "text-orange-400 border-orange-400",
  css: "text-blue-400 border-blue-400",
  js: "text-yellow-400 border-yellow-400",
}

const TAB_BG = {
  html: "bg-orange-500",
  css: "bg-blue-500",
  js: "bg-yellow-500",
}

export default function CodeEditor() {
  const {
    html: htmlCode,
    css: cssCode,
    js: jsCode,
    activeTab,
    fontSize,
    setHtml,
    setCss,
    setJs,
    setActiveTab,
  } = useEditorStore()

  const code = { html: htmlCode, css: cssCode, js: jsCode }
  const setCode = { html: setHtml, css: setCss, js: setJs }

  return (
    <div className="flex flex-col h-full bg-[#111] border-r border-white/8">

      {/* Tabs */}
      <div className="flex items-center border-b border-white/8 bg-[#0d0d0d]">
        {(["html", "css", "js"] as const).map((tab) => (
          <button
            key={tab}
            onClick={() => setActiveTab(tab)}
            className={`relative px-5 py-3 text-sm font-medium transition-colors uppercase tracking-wider ${
              activeTab === tab
                ? TAB_COLORS[tab]
                : "text-gray-500 hover:text-gray-300"
            }`}
          >
            {tab}
            {activeTab === tab && (
              <div className={`absolute bottom-0 left-0 right-0 h-0.5 ${TAB_BG[tab]}`} />
            )}
          </button>
        ))}

        {/* Line count */}
        <div className="ml-auto px-4 text-xs text-gray-600">
          {code[activeTab].split("\n").length} lines
        </div>
      </div>

      {/* Editor */}
      <div className="flex-1 overflow-hidden">
        <CodeMirror
          value={code[activeTab]}
          height="100%"
          theme={oneDark}
          extensions={extensions[activeTab]}
          onChange={(val) => setCode[activeTab](val)}
          style={{ fontSize: `${fontSize}px`, height: "100%" }}
          basicSetup={{
            lineNumbers: true,
            highlightActiveLineGutter: true,
            highlightSpecialChars: true,
            foldGutter: true,
            drawSelection: true,
            dropCursor: true,
            allowMultipleSelections: true,
            indentOnInput: true,
            syntaxHighlighting: true,
            bracketMatching: true,
            closeBrackets: true,
            autocompletion: true,
            rectangularSelection: true,
            crosshairCursor: true,
            highlightActiveLine: true,
            highlightSelectionMatches: true,
            closeBracketsKeymap: true,
            defaultKeymap: true,
            searchKeymap: true,
            historyKeymap: true,
            foldKeymap: true,
            completionKeymap: true,
            lintKeymap: true,
          }}
        />
      </div>
    </div>
  )
}