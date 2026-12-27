import { Link } from "react-router-dom";
import { ArrowLeft } from "lucide-react";

const NotFound = () => {
  return (
    <div className="min-h-screen flex items-center justify-center bg-background px-6">
      <div className="text-center">
        <p className="text-sm text-muted-foreground">404</p>
        <h1 className="mt-3 text-3xl md:text-4xl font-semibold tracking-[-0.03em] text-foreground">
          This page doesn't exist.
        </h1>
        <Link to="/" className="mt-8 inline-flex items-center gap-2 text-sm font-medium text-foreground">
          <ArrowLeft size={14} />
          Back home
        </Link>
      </div>
    </div>
  );
};

export default NotFound;
