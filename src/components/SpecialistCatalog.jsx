'use client';

import { useState, useMemo } from 'react';
import Link from 'next/link';
import CareRequestModal from './CareRequestModal';

export default function SpecialistCatalog({ initialSpecialists, currentUser }) {
  const [specialty, setSpecialty] = useState('');
  const [city, setCity] = useState('');
  const [maxPrice, setMaxPrice] = useState('');
  const [minExp, setMinExp] = useState('');
  const [query, setQuery] = useState('');
  const [modalOpen, setModalOpen] = useState(false);
  const [selectedSpecialist, setSelectedSpecialist] = useState(null);

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    return initialSpecialists.filter((s) => {
      if (specialty && s.specialty !== specialty) return false;
      if (city && s.city !== city) return false;
      if (maxPrice && s.hourly_rate > Number(maxPrice)) return false;
      if (minExp && s.experience_years < Number(minExp)) return false;
      if (q) {
        const hay = `${s.profiles?.full_name || ''} ${(s.skills || []).join(' ')} ${s.about || ''}`.toLowerCase();
        if (!hay.includes(q)) return false;
      }
      return true;
    });
  }, [initialSpecialists, specialty, city, maxPrice, minExp, query]);

  return (
    <div className="max-w-6xl mx-auto px-4">
      <section className="py-10 md:py-14">
        <h1 className="text-3xl md:text-5xl font-bold tracking-tight max-w-2xl leading-tight mb-3">
          Надёжная забота о ваших близких начинается здесь
        </h1>
        <p className="text-[#58727a] text-lg max-w-xl mb-6">
          Проверенные сиделки, медсёстры и медицинские компаньоны. Документы и сертификаты проверены до первого знакомства.
        </p>

        <div className="bg-white border border-[#d3e2df] p-3 rounded-2xl grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-2.5">
          <select
            value={specialty}
            onChange={(e) => setSpecialty(e.target.value)}
            className="border border-[#d3e2df] bg-[#f3f7f6] rounded-xl px-3 py-2.5 text-sm"
          >
            <option value="">Любой специалист</option>
            <option value="Сиделка">Сиделка</option>
            <option value="Медсестра">Медсестра</option>
            <option value="Медкомпаньон">Медкомпаньон</option>
          </select>

          <select
            value={city}
            onChange={(e) => setCity(e.target.value)}
            className="border border-[#d3e2df] bg-[#f3f7f6] rounded-xl px-3 py-2.5 text-sm"
          >
            <option value="">Любой город</option>
            <option value="Алматы">Алматы</option>
            <option value="Астана">Астана</option>
            <option value="Шымкент">Шымкент</option>
          </select>

          <input
            type="number"
            min="0"
            placeholder="Макс. цена (₸/час)"
            value={maxPrice}
            onChange={(e) => setMaxPrice(e.target.value)}
            className="border border-[#d3e2df] bg-[#f3f7f6] rounded-xl px-3 py-2.5 text-sm"
          />

          <input
            type="number"
            min="0"
            placeholder="Опыт от (лет)"
            value={minExp}
            onChange={(e) => setMinExp(e.target.value)}
            className="border border-[#d3e2df] bg-[#f3f7f6] rounded-xl px-3 py-2.5 text-sm"
          />

          <input
            placeholder="Имя или навык"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            className="border border-[#d3e2df] bg-[#f3f7f6] rounded-xl px-3 py-2.5 text-sm"
          />
        </div>

        <div className="flex flex-wrap items-center justify-between gap-4 mt-4">
          <div className="flex flex-wrap gap-5 text-sm text-[#58727a]">
            <span><b className="text-[#1f7a6d]">✓</b> Проверка документов</span>
            <span><b className="text-[#1f7a6d]">✓</b> Справка об отсутствии судимости</span>
            <span><b className="text-[#1f7a6d]">✓</b> Реальные отзывы семей</span>
          </div>
          <button
            onClick={() => { setSelectedSpecialist(null); setModalOpen(true); }}
            className="px-5 py-2.5 rounded-full bg-[#1f7a6d] hover:bg-[#16594f] text-white text-sm font-medium cursor-pointer"
          >
            Оставить общую заявку на подбор
          </button>
        </div>
      </section>

      <section className="pb-12">
        <div className="flex items-center justify-between mb-4">
          <h2 className="text-2xl font-bold">Проверенные специалисты ({filtered.length})</h2>
        </div>

        <div className="flex gap-2 flex-wrap mb-5">
          {['', 'Сиделка', 'Медсестра', 'Медкомпаньон'].map((item) => (
            <button
              key={item || 'all'}
              onClick={() => setSpecialty(item)}
              className={`px-4 py-1.5 rounded-full text-sm border transition cursor-pointer ${
                specialty === item
                  ? 'bg-[#1f7a6d] text-white border-[#1f7a6d]'
                  : 'bg-white border-[#d3e2df] text-[#12313a]'
              }`}
            >
              {item || 'Все'}
            </button>
          ))}
        </div>

        {filtered.length === 0 ? (
          <div className="bg-white border border-dashed border-[#d3e2df] rounded-2xl p-8 text-center text-[#58727a]">
            По выбранным параметрам специалистов пока нет.{' '}
            <button
              onClick={() => { setSelectedSpecialist(null); setModalOpen(true); }}
              className="text-[#1f7a6d] font-bold underline cursor-pointer"
            >
              Оставьте заявку
            </button>
            , и мы подберём специалиста вручную.
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
            {filtered.map((s) => {
              const name = s.profiles?.full_name || 'Специалист';
              const initials = name.split(' ').map((part) => part[0]).join('').slice(0, 2);

              return (
                <article
                  key={s.id}
                  className="bg-white border border-[#d3e2df] rounded-2xl p-5 flex flex-col gap-3"
                >
                  <div className="flex items-center gap-3">
                    <div
                      className="w-12 h-12 rounded-full grid place-items-center text-white font-bold shrink-0"
                      style={{ backgroundColor: s.avatar_color || '#1f7a6d' }}
                    >
                      {initials}
                    </div>
                    <div>
                      <div className="font-bold">{name}</div>
                      <div className="text-xs text-[#58727a]">
                        {s.specialty} · {s.city} · опыт {s.experience_years} лет
                      </div>
                    </div>
                  </div>

                  <div className="text-xs font-medium text-[#1f7a6d]">
                    ✓ Документы и справка проверены
                  </div>

                  <div className="flex flex-wrap gap-1.5">
                    {(s.skills || []).map((skill) => (
                      <span
                        key={skill}
                        className="text-xs px-2.5 py-1 rounded-full bg-[#e1efec] text-[#16594f]"
                      >
                        {skill}
                      </span>
                    ))}
                  </div>

                  <div className="flex items-center justify-between mt-auto pt-2 border-t border-[#f3f7f6]">
                    <div className="text-sm">
                      <span className="text-[#e8a317]">★</span>{' '}
                      <b>{Number(s.rating_avg).toFixed(1)}</b>{' '}
                      <span className="text-[#58727a]">({s.reviews_count})</span>
                    </div>
                    <div className="font-bold">
                      {s.hourly_rate.toLocaleString('ru-RU')} ₸
                      <span className="text-xs font-normal text-[#58727a]">/час</span>
                    </div>
                  </div>

                  <div className="grid grid-cols-2 gap-2 pt-1">
                    <Link
                      href={`/specialists/${s.id}`}
                      className="text-center py-2 rounded-full border border-[#1f7a6d] text-[#1f7a6d] text-sm font-medium hover:bg-[#e1efec] transition"
                    >
                      Профиль
                    </Link>
                    <button
                      onClick={() => { setSelectedSpecialist(s); setModalOpen(true); }}
                      className="py-2 rounded-full bg-[#1f7a6d] text-white text-sm font-medium hover:bg-[#16594f] transition cursor-pointer"
                    >
                      Заявка
                    </button>
                  </div>
                </article>
              );
            })}
          </div>
        )}
      </section>

      <CareRequestModal
        isOpen={modalOpen}
        onClose={() => setModalOpen(false)}
        specialist={selectedSpecialist}
        currentUser={currentUser}
      />
    </div>
  );
}
