import { useState } from "react";
import Logo from "./UI/logo";
import CameraFeed from "./components/Camera/CameraFeed";
import MicButton from "./components/Microphone/MicButton";
import ResultPanel from "./components/Result/ResultPanel";
// import { mockScan } from "./services/api";
import { scanImage } from "./services/api"; 
import useSpeech from "./hooks/useSpeech";
import useCamera from "./hooks/useCamera";

function App() {
  const { speak } = useSpeech();
  const [transcript, setTranscript] = useState("");
  const [result, setResult] = useState(null);
  const [isLoading, setIsLoading] = useState(false);
  const { videoRef, isReady, error, captureFrame } = useCamera();

  const handleTranscript = async (text) => {
    setTranscript(text);
    setIsLoading(true);
    setResult(null);

    try {
      const imageBase64 = captureFrame();  // capture camera frame
      const response = await scanImage(imageBase64, text);  // call real backend

      const mapped = {
        answer: response.answer,
        confidence: response.lowConfidence ? 0.5 : 0.9,
        product: response.product
      };

      setResult(mapped);
      speak(response.answer);
    } catch (error) {
      console.error("Error:", error);
    } finally {
      setIsLoading(false);
    }
  };

  /////////////////// mockScan function//////////////
  // const handleTranscript = async (text) => {
  //   setTranscript(text);
  //   setIsLoading(true);
  //   setResult(null);

  //   try {
  //     const response = await mockScan(text);
  //     setResult(response);
  //     speak(response.answer);
  //   } catch (error) {
  //     console.error("Error:", error);
  //   } finally {
  //     setIsLoading(false);
  //   }
  // };

  const handleCallVolunteer = () => {
    alert("Connecting to verified volunteer...");
  };

  const handleScanAgain = () => {
    setResult(null);
    setTranscript("");
  };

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
      <CameraFeed videoRef={videoRef} isReady={isReady} error={error} />

      {/* loading indicator */}
      {isLoading && (
        <div className="bg-[#111] px-4 py-3 text-center">
          <p className="text-[#FFB450] text-xs animate-pulse">
            iris is thinking...
          </p>
        </div>
      )}

      {/* result panel */}
      {result && (
        <ResultPanel
          result={result}
          onCallVolunteer={handleCallVolunteer}
          onScanAgain={handleScanAgain}
        />
      )}

      {/* bottom bar */}
      {!result && !isLoading && (
        <div className="bg-[#111] px-4 py-5 flex flex-col items-center gap-3 min-h-[140px]">
          <MicButton onTranscript={handleTranscript} />
          {transcript ? (
            <p className="text-white text-xs opacity-50 text-center px-4">
              "{transcript}"
            </p>
          ) : (
            <p className="text-white text-xs opacity-20 text-center">
              point camera at an object and ask
            </p>
          )}
        </div>
      )}
    </div>
  );
}

export default App;
