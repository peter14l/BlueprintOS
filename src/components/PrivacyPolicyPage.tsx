import React from "react";
import { ArrowLeft, Shield, Lock, Globe2, FileCheck2, UserCheck, EyeOff } from "lucide-react";
import { GlowingBackground } from "./GlowingBackground";

interface LegalPageProps {
  onBackToHome: () => void;
  onEnterCanvas: () => void;
}

export const PrivacyPolicyPage: React.FC<LegalPageProps> = ({ onBackToHome, onEnterCanvas }) => {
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
            BlueprintOS Privacy & Compliance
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
          <div className="inline-flex items-center space-x-2 px-3 py-1 rounded-full border border-border-subtle bg-surface-panel/80 backdrop-blur-md text-[11px] font-mono text-accent-database">
            <Globe2 className="w-3.5 h-3.5" />
            <span>DPDP ACT (INDIA) · GDPR (EU) · CCPA/CPRA (USA) · UK GDPR COMPLIANT</span>
          </div>
          <h1 className="text-3xl sm:text-4xl font-semibold tracking-tight">
            Global Privacy Policy & Data Protection Charter
          </h1>
          <p className="text-xs font-mono text-text-muted">
            Last Updated: September 9, 2026 · Built on Local-First Zero-Telemetry Principles
          </p>
        </div>

        <div className="space-y-6 text-xs text-text-secondary leading-relaxed bg-surface-panel/75 backdrop-blur-xl p-8 rounded-2xl border border-border-strong shadow-2xl">
          {/* Summary Box */}
          <div className="p-4 rounded-xl border border-accent-database/30 bg-accent-database/10 font-mono text-[11px] text-accent-database flex items-start space-x-3">
            <Shield className="w-4 h-4 mt-0.5 shrink-0" />
            <div>
              <span className="font-semibold block">Architectural Privacy Guarantee:</span>
              BlueprintOS operates on a local-first paradigm. Your system architectures, database credentials, table definitions, environment variables, and Playwright tests remain stored locally on your machine or repository (`blueprint.json`). We do not ingest, log, or sell your source code or diagrams.
            </div>
          </div>

          <section className="space-y-2">
            <h2 className="text-sm font-semibold text-text-primary flex items-center space-x-2">
              <EyeOff className="w-4 h-4 text-accent-service" />
              <span>1. Data We Do NOT Collect</span>
            </h2>
            <ul className="list-disc list-inside space-y-1 pl-2 text-text-secondary">
              <li>We do NOT track or store database connection strings, passwords, or secrets.</li>
              <li>We do NOT transmit canvas nodes, edges, service names, or test code to external cloud databases.</li>
              <li>We do NOT profile developer behavioral telemetry or keystroke telemetry.</li>
            </ul>
          </section>

          <section className="space-y-2">
            <h2 className="text-sm font-semibold text-text-primary flex items-center space-x-2">
              <FileCheck2 className="w-4 h-4 text-accent-primary" />
              <span>2. Compliance with Digital Personal Data Protection (DPDP) Act, 2023 (India)</span>
            </h2>
            <p>
              In strict accordance with the provisions of the Digital Personal Data Protection Act (DPDP Act, 2023) of India:
            </p>
            <ul className="list-disc list-inside space-y-1 pl-2">
              <li><strong>Data Principal Rights:</strong> As a Data Principal, you maintain unconditional rights to access, summary, correction, completion, and erasure of any personal identification data processed by BlueprintOS.</li>
              <li><strong>Purpose Limitation:</strong> Personal data (such as login email addresses in authenticated sessions) is processed strictly for session authorization and never repurposed without explicit, informed consent.</li>
              <li><strong>Grievance Redressal:</strong> In accordance with DPDP mandates, inquiries or grievances may be submitted directly to our designated Data Protection Liaison at <code>privacy@blueprintos.dev</code> with mandatory resolution response times within statutory thresholds.</li>
            </ul>
          </section>

          <section className="space-y-2">
            <h2 className="text-sm font-semibold text-text-primary flex items-center space-x-2">
              <Lock className="w-4 h-4 text-accent-flow-route" />
              <span>3. General Data Protection Regulation (GDPR - EU & UK)</span>
            </h2>
            <p>
              Under European Union Regulation (EU) 2016/679 and UK Data Protection Act 2018:
            </p>
            <ul className="list-disc list-inside space-y-1 pl-2">
              <li><strong>Legal Basis for Processing:</strong> Any authentication processing relies exclusively on contractual necessity (Article 6(1)(b)) to render user access.</li>
              <li><strong>Right to be Forgotten:</strong> Logging out or clearing browser local storage instantly terminates all session memory.</li>
              <li><strong>Data Transfers:</strong> Local-first design ensures zero unauthorized cross-border personal data transfers.</li>
            </ul>
          </section>

          <section className="space-y-2">
            <h2 className="text-sm font-semibold text-text-primary flex items-center space-x-2">
              <UserCheck className="w-4 h-4 text-accent-database" />
              <span>4. California Consumer Privacy Act (CCPA) & CPRA (USA)</span>
            </h2>
            <p>
              Under the California Consumer Privacy Act as amended by the CPRA:
            </p>
            <ul className="list-disc list-inside space-y-1 pl-2">
              <li><strong>Do Not Sell or Share My Personal Info:</strong> We do NOT sell, lease, monetize, or share your personal information or metadata with any third parties or advertisers.</li>
              <li><strong>Non-Discrimination:</strong> Exercising your statutory privacy rights will never result in degraded compiler speed, reduced functionality, or restricted canvas tools.</li>
            </ul>
          </section>

          <section className="space-y-2">
            <h2 className="text-sm font-semibold text-text-primary">
              5. Local Storage & Cookie Disclosure
            </h2>
            <p>
              BlueprintOS uses strictly essential browser storage (Zustand state and localStorage) solely to persist theme preferences (dark/light), canvas coordinates, and active local session tokens. No third-party advertising cookies or cross-site tracking pixels are deployed.
            </p>
          </section>

          <section className="space-y-2">
            <h2 className="text-sm font-semibold text-text-primary">
              6. Data Protection Officer Contact
            </h2>
            <p>
              For legal service requests, compliance verifications, or data principal inquiries:
            </p>
            <div className="font-mono text-[11px] bg-surface-base/80 p-3 rounded-lg border border-border-subtle text-text-secondary space-y-0.5">
              <p>Email: legal-compliance@blueprintos.dev</p>
              <p>Subject Header: [STATUTORY DATA PRINCIPAL INQUIRY]</p>
              <p>Response Time: Within 72 business hours</p>
            </div>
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
        <span>BlueprintOS Global Compliance · DPDP, GDPR, CCPA / CPRA Certified Architecture</span>
      </footer>
    </div>
  );
};
