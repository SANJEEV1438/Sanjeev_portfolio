import { FormEvent, useState } from 'react';
import { Send, CheckCircle2 } from 'lucide-react';
import { SITE_IDENTITY } from '../../data/socialLinks';

interface ContactFormProps {
  context: 'professional' | 'creative';
}

export function ContactForm({ context }: ContactFormProps) {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [subject, setSubject] = useState('');
  const [message, setMessage] = useState('');
  const [submitted, setSubmitted] = useState(false);

  const prefix = context === 'professional' ? '[Professional Inquiry]' : '[Creative Studio]';
  const encodedSubject = encodeURIComponent(`${prefix} ${subject || 'Portfolio Inquiry'}`);
  const encodedBody = encodeURIComponent(`Name: ${name}\nEmail: ${email}\n\n${message}`);
  const recipient = SITE_IDENTITY.contactRecipientEmail;
  const gmailComposeUrl = `https://mail.google.com/mail/?view=cm&fs=1&to=${encodeURIComponent(recipient)}&su=${encodedSubject}&body=${encodedBody}`;
  const mailtoUrl = `mailto:${recipient}?subject=${encodedSubject}&body=${encodedBody}`;

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    window.open(gmailComposeUrl, '_blank', 'noopener,noreferrer');
    setSubmitted(true);
  };

  return (
    <form
      onSubmit={handleSubmit}
      className="space-y-4 rounded-2xl border border-borderline bg-canvas p-6 sm:p-8"
    >
      <div className="grid gap-4 sm:grid-cols-2">
        <div>
          <label htmlFor={`${context}-name`} className="mb-1.5 block text-xs font-semibold uppercase tracking-wider text-muted">
            Name
          </label>
          <input
            id={`${context}-name`}
            type="text"
            required
            value={name}
            onChange={(e) => setName(e.target.value)}
            placeholder="Your name"
            className="w-full rounded-xl border border-borderline bg-warm/50 px-4 py-3 text-sm text-charcoal outline-none transition-colors focus:border-electric focus:bg-canvas"
          />
        </div>
        <div>
          <label htmlFor={`${context}-email`} className="mb-1.5 block text-xs font-semibold uppercase tracking-wider text-muted">
            Email
          </label>
          <input
            id={`${context}-email`}
            type="email"
            required
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            placeholder="you@example.com"
            className="w-full rounded-xl border border-borderline bg-warm/50 px-4 py-3 text-sm text-charcoal outline-none transition-colors focus:border-electric focus:bg-canvas"
          />
        </div>
      </div>

      <div>
        <label htmlFor={`${context}-subject`} className="mb-1.5 block text-xs font-semibold uppercase tracking-wider text-muted">
          {context === 'professional' ? 'Topic / Opportunity' : 'Project Type (Video, Thumbnail, Poster, Shoot)'}
        </label>
        <input
          id={`${context}-subject`}
          type="text"
          required
          value={subject}
          onChange={(e) => setSubject(e.target.value)}
          placeholder={
            context === 'professional'
              ? 'Software collaboration, internship, or inquiry'
              : 'YouTube thumbnail package, event aftermovie, poster design...'
          }
          className="w-full rounded-xl border border-borderline bg-warm/50 px-4 py-3 text-sm text-charcoal outline-none transition-colors focus:border-electric focus:bg-canvas"
        />
      </div>

      <div>
        <label htmlFor={`${context}-message`} className="mb-1.5 block text-xs font-semibold uppercase tracking-wider text-muted">
          Message
        </label>
        <textarea
          id={`${context}-message`}
          rows={4}
          required
          value={message}
          onChange={(e) => setMessage(e.target.value)}
          placeholder={
            context === 'professional'
              ? 'Share details about the role, project, or technical discussion...'
              : 'Tell me about your story, timeline, and visual goals...'
          }
          className="w-full resize-none rounded-xl border border-borderline bg-warm/50 px-4 py-3 text-sm text-charcoal outline-none transition-colors focus:border-electric focus:bg-canvas"
        />
      </div>

      <div className="flex flex-wrap items-center justify-between gap-4 pt-2">
        <button
          type="submit"
          className="inline-flex items-center gap-2 rounded-full bg-charcoal px-6 py-3 text-xs font-semibold uppercase tracking-wider text-canvas transition-all hover:bg-electric hover:text-white"
        >
          <span>Send Message</span>
          <Send className="h-3.5 w-3.5" />
        </button>

        {submitted && (
          <div className="flex flex-wrap items-center gap-3 text-xs font-medium text-electric">
            <p className="inline-flex items-center gap-1.5">
              <CheckCircle2 className="h-4 w-4" />
              <span>Redirected to Gmail compose ({recipient}).</span>
            </p>
            <a
              href={mailtoUrl}
              className="underline decoration-borderline underline-offset-4 hover:text-charcoal"
            >
              Use default mail app instead
            </a>
          </div>
        )}
      </div>
    </form>
  );
}
