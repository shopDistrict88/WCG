import { useState } from 'react'
import { Outlet, NavLink, useNavigate } from 'react-router-dom'
import { motion, AnimatePresence } from 'framer-motion'
import { useAuth } from './auth'

const mobileNavItems = [
  { to: '/os', icon: '◆', label: 'Home', module: 'dashboard', end: true },
  { to: '/os/projects', icon: '▣', label: 'Projects', module: 'projects' },
  { to: '/os/tasks', icon: '☐', label: 'Tasks', module: 'tasks' },
  { to: '/os/brands', icon: '◈', label: 'Brands', module: 'brands' },
]

const navSections = [
  {
    label: 'OPERATIONS CORE',
    items: [
      { to: '/os/operations', icon: '◆', label: 'Command Center', module: 'operations' },
      { to: '/os/operations/clients', icon: '◎', label: 'Clients (CRM)', module: 'clients' },
      { to: '/os/living', icon: '⌂', label: 'WCG Living', module: 'operations' },
      { to: '/os/entertainment', icon: '◈', label: 'WCG Entertainment', module: 'admin' },
      { to: '/os/operations/orders', icon: '▣', label: 'Orders', module: 'orders' },
      { to: '/os/operations/invoicing', icon: '◉', label: 'Invoicing', module: 'invoicing' },
      { to: '/os/operations/fulfillment', icon: '◧', label: 'Fulfillment', module: 'fulfillment' },
    ],
  },
  {
    label: 'CORE',
    items: [
      { to: '/os', icon: '◆', label: 'Mission Control', module: 'dashboard', end: true },
      { to: '/os/brands', icon: '◈', label: 'Brands', module: 'brands' },
      { to: '/os/projects', icon: '▣', label: 'Projects', module: 'projects' },
      { to: '/os/tasks', icon: '☐', label: 'Tasks', module: 'tasks' },
    ],
  },
  {
    label: 'ENTERPRISE SYSTEMS',
    items: [
      { to: '/os/systems/risk', icon: '⬡', label: 'Risk & Culture', module: 'risk' },
      { to: '/os/systems/products', icon: '▣', label: 'Product Intelligence', module: 'products' },
      { to: '/os/systems/quality', icon: '◉', label: 'Quality & Ethics', module: 'quality' },
      { to: '/os/systems/academy', icon: '◎', label: 'Education & Playbooks', module: 'academy' },
      { to: '/os/systems/services', icon: '◇', label: 'Services Marketplace', module: 'services' },
      { to: '/os/systems/hub', icon: '◫', label: 'Collaboration Hub', module: 'hub' },
      { to: '/os/systems/settings', icon: '⚙', label: 'Settings', module: 'settings' },
    ],
  },
  {
    label: 'CREATIVE',
    items: [
      { to: '/os/creative', icon: '✦', label: 'Creative Hub', module: 'creative' },
      { to: '/os/battles', icon: '⚔', label: 'Battle Mode', module: 'creative' },
      { to: '/os/campaigns', icon: '◉', label: 'Campaigns', module: 'campaigns' },
      { to: '/os/drops', icon: '◈', label: 'Product Drops', module: 'campaigns' },
      { to: '/os/photoshoots', icon: '◐', label: 'Photoshoots', module: 'photoshoots' },
    ],
  },
  {
    label: 'PEOPLE',
    items: [
      { to: '/os/team', icon: '◎', label: 'Team Directory', module: 'team' },
      { to: '/os/moderation', icon: '◬', label: 'Moderation', module: 'moderation' },
      { to: '/os/messages', icon: '◫', label: 'Messages', module: 'messages' },
    ],
  },
  {
    label: 'KNOWLEDGE',
    items: [
      { to: '/os/ideas', icon: '◇', label: 'Ideas Hub', module: 'ideas' },
      { to: '/os/wiki', icon: '▤', label: 'Knowledge Base', module: 'wiki' },
    ],
  },
  {
    label: 'OPERATIONS',
    items: [
      { to: '/os/workflows', icon: '✦', label: 'Workflows', module: 'dashboard' },
      { to: '/os/map', icon: '◈', label: 'Maps Hub', module: 'dashboard' },
      { to: '/os/timeline', icon: '▥', label: 'Company Timeline', module: 'dashboard' },
      { to: '/os/workspaces', icon: '⊞', label: 'Role Workspaces', module: 'dashboard' },
    ],
  },
  {
    label: 'INTELLIGENCE',
    items: [
      { to: '/os/intelligence', icon: '▥', label: 'Intelligence Hub', module: 'analytics' },
      { to: '/os/admin', icon: '⬡', label: 'CEO Panel', module: 'admin' },
    ],
  },
]

