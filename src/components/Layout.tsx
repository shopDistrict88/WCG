import { Outlet } from 'react-router-dom'
import Navbar from './Navbar'
import Footer from './Footer'
import ScrollToTop from './ScrollToTop'
import Analytics from './wcg/Analytics'
import { SearchProvider } from './wcg/Search'

export default function Layout() {
  return (
    <SearchProvider>
    <div className="min-h-screen flex flex-col overflow-x-hidden">
      <a href="#main-content" className="wcg-skip-link">
        Skip to content
      </a>
      <ScrollToTop />
      <Navbar />
      <main id="main-content" className="flex-1 overflow-x-hidden min-w-0 pt-12 md:pt-14" tabIndex={-1}>
        <Outlet />
      </main>
      <Footer />
      <Analytics />
    </div>
    </SearchProvider>
  )
}
