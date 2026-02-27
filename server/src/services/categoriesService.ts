import { getDatabase } from '../db/database';

export interface Category {
  id: number;
  name: string;
  type: string;
  parent_id: number | null;
  icon: string | null;
  color: string | null;
  sort_order: number;
  is_active: boolean;
  created_at: string;
}

export interface CreateCategoryInput {
  name: string;
  type: string;
  parent_id?: number;
  icon?: string;
  color?: string;
  sort_order?: number;
  is_active?: boolean;
}

export interface UpdateCategoryInput {
  name?: string;
  type?: string;
  parent_id?: number;
  icon?: string;
  color?: string;
  sort_order?: number;
  is_active?: boolean;
}

/**
 * Get all categories with optional type filter
 */
export function getAllCategories(type?: string): Category[] {
  const db = getDatabase();
  let query = 'SELECT * FROM categories';
  const params: any[] = [];
  
  if (type) {
    query += ' WHERE type = ?';
    params.push(type);
  }
  
  query += ' ORDER BY sort_order ASC, created_at DESC';
  
  const stmt = db.prepare(query);
  return stmt.all(...params) as Category[];
}

/**
 * Get category by ID
 */
export function getCategoryById(id: number): Category | undefined {
  const db = getDatabase();
  const stmt = db.prepare('SELECT * FROM categories WHERE id = ?');
  return stmt.get(id) as Category | undefined;
}

/**
 * Check if category name exists for a given type (for uniqueness validation)
 */
export function categoryExists(name: string, type: string, excludeId?: number): boolean {
  const db = getDatabase();
  let stmt;
  if (excludeId) {
    stmt = db.prepare('SELECT 1 FROM categories WHERE name = ? AND type = ? AND id != ?');
    return !!stmt.get(name, type, excludeId);
  } else {
    stmt = db.prepare('SELECT 1 FROM categories WHERE name = ? AND type = ?');
    return !!stmt.get(name, type);
  }
}

/**
 * Create a new category
 */
export function createCategory(input: CreateCategoryInput): Category {
  const db = getDatabase();
  const stmt = db.prepare(`
    INSERT INTO categories (name, type, parent_id, icon, color, sort_order, is_active) 
    VALUES (?, ?, ?, ?, ?, ?, ?)
  `);
  const result = stmt.run(
    input.name,
    input.type,
    input.parent_id || null,
    input.icon || null,
    input.color || null,
    input.sort_order || 0,
    input.is_active !== undefined ? input.is_active : true
  );
  
  // Fetch the created category
  const getStmt = db.prepare('SELECT * FROM categories WHERE id = ?');
  return getStmt.get(result.lastInsertRowid as number) as Category;
}

/**
 * Update an existing category
 */
export function updateCategory(id: number, input: UpdateCategoryInput): Category | undefined {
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
  if (input.parent_id !== undefined) {
    updates.push('parent_id = ?');
    values.push(input.parent_id);
  }
  if (input.icon !== undefined) {
    updates.push('icon = ?');
    values.push(input.icon);
  }
  if (input.color !== undefined) {
    updates.push('color = ?');
    values.push(input.color);
  }
  if (input.sort_order !== undefined) {
    updates.push('sort_order = ?');
    values.push(input.sort_order);
  }
  if (input.is_active !== undefined) {
    updates.push('is_active = ?');
    values.push(input.is_active ? 1 : 0);
  }
  
  if (updates.length === 0) {
    return getCategoryById(id);
  }
  
  values.push(id);
  const stmt = db.prepare(`UPDATE categories SET ${updates.join(', ')} WHERE id = ?`);
  const result = stmt.run(...values);
  
  if (result.changes === 0) {
    return undefined;
  }
  
  return getCategoryById(id);
}

/**
 * Delete a category
 */
export function deleteCategory(id: number): boolean {
  const db = getDatabase();
  const stmt = db.prepare('DELETE FROM categories WHERE id = ?');
  const result = stmt.run(id);
  return result.changes > 0;
}
