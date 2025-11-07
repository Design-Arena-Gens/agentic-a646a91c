"use client";

import { motion } from "framer-motion";

const cards = [
  {
    title: "Пульсирующие потоки",
    description:
      "Плавные градиенты и переливы создают ощущение живого пространства, реагируя на движения пользователя.",
    color: "from-indigo-400/60 via-sky-400/40 to-transparent"
  },
  {
    title: "Орбиты идей",
    description:
      "Энергетические капсулы вращаются по орбитам, подчеркивая сложность и динамику командной работы.",
    color: "from-emerald-400/60 via-cyan-300/40 to-transparent"
  },
  {
    title: "Звёздная глубина",
    description:
      "Starfield на canvas создаёт ощущение бесконечности и футуристичную атмосферу как у GitHub.",
    color: "from-pink-400/60 via-purple-400/40 to-transparent"
  }
];

export function Showcase() {
  return (
    <section id="explore" className="relative z-10 mx-auto w-full max-w-6xl px-6 pb-24 text-white md:px-12">
      <motion.h2
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.4 }}
        transition={{ duration: 0.8 }}
        className="text-3xl font-semibold md:text-4xl"
      >
        Вдохновлено GitHub, создано для тебя
      </motion.h2>
      <motion.p
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.4 }}
        transition={{ duration: 0.8, delay: 0.2 }}
        className="mt-4 max-w-2xl text-white/70"
      >
        Мы повторили эстетическую мощь оригинальной страницы GitHub и добавили уникальные слои анимации, чтобы сайт
        выглядел как произведение цифрового искусства.
      </motion.p>
      <div className="mt-12 grid gap-6 md:grid-cols-3">
        {cards.map((card, index) => (
          <motion.article
            key={card.title}
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.4 }}
            transition={{ duration: 0.8, delay: index * 0.1 }}
            className="relative overflow-hidden rounded-3xl border border-white/10 bg-white/5 p-6 backdrop-blur"
          >
            <div className={`absolute -left-12 -top-12 h-40 w-40 bg-gradient-to-br ${card.color} blur-3xl`} />
            <div className="relative z-10">
              <h3 className="text-xl font-semibold text-white">{card.title}</h3>
              <p className="mt-3 text-sm leading-relaxed text-white/70">{card.description}</p>
            </div>
          </motion.article>
        ))}
      </div>
    </section>
  );
}
