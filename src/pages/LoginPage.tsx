import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { Button } from '@/components/common/Button';
import { useAuth } from '@/context/AuthContext';
import { useToast } from '@/context/ToastContext';
import { useDocumentTitle } from '@/hooks/useDocumentTitle';
import { isValidEmail } from '@/utils/validation';

export function LoginPage() {
  useDocumentTitle('Client Sign In');
  const navigate = useNavigate();
  const { signIn } = useAuth();
  const { showToast } = useToast();

  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);

    if (!isValidEmail(email)) {
      setError('Please enter a valid email address.');
      return;
    }
    if (!password) {
      setError('Please enter your password.');
      return;
    }

    try {
      setLoading(true);
      await signIn(email, password);
      showToast('Welcome back to SHREE GOVIND PURCHASE');
      navigate('/account');
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Unable to sign in.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="mx-auto flex max-w-md flex-col justify-center px-4 py-16 sm:py-24">
      <div className="border border-[#DFD8CC] bg-[#FAF8F5] p-8 sm:p-10">
        <div className="text-center">
          <p className="text-[11px] font-medium uppercase tracking-[0.24em] text-[#B89B6A]">
            Private Client Access
          </p>
          <h1 className="mt-2 font-serif text-3xl font-normal text-[#141413] sm:text-4xl">
            Sign In
          </h1>
          <p className="mt-2 text-xs text-[#6B655E]">
            Access your saved pieces, private orders, and client profile.
          </p>
        </div>

        <form onSubmit={handleSubmit} noValidate className="mt-8 space-y-5">
          {error && (
            <div className="border border-[#8C3B3B]/40 bg-[#8C3B3B]/5 px-4 py-3 text-xs text-[#8C3B3B]">
              {error}
            </div>
          )}

          <div className="space-y-1.5">
            <label
              htmlFor="login-email"
              className="block text-[10px] font-medium uppercase tracking-[0.18em] text-[#6B655E]"
            >
              Email Address
            </label>
            <input
              id="login-email"
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="client@example.com"
              className="w-full border border-[#DFD8CC] bg-[#FAF8F5] px-3.5 py-3 text-sm text-[#141413] focus:border-[#141413] focus:outline-none"
            />
          </div>

          <div className="space-y-1.5">
            <div className="flex items-center justify-between">
              <label
                htmlFor="login-password"
                className="block text-[10px] font-medium uppercase tracking-[0.18em] text-[#6B655E]"
              >
                Password
              </label>
              <Link
                to="/forgot-password"
                className="text-[11px] text-[#6B655E] underline underline-offset-4 hover:text-[#141413]"
              >
                Forgot Password?
              </Link>
            </div>
            <input
              id="login-password"
              type="password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              placeholder="••••••••"
              className="w-full border border-[#DFD8CC] bg-[#FAF8F5] px-3.5 py-3 text-sm text-[#141413] focus:border-[#141413] focus:outline-none"
            />
          </div>

          <Button type="submit" fullWidth size="lg" isLoading={loading}>
            Sign In
          </Button>
        </form>

        <div className="mt-6 border-t border-[#DFD8CC] pt-6 text-center text-xs text-[#6B655E]">
          New to SHREE GOVIND PURCHASE?{' '}
          <Link
            to="/register"
            className="font-medium text-[#141413] underline underline-offset-4 hover:text-[#B89B6A]"
          >
            Create an Account
          </Link>
        </div>
      </div>
    </div>
  );
}
