import { motion } from "framer-motion";
import areaImg from "@/assets/area-service.jpg";
import shortImg from "@/assets/short-term.jpg";
import commitImg from "@/assets/commitment.jpg";
import standardsImg from "@/assets/standards.jpg";
import commImg from "@/assets/communication.jpg";

const blocks = [
  {
    img: areaImg,
    title: "Area Under Service",
    desc: "We serve businesses, properties, and events across major metropolitan areas, with rapid deployment, local knowledge, and a network of vetted officers ready when you need them.",
    reverse: false,
  },
  {
    img: shortImg,
    title: "Short-Term Site Security Solutions",
    desc: "Need security in a hurry? Our short-term packages cover sudden vacancies, emergency boards, construction halts, and pop-up venues — fully staffed and monitored within hours.",
    reverse: true,
  },
  {
    img: commitImg,
    title: "Unwavering Commitment To Safety",
    desc: "Every officer trains continuously on de-escalation, emergency response, and customer service. Your protection isn't a checkbox — it's our craft.",
    reverse: false,
  },
  {
    img: standardsImg,
    title: "Uncompromising Security Standards",
    desc: "From background-checked staff to documented patrol logs and real-time reporting, we hold ourselves to standards higher than the industry expects.",
    reverse: true,
  },
  {
    img: commImg,
    title: "Uninterrupted Communication",
    desc: "Officers stay connected through encrypted radio, dispatch, and 24/7 supervisor support — so coordination never breaks, even in the most critical moments.",
    reverse: false,
  },
];

export default function FeatureSplits() {
  return (
    <section id="about" className="bg-cream pb-20">
      <div className="mx-auto max-w-6xl space-y-10 px-6">
        {blocks.map((b, i) => (
          <motion.div
            key={b.title}
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.6 }}
            className={`grid overflow-hidden rounded-3xl shadow-card md:grid-cols-2 ${b.reverse ? "md:[&>*:first-child]:order-2" : ""}`}
          >
            <div className="relative h-64 overflow-hidden md:h-auto">
              <motion.img
                src={b.img}
                alt={b.title}
                loading="lazy"
                whileHover={{ scale: 1.08 }}
                transition={{ duration: 0.7 }}
                className="h-full w-full object-cover"
              />
            </div>
            <div className="flex flex-col justify-center bg-card-gradient p-10 text-cream md:p-14">
              <motion.h3
                initial={{ opacity: 0, x: b.reverse ? -20 : 20 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ delay: 0.2 }}
                className="font-display text-3xl md:text-4xl"
              >
                {b.title}
              </motion.h3>
              <p className="mt-4 text-sm leading-relaxed text-cream/85">{b.desc}</p>
            </div>
          </motion.div>
        ))}
      </div>
    </section>
  );
}
