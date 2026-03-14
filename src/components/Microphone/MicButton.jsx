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
    <div className="flex flex-col items-center gap-2 select-none">
      
      {/* pulsing rings when listening */}
      <div className="relative flex items-center justify-center">
        {isListening && (
          <>
            <div className="absolute w-24 h-24 rounded-full border border-[#FFB450] opacity-20 animate-ping" />
            <div className="absolute w-20 h-20 rounded-full border border-[#FFB450] opacity-30 animate-ping delay-75" />
          </>
        )}

        {/* main mic button */}
        <button
          onMouseDown={startListening}
          onMouseUp={stopListening}
          onTouchStart={handleTouchStart}
          onTouchEnd={handleTouchEnd}
          className={`
            relative z-10 w-16 h-16 rounded-full flex items-center justify-center
            transition-all duration-200 select-none touch-none
            ${isListening
              ? 'bg-[#FFB450] scale-110'
              : 'bg-[#FFB450] opacity-90 hover:opacity-100 hover:scale-105'
            }
          `}
        >
          {isListening
            ? <Mic size={24} color="#0d0d0d" />
            : <MicOff size={24} color="#0d0d0d" />
          }
        </button>
      </div>

      {/* label */}
      <span className="text-[rgba(255,255,255,0.35)] text-xs tracking-widest uppercase">
        {isListening ? 'listening...' : 'hold to ask'}
      </span>

    </div>
  )
}

export default MicButton