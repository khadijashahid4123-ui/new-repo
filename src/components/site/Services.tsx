import { motion } from "framer-motion";
import { HardHat, PartyPopper, Building2, Music, MapPin, Flame } from "lucide-react";

const services = [
  { icon: HardHat, title: "Concierge Security", desc: "Frontline officers stationed in lobbies, residential and corporate buildings — welcoming guests while ensuring complete safety." },
  { icon: PartyPopper, title: "Event Security", desc: "From corporate gatherings to private celebrations, we provide guards trained to keep your events safe and seamless." },
  { icon: Building2, title: "Construction Security", desc: "24/7 patrols and access control to protect tools, machinery, and materials at your construction sites." },
  { icon: Music, title: "Concert Security", desc: "Crowd management, perimeter control and rapid response for venues large or small." },
  { icon: MapPin, title: "Site Security", desc: "Permanent post officers, mobile patrols, and access control for ongoing facility protection." },
  { icon: Flame, title: "Fire Watch Security", desc: "Certified fire watch officers to maintain code compliance and respond to hazards on site." },
];

export default function Services() {
  return (
    <section id="services" className="bg-cream py-24">
      <div className="mx-auto max-w-6xl px-6">
        <motion.h2
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center font-display text-4xl text-olive-dark md:text-5xl"
        >
          What You'll Get
        </motion.h2>
        <motion.p
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ delay: 0.2 }}
          className="mt-3 text-center text-sm text-olive-dark/70"
        >
          We Keep You Safe, So You Can Focus On What Matters.
        </motion.p>

        <div className="mt-14 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {services.map((s, i) => (
            <motion.div
              key={s.title}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.08, duration: 0.5 }}
              whileHover={{ y: -8, scale: 1.02 }}
              className="group relative overflow-hidden rounded-2xl bg-card-gradient p-8 text-cream shadow-card"
            >
              <div className="absolute inset-0 opacity-0 transition-opacity duration-500 group-hover:opacity-100 animate-shimmer" />
              <motion.div
                whileHover={{ rotate: 360 }}
                transition={{ duration: 0.6 }}
                className="mb-5 inline-flex h-14 w-14 items-center justify-center rounded-full border border-cream/30 bg-olive-dark/40"
              >
                <s.icon className="h-7 w-7 text-cream" />
              </motion.div>
              <h3 className="font-display text-2xl">{s.title}</h3>
              <p className="mt-3 text-sm leading-relaxed text-cream/80">{s.desc}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
