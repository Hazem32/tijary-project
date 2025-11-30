import { useRef, useState, useEffect } from "react";
import {
  FaPlay,
  FaPause,
  FaVolumeUp,
  FaVolumeMute,
  FaExpand,
} from "react-icons/fa";

interface VideoProps {
  src: string;
}

const VideoPlayer = ({ src }: VideoProps) => {
  const videoRef = useRef<HTMLVideoElement | null>(null);
  const containerRef = useRef<HTMLDivElement | null>(null);

  const [isPlaying, setIsPlaying] = useState(false);
  const [muted, setMuted] = useState(true);
  const [progress, setProgress] = useState(0);
  const [duration, setDuration] = useState(0);

  const togglePlay = () => {
    if (!videoRef.current) return;
    if (isPlaying) videoRef.current.pause();
    else videoRef.current.play();
    setIsPlaying(!isPlaying);
  };

  const toggleMute = () => {
    if (!videoRef.current) return;
    videoRef.current.muted = !muted;
    setMuted(!muted);
  };

  const toggleFullscreen = () => {
    if (!containerRef.current) return;
    if (document.fullscreenElement) {
      document.exitFullscreen();
    } else {
      containerRef.current.requestFullscreen();
    }
  };

  useEffect(() => {
    const video = videoRef.current;
    if (!video) return;

    const updateProgress = () => {
      setProgress((video.currentTime / video.duration) * 100);
    };

    const loadDuration = () => {
      setDuration(video.duration);
    };

    video.addEventListener("timeupdate", updateProgress);
    video.addEventListener("loadedmetadata", loadDuration);

    return () => {
      video.removeEventListener("timeupdate", updateProgress);
      video.removeEventListener("loadedmetadata", loadDuration);
    };
  }, []);

  const handleScrub = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (!videoRef.current) return;
    const value = Number(e.target.value);
    videoRef.current.currentTime = (value / 100) * duration;
    setProgress(value);
  };

  return (
    <div className="flex justify-end">

      <div
        ref={containerRef}
        className="w-[420px] sm:w-[500px] rounded-xl bg-black overflow-hidden relative shadow-[0_0_20px_rgba(0,0,0,0.3)]"
        dir="ltr"
      >
        <video
          ref={videoRef}
          src={src}
          className="w-full h-auto"
          muted={muted}
          playsInline
        />

        <div className="absolute bottom-0 left-0 right-0 bg-black/70 backdrop-blur-md p-4">
          <div className="flex items-center gap-4" dir="ltr">

            <button
              onClick={togglePlay}
              className="text-white hover:text-[#CA4A10] transition cursor-pointer"
            >
              {isPlaying ? <FaPause size={20} /> : <FaPlay size={20} />}
            </button>

            <button
              onClick={toggleMute}
              className="text-white hover:text-[#CA4A10] transition cursor-pointer"
            >
              {muted ? <FaVolumeMute size={20} /> : <FaVolumeUp size={20} />}
            </button>

            <input
              type="range"
              min={0}
              max={100}
              value={progress}
              onChange={handleScrub}
              className="flex-1  cursor-pointer accent-[#FD5D14] hover:accent-[#CA4A10]"
              dir="ltr"
            />

            <span className="text-xs text-white w-14 text-right cursor-pointer" dir="ltr">
              {Math.floor(duration / 60)}:
              {(Math.floor(duration % 60)).toString().padStart(2, "0")}
            </span>

            <button
              onClick={toggleFullscreen}
              className="text-white hover:text-[#CA4A10] transition cursor-pointer"
            >
              <FaExpand size={18} />
            </button>

          </div>
        </div>
      </div>
    </div>
  );
};

export default VideoPlayer;
