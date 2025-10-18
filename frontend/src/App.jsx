import { Routes, Route, Navigate } from 'react-router-dom'
import GetStarted from './pages/GetStarted'
import Login from './pages/Login'
import CustomerHome from './pages/CustomerHome'
import StaffHome from './pages/StaffHome'
import StaffLogin from './pages/StaffLogin'
import { ClickSoundProvider } from './components/ClickSoundProvider'
import AnimatedLayout from './layouts/AnimatedLayout'

export default function App() {
  return (
    <ClickSoundProvider>
      <Routes>
        {/* Layout adds Header and page transitions */}
        <Route element={<AnimatedLayout />}>
          <Route path="/" element={<GetStarted />} />
          <Route path="/login" element={<Login />} />
          <Route path="/staff-login" element={<StaffLogin />} />
          {/* placeholders (no auth yet) */}
          <Route path="/customer" element={<CustomerHome />} />
          <Route path="/staff" element={<StaffHome />} />
          {/* catch-all */}
          <Route path="*" element={<Navigate to="/" replace />} />
        </Route>
      </Routes>
    </ClickSoundProvider>
  )
}
