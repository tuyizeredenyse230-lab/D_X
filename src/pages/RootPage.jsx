import { useLocation } from 'react-router-dom'
import PSEOPage from './PSEOPage'

export default function RootPage() {
  const { pathname } = useLocation()
  return <PSEOPage pathname={pathname} />
}
