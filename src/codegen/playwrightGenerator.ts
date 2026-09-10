import { FlowNode, FlowEdge, FlowRouteData, FlowActionData, FlowServiceCallData, FlowAssertionData } from "../types/blueprint";

export interface PlaywrightGeneratorOptions {
  testSuiteName?: string;
  testCaseName?: string;
  baseUrl?: string;
}

export function generatePlaywrightTest(
  nodes: FlowNode[],
  edges: FlowEdge[],
  options: PlaywrightGeneratorOptions = {}
): string {
  const suiteName = options.testSuiteName || "BlueprintOS Flow E2E Tests";
  const caseName = options.testCaseName || "Verify complete user journey";

  if (nodes.length === 0) {
    return `import { test, expect } from "@playwright/test";\n\n// No flow nodes defined in canvas.\n`;
  }

  // Build adjacency list to traverse flow in execution order
  const nextMap = new Map<string, string[]>();
  const inDegree = new Map<string, number>();

  for (const node of nodes) {
    nextMap.set(node.id, []);
    inDegree.set(node.id, 0);
  }

  for (const edge of edges) {
    const list = nextMap.get(edge.source) || [];
    list.push(edge.target);
    nextMap.set(edge.source, list);
    inDegree.set(edge.target, (inDegree.get(edge.target) || 0) + 1);
  }

  // Find start nodes (in-degree == 0, preferably route nodes)
  const nodeMap = new Map<string, FlowNode>();
  for (const n of nodes) nodeMap.set(n.id, n);

  let startNodeId = nodes.find((n) => n.type === "route" && inDegree.get(n.id) === 0)?.id;
  if (!startNodeId) {
    startNodeId = nodes.find((n) => inDegree.get(n.id) === 0)?.id || nodes[0].id;
  }

  // Topological / BFS traversal
  const orderedNodes: FlowNode[] = [];
  const visited = new Set<string>();
  const queue: string[] = [startNodeId];
  visited.add(startNodeId);

  while (queue.length > 0) {
    const currId = queue.shift()!;
    const node = nodeMap.get(currId);
    if (node) orderedNodes.push(node);

    const neighbors = nextMap.get(currId) || [];
    for (const neighbor of neighbors) {
      if (!visited.has(neighbor)) {
        visited.add(neighbor);
        queue.push(neighbor);
      }
    }
  }

  // Append any disconnected nodes
  for (const n of nodes) {
    if (!visited.has(n.id)) {
      orderedNodes.push(n);
      visited.add(n.id);
    }
  }

  const steps: string[] = [];

  for (const node of orderedNodes) {
    if (node.type === "route") {
      const data = node.data as FlowRouteData;
      steps.push(`    // Navigate: ${node.title}`);
      steps.push(`    await page.goto("${data.path}");`);
    } else if (node.type === "action") {
      const data = node.data as FlowActionData;
      steps.push(`    // Action: ${node.title}`);
      if (data.actionType === "click") {
        steps.push(`    await page.click(${JSON.stringify(data.selector)});`);
      } else if (data.actionType === "fill") {
        steps.push(`    await page.fill(${JSON.stringify(data.selector)}, ${JSON.stringify(data.value || "")});`);
      } else if (data.actionType === "hover") {
        steps.push(`    await page.hover(${JSON.stringify(data.selector)});`);
      } else if (data.actionType === "press_key") {
        steps.push(`    await page.press(${JSON.stringify(data.selector)}, ${JSON.stringify(data.value || "Enter")});`);
      } else if (data.actionType === "select_option") {
        steps.push(`    await page.selectOption(${JSON.stringify(data.selector)}, ${JSON.stringify(data.value || "")});`);
      }
    } else if (node.type === "service_call") {
      const data = node.data as FlowServiceCallData;
      steps.push(`    // Service Request: ${node.title} (${data.method} ${data.endpoint})`);
      steps.push(`    const response_${node.id.replace(/[^a-zA-Z0-9]/g, "_")} = await page.request.${data.method.toLowerCase()}(${JSON.stringify(data.endpoint)});`);
      if (data.expectedStatus) {
        steps.push(`    expect(response_${node.id.replace(/[^a-zA-Z0-9]/g, "_")}.status()).toBe(${data.expectedStatus});`);
      }
    } else if (node.type === "assertion") {
      const data = node.data as FlowAssertionData;
      steps.push(`    // Assertion: ${node.title}`);
      if (data.assertionType === "url") {
        steps.push(`    await expect(page).toHaveURL(${JSON.stringify(data.expected)});`);
      } else if (data.assertionType === "text_contains" && data.target) {
        steps.push(`    await expect(page.locator(${JSON.stringify(data.target)})).toContainText(${JSON.stringify(data.expected)});`);
      } else if (data.assertionType === "element_visible" && data.target) {
        steps.push(`    await expect(page.locator(${JSON.stringify(data.target)})).toBeVisible();`);
      } else if (data.assertionType === "element_count" && data.target) {
        steps.push(`    await expect(page.locator(${JSON.stringify(data.target)})).toHaveCount(${data.expected});`);
      }
    }
  }

  return `import { test, expect } from "@playwright/test";

test.describe("${suiteName}", () => {
  test("${caseName}", async ({ page }) => {
${steps.join("\n")}
  });
});
`;
}
