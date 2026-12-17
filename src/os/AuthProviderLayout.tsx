import { Outlet } from 'react-router-dom'
import { DataProvider, useData } from './store/DataContext'
import { AuthProvider } from './auth'

function AuthLayoutInner() {
  const { isLoading } = useData()

  if (isLoading) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-[#0a0a0f]">
        <div className="text-white/40">Loading...</div>
      </div>
    )
  }

  return (
    <AuthProvider>
      <Outlet />
    </AuthProvider>
  )
}

export default function AuthProviderLayout() {
  return (
    <DataProvider>
      <AuthLayoutInner />
    </DataProvider>
  )
}
