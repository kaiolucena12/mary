import Image from "next/image";
import Link from "next/link";
import YanVideo from "@/components/YanVideo";

const mary = [
  {
    image: "/fotos/Album/ela1.jpg",
    titulo: "A Mulher da Minha Vida",
    data: "2024",
    descricao:
      "Toda vez que olho para você, lembro do quanto sou privilegiado por ter encontrado alguém tão especial.",
  },

  {
    image: "/fotos/Album/ela2.jpg",
    titulo: "Meu Porto Seguro",
    data: "2025",
    descricao:
      "Seu sorriso transforma qualquer dia difícil em um dia melhor.",
  },
];

const nos = [
  {
    image: "/fotos/Album/nos1.jpg",
    titulo: "Nós Dois",
    data: "Nosso Amor",
    descricao:
      "Entre milhões de pessoas no mundo, encontrei exatamente você.",
  },

  {
    image: "/fotos/Album/nos2.jpg",
    titulo: "Meu Lugar Favorito",
    data: "Sempre",
    descricao:
      "Meu lugar favorito nunca foi um lugar. Sempre foi ao seu lado.",
  },
];

const festas = [
  {
    image: "/fotos/Album/festa1.jpg",
    titulo: "Momentos Inesquecíveis",
    data: "Nossa História",
    descricao:
      "As melhores lembranças da minha vida têm você em todas elas.",
  },
];

type Foto = {
  image: string;
  titulo: string;
  data: string;
  descricao: string;
};

function SecaoFotos({
  titulo,
  fotos,
}: {
  titulo: string;
  fotos: Foto[];
}) {
  return (
    <section className="mb-20">

      <h2 className="text-4xl font-bold text-white mb-8">
        {titulo}
      </h2>

      <div
        className="
          grid
          grid-cols-1
          sm:grid-cols-2
          lg:grid-cols-3
          gap-6
        "
      >
        {fotos.map((foto, index) => (
          <div
            key={index}
            className="
              overflow-hidden
              rounded-3xl
              bg-zinc-900
              shadow-xl
              hover:scale-105
              transition-all
              duration-300
            "
          >
            <Image
              src={foto.image}
              alt={foto.titulo}
              width={600}
              height={800}
              className="
                w-full
                h-[500px]
                object-cover
              "
            />

            <div className="p-4">

              <h3 className="text-white text-xl font-bold">
                {foto.titulo}
              </h3>

              <p className="text-pink-400 text-sm mt-1">
                {foto.data}
              </p>

              <p className="text-zinc-400 mt-3 text-sm leading-6">
                {foto.descricao}
              </p>

            </div>

          </div>
        ))}
      </div>

    </section>
  );
}

export default function Album() {
  return (
    <main className="bg-black min-h-screen">

      <section className="py-24 px-6 text-center">

        <h1 className="text-7xl font-bold text-pink-500 mb-6">
          📸 Nosso Álbum
        </h1>

        <YanVideo />

        <p className="text-zinc-400 text-xl max-w-3xl mx-auto">
          Alguns momentos passam.
          Algumas lembranças ficam.
          E algumas histórias merecem ser guardadas para sempre.
        </p>

      </section>

      <div className="max-w-7xl mx-auto px-6 pb-24">

        <SecaoFotos
          titulo="❤️ A Mulher Mais Linda do Mundo"
          fotos={mary}
        />

        <SecaoFotos
          titulo="🥰 Nós Dois"
          fotos={nos}
        />

        <SecaoFotos
          titulo="🎉 Festas e Momentos Especiais"
          fotos={festas}
        />

        <div className="text-center mt-20">

          <Link
            href="/"
            className="
              inline-block
              bg-gradient-to-r
              from-pink-500
              to-red-500
              hover:scale-105
              transition-all
              duration-300
              px-10
              py-4
              rounded-full
              text-white
              text-xl
              font-bold
              shadow-[0_0_30px_rgba(236,72,153,0.5)]
            "
          >
            ❤️ Voltar Para Nossa História
          </Link>

        </div>

      </div>

    </main>
  );
}