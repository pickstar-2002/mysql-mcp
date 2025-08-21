export interface MySQLConfig {
  host: string;
  port: number;
  user: string;
  password: string;
  database?: string;
  connectionLimit?: number;
  timeout?: number;
}

export interface DatabaseInfo {
  name: string;
  charset: string;
  collation: string;
}

export interface TableInfo {
  name: string;
  engine: string;
  rows: number;
  dataLength: number;
  indexLength: number;
  comment: string;
}

export interface ColumnInfo {
  field: string;
  type: string;
  null: string;
  key: string;
  default: string | null;
  extra: string;
  comment: string;
}

export interface QueryResult {
  rows: any[];
  fields: any[];
  affectedRows?: number;
  insertId?: number;
}

export interface ExportOptions {
  format: 'csv' | 'json';
  filePath: string;
  includeHeaders?: boolean;
}

export interface ImportOptions {
  format: 'csv' | 'json';
  filePath: string;
  tableName: string;
  createTable?: boolean;
  truncateFirst?: boolean;
}