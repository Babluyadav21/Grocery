import { Link } from 'react-router-dom';
import { CircleOff } from 'lucide-react';

export default function NotFound() {
  return (
    <div className="mx-auto flex max-w-lg flex-col items-center gap-4 px-4 py-24 text-center">
      <CircleOff size={48} className="text-leaf-600 dark:text-leaf-400" />
      <h1 className="font-display text-3xl font-semibold">Page not found</h1>
      <p className="text-ink/60 dark:text-cream/60">The page you're looking for doesn't exist or has moved.</p>
      <Link to="/" className="btn-primary mt-2">Back to home</Link>
    </div>
  );
}
