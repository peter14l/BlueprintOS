import { dump } from "js-yaml";
import { ArchitectureNode, ArchitectureEdge, ArchitectureServiceData, ArchitectureDatabaseData, ArchitectureQueueData } from "../types/blueprint";

export interface DockerComposeOutput {
  version: string;
  services: Record<string, any>;
  volumes?: Record<string, any>;
  networks?: Record<string, any>;
}

export function generateDockerCompose(nodes: ArchitectureNode[], edges: ArchitectureEdge[]): string {
  const compose: DockerComposeOutput = {
    version: "3.8",
    services: {},
    volumes: {},
  };

  const hasDependencies = new Map<string, string[]>();

  // Map edges to depends_on
  for (const edge of edges) {
    const deps = hasDependencies.get(edge.source) || [];
    deps.push(edge.target);
    hasDependencies.set(edge.source, deps);
  }

  // Node ID to sanitized service name
  const nameMap = new Map<string, string>();
  for (const node of nodes) {
    const sanitized = node.name.toLowerCase().replace(/[^a-z0-9_-]/g, "-");
    nameMap.set(node.id, sanitized);
  }

  for (const node of nodes) {
    const sName = nameMap.get(node.id)!;

    if (node.type === "service") {
      const data = node.data as ArchitectureServiceData;
      const svc: Record<string, any> = {
        restart: "unless-stopped",
      };

      if (data.image) {
        svc.image = data.image;
      } else if (data.build) {
        svc.build = data.build;
      } else {
        svc.image = "node:20-alpine";
      }

      if (data.ports && data.ports.length > 0) {
        svc.ports = data.ports;
      }

      if (data.environment && Object.keys(data.environment).length > 0) {
        svc.environment = { ...data.environment };
      }

      if (data.command) {
        svc.command = data.command;
      }

      const deps = hasDependencies.get(node.id);
      if (deps && deps.length > 0) {
        svc.depends_on = deps.map((targetId) => nameMap.get(targetId)).filter(Boolean);
      }

      compose.services[sName] = svc;
    } else if (node.type === "database") {
      const data = node.data as ArchitectureDatabaseData;
      const volName = `${sName}_data`;
      compose.volumes![volName] = {};

      if (data.engine === "postgres" || data.engine === "supabase") {
        compose.services[sName] = {
          image: "postgres:16-alpine",
          restart: "unless-stopped",
          environment: {
            POSTGRES_DB: data.databaseName || "main",
            POSTGRES_USER: "postgres",
            POSTGRES_PASSWORD: "${POSTGRES_PASSWORD:-postgres}",
          },
          ports: [data.port ? `${data.port}:5432` : "5432:5432"],
          volumes: [`${volName}:/var/lib/postgresql/data`],
        };
      } else if (data.engine === "mysql") {
        compose.services[sName] = {
          image: "mysql:8.0",
          restart: "unless-stopped",
          environment: {
            MYSQL_DATABASE: data.databaseName || "main",
            MYSQL_ROOT_PASSWORD: "${MYSQL_ROOT_PASSWORD:-root}",
          },
          ports: [data.port ? `${data.port}:3306` : "3306:3306"],
          volumes: [`${volName}:/var/lib/mysql`],
        };
      }
    } else if (node.type === "queue") {
      const data = node.data as ArchitectureQueueData;
      if (data.engine === "redis") {
        compose.services[sName] = {
          image: "redis:7-alpine",
          restart: "unless-stopped",
          ports: [data.port ? `${data.port}:6379` : "6379:6379"],
        };
      } else if (data.engine === "rabbitmq") {
        compose.services[sName] = {
          image: "rabbitmq:3-management-alpine",
          restart: "unless-stopped",
          ports: [data.port ? `${data.port}:5672` : "5672:5672", "15672:15672"],
        };
      }
    }
  }

  // Clean empty volumes
  if (Object.keys(compose.volumes!).length === 0) {
    delete compose.volumes;
  }

  return dump(compose, { indent: 2, lineWidth: -1 });
}
