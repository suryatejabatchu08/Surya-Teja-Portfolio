import React, { useEffect, useRef, useState } from 'react';
import { Pause, Play } from 'lucide-react';

export default function Soundtrack({ onOpen }) {
  const audio = useRef(null);
  const [playing, setPlaying] = useState(false);
  const [error, setError] = useState(false);
  const label = (playing ? 'Pause' : 'Play') + ' Back in Black by AC/DC';

  useEffect(() => {
    const track = audio.current;
    track.volume = 0.22;
    let mounted = true;

    function stopListening() {
      document.removeEventListener('click', startAfterInteraction, true);
      document.removeEventListener('keydown', startAfterInteraction, true);
    }

    function startAfterInteraction(event) {
      if (event.type === 'keydown' && (event.repeat || event.ctrlKey || event.metaKey ||
          event.altKey || ['Shift', 'Control', 'Alt', 'Meta', 'Escape'].includes(event.key))) return;
      stopListening();
      // A click on the music button already runs its own play/pause handler.
      if (event.target.closest('.music-toggle') || !track.paused) return;
      track.play().catch(handleFailure);
    }

    function handleFailure(err) {
      if (!mounted || err.name === 'AbortError') return;
      if (err.name === 'NotAllowedError') {
        document.addEventListener('click', startAfterInteraction, true);
        document.addEventListener('keydown', startAfterInteraction, true);
      } else {
        setError(true);
      }
    }

    track.play().catch(handleFailure);
    return () => {
      mounted = false;
      stopListening();
      track.pause();
    };
  }, []);

  async function toggle() {
    const track = audio.current;
    if (!track.paused) {
      track.pause();
      return;
    }
    onOpen();
    setError(false);
    try {
      await track.play();
    } catch (err) {
      if (err.name !== 'AbortError') setError(true);
    }
  }

  return (
    <div className="soundtrack">
      <audio ref={audio} src="/back-in-black-riff.mp3?v=2" loop preload="auto"
        onPlaying={() => setPlaying(true)} onPause={() => setPlaying(false)}
        onError={() => { setPlaying(false); setError(true); }} />
      <button className="music-toggle" aria-label={label} title={label}
        data-playing={playing} onClick={toggle}>
        {playing ? <Pause aria-hidden="true"/> : <Play aria-hidden="true"/>}
        <span>Back in Black</span>
      </button>
      {error && <span role="alert">Audio unavailable. Press play to retry.</span>}
    </div>
  );
}
