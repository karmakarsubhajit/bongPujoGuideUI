import { useEffect, useRef, useState } from 'react'

// Replace with actual Durga Puja / dhak music URL
const MUSIC_URL = 'https://www.soundhelix.com/examples/mp3/SoundHelix-Song-1.mp3'

export default function MusicPlayer() {
  const audioRef = useRef<HTMLAudioElement>(null)
  const [playing, setPlaying] = useState(true)

  useEffect(() => {
    const audio = audioRef.current
    if (!audio) return
    audio.play().catch(() => setPlaying(false))
  }, [])

  useEffect(() => {
    const audio = audioRef.current
    if (!audio) return
    if (playing) {
      audio.play().catch(() => setPlaying(false))
    } else {
      audio.pause()
    }
  }, [playing])

  return (
    <>
      <audio ref={audioRef} src={MUSIC_URL} loop />
      <button
        onClick={() => setPlaying(p => !p)}
        title={playing ? 'Pause music' : 'Play music'}
        className={`fixed bottom-6 right-6 z-50 w-12 h-12 rounded-full shadow-lg flex items-center justify-center text-xl transition-all
          ${playing
            ? 'bg-orange-500 text-white animate-pulse'
            : 'bg-white text-orange-500 border border-orange-300 hover:bg-orange-50'
          }`}
      >
        {playing ? '🔊' : '🔇'}
      </button>
    </>
  )
}
