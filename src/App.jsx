import { useState, useEffect } from 'react'
import Navbar from './components/Navbar'
import Home from './pages/Home'
import Class9 from './pages/Class9'
import CbsePage from './pages/CbsePage'
import CbseClass9Material from './pages/CbseClass9Material'

const BOOKS_SOLUTION_ROUTES = {
  'class-9': 'Class 9',
  'class-10': 'Class 10',
  'class-11': 'Class 11',
  'class-12': 'Class 12',
  'entrance-exams': 'Entrance Exams',
  'k-8-solutions': 'K-8 Solutions',
  'k-8-e-learning': 'K-8 E-Learning',
}

function getBooksSolutionRouteSlug() {
  if (typeof window === 'undefined') return null
  const path = window.location.pathname.toLowerCase().replace(/^\/+|\/+$/g, '')
  const hash = window.location.hash.toLowerCase().replace(/^#/, '')
  if (path === 'class9' || hash === 'class-9') return 'class-9'
  if (BOOKS_SOLUTION_ROUTES[path]) return path
  if (BOOKS_SOLUTION_ROUTES[hash]) return hash
  return null
}

function isCbseClass9Route() {
  if (typeof window === 'undefined') return false
  const path = window.location.pathname.toLowerCase().replace(/\/+$/, '')
  const hash = window.location.hash.toLowerCase()
  return (
    path === '/cbse/class-9' ||
    path === '/cbse-class-9' ||
    path === '/free-material/cbse/class-9' ||
    hash === '#cbse-class-9'
  )
}

function isCbseRoute() {
  if (typeof window === 'undefined') return false
  const path = window.location.pathname.toLowerCase().replace(/\/+$/, '')
  const hash = window.location.hash.toLowerCase()
  return path === '/cbse' || path === '/free-material/cbse' || hash === '#cbse'
}

function getInitialRoute() {
  if (isCbseClass9Route()) return 'cbse-class-9'
  const booksSlug = getBooksSolutionRouteSlug()
  if (booksSlug) return booksSlug
  if (isCbseRoute()) return 'cbse'
  return 'home'
}

export default function App() {
  const [currentPage, setCurrentPage] = useState(getInitialRoute)
  const [booksSelection, setBooksSelection] = useState(null)

  // Listen to browser navigation (back/forward) and route changes
  useEffect(() => {
    function handleLocationChange() {
      if (isCbseClass9Route()) {
        setCurrentPage('cbse-class-9')
        window.scrollTo({ top: 0, behavior: 'smooth' })
      } else {
        const booksSlug = getBooksSolutionRouteSlug()
        if (booksSlug) {
          setCurrentPage(booksSlug)
          window.scrollTo({ top: 0, behavior: 'smooth' })
        } else if (isCbseRoute()) {
          setCurrentPage('cbse')
          window.scrollTo({ top: 0, behavior: 'smooth' })
        } else {
          setCurrentPage('home')
          window.scrollTo({ top: 0, behavior: 'smooth' })
        }
      }
    }

    // Clean migrate legacy hashes
    if (typeof window !== 'undefined') {
      const legacyHash = window.location.hash.toLowerCase().replace(/^#/, '')
      if (BOOKS_SOLUTION_ROUTES[legacyHash]) {
        window.history.replaceState({}, '', `/${legacyHash}`)
      } else if (window.location.hash.toLowerCase() === '#cbse-class-9') {
        window.history.replaceState({}, '', '/cbse/class-9')
      } else if (window.location.hash.toLowerCase() === '#cbse') {
        window.history.replaceState({}, '', '/cbse')
      }
    }

    window.addEventListener('popstate', handleLocationChange)
    window.addEventListener('hashchange', handleLocationChange)
    return () => {
      window.removeEventListener('popstate', handleLocationChange)
      window.removeEventListener('hashchange', handleLocationChange)
    }
  }, [])

  const navigateTo = (page) => {
    setCurrentPage(page)
    const targetPath =
      page === 'home'
        ? '/'
        : page === 'cbse-class-9'
        ? '/cbse/class-9'
        : `/${page}`

    if (typeof window !== 'undefined') {
      if (window.location.pathname !== targetPath || window.location.hash) {
        window.history.pushState({}, '', targetPath)
      }
    }
    window.scrollTo({ top: 0, behavior: 'smooth' })
  }

  const handleNavigateBooksSolution = (selection) => {
    const slug = selection?.classSlug || 'class-9'
    setBooksSelection(selection || null)
    navigateTo(slug)
  }

  const activeBooksLabel = BOOKS_SOLUTION_ROUTES[currentPage]

  return (
    <div className="min-h-screen bg-[#fafafc] text-slate-800 flex flex-col justify-between selection:bg-red-500 selection:text-white relative overflow-x-clip font-sans">

      {/* Ambient Red Glow */}
      <div className="absolute -top-32 left-1/2 -translate-x-1/2 w-[700px] h-[380px] bg-red-500/[0.07] rounded-full blur-[140px] pointer-events-none" />
      <div className="absolute -bottom-32 right-1/4 w-[500px] h-[350px] bg-red-400/[0.04] rounded-full blur-[140px] pointer-events-none" />

      {/* Sticky Header Navbar */}
      <Navbar
        onNavigateHome={() => navigateTo('home')}
        onNavigateBooksSolution={handleNavigateBooksSolution}
        onNavigateCbse={() => navigateTo('cbse')}
        currentPage={currentPage}
      />

      {/* Main Page Routing */}
      {currentPage === 'cbse-class-9' ? (
        <CbseClass9Material
          onNavigateHome={() => navigateTo('home')}
          onNavigateCbse={() => navigateTo('cbse')}
        />
      ) : activeBooksLabel ? (
        <Class9
          key={`${currentPage}-${booksSelection?.category || 'all'}-${booksSelection?.subject || 'all'}`}
          classLabel={activeBooksLabel}
          onNavigateHome={() => navigateTo('home')}
          initialSelection={booksSelection}
        />
      ) : currentPage === 'cbse' ? (
        <CbsePage
          onNavigateHome={() => navigateTo('home')}
          onNavigateCbseClass9={() => navigateTo('cbse-class-9')}
        />
      ) : (
        <Home />
      )}

    </div>
  )
}

