import { useState } from 'react'
import Logo from './UI/logo'
import CameraFeed from './components/Camera/CameraFeed'
import MicButton from './components/Microphone/MicButton'

function App() {
  const [transcript, setTranscript] = useState('')

  const handleTranscript = (text) => {
    setTranscript(text)
    console.log('User said:', text)
  }

  return (
    <div className="bg-[#0d0d0d] h-screen w-full flex flex-col max-w-md mx-auto">

      {/* top bar */}
      <header className="flex items-center justify-between px-4 py-3 z-10">
        <Logo />
        <span className="text-[#FFB450] text-xs border border-[#FFB450] border-opacity-30 px-2 py-1 rounded-full">
          LIVE
        </span>
      </header>

      {/* camera */}
      <CameraFeed />

      {/* bottom bar */}
      <div className="bg-[#111] px-4 py-5 flex flex-col items-center gap-2">
        <MicButton onTranscript={handleTranscript} />
        {transcript && (
          <p className="text-white text-xs opacity-50 text-center">
            "{transcript}"
          </p>
        )}
      </div>

    </div>
  )
}

export default App