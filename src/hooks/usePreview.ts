const CONSOLE_CAPTURE_SCRIPT = `
(function() {
  const send = (msg) => {
    try { parent.postMessage(msg, '*'); } catch (e) {}
  };
  const stringify = (v) => {
    if (v === undefined) return 'undefined';
    if (v === null) return 'null';
    if (typeof v === 'string') return v;
    if (typeof v === 'function') return '[Function ' + (v.name || 'anonymous') + ']';
    if (v instanceof Error) return v.name + ': ' + v.message;
    try {
      const seen = new WeakSet();
      return JSON.stringify(v, (_, val) => {
        if (typeof val === 'object' && val !== null) {
          if (seen.has(val)) return '[Circular]';
          seen.add(val);
        }
        if (typeof val === 'function') return '[Function]';
        if (typeof val === 'bigint') return val.toString() + 'n';
        return val;
      }, 2);
    } catch (e) {
      return String(v);
    }
  };
  ['log', 'warn', 'error', 'info', 'debug'].forEach((m) => {
    const orig = console[m];
    console[m] = function() {
      try { orig.apply(console, arguments); } catch(e) {}
      const parts = Array.prototype.slice.call(arguments).map(stringify);
      send({ type: 'console', method: m, args: parts });
    };
  });
  window.addEventListener('error', (e) => {
    send({ type: 'error', msg: e.message, line: e.lineno, col: e.colno });
  });
  window.addEventListener('unhandledrejection', (e) => {
    const msg = e.reason && e.reason.message ? e.reason.message : String(e.reason);
    send({ type: 'error', msg: 'Unhandled Promise: ' + msg });
  });
  if (document.readyState === 'complete') {
    send({ type: 'ready' });
  } else {
    window.addEventListener('load', () => send({ type: 'ready' }));
  }
})();
`

export function buildPreviewHtml(html: string, css: string, js: string): string {
  return `<!DOCTYPE html>
<html lang="de">
<head>
  <meta charset="UTF-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1.0" />
  <style>${css}</style>
</head>
<body>
${html}
<script>${CONSOLE_CAPTURE_SCRIPT}<\/script>
<script>
try {
${js}
} catch (err) {
  console.error('JS-Fehler: ' + (err && err.message ? err.message : err));
  const errBox = document.createElement('div');
  errBox.style.cssText = 'position:fixed;bottom:0;left:0;right:0;background:#fee;color:#c00;padding:10px 14px;font-family:monospace;font-size:12px;border-top:2px solid #c00;z-index:99999;white-space:pre-wrap;';
  errBox.textContent = '⚠️ ' + (err && err.message ? err.message : String(err));
  document.body.appendChild(errBox);
}
<\/script>
</body>
</html>`
}
