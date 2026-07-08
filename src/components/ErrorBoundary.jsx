import { Component } from 'react';
import { AlertTriangle } from 'lucide-react';

export default class ErrorBoundary extends Component {
  constructor(props) {
    super(props);
    this.state = { hasError: false };
  }

  static getDerivedStateFromError() {
    return { hasError: true };
  }

  componentDidCatch(error, info) {
    // In a production app this would report to an error-tracking service.
    console.error('Unexpected error caught by ErrorBoundary:', error, info);
  }

  render() {
    if (this.state.hasError) {
      return (
        <div className="flex min-h-screen flex-col items-center justify-center gap-4 bg-cream px-4 text-center dark:bg-charcoal-900">
          <div className="flex h-16 w-16 items-center justify-center rounded-full bg-tomato-500/10 text-tomato-500">
            <AlertTriangle size={30} />
          </div>
          <h1 className="font-display text-2xl font-semibold text-ink dark:text-cream">Something went wrong</h1>
          <p className="max-w-sm text-sm text-ink/60 dark:text-cream/60">
            We hit an unexpected error. Try refreshing the page — if this keeps happening, please let us know.
          </p>
          <button
            onClick={() => window.location.reload()}
            className="rounded-full bg-leaf-600 px-6 py-3 font-semibold text-cream shadow-soft transition hover:bg-leaf-700 dark:bg-leaf-500 dark:text-charcoal-900"
          >
            Reload page
          </button>
        </div>
      );
    }
    return this.props.children;
  }
}
