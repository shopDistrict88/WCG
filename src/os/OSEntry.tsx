import { Navigate } from 'react-router-dom'
import { useAuth } from './auth'
import { BrandsProvider } from './context/BrandsContext'
import { OperationsProvider } from './store/OperationsContext'
import { ExtendedProvider } from './store/ExtendedContext'
import OSLayout from './OSLayout'

export default function OSEntry() {
  const { user } = useAuth()

  if (!user) {
    return <Navigate to="/os/login" replace />
  }

  return (
    <OperationsProvider>
      <ExtendedProvider>
        <BrandsProvider>
          <OSLayout />
        </BrandsProvider>
      </ExtendedProvider>
    </OperationsProvider>
  )
}
