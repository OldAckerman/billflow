import Database from 'better-sqlite3';
import path from 'path';
import fs from 'fs';

// Database instance
let db: Database.Database | null = null;

// Database path
const DB_PATH = path.join(__dirname, '../../billflow/data/billflow.db');

/**
 * Initialize database connection
 */
export function initDatabase(): Database.Database {
    if (db) {
        return db;
    }

    // Ensure data directory exists
    const dataDir = path.dirname(DB_PATH);
    if (!fs.existsSync(dataDir)) {
        fs.mkdirSync(dataDir, { recursive: true });
    }

    // Create database connection
    db = new Database(DB_PATH);
    
    // Enable foreign keys
    db.pragma('foreign_keys = ON');
    
    // Initialize schema
    initializeSchema();
    
    return db;
}

/**
 * Initialize database schema
 */
function initializeSchema(): void {
    if (!db) {
        throw new Error('Database not initialized');
    }

    // Read and execute schema SQL
    const schemaPath = path.join(__dirname, 'schema.sql');
    if (fs.existsSync(schemaPath)) {
        const schema = fs.readFileSync(schemaPath, 'utf-8');
        db.exec(schema);
    } else {
        throw new Error(`Schema file not found at ${schemaPath}`);
    }
}

/**
 * Get database instance
 */
export function getDatabase(): Database.Database {
    if (!db) {
        return initDatabase();
    }
    return db;
}

/**
 * Close database connection
 */
export function closeDatabase(): void {
    if (db) {
        db.close();
        db = null;
    }
}

// Export database instance for direct use
export { db };
