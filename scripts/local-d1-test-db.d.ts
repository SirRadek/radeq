interface LocalD1RunResult {
  success: boolean;
  error?: string;
}

interface LocalD1PreparedStatement {
  bind(...values: unknown[]): LocalD1PreparedStatement;
  run(): Promise<LocalD1RunResult>;
}

interface LocalD1DatabaseBinding {
  prepare(query: string): LocalD1PreparedStatement;
}

export interface StoredLeadRow {
  id: string;
  created_at: string;
  status: string;
  name: string;
  email: string;
  company: string;
  project_type: string;
  audience: string;
  deadline: string;
  current_url: string;
  budget_range: string;
  message: string;
  source_path: string;
  referrer: string;
  locale: string;
}

export function createLocalD1Database(schemaSql?: string): {
  binding: LocalD1DatabaseBinding;
  getLead(id: string): StoredLeadRow | undefined;
  close(): void;
};
