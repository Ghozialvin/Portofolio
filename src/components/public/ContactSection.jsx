import React, { useState } from "react";
import { Mail, MapPin, CalendarCheck, Send, Loader2, CheckCircle2 } from "lucide-react";
import { submitContactMessage } from "@/services/contentService";
import { useToast } from "@/components/common/Toast";
import { Container } from "./SectionHeading";
import SocialIcons from "./SocialIcons";
import { LOCATION } from "./helpers";

// Same shape as before: the object is inserted as-is into contact_messages.
const emptyForm = { name: "", email: "", location: "", budget: "", subject: "", message: "" };

const ContactSection = ({ profile }) => {
  const { email = "ghozialvin374@gmail.com", is_available_for_hire = true } = profile || {};
  const { addToast } = useToast();

  const [formData, setFormData] = useState(emptyForm);
  const [submitting, setSubmitting] = useState(false);
  const [sent, setSent] = useState(false);

  const update = (key) => (e) => setFormData({ ...formData, [key]: e.target.value });

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!formData.name.trim() || !formData.email.trim() || !formData.message.trim()) {
      addToast("Please fill in your name, email, and message.", "error");
      return;
    }
    try {
      setSubmitting(true);
      await submitContactMessage(formData);
      setSent(true);
      addToast("Message sent. Thank you for reaching out!", "success");
      setFormData(emptyForm);
    } catch (err) {
      console.error(err);
      addToast("Failed to send the message. Please try again.", "error");
    } finally {
      setSubmitting(false);
    }
  };

  const labelClass = "mb-2 block text-sm font-medium text-slate-700 dark:text-slate-300";
  const inputClass =
    "w-full rounded-lg border px-4 py-3 text-sm transition-colors focus:outline-none focus:ring-2 focus:ring-violet-500/20 focus:border-violet-500 border-slate-300 bg-white text-slate-900 placeholder:text-slate-400 dark:border-white/10 dark:bg-slate-800/50 dark:text-white dark:placeholder:text-slate-500";

  const details = [
    { icon: Mail, content: <a href={`mailto:${email}`} className="hover:text-violet-500 transition-colors">{email}</a> },
    { icon: MapPin, content: LOCATION },
    is_available_for_hire && { icon: CalendarCheck, content: "Open to freelance & full-time opportunities" },
  ].filter(Boolean);

  return (
    <section id="contact" className="py-16 sm:py-24">
      <Container>
        <div className="surface relative overflow-hidden rounded-3xl p-6 sm:p-10 lg:p-12">
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -left-24 -top-24 h-72 w-72 rounded-full bg-violet-600/10 blur-3xl"
          />

          <div className="relative grid grid-cols-1 lg:grid-cols-2 gap-12">
            {/* Info */}
            <div>
              <h2 className="text-3xl sm:text-4xl font-bold tracking-tight text-slate-900 dark:text-white">
                Have a project in mind?
                <br />
                <span className="text-violet-600 dark:text-violet-400">Let's discuss</span> together.
              </h2>
              <p className="mt-5 max-w-md text-base leading-relaxed text-slate-600 dark:text-slate-400">
                Looking for a data scientist or analyst to collaborate on machine learning, analytics, or
                BI dashboards? Reach out and let's build something useful together.
              </p>

              <ul className="mt-8 space-y-4">
                {details.map(({ icon, content }, i) => {
                  const Icon = icon;
                  return (
                  <li key={i} className="flex items-center gap-3 text-sm sm:text-base text-slate-700 dark:text-slate-200">
                    <Icon className="h-5 w-5 shrink-0 text-violet-500 dark:text-violet-400" />
                    <span className="min-w-0 break-words">{content}</span>
                  </li>
                  );
                })}
              </ul>

              <SocialIcons profile={profile} className="mt-8" />
            </div>

            {/* Form */}
            <div>
              {sent ? (
                <div className="flex h-full flex-col items-center justify-center py-10 text-center">
                  <CheckCircle2 className="h-12 w-12 text-emerald-500" />
                  <h3 className="mt-4 text-xl font-bold text-slate-900 dark:text-white">Message sent!</h3>
                  <p className="mt-2 max-w-sm text-sm text-slate-600 dark:text-slate-400">
                    Thank you for getting in touch. I'll reply to your email as soon as I can.
                  </p>
                  <button
                    type="button"
                    onClick={() => setSent(false)}
                    className="mt-6 rounded-xl border border-slate-300 px-5 py-2.5 text-sm font-semibold text-slate-700 hover:border-violet-400 dark:border-white/10 dark:text-slate-200"
                  >
                    Send another message
                  </button>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-5">
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                    <div>
                      <label htmlFor="c-name" className={labelClass}>Full Name</label>
                      <input id="c-name" type="text" required autoComplete="name" value={formData.name} onChange={update("name")} placeholder="e.g., John Doe" className={inputClass} />
                    </div>
                    <div>
                      <label htmlFor="c-email" className={labelClass}>Email Address</label>
                      <input id="c-email" type="email" required autoComplete="email" value={formData.email} onChange={update("email")} placeholder="e.g., john@example.com" className={inputClass} />
                    </div>
                  </div>
                  <div>
                    <label htmlFor="c-subject" className={labelClass}>Subject</label>
                    <input id="c-subject" type="text" value={formData.subject} onChange={update("subject")} placeholder="Project Inquiry / Collaboration" className={inputClass} />
                  </div>
                  <div>
                    <label htmlFor="c-message" className={labelClass}>Message</label>
                    <textarea id="c-message" rows={5} required value={formData.message} onChange={update("message")} placeholder="Describe your project or inquiry..." className={`${inputClass} resize-none`} />
                  </div>
                  <button
                    type="submit"
                    disabled={submitting}
                    className="inline-flex h-12 w-full items-center justify-center gap-2 rounded-xl bg-violet-600 text-sm font-semibold text-white shadow-lg shadow-violet-600/30 transition-colors hover:bg-violet-500 disabled:opacity-60"
                  >
                    {submitting ? <Loader2 className="h-4 w-4 animate-spin" /> : <Send className="h-4 w-4" />}
                    {submitting ? "Sending..." : "Send Message"}
                  </button>
                </form>
              )}
            </div>
          </div>
        </div>
      </Container>
    </section>
  );
};

export default ContactSection;
