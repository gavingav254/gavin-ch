import { useEffect, useRef, useState, type FormEvent } from 'react';
import { ArrowUpRight, LoaderCircle, MessageCircle, RotateCcw, Send, X } from 'lucide-react';
import { askAssistant, type AssistantMessage } from '@/services/assistantClient';
import { navigation, profile } from '@/data/profile';
import { projects } from '@/data/projects';
import { useSectionNavigation } from '@/features/navigation/useSectionNavigation';
import { cn } from '@/utils/cn';

const GREETING = "Hello. I'm Gavin's digital portfolio assistant. What would you like to discover?";

const SUGGESTIONS = [
  'What is Gavin building right now?',
  'Which projects are live?',
  'What is his background?',
  'How can I get in touch?',
];

interface UiMessage {
  id: string;
  role: 'user' | 'assistant';
  content: string;
}

let messageCounter = 0;
function nextId() {
  messageCounter += 1;
  return `m${messageCounter}`;
}

function StaticFallback() {
  const { goToSection } = useSectionNavigation();
  const liveProjects = projects.filter((project) => project.liveUrl);

  return (
    <div className="space-y-5">
      <p className="text-sm leading-relaxed text-muted">
        The live assistant is not configured on this deployment. Here is the fastest way around the portfolio.
      </p>

      <ul className="space-y-1">
        {navigation.map((item) => (
          <li key={item.id}>
            <button
              type="button"
              onClick={() => goToSection(item.id)}
              className="w-full border border-soft/12 px-3 py-2 text-left font-mono text-xs uppercase tracking-[0.18em] text-muted transition-colors hover:border-accent hover:text-soft"
            >
              {item.label}
            </button>
          </li>
        ))}
      </ul>

      {liveProjects.length > 0 ? (
        <div>
          <p className="tech-label">Live work</p>
          <ul className="mt-2 space-y-1">
            {liveProjects.map((project) => (
              <li key={project.slug}>
                <a
                  href={project.liveUrl}
                  target="_blank"
                  rel="noreferrer noopener"
                  className="inline-flex items-center gap-2 font-mono text-xs uppercase tracking-[0.16em] text-accent hover:text-soft"
                >
                  {project.name}
                  <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                </a>
              </li>
            ))}
          </ul>
        </div>
      ) : null}

      <div className="border-t border-soft/10 pt-4">
        <p className="tech-label">Direct contact</p>
        <a
          href={`mailto:${profile.email}`}
          className="mt-2 inline-block text-sm text-soft underline decoration-soft/30 hover:text-accent"
        >
          {profile.email}
        </a>
      </div>
    </div>
  );
}

