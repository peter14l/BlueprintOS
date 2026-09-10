import { describe, it, expect } from "vitest";
import { parseDockerCompose } from "../../src/parser/dockerComposeParser";
import { generateDockerCompose } from "../../src/codegen/dockerComposeGenerator";
import { ArchitectureNode, ArchitectureEdge } from "../../src/types/blueprint";

describe("Reverse Docker Compose Parser & Roundtrip Fidelity", () => {
  it("parses raw YAML compose content into architecture nodes and dependency edges", () => {
    const rawYaml = `
version: "3.8"
services:
  web-app:
    image: node:20-alpine
    ports:
      - "3000:3000"
    environment:
      API_URL: http://api-server:8080
    depends_on:
      - api-server
  api-server:
    image: python:3.11-slim
    ports:
      - "8080:8080"
    depends_on:
      - db
  db:
    image: postgres:16-alpine
    environment:
      POSTGRES_DB: myapp
`;

    const { nodes, edges } = parseDockerCompose(rawYaml);

    expect(nodes).toHaveLength(3);
    const webNode = nodes.find((n) => n.name === "web-app")!;
    const apiNode = nodes.find((n) => n.name === "api-server")!;
    const dbNode = nodes.find((n) => n.name === "db")!;

    expect(webNode.type).toBe("service");
    expect(apiNode.type).toBe("service");
    expect(dbNode.type).toBe("database");

    // Edges
    expect(edges).toHaveLength(2);
    expect(edges.some((e) => e.source === webNode.id && e.target === apiNode.id)).toBe(true);
    expect(edges.some((e) => e.source === apiNode.id && e.target === dbNode.id)).toBe(true);
  });

  it("completes roundtrip compilation and re-parsing with fidelity", () => {
    const initialNodes: ArchitectureNode[] = [
      {
        id: "srv-backend",
        type: "service",
        name: "backend",
        position: { x: 0, y: 0 },
        data: {
          image: "golang:1.22-alpine",
          ports: ["8000:8000"],
          environment: { ENV: "staging" },
        },
      },
      {
        id: "db-main",
        type: "database",
        name: "postgres",
        position: { x: 300, y: 0 },
        data: {
          engine: "postgres",
          databaseName: "staging_db",
          tables: [],
        },
      },
    ];

    const initialEdges: ArchitectureEdge[] = [
      {
        id: "edge-1",
        source: "srv-backend",
        target: "db-main",
        type: "dependency",
      },
    ];

    // 1. Generate YAML
    const generatedYaml = generateDockerCompose(initialNodes, initialEdges);

    // 2. Parse back
    const { nodes: reimportedNodes, edges: reimportedEdges } = parseDockerCompose(generatedYaml);

    expect(reimportedNodes.length).toBe(2);
    expect(reimportedEdges.length).toBe(1);

    const reimportedBackend = reimportedNodes.find((n) => n.name === "backend");
    const reimportedDb = reimportedNodes.find((n) => n.name === "postgres");

    expect(reimportedBackend).toBeDefined();
    expect(reimportedDb).toBeDefined();
    expect(reimportedDb?.type).toBe("database");
  });
});
