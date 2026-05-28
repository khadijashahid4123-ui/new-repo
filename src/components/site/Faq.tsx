import { motion, AnimatePresence } from "framer-motion";
import { ChevronDown } from "lucide-react";
import { useState } from "react";

const faqs = [
  { q: "What services do you provide?", a: "We provide concierge, event, construction, concert, site, and fire-watch security across commercial, residential, and event environments — staffed by licensed, insured officers." },
  { q: "Are your guards licensed and trained?", a: "Yes. Every officer is fully licensed in their jurisdiction and undergoes continuous training in de-escalation, emergency response, and first aid." },
  { q: "How quickly can I book security?", a: "For most requests we can deploy a vetted officer within 24 hours. Emergency short-term coverage can often be staffed the same day." },
  { q: "What areas do you cover?", a: "We cover all major metropolitan service zones and surrounding suburbs. Contact us with your address and we'll confirm availability." },
  { q: "Do you offer armed officers?", a: "Yes, armed and unarmed options are available depending on your risk profile, local regulations, and your preferences." },
  { q: "Can I get a custom quote?", a: "Absolutely. Tell us about your site, event, or coverage window through the contact form and we'll send a tailored proposal." },
  { q: "Do you provide reports?", a: "Every patrol generates a digital log with timestamps, photos, and incident notes — accessible to clients in real time." },
];

export default function Faq() {
  const [open, setOpen] = useState<number | null>(0);
  return (
    <section id="faq" className="bg-cream py-24">
      <div className="mx-auto max-w-3xl px-6">
        <motion.h2
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center font-display text-4xl text-olive-dark md:text-5xl"
        >
          Frequently Asked Questions
        </motion.h2>

        <div className="mt-12 space-y-3">
          {faqs.map((f, i) => (
            <motion.div
              key={f.q}
              initial={{ opacity: 0, y: 10 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.05 }}
              className="overflow-hidden rounded-xl border border-olive/15 bg-white shadow-sm"
            >
              <button
                onClick={() => setOpen(open === i ? null : i)}
                className="flex w-full items-center justify-between px-5 py-4 text-left"
              >
                <span className="text-sm font-medium text-olive-dark">{f.q}</span>
                <motion.div animate={{ rotate: open === i ? 180 : 0 }}>
                  <ChevronDown className="h-5 w-5 text-olive" />
                </motion.div>
              </button>
              <AnimatePresence initial={false}>
                {open === i && (
                  <motion.div
                    initial={{ height: 0, opacity: 0 }}
                    animate={{ height: "auto", opacity: 1 }}
                    exit={{ height: 0, opacity: 0 }}
                    transition={{ duration: 0.3 }}
                  >
                    <p className="px-5 pb-5 text-sm leading-relaxed text-olive-dark/75">{f.a}</p>
                  </motion.div>
                )}
              </AnimatePresence>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
