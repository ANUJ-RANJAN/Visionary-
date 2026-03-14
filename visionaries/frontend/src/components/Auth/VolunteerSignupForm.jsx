import { useState } from 'react'
import { ArrowLeft } from 'lucide-react'

const EXPERTISE = ['Medical', 'Legal', 'Tech', 'General']
const AVAILABILITY = ['Weekdays', 'Weekends', 'Mornings', 'Nights']
const STEPS = ['personal', 'expertise', 'verify']

const VolunteerSignUpForm = ({ onBack, onSuccess }) => {
  const [step, setStep] = useState(0)
  const [expertise, setExpertise] = useState([])
  const [availability, setAvailability] = useState([])
  const [consent, setConsent] = useState(false)

  const toggle = (val, list, setList) => {
    setList(prev => prev.includes(val) ? prev.filter(v => v !== val) : [...prev, val])
  }

  return (
    <div className="flex flex-col gap-5">

      <div className="flex items-center gap-3">
        <button
          onClick={step === 0 ? onBack : () => setStep(s => s - 1)}
          className="text-white opacity-70 hover:opacity-100 transition-opacity"
        >
          <ArrowLeft size={20} />
        </button>
        <div className="flex-1">
          <h2 className="text-[#FFB450] text-lg font-semibold">volunteer signup</h2>
          <p className="text-white opacity-70 text-sm">help us keep iris safe</p>
        </div>
        <span className="bg-[#6DC87A] bg-opacity-15 text-[#6DC87A] text-sm px-2 py-1 rounded-full border border-[#6DC87A] border-opacity-30">
          verified
        </span>
      </div>

      {/* progress bar */}
      <div className="flex gap-2">
        {STEPS.map((s, i) => (
          <div
            key={s}
            className="flex-1 h-1 rounded-full transition-all duration-300"
            style={{ background: i <= step ? '#FFB450' : 'rgba(255,255,255,0.2)' }}
          />
        ))}
      </div>

      {/* STEP 1 — personal */}
      {step === 0 && (
        <div className="flex flex-col gap-3">
          <div className="flex flex-col gap-1">
            <label className="text-white opacity-70 text-sm uppercase tracking-widest">full legal name</label>
            <input
              type="text"
              placeholder="John Smith"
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
          <div className="flex flex-col gap-1">
            <label className="text-white opacity-70 text-sm uppercase tracking-widest">languages spoken</label>
            <input
              type="text"
              placeholder="English, Hindi..."
              className="bg-white bg-opacity-5 border border-white border-opacity-10 rounded-xl px-4 py-3 text-white text-base placeholder-white placeholder-opacity-50 outline-none focus:border-[#FFB450] focus:border-opacity-40 transition-colors"
            />
          </div>
        </div>
      )}

      {/* STEP 2 — expertise */}
      {step === 1 && (
        <div className="flex flex-col gap-4">
          <div className="flex flex-col gap-2">
            <label className="text-white opacity-70 text-sm uppercase tracking-widest">area of expertise</label>
            <div className="flex gap-2 flex-wrap">
              {EXPERTISE.map(e => (
                <button
                  key={e}
                  onClick={() => toggle(e, expertise, setExpertise)}
                  className={`px-3 py-2 rounded-full text-sm border transition-all ${
                    expertise.includes(e)
                      ? 'bg-[#FFB450] bg-opacity-15 border-[#FFB450] border-opacity-40 text-[#FFB450]'
                      : 'bg-white bg-opacity-5 border-white border-opacity-10 text-white opacity-70'
                  }`}
                >
                  {e}
                </button>
              ))}
            </div>
          </div>

          <div className="flex flex-col gap-2">
            <label className="text-white opacity-70 text-sm uppercase tracking-widest">availability</label>
            <div className="flex gap-2 flex-wrap">
              {AVAILABILITY.map(a => (
                <button
                  key={a}
                  onClick={() => toggle(a, availability, setAvailability)}
                  className={`px-3 py-2 rounded-full text-sm border transition-all ${
                    availability.includes(a)
                      ? 'bg-[#FFB450] bg-opacity-15 border-[#FFB450] border-opacity-40 text-[#FFB450]'
                      : 'bg-white bg-opacity-5 border-white border-opacity-10 text-white opacity-70'
                  }`}
                >
                  {a}
                </button>
              ))}
            </div>
          </div>
        </div>
      )}

      {/* STEP 3 — verify */}
      {step === 2 && (
        <div className="flex flex-col gap-4">
          <div className="bg-[#6DC87A] bg-opacity-5 border border-[#6DC87A] border-opacity-20 rounded-xl p-4">
            <p className="text-[#6DC87A] text-base font-medium mb-1">background check required</p>
            <p className="text-white opacity-70 text-sm leading-relaxed">
              To ensure the safety of our visually impaired users, all volunteers must consent to a background check before being approved.
            </p>
          </div>

          <button
            onClick={() => setConsent(!consent)}
            className={`flex items-center gap-3 p-4 rounded-xl border transition-all ${
              consent
                ? 'bg-[#6DC87A] bg-opacity-10 border-[#6DC87A] border-opacity-30'
                : 'bg-white bg-opacity-5 border-white border-opacity-10'
            }`}
          >
            <div className={`w-5 h-5 rounded-md border flex items-center justify-center transition-all ${
              consent ? 'bg-[#6DC87A] border-[#6DC87A]' : 'border-white border-opacity-40'
            }`}>
              {consent && <span className="text-white text-sm font-bold">✓</span>}
            </div>
            <p className="text-white opacity-70 text-sm text-left">
              I consent to a background check and confirm all information provided is accurate
            </p>
          </button>

          <div className="bg-white bg-opacity-5 border border-white border-opacity-10 rounded-xl p-4">
            <p className="text-white opacity-70 text-sm mb-1">what happens next?</p>
            <p className="text-white opacity-70 text-sm leading-relaxed">
              Your application will be reviewed within 24-48 hours. You'll receive an email once approved.
            </p>
          </div>
        </div>
      )}

      <button
        onClick={step < STEPS.length - 1 ? () => setStep(s => s + 1) : onSuccess}
        disabled={step === 2 && !consent}
        className={`w-full py-3 rounded-xl text-base font-semibold transition-all ${
          step === 2 && !consent
            ? 'bg-white bg-opacity-10 text-white opacity-40 cursor-not-allowed'
            : 'bg-[#FFB450] text-[#0d0d0d]'
        }`}
      >
        {step < STEPS.length - 1 ? 'next →' : 'submit application'}
      </button>

    </div>
  )
}

export default VolunteerSignUpForm