import { AnimatePresence, motion, useReducedMotion } from 'motion/react';
import {
  ArrowUpRight,
  Check,
  Copy,
  Minus,
  RotateCcw,
  Send,
  Sparkles,
  X,
} from 'lucide-react';
import {
  Fragment,
  useCallback,
  useEffect,
  useRef,
  useState,
  type KeyboardEvent,
} from 'react';
import {
  buildSuggestedQuestions,
  NYRA_IDENTITY,
  type NyraMessage,
  type PinnedProjectsContextState,
} from '../../data/nyraKnowledge';
import { EASE_EDITORIAL } from '../../motion/presets';
import { useSmoothScroll } from '../../motion/SmoothScrollProvider';
import { fetchPinnedProjects } from '../../services/githubPinned';
import {
  isLiveNyraConfigured,
  sendNyraMessage,
} from '../../services/nyraClient';

const MAX_MESSAGE_LENGTH = 600;
const URL_REGEX = /(https?:\/\/[^\s)]+)/g;

function createGreetingMessage(
  projects: PinnedProjectsContextState['projects'] = [],
): NyraMessage {
  return {
    id: 'nyra-greeting',
    role: 'assistant',
    content: NYRA_IDENTITY.openingMessage,
    timestamp: Date.now(),
    followUps: buildSuggestedQuestions(projects),
  };
}

/**
 * Safely renders plain text with clickable external URLs without dangerouslySetInnerHTML.
 */
