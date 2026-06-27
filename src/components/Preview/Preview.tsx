import { useMemo, useRef, useState, useEffect } from 'react'
import { useEditor } from '../../store/EditorContext'
import { useDebounced } from '../../hooks/useDebounced'
import { useConsoleCapture } from '../../hooks/useConsoleCapture'
import { buildPreviewHtml } from '../../hooks/usePreview'
import { Console } from './Console'
import styles from './Preview.module.css'

type View = 'preview' | 'console'

export const Preview = () => {
  const { state, setRenderTime } = useEditor()
  const [view, setView] = useState<View>('preview')
  const [shimmer, setShimmer] = useState(false)
  const iframeRef = useRef<HTMLIFrameElement>(null)
  const startTimeRef = useRef(0)

  useConsoleCapture()

  const debouncedHtml = useDebounced(state.html, 450)
  const debouncedCss = useDebounced(state.css, 450)
  const debouncedJs = useDebounced(state.js, 450)

  const srcDoc = useMemo(
    () => buildPreviewHtml(debouncedHtml, debouncedCss, debouncedJs),
    [debouncedHtml, debouncedCss, debouncedJs]
  )

  useEffect(() => {
    startTimeRef.current = performance.now()
    setShimmer(true)
    const t = setTimeout(() => setShimmer(false), 700)
    return () => clearTimeout(t)
  }, [srcDoc])

  const handleLoad = () => {
    const ms = performance.now() - startTimeRef.current
    setRenderTime(Math.round(ms))
  }

  const refreshPreview = () => {
    if (iframeRef.current && iframeRef.current.contentWindow) {
      iframeRef.current.contentWindow.location.reload()
    }
  }

  return (
    <div className={styles.wrapper}>
      <div className={styles.frame}>
        <div className={styles.toolbar}>
          <div className={styles.dots}>
            <span className={styles.dot} style={{ background: '#ff5f56' }} />
            <span className={styles.dot} style={{ background: '#ffbd2e' }} />
            <span className={styles.dot} style={{ background: '#27c93f' }} />
          </div>
          <div className={styles.urlBar}>
            <span className={styles.led}>
              <span className={styles.ledDot} />
              LIVE
            </span>
            <span className={styles.urlText}>codeplay.io/preview</span>
          </div>
          <div className={styles.actions}>
            <div className={styles.tabs}>
              <button
                className={`${styles.viewTab} ${view === 'preview' ? styles.viewActive : ''}`}
                onClick={() => setView('preview')}
              >
                Preview
              </button>
              <button
                className={`${styles.viewTab} ${view === 'console' ? styles.viewActive : ''}`}
                onClick={() => setView('console')}
              >
                Konsole
              </button>
            </div>
            <button
              className={styles.iconBtn}
              onClick={refreshPreview}
              title="Neu laden"
              aria-label="Preview neu laden"
            >
              ↻
            </button>
          </div>
        </div>
        <div className={styles.content}>
          {view === 'preview' ? (
            <>
              <div className={`${styles.shimmer} ${shimmer ? styles.shimmerActive : ''}`} />
              <iframe
                ref={iframeRef}
                className={styles.iframe}
                srcDoc={srcDoc}
                title="Live Preview"
                onLoad={handleLoad}
                sandbox="allow-scripts allow-modals allow-forms allow-popups allow-same-origin"
              />
            </>
          ) : (
            <Console active={view === 'console'} />
          )}
        </div>
      </div>
    </div>
  )
}
