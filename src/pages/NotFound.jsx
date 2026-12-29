import { Button } from "@/components/ui/button";
import { Link } from "react-router-dom";
import ThemeToggle from "@/components/ThemeToggle";
import SkipToMain from "@/components/SkipToMain";

const NotFound = () => {
  return (
    <>
    <SkipToMain />
    <main id="main-content" tabIndex="-1" className="min-h-screen bg-background px-4 py-8 text-foreground">
      <div className="mx-auto flex max-w-3xl justify-end">
        <ThemeToggle />
      </div>
      <div className="mx-auto mt-12 max-w-md text-center">
        <div className="mb-4 text-6xl font-bold text-muted-foreground">404</div>
        <h1 className="mb-4 text-3xl font-bold text-foreground">
          Page Not Found
        </h1>
        <p className="mb-8 text-muted-foreground">
          The page you're looking for doesn't exist or has been moved.
        </p>
        <div className="flex flex-col sm:flex-row gap-4 justify-center">
          <Button asChild>
            <Link to="/">Go Home</Link>
          </Button>
        </div>
      </div>
    </main>
    </>
  );
};

export default NotFound;
