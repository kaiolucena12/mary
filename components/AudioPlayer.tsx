"use client";

import { useEffect, useRef } from "react";

type AudioPlayerProps = {
  play: boolean;
};

export default function AudioPlayer({
  play,
}: AudioPlayerProps) {
  const audioRef = useRef<HTMLAudioElement>(null);

  useEffect(() => {
    if (play) {
      audioRef.current?.play().catch(() => {});
    }
  }, [play]);

  useEffect(() => {
    const stopMusic = () => {
      audioRef.current?.pause();
    };

    window.addEventListener(
      "stopBackgroundMusic",
      stopMusic
    );

    return () => {
      window.removeEventListener(
        "stopBackgroundMusic",
        stopMusic
      );
    };
  }, []);

  return (
    <audio ref={audioRef} loop>
      <source
        src="/musicas/olhos.m4a"
        type="audio/mp4"
      />
    </audio>
  );
}