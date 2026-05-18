import { useRef, useState } from "react";

const MediaPlayer = () => {
  const audioRef = useRef(null);
  const [playing, setPlaying] = useState(false);
  const [volume, setVolume] = useState(0.35);

  const togglePlay = async () => {
    if (!audioRef.current) return;

    try {
      if (playing) {
        audioRef.current.pause();
        setPlaying(false);
      } else {
        await audioRef.current.play();
        setPlaying(true);
      }
    } catch {
      alert("Browser blocked autoplay. Click play again.");
    }
  };

  const handleVolume = (e) => {
    const value = Number(e.target.value);
    setVolume(value);

    if (audioRef.current) {
      audioRef.current.volume = value;
    }
  };

  return (
    <div className="media-player">
      <audio ref={audioRef} loop preload="none">
        <source src="/music.mp3" type="audio/mpeg" />
      </audio>

      <div className="media-art">
        <div className={playing ? "pulse-ring active" : "pulse-ring"} />
        <span>♪</span>
      </div>

      <div className="media-info">
        <p>Now Playing</p>
        <h4>Under the Bright Lights</h4>
      </div>

      <button className="media-btn" onClick={togglePlay}>
        {playing ? "Pause" : "Play"}
      </button>

      <input
        className="volume-slider"
        type="range"
        min="0"
        max="1"
        step="0.05"
        value={volume}
        onChange={handleVolume}
      />
    </div>
  );
};

export default MediaPlayer;