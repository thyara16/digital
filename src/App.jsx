import { useEffect, useState } from 'react'
import Navbar from './components/Navbar.jsx'
import Footer from './components/Footer.jsx'
import Home from './pages/Home.jsx'
import About from './pages/About.jsx'
import Contact from './pages/Contact.jsx'
import NotFound from './pages/NotFound.jsx'
import { company } from './data/company.js'

const routes = {
  '/': { title: 'Home', Page: Home },
  '/about': { title: 'About', Page: About },
  '/contact': { title: 'Contact Us', Page: Contact },
}

// Router berbasis hash: aman di GitHub Pages karena refresh tidak menghasilkan 404.
const getPath = () => window.location.hash.slice(1) || '/'

export default function App() {
  const [path, setPath] = useState(getPath)

  useEffect(() => {
    const onChange = () => {
      setPath(getPath())
      window.scrollTo(0, 0)
    }
    window.addEventListener('hashchange', onChange)
    return () => window.removeEventListener('hashchange', onChange)
  }, [])

  const { title, Page } = routes[path] ?? { title: 'Tidak ditemukan', Page: NotFound }

  useEffect(() => {
    document.title = `${title} | ${company.name}`
  }, [title])

  return (
    <div className="flex min-h-screen flex-col">
      <Navbar path={path} routes={routes} />
      <main className="flex-1">
        <Page />
      </main>
      <Footer />
    </div>
  )
}
