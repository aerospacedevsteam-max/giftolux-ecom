import { Link } from 'react-router-dom';
import { Button } from '@/components/common/Button';
import { useDocumentTitle } from '@/hooks/useDocumentTitle';

export function NotFoundPage() {
  useDocumentTitle('Page Not Found');

  return (
    <div className="mx-auto flex max-w-xl flex-col items-center justify-center px-4 py-24 text-center">
      <p className="text-[11px] font-medium uppercase tracking-[0.28em] text-[#B89B6A]">Error 404</p>
      <h1 className="mt-3 font-serif text-5xl font-normal text-[#141413]">Page Not Found</h1>
      <p className="mt-3 text-sm leading-relaxed text-[#6B655E]">
        The salon page you are looking for has moved or no longer exists. Return to the main
        gallery to continue exploring SHREE GOVIND PURCHASE.
      </p>
      <div className="mt-8 flex gap-3">
        <Link to="/">
          <Button>Return Home</Button>
        </Link>
        <Link to="/shop">
          <Button variant="outline">Shop All</Button>
        </Link>
      </div>
    </div>
  );
}
