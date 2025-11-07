"use client";

import { motion } from "framer-motion";

const featureList = [
  "Мгновенная скорость разработки",
  "Командная работа без границ",
  "Анимация уровня GitHub"
];

export function Hero() {
  return (
    <section className="relative z-10 mx-auto flex w-full max-w-6xl flex-col items-center gap-10 px-6 pb-24 pt-32 text-center md:px-12">
      <motion.div
        initial={{ opacity: 0, y: 30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8 }}
        className="inline-flex items-center gap-3 rounded-full border border-white/10 bg-white/5 px-5 py-2 text-sm text-white/80 backdrop-blur"
      >
        <span className="h-2 w-2 rounded-full bg-emerald-300 shadow-[0_0_25px_6px_rgba(16,255,198,0.3)]" />
        Новая эра открытой разработки
      </motion.div>
      <motion.h1
        initial={{ opacity: 0, y: 30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.9, delay: 0.2 }}
        className="text-balance text-4xl font-semibold leading-tight text-white md:text-6xl md:leading-[1.1]"
      >
        Создай платформу с такой же<br className="hidden md:block" /> яркой динамикой, как GitHub
      </motion.h1>
      <motion.p
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.9, delay: 0.35 }}
        className="max-w-3xl text-pretty text-lg text-white/70 md:text-xl"
      >
        Мы вдохновились легендарной посадочной страницей GitHub и собрали анимацию из переливающихся
        фрактальных слоёв, сияющих орбит и звездного неба. Почувствуй мощь открытого кода.
      </motion.p>
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.9, delay: 0.45 }}
        className="flex flex-col items-center gap-3 text-sm text-white/60 md:flex-row md:gap-6"
      >
        {featureList.map((item) => (
          <div key={item} className="flex items-center gap-2">
            <span className="relative inline-flex h-2 w-2">
              <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-cyan-300 opacity-70" />
              <span className="relative inline-flex h-2 w-2 rounded-full bg-cyan-200" />
            </span>
            {item}
          </div>
        ))}
      </motion.div>
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.9, delay: 0.55 }}
        className="mt-6 flex flex-col gap-4 sm:flex-row"
      >
        <a
          href="#explore"
          className="rounded-full bg-white px-10 py-3 text-base font-medium text-midnight shadow-[0_20px_45px_rgba(17,24,39,0.35)] transition hover:-translate-y-1 hover:shadow-[0_25px_55px_rgba(17,24,39,0.4)]"
        >
          Исследовать дизайн
        </a>
        <a
          href="https://github.com"
          target="_blank"
          rel="noreferrer"
          className="rounded-full border border-white/30 px-10 py-3 text-base font-medium text-white transition hover:border-white/60 hover:text-white"
        >
          Открыть GitHub
        </a>
      </motion.div>
    </section>
  );
}
