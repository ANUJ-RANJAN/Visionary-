import { Phone, Volume2 } from 'lucide-react'
import useSpeech from '../../hooks/useSpeech'

const ConfidenceBar = ({ confidence }) => {
  const percentage = Math.round(confidence * 100)
  const color = percentage >= 80
    ? '#6DC87A'
    : percentage >= 60
    ? '#FFB450'
    : '#FF6B6B'

  return (
    <div className="w-full">
      <div className="flex justify-between items-center mb-1">
        <span className="text-xs text-white opacity-40">confidence</span>
        <span className="text-xs font-medium" style={{ color }}>
          {percentage}%
        </span>
      </div>
      <div className="w-full h-1 bg-white bg-opacity-10 rounded-full">
        <div
          className="h-1 rounded-full transition-all duration-700"
          style={{ width: `${percentage}%`, backgroundColor: color }}
        />
      </div>
    </div>
  )
}

const ResultPanel = ({ result, onCallVolunteer, onScanAgain }) => {
  const { speak } = useSpeech()

  if (!result) return null

  const isLowConfidence = result.confidence < 0.7 || result.suggestVolunteer

  return (
    <div className="bg-[#1a1208] border-t border-[#FFB450] border-opacity-20 rounded-t-3xl px-4 pt-4 pb-6 flex flex-col gap-3">

      {/* drag handle */}
      <div className="w-8 h-1 bg-white bg-opacity-20 rounded-full mx-auto mb-1" />

      {/* label */}
      <p className="text-[#FFB450] text-xs tracking-widest uppercase opacity-60">
        {result.source === 'barcode' ? 'found in database' : 'iris says'}
      </p>

      {/* answer */}
      <p className="text-white text-sm leading-relaxed">
        {result.answer}
      </p>

      {/* confidence bar */}
      <ConfidenceBar confidence={result.confidence} />

      {/* action buttons */}
      <div className="flex gap-2 mt-1">

        {/* replay button */}
        <button
          onClick={() => speak(result.answer)}
          className="flex-1 flex items-center justify-center gap-2 py-2 rounded-xl border border-white border-opacity-10 text-white text-xs opacity-60 hover:opacity-100 transition-opacity"
        >
          <Volume2 size={14} />
          replay
        </button>

        {/* volunteer button - only shows if low confidence */}
        {isLowConfidence && (
          <button
            onClick={onCallVolunteer}
            className="flex-1 flex items-center justify-center gap-2 py-2 rounded-xl border border-[#FF6B6B] border-opacity-40 text-[#FF6B6B] text-xs hover:bg-[#FF6B6B] hover:bg-opacity-10 transition-all"
          >
            <Phone size={14} />
            call volunteer
          </button>
        )}

      </div>

      {/* scan again */}
      <button
        onClick={onScanAgain}
        className="w-full py-2 rounded-xl bg-[#FFB450] bg-opacity-10 border border-[#FFB450] border-opacity-30 text-[#FFB450] text-xs tracking-widest uppercase hover:bg-opacity-20 transition-all"
      >
        scan again
      </button>

    </div>
  )
}

export default ResultPanel