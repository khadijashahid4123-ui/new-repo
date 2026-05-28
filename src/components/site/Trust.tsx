import { motion, useInView } from "framer-motion";
import { useEffect, useRef, useState } from "react";
import trustBg from "@/assets/trust-bg.jpg";

function Counter({ to, suffix = "" }: { to: number; suffix?: string }) {
  const ref = useRef<HTMLSpanElement>(null);
  const inView = useInView(ref, { once: true });
  const [n, setN] = useState(0);
  useEffect(() => {
    if (!inView) return;
    let start = 0;
    const duration = 1800;
    const t0 = performance.now();
    const tick = (t: number) => {
      const p = Math.min(1, (t - t0) / duration);
      setN(Math.round(start + (to - start) * (1 - Math.pow(1 - p, 3))));
      if (p < 1) requestAnimationFrame(tick);
    };
    requestAnimationFrame(tick);
  }, [inView, to]);
  return (
    <span ref={ref} className="font-display text-6xl font-bold text-olive-dark md:text-7xl">
      {n}
      {suffix}
    </span>
  );
}

export default function Trust() {
  return (
    <section className="relative overflow-hidden bg-olive py-24">
      <div
        className="absolute inset-0 opacity-15"
        style={{ backgroundImage: `url(${trustBg})`, backgroundSize: "cover", backgroundPosition: "center" }}
      />
      <div className="relative mx-auto max-w-6xl px-6">
        <motion.h2
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center font-display text-4xl text-cream md:text-5xl"
        >
          Why Clients Trust Us
        </motion.h2>

        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7 }}
          className="mt-12 grid gap-8 rounded-3xl bg-cream p-10 shadow-elegant md:grid-cols-2 md:p-14"
        >
          <div>
            <p className="text-sm leading-relaxed text-olive-dark/80">
              For us, security is more than a duty — it's a responsibility we hold close. Whether
              protecting a busy commercial site, an event in motion, or a community at rest, our
              trained officers bring vigilance, professionalism, and trust to every shift.
            </p>
            <h3 className="mt-6 font-display text-xl text-olive-dark">Why Choose Us?</h3>
            <p className="mt-3 text-sm leading-relaxed text-olive-dark/80">
              Our reputation is built on reliability and presence. Licensed, insured, and battle-tested
              officers — from corporate buildings to large public events — we tailor security plans that
              match your environment and your peace of mind.
            </p>
            <a
              href="#contact"
              className="mt-6 inline-block rounded-full bg-olive px-6 py-3 text-xs font-medium text-cream transition hover:bg-olive-dark hover:scale-105"
            >
              Learn More
            </a>
          </div>

          <div className="flex flex-col justify-center gap-8 border-l border-olive/20 md:pl-10">
            <div className="flex items-center gap-6">
              <Counter to={25} suffix="+" />
              <div>
                <p className="font-display text-lg text-olive-dark">Years Protecting Businesses</p>
              </div>
            </div>
            <div className="h-px bg-olive/20" />
            <div className="flex items-center gap-6">
              <Counter to={99} suffix="%" />
              <div>
                <p className="font-display text-lg text-olive-dark">Client Satisfaction Rate</p>
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
