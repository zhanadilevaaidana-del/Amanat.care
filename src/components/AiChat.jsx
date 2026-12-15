'use client';

import { useState, useRef, useEffect } from 'react';
import Link from 'next/link';

export default function AiChat({ locale, dictionary }) {
  const text = dictionary.chat;
  const [open, setOpen] = useState(false);
  const [messages, setMessages] = useState([{ role: 'assistant', content: text.greeting, specialists: [] }]);
  const [input, setInput] = useState('');
  const [loading, setLoading] = useState(false);
  const endRef = useRef(null);

  useEffect(() => {
    endRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages, loading, open]);

  async function send(e) {
    e.preventDefault();
    const text = input.trim();
    if (!text || loading) return;

    const next = [...messages, { role: 'user', content: text }];
    setMessages(next);
    setInput('');
    setLoading(true);

    try {
      const res = await fetch('/api/chat', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'x-amanat-locale': locale,
        },
        body: JSON.stringify({
          messages: next.map((m) => ({ role: m.role, content: m.content })),
        }),
      });
      const data = await res.json();
      setMessages([...next, { role: 'assistant', content: data.reply, specialists: data.specialists || [] }]);
    } catch {
      setMessages([...next, { role: 'assistant', content: text.noConnection, specialists: [] }]);
    }
    setLoading(false);
  }

  return (
    <>
      {!open && (
        <button
          onClick={() => setOpen(true)}
          className="fixed bottom-5 right-5 z-40 px-5 py-3 rounded-full bg-[#1f7a6d] text-white font-medium shadow-lg hover:bg-[#16594f] cursor-pointer"
        >
          {text.button}
        </button>
      )}

      {open && (
        <div className="fixed bottom-5 right-5 z-50 w-[calc(100vw-2.5rem)] max-w-sm h-[32rem] max-h-[80vh] bg-white rounded-2xl shadow-2xl border border-[#d3e2df] flex flex-col">
          <div className="flex items-center justify-between px-4 py-3 border-b border-[#d3e2df]">
            <div>
              <div className="font-bold text-sm">{text.title}</div>
              <div className="text-xs text-[#58727a]">{text.subtitle}</div>
            </div>
            <button
              onClick={() => setOpen(false)}
              className="text-2xl text-[#58727a] hover:text-[#12313a] cursor-pointer"
              aria-label={dictionary.common.close}
            >
              ×
            </button>
          </div>

          <div className="flex-1 overflow-y-auto p-3 space-y-3 bg-[#f3f7f6]">
            {messages.map((m, i) => (
              <div key={i} className={m.role === 'user' ? 'flex justify-end' : 'flex flex-col items-start gap-2'}>
                <div
                  className={`max-w-[85%] px-3.5 py-2 rounded-2xl text-sm whitespace-pre-wrap ${
                    m.role === 'user' ? 'bg-[#1f7a6d] text-white' : 'bg-white border border-[#d3e2df]'
                  }`}
                >
                  {m.content}
                </div>
                {m.specialists?.map((s) => (
                  <Link
                    key={s.id}
                    href={`/${locale}/specialists/${s.id}`}
                    className="block w-[85%] bg-white border border-[#d3e2df] rounded-xl p-3 hover:border-[#1f7a6d]"
                  >
                    <div className="font-medium text-sm">{s.name}</div>
                    <div className="text-xs text-[#58727a]">
                      {dictionary.common.specialties[s.specialty] || s.specialty} · {dictionary.common.cities[s.city] || s.city} · {s.experience_years} {dictionary.catalog.years}
                    </div>
                    <div className="text-xs mt-1">
                      {s.hourly_rate} ₸{dictionary.catalog.hour} · ★ {s.rating}
                    </div>
                    <div className="text-xs text-[#1f7a6d] mt-1">{text.openProfile}</div>
                  </Link>
                ))}
              </div>
            ))}
            {loading && <div className="text-xs text-[#58727a]">{text.typing}</div>}
            <div ref={endRef} />
          </div>

          <form onSubmit={send} className="p-3 border-t border-[#d3e2df] flex gap-2">
            <input
              value={input}
              onChange={(e) => setInput(e.target.value)}
              placeholder={text.placeholder}
              maxLength={500}
              className="flex-1 border border-[#d3e2df] bg-[#f3f7f6] rounded-full px-4 py-2 text-sm outline-none"
            />
            <button
              type="submit"
              disabled={loading || !input.trim()}
              className="px-4 py-2 rounded-full bg-[#1f7a6d] text-white text-sm font-medium disabled:opacity-50 cursor-pointer"
            >
              →
            </button>
          </form>
          <div className="px-3 pb-2 text-[10px] text-[#58727a] text-center">
            {text.disclaimer}
          </div>
        </div>
      )}
    </>
  );
}
