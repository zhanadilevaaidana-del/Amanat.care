# Amanat.care — MVP

Маркетплейс проверенных сиделок, медсестёр и медицинских компаньонов.

## Шаг 1. Настройка базы данных (Supabase)
1. Создайте бесплатный проект на https://supabase.com
2. Откройте **SQL Editor** в панели Supabase, вставьте содержимое файла `supabase/schema.sql` и нажмите **Run**.
3. В разделе **Authentication → Providers → Email** убедитесь, что вход по Email OTP включён.
4. Перейдите в **Project Settings → API** и скопируйте **Project URL** и **anon public key**.

## Шаг 2. Локальный запуск на вашем компьютере
1. Установите Node.js (версии 20 или выше) с https://nodejs.org
2. В корне папки проекта создайте файл `.env.local` (можно скопировать из `env.example.txt`) и вставьте туда свои ключи Supabase:
   ```
   NEXT_PUBLIC_SUPABASE_URL=ваш_url
   NEXT_PUBLIC_SUPABASE_ANON_KEY=ваш_ключ
   NEXT_PUBLIC_YM_ID=115109924
   ```
3. Откройте терминал в папке проекта и выполните:
   ```bash
   npm install
   npm run dev
   ```
4. Откройте в браузере: http://localhost:3000

## Шаг 3. Назначение себя администратором
1. На сайте нажмите «Войти / Заявка» и зарегистрируйтесь по своему Email.
2. В панели Supabase откройте **Table Editor → profiles**, найдите свою строку и поменяйте значение в колонке `role` с `family` на `admin`.
3. Обновите сайт — в шапке появится кнопка **«Админ-панель»**.

## Шаг 4. Публикация в интернет (Vercel)
1. Загрузите папку проекта в репозиторий на GitHub.
2. Зайдите на https://vercel.com, нажмите **Add New Project** и выберите ваш репозиторий.
3. В разделе **Environment Variables** добавьте `NEXT_PUBLIC_SUPABASE_URL`, `NEXT_PUBLIC_SUPABASE_ANON_KEY` и `NEXT_PUBLIC_YM_ID` со значением `115109924`.
4. Нажмите **Deploy** — через 1–2 минуты сайт получит публичную ссылку, которую можно отправлять медсёстрам и семьям.
