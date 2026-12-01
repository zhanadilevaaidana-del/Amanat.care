'use client';

import { useState, Suspense } from 'react';
import { useRouter, useSearchParams } from 'next/navigation';
import { createClient } from '@/lib/supabase/client';

function LoginForm() {
  const searchParams = useSearchParams();
  const initialRole = searchParams.get('role') === 'specialist' ? 'specialist' : 'family';

  const [role, setRole] = useState(initialRole);
  const [fullName, setFullName] = useState('');
  const [phone, setPhone] = useState('');
  const [email, setEmail] = useState('');
  const [otpCode, setOtpCode] = useState('');
  const [step, setStep] = useState('email');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  const router = useRouter();
  const supabase = createClient();

  async function sendCode(e) {
    e.preventDefault();
    setError('');
    setLoading(true);

    const { error: authError } = await supabase.auth.signInWithOtp({
      email: email.trim(),
      options: {
        data: {
          role,
          full_name: fullName.trim(),
          phone: phone.trim(),
        },
      },
    });

    setLoading(false);
    if (authError) {
      setError(authError.message);
      return;
    }
    setStep('verify');
  }

  async function verifyCode(e) {
    e.preventDefault();
    setError('');
    setLoading(true);

    const { data, error: verifyError } = await supabase.auth.verifyOtp({
      email: email.trim(),
      token: otpCode.trim(),
      type: 'email',
    });

    setLoading(false);
    if (verifyError) {
      setError('Неверный или истёкший код. Проверьте почту.');
      return;
    }

    const { data: profile } = await supabase
      .from('profiles')
      .select('role')
      .eq('id', data.user.id)
      .single();

    const actualRole = profile?.role || role;
    if (actualRole === 'admin') router.push('/admin');
    else if (actualRole === 'specialist') router.push('/dashboard/specialist');
    else router.push('/dashboard/family');
    router.refresh();
  }

  return (
    <div className="max-w-md mx-auto my-12 px-4">
      <div className="bg-white border border-[#d3e2df] rounded-2xl p-6 shadow-xs">
        <h1 className="text-2xl font-bold mb-2">Вход в Amanat.care</h1>
        <p className="text-sm text-[#58727a] mb-5">
          Отправим код подтверждения на почту — регистрация займёт минуту.
        </p>

        {step === 'email' ? (
          <form onSubmit={sendCode} className="space-y-4">
            <div className="grid grid-cols-2 gap-2 p-1 bg-[#f3f7f6] rounded-xl border border-[#d3e2df]">
              <button
                type="button"
                onClick={() => setRole('family')}
                className={`py-2 rounded-lg text-sm font-medium transition cursor-pointer ${
                  role === 'family' ? 'bg-[#1f7a6d] text-white' : 'text-[#58727a]'
                }`}
              >
                Ищу уход (Семья)
              </button>
              <button
                type="button"
                onClick={() => setRole('specialist')}
                className={`py-2 rounded-lg text-sm font-medium transition cursor-pointer ${
                  role === 'specialist' ? 'bg-[#1f7a6d] text-white' : 'text-[#58727a]'
                }`}
              >
                Я специалист
              </button>
            </div>

            <div>
              <label className="block text-sm text-[#58727a] mb-1">Имя и фамилия</label>
              <input
                required
                value={fullName}
                onChange={(e) => setFullName(e.target.value)}
                placeholder="Айгуль Серикова"
                className="w-full border border-[#d3e2df] bg-[#f3f7f6] rounded-xl px-3.5 py-2.5"
              />
            </div>

            <div>
              <label className="block text-sm text-[#58727a] mb-1">Телефон (WhatsApp)</label>
              <input
                required
                type="tel"
                value={phone}
                onChange={(e) => setPhone(e.target.value)}
                placeholder="+7 700 000 00 00"
                className="w-full border border-[#d3e2df] bg-[#f3f7f6] rounded-xl px-3.5 py-2.5"
              />
            </div>

            <div>
              <label className="block text-sm text-[#58727a] mb-1">Email</label>
              <input
                required
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="name@example.com"
                className="w-full border border-[#d3e2df] bg-[#f3f7f6] rounded-xl px-3.5 py-2.5"
              />
            </div>

            {error && <p className="text-sm text-[#b3392f]">{error}</p>}

            <button
              disabled={loading}
              className="w-full py-3 rounded-full bg-[#1f7a6d] hover:bg-[#16594f] text-white font-medium transition cursor-pointer"
            >
              {loading ? 'Отправляем код...' : 'Получить код на Email'}
            </button>
          </form>
        ) : (
          <form onSubmit={verifyCode} className="space-y-4">
            <p className="text-sm text-[#12313a]">
              Мы отправили код на <b>{email}</b>. Введите его ниже:
            </p>
            <input
              required
              value={otpCode}
              onChange={(e) => setOtpCode(e.target.value)}
              placeholder="123456"
              className="w-full text-center tracking-widest text-xl border border-[#d3e2df] bg-[#f3f7f6] rounded-xl px-3.5 py-3"
            />
            {error && <p className="text-sm text-[#b3392f]">{error}</p>}
            <button
              disabled={loading}
              className="w-full py-3 rounded-full bg-[#1f7a6d] hover:bg-[#16594f] text-white font-medium cursor-pointer"
            >
              {loading ? 'Проверяем...' : 'Подтвердить и войти'}
            </button>
          </form>
        )}
      </div>
    </div>
  );
}

export default function LoginPage() {
  return (
    <Suspense fallback={<div className="p-8 text-center">Загрузка...</div>}>
      <LoginForm />
    </Suspense>
  );
}
