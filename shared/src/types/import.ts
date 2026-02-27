/**
 * 微信账单原始行数据
 * 对应微信导出账单的 CSV 格式
 */
export interface WechatBillRow {
  /** 交易时间 */
  '交易时间': string;
  /** 交易类型 */
  '交易类型': string;
  /** 交易对方 */
  '交易对方': string;
  /** 商品 */
  '商品': string;
  /** 收/支 */
  '收/支': string;
  /** 金额 (元) */
  '金额 (元)': string;
  /** 支付方式 */
  '支付方式': string;
  /** 当前状态 */
  '当前状态': string;
  /** 交易单号 */
  '交易单号': string;
  /** 商户单号 */
  '商户单号': string;
  /** 备注 */
  '备注': string;
}

/**
 * 支付宝账单原始行数据
 * 对应支付宝导出账单的 CSV 格式
 */
export interface AlipayBillRow {
  /** 交易时间 */
  '交易时间': string;
  /** 分类 */
  '分类': string;
  /** 交易对方 */
  '交易对方': string;
  /** 对方账户 */
  '对方账户': string;
  /** 商品说明 */
  '商品说明': string;
  /** 收/支 */
  '收/支': string;
  /** 金额 */
  '金额': string;
  /** 收/入金额 */
  '收/入金额': string;
  /** 支/出金额 */
  '支/出金额': string;
  /** 服务费 */
  '服务费': string;
  /** 成功余额 */
  '成功余额': string;
  /** 余额变动 */
  '余额变动': string;
  /** 交易状态 */
  '交易状态': string;
  /** 交易编号 */
  '交易编号': string;
  /** 商家订单号 */
  '商家订单号': string;
  /** 备注 */
  '备注': string;
}

/**
 * 导入预览结果
 * 导入前展示的文件分析信息
 */
export interface ImportPreview {
  /** 总记录数 */
  total: number;
  /** 重复记录数（已存在） */
  duplicates: number;
  /** 新记录数（将导入） */
  new_count: number;
  /** 警告信息列表 */
  warnings: ImportWarning[];
}

/**
 * 导入警告信息
 */
export interface ImportWarning {
  /** 行号 */
  row: number;
  /** 警告类型 */
  type: 'parse_error' | 'missing_field' | 'invalid_format' | 'unknown_category';
  /** 警告消息 */
  message: string;
  /** 原始数据 */
  raw_data?: Record<string, unknown>;
}

/**
 * 导入结果
 * 导入操作完成后的统计信息
 */
export interface ImportResult {
  /** 成功导入数量 */
  success: number;
  /** 失败数量 */
  failed: number;
  /** 跳过数量（重复或无效） */
  skipped: number;
  /** 错误详情列表 */
  errors: ImportError[];
}

/**
 * 导入错误详情
 */
export interface ImportError {
  /** 行号 */
  row: number;
  /** 错误类型 */
  type: 'duplicate' | 'parse_error' | 'validation_error' | 'database_error';
  /** 错误消息 */
  message: string;
  /** 原始数据 */
  raw_data?: Record<string, unknown>;
}

/**
 * 导入配置
 * 控制导入行为的参数
 */
export interface ImportConfig {
  /** 是否跳过重复记录 */
  skip_duplicates: boolean;
  /** 是否自动分类（使用分类规则） */
  auto_classify: boolean;
  /** 默认账户 ID */
  default_account_id: string;
  /** 是否覆盖已有记录 */
  overwrite_existing: boolean;
}

/**
 * 导入进度
 * 用于实时报告导入进度
 */
export interface ImportProgress {
  /** 当前处理行数 */
  current: number;
  /** 总行数 */
  total: number;
  /** 成功数量 */
  success: number;
  /** 失败数量 */
  failed: number;
  /** 是否完成 */
  completed: boolean;
}
