import Logo from './UI/logo'
import CameraFeed from './components/Camera/CameraFeed'

function App() {
  return (
    <div className="bg-[#0d0d0d] h-screen w-full flex flex-col max-w-md mx-auto">
      
      {/* top bar */}
      <header className="flex items-center justify-between px-4 py-3 z-10">
        <Logo />
        <span className="text-[#FFB450] text-xs border border-[#FFB450] border-opacity-30 px-2 py-1 rounded-full">
          LIVE
        </span>
      </header>

      {/* camera takes up all remaining space */}
      <CameraFeed />

    </div>
  )
}

export default App