import { motion } from "framer-motion";
import { useState } from "react";

const ACCESS_KEY = import.meta.env.VITE_WEB3FORMS_ACCESS_KEY as string | undefined;

export default function Contact() {
  const [status, setStatus] = useState<"idle" | "sending" | "sent" | "error">("idle");
  const [error, setError] = useState("");

  const onSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setError("");

    if (!ACCESS_KEY) {
      setError("Web3Forms is not configured yet. Add VITE_WEB3FORMS_ACCESS_KEY to your .env file.");
      setStatus("error");
      return;
    }

    const form = e.currentTarget;
    const formData = new FormData(form);

    setStatus("sending");
    try {
      const response = await fetch("https://api.web3forms.com/submit", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Accept: "application/json",
        },
        body: JSON.stringify({
          access_key: ACCESS_KEY,
          name: formData.get("name"),
          email: formData.get("email"),
          subject: formData.get("subject"),
          message: formData.get("message"),
        }),
      });

      const result = (await response.json()) as { success: boolean; message?: string };

      if (!response.ok || !result.success) {
        throw new Error(result.message || "Failed to send message.");
      }

      setStatus("sent");
      form.reset();
    } catch (err) {
      setError((err as Error).message || "Something went wrong.");
      setStatus("error");
    }
  };

  return (
    <section id="contact" className="bg-olive py-24">
      <div className="mx-auto max-w-3xl px-6">
        <motion.h2
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center font-display text-4xl text-cream md:text-5xl"
        >
          Contact Us
        </motion.h2>

        <motion.form
          onSubmit={onSubmit}
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="mt-10 grid gap-4 rounded-3xl bg-cream p-8 shadow-elegant md:p-10"
        >
          <div className="grid gap-4 md:grid-cols-2">
            <input
              name="name"
              required
              placeholder="Full Name"
              className="rounded-lg border border-olive/15 bg-white px-4 py-3 text-sm text-olive-dark outline-none transition focus:border-olive"
            />
            <input
              name="email"
              type="email"
              required
              placeholder="Email Address"
              className="rounded-lg border border-olive/15 bg-white px-4 py-3 text-sm text-olive-dark outline-none transition focus:border-olive"
            />
          </div>
          <input
            name="subject"
            placeholder="Subject"
            className="rounded-lg border border-olive/15 bg-white px-4 py-3 text-sm text-olive-dark outline-none transition focus:border-olive"
          />
          <textarea
            name="message"
            required
            rows={6}
            placeholder="How can we help?"
            className="rounded-lg border border-olive/15 bg-white px-4 py-3 text-sm text-olive-dark outline-none transition focus:border-olive"
          />
          <motion.button
            whileTap={{ scale: 0.97 }}
            whileHover={{ scale: 1.01 }}
            disabled={status === "sending"}
            type="submit"
            className="rounded-full bg-olive-dark py-3 text-sm font-medium text-cream transition hover:bg-olive disabled:opacity-60"
          >
            {status === "sending" ? "Sending..." : status === "sent" ? "Sent ✓" : "Submit"}
          </motion.button>
          {error && <p className="text-xs text-destructive">{error}</p>}
          {status === "sent" && <p className="text-xs text-olive">Thanks — we'll get back to you shortly.</p>}
        </motion.form>
      </div>
    </section>
  );
}
