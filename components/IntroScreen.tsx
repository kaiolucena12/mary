"use client";

import { useState } from "react";

type IntroScreenProps = {
  onEnter: () => void;
};

export default function IntroScreen({
  onEnter,
}: IntroScreenProps) {
  const [loading, setLoading] = useState(false);

  const handleEnter = () => {
    setLoading(true);

    setTimeout(() => {
      onEnter();
    }, 2500);
  };

  return (
    <div
      className="
        fixed inset-0 z-[9999]
        bg-black
        flex items-center justify-center
        transition-all duration-1000
      "
    >
      <div className="text-center px-6 max-w-2xl">

        {!loading ? (
          <>
            <h1 className="text-7xl md:text-9xl font-bold text-pink-500 mb-6 animate-pulse">
              Mary ❤️
            </h1>

            <p className="text-zinc-300 text-xl mb-10">
              Uma pequena homenagem para a mulher que transforma todos os meus dias.
            </p>

            <button
              onClick={handleEnter}
              className="
                px-10 py-4
                rounded-full
                bg-pink-600
                hover:bg-pink-700
                text-white
                text-xl
                font-semibold
                transition-all
                hover:scale-105
              "
            >
              Entrar ❤️
            </button>
          </>
        ) : (
          <>
            <div className="text-7xl animate-bounce mb-8">
              ❤️
            </div>

            <h2 className="text-white text-3xl font-bold mb-4">
              Preparando nossa história...
            </h2>

            <p className="text-zinc-400 mb-8">
              Cada capítulo valeu a pena porque teve você.
            </p>

            <div className="w-full h-2 bg-zinc-800 rounded-full overflow-hidden">
              <div
                className="
                  h-full
                  bg-pink-500
                  animate-[loading_2.5s_linear_forwards]
                "
              />
            </div>
          </>
        )}
      </div>
    </div>
  );
}