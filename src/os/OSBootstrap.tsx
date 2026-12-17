import { Navigate } from 'react-router-dom'
import { useData } from './store/DataContext'
import FirstRunSetup from './FirstRunSetup'

/**
 * Bootstrap route for creating the first admin account.
 * Only accessible when no users exist. Admin uses this to create initial accounts.
 * Not linked from the login page — sign-in only.
 */
export default function OSBootstrap() {
  const { users, addUser } = useData()

  if (users.length > 0) {
    return <Navigate to="/os" replace />
  }

  return (
    <FirstRunSetup
      onCreateAdmin={({ name, email, role }) => {
        const initials = name.split(' ').map((n) => n[0]).join('').toUpperCase().slice(0, 2)
        addUser({
          name,
          email,
          role,
          avatar: initials || 'AD',
          title: 'Administrator',
          brands: ['all'],
          joinedDate: new Date().toISOString().slice(0, 10),
        })
        // FirstRunSetup handles saveCredentials and navigation to /os/login
      }}
    />
  )
}
