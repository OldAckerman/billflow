/**
 * 分页请求参数
 * 用于所有支持分页的 API 接口
 */
export interface PaginationParams {
  /** 页码，从 1 开始 */
  page: number;
  /** 每页数量 */
  page_size: number;
  /** 排序字段 */
  sort_by?: string;
  /** 排序方向：asc 升序，desc 降序 */
  sort_order?: 'asc' | 'desc';
}

/**
 * 分页响应结构
 * 通用分页响应包装器
 * @template T 数据类型
 */
export interface PaginatedResponse<T> {
  /** 数据列表 */
  data: T[];
  /** 总记录数 */
  total: number;
  /** 当前页码 */
  page: number;
  /** 每页数量 */
  page_size: number;
}

/**
 * 交易筛选参数
 * 用于交易列表的筛选和搜索
 */
export interface TransactionFilter {
  /** 开始日期 */
  start_date?: string;
  /** 结束日期 */
  end_date?: string;
  /** 分类 ID 筛选 */
  category_id?: string;
  /** 账户 ID 筛选 */
  account_id?: string;
  /** 交易类型筛选 */
  type?: 'income' | 'expense' | 'transfer';
  /** 关键词搜索（描述或商户） */
  keyword?: string;
  /** 最小金额 */
  min_amount?: number;
  /** 最大金额 */
  max_amount?: number;
  /** 平台筛选 */
  platform?: 'wechat' | 'alipay' | 'manual';
  /** 标签 ID 列表 */
  tag_ids?: string[];
}

/**
 * 统计概览响应
 * 返回总体收支统计信息
 */
export interface StatsOverview {
  /** 总收入 */
  total_income: number;
  /** 总支出 */
  total_expense: number;
  /** 净余额（收入 - 支出） */
  balance: number;
  /** 交易总笔数 */
  transaction_count: number;
}

/**
 * 分类统计项
 * 单个分类的统计信息
 */
export interface CategoryStatsItem {
  /** 分类 ID */
  category_id: string;
  /** 分类名称 */
  category_name: string;
  /** 分类金额 */
  amount: number;
  /** 分类交易笔数 */
  count: number;
  /** 占比（0-1 之间的小数） */
  percentage: number;
}

/**
 * 分类统计响应
 * 按分类分组的统计信息
 */
export interface CategoryStats {
  /** 收入分类统计 */
  income: CategoryStatsItem[];
  /** 支出分类统计 */
  expense: CategoryStatsItem[];
}

/**
 * 趋势数据项
 * 单日趋势数据
 */
export interface TrendDataItem {
  /** 日期 */
  date: string;
  /** 收入金额 */
  income: number;
  /** 支出金额 */
  expense: number;
}

/**
 * 趋势响应
 * 按日期分组的趋势数据
 */
export interface TrendData {
  /** 趋势数据列表 */
  items: TrendDataItem[];
  /** 日期范围开始 */
  start_date: string;
  /** 日期范围结束 */
  end_date: string;
}

/**
 * 账户统计项
 * 单个账户的统计信息
 */
export interface AccountStatsItem {
  /** 账户 ID */
  account_id: string;
  /** 账户名称 */
  account_name: string;
  /** 账户余额 */
  balance: number;
  /** 收入总额 */
  total_income: number;
  /** 支出总额 */
  total_expense: number;
  /** 交易笔数 */
  transaction_count: number;
}

/**
 * 通用 API 响应结构
 * 用于包装所有 API 响应
 * @template T 响应数据类型
 */
export interface ApiResponse<T> {
  /** 是否成功 */
  success: boolean;
  /** 响应数据 */
  data?: T;
  /** 错误信息 */
  error?: string;
  /** 错误码 */
  code?: string;
}
