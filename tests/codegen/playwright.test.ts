import { describe, it, expect } from "vitest";
import { generatePlaywrightTest } from "../../src/codegen/playwrightGenerator";
import { FlowNode, FlowEdge } from "../../src/types/blueprint";

describe("Playwright Test Suite Compiler", () => {
  it("compiles ordered user journey into valid TypeScript Playwright spec", () => {
    const nodes: FlowNode[] = [
      {
        id: "flow-route",
        type: "route",
        title: "Login Screen",
        position: { x: 100, y: 100 },
        data: { path: "/login" },
      },
      {
        id: "flow-fill",
        type: "action",
        title: "Fill Email",
        position: { x: 300, y: 100 },
        data: { actionType: "fill", selector: 'input[name="email"]', value: "admin@test.com" },
      },
      {
        id: "flow-click",
        type: "action",
        title: "Click Submit",
        position: { x: 500, y: 100 },
        data: { actionType: "click", selector: 'button[type="submit"]' },
      },
      {
        id: "flow-assert",
        type: "assertion",
        title: "Verify Redirect",
        position: { x: 700, y: 100 },
        data: { assertionType: "url", expected: "/dashboard" },
      },
    ];

    const edges: FlowEdge[] = [
      { id: "e1", source: "flow-route", target: "flow-fill" },
      { id: "e2", source: "flow-fill", target: "flow-click" },
      { id: "e3", source: "flow-click", target: "flow-assert" },
    ];

    const spec = generatePlaywrightTest(nodes, edges, {
      testSuiteName: "Authentication Suite",
      testCaseName: "Admin can sign in successfully",
    });

    expect(spec).toContain('import { test, expect } from "@playwright/test";');
    expect(spec).toContain('test.describe("Authentication Suite", () => {');
    expect(spec).toContain('await page.goto("/login");');
    expect(spec).toContain('await page.fill("input[name=\\"email\\"]", "admin@test.com");');
    expect(spec).toContain('await page.click("button[type=\\"submit\\"]");');
    expect(spec).toContain('await expect(page).toHaveURL("/dashboard");');
  });

  it("handles service call nodes with status assertions", () => {
    const nodes: FlowNode[] = [
      {
        id: "flow-svc",
        type: "service_call",
        title: "Health Check",
        position: { x: 100, y: 100 },
        data: {
          method: "GET",
          endpoint: "/api/health",
          expectedStatus: 200,
        },
      },
    ];

    const spec = generatePlaywrightTest(nodes, []);
    expect(spec).toContain('await page.request.get("/api/health")');
    expect(spec).toContain('.status()).toBe(200)');
  });
});
