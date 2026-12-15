'use client';

import { useEffect, useState } from 'react';
import Link from 'next/link';
import { createClient } from '@/lib/supabase/client';
import { useI18n } from '@/components/I18nProvider';

export default function FamilyDashboard() {
  const { dictionary, locale } = useI18n();
  const text = dictionary.family;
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
      setMessage(text.publishedReview);
    }
  }

  return (
    <div className="max-w-4xl mx-auto px-4 py-8 space-y-6">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <h1 className="text-2xl font-bold">{text.title}</h1>
        <Link
          href={`/${locale}`}
          className="px-5 py-2 rounded-full bg-[#1f7a6d] text-white text-sm font-medium hover:bg-[#16594f]"
        >
          {text.findSpecialist}
        </Link>
      </div>

      {message && (
        <div className="bg-[#e1efec] text-[#16594f] rounded-xl p-3.5 text-sm font-medium">
          {message}
        </div>
      )}

      {!requests.length ? (
        <div className="bg-white border border-[#d3e2df] rounded-2xl p-8 text-center text-[#58727a]">
          {text.empty}
        </div>
      ) : (
        <div className="space-y-3">
          {requests.map((r) => (
            <div key={r.id} className="bg-white border border-[#d3e2df] rounded-2xl p-5 space-y-2">
              <div className="flex flex-wrap justify-between gap-2">
                <div className="font-bold">
                  {dictionary.common.specialties[r.needed_specialty] || r.needed_specialty} · {dictionary.common.cities[r.city] || r.city}
                  {r.specialists?.profiles?.full_name && ` — ${r.specialists.profiles.full_name}`}
                </div>
                <span className="px-3 py-1 rounded-full text-xs font-medium bg-[#e1efec] text-[#16594f]">
                  {text.statuses[r.status] || r.status}
                </span>
              </div>
              <div className="text-sm text-[#58727a]">
                {text.schedule} {r.schedule_info || text.notSpecified}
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
                  {text.leaveReview}
                </button>
              )}
            </div>
          ))}
        </div>
      )}

      {reviewSpecId && (
        <form onSubmit={submitReview} className="bg-white border border-[#d3e2df] rounded-2xl p-6 space-y-4">
          <h2 className="text-lg font-bold">{text.reviewTitle}</h2>
          <div>
            <label className="block text-sm text-[#58727a] mb-1">{text.rating}</label>
            <select
              value={rating}
              onChange={(e) => setRating(e.target.value)}
              className="border border-[#d3e2df] bg-[#f3f7f6] rounded-xl px-3.5 py-2"
            >
              <option value="5">5 — {text.excellent}</option>
              <option value="4">4 — {text.good}</option>
              <option value="3">3 — {text.normal}</option>
              <option value="2">2 — {text.poor}</option>
              <option value="1">1 — {text.notRecommend}</option>
            </select>
          </div>
          <div>
            <label className="block text-sm text-[#58727a] mb-1">{text.comment}</label>
            <textarea
              required
              rows={3}
              value={comment}
              onChange={(e) => setComment(e.target.value)}
              placeholder={text.reviewPlaceholder}
              className="w-full border border-[#d3e2df] bg-[#f3f7f6] rounded-xl px-3.5 py-2.5"
            />
          </div>
          <div className="flex gap-2">
            <button className="px-5 py-2 rounded-full bg-[#1f7a6d] text-white text-sm font-medium cursor-pointer">
              {text.publish}
            </button>
            <button
              type="button"
              onClick={() => setReviewSpecId('')}
              className="px-4 py-2 text-sm text-[#58727a] cursor-pointer"
            >
              {dictionary.common.cancel}
            </button>
          </div>
        </form>
      )}
    </div>
  );
}