export function AssistantWidget() {
  const [open, setOpen] = useState(false);
  const [messages, setMessages] = useState<UiMessage[]>([
    { id: 'greeting', role: 'assistant', content: GREETING },
  ]);
  const [history, setHistory] = useState<AssistantMessage[]>([]);
  const [input, setInput] = useState('');
  const [pending, setPending] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [unavailable, setUnavailable] = useState(false);

  const listRef = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLTextAreaElement>(null);

  useEffect(() => {
    if (open) inputRef.current?.focus();
  }, [open]);

  useEffect(() => {
    const list = listRef.current;
    if (list) list.scrollTop = list.scrollHeight;
  }, [messages, pending, error]);

  useEffect(() => {
    if (!open) return;
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') setOpen(false);
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [open]);

  const send = async (question: string, append = true) => {
    const trimmed = question.trim();
    if (!trimmed || pending || unavailable) return;

    if (append) {
      setMessages((previous) => [...previous, { id: nextId(), role: 'user', content: trimmed }]);
    }
    setInput('');
    setError(null);

    const payload = [...history, { role: 'user' as const, content: trimmed }].slice(-8);
    while (payload.length > 0 && payload[0]?.role !== 'user') payload.shift();

    setPending(true);
    const result = await askAssistant(payload);
    setPending(false);

    if (result.ok) {
      setHistory((previous) =>
        [
          ...previous,
          { role: 'user' as const, content: trimmed },
          { role: 'assistant' as const, content: result.reply },
        ].slice(-8),
      );
      setMessages((previous) => [...previous, { id: nextId(), role: 'assistant', content: result.reply }]);
      return;
    }

    setError(result.message);
    if (result.code === 'not_configured') setUnavailable(true);
  };

  const handleSubmit = (event: FormEvent) => {
    event.preventDefault();
    void send(input);
  };

  const lastUserMessage = [...messages].reverse().find((message) => message.role === 'user');

  return (
    <>
      {!open ? (
        <button
          type="button"
          onClick={() => setOpen(true)}
          aria-expanded={open}
          aria-controls="gavin-ai-panel"
          className="fixed bottom-5 right-5 z-40 inline-flex items-center gap-2 border border-soft/20 bg-obsidian/90 px-4 py-3 font-mono text-xs uppercase tracking-[0.2em] text-soft backdrop-blur-md transition-colors hover:border-accent hover:text-accent"
        >
          <MessageCircle className="h-4 w-4 text-accent" aria-hidden="true" />
          Gavin AI
        </button>
      ) : null}

      {open ? (
        <aside
          id="gavin-ai-panel"
          aria-label="Gavin AI portfolio assistant"
          className="fixed bottom-4 right-4 z-40 flex max-h-[min(36rem,calc(100svh-2rem))] w-[min(26rem,calc(100vw-2rem))] flex-col border border-soft/15 bg-obsidian/95 backdrop-blur-md"
        >
          <div className="flex items-center justify-between border-b border-soft/10 px-4 py-3">
            <div>
              <p className="font-mono text-xs uppercase tracking-[0.22em] text-soft">
                GAVIN <span className="text-accent">AI</span>
              </p>
              <p className="tech-label mt-1">Portfolio assistant</p>
            </div>
            <button
              type="button"
              onClick={() => setOpen(false)}
              className="p-1.5 text-muted transition-colors hover:text-soft"
              aria-label="Close the assistant"
            >
              <X className="h-4 w-4" aria-hidden="true" />
            </button>
          </div>

          {unavailable ? (
            <div className="overflow-y-auto p-4">
              <StaticFallback />
            </div>
          ) : (
            <>
              <div ref={listRef} className="flex-1 space-y-3 overflow-y-auto px-4 py-4" aria-live="polite">
                {messages.map((message) => (
                  <div
                    key={message.id}
                    className={cn('flex', message.role === 'user' ? 'justify-end' : 'justify-start')}
                  >
                    <p
                      className={cn(
                        'max-w-[85%] whitespace-pre-wrap border px-3 py-2 text-sm leading-relaxed',
                        message.role === 'user'
                          ? 'border-accent/40 bg-accent/10 text-soft'
                          : 'border-soft/12 text-soft/90',
                      )}
                    >
                      {message.content}
                    </p>
                  </div>
                ))}

                {pending ? (
                  <p className="flex items-center gap-2 font-mono text-[11px] uppercase tracking-[0.18em] text-muted">
                    <LoaderCircle className="h-3.5 w-3.5 animate-spin" aria-hidden="true" />
                    Thinking
                  </p>
                ) : null}

                {error ? (
                  <div role="alert" className="border border-accent/40 bg-accent/5 p-3">
                    <p className="text-sm text-soft">{error}</p>
                    {lastUserMessage ? (
                      <button
                        type="button"
                        onClick={() => void send(lastUserMessage.content, false)}
                        className="mt-2 inline-flex items-center gap-2 font-mono text-[11px] uppercase tracking-[0.18em] text-accent hover:text-soft"
                      >
                        <RotateCcw className="h-3 w-3" aria-hidden="true" />
                        Retry
                      </button>
                    ) : null}
                  </div>
                ) : null}
              </div>

              {messages.length <= 1 ? (
                <div className="border-t border-soft/10 px-4 py-3">
                  <p className="tech-label">Suggestions</p>
                  <div className="mt-2 flex flex-wrap gap-2">
                    {SUGGESTIONS.map((suggestion) => (
                      <button
                        key={suggestion}
                        type="button"
                        onClick={() => void send(suggestion)}
                        className="border border-soft/12 px-2.5 py-1.5 text-left text-xs text-muted transition-colors hover:border-accent hover:text-soft"
                      >
                        {suggestion}
                      </button>
                    ))}
                  </div>
                </div>
              ) : null}

              <form onSubmit={handleSubmit} className="border-t border-soft/10 p-3">
                <label htmlFor="gavin-ai-input" className="sr-only">
                  Ask about Gavin&rsquo;s work
                </label>
                <div className="flex items-end gap-2">
                  <textarea
                    id="gavin-ai-input"
                    ref={inputRef}
                    rows={2}
                    maxLength={1000}
                    value={input}
                    onChange={(event) => setInput(event.target.value)}
                    onKeyDown={(event) => {
                      if (event.key === 'Enter' && !event.shiftKey) {
                        event.preventDefault();
                        void send(input);
                      }
                    }}
                    placeholder="Ask about projects, skills or collaboration"
                    className="w-full resize-none border border-soft/15 bg-obsidian px-3 py-2 text-sm text-soft placeholder:text-muted/60 focus:border-accent focus:outline-none"
                  />
                  <button
                    type="submit"
                    disabled={pending || input.trim().length === 0}
                    className="border border-accent bg-accent px-3 py-2 text-obsidian transition-opacity hover:opacity-90 disabled:opacity-40"
                    aria-label="Send question"
                  >
                    <Send className="h-4 w-4" aria-hidden="true" />
                  </button>
                </div>
                <p className="mt-2 text-[11px] leading-relaxed text-muted">
                  Answers come from the portfolio&rsquo;s own content. It cannot know anything that is not published here.
                </p>
              </form>
            </>
          )}
        </aside>
      ) : null}
    </>
  );
}
