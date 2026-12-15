"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { ArrowUpRight, Mail, MapPin, Phone, Check, Linkedin, Github, Send } from "lucide-react";
import PageHeader from "@/components/PageHeader";

export default function ContactPage() {
  const [form, setForm] = useState({ name: "", email: "", subject: "", message: "" });
  const [sent, setSent] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  function update<K extends keyof typeof form>(k: K, v: string) {
    setForm((f) => ({ ...f, [k]: v }));
  }

  async function onSubmit(e: React.FormEvent) {
    e.preventDefault();
    setLoading(true);
    setError(null);

    const accessKey = process.env.NEXT_PUBLIC_WEB3FORMS_KEY;
    if (!accessKey) {
      setLoading(false);
      setError("Email service is not configured yet. Please email me directly at sami.bachiti@gmail.com.");
      return;
    }

    try {
      const res = await fetch("https://api.web3forms.com/submit", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Accept: "application/json",
        },
        body: JSON.stringify({
          access_key: accessKey,
          name: form.name,
          email: form.email,
          subject: form.subject || `New message from ${form.name}`,
          message: form.message,
          from_name: "Portfolio Contact Form",
          replyto: form.email,
        }),
      });
      const data = await res.json();
      if (data.success) {
        setSent(true);
        setForm({ name: "", email: "", subject: "", message: "" });
        setTimeout(() => setSent(false), 5000);
      } else {
        setError(data.message || "Something went wrong. Please try again.");
      }
    } catch {
      setError("Network error. Please check your connection and try again.");
    } finally {
      setLoading(false);
    }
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

      <div className="mt-12 grid lg:grid-cols-[1fr_420px] gap-8 items-stretch">
        <motion.form
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          onSubmit={onSubmit}
          className="spotlight bg-panel border border-line rounded-2xl p-6 md:p-8 flex flex-col gap-5 h-full"
        >
          <div className="grid sm:grid-cols-2 gap-5">
            <Field label="Your name" value={form.name} onChange={(v) => update("name", v)} required />
            <Field label="Email" type="email" value={form.email} onChange={(v) => update("email", v)} required />
          </div>
          <Field label="Subject" value={form.subject} onChange={(v) => update("subject", v)} />
          <div className="flex flex-col flex-1 min-h-[180px]">
            <label className="text-xs uppercase tracking-wider text-muted">Message</label>
            <textarea
              required
              value={form.message}
              onChange={(e) => update("message", e.target.value)}
              className="mt-2 w-full flex-1 bg-bg border border-line rounded-xl p-4 text-sm focus:outline-none focus:border-accent transition-colors resize-none"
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

          {error && (
            <p className="text-sm text-red-400 bg-red-500/10 border border-red-500/30 rounded-xl px-4 py-3">
              {error}
            </p>
          )}
          {sent && (
            <p className="text-sm text-accent bg-accent/10 border border-accent/30 rounded-xl px-4 py-3">
              Thanks! Your message was sent — I&apos;ll reply within 24 hours.
            </p>
          )}
        </motion.form>

        <motion.aside
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.1 }}
          className="flex flex-col gap-4"
        >
          <InfoCard
            icon={Mail}
            title="Email"
            value="sami.bachiti@gmail.com"
            href="mailto:sami.bachiti@gmail.com"
          />
          <InfoCard
            icon={Phone}
            title="Phone"
            value="(+251) 926 836 442"
            href="tel:+251926836442"
          />
          <InfoCard
            icon={MapPin}
            title="Location"
            value="Addis Ababa, Ethiopia"
          />

          <div className="spotlight bg-panel border border-line rounded-2xl p-6 flex-1">
            <h4 className="font-display text-lg">Connect with me</h4>
            <p className="mt-2 text-sm text-muted leading-relaxed">
              Prefer a different channel? Reach out anywhere — I usually reply
              within a day.
            </p>
            <div className="mt-5 grid grid-cols-3 gap-3">
              <SocialPill icon={Linkedin} label="LinkedIn" href="https://www.linkedin.com/in/samuel-tesfachew-29ba62288/" />
              <SocialPill icon={Github} label="GitHub" href="https://github.com/Capechusami" />
              <SocialPill icon={Send} label="Telegram" href="https://t.me/Capechusami" />
            </div>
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
    <div className="spotlight flex items-center gap-4 bg-panel border border-line rounded-2xl p-5 hover:border-accent/60 transition-colors">
      <div className="w-11 h-11 rounded-xl bg-accent/10 border border-accent/20 flex items-center justify-center text-accent">
        <Icon size={18} />
      </div>
      <div className="min-w-0">
        <div className="text-xs text-muted">{title}</div>
        <div className="font-medium truncate">{value}</div>
      </div>
    </div>
  );
  return href ? <a href={href}>{content}</a> : content;
}

function SocialPill({
  icon: Icon,
  label,
  href,
}: {
  icon: any;
  label: string;
  href: string;
}) {
  return (
    <a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      className="group flex flex-col items-center gap-1.5 py-3 rounded-xl border border-line bg-bg hover:border-accent hover:text-accent transition-colors"
    >
      <Icon size={16} className="text-accent" />
      <span className="text-[11px] text-muted group-hover:text-accent transition-colors">{label}</span>
    </a>
  );
}
