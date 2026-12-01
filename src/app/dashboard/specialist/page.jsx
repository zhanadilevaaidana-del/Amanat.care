'use client';

import { useEffect, useState } from 'react';
import { createClient } from '@/lib/supabase/client';

const DOC_LABELS = {
  id_card: 'Удостоверение личности',
  diploma: 'Диплом / медицинский сертификат',
  criminal_record: 'Справка об отсутствии судимости',
};

export default function SpecialistDashboard() {
  const supabase = createClient();

  const [userId, setUserId] = useState(null);
  const [fullName, setFullName] = useState('');
  const [phone, setPhone] = useState('');
  const [specialty, setSpecialty] = useState('Сиделка');
  const [city, setCity] = useState('Алматы');
  const [experienceYears, setExperienceYears] = useState(3);
  const [hourlyRate, setHourlyRate] = useState(2500);
  const [skillsText, setSkillsText] = useState('');
  const [about, setAbout] = useState('');
  const [status, setStatus] = useState('pending');
  const [rejectionReason, setRejectionReason] = useState('');
  const [documents, setDocuments] = useState([]);
  const [requests, setRequests] = useState([]);
  const [saving, setSaving] = useState(false);
  const [uploadingType, setUploadingType] = useState('');
  const [message, setMessage] = useState('');

  async function loadAll() {
    const { data: { user } } = await supabase.auth.getUser();
    if (!user) return;
    setUserId(user.id);

    const [{ data: profile }, { data: spec }, { data: docs }, { data: reqs }] = await Promise.all([
      supabase.from('profiles').select('*').eq('id', user.id).single(),
      supabase.from('specialists').select('*').eq('id', user.id).single(),
      supabase.from('specialist_documents').select('*').eq('specialist_id', user.id).order('uploaded_at', { ascending: false }),
      supabase.from('care_requests').select('*').eq('specialist_id', user.id).order('created_at', { ascending: false }),
    ]);

    if (profile) {
      setFullName(profile.full_name || '');
      setPhone(profile.phone || '');
    }
    if (spec) {
      setSpecialty(spec.specialty);
      setCity(spec.city);
      setExperienceYears(spec.experience_years);
      setHourlyRate(spec.hourly_rate);
      setSkillsText((spec.skills || []).join(', '));
      setAbout(spec.about || '');
      setStatus(spec.verification_status);
      setRejectionReason(spec.rejection_reason || '');
    }
    setDocuments(docs || []);
    setRequests(reqs || []);
  }

  useEffect(() => {
    loadAll();
  }, []);

  async function handleSaveProfile(e) {
    e.preventDefault();
    if (!userId) return;
    setSaving(true);
    setMessage('');

    await supabase
      .from('profiles')
      .update({ full_name: fullName.trim(), phone: phone.trim(), city })
      .eq('id', userId);

    const skillsArray = skillsText
      .split(',')
      .map((item) => item.trim())
      .filter(Boolean);

    const { error } = await supabase.from('specialists').upsert({
      id: userId,
      specialty,
      city,
      experience_years: Number(experienceYears),
      hourly_rate: Number(hourlyRate),
      skills: skillsArray,
      about: about.trim(),
    });

    setSaving(false);
    setMessage(error ? 'Ошибка сохранения анкеты.' : 'Анкета сохранена и отправлена на проверку.');
    loadAll();
  }

  async function handleFileUpload(docType, file) {
    if (!file || !userId) return;
    setUploadingType(docType);
    setMessage('');

    const ext = file.name.split('.').pop();
    const path = `${userId}/${docType}-${Date.now()}.${ext}`;

    const { error: uploadError } = await supabase.storage
      .from('verification-docs')
      .upload(path, file, { upsert: true });

    if (uploadError) {
      setUploadingType('');
      setMessage('Не удалось загрузить файл.');
      return;
    }

    await supabase.from('specialist_documents').insert({
      specialist_id: userId,
      doc_type: docType,
      file_path: path,
      file_name: file.name,
    });

    setUploadingType('');
    setMessage(`Документ «${DOC_LABELS[docType]}» загружен.`);
    loadAll();
  }

  return (
    <div className="max-w-4xl mx-auto px-4 py-8 space-y-6">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <h1 className="text-2xl font-bold">Кабинет специалиста</h1>
        <span
          className={`px-4 py-1.5 rounded-full text-sm font-medium ${
            status === 'approved'
              ? 'bg-[#e1efec] text-[#1f7a6d]'
              : status === 'rejected'
              ? 'bg-red-100 text-[#b3392f]'
              : 'bg-amber-100 text-amber-800'
          }`}
        >
          {status === 'approved' && '✓ Проверен и опубликован в каталоге'}
          {status === 'pending' && '⏳ На проверке у администратора'}
          {status === 'rejected' && '✕ Требуются правки'}
        </span>
      </div>

      {status === 'rejected' && rejectionReason && (
        <div className="bg-red-50 border border-red-200 rounded-xl p-4 text-sm text-[#b3392f]">
          <b>Комментарий модератора:</b> {rejectionReason}
        </div>
      )}

      {message && (
        <div className="bg-[#e1efec] text-[#16594f] rounded-xl p-3.5 text-sm font-medium">
          {message}
        </div>
      )}

      <form onSubmit={handleSaveProfile} className="bg-white border border-[#d3e2df] rounded-2xl p-6 space-y-4">
        <h2 className="text-lg font-bold">1. Данные анкеты</h2>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div>
            <label className="block text-sm text-[#58727a] mb-1">Имя и фамилия</label>
            <input
              required
              value={fullName}
              onChange={(e) => setFullName(e.target.value)}
              className="w-full border border-[#d3e2df] bg-[#f3f7f6] rounded-xl px-3.5 py-2.5"
            />
          </div>
          <div>
            <label className="block text-sm text-[#58727a] mb-1">Телефон / WhatsApp</label>
            <input
              required
              value={phone}
              onChange={(e) => setPhone(e.target.value)}
              className="w-full border border-[#d3e2df] bg-[#f3f7f6] rounded-xl px-3.5 py-2.5"
            />
          </div>
          <div>
            <label className="block text-sm text-[#58727a] mb-1">Специальность</label>
            <select
              value={specialty}
              onChange={(e) => setSpecialty(e.target.value)}
              className="w-full border border-[#d3e2df] bg-[#f3f7f6] rounded-xl px-3.5 py-2.5"
            >
              <option>Сиделка</option>
              <option>Медсестра</option>
              <option>Медкомпаньон</option>
            </select>
          </div>
          <div>
            <label className="block text-sm text-[#58727a] mb-1">Город</label>
            <select
              value={city}
              onChange={(e) => setCity(e.target.value)}
              className="w-full border border-[#d3e2df] bg-[#f3f7f6] rounded-xl px-3.5 py-2.5"
            >
              <option>Алматы</option>
              <option>Астана</option>
              <option>Шымкент</option>
            </select>
          </div>
          <div>
            <label className="block text-sm text-[#58727a] mb-1">Опыт работы (лет)</label>
            <input
              type="number"
              min="0"
              max="50"
              required
              value={experienceYears}
              onChange={(e) => setExperienceYears(e.target.value)}
              className="w-full border border-[#d3e2df] bg-[#f3f7f6] rounded-xl px-3.5 py-2.5"
            />
          </div>
          <div>
            <label className="block text-sm text-[#58727a] mb-1">Ставка (₸ / час)</label>
            <input
              type="number"
              min="500"
              step="100"
              required
              value={hourlyRate}
              onChange={(e) => setHourlyRate(e.target.value)}
              className="w-full border border-[#d3e2df] bg-[#f3f7f6] rounded-xl px-3.5 py-2.5"
            />
          </div>
        </div>

        <div>
          <label className="block text-sm text-[#58727a] mb-1">Навыки (через запятую)</label>
          <input
            placeholder="Лежачие больные, Капельницы, Деменция, Ночные смены"
            value={skillsText}
            onChange={(e) => setSkillsText(e.target.value)}
            className="w-full border border-[#d3e2df] bg-[#f3f7f6] rounded-xl px-3.5 py-2.5"
          />
        </div>

        <div>
          <label className="block text-sm text-[#58727a] mb-1">О себе и опыте</label>
          <textarea
            rows={3}
            required
            value={about}
            onChange={(e) => setAbout(e.target.value)}
            className="w-full border border-[#d3e2df] bg-[#f3f7f6] rounded-xl px-3.5 py-2.5"
          />
        </div>

        <button
          disabled={saving}
          className="px-6 py-2.5 rounded-full bg-[#1f7a6d] hover:bg-[#16594f] text-white font-medium cursor-pointer"
        >
          {saving ? 'Сохраняем...' : 'Сохранить анкету'}
        </button>
      </form>

      <div className="bg-white border border-[#d3e2df] rounded-2xl p-6 space-y-4">
        <h2 className="text-lg font-bold">2. Документы для проверки</h2>
        <p className="text-sm text-[#58727a]">
          Файлы хранятся в закрытом хранилище и доступны только вам и администратору проверки.
        </p>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          {Object.entries(DOC_LABELS).map(([type, label]) => {
            const uploaded = documents.find((d) => d.doc_type === type);
            return (
              <div key={type} className="border border-[#d3e2df] rounded-xl p-4 space-y-2">
                <div className="font-medium text-sm">{label}</div>
                {uploaded ? (
                  <div className="text-xs text-[#1f7a6d]">✓ Загружен: {uploaded.file_name}</div>
                ) : (
                  <div className="text-xs text-[#58727a]">Файл не загружен</div>
                )}
                <label className="inline-block px-3 py-1.5 rounded-full bg-[#e1efec] text-[#16594f] text-xs font-medium cursor-pointer">
                  {uploadingType === type ? 'Загрузка...' : 'Выбрать файл'}
                  <input
                    type="file"
                    accept=".pdf,.jpg,.jpeg,.png"
                    className="hidden"
                    onChange={(e) => handleFileUpload(type, e.target.files?.[0])}
                  />
                </label>
              </div>
            );
          })}
        </div>
      </div>

      <div className="bg-white border border-[#d3e2df] rounded-2xl p-6 space-y-3">
        <h2 className="text-lg font-bold">3. Входящие заявки от семей ({requests.length})</h2>
        {!requests.length ? (
          <p className="text-sm text-[#58727a]">После одобрения анкеты здесь появятся заявки от семей.</p>
        ) : (
          requests.map((req) => (
            <div key={req.id} className="border border-[#d3e2df] rounded-xl p-4 text-sm space-y-1">
              <div className="flex justify-between font-bold">
                <span>{req.contact_name} · {req.city}</span>
                <span className="text-[#1f7a6d]">{req.contact_phone}</span>
              </div>
              <div className="text-[#58727a]">График: {req.schedule_info || 'Уточнить'}</div>
              {req.notes && <p>{req.notes}</p>}
            </div>
          ))
        )}
      </div>
    </div>
  );
}
