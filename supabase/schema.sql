-- 1. Профили пользователей (связаны с Supabase Auth)
create table public.profiles (
  id uuid primary key references auth.users(id) on delete cascade,
  role text not null check (role in ('family', 'specialist', 'admin')) default 'family',
  full_name text not null default '',
  phone text,
  city text default 'Алматы',
  created_at timestamptz not null default now()
);

-- 2. Анкеты специалистов
create table public.specialists (
  id uuid primary key references public.profiles(id) on delete cascade,
  specialty text not null check (specialty in ('Сиделка', 'Медсестра', 'Медкомпаньон')),
  city text not null,
  experience_years int not null default 0 check (experience_years >= 0 and experience_years <= 60),
  hourly_rate int not null check (hourly_rate > 0),
  skills text[] not null default '{}',
  about text not null default '',
  avatar_color text not null default '#1f7a6d',
  verification_status text not null check (verification_status in ('pending', 'approved', 'rejected')) default 'pending',
  rejection_reason text,
  verified_badges jsonb not null default '{"id_card": false, "diploma": false, "criminal_record": false, "references": false}'::jsonb,
  rating_avg numeric(2,1) not null default 5.0,
  reviews_count int not null default 0,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

-- 3. Документы специалистов (метаданные + задел под AI/OCR)
create table public.specialist_documents (
  id uuid primary key default gen_random_uuid(),
  specialist_id uuid not null references public.specialists(id) on delete cascade,
  doc_type text not null check (doc_type in ('id_card', 'diploma', 'criminal_record', 'other')),
  file_path text not null,
  file_name text not null,
  status text not null check (status in ('pending', 'verified', 'rejected')) default 'pending',
  expires_at date,
  ai_ocr_payload jsonb,
  ai_confidence numeric(3,2),
  uploaded_at timestamptz not null default now()
);

-- 4. Заявки от семей (прямые специалисту и общие на подбор)
create table public.care_requests (
  id uuid primary key default gen_random_uuid(),
  family_id uuid references public.profiles(id) on delete set null,
  specialist_id uuid references public.specialists(id) on delete set null,
  contact_name text not null,
  contact_phone text not null,
  city text not null,
  needed_specialty text not null,
  schedule_info text,
  preferred_date date,
  notes text,
  status text not null check (status in ('new', 'in_progress', 'matched', 'completed', 'cancelled')) default 'new',
  created_at timestamptz not null default now()
);

-- 5. Реальные отзывы семей
create table public.reviews (
  id uuid primary key default gen_random_uuid(),
  specialist_id uuid not null references public.specialists(id) on delete cascade,
  family_id uuid not null references public.profiles(id) on delete cascade,
  care_request_id uuid references public.care_requests(id) on delete set null,
  rating int not null check (rating between 1 and 5),
  comment text not null,
  is_published boolean not null default true,
  created_at timestamptz not null default now()
);

-- Вспомогательная функция проверки роли администратора
create or replace function public.is_admin()
returns boolean
language sql
security definer
set search_path = public
as $$
  select exists (
    select 1 from public.profiles
    where id = auth.uid() and role = 'admin'
  );
$$;

-- Триггер автоматического создания профиля при регистрации в Supabase Auth
create or replace function public.handle_new_user()
returns trigger
language plpgsql
security definer
set search_path = public
as $$
begin
  insert into public.profiles (id, role, full_name, phone)
  values (
    new.id,
    coalesce(new.raw_user_meta_data->>'role', 'family'),
    coalesce(new.raw_user_meta_data->>'full_name', ''),
    new.raw_user_meta_data->>'phone'
  );
  return new;
end;
$$;

create trigger on_auth_user_created
  after insert on auth.users
  for each row execute procedure public.handle_new_user();

-- Триггер пересчёта рейтинга специалиста при добавлении отзыва
create or replace function public.recalculate_specialist_rating()
returns trigger
language plpgsql
security definer
set search_path = public
as $$
begin
  update public.specialists
  set
    rating_avg = coalesce((
      select round(avg(rating)::numeric, 1)
      from public.reviews
      where specialist_id = new.specialist_id and is_published = true
    ), 5.0),
    reviews_count = (
      select count(*)
      from public.reviews
      where specialist_id = new.specialist_id and is_published = true
    )
  where id = new.specialist_id;
  return new;
end;
$$;

create trigger on_review_changed
  after insert or update on public.reviews
  for each row execute procedure public.recalculate_specialist_rating();

-- Защита от самостоятельного одобрения анкеты специалистом
create or replace function public.guard_specialist_verification()
returns trigger
language plpgsql
as $$
begin
  if not public.is_admin() then
    if tg_op = 'INSERT' then
      new.verification_status := 'pending';
      new.verified_badges := '{"id_card": false, "diploma": false, "criminal_record": false, "references": false}'::jsonb;
    elsif tg_op = 'UPDATE' then
      new.verification_status := old.verification_status;
      new.verified_badges := old.verified_badges;
      new.rejection_reason := old.rejection_reason;
    end if;
  end if;
  new.updated_at := now();
  return new;
end;
$$;

create trigger trg_guard_specialist_verification
  before insert or update on public.specialists
  for each row execute procedure public.guard_specialist_verification();

-- Включаем Row Level Security (RLS)
alter table public.profiles enable row level security;
alter table public.specialists enable row level security;
alter table public.specialist_documents enable row level security;
alter table public.care_requests enable row level security;
alter table public.reviews enable row level security;

-- Политики PROFILES
create policy "Просмотр базовых данных одобренных специалистов и себя"
  on public.profiles for select
  using (
    auth.uid() = id
    or public.is_admin()
    or exists (
      select 1 from public.specialists s
      where s.id = profiles.id and s.verification_status = 'approved'
    )
  );

create policy "Обновление собственного профиля"
  on public.profiles for update
  using (auth.uid() = id or public.is_admin());

-- Политики SPECIALISTS (в каталог попадают ТОЛЬКО approved)
create policy "Публичный доступ к одобренным специалистам"
  on public.specialists for select
  using (verification_status = 'approved' or auth.uid() = id or public.is_admin());

create policy "Создание анкеты специалистом"
  on public.specialists for insert
  with check (auth.uid() = id);

create policy "Редактирование анкеты владельцем или админом"
  on public.specialists for update
  using (auth.uid() = id or public.is_admin());

-- Политики SPECIALIST_DOCUMENTS
create policy "Доступ к документам только владельцу и админу"
  on public.specialist_documents for select
  using (auth.uid() = specialist_id or public.is_admin());

create policy "Загрузка документов владельцем"
  on public.specialist_documents for insert
  with check (auth.uid() = specialist_id);

create policy "Обновление статуса документов админом"
  on public.specialist_documents for update
  using (public.is_admin());

-- Политики CARE_REQUESTS
create policy "Создание заявки любым посетителем или семьёй"
  on public.care_requests for insert
  with check (true);

create policy "Просмотр заявок семьёй, назначенным специалистом или админом"
  on public.care_requests for select
  using (
    public.is_admin()
    or auth.uid() = family_id
    or auth.uid() = specialist_id
  );

create policy "Обновление статуса заявки админом или специалистом"
  on public.care_requests for update
  using (public.is_admin() or auth.uid() = specialist_id);

-- Политики REVIEWS
create policy "Чтение опубликованных отзывов"
  on public.reviews for select
  using (is_published = true or public.is_admin());

create policy "Добавление отзыва авторизованной семьёй"
  on public.reviews for insert
  with check (auth.uid() = family_id);

-- Приватный бакет Supabase Storage для документов проверки
insert into storage.buckets (id, name, public)
values ('verification-docs', 'verification-docs', false)
on conflict (id) do nothing;

create policy "Специалист загружает файлы в свою папку"
  on storage.objects for insert
  with check (
    bucket_id = 'verification-docs'
    and auth.uid()::text = (storage.foldername(name))[1]
  );

create policy "Владелец и админ читают файлы из verification-docs"
  on storage.objects for select
  using (
    bucket_id = 'verification-docs'
    and (
      auth.uid()::text = (storage.foldername(name))[1]
      or public.is_admin()
    )
  );
