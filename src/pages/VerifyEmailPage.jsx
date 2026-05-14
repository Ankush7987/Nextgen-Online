import { useMemo, useState } from 'react';
import { ArrowLeft, CheckCircle2, Mail, RefreshCw, ShieldCheck } from 'lucide-react';
import { useAuth } from '../context/AuthContext.jsx';

export default function VerifyEmailPage() {
  const { verifyEmail, resendVerification } = useAuth();

  const params = new URLSearchParams(window.location.search);
  const emailFromUrl = params.get('email') || '';

  const [email, setEmail] = useState(emailFromUrl);
  const [code, setCode] = useState('');
  const [message, setMessage] = useState(
    emailFromUrl ? 'Verification code email par send ho chuka hai.' : ''
  );
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);

  const cleanCode = useMemo(() => code.replace(/\D/g, '').slice(0, 6), [code]);

  async function handleVerify(event) {
    event.preventDefault();

    if (!email || cleanCode.length !== 6) {
      setError('Email aur 6 digit verification code required hai.');
      return;
    }

    setLoading(true);
    setError('');

    try {
      const data = await verifyEmail({
        email,
        code: cleanCode,
      });

      window.location.href = data.user.role === 'admin' ? '/admin' : '/';
    } catch (err) {
      setError(err.message || 'Email verification failed.');
    } finally {
      setLoading(false);
    }
  }

  async function handleResend() {
    if (!email) {
      setError('Pehle email enter karo.');
      return;
    }

    setLoading(true);
    setError('');
    setMessage('');

    try {
      const data = await resendVerification(email);
      setMessage(data.message || 'Verification code sent again.');
    } catch (err) {
      setError(err.message || 'Could not resend verification code.');
    } finally {
      setLoading(false);
    }
  }

  return (
    <div className="min-h-screen bg-[radial-gradient(circle_at_12%_10%,rgba(14,165,233,0.18),transparent_32%),radial-gradient(circle_at_88%_12%,rgba(20,184,166,0.18),transparent_36%)] bg-slate-50 px-4 py-10">
      <div className="mx-auto flex min-h-[calc(100vh-80px)] max-w-5xl items-center justify-center">
        <div className="w-full max-w-xl rounded-[2rem] bg-white p-6 shadow-2xl shadow-blue-500/10 sm:p-10">
          <a
            href="/login"
            className="mb-8 inline-flex items-center gap-2 rounded-full bg-slate-100 px-4 py-2 text-sm font-black text-slate-700"
          >
            <ArrowLeft size={16} /> Back to Login
          </a>

          <div className="mb-8 flex items-center gap-3">
            <span className="flex h-12 w-12 items-center justify-center overflow-hidden rounded-2xl bg-white shadow-lg ring-1 ring-slate-200">
              <img src="/icon.png" alt="NextGen Online" className="h-9 w-9 object-contain" />
            </span>

            <div>
              <strong className="block text-lg font-black text-slate-950">NEXTGEN ONLINE</strong>
              <small className="text-xs font-black uppercase tracking-[0.2em] text-slate-500">
                Email Verification
              </small>
            </div>
          </div>

          <div className="mb-5 inline-flex items-center gap-2 rounded-full bg-blue-50 px-4 py-2 text-xs font-black uppercase tracking-[0.18em] text-blue-700">
            <ShieldCheck size={16} /> Secure Verification
          </div>

          <h2 className="text-4xl font-black tracking-[-0.05em] text-slate-950">
            Verify Your Email
          </h2>

          <p className="mt-2 text-sm font-semibold leading-7 text-slate-500">
            Email par aaya hua 6 digit code enter karo. Verify hone ke baad hi account access milega.
          </p>

          {message && (
            <div className="mt-5 rounded-2xl border border-emerald-200 bg-emerald-50 p-4 text-sm font-bold text-emerald-700">
              {message}
            </div>
          )}

          {error && (
            <div className="mt-5 rounded-2xl border border-red-200 bg-red-50 p-4 text-sm font-bold text-red-600">
              {error}
            </div>
          )}

          <form onSubmit={handleVerify} className="mt-8 space-y-5">
            <label className="block">
              <span className="mb-2 flex items-center gap-2 text-sm font-black text-slate-800">
                <Mail size={16} className="text-blue-600" /> Email
              </span>

              <input
                type="email"
                value={email}
                onChange={(event) => setEmail(event.target.value)}
                placeholder="you@example.com"
                className="w-full rounded-2xl border border-slate-200 bg-slate-50 px-4 py-4 text-sm font-semibold outline-none transition focus:border-blue-400 focus:bg-white focus:ring-4 focus:ring-blue-100"
              />
            </label>

            <label className="block">
              <span className="mb-2 flex items-center gap-2 text-sm font-black text-slate-800">
                <CheckCircle2 size={16} className="text-blue-600" /> Verification Code
              </span>

              <input
                type="text"
                inputMode="numeric"
                value={cleanCode}
                onChange={(event) => setCode(event.target.value)}
                placeholder="Enter 6 digit code"
                className="w-full rounded-2xl border border-slate-200 bg-slate-50 px-4 py-4 text-center text-2xl font-black tracking-[0.35em] text-slate-950 outline-none transition focus:border-blue-400 focus:bg-white focus:ring-4 focus:ring-blue-100"
              />
            </label>

            <button
              type="submit"
              disabled={loading}
              className="inline-flex w-full items-center justify-center gap-2 rounded-full bg-gradient-to-r from-blue-600 to-cyan-500 px-7 py-4 text-sm font-black text-white shadow-xl shadow-blue-500/20 transition hover:-translate-y-1 disabled:opacity-70"
            >
              <CheckCircle2 size={18} />
              {loading ? 'Verifying...' : 'Verify Email'}
            </button>

            <button
              type="button"
              onClick={handleResend}
              disabled={loading}
              className="inline-flex w-full items-center justify-center gap-2 rounded-full border border-slate-200 bg-white px-7 py-4 text-sm font-black text-slate-700 shadow-sm transition hover:border-blue-200 hover:bg-blue-50 hover:text-blue-700 disabled:opacity-70"
            >
              <RefreshCw size={18} />
              Resend Code
            </button>
          </form>
        </div>
      </div>
    </div>
  );
}