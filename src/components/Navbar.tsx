"use client";

import { motion } from "framer-motion";
import {
  Code2,
  Play,
  RotateCcw,
  Sparkles,
  ZoomIn,
  ZoomOut,
  Layout,
  Sun,
  Moon,
  LayoutTemplate,
} from "lucide-react";
import { useEditorStore } from "@/store/editorStore";
import { useState } from "react";
import Link from "next/link";

export default function Navbar() {
  const {
    fontSize,
    setFontSize,
    layout,
    setLayout,
    autoRun,
    setAutoRun,
    theme,
    setTheme,
    resetEditor,
  } = useEditorStore();

  return (
    <nav className="h-12 border-b border-white/8 bg-[#0d0d0d] flex items-center px-4 gap-3 shrink-0 z-50">

      {/* Logo */}
      <Link href="/" className="flex items-center gap-2 mr-4">
        <div className="w-7 h-7 bg-gradient-to-br from-blue-500 to-purple-600 rounded-lg flex items-center justify-center">
          <Code2 className="w-4 h-4 text-white" />
        </div>
        <span className="font-bold text-sm">
          Dev<span className="text-blue-400">Canvas</span>
        </span>
      </Link>

      {/* Auto Run Toggle */}
      <button
        onClick={() => setAutoRun(!autoRun)}
        className={`flex items-center gap-1.5 text-xs px-3 py-1.5 rounded-lg border transition-all ${
          autoRun
            ? "bg-green-500/15 border-green-500/30 text-green-400"
            : "bg-white/5 border-white/10 text-gray-400"
        }`}
      >
        <Play className="w-3 h-3" />
        Auto Run
      </button>

      {/* Layout Toggle */}
      <button
        onClick={() => setLayout(layout === "horizontal" ? "vertical" : "horizontal")}
        className="flex items-center gap-1.5 text-xs text-gray-400 hover:text-white px-3 py-1.5 rounded-lg hover:bg-white/5 border border-white/10 transition-all"
      >
        <Layout className="w-3.5 h-3.5" />
        {layout === "horizontal" ? "Vertical" : "Horizontal"}
      </button>

      {/* Font Size */}
      <div className="flex items-center gap-1 bg-white/5 border border-white/10 rounded-lg px-2 py-1">
        <button
          onClick={() => setFontSize(Math.max(10, fontSize - 1))}
          className="text-gray-400 hover:text-white transition-colors"
        >
          <ZoomOut className="w-3.5 h-3.5" />
        </button>
        <span className="text-xs text-gray-300 w-6 text-center">{fontSize}</span>
        <button
          onClick={() => setFontSize(Math.min(24, fontSize + 1))}
          className="text-gray-400 hover:text-white transition-colors"
        >
          <ZoomIn className="w-3.5 h-3.5" />
        </button>
      </div>

      {/* Templates */}
      <Link
        href="/templates"
        className="flex items-center gap-1.5 text-xs text-gray-400 hover:text-white border border-white/10 px-3 py-1.5 rounded-lg hover:bg-white/5 transition-all"
      >
        <LayoutTemplate className="w-3.5 h-3.5" />
        Templates
      </Link>

      {/* AI Assistant */}
      <Link
        href="/ai"
        className="flex items-center gap-1.5 text-xs bg-purple-500/15 border border-purple-500/30 text-purple-400 hover:bg-purple-500/25 px-3 py-1.5 rounded-lg transition-all"
      >
        <Sparkles className="w-3.5 h-3.5" />
        AI Assistant
      </Link>

      <div className="ml-auto flex items-center gap-2">

        {/* Theme */}
        <button
          onClick={() => setTheme(theme === "dark" ? "light" : "dark")}
          className="p-1.5 text-gray-400 hover:text-white transition-colors rounded-lg hover:bg-white/5"
        >
          {theme === "dark" ? <Sun className="w-4 h-4" /> : <Moon className="w-4 h-4" />}
        </button>

        {/* Reset */}
        <button
          onClick={resetEditor}
          className="flex items-center gap-1.5 text-xs text-gray-400 hover:text-red-400 transition-colors px-3 py-1.5 rounded-lg hover:bg-red-500/5"
        >
          <RotateCcw className="w-3.5 h-3.5" />
          Reset
        </button>
      </div>
    </nav>
  );
}