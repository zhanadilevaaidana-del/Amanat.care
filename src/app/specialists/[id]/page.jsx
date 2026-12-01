import { notFound } from 'next/navigation';
import Link from 'next/link';
import { createClient } from '@/lib/supabase/server';

export default async function SpecialistProfilePage({ params }) {
  const { id } = await params;
  const supabase = await createClient();

  const { data: specialist } = await supabase
    .from('specialists')
    .select('*, profiles(full_name)')
    .eq('id', id)
    .eq('verification_status', 'approved')
    .single();

  if (!specialist) notFound();

  const { data: reviews } = await supabase
    .from('reviews')
    .select('*, profiles(full_name)')
    .eq('specialist_id', id)
    .eq('is_published', true)
    .order('created_at', { ascending: false });

  const badges = specialist.verified_badges || {};

  return (
    <div className="max-w-3xl mx-auto px-4 py-8 space-y-6">
      <Link href="/" className="text-sm text-[#1f7a6d] hover:underline">
        ← Назад в каталог
      </Link>

      <div className="bg-white border border-[#d3e2df] rounded-2xl p-6 space-y-5">
        <div className="flex flex-wrap items-center justify-between gap-4">
          <div>
            <h1 className="text-2xl font-bold">{specialist.profiles?.full_name}</h1>
            <p className="text-sm text-[#58727a]">
              {specialist.specialty} · {specialist.city} · опыт {specialist.experience_years} лет
            </p>
          </div>
          <div className="text-right">
            <div className="text-2xl font-bold text-[#1f7a6d]">
              {specialist.hourly_rate.toLocaleString('ru-RU')} ₸/час
            </div>
            <div className="text-sm">
              <span className="text-[#e8a317]">★</span> {Number(specialist.rating_avg).toFixed(1)} ({specialist.reviews_count} отзывов)
            </div>
          </div>
        </div>

        <p className="text-[#12313a] leading-relaxed">{specialist.about}</p>

        <div className="flex flex-wrap gap-2">
          {(specialist.skills || []).map((skill) => (
            <span key={skill} className="text-xs px-3 py-1 rounded-full bg-[#e1efec] text-[#16594f]">
              {skill}
            </span>
          ))}
        </div>

        <div className="border-t border-[#d3e2df] pt-4">
          <h2 className="font-bold mb-2">Что проверил администратор Amanat.care</h2>
          <ul className="space-y-1.5 text-sm">
            {badges.id_card && <li className="text-[#1f7a6d]">✓ Удостоверение личности</li>}
            {badges.diploma && <li className="text-[#1f7a6d]">✓ Диплом и медицинские сертификаты</li>}
            {badges.criminal_record && <li className="text-[#1f7a6d]">✓ Справка об отсутствии судимости</li>}
            {badges.references && <li className="text-[#1f7a6d]">✓ Рекомендации с прошлых мест работы</li>}
          </ul>
        </div>
      </div>

      <div className="bg-white border border-[#d3e2df] rounded-2xl p-6 space-y-4">
        <h2 className="text-xl font-bold">Отзывы семей ({reviews?.length || 0})</h2>
        {!reviews?.length ? (
          <p className="text-sm text-[#58727a]">Пока нет опубликованных отзывов.</p>
        ) : (
          <div className="space-y-3">
            {reviews.map((rev) => (
              <div key={rev.id} className="bg-[#f3f7f6] rounded-xl p-4 text-sm space-y-1">
                <div className="flex justify-between">
                  <b>{rev.profiles?.full_name || 'Семья'}</b>
                  <span className="text-[#e8a317]">{'★'.repeat(rev.rating)}</span>
                </div>
                <p>{rev.comment}</p>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
