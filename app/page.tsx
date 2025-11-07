import { AuroraBackdrop } from "./components/AuroraBackdrop";
import { Hero } from "./components/Hero";
import { OrbitalRings } from "./components/OrbitalRings";
import { Showcase } from "./components/Showcase";
import { Starfield } from "./components/Starfield";

export default function Home() {
  return (
    <main className="relative min-h-screen overflow-hidden">
      <AuroraBackdrop />
      <Starfield />
      <div className="relative flex min-h-screen flex-col items-center">
        <Hero />
        <section className="relative z-10 flex w-full justify-center px-4">
          <OrbitalRings />
        </section>
        <Showcase />
        <footer className="relative z-10 w-full border-t border-white/5 bg-white/5 py-8 text-center text-xs text-white/50 backdrop-blur">
          Создано с любовью к анимации GitHub • {new Date().getFullYear()}
        </footer>
      </div>
    </main>
  );
}
