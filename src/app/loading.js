import BrandLogo from "@/components/ui/BrandLogo";

export default function Loading() {
  return (
    <main className="system-page container">
      <div className="loading-content">
        <div className="system-brand-link">
          <BrandLogo variant="system" priority withName />
        </div>

        <div className="loading-spinner" aria-hidden="true"></div>

        <h2>Loading Experience</h2>

        <p className="text-secondary">
          Please wait while the page loads...
        </p>
      </div>
    </main>
  );
}
