import { useEffect, useRef, useState, type FormEvent } from 'react';
import { useNavigate } from 'react-router-dom';
import { X, Send, ArrowUpRight } from 'lucide-react';
import {
  SUGGESTED_QUESTIONS,
  answerWithPurrSight,
  type PurrSightMessage,
} from '../utils/purrSightAi';
import { SAMPLE_DATA_LABEL, formatINRCompact } from '../data/properties';
import { notifyTypingActivity } from './HappyEffects';

interface PurrSightAIChatProps {
  isOpen: boolean;
  onOpenChange: (open: boolean) => void;
}

const INITIAL_MESSAGES: PurrSightMessage[] = [
  {
    id: 'welcome',
    sender: 'assistant',
    text: `Meow! I'm PurrSight AI — PropCat's insight whisker. Ask me about Jaipur homes, neighbourhood comparisons, rental yields, ₹15L–₹6Cr budgets, or score math.`,
  },
];

function CatAvatar({ size = 24 }: { size?: number }) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 36 36"
      fill="none"
      aria-hidden="true"
      className="shrink-0"
    >
      <path d="M8 14 L9.5 4.5 L16 10.5 Z" fill="#1B1F1D" stroke="#FFD6E0" strokeWidth="1" strokeLinejoin="round" />
      <path d="M28 14 L26.5 4.5 L20 10.5 Z" fill="#1B1F1D" stroke="#FFD6E0" strokeWidth="1" strokeLinejoin="round" />
      <path d="M9.8 12 L10.6 6.8 L14 10.2 Z" fill="#FFD6E0" />
      <path d="M26.2 12 L25.4 6.8 L22 10.2 Z" fill="#FFD6E0" />
      <circle cx="18" cy="19.5" r="10.5" fill="#1B1F1D" stroke="#FFD6E0" strokeWidth="1.2" />
      <ellipse cx="13.8" cy="18.5" rx="2.1" ry="2.2" fill="#9AF0CE" />
      <circle cx="13.8" cy="18.6" r="1" fill="#141816" />
      <circle cx="14.4" cy="17.8" r="0.5" fill="#FFFFFF" />
      <ellipse cx="22.2" cy="18.5" rx="2.1" ry="2.2" fill="#9AF0CE" />
      <circle cx="22.2" cy="18.6" r="1" fill="#141816" />
      <circle cx="22.8" cy="17.8" r="0.5" fill="#FFFFFF" />
      <path d="M16.7 21.5 H19.3 L18 23.1 Z" fill="#E86A92" />
    </svg>
  );
}

