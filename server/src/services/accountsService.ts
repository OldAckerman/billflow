import { getDatabase } from '../db/database';

export interface Account {
  id: number;
  name: string;
  type: string;
  balance: number;
  currency: string | null;
  is_active: boolean;
  created_at: string;
}

export interface CreateAccountInput {
  name: string;
  type: string;
  balance?: number;
  currency?: string;
  is_active?: boolean;
}

export interface UpdateAccountInput {
  name?: string;
  type?: string;
  balance?: number;
  currency?: string;
  is_active?: boolean;
}

/**
 * Get all accounts
 */
export function getAllAccounts(): Account[] {
  const db = getDatabase();
  const stmt = db.prepare('SELECT * FROM accounts ORDER BY created_at DESC');
  return stmt.all() as Account[];
}

/**
 * Get account by ID
 */
export function getAccountById(id: number): Account | undefined {
  const db = getDatabase();
  const stmt = db.prepare('SELECT * FROM accounts WHERE id = ?');
  return stmt.get(id) as Account | undefined;
}

/**
 * Check if account name exists (for uniqueness validation)
 */
export function accountExists(name: string, excludeId?: number): boolean {
  const db = getDatabase();
  let stmt;
  if (excludeId) {
    stmt = db.prepare('SELECT 1 FROM accounts WHERE name = ? AND id != ?');
    return !!stmt.get(name, excludeId);
  } else {
    stmt = db.prepare('SELECT 1 FROM accounts WHERE name = ?');
    return !!stmt.get(name);
  }
}

/**
 * Create a new account
 */
export function createAccount(input: CreateAccountInput): Account {
  const db = getDatabase();
  const stmt = db.prepare('INSERT INTO accounts (name, type, balance, currency, is_active) VALUES (?, ?, ?, ?, ?)');
  const result = stmt.run(
    input.name,
    input.type,
    input.balance || 0,
    input.currency || null,
    input.is_active !== undefined ? input.is_active : true
  );
  
  // Fetch the created account
  const getStmt = db.prepare('SELECT * FROM accounts WHERE id = ?');
  return getStmt.get(result.lastInsertRowid as number) as Account;
}

/**
 * Update an existing account
 */
export function updateAccount(id: number, input: UpdateAccountInput): Account | undefined {
  const db = getDatabase();
  
  // Build update query dynamically
  const updates: string[] = [];
  const values: any[] = [];
  
  if (input.name !== undefined) {
    updates.push('name = ?');
    values.push(input.name);
  }
  if (input.type !== undefined) {
    updates.push('type = ?');
    values.push(input.type);
  }
  if (input.balance !== undefined) {
    updates.push('balance = ?');
    values.push(input.balance);
  }
  if (input.currency !== undefined) {
    updates.push('currency = ?');
    values.push(input.currency);
  }
  if (input.is_active !== undefined) {
    updates.push('is_active = ?');
    values.push(input.is_active ? 1 : 0);
  }
  
  if (updates.length === 0) {
    return getAccountById(id);
  }
  
  values.push(id);
  const stmt = db.prepare(`UPDATE accounts SET ${updates.join(', ')} WHERE id = ?`);
  const result = stmt.run(...values);
  
  if (result.changes === 0) {
    return undefined;
  }
  
  return getAccountById(id);
}

/**
 * Delete an account
 */
export function deleteAccount(id: number): boolean {
  const db = getDatabase();
  const stmt = db.prepare('DELETE FROM accounts WHERE id = ?');
  const result = stmt.run(id);
  return result.changes > 0;
}
