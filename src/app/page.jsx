import { redirect } from 'next/navigation';
import { DEFAULT_LOCALE } from '@/lib/locales';

// Обычно / перенаправляет middleware (с учётом cookie и Accept-Language); это запасной вариант.
export default function RootPage() {
  redirect(`/${DEFAULT_LOCALE}`);
}
