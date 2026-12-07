import { useState } from 'react';
import { Mail, Phone, Linkedin, Github, Send, CheckCircle2 } from 'lucide-react';
import Reveal from './Reveal.jsx';
import SectionHeading from './SectionHeading.jsx';
import { profile } from '../data/portfolio.js';

const contactCards = [
  { label: 'Email', value: profile.email, href: `mailto:${profile.email}`, icon: Mail },
  { label: 'Phone', value: profile.phone, href: `tel:${profile.phone.replace(/\s/g, '')}`, icon: Phone },
  { label: 'LinkedIn', value: 'rahul-k-333', href: profile.linkedin, icon: Linkedin },
  { label: 'GitHub', value: 'Rahul-k-333', href: profile.github, icon: Github },
];

export default function Contact() {
  const [form, setForm] = useState({ name: '', email: '', subject: '', message: '' });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitted, setSubmitted] = useState(false);

  const handleChange = (e) =>
    setForm((prev) => ({ ...prev, [e.target.name]: e.target.value }));

  const handleSubmit = async (e) => {
    e.preventDefault();
    setIsSubmitting(true);

    // Replace "YOUR_ACCESS_KEY_HERE" with the key you get from web3forms.com
    const formData = new FormData();
    formData.append("access_key", "d1016eda-aed8-4084-abf5-a48d0fe661d4");
    formData.append("name", form.name);
    formData.append("email", form.email);
    formData.append("subject", form.subject);
    formData.append("message", form.message);

    try {
      const response = await fetch("https://api.web3forms.com/submit", {
        method: "POST",
        body: formData
      });
      const data = await response.json();

      if (data.success) {
        setSubmitted(true);
        setForm({ name: '', email: '', subject: '', message: '' }); // clear form
        // Hide success message after 5 seconds
        setTimeout(() => setSubmitted(false), 5000); 
      } else {
        alert("Something went wrong. Please try again.");
      }
    } catch (error) {
      alert("Error sending message. Please check your connection.");
    } finally {
      setIsSubmitting(false);
    }
  };

  const inputClass =
    'w-full rounded-xl border border-white/10 bg-white/[0.04] px-4 py-3 text-sm text-slate-200 placeholder:text-slate-500 transition focus:border-violet-400/50 focus:outline-none focus:ring-2 focus:ring-violet-500/20';

  return (
    <section id="contact" className="section">
      <div className="container-x">
        <SectionHeading
          eyebrow="Contact"
          title="Let's Build Something Great Together."
          description="I'm always interested in connecting with people, exploring opportunities, and building impactful technology solutions."
        />

        <div className="grid gap-10 lg:grid-cols-[0.85fr_1.15fr] lg:gap-14">
          {/* Info */}
          <Reveal>
            <div className="space-y-3">
              {contactCards.map((card) => {
                const Icon = card.icon;
                return (
                  <a
                    key={card.label}
                    href={card.href}
                    target={card.href.startsWith('http') ? '_blank' : undefined}
                    rel={card.href.startsWith('http') ? 'noopener noreferrer' : undefined}
                    className="glass group flex items-center gap-4 rounded-2xl p-4 transition-all duration-300 hover:-translate-y-0.5 hover:border-violet-400/25"
                  >
                    <span className="grid h-10 w-10 shrink-0 place-items-center rounded-xl border border-white/10 bg-white/5 text-violet-300 transition group-hover:text-white">
                      <Icon size={17} />
                    </span>
                    <span className="min-w-0">
                      <span className="block text-[11px] font-medium uppercase tracking-wider text-slate-500">
                        {card.label}
                      </span>
                      <span className="block truncate text-sm font-medium text-slate-200">
                        {card.value}
                      </span>
                    </span>
                  </a>
                );
              })}
            </div>
          </Reveal>

          {/* Form */}
          <Reveal delay={0.12}>
            <form onSubmit={handleSubmit} className="glass rounded-2xl p-6 sm:p-8">
              <div className="grid gap-4 sm:grid-cols-2">
                <div>
                  <label htmlFor="name" className="mb-1.5 block text-xs font-medium text-slate-400">
                    Name
                  </label>
                  <input
                    id="name"
                    name="name"
                    type="text"
                    required
                    value={form.name}
                    onChange={handleChange}
                    placeholder="Your name"
                    className={inputClass}
                  />
                </div>
                <div>
                  <label htmlFor="email" className="mb-1.5 block text-xs font-medium text-slate-400">
                    Email
                  </label>
                  <input
                    id="email"
                    name="email"
                    type="email"
                    required
                    value={form.email}
                    onChange={handleChange}
                    placeholder="you@example.com"
                    className={inputClass}
                  />
                </div>
              </div>

              <div className="mt-4">
                <label htmlFor="subject" className="mb-1.5 block text-xs font-medium text-slate-400">
                  Subject
                </label>
                <input
                  id="subject"
                  name="subject"
                  type="text"
                  required
                  value={form.subject}
                  onChange={handleChange}
                  placeholder="What would you like to talk about?"
                  className={inputClass}
                />
              </div>

              <div className="mt-4">
                <label htmlFor="message" className="mb-1.5 block text-xs font-medium text-slate-400">
                  Message
                </label>
                <textarea
                  id="message"
                  name="message"
                  rows={5}
                  required
                  value={form.message}
                  onChange={handleChange}
                  placeholder="Tell me about the opportunity or idea…"
                  className={`${inputClass} resize-none`}
                />
              </div>

              <button 
                type="submit" 
                disabled={isSubmitting}
                className="btn-primary mt-6 w-full sm:w-auto disabled:opacity-70 disabled:cursor-not-allowed"
              >
                {isSubmitting ? 'Sending...' : <><Send size={16} /> Send Message</>}
              </button>

              {submitted && (
                <p className="mt-4 flex items-center gap-2 text-xs font-medium text-emerald-300">
                  <CheckCircle2 size={14} />
                  Message sent successfully! I'll get back to you soon.
                </p>
              )}
            </form>
          </Reveal>
        </div>
      </div>
    </section>
  );
}