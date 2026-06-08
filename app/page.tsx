"use client";

import { useState } from "react";

import Hero from "@/components/Hero";
import Counter from "@/components/Counter";
import AboutMary from "@/components/AboutMary";
import SpotifyCard from "@/components/SpotifyCard";
import Timeline from "@/components/Timeline";
import StarMap from "@/components/StarMap";

import IntroScreen from "@/components/IntroScreen";
import AudioPlayer from "@/components/AudioPlayer";

export default function Home() {
  const [entered, setEntered] = useState(false);

  return (
    <>
      <AudioPlayer play={entered} />

      {!entered && (
        <IntroScreen
          onEnter={() => setEntered(true)}
        />
      )}

      {entered && (
        <>
          <Hero />
          <Counter />
          <AboutMary />
          <SpotifyCard />
          <Timeline />
          <StarMap />

          <section className="bg-black py-20">
            <div className="text-center">

              <h2 className="text-5xl font-bold text-white mb-6">
                📸 Nossos Momentos
              </h2>

              <p className="text-zinc-400 text-xl mb-10">
                Cada foto guarda um pedaço da nossa história.
              </p>

              <a
                href="/album"
                className="
                  inline-block
                  bg-gradient-to-r
                  from-pink-500
                  to-red-500
                  hover:scale-105
                  transition-all
                  duration-300
                  px-12
                  py-5
                  rounded-full
                  text-white
                  text-xl
                  font-bold
                  shadow-[0_0_40px_rgba(236,72,153,0.5)]
                "
              >
                📸 Ver Nosso Álbum ❤️
              </a>

            </div>
          </section>
        </>
      )}
    </>
  );
}