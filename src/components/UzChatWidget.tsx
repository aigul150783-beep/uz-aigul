import { useState, useRef, useEffect, type FormEvent, type KeyboardEvent } from 'react';
import { MessageSquare, X, Send, RotateCcw } from 'lucide-react';

interface ChatMessage {
  id: string;
  role: 'user' | 'model';
  text: string;
}

const STARTER_PROMPTS = [
  'Эч качан ийне кармап көргөн эмесмин, үйрөнө аламбы?',
  'Керме жана шибеге саймасын кайсы модулдан үйрөнөм?',
  'Эне менен кыз чогуу катышса болобу?',
  'Токуган баштыкка кантип туура баа коём?',
];

const WELCOME_MESSAGE: ChatMessage = {
  id: 'welcome',
  role: 'model',
  text: 'Саламатсызбы! Мен «Уз аял» мектебинин кеңешчисимин. Курстун программасы, керме жана шибеге сайма, крючок токуу же кол эмгегин кирешеге айландыруу тууралуу каалаган сурооңузду бериңиз.',
};

export function UzChatWidget() {
  const [isOpen, setIsOpen] = useState(false);
  const [messages, setMessages] = useState<ChatMessage[]>([WELCOME_MESSAGE]);
  const [input, setInput] = useState('');
  const [isStreaming, setIsStreaming] = useState(false);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);

  const messagesEndRef = useRef<HTMLDivElement | null>(null);
  const inputRef = useRef<HTMLTextAreaElement | null>(null);
  const abortControllerRef = useRef<AbortController | null>(null);

  useEffect(() => {
    if (isOpen) {
      messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
    }
  }, [messages, isOpen]);

  useEffect(() => {
    if (isOpen) {
      const timer = setTimeout(() => {
        inputRef.current?.focus();
      }, 100);
      return () => clearTimeout(timer);
    }
  }, [isOpen]);

  useEffect(() => {
    return () => {
      abortControllerRef.current?.abort();
    };
  }, []);

  const handleReset = () => {
    abortControllerRef.current?.abort();
    setIsStreaming(false);
    setErrorMsg(null);
    setMessages([WELCOME_MESSAGE]);
    setInput('');
  };

  const sendMessage = async (textToSend: string) => {
    const trimmed = textToSend.trim();
    if (!trimmed || isStreaming) return;

    setErrorMsg(null);
    setInput('');

    const userMessage: ChatMessage = {
      id: `user-${Date.now()}`,
      role: 'user',
      text: trimmed,
    };

    const assistantId = `model-${Date.now() + 1}`;
    const historyPayload = messages
      .filter((m) => m.id !== 'welcome' && m.text.trim().length > 0)
      .map((m) => ({ role: m.role, text: m.text }));

    setMessages((prev) => [
      ...prev,
      userMessage,
      { id: assistantId, role: 'model', text: '' },
    ]);
    setIsStreaming(true);

    const controller = new AbortController();
    abortControllerRef.current = controller;

    try {
      const response = await fetch('/api/chat', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          message: trimmed,
          history: historyPayload,
        }),
        signal: controller.signal,
      });

      if (!response.ok) {
        let serverError = 'Жооп алууда ката кетти.';
        try {
          const errJson = (await response.json()) as { error?: string };
          if (errJson.error) serverError = errJson.error;
        } catch {
          // ignore parse error
        }
        throw new Error(serverError);
      }

      if (!response.body) {
        throw new Error('Серверден маалымат агымы келген жок.');
      }

      const reader = response.body.getReader();
      const decoder = new TextDecoder('utf-8');
      let buffer = '';

      const processEvent = (eventText: string) => {
        const lines = eventText.split(/\r?\n/);
        for (const line of lines) {
          if (!line.startsWith('data: ')) continue;
          const payload = line.slice(6).trim();
          if (payload === '[DONE]') continue;

          const parsed = JSON.parse(payload) as { text?: string; error?: string };
          if (parsed.error) {
            throw new Error(parsed.error);
          }
          if (parsed.text) {
            setMessages((prev) =>
              prev.map((msg) =>
                msg.id === assistantId
                  ? { ...msg, text: msg.text + parsed.text }
                  : msg
              )
            );
          }
        }
      };

      while (true) {
        const { done, value } = await reader.read();
        if (done) break;

        buffer += decoder.decode(value, { stream: true });
        const events = buffer.split(/\r?\n\r?\n/);
        buffer = events.pop() ?? '';

        for (const event of events) {
          if (event.trim()) {
            processEvent(event);
          }
        }
      }

      buffer += decoder.decode();
      if (buffer.trim()) {
        processEvent(buffer);
      }
    } catch (err: unknown) {
      if (err instanceof Error && err.name === 'AbortError') {
        return;
      }
      const message =
        err instanceof Error
          ? err.message
          : 'Байланыш үзүлдү. Кайра аракет кылып көрүңүз.';
      setErrorMsg(message);
      setMessages((prev) =>
        prev.filter((msg) => !(msg.id === assistantId && msg.text.trim() === ''))
      );
    } finally {
      setIsStreaming(false);
    }
  };

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    void sendMessage(input);
  };

  const handleKeyDown = (e: KeyboardEvent<HTMLTextAreaElement>) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault();
      void sendMessage(input);
    }
  };

  const renderFormattedText = (text: string) => {
    const parts = text.split(/(\*\*[^*]+\*\*)/g);
    return parts.map((part, idx) => {
      if (part.startsWith('**') && part.endsWith('**') && part.length > 4) {
        return (
          <strong key={idx} className="font-semibold">
            {part.slice(2, -2)}
          </strong>
        );
      }
      return <span key={idx}>{part}</span>;
    });
  };

  return (
    <>
      {!isOpen && (
        <button
          type="button"
          onClick={() => setIsOpen(true)}
          aria-label="Уз кеңешчи чат-ботун ачуу"
          className="fixed bottom-4 right-4 z-40 inline-flex h-11 items-center gap-2.5 rounded-lg border border-[#E5DEC9] bg-[#1C1917] px-4 text-xs font-medium text-[#FBF9F5] shadow-lg transition-colors hover:bg-[#8C2D2D] whitespace-nowrap shrink-0"
        >
          <MessageSquare className="h-4 w-4 shrink-0" aria-hidden="true" />
          <span>Уз кеңешчи</span>
        </button>
      )}

      {isOpen && (
        <section
          role="dialog"
          aria-modal="false"
          aria-label="Уз кеңешчи чат-боту"
          className="fixed bottom-4 right-4 z-50 flex h-[min(580px,calc(100vh-5.5rem))] w-[min(410px,calc(100vw-2rem))] flex-col overflow-hidden rounded-xl border border-[#D6CEBE] bg-[#FBF9F5] shadow-2xl"
        >
          {/* Chat Header */}
          <div className="flex items-center justify-between gap-4 border-b border-[#E5DEC9] bg-[#F3EFE6] px-5 py-3.5">
            <div>
              <h2 className="font-serif text-xl font-semibold text-[#1C1917]">
                Уз кеңешчи
              </h2>
              <p className="text-xs text-[#57534E]">
                Курс, сайма, токуу жана баа коюу боюнча суроолор
              </p>
            </div>
            <div className="flex items-center gap-1 shrink-0">
              <button
                type="button"
                onClick={handleReset}
                title="Маекти жаңылоо"
                aria-label="Маекти жаңылоо"
                className="rounded-lg p-2 text-[#57534E] transition-colors hover:bg-white hover:text-[#1C1917]"
              >
                <RotateCcw className="h-4 w-4" aria-hidden="true" />
              </button>
              <button
                type="button"
                onClick={() => setIsOpen(false)}
                title="Чатты жабуу"
                aria-label="Чатты жабуу"
                className="rounded-lg p-2 text-[#57534E] transition-colors hover:bg-white hover:text-[#1C1917]"
              >
                <X className="h-4 w-4" aria-hidden="true" />
              </button>
            </div>
          </div>

          {/* Messages Area */}
          <div className="flex-1 overflow-y-auto px-4 py-4 space-y-4">
            {messages.map((msg) => (
              <div
                key={msg.id}
                className={`flex ${msg.role === 'user' ? 'justify-end' : 'justify-start'}`}
              >
                <div
                  className={`max-w-[85%] rounded-xl px-4 py-3 text-sm leading-relaxed whitespace-pre-wrap ${
                    msg.role === 'user'
                      ? 'bg-[#1C1917] text-[#FBF9F5]'
                      : 'border border-[#E5DEC9] bg-white text-[#1C1917]'
                  }`}
                >
                  {msg.text ? (
                    renderFormattedText(msg.text)
                  ) : (
                    <span className="text-xs text-[#57534E]">Жооп даярдалууда...</span>
                  )}
                </div>
              </div>
            ))}

            {messages.length === 1 && !isStreaming && (
              <div className="pt-2">
                <p className="mb-2 text-xs font-medium text-[#57534E]">
                  Көп берилүүчү суроолор:
                </p>
                <div className="flex flex-col gap-2">
                  {STARTER_PROMPTS.map((prompt) => (
                    <button
                      key={prompt}
                      type="button"
                      onClick={() => void sendMessage(prompt)}
                      className="rounded-lg border border-[#E5DEC9] bg-white px-3.5 py-2.5 text-left text-xs font-medium text-[#1C1917] transition-colors hover:border-[#8C2D2D] hover:text-[#8C2D2D]"
                    >
                      {prompt}
                    </button>
                  ))}
                </div>
              </div>
            )}

            {errorMsg && (
              <div
                role="alert"
                className="rounded-lg border border-[#8C2D2D]/30 bg-[#8C2D2D]/5 px-3.5 py-2.5 text-xs text-[#8C2D2D]"
              >
                {errorMsg}
              </div>
            )}

            <div ref={messagesEndRef} />
          </div>

          {/* Input Form */}
          <form
            onSubmit={handleSubmit}
            className="border-t border-[#E5DEC9] bg-white p-3"
          >
            <div className="flex items-end gap-2">
              <textarea
                ref={inputRef}
                rows={1}
                value={input}
                onChange={(e) => setInput(e.target.value)}
                onKeyDown={handleKeyDown}
                placeholder="Сурооңузду жазыңыз..."
                aria-label="Чат-ботко билдирүү"
                disabled={isStreaming}
                className="max-h-28 min-h-[40px] flex-1 resize-none rounded-lg border border-[#E5DEC9] bg-[#FBF9F5] px-3.5 py-2.5 text-sm text-[#1C1917] placeholder:text-[#A8A29E] focus:border-[#8C2D2D] focus:outline-none disabled:opacity-60"
              />
              <button
                type="submit"
                disabled={isStreaming || input.trim().length === 0}
                aria-label="Жөнөтүү"
                className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-[#8C2D2D] text-white transition-colors hover:bg-[#732222] disabled:cursor-not-allowed disabled:opacity-45"
              >
                <Send className="h-4 w-4" aria-hidden="true" />
              </button>
            </div>
          </form>
        </section>
      )}
    </>
  );
}
