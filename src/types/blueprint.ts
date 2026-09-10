import { Point } from "./canvas";

export interface ColumnDefinition {
  name: string;
  type: "uuid" | "varchar" | "text" | "integer" | "boolean" | "timestamptz" | "jsonb" | "decimal";
  primaryKey?: boolean;
  nullable?: boolean;
  unique?: boolean;
  defaultValue?: string;
  references?: {
    table: string;
    column: string;
  };
}

export interface TableDefinition {
  name: string;
  columns: ColumnDefinition[];
}

export interface ArchitectureServiceData {
  image?: string;
  build?: string;
  ports: string[];
  environment: Record<string, string>;
  command?: string;
  volumes?: string[];
}

export interface ArchitectureDatabaseData {
  engine: "postgres" | "supabase" | "mysql";
  databaseName: string;
  tables: TableDefinition[];
  port?: number;
}

export interface ArchitectureQueueData {
  engine: "redis" | "rabbitmq" | "kafka";
  topicsOrQueues: string[];
  port?: number;
}

export interface ArchitectureStorageData {
  provider: "s3" | "supabase_storage" | "minio";
  buckets: string[];
}

export type ArchitectureNodeType = "service" | "database" | "queue" | "storage";

export interface ArchitectureNode {
  id: string;
  type: ArchitectureNodeType;
  name: string;
  position: Point;
  data: ArchitectureServiceData | ArchitectureDatabaseData | ArchitectureQueueData | ArchitectureStorageData;
}

export interface ArchitectureEdge {
  id: string;
  source: string;
  target: string;
  type: "network" | "data_flow" | "dependency";
  protocol?: string;
}

// Flow Layer
export type FlowNodeType = "route" | "action" | "service_call" | "assertion";

export interface FlowRouteData {
  path: string;
  queryParams?: Record<string, string>;
}

export interface FlowActionData {
  actionType: "click" | "fill" | "hover" | "press_key" | "select_option";
  selector: string;
  value?: string;
}

export interface FlowServiceCallData {
  linkedArchitectureNodeId?: string;
  endpoint: string;
  method: "GET" | "POST" | "PUT" | "DELETE" | "PATCH";
  expectedStatus?: number;
}

export interface FlowAssertionData {
  assertionType: "url" | "text_contains" | "element_visible" | "element_count";
  target?: string;
  expected: string | number;
}

export interface FlowNode {
  id: string;
  type: FlowNodeType;
  title: string;
  position: Point;
  data: FlowRouteData | FlowActionData | FlowServiceCallData | FlowAssertionData;
}

export interface FlowEdge {
  id: string;
  source: string;
  target: string;
  label?: string;
}

export interface BlueprintMetadata {
  projectName: string;
  version: string;
  createdAt: string;
  updatedAt: string;
}

export interface BlueprintDocument {
  $schema: string;
  version: string;
  metadata: BlueprintMetadata;
  architecture: {
    nodes: ArchitectureNode[];
    edges: ArchitectureEdge[];
  };
  flows: {
    nodes: FlowNode[];
    edges: FlowEdge[];
  };
}
