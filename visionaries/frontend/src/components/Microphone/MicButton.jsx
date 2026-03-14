import { Mic, MicOff } from 'lucide-react'
import useMicrophone from '../../hooks/useMicrophone'

const MicButton = ({ onTranscript }) => {
  const { isListening, startListening, stopListening } = useMicrophone(onTranscript)

  return (
    <div className="flex flex-col items-center gap-2">
      
      {/* pulsing rings when listening */}
      <div className="relative flex items-center justify-center">
        {isListening && (
          <>
            <div className="absolute w-48 h-48 rounded-full border border-[#FFB450] opacity-10 animate-ping" />
<div className="absolute w-40 h-40 rounded-full border border-[#FFB450] opacity-20 animate-ping" />
<div className="absolute w-36 h-36 rounded-full border border-[#FFB450] opacity-30 animate-ping" />
          </>
        )}

        {/* main mic button */}
        <button
          onMouseDown={startListening}
          onMouseUp={stopListening}
          onTouchStart={startListening}
          onTouchEnd={stopListening}
          className={`
            relative z-10 w-16 h-16 rounded-full flex items-center justify-center
            transition-all duration-200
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

      {/* label */}
      <span className="text-[rgba(255,255,255,0.35)] text-xs tracking-widest uppercase">
        {isListening ? 'listening...' : 'hold to ask'}
      </span>

    </div>
  )
}

export default MicButton