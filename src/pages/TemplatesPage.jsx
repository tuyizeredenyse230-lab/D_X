import { useLocation } from 'react-router-dom'
import PSEOPage from './PSEOPage'

export default function TemplatesPage() {
  const { pathname } = useLocation()
  return <PSEOPage pathname={pathname} />
}
