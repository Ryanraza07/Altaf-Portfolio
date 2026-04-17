"use client";

import { BriefcaseBusiness, FolderGit2, Mail, MapPin, Phone, Send } from "lucide-react";
import { useState } from "react";

import { contactDetails } from "@/data/portfolio";

import { SectionShell } from "./section-shell";

type ContactFormState = {
  name: string;
  email: string;
  subject: string;
  message: string;
};

const initialFormState: ContactFormState = {
  name: "",
  email: "",
  subject: "",
  message: "",
};

const contactCards = [
  {
    label: "Email",
    value: contactDetails.email,
    href: `mailto:${contactDetails.email}`,
    icon: Mail,
  },
  {
    label: "Phone",
    value: contactDetails.phone,
    href: contactDetails.phoneHref,
    icon: Phone,
  },
  {
    label: "GitHub",
    value: "github.com/Ryanraza07",
    href: contactDetails.github,
    icon: FolderGit2,
  },
  {
    label: "LinkedIn",
    value: "linkedin.com/in/altaf-raza-b9460a309",
    href: contactDetails.linkedin,
    icon: BriefcaseBusiness,
  },
];

export function ContactSection() {
  const [form, setForm] = useState(initialFormState);

  const handleChange = (
    event: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>,
  ) => {
    const { name, value } = event.target;
    setForm((current) => ({ ...current, [name]: value }));
  };

  const handleSubmit = (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();

    const subject =
      form.subject.trim() || `Portfolio inquiry from ${form.name.trim() || "a visitor"}`;
    const body = [
      `Name: ${form.name.trim() || "Not provided"}`,
      `Email: ${form.email.trim() || "Not provided"}`,
      "",
      form.message.trim(),
    ].join("\n");

    window.location.href = `mailto:${contactDetails.email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
  };

  return (
    <SectionShell
      id="contact"
      eyebrow="Contact"
      title="Let’s build something useful and memorable."
      description="The form below is frontend-only and opens your email client. If you’d rather skip the form, the direct links are here too."
    >
      <div className="grid gap-6 lg:grid-cols-[0.9fr_1.1fr]">
        <div className="space-y-4">
          {contactCards.map((item) => {
            const Icon = item.icon;

            return (
              <a
                key={item.label}
                href={item.href}
                target={item.label === "Email" || item.label === "Phone" ? undefined : "_blank"}
                rel={item.label === "Email" || item.label === "Phone" ? undefined : "noopener noreferrer"}
                className="panel-soft flex items-center gap-4 rounded-[24px] p-5 transition-transform duration-300 hover:-translate-y-1"
              >
                <div className="flex h-12 w-12 items-center justify-center rounded-2xl border border-white/10 bg-white/5">
                  <Icon className="h-5 w-5 text-[#78f9d1]" />
                </div>
                <div>
                  <p className="font-mono text-[11px] uppercase tracking-[0.35em] text-[var(--muted)]">
                    {item.label}
                  </p>
                  <p className="mt-2 text-sm text-[var(--foreground)] sm:text-base">
                    {item.value}
                  </p>
                </div>
              </a>
            );
          })}

          <div className="rounded-[26px] border border-white/10 bg-[linear-gradient(145deg,rgba(120,249,209,0.12),rgba(138,180,255,0.05))] p-6">
            <div className="flex items-start gap-3">
              <MapPin className="mt-1 h-5 w-5 text-[#8ab4ff]" />
              <div>
                <p className="text-base font-medium text-[var(--foreground)]">
                  Based in {contactDetails.location}
                </p>
                <p className="mt-2 text-sm leading-7 text-[var(--muted)]">
                  Interested in full stack roles, internship opportunities, and projects where realtime or AI features can create a better user experience.
                </p>
              </div>
            </div>
          </div>
        </div>

        <form onSubmit={handleSubmit} className="panel-soft rounded-[28px] p-6 sm:p-7">
          <div className="grid gap-4 sm:grid-cols-2">
            <label className="space-y-2">
              <span className="text-sm text-[var(--foreground)]">Name</span>
              <input
                type="text"
                name="name"
                value={form.name}
                onChange={handleChange}
                className="input-shell"
                placeholder="Your name"
                aria-label="Your name"
              />
            </label>

            <label className="space-y-2">
              <span className="text-sm text-[var(--foreground)]">Email</span>
              <input
                type="email"
                name="email"
                value={form.email}
                onChange={handleChange}
                className="input-shell"
                placeholder="your@email.com"
                aria-label="Your email"
                required
              />
            </label>
          </div>

          <label className="mt-4 block space-y-2">
            <span className="text-sm text-[var(--foreground)]">Subject</span>
            <input
              type="text"
              name="subject"
              value={form.subject}
              onChange={handleChange}
              className="input-shell"
              placeholder="What would you like to discuss?"
              aria-label="Email subject"
            />
          </label>

          <label className="mt-4 block space-y-2">
            <span className="text-sm text-[var(--foreground)]">Message</span>
            <textarea
              name="message"
              value={form.message}
              onChange={handleChange}
              className="input-shell min-h-36 resize-none"
              placeholder="Tell me about the role, project, or idea."
              aria-label="Message"
              required
            />
          </label>

          <div className="mt-6 flex flex-wrap items-center justify-between gap-4">
            <p className="text-sm leading-7 text-[var(--muted)]">
              Frontend-only form. Submitting opens your default email client.
            </p>
            <button type="submit" className="button-primary">
              Send Message
              <Send className="h-4 w-4" />
            </button>
          </div>
        </form>
      </div>
    </SectionShell>
  );
}
