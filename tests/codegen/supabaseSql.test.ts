import { describe, it, expect } from "vitest";
import { generateDatabaseSQL, generateColumnSQL, generateTableSQL } from "../../src/codegen/supabaseSqlGenerator";
import { ArchitectureNode, TableDefinition, ColumnDefinition } from "../../src/types/blueprint";

describe("Supabase & PostgreSQL Schema DDL Generator", () => {
  it("generates correct column definitions with primary keys, uuid, and defaults", () => {
    const colPk: ColumnDefinition = {
      name: "id",
      type: "uuid",
      primaryKey: true,
    };
    expect(generateColumnSQL(colPk)).toContain('"id" UUID PRIMARY KEY DEFAULT gen_random_uuid()');

    const colEmail: ColumnDefinition = {
      name: "email",
      type: "varchar",
      unique: true,
      nullable: false,
    };
    expect(generateColumnSQL(colEmail)).toContain('"email" VARCHAR(255) UNIQUE NOT NULL');

    const colFk: ColumnDefinition = {
      name: "user_id",
      type: "uuid",
      references: { table: "users", column: "id" },
    };
    expect(generateColumnSQL(colFk)).toContain('REFERENCES "users" ("id") ON DELETE CASCADE');
  });

  it("generates clean table SQL with indexes", () => {
    const table: TableDefinition = {
      name: "posts",
      columns: [
        { name: "id", type: "uuid", primaryKey: true },
        { name: "title", type: "varchar", nullable: false },
        { name: "author_id", type: "uuid", references: { table: "users", column: "id" } },
      ],
    };

    const sql = generateTableSQL(table);
    expect(sql).toContain('CREATE TABLE IF NOT EXISTS "posts"');
    expect(sql).toContain('CREATE INDEX IF NOT EXISTS "idx_posts_author_id" ON "posts" ("author_id");');
  });

  it("generates complete migration script from database architecture nodes", () => {
    const nodes: ArchitectureNode[] = [
      {
        id: "db-1",
        type: "database",
        name: "PrimarySupabase",
        position: { x: 0, y: 0 },
        data: {
          engine: "supabase",
          databaseName: "prod",
          tables: [
            {
              name: "organizations",
              columns: [
                { name: "id", type: "uuid", primaryKey: true },
                { name: "name", type: "text", nullable: false },
              ],
            },
          ],
        },
      },
    ];

    const ddl = generateDatabaseSQL(nodes);
    expect(ddl).toContain('CREATE EXTENSION IF NOT EXISTS "pgcrypto";');
    expect(ddl).toContain('CREATE TABLE IF NOT EXISTS "organizations"');
    expect(ddl).toContain('"name" TEXT NOT NULL');
  });
});
