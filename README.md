# BillFlow - 微信支付宝账单聚合平台

个人记账工具，支持微信、支付宝账单导入和智能分类。

---

## 快速开始

### 安装依赖

```bash
cd billflow
npm install
```

### 启动服务

**开发模式（前后端同时启动）：**
```bash
npm run dev
```

**分别启动：**
```bash
# 后端服务 (端口 3000)
npm run dev:server

# 前端服务 (端口 5173)
npm run dev:client
```

### 停止服务

```bash
# 停止后端
pkill -f "node dist/index.js"

# 停止前端
pkill -f "vite"

# 或者停止全部
pkill -f "node"
```

### 生产构建

```bash
npm run build
npm start
```

---

## 访问地址

| 服务 | 地址 |
|------|------|
| 前端 | http://localhost:5173 |
| 后端 API | http://localhost:3000/api |

---

## 技术栈

| 层级 | 技术 |
|------|------|
| 前端 | React + Vite + TypeScript + TailwindCSS + shadcn/ui |
| 后端 | Node.js + Express + TypeScript |
| 数据库 | SQLite (better-sqlite3) |
| 图表 | Recharts |
| 文件解析 | xlsx + papaparse |

---

## 项目结构

```
billflow/
├── client/                    # React 前端
│   ├── src/
│   │   ├── components/        # 组件
│   │   │   ├── layout/       # 布局组件
│   │   │   └── ui/           # shadcn/ui 组件
│   │   ├── lib/              # 工具函数、API客户端
│   │   ├── pages/            # 页面
│   │   └── main.tsx          # 入口
│   └── package.json
├── server/                    # Express 后端
│   ├── src/
│   │   ├── controllers/      # 控制器
│   │   ├── db/               # 数据库 (schema.sql, seed.ts)
│   │   ├── routes/           # 路由
│   │   ├── services/         # 服务层
│   │   └── index.ts          # 入口
│   └── package.json
├── shared/                    # 共享类型定义
├── data/                      # SQLite 数据库文件
└── package.json               # 根目录配置
```

---

## API 端点

### 账户管理 `/api/accounts`
| 方法 | 描述 |
|------|------|
| GET | 获取所有账户 |
| GET /:id | 获取单个账户 |
| POST | 创建账户 |
| PUT /:id | 更新账户 |
| DELETE /:id | 删除账户 |

### 分类管理 `/api/categories`
| 方法 | 描述 |
|------|------|
| GET | 获取所有分类 (支持 ?type=income/expense) |
| GET /:id | 获取单个分类 |
| POST | 创建分类 |
| PUT /:id | 更新分类 |
| DELETE /:id | 删除分类 |

### 标签管理 `/api/tags`
| 方法 | 描述 |
|------|------|
| GET | 获取所有标签 |
| GET /:id | 获取单个标签 |
| POST | 创建标签 |
| PUT /:id | 更新标签 |
| DELETE /:id | 删除标签 |

### 交易记录 `/api/transactions`
| 方法 | 描述 |
|------|------|
| GET | 获取交易列表 (分页+筛选) |
| GET /:id | 获取单个交易 |
| POST | 创建交易 |
| PUT /:id | 更新交易 |
| DELETE /:id | 删除交易 |
| POST /bulk-delete | 批量删除 |

**交易筛选参数：**
- `start_date`, `end_date` - 日期范围
- `category_id` - 分类筛选
- `account_id` - 账户筛选
- `type` - 类型 (income/expense/transfer)
- `keyword` - 关键词搜索
- `min_amount`, `max_amount` - 金额范围
- `page`, `page_size` - 分页

---

## 开发进度

### ✅ 已完成 (9/18)

| 阶段 | 功能 | 状态 |
|------|------|------|
| Phase 1.1 | 项目初始化 - monorepo 配置 | ✅ |
| Phase 1.2 | 数据库 Schema 设计 (7张表) | ✅ |
| Phase 1.3 | 后端 Express + TypeScript 框架 | ✅ |
| Phase 1.4 | 前端 React + Vite + TailwindCSS + shadcn/ui | ✅ |
| Phase 1.5 | 共享类型定义 | ✅ |
| Phase 2.1 | 账户管理 API (CRUD) | ✅ |
| Phase 2.2 | 分类管理 API (CRUD + 筛选) | ✅ |
| Phase 2.3 | 标签管理 API (CRUD) | ✅ |
| Phase 2.4 | 交易记录 API (CRUD + 分页 + 多条件筛选) + 列表UI | ✅ |

