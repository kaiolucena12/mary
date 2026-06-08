"use client";

import { useEffect, useState } from "react";

export default function Counter() {
  const startDate = new Date("2022-09-24T19:27:00");

  const [time, setTime] = useState({
    days: 0,
    hours: 0,
    minutes: 0,
    seconds: 0,
  });

  useEffect(() => {
    const updateCounter = () => {
      const now = new Date();

      const diff = now.getTime() - startDate.getTime();

      const days = Math.floor(diff / (1000 * 60 * 60 * 24));

      const hours = Math.floor(
        (diff % (1000 * 60 * 60 * 24)) /
        (1000 * 60 * 60)
      );

      const minutes = Math.floor(
        (diff % (1000 * 60 * 60)) /
        (1000 * 60)
      );

      const seconds = Math.floor(
        (diff % (1000 * 60)) / 1000
      );

      setTime({
        days,
        hours,
        minutes,
        seconds,
      });
    };

    updateCounter();

    const interval = setInterval(updateCounter, 1000);

    return () => clearInterval(interval);
  }, []);

  return (
    <section className="bg-black text-white py-24">
      <div className="max-w-6xl mx-auto px-6 text-center">

        <h2 className="text-4xl md:text-6xl font-bold mb-4">
          ❤️ Nosso Tempo Juntos
        </h2>

        <p className="text-zinc-400 text-lg mb-12">
          Desde 24 de setembro de 2022 às 19:27
        </p>

        <div className="grid grid-cols-2 md:grid-cols-4 gap-6">

          <div className="bg-zinc-900 border border-zinc-800 rounded-3xl p-8">
            <div className="text-5xl font-bold text-pink-500">
              {time.days}
            </div>
            <div className="mt-2 text-zinc-300">
              Dias
            </div>
          </div>

          <div className="bg-zinc-900 border border-zinc-800 rounded-3xl p-8">
            <div className="text-5xl font-bold text-pink-500">
              {time.hours}
            </div>
            <div className="mt-2 text-zinc-300">
              Horas
            </div>
          </div>

          <div className="bg-zinc-900 border border-zinc-800 rounded-3xl p-8">
            <div className="text-5xl font-bold text-pink-500">
              {time.minutes}
            </div>
            <div className="mt-2 text-zinc-300">
              Minutos
            </div>
          </div>

          <div className="bg-zinc-900 border border-zinc-800 rounded-3xl p-8">
            <div className="text-5xl font-bold text-pink-500">
              {time.seconds}
            </div>
            <div className="mt-2 text-zinc-300">
              Segundos
            </div>
          </div>

        </div>

        <p className="mt-12 text-xl text-pink-300 italic">
          Cada segundo ao seu lado faz a minha vida mais feliz. ❤️
        </p>

      </div>
    </section>
  );
}