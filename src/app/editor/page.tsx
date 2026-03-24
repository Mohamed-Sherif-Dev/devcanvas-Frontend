"use client"

import { useEditorStore } from "@/store/editorStore"
import CodeEditor from "@/components/CodeEditor"
import Preview from "@/components/Preview"
import Navbar from "@/components/Navbar"

export default function EditorPage() {
  const { layout } = useEditorStore()

  return (
    <div className="h-screen flex flex-col overflow-hidden">
      <Navbar />
      <div className={`flex flex-1 overflow-hidden ${layout === "vertical" ? "flex-col" : "flex-row"}`}>
        <div className={layout === "vertical" ? "h-1/2" : "w-1/2"}>
          <CodeEditor />
        </div>
        <div className={`${layout === "vertical" ? "h-1/2" : "w-1/2"} border-l border-white/8`}>
          <Preview />
        </div>
      </div>
    </div>
  )
}