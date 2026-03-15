import { useState } from "react";
import { UserCircle, Mic } from "lucide-react";
import Logo from "./UI/logo";
import CameraFeed from "./components/Camera/CameraFeed";
import MicButton from "./components/Microphone/MicButton";
import ResultPanel from "./components/Result/ResultPanel";
import { scanImage } from "./services/api";
import useSpeech from "./hooks/useSpeech";
import useCamera from "./hooks/useCamera";
import AuthModal from "./components/Auth/AuthModal";

function App() {
  const { speak } = useSpeech();
  const [transcript, setTranscript] = useState("");
  const [result, setResult] = useState(null);
  const [isLoading, setIsLoading] = useState(false);
  const [showAuth, setShowAuth] = useState(false);
  const [authRole, setAuthRole] = useState("user");
  const { videoRef, isReady, error, captureFrame } = useCamera();

  const handleTranscript = async (text) => {
    setTranscript(text);
    setIsLoading(true);
    setResult(null);

    try {
      const imageBase64 = captureFrame();

      // try barcode detection in browser first
      let barcode = null;
      try {
        if (window.BarcodeDetector) {
          const detector = new window.BarcodeDetector({
            formats: [
              'ean_13',
              'ean_8', 
              'upc_a',
              'upc_e',
              'code_128',
              'code_39',
              'qr_code',
              'data_matrix'
            ]
          });
          
          const img = new Image();
          img.src = imageBase64;
          await new Promise(resolve => img.onload = resolve);
          
          const barcodes = await detector.detect(img);
          console.log('Barcodes found:', barcodes.length);
          if (barcodes.length > 0) {
            barcode = barcodes[0].rawValue;
            console.log('Barcode detected:', barcode);
          }
        }
      } catch (barcodeErr) {
        console.log('Barcode detection error:', barcodeErr);
      }
      const response = await scanImage(imageBase64, text, barcode);

      const mapped = {
        answer: response.answer,
        confidence: response.lowConfidence ? 0.5 : 0.9,
        source: response.source,
        product: response.product,
        suggestVolunteer: response.suggestVolunteer
      };

      setResult(mapped);
      speak(response.answer);
    } catch (error) {
      console.error("Error:", error);
    } finally {
      setIsLoading(false);
    }
  };

  const handleCallVolunteer = () => {
    alert("Connecting to verified volunteer...");
  };

  const handleScanAgain = () => {
    setResult(null);
    setTranscript("");
  };

  return (
    <div className="bg-[#0d0d0d] h-screen w-full flex flex-col max-w-md mx-auto relative">

      {/* top bar */}
      <header className="flex items-center justify-between px-4 py-3 z-10">
        <Logo />
        <div className="flex items-center gap-3">

          {/* live badge */}
          <span className="text-[#FFB450] text-xs border border-[#FFB450] border-opacity-30 px-2 py-1 rounded-full">
            LIVE
          </span>

          {/* divider */}
          <div className="w-px h-4 bg-white opacity-15" />

          {/* single auth button */}
          {/* single auth button */}
          <button
            onClick={() => {
              setAuthRole("user")
              setShowAuth(true)
            }}
            className="flex flex-col items-center gap-0.5 px-3 py-1.5 rounded-xl border border-[#FFB450] border-opacity-20 hover:border-opacity-40 transition-all"
          >
            <span className="text-[#FFB450] text-xs font-medium">login</span>
            <span className="text-white opacity-25 text-xs">sign up</span>
          </button>

        </div>
      </header>

      {/* camera */}
      <CameraFeed videoRef={videoRef} isReady={isReady} error={error} />

      {/* loading indicator */}
      {isLoading && (
        <div className="bg-[#111] px-4 py-3 text-center">
          <p className="text-[#FFB450] text-xs animate-pulse tracking-widest uppercase">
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
        <div className="bg-[#111] px-4 py-8 flex flex-col items-center gap-4" style={{ minHeight: '30vh' }}>
          <MicButton onTranscript={handleTranscript} />
          {transcript ? (
            <p className="text-white text-xs opacity-50 text-center px-4">
              "{transcript}"
            </p>
          ) : (
            <p className="text-white text-sm opacity-60 text-center tracking-wide">
              point camera at an object and ask
            </p>
          )}
        </div>
      )}

      {/* auth modal */}
      {showAuth && (
        <AuthModal
          onClose={() => setShowAuth(false)}
          defaultRole={authRole}
        />
      )}

    </div>
  );
}

export default App;