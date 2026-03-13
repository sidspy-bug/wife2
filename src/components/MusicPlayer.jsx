import { useState, useRef, useEffect } from 'react';
import '../styles/MusicPlayer.css';

export default function MusicPlayer() {
  const audioRef = useRef(null);
  const [isPlaying, setIsPlaying] = useState(false);
  const [showHint, setShowHint] = useState(true);

  // Auto-play on first user interaction anywhere on the page
  useEffect(() => {
    const tryAutoPlay = () => {
      if (!isPlaying) {
        audioRef.current
          ?.play()
          .then(() => {
            setIsPlaying(true);
            setShowHint(false);
          })
          .catch(() => {});
      }
      document.removeEventListener('click', tryAutoPlay);
    };
    document.addEventListener('click', tryAutoPlay);
    return () => document.removeEventListener('click', tryAutoPlay);
  }, [isPlaying]);

  // Hide hint after 5 s regardless
  useEffect(() => {
    const t = setTimeout(() => setShowHint(false), 5000);
    return () => clearTimeout(t);
  }, []);

  const toggle = (e) => {
    e.stopPropagation();
    if (isPlaying) {
      audioRef.current?.pause();
      setIsPlaying(false);
    } else {
      audioRef.current?.play().then(() => setIsPlaying(true)).catch(() => {});
    }
  };

  return (
    <div className="music-player">
      <audio ref={audioRef} src="/music.mp3" loop />

      <button
        className={`music-btn ${isPlaying ? 'music-btn--playing' : ''}`}
        onClick={toggle}
        aria-label={isPlaying ? 'Pause background music' : 'Play background music'}
        title={isPlaying ? 'Pause music' : 'Play music'}
      >
        <span className="music-icon">{isPlaying ? '🎵' : '🔇'}</span>
        {isPlaying && <span className="music-wave"><i/><i/><i/><i/></span>}
      </button>

      {showHint && !isPlaying && (
        <span className="music-hint">♪ Tap anywhere to play music</span>
      )}
    </div>
  );
}