### ⏳ 待开发 (9/18)

| 阶段 | 功能 | 优先级 |
|------|------|--------|
| Phase 2.5 | 交易增删改表单 | 高 |
| Phase 3.1 | CSV/Excel 解析服务 (微信/支付宝账单) | 高 |
| Phase 3.2 | 去重算法 | 高 |
| Phase 3.3 | 导入向导 UI | 高 |
| Phase 3.4 | 规则引擎 API | 中 |
| Phase 3.5 | 规则配置 UI | 中 |
| Phase 4 | 统计与报表 (图表、仪表盘) | 中 |
| Phase 5 | 增强功能 (导出/备份/分享/主题切换) | 中 |
| Phase 6 | Polish (搜索优化、验证、错误处理) | 低 |

---

## 数据库设计

```
┌─────────────────┐     ┌─────────────────┐
│    accounts     │     │   categories    │
├─────────────────┤     ├─────────────────┤
│ id (PK)         │     │ id (PK)         │
│ name            │     │ name            │
│ type            │     │ type            │
│ balance         │     │ icon, color     │
│ currency        │     │ parent_id (FK)  │
│ color, icon     │     └────────┬────────┘
│ is_active       │              │
└────────┬────────┘              │
         │                       │
         │    ┌──────────────────┴──────────────────┐
         │    │                                     │
         ▼    ▼                                     │
┌─────────────────────────────────────────┐        │
│            transactions                  │        │
├─────────────────────────────────────────┤        │
│ id (PK)                                  │        │
│ account_id (FK) ──► accounts.id         │        │
│ category_id (FK) ───────────────────────┘        │
│ type (income/expense/transfer)                   │
│ amount, description, merchant                    │
│ trans_date, platform, unique_hash                │
└─────────────────────┬───────────────────────────┘
                      │
                      ▼
┌─────────────────────────────────────────┐
│          transaction_tags                │
├─────────────────────────────────────────┤
│ transaction_id (FK) ──► transactions.id │
│ tag_id (FK) ──► tags.id                 │
└─────────────────────────────────────────┘

┌─────────────────┐     ┌─────────────────┐
│      tags       │     │ classification_ │
├─────────────────┤     │     rules       │
│ id (PK)         │     ├─────────────────┤
│ name            │     │ category_id(FK) │
│ color           │     │ match_field     │
└─────────────────┘     │ match_type      │
                        │ keyword         │
                        └─────────────────┘

┌─────────────────┐
│   app_settings  │
├─────────────────┤
│ key (PK)        │
│ value           │
└─────────────────┘
```

---

## 默认数据

系统启动时自动创建：

**默认账户：**
| 名称 | 类型 | 颜色 |
|------|------|------|
| 微信 | wechat | #07C160 💚 |
| 支付宝 | alipay | #1677FF 💙 |
| 现金 | cash | #FA8C16 💵 |

**默认分类：**
| 类型 | 分类 |
|------|------|
| 支出 | 餐饮、交通、购物、娱乐、医疗、教育、住房、通讯、其他 |
| 收入 | 工资、奖金、投资、其他 |

---

## 常用命令

```bash
# 安装依赖
npm install

# 开发模式 (前后端同时)
npm run dev

# 仅后端开发
npm run dev:server

# 仅前端开发
npm run dev:client

# 生产构建
npm run build

# 生产运行
npm start

# 停止服务
pkill -f "node dist/index.js"  # 后端
pkill -f "vite"                 # 前端
```

---

## 下次开发入口

继续开发时，从 **Phase 2.5: 交易增删改表单** 开始：

1. 创建交易表单组件 (src/components/TransactionForm.tsx)
2. 添加/编辑交易弹窗
3. 连接后端 API

然后继续 Phase 3 的账单导入功能开发。