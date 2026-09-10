import { load } from "js-yaml";
import { ArchitectureNode, ArchitectureEdge, ArchitectureServiceData, ArchitectureDatabaseData, ArchitectureQueueData } from "../types/blueprint";

export function parseDockerCompose(yamlContent: string): { nodes: ArchitectureNode[]; edges: ArchitectureEdge[] } {
  const doc = load(yamlContent) as any;
  if (!doc || typeof doc !== "object" || !doc.services) {
    throw new Error("Invalid Docker Compose: Missing 'services' block.");
  }

  const nodes: ArchitectureNode[] = [];
  const edges: ArchitectureEdge[] = [];
  const serviceEntries = Object.entries(doc.services);

  let col = 0;
  let row = 0;
  const colWidth = 320;
  const rowHeight = 220;
  const maxCols = 3;

  for (const [svcName, svcConfig] of serviceEntries) {
    const config = (svcConfig || {}) as any;
    const image = config.image || "";
    const ports = Array.isArray(config.ports) ? config.ports.map(String) : [];
    const environment = typeof config.environment === "object" && !Array.isArray(config.environment)
      ? config.environment
      : {};

    const position = {
      x: 100 + (col % maxCols) * colWidth,
      y: 100 + row * rowHeight,
    };

    col++;
    if (col % maxCols === 0) row++;

    const id = `node-${svcName}`;

    // Infer node type by image name
    if (image.includes("postgres") || image.includes("supabase")) {
      nodes.push({
        id,
        type: "database",
        name: svcName,
        position,
        data: {
          engine: "postgres",
          databaseName: environment.POSTGRES_DB || "main",
          tables: [],
        } as ArchitectureDatabaseData,
      });
    } else if (image.includes("redis") || image.includes("rabbitmq")) {
      nodes.push({
        id,
        type: "queue",
        name: svcName,
        position,
        data: {
          engine: image.includes("redis") ? "redis" : "rabbitmq",
          topicsOrQueues: [],
        } as ArchitectureQueueData,
      });
    } else {
      nodes.push({
        id,
        type: "service",
        name: svcName,
        position,
        data: {
          image,
          ports,
          environment,
          command: config.command,
        } as ArchitectureServiceData,
      });
    }

    // Dependencies to edges
    if (Array.isArray(config.depends_on)) {
      for (const targetName of config.depends_on) {
        edges.push({
          id: `edge-${svcName}-to-${targetName}`,
          source: id,
          target: `node-${targetName}`,
          type: "dependency",
        });
      }
    }
  }

  return { nodes, edges };
}
