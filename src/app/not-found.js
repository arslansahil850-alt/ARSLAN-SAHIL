import Link from "next/link";
import BrandLogo from "@/components/ui/BrandLogo";

export default function NotFound() {
  return (
    <main className="system-page container">
      <div className="system-content">
        <Link href="/" className="system-brand-link">
          <BrandLogo variant="system" withName />
        </Link>

        <span className="system-code">404</span>

        <h1>Page Not Found</h1>

        <p className="text-secondary">
          The page you are looking for does not exist or may have been moved.
        </p>

        <Link href="/" className="btn-primary">
          Back to Homepage
        </Link>
      </div>
    </main>
  );
}
