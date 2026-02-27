/**
 * 共享类型定义
 * 用于前后端共享 TypeScript 类型
 * @module @billflow/shared/types
 */

// ==================== 实体类型 ====================
export type {
  AccountType,
  Account,
  CategoryType,
  Category,
  TransactionType,
  Platform,
  Transaction,
  Tag,
  TransactionTag,
  MatchField,
  MatchType,
  ClassificationRule,
  AppSetting,
} from './entities';

// ==================== API 类型 ====================
export type {
  PaginationParams,
  PaginatedResponse,
  TransactionFilter,
  StatsOverview,
  CategoryStatsItem,
  CategoryStats,
  TrendDataItem,
  TrendData,
  AccountStatsItem,
  ApiResponse,
} from './api';

// ==================== 导入类型 ====================
export type {
  WechatBillRow,
  AlipayBillRow,
  ImportPreview,
  ImportWarning,
  ImportResult,
  ImportError,
  ImportConfig,
  ImportProgress,
} from './import';
