/**
 * 账户类型枚举
 * - wechat: 微信支付
 * - alipay: 支付宝
 * - bank: 银行卡
 * - cash: 现金
 */
export type AccountType = 'wechat' | 'alipay' | 'bank' | 'cash';

/**
 * 账户实体
 * 表示用户的各个资金账户
 */
export interface Account {
  /** 账户唯一标识 */
  id: string;
  /** 账户名称 */
  name: string;
  /** 账户类型 */
  type: AccountType;
  /** 账户余额 */
  balance: number;
  /** 货币类型，默认 CNY */
  currency: string;
  /** 账户颜色标识 */
  color: string;
  /** 账户图标 */
  icon: string;
  /** 是否激活 */
  is_active: boolean;
  /** 创建时间 */
  created_at: Date;
}

/**
 * 分类类型枚举
 * - income: 收入
 * - expense: 支出
 */
export type CategoryType = 'income' | 'expense';

/**
 * 分类实体
 * 表示收支分类
 */
export interface Category {
  /** 分类唯一标识 */
  id: string;
  /** 分类名称 */
  name: string;
  /** 分类类型 */
  type: CategoryType;
  /** 分类图标 */
  icon: string;
  /** 分类颜色标识 */
  color: string;
  /** 父分类 ID，用于层级分类 */
  parent_id: string | null;
  /** 排序编号 */
  order_num: number;
  /** 创建时间 */
  created_at: Date;
}

/**
 * 交易类型枚举
 * - income: 收入
 * - expense: 支出
 * - transfer: 转账
 */
export type TransactionType = 'income' | 'expense' | 'transfer';

/**
 * 平台枚举
 * - wechat: 微信
 * - alipay: 支付宝
 * - manual: 手动录入
 */
export type Platform = 'wechat' | 'alipay' | 'manual';

/**
 * 交易实体
 * 表示每一笔收支记录
 */
export interface Transaction {
  /** 交易唯一标识 */
  id: string;
  /** 所属账户 ID */
  account_id: string;
  /** 所属分类 ID */
  category_id: string;
  /** 交易类型 */
  type: TransactionType;
  /** 交易金额 */
  amount: number;
  /** 交易描述 */
  description: string;
  /** 商户名称 */
  merchant: string;
  /** 交易日期 */
  trans_date: Date;
  /** 来源平台 */
  platform: Platform;
  /** 原始数据 JSON */
  raw_data: Record<string, unknown>;
  /** 唯一性哈希值，用于去重 */
  unique_hash: string;
  /** 创建时间 */
  created_at: Date;
}

/**
 * 标签实体
 * 用于给交易打标签
 */
export interface Tag {
  /** 标签唯一标识 */
  id: string;
  /** 标签名称 */
  name: string;
  /** 标签颜色标识 */
  color: string;
  /** 创建时间 */
  created_at: Date;
}

/**
 * 交易标签关联实体
 * 表示交易与标签的多对多关系
 */
export interface TransactionTag {
  /** 关联记录唯一标识 */
  id: string;
  /** 交易 ID */
  transaction_id: string;
  /** 标签 ID */
  tag_id: string;
}

/**
 * 匹配字段枚举
 * - merchant: 商户名称
 * - description: 交易描述
 */
export type MatchField = 'merchant' | 'description';

/**
 * 匹配类型枚举
 * - contains: 包含
 * - equals: 等于
 * - regex: 正则表达式
 */
export type MatchType = 'contains' | 'equals' | 'regex';

/**
 * 分类规则实体
 * 用于自动分类交易
 */
export interface ClassificationRule {
  /** 规则唯一标识 */
  id: string;
  /** 目标分类 ID */
  category_id: string;
  /** 匹配字段 */
  match_field: MatchField;
  /** 匹配类型 */
  match_type: MatchType;
  /** 关键词或正则表达式 */
  keyword: string;
  /** 优先级，数字越小优先级越高 */
  priority: number;
  /** 是否激活 */
  is_active: boolean;
  /** 创建时间 */
  created_at: Date;
}

/**
 * 应用设置实体
 * 用于存储应用配置
 */
export interface AppSetting {
  /** 设置键名 */
  key: string;
  /** 设置值 */
  value: string;
  /** 最后更新时间 */
  updated_at: Date;
}
