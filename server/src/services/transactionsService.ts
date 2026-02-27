import { getDatabase } from '../db/database';

export interface Transaction {
  id: number;
  account_id: number;
  category_id: number | null;
  type: 'income' | 'expense' | 'transfer';
  amount: number;
  description: string | null;
  merchant: string | null;
  trans_date: string;
  platform: 'wechat' | 'alipay' | 'manual' | null;
  raw_data: string | null;
  unique_hash: string | null;
  created_at: string;
}

export interface CreateTransactionInput {
  account_id: number;
  category_id?: number;
  type: 'income' | 'expense' | 'transfer';
  amount: number;
  description?: string;
  merchant?: string;
  trans_date: string;
  platform?: 'wechat' | 'alipay' | 'manual';
  raw_data?: string;
  unique_hash?: string;
}

export interface UpdateTransactionInput {
  account_id?: number;
  category_id?: number;
  type?: 'income' | 'expense' | 'transfer';
  amount?: number;
  description?: string;
  merchant?: string;
  trans_date?: string;
  platform?: 'wechat' | 'alipay' | 'manual';
  raw_data?: string;
  unique_hash?: string;
}

export interface GetTransactionsFilter {
  start_date?: string;
  end_date?: string;
  category_id?: number;
  account_id?: number;
  type?: 'income' | 'expense' | 'transfer';
  keyword?: string;
  min_amount?: number;
  max_amount?: number;
  page?: number;
  page_size?: number;
}

export interface PaginatedResponse<T> {
  data: T[];
  total: number;
  page: number;
  page_size: number;
  total_pages: number;
}

/**
 * Get all transactions with filtering and pagination
 */
export function getTransactions(filter: GetTransactionsFilter): PaginatedResponse<Transaction> {
  const db = getDatabase();
  
  // Build where clauses
  const whereClauses: string[] = [];
  const params: any[] = [];
  
  // Date range filter
  if (filter.start_date) {
    whereClauses.push('trans_date >= ?');
    params.push(filter.start_date);
  }
  if (filter.end_date) {
    whereClauses.push('trans_date <= ?');
    params.push(filter.end_date);
  }
  
  // Category filter
  if (filter.category_id !== undefined) {
    whereClauses.push('category_id = ?');
    params.push(filter.category_id);
  }
  
  // Account filter
  if (filter.account_id !== undefined) {
    whereClauses.push('account_id = ?');
    params.push(filter.account_id);
  }
  
  // Type filter
  if (filter.type) {
    whereClauses.push('type = ?');
    params.push(filter.type);
  }
  
  // Keyword search (description, merchant)
  if (filter.keyword) {
    whereClauses.push('(description LIKE ? OR merchant LIKE ?)');
    const keywordPattern = `%${filter.keyword}%`;
    params.push(keywordPattern, keywordPattern);
  }
  
  // Amount range filter
  if (filter.min_amount !== undefined) {
    whereClauses.push('amount >= ?');
    params.push(filter.min_amount);
  }
  if (filter.max_amount !== undefined) {
    whereClauses.push('amount <= ?');
    params.push(filter.max_amount);
  }
  
  const whereClause = whereClauses.length > 0 ? `WHERE ${whereClauses.join(' AND ')}` : '';
  
  // Pagination
  const page = filter.page || 1;
  const pageSize = filter.page_size || 20;
  const offset = (page - 1) * pageSize;
  
  // Get total count
  const countQuery = `SELECT COUNT(*) as count FROM transactions ${whereClause}`;
  const countStmt = db.prepare(countQuery);
  const countResult = countStmt.get(...params) as { count: number };
  const total = countResult.count;
  const totalPages = Math.ceil(total / pageSize);
  
  // Get paginated data
  const dataQuery = `
    SELECT * FROM transactions 
    ${whereClause}
    ORDER BY trans_date DESC, created_at DESC
    LIMIT ? OFFSET ?
  `;
  const dataParams = [...params, pageSize, offset];
  const dataStmt = db.prepare(dataQuery);
  const data = dataStmt.all(...dataParams) as Transaction[];
  
  return {
    data,
    total,
    page,
    page_size: pageSize,
    total_pages: totalPages
  };
}

