const useSpeech = () => {
  const speak = (text) => {
    // cancel anything currently being spoken
    window.speechSynthesis.cancel()

    const utterance = new SpeechSynthesisUtterance(text)
    utterance.rate = 0.9
    utterance.pitch = 1
    utterance.volume = 1
    utterance.lang = 'en-US'

    window.speechSynthesis.speak(utterance)
  }

  const stop = () => {
    window.speechSynthesis.cancel()
  }

  return { speak, stop }
}

export default useSpeech