export default function Hero() {
  return (
    <section
      className="
        relative
        min-h-screen
        flex
        items-center
        justify-center
        overflow-hidden
      "
    >
      {/* FOTO DE FUNDO */}
      <div
        className="
          absolute
          inset-0
          bg-cover
          bg-center
          scale-105
        "
        style={{
          backgroundImage: "url('/fotos/mary.jpg')",
        }}
      />

      {/* OVERLAY */}
      <div
        className="
          absolute
          inset-0
          bg-gradient-to-b
          from-black/70
          via-black/60
          to-black
        "
      />

      {/* EFEITO DE BRILHO */}
      <div className="absolute inset-0 overflow-hidden">
        <div className="absolute top-20 left-20 w-72 h-72 bg-pink-500/20 blur-[120px] rounded-full" />
        <div className="absolute bottom-20 right-20 w-96 h-96 bg-red-500/20 blur-[150px] rounded-full" />
      </div>

      {/* CONTEÚDO */}
      <div
        className="
          relative
          z-10
          max-w-5xl
          mx-auto
          text-center
          px-6
        "
      >
        <p className="text-pink-400 text-lg tracking-[8px] uppercase mb-6">
          Para o amor da minha vida
        </p>

        <h1
          className="
            text-6xl
            md:text-8xl
            font-bold
            text-white
            mb-8
          "
        >
          Mary ❤️
        </h1>

        <p
          className="
            text-zinc-200
            text-xl
            md:text-2xl
            leading-relaxed
            max-w-4xl
            mx-auto
          "
        >
          Em um mundo com bilhões de pessoas,
          meu coração escolheu você.

          <br />
          <br />

          Você é minha melhor amiga,
          minha companheira,
          minha esposa
          e a mãe do nosso filho.

          <br />
          <br />

          Entre todas as coincidências da vida,
          você foi a mais bonita.
        </p>

        <div
          className="
            mt-12
            inline-block
            px-8
            py-4
            rounded-full
            border
            border-pink-500/40
            bg-white/5
            backdrop-blur-md
          "
        >
          <p className="text-white text-lg">
            ❤️ Kaio & Mary ❤️
          </p>

          <p className="text-zinc-400 mt-2">
            Desde 23 de Setembro de 2022
          </p>
        </div>

        <div className="mt-16">
          <p
            className="
              text-pink-400
              text-2xl
              md:text-3xl
              font-semibold
              italic
            "
          >
            "Quando te conheci,
            procurava alguém para amar.

            Hoje encontrei alguém para construir
            uma família."
          </p>

          <p className="mt-8 text-white text-3xl">
          </p>
        </div>

        <div className="mt-16 animate-bounce">
          <p className="text-zinc-400 text-sm">
            Role para continuar ↓
          </p>
        </div>
      </div>
    </section>
  );
}