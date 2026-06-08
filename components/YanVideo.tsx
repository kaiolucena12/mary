"use client";

import { useRef, useState } from "react";

export default function YanVideo() {
  const videoRef = useRef<HTMLVideoElement>(null);
  const audioRef = useRef<HTMLAudioElement>(null);

  const [playing, setPlaying] = useState(false);

  const togglePlay = () => {
    if (!videoRef.current || !audioRef.current) return;

    if (playing) {
      videoRef.current.pause();
      audioRef.current.pause();
    } else {
      videoRef.current.play();
      audioRef.current.play();
    }

    setPlaying(!playing);
  };

  return (
    <section className="pb-24 px-6">
      <div className="max-w-4xl mx-auto text-center">

        <h2 className="text-5xl font-bold text-white mb-6">
          👶 Nosso Maior Presente
        </h2>

        <p className="text-zinc-400 text-xl mb-10">
          Antes mesmo de te conhecer, já te amamos infinitamente.
        </p>

        <div className="overflow-hidden rounded-3xl shadow-2xl border border-zinc-800">
          <video
            ref={videoRef}
            className="w-full"
            playsInline
          >
            <source
              src="/videos/yan.mp4"
              type="video/mp4"
            />
          </video>
        </div>

        <audio ref={audioRef}>
          <source
            src="/musicas/yan.mp3"
            type="audio/mpeg"
          />
        </audio>

        <button
          onClick={togglePlay}
          className="
            mt-8
            px-10
            py-4
            rounded-full
            bg-pink-600
            hover:bg-pink-700
            transition
            text-white
            text-xl
            font-bold
          "
        >
          {playing
            ? "⏸️ Pausar"
            : "▶️ Ver nosso filho pela primeira vez"}
        </button>

        <p className="text-pink-400 text-2xl mt-8 font-semibold">
          ❤️ Yan ❤️
        </p>

      </div>
    </section>
  );
}