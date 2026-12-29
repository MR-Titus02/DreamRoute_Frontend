import { Button } from '@/components/ui/button';
import { ShieldAlert } from 'lucide-react';
import { Link } from 'react-router-dom';
import ThemeToggle from '@/components/ThemeToggle';
import SkipToMain from '@/components/SkipToMain';

const Unauthorized = () => {
  return (
    <>
    <SkipToMain />
    <main id="main-content" tabIndex="-1" className="min-h-screen bg-background px-4 py-8 text-foreground">
      <div className="mx-auto flex max-w-3xl justify-end">
        <ThemeToggle />
      </div>
      <div className="mx-auto mt-12 max-w-md rounded-xl border border-border bg-card p-8 text-center text-card-foreground shadow-sm">
        <ShieldAlert aria-hidden="true" className="mx-auto mb-4 h-14 w-14 text-error" />
        <h1 className="mb-2 text-3xl font-bold">Access denied</h1>
        <p className="mb-6 text-sm text-muted-foreground">
          You don't have permission to view this page. Please check your role or try logging in again.
        </p>
        <Button asChild className="w-full">
          <Link to="/">Go Back Home</Link>
        </Button>
      </div>
    </main>
    </>
  );
};

export default Unauthorized;
