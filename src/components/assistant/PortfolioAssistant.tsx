import { FormEvent, useEffect, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowUpRight, MessageSquare, Send, Sparkles, X } from 'lucide-react';
import { AnimatePresence, motion } from 'motion/react';
import { QUICK_PROMPTS, queryPortfolioAssistant, AssistantAnswer } from '../../data/assistantFaq';
import { PROFILE } from '../../data/profile';
import { usePrefersReducedMotion } from '../../hooks/usePrefersReducedMotion';

interface MessageEntry {
  id: string;
  role: 'user' | 'assistant';
  text: string;
  links?: AssistantAnswer['links'];
}

export function PortfolioAssistant() {
  const [open, setOpen] = useState(false);
  const [input, setInput] = useState('');
  const [messages, setMessages] = useState<MessageEntry[]>([
    {
      id: 'welcome',
      role: 'assistant',
      text: `Hello! Ask anything about ${PROFILE.fullName}’s verified skills, 10 projects, education (8.76 CGPA), 200 LeetCode milestone, or certifications.`,
    },
  ]);

  const inputRef = useRef<HTMLInputElement | null>(null);
  const scrollRef = useRef<HTMLDivElement | null>(null);
  const reducedMotion = usePrefersReducedMotion();

  useEffect(() => {
    if (open) {
      window.setTimeout(() => inputRef.current?.focus(), 40);
    }
  }, [open]);

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setOpen(false);
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [open]);

  useEffect(() => {
    if (scrollRef.current) {
      scrollRef.current.scrollTop = scrollRef.current.scrollHeight;
    }
  }, [messages, open]);

  const ask = (question: string) => {
    const trimmed = question.trim();
    if (!trimmed) return;
    const reply = queryPortfolioAssistant(trimmed);
    setMessages((prev) => [
      ...prev,
      { id: `u-${Date.now()}`, role: 'user', text: trimmed },
      {
        id: `a-${Date.now() + 1}`,
        role: 'assistant',
        text: reply.answer,
        links: reply.links,
      },
    ]);
    setInput('');
  };

  const onSubmit = (e: FormEvent) => {
    e.preventDefault();
    ask(input);
  };

  return (
    <div data-assistant-trigger className="fixed bottom-5 right-5 z-50 no-print">
      <AnimatePresence>
        {open && (
          <motion.section
            role="dialog"
            aria-label="Verified Portfolio FAQ Assistant"
            initial={reducedMotion ? { opacity: 1 } : { opacity: 0, y: 18, scale: 0.96 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={reducedMotion ? { opacity: 0 } : { opacity: 0, y: 12, scale: 0.97 }}
            transition={{ duration: reducedMotion ? 0 : 0.22 }}
            className="mb-3 w-[min(calc(100vw-2rem),390px)] rounded-2xl border border-line-light bg-surface-white shadow-2xl overflow-hidden flex flex-col max-h-[75vh]"
          >
            {/* Header */}
            <div className="bg-bg-dark text-ink-light px-4 py-3.5 flex items-center justify-between gap-2 border-b border-line-dark">
              <div className="flex items-center gap-2.5">
                <div className="w-8 h-8 rounded-lg bg-accent-primary text-white flex items-center justify-center">
                  <Sparkles className="w-4 h-4" aria-hidden="true" />
                </div>
                <div>
                  <p className="font-display font-semibold text-sm leading-tight">
                    Portfolio Quick Guide
                  </p>
                  <p className="font-mono text-[10px] uppercase tracking-[0.14em] text-accent-secondary">
                    Verified local knowledge base
                  </p>
                </div>
              </div>
              <button
                type="button"
                onClick={() => setOpen(false)}
                aria-label="Close portfolio assistant"
                className="min-w-[40px] min-h-[40px] inline-flex items-center justify-center rounded-lg text-ink-mutedDark hover:text-white hover:bg-surface-dark"
              >
                <X className="w-4 h-4" aria-hidden="true" />
              </button>
            </div>

            {/* Messages */}
            <div
              ref={scrollRef}
              className="flex-1 overflow-y-auto p-4 space-y-3 bg-bg-main/60 min-h-[210px]"
            >
              {messages.map((msg) => (
                <div
                  key={msg.id}
                  className={`flex flex-col ${
                    msg.role === 'user' ? 'items-end' : 'items-start'
                  }`}
                >
                  <div
                    className={`max-w-[90%] rounded-2xl px-3.5 py-2.5 text-sm leading-relaxed ${
                      msg.role === 'user'
                        ? 'bg-accent-primary text-white'
                        : 'bg-surface-white text-ink-main border border-line-light'
                    }`}
                  >
                    <p>{msg.text}</p>
                    {msg.links && msg.links.length > 0 && (
                      <div className="mt-2.5 pt-2 border-t border-line-light flex flex-wrap gap-2">
                        {msg.links.map((link) => (
                          <Link
                            key={link.to}
                            to={link.to}
                            onClick={() => setOpen(false)}
                            className="inline-flex items-center gap-1 text-xs font-semibold text-accent-primary hover:underline"
                          >
                            <span>{link.label}</span>
                            <ArrowUpRight className="w-3.5 h-3.5" aria-hidden="true" />
                          </Link>
                        ))}
                      </div>
                    )}
                  </div>
                </div>
              ))}
            </div>

            {/* Quick Prompt Suggestions */}
            <div className="px-3.5 py-2 border-t border-line-light bg-surface-white flex gap-1.5 overflow-x-auto">
              {QUICK_PROMPTS.map((prompt) => (
                <button
                  key={prompt}
                  type="button"
                  onClick={() => ask(prompt)}
                  className="shrink-0 text-xs px-3 py-1.5 min-h-[34px] rounded-full bg-bg-main border border-line-light text-ink-main hover:border-accent-primary hover:text-accent-primary transition-colors"
                >
                  {prompt}
                </button>
              ))}
            </div>

            {/* Query Input */}
            <form
              onSubmit={onSubmit}
              className="p-3 border-t border-line-light bg-surface-white flex items-center gap-2"
            >
              <label htmlFor="portfolio-faq-input" className="sr-only">
                Ask about Dhivyadharshini’s portfolio
              </label>
              <input
                id="portfolio-faq-input"
                ref={inputRef}
                type="text"
                value={input}
                onChange={(e) => setInput(e.target.value)}
                placeholder="Ask about projects, Java, CGPA..."
                className="flex-1 min-h-[42px] px-3.5 rounded-xl border border-line-light bg-bg-main text-sm text-ink-main placeholder:text-ink-secondary focus:border-accent-primary focus:outline-none"
              />
              <button
                type="submit"
                aria-label="Send question"
                className="min-w-[44px] min-h-[44px] inline-flex items-center justify-center rounded-xl bg-accent-primary text-white hover:bg-accent-hover transition-colors"
              >
                <Send className="w-4 h-4" aria-hidden="true" />
              </button>
            </form>
          </motion.section>
        )}
      </AnimatePresence>

      <button
        type="button"
        onClick={() => setOpen((v) => !v)}
        aria-expanded={open}
        aria-label={open ? 'Close portfolio quick guide' : 'Open portfolio quick guide'}
        title="Ask Portfolio Guide"
        className="w-12 h-12 rounded-full bg-bg-dark text-ink-light border border-accent-primary/60 shadow-xl hover:bg-accent-primary transition-colors duration-200 inline-flex items-center justify-center"
      >
        <MessageSquare className="w-5 h-5 text-accent-secondary" aria-hidden="true" />
      </button>
    </div>
  );
}
