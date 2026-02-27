import { getDatabase } from './database';
import type Database from 'better-sqlite3';

/**
 * Default expense categories
 */
const DEFAULT_EXPENSE_CATEGORIES = [
    { name: '餐饮', icon: '🍜', color: '#FF6B6B', order_num: 1 },
    { name: '交通', icon: '🚗', color: '#4ECDC4', order_num: 2 },
    { name: '购物', icon: '🛍️', color: '#FFE66D', order_num: 3 },
    { name: '娱乐', icon: '🎬', color: '#95E1D3', order_num: 4 },
    { name: '医疗', icon: '🏥', color: '#F38181', order_num: 5 },
    { name: '教育', icon: '📚', color: '#AA96DA', order_num: 6 },
    { name: '住房', icon: '🏠', color: '#FCBAD3', order_num: 7 },
    { name: '通讯', icon: '📱', color: '#A8D8EA', order_num: 8 },
    { name: '其他', icon: '📦', color: '#999999', order_num: 9 },
];

/**
 * Default income categories
 */
const DEFAULT_INCOME_CATEGORIES = [
    { name: '工资', icon: '💰', color: '#52C41A', order_num: 1 },
    { name: '奖金', icon: '🎁', color: '#13C2C2', order_num: 2 },
    { name: '投资', icon: '📈', color: '#722ED1', order_num: 3 },
    { name: '其他', icon: '📦', color: '#999999', order_num: 4 },
];

/**
 * Default accounts
 */
const DEFAULT_ACCOUNTS = [
    { name: '微信', type: 'wechat', color: '#07C160', icon: '💚' },
    { name: '支付宝', type: 'alipay', color: '#1677FF', icon: '💙' },
    { name: '现金', type: 'cash', color: '#FA8C16', icon: '💵' },
];

/**
 * Seed default categories
 */
function seedCategories(db: Database.Database): void {
    const insertCategory = db.prepare(`
        INSERT OR IGNORE INTO categories (name, type, icon, color, order_num)
        VALUES (?, ?, ?, ?, ?)
    `);

    // Insert expense categories
    for (const cat of DEFAULT_EXPENSE_CATEGORIES) {
        insertCategory.run(cat.name, 'expense', cat.icon, cat.color, cat.order_num);
    }

    // Insert income categories
    for (const cat of DEFAULT_INCOME_CATEGORIES) {
        insertCategory.run(cat.name, 'income', cat.icon, cat.color, cat.order_num);
    }

    console.log('✅ Default categories seeded');
}

/**
 * Seed default accounts
 */
function seedAccounts(db: Database.Database): void {
    const insertAccount = db.prepare(`
        INSERT OR IGNORE INTO accounts (name, type, color, icon, balance)
        VALUES (?, ?, ?, ?, 0)
    `);

    for (const acc of DEFAULT_ACCOUNTS) {
        insertAccount.run(acc.name, acc.type, acc.color, acc.icon);
    }

    console.log('✅ Default accounts seeded');
}

/**
 * Seed default settings
 */
function seedSettings(db: Database.Database): void {
    const insertSetting = db.prepare(`
        INSERT OR IGNORE INTO app_settings (key, value)
        VALUES (?, ?)
    `);

    const defaultSettings = [
        { key: 'app_version', value: '1.0.0' },
        { key: 'default_currency', value: 'CNY' },
        { key: 'first_day_of_week', value: '1' }, // Monday
        { key: 'theme', value: 'light' },
    ];

    for (const setting of defaultSettings) {
        insertSetting.run(setting.key, setting.value);
    }

    console.log('✅ Default settings seeded');
}

/**
 * Run all seed operations
 */
export function runSeed(): void {
    const db = getDatabase();

    console.log('🌱 Running database seed...');

    seedCategories(db);
    seedAccounts(db);
    seedSettings(db);

    console.log('✅ Database seed completed');
}

/**
 * Check if database needs seeding (no existing data)
 */
export function needsSeed(): boolean {
    const db = getDatabase();
    
    const result = db.prepare('SELECT COUNT(*) as count FROM categories').get() as { count: number };
    return result.count === 0;
}

/**
 * Initialize and seed database if needed
 */
export function initAndSeed(): void {
    const db = getDatabase();
    
    if (needsSeed()) {
        runSeed();
    } else {
        console.log('✅ Database already seeded, skipping...');
    }
}
