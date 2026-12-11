import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { Button } from '@/components/common/Button';
import { useAuth } from '@/context/AuthContext';
import { useToast } from '@/context/ToastContext';
import { useDocumentTitle } from '@/hooks/useDocumentTitle';
import { isValidEmail, validatePassword } from '@/utils/validation';

export function RegisterPage() {
  useDocumentTitle('Create Account');
  const navigate = useNavigate();
  const { signUp } = useAuth();
  const { showToast } = useToast();

  const [firstName, setFirstName] = useState('');
  const [lastName, setLastName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [error, setError] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);

    if (!firstName.trim() || !lastName.trim()) {
      setError('Please provide both your first and last name.');
      return;
    }
    if (!isValidEmail(email)) {
      setError('Please enter a valid email address.');
      return;
    }
    const pwdErr = validatePassword(password);
    if (pwdErr) {
      setError(pwdErr);
      return;
    }
    if (password !== confirmPassword) {
      setError('Passwords do not match.');
      return;
    }

    try {
      setLoading(true);
      const { requiresEmailConfirmation } = await signUp({
        firstName,
        lastName,
        email,
        password,
      });
      if (requiresEmailConfirmation) {
        showToast('Account created. Please check your email to confirm your address.', 'info');
        navigate('/login');
      } else {
        showToast('Your SHREE GOVIND PURCHASE client profile has been created');
        navigate('/account');
      }
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Unable to register.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="mx-auto flex max-w-md flex-col justify-center px-4 py-16 sm:py-24">
      <div className="border border-[#DFD8CC] bg-[#FAF8F5] p-8 sm:p-10">
        <div className="text-center">
          <p className="text-[11px] font-medium uppercase tracking-[0.24em] text-[#B89B6A]">
            Maison Membership
          </p>
          <h1 className="mt-2 font-serif text-3xl font-normal text-[#141413] sm:text-4xl">
            Create Account
          </h1>
          <p className="mt-2 text-xs text-[#6B655E]">
            Enjoy expedited checkout, order tracking, and seasonal previews.
          </p>
        </div>

        <form onSubmit={handleSubmit} noValidate className="mt-8 space-y-4">
          {error && (
            <div className="border border-[#8C3B3B]/40 bg-[#8C3B3B]/5 px-4 py-3 text-xs text-[#8C3B3B]">
              {error}
            </div>
          )}

          <div className="grid grid-cols-2 gap-3">
            <div className="space-y-1.5">
              <label
                htmlFor="reg-first"
                className="block text-[10px] font-medium uppercase tracking-[0.18em] text-[#6B655E]"
              >
                First Name
              </label>
              <input
                id="reg-first"
                type="text"
                value={firstName}
                onChange={(e) => setFirstName(e.target.value)}
                className="w-full border border-[#DFD8CC] bg-[#FAF8F5] px-3.5 py-3 text-sm text-[#141413] focus:border-[#141413] focus:outline-none"
              />
            </div>

            <div className="space-y-1.5">
              <label
                htmlFor="reg-last"
                className="block text-[10px] font-medium uppercase tracking-[0.18em] text-[#6B655E]"
              >
                Last Name
              </label>
              <input
                id="reg-last"
                type="text"
                value={lastName}
                onChange={(e) => setLastName(e.target.value)}
                className="w-full border border-[#DFD8CC] bg-[#FAF8F5] px-3.5 py-3 text-sm text-[#141413] focus:border-[#141413] focus:outline-none"
              />
            </div>
          </div>

          <div className="space-y-1.5">
            <label
              htmlFor="reg-email"
              className="block text-[10px] font-medium uppercase tracking-[0.18em] text-[#6B655E]"
            >
              Email Address
            </label>
            <input
              id="reg-email"
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              className="w-full border border-[#DFD8CC] bg-[#FAF8F5] px-3.5 py-3 text-sm text-[#141413] focus:border-[#141413] focus:outline-none"
            />
          </div>

          <div className="space-y-1.5">
            <label
              htmlFor="reg-password"
              className="block text-[10px] font-medium uppercase tracking-[0.18em] text-[#6B655E]"
            >
              Password (min. 8 characters)
            </label>
            <input
              id="reg-password"
              type="password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              className="w-full border border-[#DFD8CC] bg-[#FAF8F5] px-3.5 py-3 text-sm text-[#141413] focus:border-[#141413] focus:outline-none"
            />
          </div>

          <div className="space-y-1.5">
            <label
              htmlFor="reg-confirm"
              className="block text-[10px] font-medium uppercase tracking-[0.18em] text-[#6B655E]"
            >
              Confirm Password
            </label>
            <input
              id="reg-confirm"
              type="password"
              value={confirmPassword}
              onChange={(e) => setConfirmPassword(e.target.value)}
              className="w-full border border-[#DFD8CC] bg-[#FAF8F5] px-3.5 py-3 text-sm text-[#141413] focus:border-[#141413] focus:outline-none"
            />
          </div>

          <Button type="submit" fullWidth size="lg" isLoading={loading} className="mt-2">
            Create Account
          </Button>
        </form>

        <div className="mt-6 border-t border-[#DFD8CC] pt-6 text-center text-xs text-[#6B655E]">
          Already registered?{' '}
          <Link
            to="/login"
            className="font-medium text-[#141413] underline underline-offset-4 hover:text-[#B89B6A]"
          >
            Sign In
          </Link>
        </div>
      </div>
    </div>
  );
}
