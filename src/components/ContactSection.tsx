import { useState, type FormEvent } from 'react';
import { ArrowUpRight, Check, Copy, Github, Linkedin, Mail, Send } from 'lucide-react';
import { PORTFOLIO_DATA } from '../data/portfolio';
import { SectionHeader } from './SectionHeader';

type SubmitState = 'idle' | 'submitting' | 'sent' | 'error';

export function ContactSection() {
  const { contact, meta, socials } = PORTFOLIO_DATA;

  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [message, setMessage] = useState('');
  const [status, setStatus] = useState<SubmitState>('idle');
  const [feedback, setFeedback] = useState('');
  const [copied, setCopied] = useState(false);

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(socials.email);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      setCopied(false);
    }
  };

  const handleSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();

    const trimmedName = name.trim();
    const trimmedEmail = email.trim();
    const trimmedMessage = message.trim();

    if (!trimmedName || !trimmedEmail || !trimmedMessage) {
      setStatus('error');
      setFeedback('Please fill in your name, email address, and message.');
      return;
    }

    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(trimmedEmail)) {
      setStatus('error');
      setFeedback('Please enter a valid email address.');
      return;
    }

    if (meta.formEndpoint) {
      setStatus('submitting');
      try {
        const res = await fetch(meta.formEndpoint, {
          method: 'POST',
          headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
          body: JSON.stringify({
            name: trimmedName,
            email: trimmedEmail,
            message: trimmedMessage,
          }),
        });
        if (!res.ok) throw new Error('Request failed');
        setStatus('sent');
        setFeedback('Thank you — your message has been sent.');
        setName('');
        setEmail('');
        setMessage('');
      } catch {
        setStatus('error');
        setFeedback(
          `Could not submit via form endpoint. You can reach me directly at ${socials.email}.`
        );
      }
      return;
    }

    const subject = encodeURIComponent(`Portfolio Inquiry from ${trimmedName}`);
    const body = encodeURIComponent(
      `Name: ${trimmedName}\nEmail: ${trimmedEmail}\n\n${trimmedMessage}`
    );
    window.location.href = `mailto:${socials.email}?subject=${subject}&body=${body}`;

    setStatus('sent');
    setFeedback(
      `Your email draft is ready for ${socials.email}. If your mail client did not open, copy the email address on the left.`
    );
  };

  return (
    <section id="contact" className="py-20 sm:py-24">
      <div className="mx-auto max-w-container px-6 lg:px-8">
        <SectionHeader
          index="07"
          label="Contact"
          title={contact.heading}
          description={contact.subtext}
        />

        <div className="grid gap-10 lg:grid-cols-12">
          <div className="space-y-4 lg:col-span-5">
            <div className="spotlight-card rounded-xl border border-border p-6 shadow-card">
              <div className="font-mono text-xs uppercase tracking-[0.14em] text-muted">
                Direct Email
              </div>
              <a
                href={`mailto:${socials.email}`}
                className="mt-2.5 flex items-center gap-2 break-all text-base font-medium text-ink transition-colors hover:text-accent"
              >
                <Mail className="h-4 w-4 shrink-0 text-accent" />
                <span>{socials.email}</span>
              </a>
              <button
                type="button"
                onClick={handleCopyEmail}
                className="mt-4 inline-flex items-center gap-2 rounded border border-border bg-elevated px-3 py-1.5 font-mono text-xs text-charcoal transition-colors hover:border-accent"
              >
                {copied ? (
                  <>
                    <Check className="h-3.5 w-3.5 text-accent" />
                    <span>Email copied</span>
                  </>
                ) : (
                  <>
                    <Copy className="h-3.5 w-3.5" />
                    <span>Copy email address</span>
                  </>
                )}
              </button>
            </div>

            <div className="spotlight-card rounded-xl border border-border p-6 shadow-card">
              <div className="mb-4 font-mono text-xs uppercase tracking-[0.14em] text-muted">
                Profiles
              </div>
              <div className="space-y-3">
                <a
                  href={socials.linkedin}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center justify-between rounded-md border border-border bg-paper/70 px-4 py-3 text-sm font-medium text-ink transition-colors hover:border-accent/60"
                >
                  <span className="flex items-center gap-2.5">
                    <Linkedin className="h-4 w-4 text-accent" />
                    <span>LinkedIn</span>
                  </span>
                  <ArrowUpRight className="h-4 w-4 text-muted" />
                </a>

                <a
                  href={socials.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center justify-between rounded-md border border-border bg-paper/70 px-4 py-3 text-sm font-medium text-ink transition-colors hover:border-accent/60"
                >
                  <span className="flex items-center gap-2.5">
                    <Github className="h-4 w-4 text-accent" />
                    <span>GitHub</span>
                  </span>
                  <ArrowUpRight className="h-4 w-4 text-muted" />
                </a>
              </div>
            </div>
          </div>

          <div className="lg:col-span-7">
            <form
              onSubmit={handleSubmit}
              noValidate
              className="spotlight-card rounded-xl border border-border p-6 shadow-card sm:p-8"
            >
              <div className="grid gap-5 sm:grid-cols-2">
                <div>
                  <label
                    htmlFor="contact-name"
                    className="block font-mono text-xs uppercase tracking-wider text-charcoal"
                  >
                    Name
                  </label>
                  <input
                    id="contact-name"
                    name="name"
                    type="text"
                    required
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    placeholder="Your name"
                    className="mt-2 w-full rounded-md border border-border bg-paper px-3.5 py-2.5 text-sm text-ink placeholder:text-muted/70 focus:border-accent focus:outline-none"
                  />
                </div>

                <div>
                  <label
                    htmlFor="contact-email"
                    className="block font-mono text-xs uppercase tracking-wider text-charcoal"
                  >
                    Email
                  </label>
                  <input
                    id="contact-email"
                    name="email"
                    type="email"
                    required
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="you@example.com"
                    className="mt-2 w-full rounded-md border border-border bg-paper px-3.5 py-2.5 text-sm text-ink placeholder:text-muted/70 focus:border-accent focus:outline-none"
                  />
                </div>
              </div>

              <div className="mt-5">
                <label
                  htmlFor="contact-message"
                  className="block font-mono text-xs uppercase tracking-wider text-charcoal"
                >
                  Message
                </label>
                <textarea
                  id="contact-message"
                  name="message"
                  rows={5}
                  required
                  value={message}
                  onChange={(e) => setMessage(e.target.value)}
                  placeholder="Share what you're working on or how we can collaborate..."
                  className="mt-2 w-full resize-y rounded-md border border-border bg-paper px-3.5 py-2.5 text-sm text-ink placeholder:text-muted/70 focus:border-accent focus:outline-none"
                />
              </div>

              {feedback ? (
                <p
                  role="status"
                  className={`mt-4 rounded-md border px-3.5 py-2.5 text-xs ${
                    status === 'error'
                      ? 'border-red-500/40 bg-red-500/10 text-red-400'
                      : 'border-accent/40 bg-accent-soft text-ink'
                  }`}
                >
                  {feedback}
                </p>
              ) : null}

              <div className="mt-6 flex flex-wrap items-center justify-between gap-4">
                <span className="font-mono text-[11px] text-muted">
                  Direct &amp; spam-free · Replies via email
                </span>
                <button
                  type="submit"
                  disabled={status === 'submitting'}
                  className="inline-flex items-center gap-2 rounded-md bg-accent px-5 py-2.5 text-sm font-medium text-paper shadow-glow transition-opacity hover:opacity-90 disabled:opacity-60"
                >
                  <Send className="h-4 w-4" />
                  <span>{status === 'submitting' ? 'Sending...' : 'Send Message'}</span>
                </button>
              </div>
            </form>
          </div>
        </div>
      </div>
    </section>
  );
}
