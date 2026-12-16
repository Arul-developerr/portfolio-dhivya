import { useState } from 'react';
import { useForm } from 'react-hook-form';
import { z } from 'zod';
import { zodResolver } from '@hookform/resolvers/zod';
import {
  AlertCircle,
  ArrowUpRight,
  CheckCircle2,
  Copy,
  Github,
  Linkedin,
  Mail,
  MapPin,
  Send,
} from 'lucide-react';
import { PROFILE } from '../data/profile';
import { useDocumentMeta } from '../hooks/useDocumentMeta';
import { ButtonLink } from '../components/ui/ButtonLink';
import { ToastBanner } from '../components/ui/ToastBanner';

const contactSchema = z.object({
  name: z.string().trim().min(2, 'Please enter your name (at least 2 characters).'),
  email: z.string().trim().email('Please enter a valid email address.'),
  subject: z.string().trim().min(3, 'Please specify a topic or opportunity.'),
  message: z.string().trim().min(10, 'Please share a brief message (at least 10 characters).'),
});

type ContactFormData = z.infer<typeof contactSchema>;

export function ContactPage() {
  useDocumentMeta({
    title: `Contact — ${PROFILE.fullName}`,
    description: `Connect with ${PROFILE.fullName} in ${PROFILE.location} for backend engineering internships, software collaborations, and technical conversations.`,
  });

  const [toastMsg, setToastMsg] = useState<string | null>(null);
  const [submitState, setSubmitState] = useState<'idle' | 'loading' | 'success' | 'error'>('idle');
  const [submitError, setSubmitError] = useState<string>('');

  const hasEndpoint = Boolean(PROFILE.contactEndpoint);

  const {
    register,
    handleSubmit,
    reset,
    getValues,
    formState: { errors },
  } = useForm<ContactFormData>({
    resolver: zodResolver(contactSchema),
    defaultValues: {
      name: '',
      email: '',
      subject: '',
      message: '',
    },
  });

  const notify = (msg: string) => {
    setToastMsg(msg);
    window.setTimeout(() => setToastMsg(null), 2800);
  };

  const onSubmit = async (data: ContactFormData) => {
    if (!PROFILE.contactEndpoint) return;
    setSubmitState('loading');
    setSubmitError('');

    try {
      const res = await fetch(PROFILE.contactEndpoint, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
        body: JSON.stringify(data),
      });

      if (!res.ok) {
        throw new Error(`Submission returned status ${res.status}`);
      }

      setSubmitState('success');
      reset();
      notify('Your inquiry was sent successfully.');
    } catch {
      setSubmitState('error');
      setSubmitError(
        'Could not deliver message to the configured endpoint. Please verify endpoint availability or copy your message below.',
      );
    }
  };

  const copyInquiryTemplate = async () => {
    const vals = getValues();
    const formatted = [
      `To: ${PROFILE.fullName}`,
      vals.subject ? `Subject: ${vals.subject}` : 'Subject: Backend Internship / Collaboration Inquiry',
      vals.name ? `From: ${vals.name}${vals.email ? ` (${vals.email})` : ''}` : '',
      '',
      vals.message ||
        'Hello Dhivyadharshini, I reviewed your backend developer portfolio and would like to connect regarding an opportunity.',
    ]
      .filter(Boolean)
      .join('\n');

    try {
      await navigator.clipboard.writeText(formatted);
      notify('Formatted inquiry note copied to clipboard.');
    } catch {
      notify('Could not access clipboard — please copy your draft manually.');
    }
  };

  const socialIcon = (id: 'github' | 'linkedin' | 'email') => {
    if (id === 'github') return Github;
    if (id === 'linkedin') return Linkedin;
    return Mail;
  };

  return (
    <div>
      {/* Header */}
      <section className="bg-bg-main bg-tech-grid-light border-b border-line-light py-14 sm:py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
          <div className="lg:col-span-6 space-y-5">
            <p className="font-mono text-xs uppercase tracking-[0.18em] text-accent-primary font-semibold flex items-center gap-2">
              <span className="w-2 h-2 rounded-full bg-accent-coral" aria-hidden="true" />
              <span>Contact &amp; Opportunities</span>
            </p>
            <h1 className="font-display text-4xl sm:text-5xl lg:text-6xl font-bold tracking-tight text-ink-main">
              Let’s build something{' '}
              <span className="font-editorial-italic font-normal text-accent-primary">
                meaningful.
              </span>
            </h1>
            <p className="text-base sm:text-lg text-ink-secondary max-w-[54ch] leading-relaxed">
              Open to backend engineering internships, software project collaborations, and technical discussions focused on Java, SQL, REST APIs, and intelligent applications.
            </p>

            <div className="rounded-2xl border border-line-light bg-surface-white p-5 space-y-4 shadow-[var(--shadow-card)]">
              <div className="flex items-center gap-3">
                <MapPin className="w-5 h-5 text-accent-primary shrink-0" aria-hidden="true" />
                <div>
                  <p className="text-sm font-semibold text-ink-main">{PROFILE.location}</p>
                  <p className="text-xs text-ink-secondary">
                    {PROFILE.education.degree} · {PROFILE.education.institution} (Class of{' '}
                    {PROFILE.education.expectedGraduation})
                  </p>
                </div>
              </div>
              <div className="pt-2 border-t border-line-light flex flex-wrap gap-3">
                <ButtonLink to="/resume" variant="primary" icon="resume">
                  View Printable Résumé
                </ButtonLink>
              </div>
            </div>

            {/* Configurable Professional Links */}
            <div className="space-y-3 pt-2">
              <h2 className="font-mono text-xs uppercase tracking-[0.16em] text-ink-secondary font-semibold">
                Professional Channels
              </h2>
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                {PROFILE.socialLinks.map((link) => {
                  const Icon = socialIcon(link.id);
                  if (link.url) {
                    return (
                      <a
                        key={link.id}
                        href={link.url}
                        target={link.id === 'email' ? undefined : '_blank'}
                        rel={link.id === 'email' ? undefined : 'noopener noreferrer'}
                        className="min-h-[68px] rounded-2xl border border-line-light bg-surface-white p-4 flex items-center justify-between gap-2 hover:border-accent-primary transition-colors"
                      >
                        <div className="flex items-center gap-2.5">
                          <Icon className="w-4 h-4 text-accent-primary" aria-hidden="true" />
                          <span className="font-semibold text-sm text-ink-main">
                            {link.label}
                          </span>
                        </div>
                        <ArrowUpRight className="w-4 h-4 text-accent-primary" aria-hidden="true" />
                      </a>
                    );
                  }

                  return (
                    <button
                      key={link.id}
                      type="button"
                      onClick={() =>
                        notify(
                          `${link.label} destination is not yet published and can be configured in src/data/profile.ts.`,
                        )
                      }
                      className="min-h-[68px] rounded-2xl border border-dashed border-line-light bg-surface-white/70 p-4 text-left flex flex-col justify-between gap-1 hover:border-ink-secondary transition-colors"
                    >
                      <div className="flex items-center justify-between w-full">
                        <span className="inline-flex items-center gap-2 font-semibold text-sm text-ink-main">
                          <Icon className="w-4 h-4 text-ink-secondary" aria-hidden="true" />
                          {link.label}
                        </span>
                      </div>
                      <span className="font-mono text-[11px] text-ink-secondary">
                        Coming soon
                      </span>
                    </button>
                  );
                })}
              </div>
            </div>
          </div>

          {/* Right: Validated Contact Form (Active only when endpoint is configured) */}
          <div className="lg:col-span-6">
            <div className="rounded-3xl border border-line-light bg-surface-white p-6 sm:p-8 shadow-[var(--shadow-card)] space-y-6">
              <div className="space-y-1.5 pb-4 border-b border-line-light">
                <div className="flex items-center justify-between gap-2">
                  <h2 className="font-display text-2xl font-bold text-ink-main">
                    Send an Inquiry
                  </h2>
                  <span
                    className={`font-mono text-[11px] px-2.5 py-1 rounded-full border ${
                      hasEndpoint
                        ? 'bg-bg-main text-accent-primary border-accent-primary/40'
                        : 'bg-bg-main text-ink-secondary border-line-light'
                    }`}
                  >
                    {hasEndpoint ? 'Endpoint Active' : 'Endpoint Pending'}
                  </span>
                </div>
                <p className="text-sm text-ink-secondary">
                  {hasEndpoint
                    ? 'Submit your message directly using the form below.'
                    : 'No public email or server submission endpoint is configured yet. Messages are never simulated—validate or copy your formatted draft below.'}
                </p>
              </div>

              {submitState === 'success' && (
                <div
                  role="status"
                  className="rounded-xl border border-accent-primary/40 bg-bg-main p-4 flex items-start gap-3"
                >
                  <CheckCircle2 className="w-5 h-5 text-accent-primary shrink-0 mt-0.5" aria-hidden="true" />
                  <p className="text-sm text-ink-main">
                    Thank you! Your inquiry has been delivered to the configured submission endpoint.
                  </p>
                </div>
              )}

              {submitState === 'error' && (
                <div
                  role="alert"
                  className="rounded-xl border border-accent-coral bg-bg-main p-4 flex items-start gap-3"
                >
                  <AlertCircle className="w-5 h-5 text-accent-coral-ink shrink-0 mt-0.5" aria-hidden="true" />
                  <p className="text-sm text-ink-main">{submitError}</p>
                </div>
              )}

              <form onSubmit={handleSubmit(onSubmit)} noValidate className="space-y-4">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div className="space-y-1.5">
                    <label htmlFor="contact-name" className="block text-xs font-mono uppercase tracking-[0.12em] text-ink-main">
                      Your Name
                    </label>
                    <input
                      id="contact-name"
                      type="text"
                      {...register('name')}
                      placeholder="Recruiter or collaborator name"
                      className="w-full min-h-[46px] px-3.5 rounded-xl border border-line-light bg-bg-main text-sm text-ink-main focus:border-accent-primary focus:outline-none"
                    />
                    {errors.name && (
                      <p className="text-xs text-accent-coral-ink">{errors.name.message}</p>
                    )}
                  </div>

                  <div className="space-y-1.5">
                    <label htmlFor="contact-email" className="block text-xs font-mono uppercase tracking-[0.12em] text-ink-main">
                      Email Address
                    </label>
                    <input
                      id="contact-email"
                      type="email"
                      {...register('email')}
                      placeholder="name@company.com"
                      className="w-full min-h-[46px] px-3.5 rounded-xl border border-line-light bg-bg-main text-sm text-ink-main focus:border-accent-primary focus:outline-none"
                    />
                    {errors.email && (
                      <p className="text-xs text-accent-coral-ink">{errors.email.message}</p>
                    )}
                  </div>
                </div>

                <div className="space-y-1.5">
                  <label htmlFor="contact-subject" className="block text-xs font-mono uppercase tracking-[0.12em] text-ink-main">
                    Topic / Opportunity
                  </label>
                  <input
                    id="contact-subject"
                    type="text"
                    {...register('subject')}
                    placeholder="Backend Internship / Project Collaboration"
                    className="w-full min-h-[46px] px-3.5 rounded-xl border border-line-light bg-bg-main text-sm text-ink-main focus:border-accent-primary focus:outline-none"
                  />
                  {errors.subject && (
                    <p className="text-xs text-accent-coral-ink">{errors.subject.message}</p>
                  )}
                </div>

                <div className="space-y-1.5">
                  <label htmlFor="contact-message" className="block text-xs font-mono uppercase tracking-[0.12em] text-ink-main">
                    Message
                  </label>
                  <textarea
                    id="contact-message"
                    rows={4}
                    {...register('message')}
                    placeholder="Share role details, interview timelines, or collaboration ideas..."
                    className="w-full p-3.5 rounded-xl border border-line-light bg-bg-main text-sm text-ink-main focus:border-accent-primary focus:outline-none resize-y"
                  />
                  {errors.message && (
                    <p className="text-xs text-accent-coral-ink">{errors.message.message}</p>
                  )}
                </div>

                <div className="flex flex-wrap items-center gap-3 pt-2">
                  <button
                    type="submit"
                    disabled={!hasEndpoint || submitState === 'loading'}
                    className="inline-flex items-center justify-center gap-2 min-h-[46px] px-6 rounded-full bg-accent-primary text-white text-sm font-semibold hover:bg-accent-hover disabled:opacity-45 disabled:cursor-not-allowed transition-colors"
                  >
                    <Send className="w-4 h-4" aria-hidden="true" />
                    <span>
                      {submitState === 'loading'
                        ? 'Sending...'
                        : hasEndpoint
                          ? 'Send Message'
                          : 'Endpoint Not Configured'}
                    </span>
                  </button>

                  <button
                    type="button"
                    onClick={copyInquiryTemplate}
                    className="inline-flex items-center justify-center gap-2 min-h-[46px] px-5 rounded-full border border-line-light bg-bg-main text-ink-main text-sm font-medium hover:border-accent-primary transition-colors"
                  >
                    <Copy className="w-4 h-4" aria-hidden="true" />
                    <span>Copy Draft Text</span>
                  </button>
                </div>
              </form>
            </div>
          </div>
        </div>
      </section>

      <ToastBanner message={toastMsg} tone="info" />
    </div>
  );
}
