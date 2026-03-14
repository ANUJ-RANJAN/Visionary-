import { useState } from 'react'
import { X } from 'lucide-react'
import SignInForm from './SignInForm'
import UserSignUpForm from './UserSignUpForm'
import VolunteerSignUpForm from './VolunteerSignupForm'

const LandingOptions = ({ role, setRole, onSignIn, onSignUp, onGuest }) => {
  return (
    <>
      <div className="text-center">
        <h1 className="text-[#FFB450] text-3xl font-semibold tracking-wide">iris</h1>
        <p className="text-white opacity-70 text-sm mt-1">AI vision for everyone</p>
      </div>

      <div className="flex flex-col gap-3">
        <p className="text-white opacity-70 text-sm uppercase tracking-widest">i am a...</p>
        <div className="flex flex-col gap-2">

          <button
            onClick={() => setRole('user')}
            className={`flex items-center gap-3 p-3 rounded-xl border transition-all ${
              role === 'user'
                ? 'bg-[#FFB450] bg-opacity-10 border-[#FFB450] border-opacity-40'
                : 'bg-white bg-opacity-5 border-white border-opacity-10'
            }`}
          >
            <div className="w-8 h-8 rounded-full bg-[#FFB450] bg-opacity-15 flex items-center justify-center text-sm">👁️</div>
            <div className="flex-1 text-left">
              <p className={`text-base font-medium ${role === 'user' ? 'text-[#FFB450]' : 'text-white'}`}>User</p>
              <p className="text-white opacity-70 text-sm">I need assistance</p>
            </div>
            <div className={`w-4 h-4 rounded-full border flex items-center justify-center ${
              role === 'user' ? 'bg-[#FFB450] border-[#FFB450]' : 'border-white border-opacity-20'
            }`}>
              {role === 'user' && <div className="w-1.5 h-1.5 rounded-full bg-[#0d0d0d]" />}
            </div>
          </button>

          <button
            onClick={() => setRole('volunteer')}
            className={`flex items-center gap-3 p-3 rounded-xl border transition-all ${
              role === 'volunteer'
                ? 'bg-[#FFB450] bg-opacity-10 border-[#FFB450] border-opacity-40'
                : 'bg-white bg-opacity-5 border-white border-opacity-10'
            }`}
          >
            <div className="w-8 h-8 rounded-full bg-white bg-opacity-5 flex items-center justify-center text-sm">🤝</div>
            <div className="flex-1 text-left">
              <p className={`text-base font-medium ${role === 'volunteer' ? 'text-[#FFB450]' : 'text-white'}`}>Volunteer</p>
              <p className="text-white opacity-70 text-sm">I want to help</p>
            </div>
            <div className={`w-4 h-4 rounded-full border flex items-center justify-center ${
              role === 'volunteer' ? 'bg-[#FFB450] border-[#FFB450]' : 'border-white border-opacity-20'
            }`}>
              {role === 'volunteer' && <div className="w-1.5 h-1.5 rounded-full bg-[#0d0d0d]" />}
            </div>
          </button>

        </div>
      </div>

      <div className="flex flex-col gap-2">
        <button onClick={onSignIn} className="w-full py-3 rounded-xl bg-[#FFB450] text-[#0d0d0d] text-base font-semibold">
          sign in
        </button>
        <button onClick={onSignUp} className="w-full py-3 rounded-xl bg-[#FFB450] bg-opacity-10 border border-[#FFB450] border-opacity-30 text-[#FFB450] text-base">
          create account
        </button>

        {role === 'user' && (
          <>
            <div className="flex items-center gap-2">
              <div className="flex-1 h-px bg-white bg-opacity-10" />
              <span className="text-white opacity-70 text-sm">or</span>
              <div className="flex-1 h-px bg-white bg-opacity-10" />
            </div>
            <button onClick={onGuest} className="w-full py-3 rounded-xl bg-white bg-opacity-5 border border-white border-opacity-10 text-white opacity-70 text-base">
              continue as guest 👁️
            </button>
            <div className="bg-[#FFB450] bg-opacity-5 border border-[#FFB450] border-opacity-15 rounded-xl p-3">
              <p className="text-[#FFB450] text-sm mb-1">guest mode</p>
              <p className="text-white opacity-70 text-sm">camera + AI works · no history · no volunteer access</p>
            </div>
          </>
        )}

        {role === 'volunteer' && (
          <div className="bg-[#6DC87A] bg-opacity-5 border border-[#6DC87A] border-opacity-20 rounded-xl p-3">
            <p className="text-[#6DC87A] text-sm mb-1">verified volunteers only</p>
            <p className="text-white opacity-70 text-sm">all volunteers undergo screening · no guest access</p>
          </div>
        )}
      </div>
    </>
  )
}

const AuthModal = ({ onClose, defaultRole = 'user' }) => {
  const [role, setRole] = useState(defaultRole)
  const [screen, setScreen] = useState('landing')

  return (
    <div className="absolute inset-0 bg-black bg-opacity-80 z-50 flex items-end justify-center">
      <div className="bg-[#111] w-full rounded-t-3xl p-6 flex flex-col gap-5 max-h-[90vh] overflow-y-auto">

        <div className="flex items-center justify-between">
          <div className="w-8 h-1 bg-white bg-opacity-20 rounded-full" />
          <button onClick={onClose} className="text-white opacity-70 hover:opacity-100 transition-opacity">
            <X size={20} />
          </button>
        </div>

        {screen === 'landing' && (
          <LandingOptions
            role={role}
            setRole={setRole}
            onSignIn={() => setScreen('signin')}
            onSignUp={() => setScreen('signup')}
            onGuest={onClose}
          />
        )}
        {screen === 'signin' && (
          <SignInForm role={role} onBack={() => setScreen('landing')} onSuccess={onClose} />
        )}
        {screen === 'signup' && role === 'user' && (
          <UserSignUpForm onBack={() => setScreen('landing')} onSuccess={onClose} />
        )}
        {screen === 'signup' && role === 'volunteer' && (
          <VolunteerSignUpForm onBack={() => setScreen('landing')} onSuccess={onClose} />
        )}

      </div>
    </div>
  )
}

export default AuthModal