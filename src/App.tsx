import { useEffect, useState } from 'react'
import { AppProvider, useAppMode } from './store/AppContext'
import { EditorProvider } from './store/EditorContext'
import { CodeProvider } from './store/CodeContext'
import { WebMode } from './modes/WebMode'
import { CodeMode } from './code-mode/CodeMode'
import { PageLoader } from './components/Effects/PageLoader'

const WebWrapper = () => (
  <EditorProvider>
    <WebMode />
  </EditorProvider>
)

const CodeWrapper = () => (
  <CodeProvider>
    <CodeMode />
  </CodeProvider>
)

const Shell = () => {
  const { mode } = useAppMode()
  const [transitioning, setTransitioning] = useState(false)
  const [current, setCurrent] = useState<'web' | 'code'>(mode)

  useEffect(() => {
    if (mode !== current) {
      setTransitioning(true)
      const t1 = setTimeout(() => {
        setCurrent(mode)
        const t2 = setTimeout(() => setTransitioning(false), 30)
        return () => clearTimeout(t2)
      }, 180)
      return () => clearTimeout(t1)
    }
  }, [mode, current])

  return (
    <div
      style={{
        position: 'absolute',
        inset: 0,
        opacity: transitioning ? 0 : 1,
        transform: transitioning ? 'translateY(6px) scale(0.998)' : 'translateY(0) scale(1)',
        transition: 'opacity 180ms var(--ease-smooth), transform 250ms var(--ease-smooth)',
        willChange: 'opacity, transform',
      }}
    >
      {current === 'web' ? <WebWrapper /> : <CodeWrapper />}
    </div>
  )
}

const App = () => {
  const [loaded, setLoaded] = useState(false)
  const [showLoader, setShowLoader] = useState(true)

  useEffect(() => {
    if (loaded) {
      const t = setTimeout(() => setShowLoader(false), 500)
      return () => clearTimeout(t)
    }
  }, [loaded])

  return (
    <>
      {showLoader && <PageLoader onComplete={() => setLoaded(true)} />}
      <AppProvider>
        <Shell />
      </AppProvider>
    </>
  )
}

export default App
