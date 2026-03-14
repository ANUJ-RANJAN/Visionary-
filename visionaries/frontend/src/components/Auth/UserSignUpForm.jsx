import { useState } from 'react'
import { ArrowLeft } from 'lucide-react'

const ACCESSIBILITY_OPTIONS = ['Low vision', 'Colour blind', 'Other']

const UserSignUpForm = ({ onBack, onSuccess }) => {
  const [selected, setSelected] = useState([])

  const toggle = (option) => {
    setSelected(prev =>
      prev.includes(option) ? prev.filter(o => o !== option) : [...prev, option]
    )
  }

  return (
    <div className="flex flex-col gap-5">

      <div className="flex items-center gap-3">
        <button onClick={onBack} className="text-white opacity-70 hover:opacity-100 transition-opacity">
          <ArrowLeft size={20} />
        </button>
        <div>
          <h2 className="text-[#FFB450] text-lg font-semibold">create account</h2>
          <p className="text-white opacity-70 text-sm">join iris as a user</p>
        </div>
      </div>

      <div className="flex flex-col gap-3">
        <div className="flex flex-col gap-1">
          <label className="text-white opacity-70 text-sm uppercase tracking-widest">full name</label>
          <input
            type="text"
            placeholder="Your name"
            className="bg-white bg-opacity-5 border border-white border-opacity-10 rounded-xl px-4 py-3 text-white text-base placeholder-white placeholder-opacity-50 outline-none focus:border-[#FFB450] focus:border-opacity-40 transition-colors"
          />
        </div>
        <div className="flex flex-col gap-1">
          <label className="text-white opacity-70 text-sm uppercase tracking-widest">email</label>
          <input
            type="email"
            placeholder="you@email.com"
            className="bg-white bg-opacity-5 border border-white border-opacity-10 rounded-xl px-4 py-3 text-white text-base placeholder-white placeholder-opacity-50 outline-none focus:border-[#FFB450] focus:border-opacity-40 transition-colors"
          />
        </div>
        <div className="flex flex-col gap-1">
          <label className="text-white opacity-70 text-sm uppercase tracking-widest">password</label>
          <input
            type="password"
            placeholder="••••••••"
            className="bg-white bg-opacity-5 border border-white border-opacity-10 rounded-xl px-4 py-3 text-white text-base placeholder-white placeholder-opacity-50 outline-none focus:border-[#FFB450] focus:border-opacity-40 transition-colors"
          />
        </div>

        <div className="flex flex-col gap-2">
          <label className="text-white opacity-70 text-sm uppercase tracking-widest">accessibility needs</label>
          <div className="flex gap-2 flex-wrap">
            {ACCESSIBILITY_OPTIONS.map(option => (
              <button
                key={option}
                onClick={() => toggle(option)}
                className={`px-3 py-2 rounded-full text-sm border transition-all ${
                  selected.includes(option)
                    ? 'bg-[#FFB450] bg-opacity-15 border-[#FFB450] border-opacity-40 text-[#FFB450]'
                    : 'bg-white bg-opacity-5 border-white border-opacity-10 text-white opacity-70'
                }`}
              >
                {option}
              </button>
            ))}
          </div>
        </div>
      </div>

      <button
        onClick={onSuccess}
        className="w-full py-3 rounded-xl bg-[#FFB450] text-[#0d0d0d] text-base font-semibold"
      >
        create account
      </button>

      <p className="text-center text-white opacity-70 text-sm">
        already have an account?{' '}
        <span className="text-[#FFB450]">sign in</span>
      </p>

    </div>
  )
}

export default UserSignUpForm