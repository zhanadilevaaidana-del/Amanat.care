'use client';

import { useState } from 'react';
import { createClient } from '@/lib/supabase/client';
import { reachGoal, GOALS } from '@/lib/analytics';
import { format } from '@/lib/locales';
import ru from '@/dictionaries/ru.json';

const CITY_VALUES = ['Алматы', 'Астана', 'Шымкент'];
const SPECIALTY_VALUES = ['Сиделка', 'Медсестра', 'Медкомпаньон'];
const ALLOWED_SEGMENTS = ['families', 'caregivers'];

const fieldClass =
  'w-full border border-[#d3e2df] bg-[#f3f7f6] rounded-xl px-3.5 py-2.5 focus-visible:outline-2 focus-visible:outline-[#1f7a6d]';

export default function CareRequestModal({
  isOpen,
  onClose,
  specialist = null,
  currentUser = null,
  t = { form: ru.form, specialties: ru.specialties, cities: ru.cities },
  variant = 'modal',
  segment = null,
}) {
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

  const isInline = variant === 'inline';
  const { form } = t;
  const safeSegment = ALLOWED_SEGMENTS.includes(segment) ? segment : null;

  if (!isInline && !isOpen) return null;

  async function handleSubmit(e) {
    e.preventDefault();
    setError('');

    if (contactPhone.replace(/\D/g, '').length < 10) {
      setError(form.phoneError);
      return;
    }

    setSubmitting(true);
    // Источник заявки (?segment=...) дописывается в конец поля notes, чтобы не менять схему таблицы.
    const trimmedNotes = notes.trim();
    const notesWithSource = safeSegment
      ? `${trimmedNotes}${trimmedNotes ? '\n\n' : ''}[segment: ${safeSegment}]`
      : trimmedNotes;

    // Клиент создаётся при отправке: форма теперь встроена в страницу и не должна падать при рендере.
    const supabase = createClient();
    const { error: insertError } = await supabase.from('care_requests').insert({
      family_id: currentUser?.id || null,
      specialist_id: specialist?.id || null,
      contact_name: contactName.trim(),
      contact_phone: contactPhone.trim(),
      city,
      needed_specialty: neededSpecialty,
      preferred_date: preferredDate || null,
      schedule_info: scheduleInfo.trim(),
      notes: notesWithSource,
    });

    setSubmitting(false);
    if (insertError) {
      setError(form.submitError);
      return;
    }
    reachGoal(GOALS.formSubmit, {
      segment: safeSegment || 'none',
      type: specialist ? 'specialist' : 'general',
    });
    setSent(true);
  }

  function handleClose() {
    setSent(false);
    onClose?.();
  }

  const specialistName = specialist?.profiles?.full_name;

  const content = sent ? (
    <div className="py-8 text-center flex flex-col items-center gap-3" role="status">
      <div className="w-12 h-12 rounded-full bg-[#e1efec] text-[#1f7a6d] grid place-items-center text-xl font-bold" aria-hidden="true">
        ✓
      </div>
      <h3 className="text-xl font-bold">{form.sentTitle}</h3>
      <p className="text-sm text-[#58727a] leading-relaxed">
        {specialist ? format(form.sentSpecialist, { name: specialistName }) : form.sentGeneral}
      </p>
      {!isInline && (
        <button
          onClick={handleClose}
          className="px-6 py-2.5 rounded-full bg-[#1f7a6d] text-white font-medium cursor-pointer"
        >
          {form.done}
        </button>
      )}
    </div>
  ) : (
    <form onSubmit={handleSubmit} className="flex flex-col gap-3.5">
      {!isInline && (
        <h3 className="text-xl font-bold">
          {specialist ? format(form.titleSpecialist, { name: specialistName }) : form.titleGeneral}
        </h3>
      )}

      <div>
        <label htmlFor={`${variant}-name`} className="block text-sm text-[#58727a] mb-1">{form.name}</label>
        <input
          id={`${variant}-name`}
          required
          autoComplete="name"
          value={contactName}
          onChange={(e) => setContactName(e.target.value)}
          className={fieldClass}
        />
      </div>

      <div>
        <label htmlFor={`${variant}-phone`} className="block text-sm text-[#58727a] mb-1">{form.phone}</label>
        <input
          id={`${variant}-phone`}
          required
          type="tel"
          autoComplete="tel"
          placeholder="+7 7XX XXX XX XX"
          value={contactPhone}
          onChange={(e) => setContactPhone(e.target.value)}
          className={fieldClass}
        />
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
        <div>
          <label htmlFor={`${variant}-city`} className="block text-sm text-[#58727a] mb-1">{form.city}</label>
          <select id={`${variant}-city`} value={city} onChange={(e) => setCity(e.target.value)} className={fieldClass}>
            {CITY_VALUES.map((value) => (
              <option key={value} value={value}>{t.cities?.[value] || value}</option>
            ))}
          </select>
        </div>
        <div>
          <label htmlFor={`${variant}-specialty`} className="block text-sm text-[#58727a] mb-1">{form.specialty}</label>
          <select
            id={`${variant}-specialty`}
            value={neededSpecialty}
            onChange={(e) => setNeededSpecialty(e.target.value)}
            className={fieldClass}
          >
            {SPECIALTY_VALUES.map((value) => (
              <option key={value} value={value}>{t.specialties?.[value] || value}</option>
            ))}
          </select>
        </div>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
        <div>
          <label htmlFor={`${variant}-date`} className="block text-sm text-[#58727a] mb-1">{form.date}</label>
          <input
            id={`${variant}-date`}
            type="date"
            value={preferredDate}
            onChange={(e) => setPreferredDate(e.target.value)}
            className={fieldClass}
          />
        </div>
        <div>
          <label htmlFor={`${variant}-schedule`} className="block text-sm text-[#58727a] mb-1">{form.schedule}</label>
          <input
            id={`${variant}-schedule`}
            placeholder={form.schedulePlaceholder}
            value={scheduleInfo}
            onChange={(e) => setScheduleInfo(e.target.value)}
            className={fieldClass}
          />
        </div>
      </div>

      <div>
        <label htmlFor={`${variant}-notes`} className="block text-sm text-[#58727a] mb-1">{form.notes}</label>
        <textarea
          id={`${variant}-notes`}
          rows={3}
          placeholder={form.notesPlaceholder}
          value={notes}
          onChange={(e) => setNotes(e.target.value)}
          className={fieldClass}
        />
      </div>

      {error && <p className="text-sm text-[#b3392f]" role="alert">{error}</p>}

      <button
        disabled={submitting}
        className="w-full py-3 rounded-full bg-[#1f7a6d] hover:bg-[#16594f] text-white font-medium cursor-pointer disabled:opacity-70"
      >
        {submitting ? form.submitting : form.submit}
      </button>
    </form>
  );

  if (isInline) return content;

  return (
    <div className="fixed inset-0 z-50 bg-black/50 flex items-center justify-center p-4">
      <div role="dialog" aria-modal="true" className="bg-white rounded-2xl max-w-lg w-full p-6 relative max-h-[90vh] overflow-y-auto">
        <button
          onClick={handleClose}
          className="absolute right-4 top-4 text-2xl text-[#58727a] hover:text-[#12313a] cursor-pointer"
          aria-label={form.close}
        >
          ×
        </button>
        {content}
      </div>
    </div>
  );
}
