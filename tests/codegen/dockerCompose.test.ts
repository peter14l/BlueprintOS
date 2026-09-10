import { describe, it, expect } from "vitest";
import { load } from "js-yaml";
import { generateDockerCompose } from "../../src/codegen/dockerComposeGenerator";
import { ArchitectureNode, ArchitectureEdge } from "../../src/types/blueprint";

describe("Docker Compose Compiler", () => {
  it("compiles microservices with ports, environments, and dependencies", () => {
    const nodes: ArchitectureNode[] = [
      {
        id: "node-api",
        type: "service",
        name: "Gateway-API",
        position: { x: 100, y: 100 },
        data: {
          image: "node:20-alpine",
          ports: ["8080:8080"],
          environment: {
            NODE_ENV: "production",
            DB_HOST: "postgres",
          },
        },
      },
      {
        id: "node-db",
        type: "database",
        name: "Postgres-DB",
        position: { x: 400, y: 100 },
        data: {
          engine: "postgres",
          databaseName: "prod_db",
          tables: [],
        },
      },
      {
        id: "node-cache",
        type: "queue",
        name: "Redis-Cache",
        position: { x: 400, y: 300 },
        data: {
          engine: "redis",
          topicsOrQueues: [],
        },
      },
    ];

    const edges: ArchitectureEdge[] = [
      {
        id: "edge-api-db",
        source: "node-api",
        target: "node-db",
        type: "dependency",
      },
      {
        id: "edge-api-cache",
        source: "node-api",
        target: "node-cache",
        type: "dependency",
      },
    ];

    const yamlStr = generateDockerCompose(nodes, edges);
    expect(yamlStr).toBeDefined();

    // Parse back to confirm valid YAML syntax
    const parsed = load(yamlStr) as any;
    expect(parsed.version).toBe("3.8");
    expect(parsed.services["gateway-api"]).toBeDefined();
    expect(parsed.services["gateway-api"].ports).toContain("8080:8080");
    expect(parsed.services["gateway-api"].environment.NODE_ENV).toBe("production");
    expect(parsed.services["gateway-api"].depends_on).toContain("postgres-db");
    expect(parsed.services["gateway-api"].depends_on).toContain("redis-cache");

    // Verify database service
    expect(parsed.services["postgres-db"].image).toBe("postgres:16-alpine");
    expect(parsed.services["postgres-db"].environment.POSTGRES_DB).toBe("prod_db");
    expect(parsed.volumes["postgres-db_data"]).toBeDefined();

    // Verify cache service
    expect(parsed.services["redis-cache"].image).toBe("redis:7-alpine");
  });
});