export function PurrSightAIChat({ isOpen, onOpenChange }: PurrSightAIChatProps) {
  const navigate = useNavigate();
  const [messages, setMessages] = useState<PurrSightMessage[]>(INITIAL_MESSAGES);
  const [input, setInput] = useState('');
  const scrollRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    if (isOpen && scrollRef.current) {
      scrollRef.current.scrollTop = scrollRef.current.scrollHeight;
    }
  }, [messages, isOpen]);

  useEffect(() => {
    if (!isOpen) return;
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onOpenChange(false);
    };
    window.addEventListener('keydown', handleKey);
    return () => window.removeEventListener('keydown', handleKey);
  }, [isOpen, onOpenChange]);

  const askQuestion = (questionText: string) => {
    const trimmed = questionText.trim();
    if (!trimmed) return;

    const userMsg: PurrSightMessage = {
      id: `user-${Date.now()}`,
      sender: 'user',
      text: trimmed,
    };

    const reply = answerWithPurrSight(trimmed);
    const botMsg: PurrSightMessage = {
      id: `bot-${Date.now() + 1}`,
      sender: 'assistant',
      text: reply.text,
      highlights: reply.highlights,
      matchedProperties: reply.matchedProperties,
    };

    setMessages((prev) => [...prev, userMsg, botMsg]);
    setInput('');
  };

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    askQuestion(input);
  };

  return (
    <>
      {!isOpen && (
        <button
          type="button"
          onClick={() => onOpenChange(true)}
          aria-label="Open PurrSight AI property assistant"
          className="btn-happy fixed bottom-4 right-4 sm:bottom-5 sm:right-5 z-40 h-12 pl-3 pr-5 rounded-full bg-[#E86A92] hover:bg-[#D6557F] text-white shadow-[0_12px_30px_-8px_rgba(232,106,146,0.58)] inline-flex items-center gap-2.5 text-sm font-semibold transition-all duration-200 hover:-translate-y-0.5 motion-reduce:hover:translate-y-0 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#E86A92] focus-visible:ring-offset-2"
        >
          <span className="w-7 h-7 rounded-full bg-[#FFFBF0] flex items-center justify-center">
            <CatAvatar size={22} />
          </span>
          <span className="whitespace-nowrap">PurrSight AI</span>
        </button>
      )}

      {isOpen && (
        <div
          role="dialog"
          aria-label="PurrSight AI Jaipur Property Assistant"
          className="fixed bottom-4 right-4 sm:bottom-6 sm:right-6 z-50 w-[calc(100vw-2rem)] sm:w-[410px] max-h-[82vh] bg-[#FFFBF0] rounded-3xl border border-[#E86A92]/30 shadow-2xl flex flex-col overflow-hidden page-fade-up"
        >
          <div className="px-5 py-4 bg-gradient-to-r from-[#E86A92] to-[#D95983] text-white flex items-center justify-between gap-3">
            <div className="flex items-center gap-2.5">
              <span className="w-8 h-8 rounded-full bg-[#FFFBF0] flex items-center justify-center shrink-0">
                <CatAvatar size={24} />
              </span>
              <div>
                <div className="text-sm font-semibold">PurrSight AI</div>
                <div className="text-[11px] text-[#FFF3C4]">
                  PropCat Insights · {SAMPLE_DATA_LABEL}
                </div>
              </div>
            </div>
            <button
              type="button"
              onClick={() => onOpenChange(false)}
              aria-label="Close PurrSight AI chat"
              className="w-8 h-8 rounded-full hover:bg-white/20 inline-flex items-center justify-center transition-colors cursor-pointer"
            >
              <X className="w-4 h-4" />
            </button>
          </div>

          <div
            ref={scrollRef}
            className="flex-1 overflow-y-auto p-4 space-y-3.5 bg-gradient-to-b from-[#FFF3C4]/35 to-[#FFFBF0] min-h-[240px] max-h-[370px]"
          >
            {messages.map((msg) => (
              <div
                key={msg.id}
                className={`flex ${msg.sender === 'user' ? 'justify-end' : 'justify-start'}`}
              >
                <div
                  className={`max-w-[90%] rounded-2xl px-3.5 py-2.5 text-xs sm:text-[13px] leading-relaxed ${
                    msg.sender === 'user'
                      ? 'bg-[#E86A92] text-white rounded-br-sm'
                      : 'bg-white border border-[#4A2F27]/12 text-[#4A2F27] rounded-bl-sm shadow-xs'
                  }`}
                >
                  <p>{msg.text}</p>
                  {msg.highlights && msg.highlights.length > 0 && (
                    <ul className="mt-2 pt-2 border-t border-[#4A2F27]/10 space-y-1 text-[11px] text-[#6A4A40] tabular-nums">
                      {msg.highlights.map((line, i) => (
                        <li key={i}>{line}</li>
                      ))}
                    </ul>
                  )}

                  {msg.matchedProperties && msg.matchedProperties.length > 0 && (
                    <div className="mt-2.5 pt-2 border-t border-[#4A2F27]/10 flex flex-wrap gap-1.5">
                      {msg.matchedProperties.map((prop) => (
                        <button
                          key={prop.id}
                          type="button"
                          onClick={() => {
                            onOpenChange(false);
                            navigate(`/property/${prop.id}`);
                          }}
                          className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full bg-[#FFD6E0]/70 hover:bg-[#E86A92] text-[#4A2F27] hover:text-white text-[11px] font-semibold transition-colors cursor-pointer"
                        >
                          <span>
                            {prop.title} ({formatINRCompact(prop.price)})
                          </span>
                          <ArrowUpRight className="w-3 h-3" />
                        </button>
                      ))}
                    </div>
                  )}
                </div>
              </div>
            ))}
          </div>

          <div className="px-4 py-3 bg-[#FFFBF0] border-t border-[#4A2F27]/10">
            <div className="text-[11px] font-semibold text-[#7A564B] mb-2">
              Suggested questions
            </div>
            <div className="flex flex-wrap gap-1.5">
              {SUGGESTED_QUESTIONS.map((q) => (
                <button
                  key={q}
                  type="button"
                  onClick={() => askQuestion(q)}
                  className="text-left text-[11px] font-medium px-3 py-1.5 rounded-full bg-[#FFF3C4]/70 hover:bg-[#FFD6E0] text-[#4A2F27] border border-[#4A2F27]/10 transition-colors cursor-pointer"
                >
                  {q}
                </button>
              ))}
            </div>
          </div>

          <form
            onSubmit={handleSubmit}
            className="p-3.5 bg-[#FFFBF0] border-t border-[#4A2F27]/10 flex items-center gap-2"
          >
            <input
              type="text"
              value={input}
              onChange={(e) => {
                setInput(e.target.value);
                notifyTypingActivity();
              }}
              placeholder="Ask PurrSight AI about yields, villas, or ₹15L–₹6Cr..."
              aria-label="Ask PurrSight AI a question"
              className="flex-1 h-10 px-4 rounded-full bg-white border border-[#4A2F27]/15 text-xs sm:text-sm text-[#4A2F27] placeholder:text-[#967367] focus:outline-none focus:ring-2 focus:ring-[#E86A92]"
            />
            <button
              type="submit"
              aria-label="Send message"
              className="btn-happy w-10 h-10 rounded-full bg-[#E86A92] hover:bg-[#D6557F] text-white inline-flex items-center justify-center shrink-0 cursor-pointer"
            >
              <Send className="w-4 h-4" />
            </button>
          </form>
        </div>
      )}
    </>
  );
}
