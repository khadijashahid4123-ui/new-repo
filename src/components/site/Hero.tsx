import { motion } from "framer-motion";
import { Shield } from "lucide-react";

export default function Hero() {
  return (
    <section id="home" className="relative min-h-screen overflow-hidden bg-hero-gradient pt-24">
      <div className="relative z-10 mx-auto flex max-w-5xl flex-col items-center px-6 py-24 text-center">
        <motion.div
          initial={{ scale: 0, rotate: -180 }}
          animate={{ scale: 1, rotate: 0 }}
          transition={{ duration: 0.8, type: "spring" }}
          className="mb-8 flex h-20 w-20 items-center justify-center rounded-full border-2 border-cream/40 bg-olive-dark/40 backdrop-blur animate-float"
        >
          <Shield className="h-10 w-10 text-cream" />
        </motion.div>

        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3, duration: 0.6 }}
          className="font-display text-2xl italic text-cream/90"
        >
          Welcome To
        </motion.p>

        <motion.h1
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.4, duration: 0.8 }}
          className="mt-2 font-display text-5xl font-bold leading-tight text-gradient-cream md:text-7xl"
        >
          Reliable Security Services
        </motion.h1>

        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.6, duration: 0.6 }}
          className="mt-4 text-lg text-cream/80 md:text-xl"
        >
          For Businesses & Events
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.8, duration: 0.6 }}
          className="mt-10 flex flex-col items-center gap-4 sm:flex-row"
        >
          <a
            href="#contact"
            className="group relative overflow-hidden rounded-full border border-cream/50 bg-transparent px-8 py-3 text-sm font-medium text-cream transition-all hover:scale-105 hover:bg-cream hover:text-olive-dark"
          >
            <span className="relative z-10">Request Security Quote</span>
          </a>
          <a
            href="#services"
            className="group rounded-full border border-cream/50 px-8 py-3 text-sm font-medium text-cream transition-all hover:scale-105 hover:bg-cream/10"
          >
            (123) 456-7890
          </a>
        </motion.div>
      </div>
    </section>
  );
}
