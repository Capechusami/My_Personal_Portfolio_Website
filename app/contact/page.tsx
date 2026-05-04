"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { ArrowUpRight, Mail, MapPin, Phone, Check } from "lucide-react";
import PageHeader from "@/components/PageHeader";

export default function ContactPage() {
  const [form, setForm] = useState({ name: "", email: "", subject: "", message: "" });
  const [sent, setSent] = useState(false);
  const [loading, setLoading] = useState(false);

  function update<K extends keyof typeof form>(k: K, v: string) {
    setForm((f) => ({ ...f, [k]: v }));
  }

  async function onSubmit(e: React.FormEvent) {
    e.preventDefault();
    setLoading(true);
    // Simulated submission. Wire to your API/email service when ready.
    await new Promise((r) => setTimeout(r, 900));
    setLoading(false);
    setSent(true);
    setForm({ name: "", email: "", subject: "", message: "" });
    setTimeout(() => setSent(false), 4000);
  }

  return (
    <section className="max-w-[1320px] mx-auto pb-20">
      <PageHeader
        eyebrow="Contact"
        title={
          <>
            Let&apos;s build something{" "}
            <span className="highlight-pill">memorable</span>.
          </>
        }
        description="Have a project in mind, a question, or just want to say hi? Drop a message below."
      />

      <div className="mt-12 grid lg:grid-cols-[1fr_420px] gap-8">
        <motion.form
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          onSubmit={onSubmit}
          className="bg-panel border border-line rounded-2xl p-6 md:p-8 space-y-5"
        >
          <div className="grid sm:grid-cols-2 gap-5">
            <Field label="Your name" value={form.name} onChange={(v) => update("name", v)} required />
            <Field label="Email" type="email" value={form.email} onChange={(v) => update("email", v)} required />
          </div>
          <Field label="Subject" value={form.subject} onChange={(v) => update("subject", v)} />
          <div>
            <label className="text-xs uppercase tracking-wider text-muted">Message</label>
            <textarea
              required
              value={form.message}
              onChange={(e) => update("message", e.target.value)}
              rows={6}
              className="mt-2 w-full bg-bg border border-line rounded-xl p-4 text-sm focus:outline-none focus:border-accent transition-colors resize-none"
              placeholder="Tell me about your project, timeline, and budget…"
            />
          </div>

          <div className="flex items-center justify-between pt-2">
            <p className="text-xs text-muted">
              I usually reply within 24 hours.
            </p>
            <motion.button
              type="submit"
              disabled={loading}
              whileTap={{ scale: 0.97 }}
              className="group relative inline-flex items-center gap-2 bg-accent text-black font-medium pl-2 pr-5 py-2 rounded-full hover:shadow-glow disabled:opacity-60"
            >
              <span className="w-7 h-7 rounded-full bg-black text-accent flex items-center justify-center group-hover:rotate-45 transition-transform">
                {sent ? <Check size={15} /> : <ArrowUpRight size={15} />}
              </span>
              {loading ? "Sending…" : sent ? "Sent!" : "Send message"}
            </motion.button>
          </div>
        </motion.form>

        <motion.aside
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.1 }}
          className="space-y-4"
        >
          <InfoCard icon={Mail} title="Email" value="hello@isak.dev" href="mailto:hello@isak.dev" />
          <InfoCard icon={Phone} title="Phone" value="+1 (415) 555-0142" href="tel:+14155550142" />
          <InfoCard icon={MapPin} title="Location" value="Cupertino, CA" />

          <div className="bg-panel border border-line rounded-2xl p-6">
            <h4 className="font-display text-lg">Working hours</h4>
            <ul className="mt-3 text-sm space-y-1.5 text-muted">
              <li className="flex justify-between"><span>Mon — Fri</span><span className="text-white/90">9:00 — 18:00</span></li>
              <li className="flex justify-between"><span>Saturday</span><span className="text-white/90">10:00 — 14:00</span></li>
              <li className="flex justify-between"><span>Sunday</span><span className="text-accent">Closed</span></li>
            </ul>
          </div>
        </motion.aside>
      </div>
    </section>
  );
}

function Field({
  label,
  value,
  onChange,
  type = "text",
  required,
}: {
  label: string;
  value: string;
  onChange: (v: string) => void;
  type?: string;
  required?: boolean;
}) {
  return (
    <div>
      <label className="text-xs uppercase tracking-wider text-muted">{label}</label>
      <input
        type={type}
        required={required}
        value={value}
        onChange={(e) => onChange(e.target.value)}
        className="mt-2 w-full bg-bg border border-line rounded-xl px-4 py-3 text-sm focus:outline-none focus:border-accent transition-colors"
      />
    </div>
  );
}

function InfoCard({
  icon: Icon,
  title,
  value,
  href,
}: {
  icon: any;
  title: string;
  value: string;
  href?: string;
}) {
  const content = (
    <div className="flex items-center gap-4 bg-panel border border-line rounded-2xl p-5 hover:border-accent/60 transition-colors">
      <div className="w-11 h-11 rounded-xl bg-accent/10 border border-accent/20 flex items-center justify-center text-accent">
        <Icon size={18} />
      </div>
      <div>
        <div className="text-xs text-muted">{title}</div>
        <div className="font-medium">{value}</div>
      </div>
    </div>
  );
  return href ? <a href={href}>{content}</a> : content;
}
