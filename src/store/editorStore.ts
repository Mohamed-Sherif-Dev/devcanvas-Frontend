import { create } from "zustand"
import { persist } from "zustand/middleware"

type EditorStore = {
  html: string
  css: string
  js: string
  activeTab: "html" | "css" | "js"
  layout: "horizontal" | "vertical"
  fontSize: number
  autoRun: boolean
  theme: "dark" | "light"

  setHtml: (html: string) => void
  setCss: (css: string) => void
  setJs: (js: string) => void
  setActiveTab: (tab: "html" | "css" | "js") => void
  setLayout: (layout: "horizontal" | "vertical") => void
  setFontSize: (size: number) => void
  setAutoRun: (autoRun: boolean) => void
  setTheme: (theme: "dark" | "light") => void
  resetEditor: () => void
}

const DEFAULT_HTML = `<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>DevCanvas</title>
</head>
<body>
  <div class="container">
    <h1>Welcome to DevCanvas! 🎨</h1>
    <p>Start coding and see the magic happen live.</p>
    <button onclick="handleClick()">Click me!</button>
  </div>
</body>
</html>`

const DEFAULT_CSS = `* {
  margin: 0;
  padding: 0;
  box-sizing: border-box;
}

body {
  font-family: 'Segoe UI', sans-serif;
  background: linear-gradient(135deg, #0a0a0f 0%, #1a1a2e 100%);
  min-height: 100vh;
  display: flex;
  align-items: center;
  justify-content: center;
  color: white;
}

.container {
  text-align: center;
  padding: 2rem;
}

h1 {
  font-size: 2.5rem;
  margin-bottom: 1rem;
  background: linear-gradient(to right, #60a5fa, #a78bfa);
  -webkit-background-clip: text;
  -webkit-text-fill-color: transparent;
}

p {
  color: #9ca3af;
  margin-bottom: 2rem;
  font-size: 1.1rem;
}

button {
  background: linear-gradient(to right, #3b82f6, #8b5cf6);
  color: white;
  border: none;
  padding: 0.75rem 2rem;
  border-radius: 12px;
  font-size: 1rem;
  cursor: pointer;
  transition: transform 0.2s, opacity 0.2s;
}

button:hover {
  transform: scale(1.05);
  opacity: 0.9;
}`

const DEFAULT_JS = `function handleClick() {
  const btn = document.querySelector('button');
  btn.textContent = '🎉 Awesome!';
  btn.style.background = 'linear-gradient(to right, #22c55e, #16a34a)';
  
  setTimeout(() => {
    btn.textContent = 'Click me!';
    btn.style.background = '';
  }, 2000);
}

console.log('DevCanvas is ready! 🚀');`

export const useEditorStore = create<EditorStore>()(
  persist(
    (set) => ({
      html: DEFAULT_HTML,
      css: DEFAULT_CSS,
      js: DEFAULT_JS,
      activeTab: "html",
      layout: "horizontal",
      fontSize: 14,
      autoRun: true,
      theme: "dark",

      setHtml: (html) => set({ html }),
      setCss: (css) => set({ css }),
      setJs: (js) => set({ js }),
      setActiveTab: (activeTab) => set({ activeTab }),
      setLayout: (layout) => set({ layout }),
      setFontSize: (fontSize) => set({ fontSize }),
      setAutoRun: (autoRun) => set({ autoRun }),
      setTheme: (theme) => set({ theme }),
      resetEditor: () => set({ html: DEFAULT_HTML, css: DEFAULT_CSS, js: DEFAULT_JS }),
    }),
    { name: "devcanvas-editor" }
  )
)