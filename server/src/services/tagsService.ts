import { getDatabase } from '../db/database';

export interface Tag {
  id: number;
  name: string;
  color: string | null;
  created_at: string;
}

export interface CreateTagInput {
  name: string;
  color?: string;
}

export interface UpdateTagInput {
  name?: string;
  color?: string;
}

/**
 * Get all tags
 */
export function getAllTags(): Tag[] {
  const db = getDatabase();
  const stmt = db.prepare('SELECT * FROM tags ORDER BY created_at DESC');
  return stmt.all() as Tag[];
}

/**
 * Get tag by ID
 */
export function getTagById(id: number): Tag | undefined {
  const db = getDatabase();
  const stmt = db.prepare('SELECT * FROM tags WHERE id = ?');
  return stmt.get(id) as Tag | undefined;
}

/**
 * Check if tag name exists (for uniqueness validation)
 */
export function tagExists(name: string, excludeId?: number): boolean {
  const db = getDatabase();
  let stmt;
  if (excludeId) {
    stmt = db.prepare('SELECT 1 FROM tags WHERE name = ? AND id != ?');
    return !!stmt.get(name, excludeId);
  } else {
    stmt = db.prepare('SELECT 1 FROM tags WHERE name = ?');
    return !!stmt.get(name);
  }
}

/**
 * Create a new tag
 */
export function createTag(input: CreateTagInput): Tag {
  const db = getDatabase();
  const stmt = db.prepare('INSERT INTO tags (name, color) VALUES (?, ?)');
  const result = stmt.run(input.name, input.color || null);
  
  // Fetch the created tag
  const getStmt = db.prepare('SELECT * FROM tags WHERE id = ?');
  return getStmt.get(result.lastInsertRowid as number) as Tag;
}

/**
 * Update an existing tag
 */
export function updateTag(id: number, input: UpdateTagInput): Tag | undefined {
  const db = getDatabase();
  
  // Build update query dynamically
  const updates: string[] = [];
  const values: any[] = [];
  
  if (input.name !== undefined) {
    updates.push('name = ?');
    values.push(input.name);
  }
  if (input.color !== undefined) {
    updates.push('color = ?');
    values.push(input.color);
  }
  
  if (updates.length === 0) {
    return getTagById(id);
  }
  
  values.push(id);
  const stmt = db.prepare(`UPDATE tags SET ${updates.join(', ')} WHERE id = ?`);
  const result = stmt.run(...values);
  
  if (result.changes === 0) {
    return undefined;
  }
  
  return getTagById(id);
}

/**
 * Delete a tag (cascade will handle transaction_tags cleanup)
 */
export function deleteTag(id: number): boolean {
  const db = getDatabase();
  const stmt = db.prepare('DELETE FROM tags WHERE id = ?');
  const result = stmt.run(id);
  return result.changes > 0;
}