/**
 * Get transaction by ID
 */
export function getTransactionById(id: number): Transaction | undefined {
  const db = getDatabase();
  const stmt = db.prepare('SELECT * FROM transactions WHERE id = ?');
  return stmt.get(id) as Transaction | undefined;
}

/**
 * Check if transaction exists by unique_hash
 */
export function transactionExistsByHash(uniqueHash: string, excludeId?: number): boolean {
  const db = getDatabase();
  let stmt;
  if (excludeId) {
    stmt = db.prepare('SELECT 1 FROM transactions WHERE unique_hash = ? AND id != ?');
    return !!stmt.get(uniqueHash, excludeId);
  } else {
    stmt = db.prepare('SELECT 1 FROM transactions WHERE unique_hash = ?');
    return !!stmt.get(uniqueHash);
  }
}

/**
 * Create a new transaction
 */
export function createTransaction(input: CreateTransactionInput): Transaction {
  const db = getDatabase();
  const stmt = db.prepare(`
    INSERT INTO transactions (account_id, category_id, type, amount, description, merchant, trans_date, platform, raw_data, unique_hash) 
    VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?)
  `);
  const result = stmt.run(
    input.account_id,
    input.category_id || null,
    input.type,
    input.amount,
    input.description || null,
    input.merchant || null,
    input.trans_date,
    input.platform || null,
    input.raw_data || null,
    input.unique_hash || null
  );
  
  // Fetch the created transaction
  const getStmt = db.prepare('SELECT * FROM transactions WHERE id = ?');
  return getStmt.get(result.lastInsertRowid as number) as Transaction;
}

/**
 * Update an existing transaction
 */
export function updateTransaction(id: number, input: UpdateTransactionInput): Transaction | undefined {
  const db = getDatabase();
  
  // Build update query dynamically
  const updates: string[] = [];
  const values: any[] = [];
  
  if (input.account_id !== undefined) {
    updates.push('account_id = ?');
    values.push(input.account_id);
  }
  if (input.category_id !== undefined) {
    updates.push('category_id = ?');
    values.push(input.category_id);
  }
  if (input.type !== undefined) {
    updates.push('type = ?');
    values.push(input.type);
  }
  if (input.amount !== undefined) {
    updates.push('amount = ?');
    values.push(input.amount);
  }
  if (input.description !== undefined) {
    updates.push('description = ?');
    values.push(input.description);
  }
  if (input.merchant !== undefined) {
    updates.push('merchant = ?');
    values.push(input.merchant);
  }
  if (input.trans_date !== undefined) {
    updates.push('trans_date = ?');
    values.push(input.trans_date);
  }
  if (input.platform !== undefined) {
    updates.push('platform = ?');
    values.push(input.platform);
  }
  if (input.raw_data !== undefined) {
    updates.push('raw_data = ?');
    values.push(input.raw_data);
  }
  if (input.unique_hash !== undefined) {
    updates.push('unique_hash = ?');
    values.push(input.unique_hash);
  }
  
  if (updates.length === 0) {
    return getTransactionById(id);
  }
  
  values.push(id);
  const stmt = db.prepare(`UPDATE transactions SET ${updates.join(', ')} WHERE id = ?`);
  const result = stmt.run(...values);
  
  if (result.changes === 0) {
    return undefined;
  }
  
  return getTransactionById(id);
}

/**
 * Delete a transaction
 */
export function deleteTransaction(id: number): boolean {
  const db = getDatabase();
  const stmt = db.prepare('DELETE FROM transactions WHERE id = ?');
  const result = stmt.run(id);
  return result.changes > 0;
}

/**
 * Bulk delete transactions by IDs
 */
export function bulkDeleteTransactions(ids: number[]): number {
  const db = getDatabase();
  if (ids.length === 0) {
    return 0;
  }
  
  // Build DELETE query with IN clause
  const placeholders = ids.map(() => '?').join(',');
  const stmt = db.prepare(`DELETE FROM transactions WHERE id IN (${placeholders})`);
  const result = stmt.run(...ids);
  return result.changes;
}
