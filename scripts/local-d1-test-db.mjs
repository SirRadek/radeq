import { readFileSync } from 'node:fs';
import { resolve } from 'node:path';
import { DatabaseSync } from 'node:sqlite';

const migrationPath = resolve(process.cwd(), 'migrations', '0001_create_leads.sql');

export function createLocalD1Database(schemaSql = readFileSync(migrationPath, 'utf8')) {
  const sqlite = new DatabaseSync(':memory:');
  sqlite.exec(schemaSql);

  return {
    binding: createD1Binding(sqlite),
    getLead(id) {
      return sqlite.prepare('SELECT * FROM leads WHERE id = ?').get(id);
    },
    close() {
      sqlite.close();
    },
  };
}

function createD1Binding(sqlite) {
  return {
    prepare(query) {
      let boundValues = [];
      const statement = sqlite.prepare(query);

      return {
        bind(...values) {
          boundValues = values;
          return this;
        },
        async run() {
          try {
            statement.run(...boundValues);
            return { success: true };
          } catch (error) {
            return {
              success: false,
              error: error instanceof Error ? error.message : String(error),
            };
          }
        },
      };
    },
  };
}