function SafeMessageText({ text }: { text: string }) {
  const lines = text.split('\n');

  return (
    <div className="rn-nyra-text">
      {lines.map((line, lineIdx) => {
        if (!line.trim()) {
          return <div key={lineIdx} className="rn-nyra-spacer" aria-hidden="true" />;
        }

        const parts = line.split(URL_REGEX);
        return (
          <p key={lineIdx} className="rn-nyra-line">
            {parts.map((part, partIdx) => {
              if (part.startsWith('https://') || part.startsWith('http://')) {
                const cleanUrl = part.replace(/[.,;!?]+$/, '');
                const trailing = part.slice(cleanUrl.length);
                return (
                  <Fragment key={partIdx}>
                    <a
                      href={cleanUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="rn-nyra-inline-link"
                    >
                      <span>{cleanUrl}</span>
                      <ArrowUpRight size={12} aria-hidden="true" />
                    </a>
                    {trailing}
                  </Fragment>
                );
              }
              return <Fragment key={partIdx}>{part}</Fragment>;
            })}
          </p>
        );
      })}
    </div>
  );
}

export function NyraWidget() {
  const shouldReduceMotion = Boolean(useReducedMotion());
  const { scrollToSection } = useSmoothScroll();
  const [isOpen, setIsOpen] = useState(false);
  const [isHovered, setIsHovered] = useState(false);
  const [pinnedState, setPinnedState] = useState<PinnedProjectsContextState>({
    status: 'loading',
    projects: [],
  });
  const [messages, setMessages] = useState<NyraMessage[]>(() => [
    createGreetingMessage([]),
  ]);
  const [input, setInput] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [lastFailedPrompt, setLastFailedPrompt] = useState<string | null>(null);
  const [copiedId, setCopiedId] = useState<string | null>(null);

  const liveAiActive = isLiveNyraConfigured();
  const messagesEndRef = useRef<HTMLDivElement>(null);
  const textareaRef = useRef<HTMLTextAreaElement>(null);
  const launcherRef = useRef<HTMLButtonElement>(null);

  // Sync NYRA with the exact same GitHub pinned repositories source as Projects
  useEffect(() => {
    let cancelled = false;
    fetchPinnedProjects()
      .then((projects) => {
        if (cancelled) return;
        setPinnedState({ status: 'success', projects });
        setMessages((prev) =>
          prev.map((msg) =>
            msg.id === 'nyra-greeting'
              ? { ...msg, followUps: buildSuggestedQuestions(projects) }
              : msg,
          ),
        );
      })
      .catch((error: unknown) => {
        if (cancelled) return;
        setPinnedState({
          status: 'error',
          projects: [],
          errorMessage:
            error instanceof Error
              ? error.message
              : 'Unable to sync pinned repositories.',
        });
      });

    return () => {
      cancelled = true;
    };
  }, []);

  // Listen for external open triggers (e.g., #nyra invitation section)
  useEffect(() => {
    const handleOpen = () => setIsOpen(true);
    window.addEventListener('nyra:open', handleOpen);
    return () => window.removeEventListener('nyra:open', handleOpen);
  }, []);

  // Auto-scroll to latest message
  useEffect(() => {
    if (!isOpen) return;
    messagesEndRef.current?.scrollIntoView({
      behavior: shouldReduceMotion ? 'auto' : 'smooth',
    });
  }, [messages, isLoading, isOpen, shouldReduceMotion]);

  // Focus input when opened, restore focus on Escape
  useEffect(() => {
    if (!isOpen) return;
    const focusTimer = window.setTimeout(() => {
      textareaRef.current?.focus();
    }, 120);

    const onKeyDown = (event: globalThis.KeyboardEvent) => {
      if (event.key === 'Escape') {
        setIsOpen(false);
        launcherRef.current?.focus();
      }
    };

    window.addEventListener('keydown', onKeyDown);
    return () => {
      window.clearTimeout(focusTimer);
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [isOpen]);

  const submitPrompt = useCallback(
    async (rawText: string) => {
      const trimmed = rawText.trim().slice(0, MAX_MESSAGE_LENGTH);
      if (!trimmed || isLoading) return;

      const userMsg: NyraMessage = {
        id: `user-${Date.now()}`,
        role: 'user',
        content: trimmed,
        timestamp: Date.now(),
      };

      const nextHistory = [...messages, userMsg];
      setMessages(nextHistory);
      setInput('');
      setLastFailedPrompt(null);
      setIsLoading(true);

      try {
        const result = await sendNyraMessage(
          trimmed,
          nextHistory,
          shouldReduceMotion,
          pinnedState,
        );

        const assistantMsg: NyraMessage = {
          id: `nyra-${Date.now()}`,
          role: 'assistant',
          content: result.content,
          timestamp: Date.now(),
          followUps: result.followUps,
          sectionLink: result.sectionLink,
        };

        setMessages((prev) => [...prev, assistantMsg]);
      } catch (err) {
        const errorText =
          err instanceof Error
            ? err.message
            : 'Something went wrong while contacting NYRA.';

        setLastFailedPrompt(trimmed);
        setMessages((prev) => [
          ...prev,
          {
            id: `nyra-err-${Date.now()}`,
            role: 'assistant',
            content: `${errorText} You can retry or explore the sections directly.`,
            timestamp: Date.now(),
            isError: true,
          },
        ]);
      } finally {
        setIsLoading(false);
      }
    },
    [isLoading, messages, pinnedState, shouldReduceMotion],
  );

  const handleKeyDown = (event: KeyboardEvent<HTMLTextAreaElement>) => {
    if (event.key === 'Enter' && !event.shiftKey) {
      event.preventDefault();
      void submitPrompt(input);
    }
  };

  const handleCopy = async (id: string, text: string) => {
    try {
      await navigator.clipboard.writeText(text);
      setCopiedId(id);
      window.setTimeout(() => {
        setCopiedId((prev) => (prev === id ? null : prev));
      }, 1800);
    } catch {
      // Clipboard API unavailable; ignore gracefully
    }
  };

  const handleSectionJump = (href: string) => {
    scrollToSection(href);
  };

  return (
    <div className="rn-nyra-root">
      {/* Open Chat Window */}
      <AnimatePresence>
        {isOpen && (
          <motion.section
            className="rn-nyra-window"
            role="dialog"
            aria-label="NYRA Portfolio Assistant"
            aria-modal="false"
            initial={
              shouldReduceMotion
                ? { opacity: 0 }
                : { opacity: 0, y: 18, scale: 0.96 }
            }
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={
              shouldReduceMotion
                ? { opacity: 0 }
                : { opacity: 0, y: 14, scale: 0.96 }
            }
            transition={{ duration: 0.28, ease: EASE_EDITORIAL }}
          >
            {/* Header */}
            <header className="rn-nyra-header">
              <div className="rn-nyra-identity">
                <div className="rn-nyra-avatar" aria-hidden="true">
                  <Sparkles size={16} />
                </div>
                <div className="rn-nyra-identity-copy">
                  <div className="rn-nyra-title-row">
                    <h2 className="rn-nyra-name">{NYRA_IDENTITY.name}</h2>
                    <span
                      className={`rn-nyra-status-pill ${
                        liveAiActive ? 'is-live' : 'is-local'
                      }`}
                    >
                      {liveAiActive && (
                        <span className="rn-nyra-status-dot" aria-hidden="true" />
                      )}
                      <span>
                        {liveAiActive ? 'Online' : 'Knowledge Mode'}
                      </span>
                    </span>
                  </div>
                  <p className="rn-nyra-role">{NYRA_IDENTITY.status}</p>
                </div>
              </div>

              <div className="rn-nyra-controls">
                <button
                  type="button"
                  className="rn-nyra-ctrl-btn"
                  aria-label="Minimize NYRA chat"
                  title="Minimize"
                  onClick={() => setIsOpen(false)}
                >
                  <Minus size={15} aria-hidden="true" />
                </button>
                <button
                  type="button"
                  className="rn-nyra-ctrl-btn"
                  aria-label="Close NYRA chat"
                  title="Close"
                  onClick={() => {
                    setIsOpen(false);
                    launcherRef.current?.focus();
                  }}
                >
                  <X size={15} aria-hidden="true" />
                </button>
              </div>
            </header>

            {/* Conversation Area */}
            <div className="rn-nyra-messages" aria-live="polite">
              {messages.map((msg, index) => {
                const isLatestAssistant =
                  msg.role === 'assistant' && index === messages.length - 1;

                return (
                  <motion.div
                    key={msg.id}
                    className={`rn-nyra-msg rn-nyra-msg--${msg.role} ${
                      msg.isError ? 'is-error' : ''
                    }`}
                    initial={
                      shouldReduceMotion ? false : { opacity: 0, y: 8 }
                    }
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.22, ease: EASE_EDITORIAL }}
                  >
                    <div className="rn-nyra-bubble">
                      <SafeMessageText text={msg.content} />

                      {msg.role === 'assistant' && !msg.isError && (
                        <div className="rn-nyra-bubble-actions">
                          {msg.sectionLink && (
                            <button
                              type="button"
                              className="rn-nyra-section-btn"
                              onClick={() =>
                                handleSectionJump(msg.sectionLink!.href)
                              }
                            >
                              <span>{msg.sectionLink.label}</span>
                              <ArrowUpRight size={12} aria-hidden="true" />
                            </button>
                          )}

                          <button
                            type="button"
                            className="rn-nyra-copy-btn"
                            aria-label="Copy response"
                            onClick={() => handleCopy(msg.id, msg.content)}
                          >
                            {copiedId === msg.id ? (
                              <>
                                <Check size={12} aria-hidden="true" />
                                <span>Copied</span>
                              </>
                            ) : (
                              <>
                                <Copy size={12} aria-hidden="true" />
                                <span>Copy</span>
                              </>
                            )}
                          </button>
                        </div>
                      )}

                      {msg.isError && lastFailedPrompt && isLatestAssistant && (
                        <div className="rn-nyra-bubble-actions">
                          <button
                            type="button"
                            className="rn-nyra-section-btn"
                            onClick={() => void submitPrompt(lastFailedPrompt)}
                          >
                            <RotateCcw size={12} aria-hidden="true" />
                            <span>Retry</span>
                          </button>
                        </div>
                      )}
                    </div>

                    {/* Follow-up / Suggested Question Chips */}
                    {isLatestAssistant &&
                      msg.followUps &&
                      msg.followUps.length > 0 &&
                      !isLoading && (
                        <div
                          className="rn-nyra-suggestions"
                          aria-label="Suggested questions"
                        >
                          {msg.followUps.map((question) => (
                            <button
                              key={question}
                              type="button"
                              className="rn-nyra-chip"
                              onClick={() => void submitPrompt(question)}
                            >
                              {question}
                            </button>
                          ))}
                        </div>
                      )}
                  </motion.div>
                );
              })}

              {isLoading && (
                <div
                  className="rn-nyra-msg rn-nyra-msg--assistant"
                  aria-label="NYRA is typing"
                >
                  <div className="rn-nyra-bubble rn-nyra-typing">
                    <span className="rn-nyra-dot" />
                    <span className="rn-nyra-dot" />
                    <span className="rn-nyra-dot" />
                  </div>
                </div>
              )}

              <div ref={messagesEndRef} />
            </div>

            {/* Input Form */}
            <form
              className="rn-nyra-input-bar"
              onSubmit={(e) => {
                e.preventDefault();
                void submitPrompt(input);
              }}
            >
              <label htmlFor="rn-nyra-textarea" className="sr-only">
                Ask NYRA a question about Shreya
              </label>
              <textarea
                id="rn-nyra-textarea"
                ref={textareaRef}
                rows={1}
                maxLength={MAX_MESSAGE_LENGTH}
                placeholder="Ask NYRA about Shreya..."
                value={input}
                onChange={(e) => setInput(e.target.value)}
                onKeyDown={handleKeyDown}
                className="rn-nyra-textarea"
                disabled={isLoading}
              />

              <button
                type="submit"
                className="rn-nyra-send-btn"
                aria-label="Send message"
                disabled={isLoading || !input.trim()}
              >
                <Send size={15} aria-hidden="true" />
              </button>
            </form>
          </motion.section>
        )}
      </AnimatePresence>

      {/* Closed Floating Launcher */}
      <div className="rn-nyra-launcher-wrap">
        <AnimatePresence>
          {!isOpen && isHovered && (
            <motion.div
              role="tooltip"
              className="rn-nyra-tooltip"
              initial={shouldReduceMotion ? { opacity: 0 } : { opacity: 0, x: 8 }}
              animate={{ opacity: 1, x: 0 }}
              exit={shouldReduceMotion ? { opacity: 0 } : { opacity: 0, x: 6 }}
              transition={{ duration: 0.18 }}
            >
              {NYRA_IDENTITY.tooltip}
            </motion.div>
          )}
        </AnimatePresence>

        <button
          ref={launcherRef}
          type="button"
          className={`rn-nyra-launcher ${isOpen ? 'is-open' : ''}`}
          aria-label={isOpen ? 'Close NYRA assistant' : NYRA_IDENTITY.tooltip}
          aria-expanded={isOpen}
          onClick={() => setIsOpen((prev) => !prev)}
          onMouseEnter={() => setIsHovered(true)}
          onMouseLeave={() => setIsHovered(false)}
          onFocus={() => setIsHovered(true)}
          onBlur={() => setIsHovered(false)}
        >
          <span className="rn-nyra-launcher-glow" aria-hidden="true" />
          <span className="rn-nyra-launcher-icon" aria-hidden="true">
            {isOpen ? <X size={20} /> : <Sparkles size={20} />}
          </span>
        </button>
      </div>
    </div>
  );
}
