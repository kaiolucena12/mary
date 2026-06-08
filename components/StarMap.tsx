import Image from "next/image";

export default function StarMap() {
  return (
    <section className="bg-black py-24 px-6">

      <div className="max-w-6xl mx-auto text-center">

        <h2 className="text-5xl font-bold text-white mb-6">
          ✨ O Céu Naquela Noite
        </h2>

        <p className="text-zinc-400 text-xl mb-12">
          Aldeia • Camaragibe • Pernambuco • Brasil
          <br />
          24 de Setembro de 2022 às 19:27
        </p>

        <div className="flex justify-center">

          <Image
  src="/fotos/ceu.png"
  alt="Mapa Estelar"
  width={700}
  height={700}
  className="
    rounded-3xl
    shadow-2xl
  "
/>

        </div>

        <div className="max-w-3xl mx-auto mt-12">

          <p className="text-zinc-300 text-xl leading-10">
            Naquela noite, as estrelas ocupavam exatamente
            essas posições no céu.
          </p>

          <p className="text-zinc-300 text-xl leading-10 mt-6">
            Talvez nenhuma delas soubesse o que estava começando.
            Mas nós sabemos.
          </p>

          <p className="text-zinc-300 text-xl leading-10 mt-6">
            Porque foi nessa época que nossa história começou a
            ser escrita.
          </p>

          <p className="text-pink-400 text-2xl font-semibold mt-10">
            ❤️ Desde então, você se tornou a minha constelação favorita.
          </p>

        </div>

      </div>

    </section>
  );
}