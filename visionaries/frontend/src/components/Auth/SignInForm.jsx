import { ArrowLeft } from 'lucide-react'

const SignInForm = ({ role, onBack, onSuccess }) => {
  return (
    <div className="flex flex-col gap-5">

      <div className="flex items-center gap-3">
        <button onClick={onBack} className="text-white opacity-30 hover:opacity-70 transition-opacity">
          <ArrowLeft size={20} />
        </button>
        <div>
          <h2 className="text-[#FFB450] text-lg font-semibold">welcome back</h2>
          <p className="text-white opacity-30 text-xs">signing in as {role}</p>
        </div>
      </div>

      <div className="flex flex-col gap-3">
        <div className="flex flex-col gap-1">
          <label className="text-white opacity-40 text-xs uppercase tracking-widest">email</label>
          <input
            type="email"
            placeholder="you@email.com"
            className="bg-white bg-opacity-5 border border-white border-opacity-10 rounded-xl px-4 py-3 text-white text-sm placeholder-white placeholder-opacity-20 outline-none focus:border-[#FFB450] focus:border-opacity-40 transition-colors"
          />
        </div>
        <div className="flex flex-col gap-1">
          <label className="text-white opacity-40 text-xs uppercase tracking-widest">password</label>
          <input
            type="password"
            placeholder="••••••••"
            className="bg-white bg-opacity-5 border border-white border-opacity-10 rounded-xl px-4 py-3 text-white text-sm placeholder-white placeholder-opacity-20 outline-none focus:border-[#FFB450] focus:border-opacity-40 transition-colors"
          />
        </div>
        <div className="text-right">
          <span className="text-[#FFB450] text-xs opacity-70">forgot password?</span>
        </div>
      </div>

      <button
        onClick={onSuccess}
        className="w-full py-3 rounded-xl bg-[#FFB450] text-[#0d0d0d] text-sm font-semibold"
      >
        sign in
      </button>

      <p className="text-center text-white opacity-30 text-xs">
        don't have an account?{' '}
        <span className="text-[#FFB450] opacity-70">sign up</span>
      </p>

    </div>
  )
}

export default SignInForm