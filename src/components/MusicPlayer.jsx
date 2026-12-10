import { forwardRef, useEffect, useImperativeHandle, useRef, useState } from "react";
import { Music, Pause, Play } from "lucide-react";
import { MUSIC_URL } from "../data/letterData";

// Gentle romantic chord progression (Fmaj7 -> Dm9 -> Bbmaj7 -> C6)
const CHORDS = [
  [174.61, 220.0, 261.63, 329.63],
  [146.83, 220.0, 261.63, 329.63],
  [116.54, 174.61, 220.0, 293.66],
  [130.81, 196.0, 220.0, 261.63],
];

const MusicPlayer = forwardRef(function MusicPlayer(_props, ref) {
  const [isPlaying, setIsPlaying] = useState(false);
  const audioRef = useRef(null);
  const ctxRef = useRef(null);
  const timerRef = useRef(null);
  const chordIndexRef = useRef(0);

  const stopSynth = () => {
    if (timerRef.current) {
      clearInterval(timerRef.current);
      timerRef.current = null;
    }
    if (ctxRef.current && ctxRef.current.state === "running") {
      ctxRef.current.suspend();
    }
  };

  const playChord = (ctx, notes) => {
    const now = ctx.currentTime;
    const masterGain = ctx.createGain();
    masterGain.gain.setValueAtTime(0.0001, now);
    masterGain.gain.exponentialRampToValueAtTime(0.055, now + 0.9);
    masterGain.gain.exponentialRampToValueAtTime(0.0001, now + 4.2);
    masterGain.connect(ctx.destination);

    notes.forEach((freq, idx) => {
      const osc = ctx.createOscillator();
      osc.type = idx === 0 ? "sine" : "triangle";
      osc.frequency.setValueAtTime(freq, now);

      const filter = ctx.createBiquadFilter();
      filter.type = "lowpass";
      filter.frequency.setValueAtTime(750, now);

      osc.connect(filter);
      filter.connect(masterGain);

      osc.start(now + idx * 0.09);
      osc.stop(now + 4.3);
    });
  };

  const startSynth = async () => {
    const AudioCtx = window.AudioContext || window.webkitAudioContext;
    if (!ctxRef.current) {
      ctxRef.current = new AudioCtx();
    }
    if (ctxRef.current.state === "suspended") {
      await ctxRef.current.resume();
    }

    const triggerNext = () => {
      const notes = CHORDS[chordIndexRef.current % CHORDS.length];
      chordIndexRef.current += 1;
      playChord(ctxRef.current, notes);
    };

    triggerNext();
    timerRef.current = setInterval(triggerNext, 3800);
  };

  const startPlayback = async () => {
    if (isPlaying) return;
    if (MUSIC_URL && audioRef.current) {
      try {
        audioRef.current.volume = 0.75;
        await audioRef.current.play();
        setIsPlaying(true);
      } catch {
        setIsPlaying(false);
      }
      return;
    }

    await startSynth();
    setIsPlaying(true);
  };

  const togglePlayback = async () => {
    if (MUSIC_URL && audioRef.current) {
      if (isPlaying) {
        audioRef.current.pause();
        setIsPlaying(false);
      } else {
        await startPlayback();
      }
      return;
    }

    if (isPlaying) {
      stopSynth();
      setIsPlaying(false);
    } else {
      await startSynth();
      setIsPlaying(true);
    }
  };

  useImperativeHandle(ref, () => ({
    startIfIdle: () => {
      if (!isPlaying) {
        startPlayback();
      }
    },
  }));

  useEffect(() => {
    return () => {
      stopSynth();
      if (ctxRef.current) {
        ctxRef.current.close().catch(() => {});
      }
    };
  }, []);

  return (
    <>
      {MUSIC_URL ? (
        <audio
          ref={audioRef}
          src={MUSIC_URL}
          loop
          playsInline
          preload="auto"
          onPlay={() => setIsPlaying(true)}
          onPause={() => setIsPlaying(false)}
        />
      ) : null}
      <button
        type="button"
        className={`music-toggle ${isPlaying ? "is-playing" : ""}`}
        onClick={togglePlayback}
        aria-label={isPlaying ? "Pause background music" : "Play background music"}
      >
        <Music size={14} />
        <span>{isPlaying ? "Playing" : "Music"}</span>
        <span className="music-bars" aria-hidden="true">
          <span />
          <span />
          <span />
        </span>
        {isPlaying ? <Pause size={13} /> : <Play size={13} />}
      </button>
    </>
  );
});

export default MusicPlayer;
