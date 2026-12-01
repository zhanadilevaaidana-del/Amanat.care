'use client';

import { useEffect, useState } from 'react';
import { createClient } from '@/lib/supabase/client';

export default function AdminPage() {
  const supabase = createClient();

  const [specialists, setSpecialists] = useState([]);
  const [documentsBySpec, setDocumentsBySpec] = useState({});
  const [requests, setRequests] = useState([]);
  const [rejectNotes, setRejectNotes] = useState({});

  async function loadAdminData() {
    const [{ data: specs }, { data: docs }, { data: reqs }] = await Promise.all([
      supabase.from('specialists').select('*, profiles(full_name, phone)').order('created_at', { ascending: false }),
      supabase.from('specialist_documents').select('*'),
      supabase.from('care_requests').select('*, specialists(profiles(full_name))').order('created_at', { ascending: false }),
    ]);

    setSpecialists(specs || []);
    setRequests(reqs || []);

    const grouped = {};
    (docs || []).forEach((doc) => {
      if (!grouped[doc.specialist_id]) grouped[doc.specialist_id] = [];
      grouped[doc.specialist_id].push(doc);
    });
    setDocumentsBySpec(grouped);
  }

  useEffect(() => {
    loadAdminData();
  }, []);

  async function openDocument(filePath) {
    const { data } = await supabase.storage
      .from('verification-docs')
      .createSignedUrl(filePath, 300);
    if (data?.signedUrl) {
      window.open(data.signedUrl, '_blank', 'noopener,noreferrer');
    }
  }

  async function handleApprove(specId) {
    await supabase
      .from('specialists')
      .update({
        verification_status: 'approved',
        rejection_reason: null,
        verified_badges: {
          id_card: true,
          diploma: true,
          criminal_record: true,
          references: true,
        },
      })
      .eq('id', specId);

    loadAdminData();
  }

  async function handleReject(specId) {
    await supabase
      .from('specialists')
      .update({
        verification_status: 'rejected',
        rejection_reason: rejectNotes[specId] || 'Загрузите читаемые копии удостоверения, диплома и справки.',
      })
      .eq('id', specId);

    loadAdminData();
  }

  async function updateRequestStatus(reqId, newStatus) {
    await supabase.from('care_requests').update({ status: newStatus }).eq('id', reqId);
    loadAdminData();
  }

  return (
    <div className="max-w-6xl mx-auto px-4 py-8 space-y-10">
      <h1 className="text-2xl font-bold">Панель администратора Amanat.care</h1>

      <section className="space-y-4">
        <h2 className="text-xl font-bold">Специалисты на проверке и в базе ({specialists.length})</h2>

        <div className="space-y-4">
          {specialists.map((s) => {
            const docs = documentsBySpec[s.id] || [];
            return (
              <div key={s.id} className="bg-white border border-[#d3e2df] rounded-2xl p-5 space-y-3">
                <div className="flex flex-wrap justify-between gap-3">
                  <div>
                    <div className="font-bold text-lg">
                      {s.profiles?.full_name || 'Без имени'} · {s.specialty}
                    </div>
                    <div className="text-sm text-[#58727a]">
                      {s.city} · опыт {s.experience_years} лет · {s.hourly_rate.toLocaleString('ru-RU')} ₸/час · Тел: {s.profiles?.phone}
                    </div>
                  </div>
                  <span className="text-sm font-bold uppercase px-3 py-1 rounded-full bg-[#f3f7f6]">
                    {s.verification_status}
                  </span>
                </div>

                <p className="text-sm">{s.about}</p>

                <div className="flex flex-wrap gap-2">
                  {docs.length === 0 ? (
                    <span className="text-xs text-[#b3392f]">Документы ещё не загружены</span>
                  ) : (
                    docs.map((doc) => (
                      <button
                        key={doc.id}
                        onClick={() => openDocument(doc.file_path)}
                        className="text-xs px-3 py-1.5 rounded-lg border border-[#1f7a6d] text-[#1f7a6d] hover:bg-[#e1efec] cursor-pointer"
                      >
                        📄 {doc.doc_type}: {doc.file_name}
                      </button>
                    ))
                  )}
                </div>

                <div className="flex flex-wrap items-center gap-2 pt-2 border-t border-[#f3f7f6]">
                  <button
                    onClick={() => handleApprove(s.id)}
                    className="px-4 py-2 rounded-full bg-[#1f7a6d] text-white text-sm font-medium hover:bg-[#16594f] cursor-pointer"
                  >
                    ✓ Одобрить и опубликовать
                  </button>
                  <input
                    placeholder="Причина отклонения (если отказ)"
                    value={rejectNotes[s.id] || ''}
                    onChange={(e) => setRejectNotes({ ...rejectNotes, [s.id]: e.target.value })}
                    className="border border-[#d3e2df] bg-[#f3f7f6] rounded-full px-3.5 py-1.5 text-sm flex-1 min-w-[220px]"
                  />
                  <button
                    onClick={() => handleReject(s.id)}
                    className="px-4 py-2 rounded-full border border-[#b3392f] text-[#b3392f] text-sm font-medium hover:bg-red-50 cursor-pointer"
                  >
                    Отклонить
                  </button>
                </div>
              </div>
            );
          })}
        </div>
      </section>

      <section className="space-y-4">
        <h2 className="text-xl font-bold">Заявки от семей ({requests.length})</h2>
        <div className="overflow-x-auto bg-white border border-[#d3e2df] rounded-2xl">
          <table className="w-full text-sm text-left">
            <thead className="bg-[#f3f7f6] text-[#58727a]">
              <tr>
                <th className="p-3.5">Семья / Контакт</th>
                <th className="p-3.5">Город / Кто нужен</th>
                <th className="p-3.5">Выбранный специалист</th>
                <th className="p-3.5">График и детали</th>
                <th className="p-3.5">Статус</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-[#d3e2df]">
              {requests.map((r) => (
                <tr key={r.id}>
                  <td className="p-3.5">
                    <div className="font-bold">{r.contact_name}</div>
                    <div className="text-[#1f7a6d]">{r.contact_phone}</div>
                  </td>
                  <td className="p-3.5">
                    {r.city} · {r.needed_specialty}
                  </td>
                  <td className="p-3.5">
                    {r.specialists?.profiles?.full_name || 'Общий подбор'}
                  </td>
                  <td className="p-3.5 max-w-xs">
                    <div>{r.schedule_info}</div>
                    <div className="text-xs text-[#58727a]">{r.notes}</div>
                  </td>
                  <td className="p-3.5">
                    <select
                      value={r.status}
                      onChange={(e) => updateRequestStatus(r.id, e.target.value)}
                      className="border border-[#d3e2df] rounded-lg px-2.5 py-1.5 bg-[#f3f7f6]"
                    >
                      <option value="new">Новая</option>
                      <option value="in_progress">В работе</option>
                      <option value="matched">Подобран</option>
                      <option value="completed">Завершена</option>
                      <option value="cancelled">Отменена</option>
                    </select>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>
    </div>
  );
}
