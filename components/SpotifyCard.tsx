"use client";

import { useState, useRef, useEffect } from "react";
import Image from "next/image";

const musicas = [
  {
    nome: "Olhos Certos",
    artista: "Detonautas",
    arquivo: "/musicas/olhos.m4a",
    capa: "/fotos/olhos.jpg",
    descricao:
      "A música que me faz lembrar do momento em que percebi que queria você na minha vida.",
  },
  {
    nome: "Ela Une Todas As Coisas",
    artista: "Jorge Vercillo",
    arquivo: "/musicas/ela.mp3",
    capa: "/fotos/ela.jpg",
    descricao:
      "Porque você une tudo de mais bonito que existe na minha vida.",
  },
  {
    nome: "Coladin",
    artista: "Zé Vaqueiro",
    arquivo: "/musicas/ze.m4a",
    capa: "/fotos/ze.jpg",
    descricao:
      "Porque tudo fica melhor quando estamos juntinhos.",
  },
];

export default function SpotifyCard() {
  const [musicaAtual, setMusicaAtual] = useState(musicas[0]);

  const audioRef = useRef<HTMLAudioElement>(null);

  useEffect(() => {
    if (audioRef.current) {
      audioRef.current.load();

      audioRef.current.play().catch(() => {});
    }
  }, [musicaAtual]);

  return (
    <section className="bg-black py-24 px-6">

      <div className="max-w-5xl mx-auto">

        <h2 className="text-center text-5xl font-bold text-white mb-4">
          🎵 Nossa Trilha Sonora
        </h2>

        <p className="text-center text-zinc-400 mb-12">
          Algumas músicas não apenas tocam.
          Elas contam a nossa história.
        </p>

        <div className="bg-[#121212] rounded-3xl p-8 shadow-2xl border border-zinc-800">

          <div className="flex flex-col md:flex-row gap-8">

            <Image
              src={musicaAtual.capa}
              alt={musicaAtual.nome}
              width={280}
              height={280}
              className="rounded-3xl shadow-xl"
            />

            <div className="flex-1">

              <div className="flex items-center gap-3 mb-4">

                <div className="w-3 h-3 bg-green-500 rounded-full animate-pulse"></div>

                <span className="text-green-500 font-semibold">
                  Tocando agora
                </span>

              </div>

              <h3 className="text-white text-4xl font-bold">
                {musicaAtual.nome}
              </h3>

              <p className="text-zinc-400 text-xl mt-2">
                {musicaAtual.artista}
              </p>

              <p className="text-pink-400 mt-8 text-lg leading-8">
                {musicaAtual.descricao}
              </p>

              <audio
                ref={audioRef}
                controls
                loop
                className="mt-8 w-full"
              >
                <source
                  src={musicaAtual.arquivo}
                />
              </audio>

            </div>

          </div>

          <div className="mt-10">

            <h4 className="text-white text-xl font-semibold mb-4">
              ❤️ Nossa Playlist
            </h4>

            <div className="space-y-3">

              {musicas.map((musica) => (
                <button
                  key={musica.nome}
                  onClick={() => {
  window.dispatchEvent(
    new Event("stopBackgroundMusic")
  );

  setMusicaAtual(musica);
}}
                  className="
                    w-full
                    text-left
                    bg-zinc-900
                    hover:bg-zinc-800
                    transition
                    rounded-xl
                    p-4
                    text-white
                  "
                >
                  🎵 {musica.nome} — {musica.artista}
                </button>
              ))}

            </div>

          </div>

        </div>

      </div>

    </section>
  );
}