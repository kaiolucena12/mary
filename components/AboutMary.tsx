import Image from "next/image";

export default function AboutMary() {
  return (
    <section className="bg-zinc-950 py-24 px-6">
      <div className="max-w-7xl mx-auto">

        <div className="grid md:grid-cols-[400px_1fr] gap-16 items-center">

          {/* Coluna Esquerda */}
          <div className="flex flex-col items-center gap-8">

            {/* Vídeo */}
            <video
  autoPlay
  muted
  loop
  playsInline
  className="rounded-3xl shadow-2xl border border-pink-500/30 max-h-[450px] w-full object-cover"
>
  <source src="/videos/mary.mp4" type="video/mp4" />
</video>

            {/* Foto */}
            <Image
              src="/fotos/nos6.jpeg"
              alt="Mary"
              width={400}
              height={500}
              className="rounded-3xl shadow-2xl border border-pink-500/30 w-full object-cover"
            />

          </div>

          {/* Coluna Direita */}
          <div>

            <h2 className="text-5xl md:text-6xl font-bold text-pink-500 mb-8">
              ❤️ O Amor da Minha Vida
            </h2>

            <div className="space-y-6 text-zinc-300 text-lg leading-9">

              <p>
                Você é a pessoa mais importante da minha vida.
              </p>

              <p>
                Quando penso em felicidade, penso em você.
                Quando penso em família, penso em você.
                Quando penso no meu futuro, vejo você ao meu lado.
              </p>

              <p>
                Você é meu porto seguro, minha melhor amiga, minha companheira e
                a mulher que escolho amar todos os dias.
              </p>

              <p>
                Eu admiro sua força, sua coragem, seu coração enorme e a forma
                como você cuida de quem ama.
              </p>

              <p>
                Você transforma dias comuns em momentos especiais.
                Seu sorriso ilumina meus dias e sua presença faz qualquer lugar
                parecer lar.
              </p>

              <p>
                Você está ao meu lado em cada conquista, em cada desafio e em
                cada sonho que construímos juntos.
              </p>

              <p>
                Eu amo nossas conversas, nossas brincadeiras, nossas viagens,
                nossos planos e até os pequenos momentos que só fazem sentido
                porque estamos juntos.
              </p>

              <p>
                Hoje você não é apenas minha esposa.
                Você é a pessoa com quem quero compartilhar todas as fases da
                minha vida.
              </p>

              <p>
                E agora, ao ver você carregando nosso filho, meu coração se
                enche de amor, orgulho e gratidão.
              </p>

              <p>
                Você está me dando o maior presente que alguém poderia receber:
                a oportunidade de construir uma família ao lado da mulher que ama.
              </p>

              <p>
                Eu olho para você e vejo tudo aquilo que sempre procurei:
                amor, carinho, parceria, cumplicidade e paz.
              </p>

              <p>
                Não importa quantos anos passem, quantos desafios apareçam ou
                quantos capítulos ainda escrevamos juntos.
              </p>

              <p>
                Minha escolha continuará sendo a mesma:
                você.
              </p>

              <p className="text-pink-400 text-2xl font-semibold pt-4">
                Eu te amo hoje, amanhã e por toda a minha vida. ❤️
              </p>

            </div>

          </div>

        </div>

      </div>
    </section>
  );
}