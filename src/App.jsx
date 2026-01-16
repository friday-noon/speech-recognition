import styles from './app.module.css'
import 'regenerator-runtime/runtime'
import SpeechRecognition, { useSpeechRecognition } from 'react-speech-recognition'
import useClipboard from 'react-use-clipboard'
import { BiSolidCopyAlt } from 'react-icons/bi'
import { BsFillMicFill, BsFillMicMuteFill } from 'react-icons/bs'
import { SiConvertio } from 'react-icons/si'

const App = () => {
  const { transcript, listening, browserSupportsSpeechRecognition, resetTranscript } = useSpeechRecognition()
  const [isCopied, setCopied] = useClipboard(transcript, { successDuration: 1500 })

  const startListening = () => SpeechRecognition.startListening({ continuous: true, language: 'en-IN' })
  const stopListening = () => SpeechRecognition.stopListening()
  const handleCopy = () => {
    if (!transcript) return
    setCopied()
  }

  const wordCount = transcript.trim() ? transcript.trim().split(/\s+/).length : 0
  const characterCount = transcript.length

  if (!browserSupportsSpeechRecognition) {
    return (
      <div className={styles.unsupported}>
        <h2>Browser not supported</h2>
        <p>Try the latest Chrome or Edge for built-in speech recognition support.</p>
      </div>
    )
  }

  return (
    <div className={styles.page}>
      <div className={styles.navbar}>
        <div className={styles.brand}>
          <span className={styles.brandMark}>OGX</span>
          <div>
            <p className={styles.brandName}>Voice Notepad</p>
            <p className={styles.brandSub}>Speak freely, capture instantly.</p>
          </div>
        </div>
        <div className={styles.status}>
          <span className={`${styles.pulse} ${listening ? styles.pulseOn : ''}`} aria-hidden />
          <span>{listening ? 'Listening live' : 'Idle'}</span>
        </div>
      </div>

      <header className={styles.hero}>
        <div>
          <p className={styles.kicker}>Speech to Text Converter</p>
          <h1>Say it once. Keep it forever. <SiConvertio className={styles.headIcon} /></h1>
          <p className={styles.lead}>Use OGX Voice Notepad to capture ideas while staying hands-free. Copy, clear, or pause without breaking flow.</p>
        </div>
        <div className={styles.metrics}>
          <div>
            <p>Words</p>
            <strong>{wordCount}</strong>
          </div>
          <div>
            <p>Characters</p>
            <strong>{characterCount}</strong>
          </div>
          <div>
            <p>Clipboard</p>
            <strong>{isCopied ? 'Copied' : 'Tap copy'}</strong>
          </div>
        </div>
      </header>

      <div className={styles.panel}>
        <div className={styles.transcript} onClick={handleCopy} role="presentation" aria-label="Transcript area">
          {transcript ? (
            <span>{transcript}</span>
          ) : (
            <span className={styles.placeholder}>Your words will appear here. Hit Start and speak naturally.</span>
          )}
        </div>

        <div className={styles.controls}>
          <button className={styles.primary} onClick={startListening}>
            <BsFillMicFill /> Start
          </button>
          <button className={styles.secondary} onClick={stopListening}>
            <BsFillMicMuteFill /> Stop
          </button>
          <button className={styles.ghost} onClick={handleCopy} disabled={!transcript}>
            <BiSolidCopyAlt /> {isCopied ? 'Copied' : 'Copy'}
          </button>
          <button className={styles.link} onClick={resetTranscript} disabled={!transcript}>
            Clear
          </button>
        </div>

        <p className={styles.note}>Tip: For the cleanest capture, stay close to the mic and pause briefly between thoughts.</p>
      </div>
    </div>
  )
}

export default App
