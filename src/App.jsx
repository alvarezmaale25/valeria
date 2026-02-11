import React from "react";
import { motion } from "framer-motion";
import { SpeedInsights } from "@vercel/speed-insights/react";

const galleryImages = [
  "/images/foto1.png",
  "/images/foto2.png",
  "/images/foto3.png"
];

const loveNotes = [
  // Edita estos textos con tus propios mensajes
  "Siempre seras mi todo, no te vayas nunca.",
  "Nunca dejare de sacarte sonrisas, te amo.",
  "Quiero que estes hoy, que estes mañana  y que estes siempre.",
  "que el destino nunca nos separe, TOGETHER FOREVER"
];

// Video: enlace de Google Drive
const videoUrl = "https://drive.google.com/file/d/1Bgd7PdAw40WrI2ECLXrFV91WM80jbRoY/view?usp=sharing";

const fadeInUp = {
  hidden: { opacity: 0, y: 40 },
  visible: { opacity: 1, y: 0 }
};

function App() {
  return (
    <div className="relative min-h-screen overflow-x-hidden bg-gradient-to-b from-rose-50 via-pink-50 to-white text-rose-900">
      {/* Corazones flotando de fondo */}
      <FloatingHeartsBackground />

      <div className="relative z-10 mx-auto flex min-h-screen max-w-5xl flex-col px-4 py-8 md:px-8 md:py-12">
        {/* HERO */}
        <motion.header
          initial="hidden"
          animate="visible"
          variants={fadeInUp}
          transition={{ duration: 0.8 }}
          className="flex flex-1 flex-col items-center justify-center space-y-6 text-center"
        >
          <p className="text-xs uppercase tracking-[0.3em] text-rose-400">
            Para ti, con todo mi amor
          </p>

          <h1 className="text-4xl font-light text-rose-900 md:text-6xl">
            <span className='block font-script text-5xl text-rose-500 md:text-7xl'>
              Valeria
            </span>
            <span className="mt-2 block text-base text-rose-500/70 md:text-xl">
              Esta página es solo un pequeño reflejo
            </span>
            <span className="block text-base text-rose-500/70 md:text-xl">
              De lo grande que es lo que siento por ti
            </span>
          </h1>

          <p className="max-w-xl text-sm text-rose-500/80 md:text-base">
            Cada una de tus sonrisas, cada una de tus miradas y cada uno de tus te amo ha hecho que vayamos formando esta historia tan bonita. Esto es un detalle para decirte todo lo que te amo y todo lo que te quiero porque gritarlo seria poco.
          </p>
        </motion.header>

        {/* GALERÍA */}
        <motion.section
          id="galeria"
          className="mt-12 md:mt-16"
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.25 }}
          variants={fadeInUp}
          transition={{ duration: 0.7 }}
        >
          <div className="mb-4 flex items-baseline justify-between md:mb-6">
            <h2 className="font-script text-3xl text-rose-600 md:text-4xl">
              Nuestros momentos favoritos
            </h2>
            <span className="text-xs uppercase tracking-[0.25em] text-rose-300">
              Galería
            </span>
          </div>

          <div className="grid grid-cols-1 gap-4 md:grid-cols-3 md:gap-6 md:items-start">
            {galleryImages.map((src, index) => (
              <motion.div
                key={src + index}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.3 }}
                transition={{ duration: 0.5, delay: index * 0.05 }}
                className="group relative overflow-hidden rounded-3xl bg-rose-100/60 shadow-sm flex justify-center"
              >
                <img
                  src={src}
                  alt={`Recuerdo ${index + 1}`}
                  className="max-w-full w-full h-auto block transform object-contain transition-transform duration-500 ease-out group-hover:-rotate-1 group-hover:scale-105"
                />
                <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-rose-900/30 via-transparent opacity-0 transition-opacity duration-500 group-hover:opacity-100" />
              </motion.div>
            ))}
          </div>
        </motion.section>

        {/* CARTAS / POST-ITS */}
        <motion.section
          id="cartas"
          className="mt-16 md:mt-20"
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.25 }}
          variants={fadeInUp}
          transition={{ duration: 0.7 }}
        >
          <div className="mb-4 flex items-baseline justify-between md:mb-6">
            <h2 className="font-script text-3xl text-rose-600 md:text-4xl">
              Pequeñas cartas para ti
            </h2>
            <span className="text-xs uppercase tracking-[0.25em] text-rose-300">
              Palabras
            </span>
          </div>

          <div className="grid gap-4 md:grid-cols-2">
            {loveNotes.map((note, index) => (
              <motion.article
                key={index}
                initial={{
                  opacity: 0,
                  y: 30,
                  rotate: index % 2 === 0 ? -2 : 2
                }}
                whileInView={{
                  opacity: 1,
                  y: 0,
                  rotate: index % 2 === 0 ? -1 : 1
                }}
                viewport={{ once: true, amount: 0.3 }}
                transition={{ duration: 0.5, delay: index * 0.05 }}
                className={`relative rounded-2xl border border-rose-100 bg-rose-50/90 p-4 shadow-md ${
                  index % 2 === 0 ? "md:-rotate-1" : "md:rotate-1"
                }`}
              >
                <div className="absolute -top-2 left-6 h-6 w-6 rounded-full bg-rose-200/80 shadow-sm" />
                <p className="relative z-10 text-sm leading-relaxed text-rose-700 md:text-base">
                  {note}
                </p>
                <span className="mt-3 block text-right text-xs text-rose-400">
                  Con amor, yo
                </span>
              </motion.article>
            ))}
          </div>

        </motion.section>

        {/* BOTÓN DE VIDEO */}
        <motion.section
          className="mb-10 mt-16 flex flex-col items-center space-y-4 text-center md:mb-16 md:mt-20"
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.3 }}
          variants={fadeInUp}
          transition={{ duration: 0.7 }}
        >
          <h2 className="font-script text-3xl text-rose-600 md:text-4xl">
            Nuestra historia en video
          </h2>
          <p className="max-w-md text-sm text-rose-500/80 md:text-base">
            Todo no se puede decir con palabras, por eso he hecho este video para que volvamos a sentir esos momentos de el proceso que nos ha llevado a estar aqui
          </p>

          <motion.button
            whileHover={{ scale: 1.04, y: -2 }}
            whileTap={{ scale: 0.97, y: 0 }}
            onClick={() =>
              window.open(videoUrl, "_blank", "noopener,noreferrer")
            }
            className="mt-4 inline-flex items-center gap-2 rounded-full bg-rose-500 px-8 py-3 text-sm font-medium text-rose-50 shadow-lg shadow-rose-300/60 transition-colors hover:bg-rose-600 focus:outline-none focus:ring-2 focus:ring-rose-400 focus:ring-offset-2 focus:ring-offset-rose-50 md:text-base"
          >
            <span>Ver nuestra historia en video</span>
            <span className="text-lg">♡</span>
          </motion.button>
        </motion.section>

        <footer className="mt-auto pt-4 text-center text-[11px] text-rose-300 md:text-xs">
          Hecha con paciencia, cariño y un poquito de código.
        </footer>
      </div>
      <SpeedInsights />
    </div>
  );
}

function FloatingHeartsBackground() {
  const hearts = Array.from({ length: 12 });

  return (
    <div className="pointer-events-none fixed inset-0 -z-10 overflow-hidden">
      {hearts.map((_, index) => {
        const left = 5 + ((index * 8) % 90);
        const delay = index * 3;
        const duration = 18 + (index % 5) * 3;
        const size = 12 + (index % 4) * 4;

        return (
          <span
            key={index}
            className="floating-heart"
            style={{
              left: `${left}%`,
              animationDelay: `${delay}s`,
              animationDuration: `${duration}s`,
              fontSize: `${size}px`
            }}
          >
            ♥
          </span>
        );
      })}
    </div>
  );
}

export default App;

