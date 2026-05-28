import { Shield } from "lucide-react";

const Social = ({ d }: { d: string }) => (
  <svg viewBox="0 0 24 24" fill="currentColor" className="h-4 w-4"><path d={d} /></svg>
);
const ICONS = {
  fb: "M22 12a10 10 0 1 0-11.6 9.9v-7H7.9V12h2.5V9.8c0-2.5 1.5-3.9 3.8-3.9 1.1 0 2.2.2 2.2.2v2.5h-1.3c-1.2 0-1.6.8-1.6 1.6V12h2.8l-.5 2.9h-2.4v7A10 10 0 0 0 22 12z",
  ig: "M12 2.2c3.2 0 3.6 0 4.8.1 1.2.1 1.8.3 2.2.4.6.2 1 .5 1.4.9.4.4.7.8.9 1.4.2.4.4 1 .4 2.2.1 1.2.1 1.6.1 4.8s0 3.6-.1 4.8c-.1 1.2-.3 1.8-.4 2.2-.2.6-.5 1-.9 1.4-.4.4-.8.7-1.4.9-.4.2-1 .4-2.2.4-1.2.1-1.6.1-4.8.1s-3.6 0-4.8-.1c-1.2-.1-1.8-.3-2.2-.4-.6-.2-1-.5-1.4-.9-.4-.4-.7-.8-.9-1.4-.2-.4-.4-1-.4-2.2C2.2 15.6 2.2 15.2 2.2 12s0-3.6.1-4.8c.1-1.2.3-1.8.4-2.2.2-.6.5-1 .9-1.4.4-.4.8-.7 1.4-.9.4-.2 1-.4 2.2-.4C8.4 2.2 8.8 2.2 12 2.2zm0 3.2a6.6 6.6 0 1 0 0 13.2 6.6 6.6 0 0 0 0-13.2zm0 10.9a4.3 4.3 0 1 1 0-8.6 4.3 4.3 0 0 1 0 8.6zm6.8-11.1a1.5 1.5 0 1 1-3 0 1.5 1.5 0 0 1 3 0z",
  li: "M19 3H5a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2V5a2 2 0 0 0-2-2zM8.3 18.3H5.7V9.8h2.6v8.5zM7 8.6a1.5 1.5 0 1 1 0-3 1.5 1.5 0 0 1 0 3zm11.3 9.7h-2.6v-4.1c0-1 0-2.2-1.4-2.2s-1.6 1.1-1.6 2.2v4.2H10V9.8h2.5v1.2c.4-.7 1.2-1.4 2.5-1.4 2.7 0 3.2 1.8 3.2 4.1v4.6z",
  tw: "M22 5.8c-.7.3-1.5.6-2.4.7.9-.5 1.5-1.3 1.8-2.3-.8.5-1.7.8-2.6 1A4.1 4.1 0 0 0 11.8 9c0 .3 0 .6.1.9-3.4-.2-6.4-1.8-8.5-4.3-.4.6-.6 1.3-.6 2.1 0 1.4.7 2.7 1.8 3.4-.7 0-1.3-.2-1.9-.5v.1c0 2 1.4 3.7 3.3 4.1-.3.1-.7.1-1.1.1-.3 0-.5 0-.8-.1.5 1.7 2.1 2.9 4 2.9A8.3 8.3 0 0 1 2 19.6 11.7 11.7 0 0 0 8.3 21.4c7.5 0 11.7-6.3 11.7-11.7v-.5c.8-.6 1.5-1.3 2-2.1z",
};

export default function Footer() {
  return (
    <footer className="bg-olive-dark text-cream">
      <div className="border-b border-cream/10 py-8 text-center">
        <div className="mx-auto flex max-w-5xl flex-col items-center gap-2 px-6">
          <div className="flex items-center gap-2">
            <Shield className="h-5 w-5" />
            <span className="font-display text-xl">Engaging Security</span>
          </div>
          <p className="font-display text-sm italic text-cream/70">Relax. You Are Secure.</p>
        </div>
      </div>
      <div className="mx-auto grid max-w-6xl gap-10 px-6 py-12 md:grid-cols-3">
        <div>
          <h4 className="font-display text-base">About</h4>
          <p className="mt-3 text-xs leading-relaxed text-cream/65">
            Trusted security partner protecting businesses, properties and events with vetted,
            highly-trained officers. Licensed and insured in every market we serve.
          </p>
        </div>
        <div>
          <h4 className="font-display text-base">Quick Links</h4>
          <ul className="mt-3 space-y-2 text-xs text-cream/70">
            <li><a href="#home" className="hover:text-cream">Home</a></li>
            <li><a href="#services" className="hover:text-cream">Services</a></li>
            <li><a href="#about" className="hover:text-cream">About</a></li>
            <li><a href="#faq" className="hover:text-cream">FAQ</a></li>
            <li><a href="#contact" className="hover:text-cream">Contact</a></li>
          </ul>
        </div>
        <div>
          <h4 className="font-display text-base">Contact</h4>
          <p className="mt-3 text-xs leading-relaxed text-cream/70">
            hello@engagingsecurity.com<br />
            (123) 456-7890<br />
            24/7 dispatch available
          </p>
          <div className="mt-4 flex gap-3">
            {[ICONS.fb, ICONS.ig, ICONS.li, ICONS.tw].map((d, i) => (
              <a key={i} href="#" aria-label="social" className="rounded-full border border-cream/20 p-2 transition hover:bg-cream hover:text-olive-dark">
                <Social d={d} />
              </a>
            ))}
          </div>
        </div>
      </div>
      <div className="border-t border-cream/10 py-4 text-center text-[11px] text-cream/50">
        © {new Date().getFullYear()} Engaging Security. All rights reserved.
      </div>
    </footer>
  );
}
