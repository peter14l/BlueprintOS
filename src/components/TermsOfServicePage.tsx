import React from "react";
import { ArrowLeft, ShieldCheck, Scale, FileText, CheckCircle2 } from "lucide-react";
import { GlowingBackground } from "./GlowingBackground";

interface LegalPageProps {
  onBackToHome: () => void;
  onEnterCanvas: () => void;
}

export const TermsOfServicePage: React.FC<LegalPageProps> = ({ onBackToHome, onEnterCanvas }) => {
  return (
    <div className="relative min-h-screen w-full bg-surface-base text-text-primary flex flex-col justify-between p-6">
      <GlowingBackground />

      {/* Top Header */}
      <header className="relative z-10 max-w-4xl w-full mx-auto flex items-center justify-between pb-6 border-b border-border-subtle">
        <div className="flex items-center space-x-2">
          <div className="w-5 h-5 rounded bg-accent-primary flex items-center justify-center font-mono text-[11px] font-bold text-white tracking-tighter">
            BP
          </div>
          <span className="font-semibold text-xs tracking-tight text-text-primary">
            BlueprintOS Legal
          </span>
        </div>

        <button
          onClick={onBackToHome}
          className="h-8 px-3 rounded-md border border-border-subtle bg-surface-panel/80 backdrop-blur-md hover:bg-surface-subtle text-text-secondary hover:text-text-primary text-xs font-mono flex items-center space-x-1.5 transition-colors"
        >
          <ArrowLeft className="w-3.5 h-3.5" />
          <span>Return Home</span>
        </button>
      </header>

      {/* Content Container */}
      <main className="relative z-10 max-w-4xl w-full mx-auto py-12 space-y-8 font-sans">
        <div className="space-y-3">
          <div className="inline-flex items-center space-x-2 px-3 py-1 rounded-full border border-border-subtle bg-surface-panel/80 backdrop-blur-md text-[11px] font-mono text-accent-primary">
            <Scale className="w-3.5 h-3.5" />
            <span>TERMS OF SERVICE · GLOBAL JURISDICTIONS</span>
          </div>
          <h1 className="text-3xl sm:text-4xl font-semibold tracking-tight">
            Terms of Service & Licensing Agreement
          </h1>
          <p className="text-xs font-mono text-text-muted">
            Last Updated: September 9, 2026 · Effective Globally
          </p>
        </div>

        <div className="space-y-6 text-xs text-text-secondary leading-relaxed bg-surface-panel/75 backdrop-blur-xl p-8 rounded-2xl border border-border-strong shadow-2xl">
          <section className="space-y-2">
            <h2 className="text-sm font-semibold text-text-primary flex items-center space-x-2">
              <FileText className="w-4 h-4 text-accent-service" />
              <span>1. Acceptance of Terms & Local-First Architectural Scope</span>
            </h2>
            <p>
              By accessing, downloading, or utilizing the BlueprintOS platform, CLI tools, compilers, or visual canvases (collectively, the &quot;Service&quot;), you acknowledge and agree to be bound by these Terms of Service. If you are entering into this agreement on behalf of a company, enterprise, or legal entity, you represent that you possess the authority to bind such entity.
            </p>
          </section>

          <section className="space-y-2">
            <h2 className="text-sm font-semibold text-text-primary flex items-center space-x-2">
              <ShieldCheck className="w-4 h-4 text-accent-database" />
              <span>2. Intellectual Property & Absolute User Ownership of Generated Code</span>
            </h2>
            <p>
              <strong>Your Systems, Your Code:</strong> BlueprintOS claims zero ownership, licensing rights, royalties, or title over any architecture designs, flow diagrams, Docker Compose configurations, PostgreSQL / Supabase DDL migrations, or Playwright test suites generated using the Service.
            </p>
            <p>
              All code and artifacts generated through deterministic AST transformation remain 100% your exclusive intellectual property and may be deployed, commercialized, or distributed under any proprietary or open-source license of your choosing.
            </p>
          </section>

          <section className="space-y-2">
            <h2 className="text-sm font-semibold text-text-primary flex items-center space-x-2">
              <CheckCircle2 className="w-4 h-4 text-accent-flow-route" />
              <span>3. Acceptable Use & Operational Boundaries</span>
            </h2>
            <p>
              You agree not to utilize the Service to design, simulate, or orchestrate systems intended for unlawful surveillance, malicious cyberattacks, distributed denial of service (DDoS) automation, or violations of international cyber-safety statutes.
            </p>
          </section>

          <section className="space-y-2">
            <h2 className="text-sm font-semibold text-text-primary">
              4. Disclaimer of Warranties (AS-IS AST Compilation)
            </h2>
            <p>
              The Service, compilers, and parsers are provided on an &quot;AS IS&quot; and &quot;AS AVAILABLE&quot; basis without warranties of any kind. While BlueprintOS deterministic AST algorithms are designed for mathematical syntax validity, users remain responsible for validating, benchmarking, and securing their infrastructure and database migrations prior to production deployment.
            </p>
          </section>

          <section className="space-y-2">
            <h2 className="text-sm font-semibold text-text-primary">
              5. Governing Law & Dispute Resolution
            </h2>
            <p>
              These Terms shall be interpreted in accordance with internationally recognized commercial arbitration standards, with venue established by mutual consent of the parties or the applicable jurisdiction of consumer protection treaties where mandated by local statute.
            </p>
          </section>
        </div>

        {/* Action Button */}
        <div className="flex justify-between items-center pt-4">
          <button
            onClick={onBackToHome}
            className="text-xs font-mono text-text-secondary hover:text-text-primary flex items-center space-x-1.5 transition-colors"
          >
            <ArrowLeft className="w-3.5 h-3.5" />
            <span>Back to Main Page</span>
          </button>
          <button
            onClick={onEnterCanvas}
            className="h-9 px-5 rounded-md bg-accent-primary hover:bg-accent-primary/90 text-white text-xs font-medium transition-all shadow-sm"
          >
            <span>Launch Canvas</span>
          </button>
        </div>
      </main>

      {/* Footer */}
      <footer className="relative z-10 max-w-4xl w-full mx-auto text-center font-mono text-[11px] text-text-muted pt-8 border-t border-border-subtle">
        <span>BlueprintOS Global Compliance · Standard Terms of Service</span>
      </footer>
    </div>
  );
};
