import { useNavigate } from 'react-router-dom'
import IronButton from '../components/IronButton'

export default function CustomerHome() {
  const navigate = useNavigate()

  return (
    <div className="relative min-h-screen flex items-center justify-center overflow-hidden">
      <div className="noise" />
      <div className="absolute inset-0 bg-gradient-to-b from-transparent via-iron-800/10 to-iron-900" />

      <main className="z-10 w-full max-w-3xl mx-auto px-6 py-16 text-center">
        <h1 className="font-got text-4xl tracking-widest">Customer Area</h1>
        <p className="mt-3 text-neutral-300">
          Placeholder screen. After login logic is added, this becomes your dashboard.
        </p>

        <div className="mt-8 flex gap-4 justify-center">
          <IronButton onClick={() => navigate('/')}>Go to Get Started</IronButton>
          <IronButton variant="secondary" onClick={() => navigate('/login')}>
            Back to Login
          </IronButton>
        </div>
      </main>
    </div>
  )
}