export default function OSLayout() {
  const { user, logout, hasPermission, isAdmin, isCEO } = useAuth()
  const navigate = useNavigate()
  const [sidebarOpen, setSidebarOpen] = useState(false)
  const [profileOpen, setProfileOpen] = useState(false)

  const handleLogout = () => {
    logout()
    navigate('/os/login')
  }

  const visibleMobileNav = mobileNavItems.filter((item) => {
    if (isAdmin() || hasPermission(item.module)) return true
    if (!isCEO() && ['clients', 'orders', 'invoicing', 'admin'].includes(item.module)) return false
    return true
  })

  return (
    <div data-os className="min-h-screen bg-[#0a0a0f] text-white flex overflow-x-hidden">
      {/* Mobile overlay */}
      <AnimatePresence>
        {sidebarOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 bg-black/60 z-40 lg:hidden"
            onClick={() => setSidebarOpen(false)}
          />
        )}
      </AnimatePresence>

      {/* Sidebar */}
      <aside className={`fixed lg:static inset-y-0 left-0 z-50 w-[min(280px,85vw)] lg:w-64 bg-[#0d0d14] border-r border-white/[0.06] flex flex-col transition-transform duration-300 ease-out lg:translate-x-0 pt-safe ${sidebarOpen ? 'translate-x-0' : '-translate-x-full'}`}>
        <div className="px-5 py-5 border-b border-white/[0.06]">
          <div className="flex items-center gap-3">
            <div className="w-9 h-9 rounded-xl bg-gradient-to-br from-blue-500/30 to-purple-500/30 border border-white/10 flex items-center justify-center">
              <span className="text-sm font-bold tracking-wider">W</span>
            </div>
            <div>
              <h2 className="text-sm font-semibold tracking-tight font-sans">WCG OS</h2>
              <p className="text-[10px] text-white/30 uppercase tracking-widest">Internal System</p>
            </div>
          </div>
        </div>

        <nav className="flex-1 overflow-y-auto py-4 px-3 space-y-6">
          {navSections.map((section) => {
            const visibleItems = section.items.filter((item) => {
              const hasAccess = isAdmin() || hasPermission(item.module)
              if (!hasAccess) return false
              // Hide sensitive financial/CEO items from non-CEO employees
              if (!isCEO()) {
                if (['invoicing', 'admin', 'clients', 'orders'].includes(item.module)) return false
                if (['/os/operations/invoicing', '/os/admin', '/os/operations/clients', '/os/operations/orders'].includes(item.to)) return false
              }
              return true
            })
            if (visibleItems.length === 0) return null

            return (
              <div key={section.label}>
                <p className="text-[10px] font-medium text-white/20 uppercase tracking-[0.15em] px-3 mb-2">{section.label}</p>
                <div className="space-y-0.5">
                  {visibleItems.map((item) => (
                    <NavLink
                      key={item.to}
                      to={item.to}
                      end={item.end}
                      onClick={() => setSidebarOpen(false)}
                      className={({ isActive }) =>
                        `flex items-center gap-3 px-3 py-2.5 lg:py-2 rounded-xl text-sm transition-all duration-150 min-h-[44px] lg:min-h-0 items-center touch-manipulation ${
                          isActive
                            ? 'bg-white/[0.08] text-white'
                            : 'text-white/40 hover:text-white/70 hover:bg-white/[0.03] active:bg-white/[0.05]'
                        }`
                      }
                    >
                      <span className="text-xs w-5 text-center opacity-60">{item.icon}</span>
                      <span>{item.label}</span>
                    </NavLink>
                  ))}
                </div>
              </div>
            )
          })}
        </nav>

        <div className="p-4 border-t border-white/[0.06]">
          <NavLink
            to="/home"
            className="flex items-center gap-2 px-3 py-2 text-xs text-white/25 hover:text-white/50 transition-colors rounded-lg hover:bg-white/[0.03]"
          >
            ← Back to Website
          </NavLink>
        </div>
      </aside>

      {/* Main content */}
      <div className="flex-1 flex flex-col min-h-screen">
        {/* Top bar */}
        <header className="h-14 min-h-[52px] border-b border-white/[0.06] bg-[#0d0d14]/80 backdrop-blur-xl flex items-center justify-between px-4 lg:px-6 sticky top-0 z-30 pt-safe shrink-0">
          <button
            onClick={() => { setSidebarOpen(true); setProfileOpen(false) }}
            className="lg:hidden min-w-[44px] min-h-[44px] flex items-center justify-center rounded-xl hover:bg-white/[0.06] active:bg-white/[0.08] text-white/70 -ml-1 touch-manipulation"
            aria-label="Open menu"
          >
            <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M3 12h18M3 6h18M3 18h18" /></svg>
          </button>

          <div className="hidden lg:flex items-center gap-3">
            <div className="relative">
              <input
                type="text"
                placeholder="Search anything..."
                className="w-72 bg-white/[0.03] border border-white/[0.06] rounded-lg px-4 py-1.5 text-sm text-white placeholder-white/20 focus:outline-none focus:border-white/[0.12] transition-colors"
              />
              <span className="absolute right-3 top-1/2 -translate-y-1/2 text-[10px] text-white/20 border border-white/10 rounded px-1.5 py-0.5">⌘K</span>
            </div>
          </div>

          <div className="flex items-center gap-3">
            <button className="relative w-8 h-8 flex items-center justify-center rounded-lg hover:bg-white/[0.06] text-white/40 transition-colors">
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M18 8A6 6 0 0 0 6 8c0 7-3 9-3 9h18s-3-2-3-9M13.73 21a2 2 0 0 1-3.46 0" /></svg>
              <span className="absolute top-1.5 right-1.5 w-2 h-2 bg-blue-500 rounded-full" />
            </button>

            <div className="relative">
              <button
                onClick={() => setProfileOpen(!profileOpen)}
                className="flex items-center gap-2 px-2 py-1 rounded-lg hover:bg-white/[0.06] transition-colors"
              >
                <div className="w-7 h-7 rounded-full bg-gradient-to-br from-blue-500/30 to-purple-500/30 border border-white/10 flex items-center justify-center">
                  <span className="text-[10px] font-bold">{user?.avatar}</span>
                </div>
                <div className="hidden md:block text-left">
                  <p className="text-xs font-medium text-white/80">{user?.name}</p>
                  <p className="text-[10px] text-white/30">{user?.role}</p>
                </div>
              </button>

              <AnimatePresence>
                {profileOpen && (
                  <motion.div
                    initial={{ opacity: 0, y: 4 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: 4 }}
                    className="absolute right-0 top-full mt-2 w-[min(280px,calc(100vw-2rem))] bg-[#14141f] border border-white/[0.08] rounded-xl shadow-2xl overflow-hidden z-50"
                  >
                    <div className="px-4 py-3 border-b border-white/[0.06]">
                      <p className="text-sm font-medium text-white">{user?.name}</p>
                      <p className="text-xs text-white/40">{user?.email}</p>
                      <span className="inline-block mt-1 px-2 py-0.5 text-[10px] bg-blue-500/10 text-blue-400 rounded-full border border-blue-500/20">{user?.role}</span>
                    </div>
                    <div className="p-1">
                      <button className="w-full text-left px-3 py-2 text-sm text-white/50 hover:text-white hover:bg-white/[0.04] rounded-lg transition-colors">
                        Profile Settings
                      </button>
                      <button
                        onClick={handleLogout}
                        className="w-full text-left px-3 py-2 text-sm text-red-400/60 hover:text-red-400 hover:bg-red-500/10 rounded-lg transition-colors"
                      >
                        Sign Out
                      </button>
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          </div>
        </header>

        {/* Page content */}
        <main className="flex-1 overflow-y-auto overflow-x-hidden p-4 sm:p-5 lg:p-6 min-w-0 pb-bottom-nav">
          <Outlet />
        </main>

        {/* Mobile bottom nav */}
        <nav className="lg:hidden fixed bottom-0 left-0 right-0 z-30 bg-[#0d0d14]/95 backdrop-blur-xl border-t border-white/[0.06] pb-safe pt-1">
          <div className="flex items-center justify-around h-14">
            {visibleMobileNav.map((item) => (
              <NavLink
                key={item.to}
                to={item.to}
                end={item.end}
                onClick={() => setSidebarOpen(false)}
                className={({ isActive }) =>
                  `flex flex-col items-center justify-center gap-0.5 min-w-[64px] min-h-[52px] rounded-lg touch-manipulation transition-colors ${
                    isActive ? 'text-white' : 'text-white/40 active:text-white/60'
                  }`
                }
              >
                <span className="text-lg leading-none">{item.icon}</span>
                <span className="text-[10px] font-medium">{item.label}</span>
              </NavLink>
            ))}
            <button
              onClick={() => { setSidebarOpen(true); setProfileOpen(false) }}
              className={`flex flex-col items-center justify-center gap-0.5 min-w-[64px] min-h-[52px] rounded-lg touch-manipulation transition-colors ${
                sidebarOpen ? 'text-white' : 'text-white/40 active:text-white/60'
              }`}
              aria-label="Open full menu"
            >
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className="mx-auto">
                <path d="M4 6h16M4 12h16M4 18h16" />
              </svg>
              <span className="text-[10px] font-medium">Menu</span>
            </button>
          </div>
        </nav>
      </div>
    </div>
  )
}
