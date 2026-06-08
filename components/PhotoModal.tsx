"use client";

import Image from "next/image";
import { motion, AnimatePresence } from "framer-motion";

type Props = {
  open: boolean;
  image: string;
  titulo: string;
  data: string;
  descricao: string;
  onClose: () => void;
};

export default function PhotoModal({
  open,
  image,
  titulo,
  data,
  descricao,
  onClose,
}: Props) {
  return (
    <AnimatePresence>

      {open && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={onClose}
          className="
            fixed
            inset-0
            z-[9999]
            bg-black/90
            backdrop-blur-md
            flex
            items-center
            justify-center
            p-6
          "
        >
          <motion.div
            initial={{
              scale: 0.8,
              opacity: 0,
            }}
            animate={{
              scale: 1,
              opacity: 1,
            }}
            exit={{
              scale: 0.8,
              opacity: 0,
            }}
            onClick={(e) => e.stopPropagation()}
            className="
              max-w-5xl
              w-full
              bg-zinc-950
              rounded-3xl
              overflow-hidden
              shadow-2xl
            "
          >
            <Image
              src={image}
              alt={titulo}
              width={1200}
              height={900}
              className="
                w-full
                max-h-[70vh]
                object-cover
              "
            />

            <div className="p-8">

              <h2 className="text-4xl font-bold text-pink-500">
                {titulo}
              </h2>

              <p className="text-zinc-500 mt-2">
                {data}
              </p>

              <p className="text-zinc-300 mt-6 leading-8 text-lg">
                {descricao}
              </p>

            </div>

          </motion.div>
        </motion.div>
      )}

    </AnimatePresence>
  );
}