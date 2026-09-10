import React, { useEffect, useRef, useState } from "react";
import gsap from "gsap";
import { GlowingBackground } from "./GlowingBackground";
import {
  ArrowRight,
  Cpu,
  Workflow,
  Terminal,
  Code2,
  Database,
  Sun,
  Moon,
  Zap,
  Copy,
  Check,
  Boxes,
  Lock,
  RefreshCw
} from "lucide-react";

interface LandingPageProps {
  onEnterCanvas: () => void;
  onOpenLogin: () => void;
  onOpenTerms: () => void;
  onOpenPrivacy: () => void;
  onTrigger404: () => void;
  isDarkTheme: boolean;
  onToggleTheme: () => void;
  isAuthenticated: boolean;
  userName?: string;
}

export const LandingPage: React.FC<LandingPageProps> = ({
  onEnterCanvas,
  onOpenLogin,
  onOpenTerms,
  onOpenPrivacy,
  onTrigger404,
  isDarkTheme,
  onToggleTheme,
  isAuthenticated,
  userName,
}) => {
  const heroRef = useRef<HTMLDivElement>(null);
  const badgeRef = useRef<HTMLDivElement>(null);
  const headingRef = useRef<HTMLHeadingElement>(null);
  const subtitleRef = useRef<HTMLParagraphElement>(null);
  const ctaRef = useRef<HTMLDivElement>(null);
  const demoBoxRef = useRef<HTMLDivElement>(null);
  const metricsRef = useRef<HTMLDivElement>(null);
  const nodesRef = useRef<HTMLDivElement>(null);

  const [activeTab, setActiveTab] = useState<"docker" | "sql" | "playwright">("docker");
  const [copied, setCopied] = useState(false);
  const [activeWorkflowStep, setActiveWorkflowStep] = useState(1);

  // GSAP Entrance Animations
  useEffect(() => {
    const ctx = gsap.context(() => {
      const tl = gsap.timeline({ defaults: { ease: "power3.out" } });

      tl.fromTo(
        badgeRef.current,
        { opacity: 0, y: -16 },
        { opacity: 1, y: 0, duration: 0.6 }
      )
        .fromTo(
          headingRef.current,
          { opacity: 0, y: 24 },
          { opacity: 1, y: 0, duration: 0.8 },
          "-=0.3"
        )
        .fromTo(
          subtitleRef.current,
          { opacity: 0, y: 16 },
          { opacity: 1, y: 0, duration: 0.7 },
          "-=0.4"
        )
        .fromTo(
          ctaRef.current,
          { opacity: 0, scale: 0.95 },
          { opacity: 1, scale: 1, duration: 0.5 },
          "-=0.3"
        )
        .fromTo(
          demoBoxRef.current,
          { opacity: 0, y: 40, rotationX: 4 },
          { opacity: 1, y: 0, rotationX: 0, duration: 1, ease: "power4.out" },
          "-=0.2"
        );

      // Micro-animation for nodes floating slightly
      if (nodesRef.current) {
        const cards = nodesRef.current.children;
        gsap.fromTo(
          cards,
          { opacity: 0, y: 20 },
          {
            opacity: 1,
            y: 0,
            stagger: 0.15,
            duration: 0.7,
            ease: "back.out(1.4)",
            delay: 0.8,
          }
        );
      }

      // Metrics counter effect
      if (metricsRef.current) {
        gsap.fromTo(
          metricsRef.current.children,
          { opacity: 0, y: 15 },
          { opacity: 1, y: 0, stagger: 0.1, duration: 0.6, delay: 1.1 }
        );
      }
    }, heroRef);

    return () => ctx.revert();
  }, []);

  const sampleCodes = {
    docker: `version: "3.8"
services:
  api-gateway:
    image: node:20-alpine
    ports:
      - "8080:8080"
    environment:
      DATABASE_URL: postgres://user:pass@main-db:5432/core
      REDIS_URL: redis://event-broker:6379
    depends_on:
      - main-db
      - event-broker
    restart: unless-stopped

  main-db:
    image: postgres:16-alpine
    environment:
      POSTGRES_DB: core
    volumes:
      - pgdata:/var/lib/postgresql/data

volumes:
  pgdata:`,
    sql: `-- Target: PostgreSQL 16 / Supabase Schema DDL
CREATE EXTENSION IF NOT EXISTS "pgcrypto";

CREATE TABLE IF NOT EXISTS "users" (
  "id" UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  "email" VARCHAR(255) UNIQUE NOT NULL,
  "created_at" TIMESTAMPTZ DEFAULT now()
);

CREATE TABLE IF NOT EXISTS "orders" (
  "id" UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  "user_id" UUID REFERENCES "users" ("id") ON DELETE CASCADE,
  "status" VARCHAR(50) NOT NULL DEFAULT 'pending',
  "total_cents" INTEGER NOT NULL
);

CREATE INDEX IF NOT EXISTS "idx_orders_user_id" ON "orders" ("user_id");`,
    playwright: `import { test, expect } from "@playwright/test";

test.describe("E-Commerce Order Verification Flow", () => {
  test("User places order and validates database transaction", async ({ page }) => {
    // Step 1: Navigate to checkout route
    await page.goto("/checkout");

    // Step 2: Fill billing information
    await page.fill("input[name=\\"email\\"]", "developer@blueprintos.dev");
    await page.click("button[type=\\"submit\\"]");

    // Step 3: Trigger API endpoint assertion
    const resp = await page.request.post("/api/v1/orders/verify");
    expect(resp.status()).toBe(200);

    // Step 4: Validate route transition
    await expect(page).toHaveURL("/orders/confirmation");
  });
});`,
  };

  const handleCopyCode = () => {
    navigator.clipboard.writeText(sampleCodes[activeTab]);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <div
      ref={heroRef}
      className="w-full relative min-h-screen bg-transparent text-text-primary selection:bg-accent-primary/20 selection:text-text-primary"
    >
      {/* Animated Floating Glowing Mesh & Orbs */}
      <GlowingBackground />

      {/* Precision Top Navigation */}
      <nav className="sticky top-0 z-50 w-full border-b border-border-subtle bg-surface-base/80 backdrop-blur-md px-6 h-14 flex items-center justify-between">
        <div className="flex items-center space-x-3">
          <div className="w-6 h-6 rounded bg-accent-primary flex items-center justify-center font-mono text-xs font-bold text-white tracking-tighter shadow-sm">
            BP
          </div>
          <span className="font-semibold text-sm tracking-tight text-text-primary">
            BlueprintOS
          </span>
          <span className="hidden sm:inline-block font-mono text-[10px] text-text-muted px-1.5 py-0.5 rounded border border-border-subtle bg-surface-panel uppercase tracking-wider">
            v1.0.0
          </span>
        </div>

        {/* Center Nav Links */}
        <div className="hidden md:flex items-center space-x-6 text-xs font-mono text-text-secondary">
          <a href="#dual-engine" className="hover:text-text-primary transition-colors">
            Dual Engine
          </a>
          <a href="#code-generators" className="hover:text-text-primary transition-colors">
            Compilers
          </a>
          <a href="#pipeline" className="hover:text-text-primary transition-colors">
            CI/CD Pipeline
          </a>
          <a href="#specs" className="hover:text-text-primary transition-colors">
            Format Spec
          </a>
        </div>

        <div className="flex items-center space-x-3 text-xs">
          {/* Quick Search / Command Palette Badge */}
          <button
            onClick={() => window.dispatchEvent(new KeyboardEvent("keydown", { key: "k", ctrlKey: true }))}
            className="hidden sm:flex items-center space-x-2 px-2.5 py-1 rounded-md border border-border-subtle bg-surface-panel/70 hover:bg-surface-subtle text-text-muted hover:text-text-primary text-[11px] font-mono transition-colors"
          >
            <span>Search</span>
            <kbd className="text-[10px] bg-surface-base px-1 py-0.5 rounded border border-border-subtle">
              Ctrl+K
            </kbd>
          </button>

          {/* Theme Toggle */}
          <button
            onClick={onToggleTheme}
            className="w-8 h-8 rounded-md border border-border-subtle flex items-center justify-center text-text-muted hover:text-text-primary hover:bg-surface-subtle transition-colors"
            title={isDarkTheme ? "Switch to Light Theme" : "Switch to Dark Theme"}
          >
            {isDarkTheme ? <Sun className="w-4 h-4" /> : <Moon className="w-4 h-4" />}
          </button>

          {isAuthenticated ? (
            <div className="flex items-center space-x-2 bg-surface-panel border border-border-subtle px-2.5 py-1 rounded-md font-mono text-[11px]">
              <span className="w-1.5 h-1.5 rounded-full bg-accent-database animate-pulse" />
              <span className="text-text-secondary">{userName || "Alex Vance"}</span>
            </div>
          ) : (
            <button
              onClick={onOpenLogin}
              className="font-mono text-xs text-text-secondary hover:text-text-primary px-3 py-1.5 rounded-md hover:bg-surface-subtle transition-colors"
            >
              Sign In
            </button>
          )}

          <button
            onClick={onEnterCanvas}
            className="h-8 px-3.5 rounded-md bg-text-primary text-surface-base hover:opacity-90 font-medium text-xs flex items-center space-x-1.5 transition-all shadow-sm active:scale-95"
          >
            <span>Launch Canvas</span>
            <ArrowRight className="w-3.5 h-3.5" />
          </button>
        </div>
      </nav>

      {/* Hero Section */}
      <section className="relative z-10 max-w-5xl mx-auto px-6 pt-24 pb-16 text-center">

        <div
          ref={badgeRef}
          className="inline-flex items-center space-x-2 px-3.5 py-1.5 rounded-full border border-border-subtle bg-surface-panel text-[11px] font-mono text-text-secondary mb-6 shadow-sm"
        >
          <span className="w-2 h-2 rounded-full bg-accent-service" />
          <span>The Living Software Blueprint</span>
          <span className="text-border-strong">•</span>
          <span className="text-text-muted">Bi-Directional AST & Flow Engine</span>
        </div>

        <h1
          ref={headingRef}
          className="text-4xl sm:text-6xl font-semibold tracking-tight leading-[1.1] max-w-4xl mx-auto mb-6"
        >
          Architect systems visually. <br />
          <span className="text-text-secondary font-normal">
            Compile to production infrastructure and E2E tests.
          </span>
        </h1>

        <p
          ref={subtitleRef}
          className="text-base sm:text-lg text-text-secondary max-w-2xl mx-auto mb-10 leading-relaxed font-normal"
        >
          Eliminate documentation drift. BlueprintOS lets tech leads, developers, and QA construct an authoritative dual-mode canvas that compiles into Docker Compose, Supabase schemas, and Playwright suites in one click.
        </p>

        <div ref={ctaRef} className="flex flex-col sm:flex-row items-center justify-center gap-3">
          <button
            onClick={onEnterCanvas}
            className="w-full sm:w-auto h-11 px-7 rounded-md bg-accent-primary hover:bg-accent-primary/90 text-white font-medium text-sm flex items-center justify-center space-x-2.5 transition-all shadow-md active:scale-95 group"
          >
            <span>Open Interactive Canvas</span>
            <ArrowRight className="w-4 h-4 group-hover:translate-x-0.5 transition-transform" />
          </button>
          <button
            onClick={onOpenLogin}
            className="w-full sm:w-auto h-11 px-6 rounded-md border border-border-strong bg-surface-panel hover:bg-surface-subtle text-text-primary font-medium text-sm flex items-center justify-center space-x-2 transition-colors font-mono"
          >
            <Terminal className="w-4 h-4 text-text-muted" />
            <span>Connect Workspace</span>
          </button>
        </div>

        {/* Live Metrics Row */}
        <div
          ref={metricsRef}
          className="grid grid-cols-2 sm:grid-cols-4 gap-4 max-w-3xl mx-auto mt-14 pt-8 border-t border-border-subtle font-mono text-left"
        >
          <div className="p-3.5 rounded-lg bg-surface-panel/75 backdrop-blur-md border border-border-subtle shadow-sm hover:border-border-strong transition-colors">
            <div className="text-xs text-text-muted">COMPILATION SPEED</div>
            <div className="text-lg font-semibold text-accent-database mt-0.5">&lt; 4ms</div>
            <div className="text-[10px] text-text-secondary">Deterministic AST</div>
          </div>
          <div className="p-3.5 rounded-lg bg-surface-panel/75 backdrop-blur-md border border-border-subtle shadow-sm hover:border-border-strong transition-colors">
            <div className="text-xs text-text-muted">REVERSE INGESTION</div>
            <div className="text-lg font-semibold text-accent-service mt-0.5">100%</div>
            <div className="text-[10px] text-text-secondary">Zero-loss roundtrip</div>
          </div>
          <div className="p-3.5 rounded-lg bg-surface-panel/75 backdrop-blur-md border border-border-subtle shadow-sm hover:border-border-strong transition-colors">
            <div className="text-xs text-text-muted">CODE TARGETS</div>
            <div className="text-lg font-semibold text-accent-flow-route mt-0.5">3 Systems</div>
            <div className="text-[10px] text-text-secondary">Docker, SQL, Playwright</div>
          </div>
          <div className="p-3.5 rounded-lg bg-surface-panel/75 backdrop-blur-md border border-border-subtle shadow-sm hover:border-border-strong transition-colors">
            <div className="text-xs text-text-muted">SPEC FORMAT</div>
            <div className="text-lg font-semibold text-accent-primary mt-0.5">JSON / Git</div>
            <div className="text-[10px] text-text-secondary">Local-first repo file</div>
          </div>
        </div>
      </section>

      {/* Interactive Canvas Dual-Mode Live Preview */}
      <section id="dual-engine" className="max-w-5xl mx-auto px-6 pb-24">
        <div
          ref={demoBoxRef}
          className="rounded-xl border border-border-strong bg-surface-panel/80 backdrop-blur-xl p-2 shadow-2xl overflow-hidden transition-all"
        >
          {/* Mock Window Header */}
          <div className="h-9 px-4 flex items-center justify-between border-b border-border-subtle bg-surface-base/50 backdrop-blur-md text-xs font-mono text-text-muted">
            <div className="flex items-center space-x-2">
              <span className="w-2.5 h-2.5 rounded-full bg-border-strong" />
              <span className="w-2.5 h-2.5 rounded-full bg-border-strong" />
              <span className="w-2.5 h-2.5 rounded-full bg-border-strong" />
              <span className="ml-2 text-text-secondary font-medium">project/blueprint.json</span>
            </div>
            <div className="flex items-center space-x-4">
              <span className="text-accent-service flex items-center space-x-1">
                <span className="w-1.5 h-1.5 rounded-full bg-accent-service animate-ping" />
                <span>ACTIVE DUAL LAYER</span>
              </span>
              <span className="text-text-muted">GRID: 24px</span>
            </div>
          </div>

          {/* Node Grid Demonstration */}
          <div
            ref={nodesRef}
            className="p-8 grid grid-cols-1 md:grid-cols-3 gap-5 bg-surface-base/40 backdrop-blur-md rounded-b-lg relative"
          >
            {/* Service Node */}
            <div className="rounded-lg border border-border-subtle bg-surface-node/85 backdrop-blur-md p-4 space-y-3 shadow-md hover:border-accent-service/70 transition-all group">
              <div className="flex items-center justify-between">
                <div className="flex items-center space-x-2">
                  <Cpu className="w-4 h-4 text-accent-service" />
                  <span className="text-xs font-mono font-semibold text-text-primary">api-gateway</span>
                </div>
                <span className="text-[10px] font-mono text-text-muted bg-surface-subtle px-1.5 py-0.5 rounded border border-border-subtle">
                  :8080
                </span>
              </div>
              <p className="text-[11px] text-text-secondary">Node.js 20 microservice proxying auth and order dispatches.</p>
              <div className="font-mono text-[10px] text-text-secondary space-y-1 bg-surface-base/80 p-2.5 rounded border border-border-subtle">
                <div className="text-accent-service">image: node:20-alpine</div>
                <div className="text-text-muted">depends_on: [main-db, redis]</div>
              </div>
            </div>

            {/* Database Node */}
            <div className="rounded-lg border border-border-subtle bg-surface-node/85 backdrop-blur-md p-4 space-y-3 shadow-md hover:border-accent-database/70 transition-all group">
              <div className="flex items-center justify-between">
                <div className="flex items-center space-x-2">
                  <Database className="w-4 h-4 text-accent-database" />
                  <span className="text-xs font-mono font-semibold text-text-primary">main-db</span>
                </div>
                <span className="text-[10px] font-mono text-text-muted bg-surface-subtle px-1.5 py-0.5 rounded border border-border-subtle">
                  postgres:16
                </span>
              </div>
              <p className="text-[11px] text-text-secondary">Primary relational datastore with foreign key cascade rules.</p>
              <div className="font-mono text-[10px] text-text-secondary space-y-1 bg-surface-base/80 p-2.5 rounded border border-border-subtle">
                <div className="text-accent-database">TABLE users (id UUID PK)</div>
                <div className="text-text-muted">TABLE orders (user_id FK)</div>
              </div>
            </div>

            {/* Flow Step Node */}
            <div className="rounded-lg border border-border-subtle bg-surface-node/85 backdrop-blur-md p-4 space-y-3 shadow-md hover:border-accent-flow-route/70 transition-all group">
              <div className="flex items-center justify-between">
                <div className="flex items-center space-x-2">
                  <Workflow className="w-4 h-4 text-accent-flow-route" />
                  <span className="text-xs font-mono font-semibold text-text-primary">flow-checkout</span>
                </div>
                <span className="text-[10px] font-mono text-accent-flow-assert bg-surface-subtle px-1.5 py-0.5 rounded border border-border-subtle">
                  assert 200
                </span>
              </div>
              <p className="text-[11px] text-text-secondary">End-to-end browser journey triggering backend transactions.</p>
              <div className="font-mono text-[10px] text-text-secondary space-y-1 bg-surface-base/80 p-2.5 rounded border border-border-subtle">
                <div className="text-accent-flow-route">goto: /checkout</div>
                <div className="text-accent-flow-action">click: button[type=submit]</div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Code Generation Section (Interactive Tabbed Showcase) */}
      <section id="code-generators" className="max-w-5xl mx-auto px-6 py-20 border-t border-border-subtle">
        <div className="text-center max-w-2xl mx-auto mb-12">
          <div className="inline-flex items-center space-x-2 px-3 py-1 rounded-full border border-border-subtle bg-surface-panel text-[11px] font-mono text-accent-service mb-3">
            <Code2 className="w-3.5 h-3.5" />
            <span>Deterministic Output</span>
          </div>
          <h2 className="text-3xl font-semibold tracking-tight text-text-primary">
            Real, standard code. Zero hallucinatory wrappers.
          </h2>
          <p className="text-sm text-text-secondary mt-3 leading-relaxed">
            BlueprintOS does not use probabilistic text generation for code structures. It uses strict AST compilers that generate syntactically verified files ready for execution.
          </p>
        </div>

        {/* Tabbed Code Terminal */}
        <div className="rounded-xl border border-border-strong bg-surface-panel/85 backdrop-blur-xl shadow-2xl overflow-hidden">
          {/* Tab Navigation */}
          <div className="h-11 px-4 border-b border-border-subtle bg-surface-base/70 backdrop-blur-md flex items-center justify-between">
            <div className="flex items-center space-x-2 font-mono text-xs">
              <button
                onClick={() => setActiveTab("docker")}
                className={`px-3 py-1.5 rounded transition-colors ${
                  activeTab === "docker"
                    ? "bg-surface-subtle text-accent-service border border-border-strong font-medium"
                    : "text-text-muted hover:text-text-primary"
                }`}
              >
                docker-compose.yml
              </button>
              <button
                onClick={() => setActiveTab("sql")}
                className={`px-3 py-1.5 rounded transition-colors ${
                  activeTab === "sql"
                    ? "bg-surface-subtle text-accent-database border border-border-strong font-medium"
                    : "text-text-muted hover:text-text-primary"
                }`}
              >
                schema.sql (Postgres)
              </button>
              <button
                onClick={() => setActiveTab("playwright")}
                className={`px-3 py-1.5 rounded transition-colors ${
                  activeTab === "playwright"
                    ? "bg-surface-subtle text-accent-flow-route border border-border-strong font-medium"
                    : "text-text-muted hover:text-text-primary"
                }`}
              >
                flow.spec.ts (Playwright)
              </button>
            </div>

            <button
              onClick={handleCopyCode}
              className="flex items-center space-x-1.5 text-xs font-mono text-text-secondary hover:text-text-primary bg-surface-subtle px-2.5 py-1 rounded border border-border-subtle transition-colors"
            >
              {copied ? <Check className="w-3.5 h-3.5 text-accent-database" /> : <Copy className="w-3.5 h-3.5" />}
              <span>{copied ? "Copied" : "Copy Code"}</span>
            </button>
          </div>

          {/* Code Viewer */}
          <div className="p-6 bg-surface-base/80 backdrop-blur-md overflow-x-auto text-xs font-mono text-text-secondary leading-relaxed select-text">
            <pre className="whitespace-pre">{sampleCodes[activeTab]}</pre>
          </div>
        </div>
      </section>

      {/* CI/CD & Bi-Directional Workflow Pipeline */}
      <section id="pipeline" className="max-w-5xl mx-auto px-6 py-20 border-t border-border-subtle">
        <div className="text-center max-w-2xl mx-auto mb-14">
          <div className="inline-flex items-center space-x-2 px-3 py-1 rounded-full border border-border-subtle bg-surface-panel text-[11px] font-mono text-accent-flow-route mb-3">
            <RefreshCw className="w-3.5 h-3.5" />
            <span>Bi-Directional Synchronization</span>
          </div>
          <h2 className="text-3xl font-semibold tracking-tight text-text-primary">
            How BlueprintOS Fits Into Your Git Workflow
          </h2>
          <p className="text-sm text-text-secondary mt-3">
            Store the architecture file in your repository. Update via canvas or via terminal.
          </p>
        </div>

        {/* 3-Step Interactive Process */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <div
            onClick={() => setActiveWorkflowStep(1)}
            className={`cursor-pointer p-5 rounded-xl border backdrop-blur-md transition-all ${
              activeWorkflowStep === 1
                ? "border-accent-primary bg-surface-panel/85 shadow-lg shadow-accent-primary/5"
                : "border-border-subtle bg-surface-node/75 hover:border-border-strong"
            }`}
          >
            <div className="flex items-center space-x-2 text-accent-primary font-mono text-xs mb-3 font-semibold">
              <span className="w-5 h-5 rounded-full border border-accent-primary flex items-center justify-center">1</span>
              <span>VISUAL MODELING</span>
            </div>
            <h3 className="text-sm font-semibold text-text-primary mb-2">
              Design Architecture & Flows
            </h3>
            <p className="text-xs text-text-secondary leading-relaxed">
              Lay out microservices, databases, and user actions on an infinite canvas with snap-to-grid accuracy.
            </p>
          </div>

          <div
            onClick={() => setActiveWorkflowStep(2)}
            className={`cursor-pointer p-5 rounded-xl border backdrop-blur-md transition-all ${
              activeWorkflowStep === 2
                ? "border-accent-primary bg-surface-panel/85 shadow-lg shadow-accent-primary/5"
                : "border-border-subtle bg-surface-node/75 hover:border-border-strong"
            }`}
          >
            <div className="flex items-center space-x-2 text-accent-service font-mono text-xs mb-3 font-semibold">
              <span className="w-5 h-5 rounded-full border border-accent-service flex items-center justify-center">2</span>
              <span>1-CLICK COMPILATION</span>
            </div>
            <h3 className="text-sm font-semibold text-text-primary mb-2">
              Export Verified Artifacts
            </h3>
            <p className="text-xs text-text-secondary leading-relaxed">
              BlueprintOS compiles the canvas into valid Docker Compose files, SQL migrations, and Playwright tests.
            </p>
          </div>

          <div
            onClick={() => setActiveWorkflowStep(3)}
            className={`cursor-pointer p-5 rounded-xl border backdrop-blur-md transition-all ${
              activeWorkflowStep === 3
                ? "border-accent-primary bg-surface-panel/85 shadow-lg shadow-accent-primary/5"
                : "border-border-subtle bg-surface-node/75 hover:border-border-strong"
            }`}
          >
            <div className="flex items-center space-x-2 text-accent-database font-mono text-xs mb-3 font-semibold">
              <span className="w-5 h-5 rounded-full border border-accent-database flex items-center justify-center">3</span>
              <span>GIT-NATIVE SYNC</span>
            </div>
            <h3 className="text-sm font-semibold text-text-primary mb-2">
              Reverse Ingest & PR Verification
            </h3>
            <p className="text-xs text-text-secondary leading-relaxed">
              Drag modified compose or SQL files back into BlueprintOS to auto-update the canvas with zero metadata loss.
            </p>
          </div>
        </div>
      </section>

      {/* Feature Pillar Comparison Matrix */}
      <section className="max-w-5xl mx-auto px-6 py-20 border-t border-border-subtle">
        <h2 className="text-2xl font-semibold tracking-tight text-center mb-12">
          Why Modern Engineering Teams Choose BlueprintOS
        </h2>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 text-left">
          <div className="space-y-3 p-6 rounded-xl border border-border-subtle bg-surface-panel/75 backdrop-blur-md hover:border-border-strong transition-colors">
            <div className="w-8 h-8 rounded bg-surface-subtle border border-border-strong flex items-center justify-center text-accent-service">
              <Zap className="w-4 h-4" />
            </div>
            <h3 className="text-sm font-semibold tracking-tight text-text-primary">
              Zero Documentation Decay
            </h3>
            <p className="text-xs text-text-secondary leading-relaxed">
              Diagrams in Figma or Lucidchart go stale immediately after sprint completion. BlueprintOS diagrams compile directly into code, keeping documentation permanently in sync.
            </p>
          </div>

          <div className="space-y-3 p-6 rounded-xl border border-border-subtle bg-surface-panel/75 backdrop-blur-md hover:border-border-strong transition-colors">
            <div className="w-8 h-8 rounded bg-surface-subtle border border-border-strong flex items-center justify-center text-accent-flow-route">
              <Boxes className="w-4 h-4" />
            </div>
            <h3 className="text-sm font-semibold tracking-tight text-text-primary">
              Unified Frontend & Backend Spec
            </h3>
            <p className="text-xs text-text-secondary leading-relaxed">
              Connect user interactions to backend services on the same canvas. Clicking a checkout button shows the exact microservice and database query that executes.
            </p>
          </div>

          <div className="space-y-3 p-6 rounded-xl border border-border-subtle bg-surface-panel/75 backdrop-blur-md hover:border-border-strong transition-colors">
            <div className="w-8 h-8 rounded bg-surface-subtle border border-border-strong flex items-center justify-center text-accent-database">
              <Lock className="w-4 h-4" />
            </div>
            <h3 className="text-sm font-semibold tracking-tight text-text-primary">
              Local-First & Air-Gapped Ready
            </h3>
            <p className="text-xs text-text-secondary leading-relaxed">
              Store your system specification locally in `blueprint.json`. Works completely offline with zero telemetry or cloud database lock-in.
            </p>
          </div>
        </div>
      </section>

      {/* CTA Bottom Banner */}
      <section className="max-w-5xl mx-auto px-6 py-16">
        <div className="rounded-2xl border border-border-strong bg-surface-panel/80 backdrop-blur-xl p-8 text-center space-y-4 shadow-2xl">
          <h3 className="text-2xl font-semibold tracking-tight">
            Ready to design your living software blueprint?
          </h3>
          <p className="text-sm text-text-secondary max-w-xl mx-auto">
            Open the infinite canvas now. Test architecture compiling and Playwright generation instantly in your browser.
          </p>
          <div className="pt-2 flex justify-center">
            <button
              onClick={onEnterCanvas}
              className="h-10 px-6 rounded-md bg-accent-primary hover:bg-accent-primary/90 text-white font-medium text-xs flex items-center space-x-2 transition-all shadow-md active:scale-95"
            >
              <span>Launch Canvas Workspace</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </button>
          </div>
        </div>
      </section>

      {/* Industrial Footer */}
      <footer className="max-w-5xl mx-auto px-6 py-8 border-t border-border-subtle flex flex-col sm:flex-row items-center justify-between text-xs font-mono text-text-muted gap-4">
        <div className="flex items-center space-x-2">
          <div className="w-4 h-4 rounded bg-accent-primary flex items-center justify-center text-[9px] font-bold text-white">
            BP
          </div>
          <span>BlueprintOS · Precision System Architecture & Flow Canvas</span>
        </div>
        <div className="flex flex-wrap items-center gap-x-6 gap-y-2">
          <button onClick={onEnterCanvas} className="hover:text-text-primary transition-colors">
            Canvas
          </button>
          <button onClick={onOpenLogin} className="hover:text-text-primary transition-colors">
            Session
          </button>
          <button onClick={onOpenTerms} className="hover:text-text-primary transition-colors">
            Terms of Service
          </button>
          <button onClick={onOpenPrivacy} className="hover:text-text-primary transition-colors">
            Privacy Policy (DPDP / GDPR)
          </button>
          <button onClick={onTrigger404} className="hover:text-text-primary text-text-muted/60 transition-colors">
            404 Demo
          </button>
        </div>
      </footer>
    </div>
  );
};
