import { useEffect, useState } from 'react'
import MainPage from './pages/MainPage'
import TurnkeyPage from './pages/TurnkeyPage'

export default function App() {
  const [path, setPath] = useState(window.location.pathname)

  useEffect(() => {
    const onPop = () => setPath(window.location.pathname)
    window.addEventListener('popstate', onPop)
    return () => window.removeEventListener('popstate', onPop)
  }, [])

  const turnkey = path.replace(/\/+$/, '') === '/turnkey'

  useEffect(() => {
    document.title = turnkey ? 'SINDIKAT // Готове СТО в оренду' : 'SINDIKAT // Expansion Plan'
  }, [turnkey])

  return turnkey ? <TurnkeyPage /> : <MainPage />
}
