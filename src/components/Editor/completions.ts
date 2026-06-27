import type * as monaco from 'monaco-editor'

export interface Snippet {
  label: string
  insertText: string
  detail: string
  documentation: string
  kind?: monaco.languages.CompletionItemKind
}

export const HTML_SNIPPETS: Snippet[] = [
  {
    label: 'btn',
    insertText:
      '<button class="btn">\n  $1Click me\n</button>',
    detail: 'Modern button',
    documentation: 'Glassmorphic button with hover effect',
    kind: 15,
  },
  {
    label: 'card',
    insertText:
      '<div class="card">\n  <h3>$1</h3>\n  <p>$2</p>\n</div>',
    detail: 'Glass card',
    documentation: 'Glassmorphic content card with shadow',
    kind: 15,
  },
  {
    label: 'flex-center',
    insertText:
      '<div class="flex-center">\n  $1\n</div>',
    detail: 'Centered flex container',
    documentation: 'Center content both horizontally and vertically',
    kind: 15,
  },
  {
    label: 'grid-3',
    insertText:
      '<div class="grid">\n  <div>$1</div>\n  <div>$2</div>\n  <div>$3</div>\n</div>',
    detail: '3-column grid',
    documentation: 'Responsive 3-column grid layout',
    kind: 15,
  },
  {
    label: 'modal',
    insertText:
      '<div class="modal-overlay">\n  <div class="modal">\n    <h2>$1</h2>\n    <p>$2</p>\n    <button>Close</button>\n  </div>\n</div>',
    detail: 'Modal dialog',
    documentation: 'Overlay modal with backdrop',
    kind: 15,
  },
  {
    label: 'loader',
    insertText:
      '<div class="loader"></div>',
    detail: 'Spinner loader',
    documentation: 'Animated circular spinner',
    kind: 15,
  },
  {
    label: 'gradient-text',
    insertText:
      '<h1 class="gradient-text">$1</h1>',
    detail: 'Gradient text heading',
    documentation: 'Heading with animated gradient',
    kind: 15,
  },
]

export const CSS_SNIPPETS: Snippet[] = [
  {
    label: 'flex',
    insertText:
      'display: flex;\nalign-items: center;\njustify-content: center;',
    detail: 'Flexbox center',
    documentation: 'Center content with flexbox',
  },
  {
    label: 'glass',
    insertText:
      'background: rgba(255, 255, 255, 0.1);\nbackdrop-filter: blur(20px);\n-webkit-backdrop-filter: blur(20px);\nborder: 1px solid rgba(255, 255, 255, 0.2);\nborder-radius: 16px;',
    detail: 'Glassmorphism',
    documentation: 'Frosted glass effect',
  },
  {
    label: 'shadow-md',
    insertText:
      'box-shadow: 0 4px 12px rgba(0, 0, 0, 0.08), 0 2px 4px rgba(0, 0, 0, 0.04);',
    detail: 'Medium shadow',
    documentation: 'Layered soft shadow',
  },
  {
    label: 'shadow-lg',
    insertText:
      'box-shadow: 0 12px 32px rgba(0, 0, 0, 0.1), 0 4px 8px rgba(0, 0, 0, 0.05);',
    detail: 'Large shadow',
    documentation: 'Pronounced soft shadow',
  },
  {
    label: 'transition',
    insertText:
      'transition: all 0.3s cubic-bezier(0.16, 1, 0.3, 1);',
    detail: 'Smooth transition',
    documentation: 'Eased transition curve',
  },
  {
    label: 'gradient',
    insertText:
      'background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);',
    detail: 'Indigo gradient',
    documentation: 'Indigo-to-purple gradient',
  },
  {
    label: 'gradient-text',
    insertText:
      'background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);\n-webkit-background-clip: text;\nbackground-clip: text;\n-webkit-text-fill-color: transparent;',
    detail: 'Gradient text fill',
    documentation: 'Text with gradient fill',
  },
  {
    label: 'reset',
    insertText:
      '* {\n  box-sizing: border-box;\n  margin: 0;\n  padding: 0;\n}',
    detail: 'CSS reset',
    documentation: 'Basic box-sizing reset',
  },
  {
    label: 'anim-fade',
    insertText:
      '@keyframes fade-in {\n  from { opacity: 0; transform: translateY(8px); }\n  to { opacity: 1; transform: translateY(0); }\n}\n\n.fade-in {\n  animation: fade-in 0.4s cubic-bezier(0.16, 1, 0.3, 1) both;\n}',
    detail: 'Fade-in animation',
    documentation: 'Reusable fade-in keyframe',
  },
  {
    label: 'anim-pulse',
    insertText:
      '@keyframes pulse {\n  0%, 100% { transform: scale(1); }\n  50% { transform: scale(1.05); }\n}\n\n.pulse {\n  animation: pulse 2s ease-in-out infinite;\n}',
    detail: 'Pulse animation',
    documentation: 'Looping scale pulse',
  },
]

export const JS_SNIPPETS: Snippet[] = [
  {
    label: 'log',
    insertText: 'console.log($1);',
    detail: 'Console log',
    documentation: 'Print to console',
  },
  {
    label: 'query',
    insertText: "const $1 = document.querySelector('$2');",
    detail: 'Query selector',
    documentation: 'Select single element',
  },
  {
    label: 'queryAll',
    insertText: "const $1 = document.querySelectorAll('$2');",
    detail: 'Query all',
    documentation: 'Select all matching elements',
  },
  {
    label: 'on',
    insertText: "$1.addEventListener('$2', (e) => {\n  $3\n});",
    detail: 'Event listener',
    documentation: 'Attach event listener with handler',
  },
  {
    label: 'fetch',
    insertText:
      "const res = await fetch('$1');\nconst data = await res.json();\n$2",
    detail: 'Fetch JSON',
    documentation: 'Async fetch with JSON parsing',
  },
  {
    label: 'interval',
    insertText: "setInterval(() => {\n  $1\n}, $2);",
    detail: 'setInterval',
    documentation: 'Run function repeatedly',
  },
  {
    label: 'timeout',
    insertText: "setTimeout(() => {\n  $1\n}, $2);",
    detail: 'setTimeout',
    documentation: 'Run function after delay',
  },
  {
    label: 'confetti',
    insertText:
      '// Mini Konfetti-Explosion\nfor (let i = 0; i < 50; i++) {\n  const p = document.createElement("div");\n  p.style.cssText = `position:fixed;top:50%;left:50%;width:8px;height:8px;background:hsl(${Math.random()*360},100%,60%);border-radius:50%;pointer-events:none;`;\n  document.body.appendChild(p);\n  const a = Math.random() * Math.PI * 2;\n  const v = 200 + Math.random() * 200;\n  p.animate([\n    { transform: "translate(0,0)", opacity: 1 },\n    { transform: `translate(${Math.cos(a)*v}px, ${Math.sin(a)*v}px)`, opacity: 0 }\n  ], { duration: 1200, easing: "cubic-bezier(0.16, 1, 0.3, 1)" }).onfinish = () => p.remove();\n}',
    detail: 'Confetti explosion',
    documentation: '50 particles explosion effect',
  },
]
