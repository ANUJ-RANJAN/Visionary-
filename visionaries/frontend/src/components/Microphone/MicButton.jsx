import { Mic, MicOff } from 'lucide-react'
import useMicrophone from '../../hooks/useMicrophone'

const MicButton = ({ onTranscript }) => {
  const { isListening, startListening, stopListening } = useMicrophone(onTranscript)

  const handleTouchStart = (e) => {
    e.preventDefault()
    startListening()
  }

  const handleTouchEnd = (e) => {
    e.preventDefault()
    stopListening()
  }

  return (
    <div className="flex flex-col items-center gap-3 select-none w-full">

      <div className="relative flex items-center justify-center">
        {isListening && (
          <>
            <div className="absolute w-48 h-48 rounded-full border border-[#FFB450] opacity-10 animate-ping" />
            <div className="absolute w-40 h-40 rounded-full border border-[#FFB450] opacity-20 animate-ping" />
            <div className="absolute w-36 h-36 rounded-full border border-[#FFB450] opacity-30 animate-ping" />
          </>
        )}

        {/* main mic button — big for visually impaired */}
        <button
          onMouseDown={startListening}
          onMouseUp={stopListening}
          onTouchStart={handleTouchStart}
          onTouchEnd={handleTouchEnd}
          className={`
            relative z-10 w-32 h-32 rounded-full flex items-center justify-center
            transition-all duration-200 select-none touch-none
            ${isListening
              ? 'bg-[#FFB450] scale-110'
              : 'bg-[#FFB450] opacity-90 hover:opacity-100 hover:scale-105'
            }
          `}
        >
          {isListening
            ? <Mic size={52} color="#0d0d0d" />
            : <MicOff size={52} color="#0d0d0d" />
          }
        </button>
      </div>

      <span className="text-white opacity-60 text-sm tracking-widest uppercase">
        {isListening ? 'listening...' : 'hold to ask'}
      </span>

    </div>
  )
}

export default MicButton