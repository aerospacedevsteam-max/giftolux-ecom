import { CheckCircle2 } from 'lucide-react';
import { useState } from 'react';
import { Link } from 'react-router-dom';
import { Button } from '@/components/common/Button';
import { useAuth } from '@/context/AuthContext';
import { useDocumentTitle } from '@/hooks/useDocumentTitle';
import { isValidEmail } from '@/utils/validation';

export function ForgotPasswordPage() {
  useDocumentTitle('Reset Password');
  const { requestPasswordReset } = useAuth();

  const [email, setEmail] = useState('');
  const [error, setError] = useState<string | null>(null);
  const [confirmation, setConfirmation] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);
    if (!isValidEmail(email)) {
      setError('Please enter a valid email address.');
      return;
    }

    setLoading(true);
    const msg = await requestPasswordReset(email);
    setLoading(false);
    setConfirmation(msg);
  };

  return (
    <div className="mx-auto flex max-w-md flex-col justify-center px-4 py-16 sm:py-24">
      <div className="border border-[#DFD8CC] bg-[#FAF8F5] p-8 sm:p-10">
        <div className="text-center">
          <p className="text-[11px] font-medium uppercase tracking-[0.24em] text-[#B89B6A]">
            Account Recovery
          </p>
          <h1 className="mt-2 font-serif text-3xl font-normal text-[#141413] sm:text-4xl">
            Reset Password
          </h1>
          <p className="mt-2 text-xs text-[#6B655E]">
            Enter the email address associated with your SHREE GOVIND PURCHASE profile.
          </p>
        </div>

        {confirmation ? (
          <div className="mt-8 space-y-6 text-center">
            <div className="flex flex-col items-center gap-3 border border-[#DFD8CC] bg-[#F1ECE4]/60 p-5 text-xs leading-relaxed text-[#141413]">
              <CheckCircle2 className="h-5 w-5 text-[#B89B6A]" />
              <p>{confirmation}</p>
            </div>
            <Link to="/login" className="block">
              <Button fullWidth variant="outline">
                Return to Sign In
              </Button>
            </Link>
          </div>
        ) : (
          <form onSubmit={handleSubmit} noValidate className="mt-8 space-y-5">
            {error && (
              <div className="border border-[#8C3B3B]/40 bg-[#8C3B3B]/5 px-4 py-3 text-xs text-[#8C3B3B]">
                {error}
              </div>
            )}

            <div className="space-y-1.5">
              <label
                htmlFor="reset-email"
                className="block text-[10px] font-medium uppercase tracking-[0.18em] text-[#6B655E]"
              >
                Email Address
              </label>
              <input
                id="reset-email"
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="client@example.com"
                className="w-full border border-[#DFD8CC] bg-[#FAF8F5] px-3.5 py-3 text-sm text-[#141413] focus:border-[#141413] focus:outline-none"
              />
            </div>

            <Button type="submit" fullWidth size="lg" isLoading={loading}>
              Send Reset Link
            </Button>
          </form>
        )}

        <div className="mt-6 border-t border-[#DFD8CC] pt-6 text-center text-xs text-[#6B655E]">
          Remembered your password?{' '}
          <Link
            to="/login"
            className="font-medium text-[#141413] underline underline-offset-4 hover:text-[#B89B6A]"
          >
            Back to Sign In
          </Link>
        </div>
      </div>
    </div>
  );
}
