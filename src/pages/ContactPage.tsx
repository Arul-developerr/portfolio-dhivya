import { useState } from 'react';
import { useForm } from 'react-hook-form';
import { z } from 'zod';
import { zodResolver } from '@hookform/resolvers/zod';
import { AnimatePresence, motion } from 'framer-motion';
import { Check, Copy, Github, Linkedin, Mail, MapPin, Send } from 'lucide-react';
import { PORTFOLIO_DATA } from '../data/portfolioData';
import { useDeviceCapabilities } from '../hooks/useDeviceCapabilities';
import { usePageSeo } from '../hooks/usePageSeo';
import { MagneticButton } from '../components/MagneticButton';

const formSchema = z.object({
  name: z.string().trim().min(2, 'Please enter your name.'),
  email: z.string().trim().email('Please enter a valid email address.'),
  topic: z.string().trim().min(3, 'Please specify an opportunity or topic.'),
  message: z.string().trim().min(10, 'Please share a brief message (10+ characters).'),
});

type ContactValues = z.infer<typeof formSchema>;

interface Petal {
  id: number;
  dx: number;
  dy: number;
  rot: number;
  color: string;
}

export function ContactPage() {
  usePageSeo({
    title: `Contact — ${PORTFOLIO_DATA.owner.name}`,
    description: `Contact ${PORTFOLIO_DATA.owner.name} in ${PORTFOLIO_DATA.owner.location} for backend engineering internships and collaborations.`,
  });

  const { prefersReducedMotion } = useDeviceCapabilities();
  const [petals, setPetals] = useState<Petal[]>([]);
  const [statusMessage, setStatusMessage] = useState<string | null>(null);
  const [submitting, setSubmitting] = useState(false);

  const hasEndpoint = Boolean(PORTFOLIO_DATA.contact.formEndpoint);

  const {
    register,
    handleSubmit,
    getValues,
    reset,
    formState: { errors },
  } = useForm<ContactValues>({
    resolver: zodResolver(formSchema),
    defaultValues: { name: '', email: '', topic: '', message: '' },
  });

  const triggerPetalBurst = () => {
    if (prefersReducedMotion) return;
    const colors = ['#C2417F', '#B8A1E8', '#D4A95A', '#FFC9B5'];
    const burst: Petal[] = Array.from({ length: 18 }, (_, i) => {
      const angle = (i / 18) * Math.PI * 2;
      const dist = 80 + (i % 4) * 35;
      return {
        id: Date.now() + i,
        dx: Math.cos(angle) * dist,
        dy: Math.sin(angle) * dist - 40,
        rot: (i * 45) % 360,
        color: colors[i % colors.length],
      };
    });
    setPetals(burst);
    window.setTimeout(() => setPetals([]), 1200);
  };

  const onSubmit = async (values: ContactValues) => {
    if (!hasEndpoint) return;
    setSubmitting(true);
    setStatusMessage(null);
    try {
      const res = await fetch(PORTFOLIO_DATA.contact.formEndpoint, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
        body: JSON.stringify(values),
      });
      if (!res.ok) throw new Error('Submission failed');
      triggerPetalBurst();
      setStatusMessage('Thank you! Your inquiry has been delivered.');
      reset();
    } catch {
      setStatusMessage(
        'Could not deliver to the configured endpoint. Try copying your formatted inquiry below.',
      );
    } finally {
      setSubmitting(false);
    }
  };

  const handleCopyDraft = async () => {
    const vals = getValues();
    const draft = [
      `To: ${PORTFOLIO_DATA.owner.name}`,
      vals.topic ? `Topic: ${vals.topic}` : 'Topic: Backend Internship / Collaboration',
      vals.name ? `From: ${vals.name}${vals.email ? ` (${vals.email})` : ''}` : '',
      '',
      vals.message ||
        'Hello Dhivyadharshini, I reviewed your portfolio and would like to connect.',
    ]
      .filter(Boolean)
      .join('\n');

    try {
      await navigator.clipboard.writeText(draft);
      triggerPetalBurst();
      setStatusMessage('Formatted inquiry draft copied to clipboard.');
    } catch {
      setStatusMessage('Clipboard unavailable — please copy your text manually.');
    }
  };

  const socialItems = [
    {
      id: 'email',
      label: 'Email',
      href: PORTFOLIO_DATA.contact.email ? `mailto:${PORTFOLIO_DATA.contact.email}` : '',
      icon: Mail,
    },
    { id: 'linkedin', label: 'LinkedIn', href: PORTFOLIO_DATA.contact.linkedin, icon: Linkedin },
    { id: 'github', label: 'GitHub', href: PORTFOLIO_DATA.contact.github, icon: Github },
  ];

  return (
    <section className="pt-28 pb-20 sm:pt-32 sm:pb-28 relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
          {/* Left Heading & Channels */}
          <div className="lg:col-span-6 space-y-6">
            <p className="font-mono text-xs uppercase tracking-[0.18em] text-gold-ink font-medium flex items-center gap-2">
              <span className="w-2 h-2 rounded-full bg-orchid" aria-hidden="true" />
              <span>Contact &amp; Collaborations</span>
            </p>

            <h1 className="font-serif text-5xl sm:text-6xl lg:text-7xl font-semibold leading-[1.02] animated-editorial-gradient">
              {PORTFOLIO_DATA.contact.heading}
            </h1>

            <p className="text-base sm:text-lg text-aubergine-muted max-w-[48ch] leading-relaxed">
              {PORTFOLIO_DATA.contact.subheading}
            </p>

            <div className="inline-flex items-center gap-2 text-sm text-aubergine font-medium">
              <MapPin className="w-4 h-4 text-orchid" aria-hidden="true" />
              <span>{PORTFOLIO_DATA.owner.location}</span>
            </div>

            <div className="pt-2 space-y-3">
              <p className="font-mono text-xs uppercase tracking-[0.14em] text-aubergine-muted">
                Professional Channels
              </p>
              <div className="flex flex-wrap gap-3">
                {socialItems.map((item) => {
                  const Icon = item.icon;
                  if (item.href) {
                    return (
                      <MagneticButton
                        key={item.id}
                        href={item.href}
                        target={item.id === 'email' ? undefined : '_blank'}
                        rel={item.id === 'email' ? undefined : 'noopener noreferrer'}
                        ariaLabel={item.label}
                        className="inline-flex items-center gap-2.5 min-h-[48px] px-5 rounded-full glass-panel text-sm font-medium text-aubergine hover:border-orchid transition-colors"
                      >
                        <Icon className="w-4 h-4 text-orchid" aria-hidden="true" />
                        <span>{item.label}</span>
                      </MagneticButton>
                    );
                  }

                  return (
                    <MagneticButton
                      key={item.id}
                      onClick={() =>
                        setStatusMessage(
                          `${item.label} placeholder — configure in src/data/portfolioData.ts.`,
                        )
                      }
                      className="inline-flex items-center gap-2.5 min-h-[48px] px-5 rounded-full border border-dashed border-[var(--border-hairline)] text-xs font-mono text-aubergine-muted hover:text-aubergine transition-colors"
                    >
                      <Icon className="w-4 h-4 text-gold-ink" aria-hidden="true" />
                      <span>{item.label} [Placeholder]</span>
                    </MagneticButton>
                  );
                })}
              </div>
            </div>
          </div>

          {/* Right Form + Petal Burst */}
          <div className="lg:col-span-6 relative">
            <div className="rounded-[2rem] glass-panel p-6 sm:p-8 space-y-6 relative overflow-hidden">
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-0 flex items-center justify-center z-20 overflow-hidden"
              >
                <AnimatePresence>
                  {petals.map((petal) => (
                    <motion.svg
                      key={petal.id}
                      width="16"
                      height="16"
                      viewBox="0 0 16 16"
                      initial={{ x: 0, y: 0, scale: 0.4, opacity: 1, rotate: 0 }}
                      animate={{
                        x: petal.dx,
                        y: petal.dy,
                        scale: 1,
                        opacity: 0,
                        rotate: petal.rot,
                      }}
                      exit={{ opacity: 0 }}
                      transition={{ duration: 1.05, ease: [0.16, 1, 0.3, 1] }}
                      className="absolute"
                    >
                      <ellipse cx="8" cy="8" rx="4" ry="7" fill={petal.color} />
                    </motion.svg>
                  ))}
                </AnimatePresence>
              </div>

              <div className="flex flex-wrap items-center justify-between gap-2 pb-4 border-b border-[var(--border-hairline)]">
                <h2 className="font-serif text-2xl sm:text-3xl font-semibold text-aubergine">
                  Send a Note
                </h2>
                <span className="font-mono text-[11px] px-3 py-1 rounded-full border border-[var(--border-hairline)] text-gold-ink">
                  {hasEndpoint ? 'Form Active' : 'Placeholder Endpoint'}
                </span>
              </div>

              <form onSubmit={handleSubmit(onSubmit)} noValidate className="space-y-5">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div className="relative">
                    <input
                      id="c-name"
                      type="text"
                      placeholder=" "
                      {...register('name')}
                      className="peer w-full min-h-[54px] px-4 pt-5 pb-1.5 rounded-2xl border border-[var(--border-aubergine)] bg-canvas/75 text-sm text-aubergine focus:border-orchid focus:outline-none"
                    />
                    <label
                      htmlFor="c-name"
                      className="pointer-events-none absolute left-4 top-2 text-[11px] font-mono uppercase tracking-[0.12em] text-aubergine-muted transition-all peer-placeholder-shown:top-4 peer-placeholder-shown:text-sm peer-placeholder-shown:font-sans peer-placeholder-shown:normal-case peer-focus:top-2 peer-focus:text-[11px] peer-focus:font-mono peer-focus:uppercase peer-focus:text-orchid"
                    >
                      Your Name
                    </label>
                    {errors.name && (
                      <p className="text-xs text-orchid mt-1">{errors.name.message}</p>
                    )}
                  </div>

                  <div className="relative">
                    <input
                      id="c-email"
                      type="email"
                      placeholder=" "
                      {...register('email')}
                      className="peer w-full min-h-[54px] px-4 pt-5 pb-1.5 rounded-2xl border border-[var(--border-aubergine)] bg-canvas/75 text-sm text-aubergine focus:border-orchid focus:outline-none"
                    />
                    <label
                      htmlFor="c-email"
                      className="pointer-events-none absolute left-4 top-2 text-[11px] font-mono uppercase tracking-[0.12em] text-aubergine-muted transition-all peer-placeholder-shown:top-4 peer-placeholder-shown:text-sm peer-placeholder-shown:font-sans peer-placeholder-shown:normal-case peer-focus:top-2 peer-focus:text-[11px] peer-focus:font-mono peer-focus:uppercase peer-focus:text-orchid"
                    >
                      Email Address
                    </label>
                    {errors.email && (
                      <p className="text-xs text-orchid mt-1">{errors.email.message}</p>
                    )}
                  </div>
                </div>

                <div className="relative">
                  <input
                    id="c-topic"
                    type="text"
                    placeholder=" "
                    {...register('topic')}
                    className="peer w-full min-h-[54px] px-4 pt-5 pb-1.5 rounded-2xl border border-[var(--border-aubergine)] bg-canvas/75 text-sm text-aubergine focus:border-orchid focus:outline-none"
                  />
                  <label
                    htmlFor="c-topic"
                    className="pointer-events-none absolute left-4 top-2 text-[11px] font-mono uppercase tracking-[0.12em] text-aubergine-muted transition-all peer-placeholder-shown:top-4 peer-placeholder-shown:text-sm peer-placeholder-shown:font-sans peer-placeholder-shown:normal-case peer-focus:top-2 peer-focus:text-[11px] peer-focus:font-mono peer-focus:uppercase peer-focus:text-orchid"
                  >
                    Opportunity or Topic
                  </label>
                  {errors.topic && (
                    <p className="text-xs text-orchid mt-1">{errors.topic.message}</p>
                  )}
                </div>

                <div className="relative">
                  <textarea
                    id="c-message"
                    rows={4}
                    placeholder=" "
                    {...register('message')}
                    className="peer w-full px-4 pt-6 pb-2 rounded-2xl border border-[var(--border-aubergine)] bg-canvas/75 text-sm text-aubergine focus:border-orchid focus:outline-none resize-y"
                  />
                  <label
                    htmlFor="c-message"
                    className="pointer-events-none absolute left-4 top-2 text-[11px] font-mono uppercase tracking-[0.12em] text-aubergine-muted transition-all peer-placeholder-shown:top-4 peer-placeholder-shown:text-sm peer-placeholder-shown:font-sans peer-placeholder-shown:normal-case peer-focus:top-2 peer-focus:text-[11px] peer-focus:font-mono peer-focus:uppercase peer-focus:text-orchid"
                  >
                    Message
                  </label>
                  {errors.message && (
                    <p className="text-xs text-orchid mt-1">{errors.message.message}</p>
                  )}
                </div>

                {statusMessage && (
                  <p
                    role="status"
                    className="text-xs font-medium text-aubergine flex items-center gap-2 rounded-xl bg-orchid-blush/50 border border-[var(--border-hairline)] px-3.5 py-2.5"
                  >
                    <Check className="w-4 h-4 text-orchid shrink-0" aria-hidden="true" />
                    <span>{statusMessage}</span>
                  </p>
                )}

                <div className="flex flex-wrap items-center gap-3 pt-1">
                  <MagneticButton
                    type="submit"
                    disabled={!hasEndpoint || submitting}
                    className="inline-flex items-center gap-2 min-h-[48px] px-6 rounded-full bg-orchid text-white text-sm font-medium hover:bg-orchid-hover disabled:opacity-45 disabled:cursor-not-allowed transition-colors"
                  >
                    <Send className="w-4 h-4" aria-hidden="true" />
                    <span>
                      {submitting
                        ? 'Sending...'
                        : hasEndpoint
                          ? 'Send Message'
                          : 'Configure Endpoint to Send'}
                    </span>
                  </MagneticButton>

                  <MagneticButton
                    onClick={handleCopyDraft}
                    className="inline-flex items-center gap-2 min-h-[48px] px-5 rounded-full glass-panel text-sm font-medium text-aubergine hover:border-orchid transition-colors"
                  >
                    <Copy className="w-4 h-4 text-orchid" aria-hidden="true" />
                    <span>Copy Inquiry Draft</span>
                  </MagneticButton>
                </div>
              </form>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
