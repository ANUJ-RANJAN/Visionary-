//import useCamera from '../../hooks/useCamera'

const CameraFeed = ({ videoRef, isReady, error }) => {
  //const { videoRef, isReady, error } = useCamera()

  if (error) {
    return (
      <div className="flex-1 flex items-center justify-center">
        <p className="text-red-400 text-sm">{error}</p>
      </div>
    )
  }

  return (
    <div className="relative flex-1 w-full overflow-hidden">
      
      {/* camera stream */}
      <video
        ref={videoRef}
        autoPlay
        playsInline
        muted
        className="w-full h-full object-cover"
      />

      {/* dark overlay when not ready */}
      {!isReady && (
        <div className="absolute inset-0 bg-[#0d0d0d] flex items-center justify-center">
          <p className="text-[#FFB450] text-sm">starting camera...</p>
        </div>
      )}

      {/* focus bracket in centre */}
      {isReady && (
        <div className="absolute inset-0 flex items-center justify-center">
          <div className="w-48 h-48 relative">
            <span className="absolute top-0 left-0 w-6 h-6 border-t-2 border-l-2 border-[#FFB450] rounded-tl-sm" />
            <span className="absolute top-0 right-0 w-6 h-6 border-t-2 border-r-2 border-[#FFB450] rounded-tr-sm" />
            <span className="absolute bottom-0 left-0 w-6 h-6 border-b-2 border-l-2 border-[#FFB450] rounded-bl-sm" />
            <span className="absolute bottom-0 right-0 w-6 h-6 border-b-2 border-r-2 border-[#FFB450] rounded-br-sm" />
          </div>
        </div>
      )}

    </div>
  )
}

export default CameraFeed