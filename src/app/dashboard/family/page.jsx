'use client';

import { useEffect, useState } from 'react';
import Link from 'next/link';
import { createClient } from '@/lib/supabase/client';

const STATUS_LABELS = {
  new: 'Новая заявка',
  in_progress: 'В работе',
  matched: 'Специалист подобран',
  completed: 'Завершена',
  cancelled: 'Отменена',
};

export default function FamilyDashboard() {
  const supabase = createClient();
  const [userId, setUserId] = useState(null);
  const [requests, setRequests] = useState([]);
  const [reviewSpecId, setReviewSpecId] = useState('');
  const [reviewReqId, setReviewReqId] = useState('');
  const [rating, setRating] = useState(5);
  const [comment, setComment] = useState('');
  const [message, setMessage] = useState('');

  async function loadRequests() {
    const { data: { user } } = await supabase.auth.getUser();
    if (!user) return;
    setUserId(user.id);

    const { data } = await supabase
      .from('care_requests')
      .select('*, specialists(id, specialty, profiles(full_name))')
      .eq('family_id', user.id)
      .order('created_at', { ascending: false });

    setRequests(data || []);
  }

  useEffect(() => {
    loadRequests();
  }, []);

  async function submitReview(e) {
    e.preventDefault();
    if (!userId || !reviewSpecId) return;

    const { error } = await supabase.from('reviews').insert({
      specialist_id: reviewSpecId,
      family_id: userId,
      care_request_id: reviewReqId || null,
      rating: Number(rating),
      comment: comment.trim(),
    });

    if (!error) {
      setReviewSpecId('');
      setReviewReqId('');
      setComment('');
      setMessage('Спасибо! Ваш отзыв опубликован в профиле специалиста.');
    }
  }

  return (
    <div className="max-w-4xl mx-auto px-4 py-8 space-y-6">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <h1 className="text-2xl font-bold">Мои заявки на уход</h1>
        <Link
          href="/"
          className="px-5 py-2 rounded-full bg-[#1f7a6d] text-white text-sm font-medium hover:bg-[#16594f]"
        >
          Найти специалиста
        </Link>
      </div>

      {message && (
        <div className="bg-[#e1efec] text-[#16594f] rounded-xl p-3.5 text-sm font-medium">
          {message}
        </div>
      )}

      {!requests.length ? (
        <div className="bg-white border border-[#d3e2df] rounded-2xl p-8 text-center text-[#58727a]">
          У вас пока нет активных заявок. Перейдите в каталог, чтобы выбрать проверенного специалиста.
        </div>
      ) : (
        <div className="space-y-3">
          {requests.map((r) => (
            <div key={r.id} className="bg-white border border-[#d3e2df] rounded-2xl p-5 space-y-2">
              <div className="flex flex-wrap justify-between gap-2">
                <div className="font-bold">
                  {r.needed_specialty} · {r.city}
                  {r.specialists?.profiles?.full_name && ` — ${r.specialists.profiles.full_name}`}
                </div>
                <span className="px-3 py-1 rounded-full text-xs font-medium bg-[#e1efec] text-[#16594f]">
                  {STATUS_LABELS[r.status] || r.status}
                </span>
              </div>
              <div className="text-sm text-[#58727a]">
                График: {r.schedule_info || 'Не указан'}
              </div>
              {r.notes && <p className="text-sm">{r.notes}</p>}

              {r.specialist_id && (
                <button
                  onClick={() => {
                    setReviewSpecId(r.specialist_id);
                    setReviewReqId(r.id);
                  }}
                  className="text-xs text-[#1f7a6d] font-medium underline cursor-pointer"
                >
                  Оставить отзыв о специалисте
                </button>
              )}
            </div>
          ))}
        </div>
      )}

      {reviewSpecId && (
        <form onSubmit={submitReview} className="bg-white border border-[#d3e2df] rounded-2xl p-6 space-y-4">
          <h2 className="text-lg font-bold">Оставить отзыв</h2>
          <div>
            <label className="block text-sm text-[#58727a] mb-1">Оценка (от 1 до 5)</label>
            <select
              value={rating}
              onChange={(e) => setRating(e.target.value)}
              className="border border-[#d3e2df] bg-[#f3f7f6] rounded-xl px-3.5 py-2"
            >
              <option value="5">5 — Отлично</option>
              <option value="4">4 — Хорошо</option>
              <option value="3">3 — Нормально</option>
              <option value="2">2 — Плохо</option>
              <option value="1">1 — Не рекомендую</option>
            </select>
          </div>
          <div>
            <label className="block text-sm text-[#58727a] mb-1">Комментарий</label>
            <textarea
              required
              rows={3}
              value={comment}
              onChange={(e) => setComment(e.target.value)}
              placeholder="Расскажите, как прошёл уход"
              className="w-full border border-[#d3e2df] bg-[#f3f7f6] rounded-xl px-3.5 py-2.5"
            />
          </div>
          <div className="flex gap-2">
            <button className="px-5 py-2 rounded-full bg-[#1f7a6d] text-white text-sm font-medium cursor-pointer">
              Опубликовать отзыв
            </button>
            <button
              type="button"
              onClick={() => setReviewSpecId('')}
              className="px-4 py-2 text-sm text-[#58727a] cursor-pointer"
            >
              Отмена
            </button>
          </div>
        </form>
      )}
    </div>
  );
}
