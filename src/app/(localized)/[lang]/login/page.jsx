'use client';

import { useState, Suspense } from 'react';
import { useRouter, useSearchParams } from 'next/navigation';
import { createClient } from '@/lib/supabase/client';
import { useI18n } from '@/components/I18nProvider';

function LoginForm() {
  const { dictionary, locale } = useI18n();
  const text = dictionary.login;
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
      setError(text.invalidCode);
      return;
    }

    const { data: profile } = await supabase
      .from('profiles')
      .select('role')
      .eq('id', data.user.id)
      .single();

    const actualRole = profile?.role || role;
    if (actualRole === 'admin') router.push(`/${locale}/admin`);
    else if (actualRole === 'specialist') router.push(`/${locale}/dashboard/specialist`);
    else router.push(`/${locale}/dashboard/family`);
    router.refresh();
  }

  return (
    <div className="max-w-md mx-auto my-12 px-4">
      <div className="bg-white border border-[#d3e2df] rounded-2xl p-6 shadow-xs">
        <h1 className="text-2xl font-bold mb-2">{text.title}</h1>
        <p className="text-sm text-[#58727a] mb-5">
          {text.intro}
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
                {text.family}
              </button>
              <button
                type="button"
                onClick={() => setRole('specialist')}
                className={`py-2 rounded-lg text-sm font-medium transition cursor-pointer ${
                  role === 'specialist' ? 'bg-[#1f7a6d] text-white' : 'text-[#58727a]'
                }`}
              >
                {text.specialist}
              </button>
            </div>

            <div>
              <label className="block text-sm text-[#58727a] mb-1">{text.name}</label>
              <input
                required
                value={fullName}
                onChange={(e) => setFullName(e.target.value)}
                placeholder={text.namePlaceholder}
                className="w-full border border-[#d3e2df] bg-[#f3f7f6] rounded-xl px-3.5 py-2.5"
              />
            </div>

            <div>
              <label className="block text-sm text-[#58727a] mb-1">{text.phone}</label>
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
              {loading ? text.sendingCode : text.sendCode}
            </button>
          </form>
        ) : (
          <form onSubmit={verifyCode} className="space-y-4">
            <p className="text-sm text-[#12313a]">
              {text.sentCode} <b>{email}</b>. {text.enterCode}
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
              {loading ? text.verifying : text.verify}
            </button>
          </form>
        )}
      </div>
    </div>
  );
}

export default function LoginPage() {
  const { dictionary } = useI18n();
  return (
    <Suspense fallback={<div className="p-8 text-center">{dictionary.common.loading}</div>}>
      <LoginForm />
    </Suspense>
  );
}
