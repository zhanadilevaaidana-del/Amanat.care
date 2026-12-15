'use client';

import { useState } from 'react';
import { createClient } from '@/lib/supabase/client';
import { useI18n } from './I18nProvider';

export default function CareRequestModal({ isOpen, onClose, specialist = null, currentUser = null }) {
  const { dictionary } = useI18n();
  const text = dictionary.request;
  const [contactName, setContactName] = useState('');
  const [contactPhone, setContactPhone] = useState('');
  const [city, setCity] = useState(specialist?.city || 'Алматы');
  const [neededSpecialty, setNeededSpecialty] = useState(specialist?.specialty || 'Сиделка');
  const [preferredDate, setPreferredDate] = useState('');
  const [scheduleInfo, setScheduleInfo] = useState('');
  const [notes, setNotes] = useState('');
  const [submitting, setSubmitting] = useState(false);
  const [sent, setSent] = useState(false);
  const [error, setError] = useState('');

  if (!isOpen) return null;

  const supabase = createClient();

  async function handleSubmit(e) {
    e.preventDefault();
    setError('');

    if (contactPhone.replace(/\D/g, '').length < 10) {
      setError(text.invalidPhone);
      return;
    }

    setSubmitting(true);
    const { error: insertError } = await supabase.from('care_requests').insert({
      family_id: currentUser?.id || null,
      specialist_id: specialist?.id || null,
      contact_name: contactName.trim(),
      contact_phone: contactPhone.trim(),
      city,
      needed_specialty: neededSpecialty,
      preferred_date: preferredDate || null,
      schedule_info: scheduleInfo.trim(),
      notes: notes.trim(),
    });

    setSubmitting(false);
    if (insertError) {
      setError(text.sendError);
      return;
    }
    setSent(true);
  }

  return (
    <div className="fixed inset-0 z-50 bg-black/50 flex items-center justify-center p-4">
      <div className="bg-white rounded-2xl max-w-lg w-full p-6 relative max-h-[90vh] overflow-y-auto">
        <button
          onClick={() => { setSent(false); onClose(); }}
          className="absolute right-4 top-4 text-2xl text-[#58727a] hover:text-[#12313a] cursor-pointer"
          aria-label={dictionary.common.close}
        >
          ×
        </button>

        {sent ? (
          <div className="py-8 text-center space-y-3">
            <div className="w-12 h-12 rounded-full bg-[#e1efec] text-[#1f7a6d] grid place-items-center mx-auto text-xl font-bold">
              ✓
            </div>
            <h3 className="text-xl font-bold">{text.successTitle}</h3>
            <p className="text-sm text-[#58727a]">
              {specialist
                ? text.specialistSent.replace('{name}', specialist.profiles?.full_name || '')
                : text.generalSent}
            </p>
            <button
              onClick={() => { setSent(false); onClose(); }}
              className="px-6 py-2.5 rounded-full bg-[#1f7a6d] text-white font-medium cursor-pointer"
            >
              {text.done}
            </button>
          </div>
        ) : (
          <form onSubmit={handleSubmit} className="space-y-3.5">
            <h3 className="text-xl font-bold">
              {specialist
                ? text.toSpecialist.replace('{name}', specialist.profiles?.full_name || '')
                : text.title}
            </h3>

            <div>
              <label className="block text-sm text-[#58727a] mb-1">{text.name}</label>
              <input
                required
                value={contactName}
                onChange={(e) => setContactName(e.target.value)}
                className="w-full border border-[#d3e2df] bg-[#f3f7f6] rounded-xl px-3.5 py-2.5"
              />
            </div>

            <div>
              <label className="block text-sm text-[#58727a] mb-1">{text.phone}</label>
              <input
                required
                type="tel"
                placeholder="+7 7XX XXX XX XX"
                value={contactPhone}
                onChange={(e) => setContactPhone(e.target.value)}
                className="w-full border border-[#d3e2df] bg-[#f3f7f6] rounded-xl px-3.5 py-2.5"
              />
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              <div>
                <label className="block text-sm text-[#58727a] mb-1">{dictionary.common.city}</label>
                <select
                  value={city}
                  onChange={(e) => setCity(e.target.value)}
                  className="w-full border border-[#d3e2df] bg-[#f3f7f6] rounded-xl px-3.5 py-2.5"
                >
                  {Object.entries(dictionary.common.cities).map(([value, label]) => (
                    <option key={value} value={value}>{label}</option>
                  ))}
                </select>
              </div>
              <div>
                <label className="block text-sm text-[#58727a] mb-1">{text.whoNeeded}</label>
                <select
                  value={neededSpecialty}
                  onChange={(e) => setNeededSpecialty(e.target.value)}
                  className="w-full border border-[#d3e2df] bg-[#f3f7f6] rounded-xl px-3.5 py-2.5"
                >
                  {Object.entries(dictionary.common.specialties).map(([value, label]) => (
                    <option key={value} value={value}>{label}</option>
                  ))}
                </select>
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              <div>
                <label className="block text-sm text-[#58727a] mb-1">{text.startDate}</label>
                <input
                  type="date"
                  value={preferredDate}
                  onChange={(e) => setPreferredDate(e.target.value)}
                  className="w-full border border-[#d3e2df] bg-[#f3f7f6] rounded-xl px-3.5 py-2.5"
                />
              </div>
              <div>
                <label className="block text-sm text-[#58727a] mb-1">{text.schedule}</label>
                <input
                  placeholder={text.schedulePlaceholder}
                  value={scheduleInfo}
                  onChange={(e) => setScheduleInfo(e.target.value)}
                  className="w-full border border-[#d3e2df] bg-[#f3f7f6] rounded-xl px-3.5 py-2.5"
                />
              </div>
            </div>

            <div>
              <label className="block text-sm text-[#58727a] mb-1">{text.careDetails}</label>
              <textarea
                rows={3}
                placeholder={text.carePlaceholder}
                value={notes}
                onChange={(e) => setNotes(e.target.value)}
                className="w-full border border-[#d3e2df] bg-[#f3f7f6] rounded-xl px-3.5 py-2.5"
              />
            </div>

            {error && <p className="text-sm text-[#b3392f]">{error}</p>}

            <button
              disabled={submitting}
              className="w-full py-3 rounded-full bg-[#1f7a6d] hover:bg-[#16594f] text-white font-medium cursor-pointer"
            >
              {submitting ? text.sending : text.submit}
            </button>
          </form>
        )}
      </div>
    </div>
  );
}
