import { CheckCircle } from 'lucide-react';
import { Link } from 'react-router-dom';
import { Button } from '@/components/ui/button';
import ThemeToggle from '@/components/ThemeToggle';
import SkipToMain from '@/components/SkipToMain';

export default function PaymentSuccessPage() {
  return (
    <>
      <SkipToMain />
      <main
        id="main-content"
        tabIndex="-1"
        className="min-h-screen bg-background px-4 py-8 text-foreground"
      >
        <div className="mx-auto flex max-w-3xl justify-end">
          <ThemeToggle />
        </div>
        <div className="mx-auto mt-12 max-w-lg rounded-xl border border-border bg-card p-8 text-center text-card-foreground shadow-sm">
        <CheckCircle size={56} aria-hidden="true" className="mx-auto mb-4 text-success" />
        <h1 className="mb-2 text-3xl font-bold">You’re back from checkout</h1>
        <p className="mb-6 text-muted-foreground">
          If you completed payment, your subscription may take a moment to appear while checkout confirmation is processed.
        </p>

        <div className="flex flex-col sm:flex-row justify-center gap-4">
          <Button asChild>
            <Link to="/dashboard">Go to Dashboard</Link>
          </Button>
          <Button asChild variant="outline">
            <Link to="/feedback">Leave Feedback</Link>
          </Button>
        </div>
      </div>
      </main>
    </>
  );
}
