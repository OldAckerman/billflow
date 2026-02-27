import { BrowserRouter, Routes, Route } from 'react-router-dom';
import { Layout } from '@/components/layout/Layout';
import Dashboard from '@/pages/Dashboard';
import { Transactions } from '@/pages/Transactions';
import Settings from '@/pages/Settings';
import NotFound from '@/pages/NotFound';

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Layout />}>
          <Route index element={<Dashboard />} />
          <Route path="transactions" element={<Transactions />} />
          <Route path="accounts" element={<div className="p-4"><h2 className="text-2xl font-bold">账户管理</h2><p className="text-muted-foreground mt-2">此页面正在开发中...</p></div>} />
          <Route path="categories" element={<div className="p-4"><h2 className="text-2xl font-bold">分类管理</h2><p className="text-muted-foreground mt-2">此页面正在开发中...</p></div>} />
          <Route path="tags" element={<div className="p-4"><h2 className="text-2xl font-bold">标签管理</h2><p className="text-muted-foreground mt-2">此页面正在开发中...</p></div>} />
          <Route path="import" element={<div className="p-4"><h2 className="text-2xl font-bold">导入账单</h2><p className="text-muted-foreground mt-2">此页面正在开发中...</p></div>} />
          <Route path="reports" element={<div className="p-4"><h2 className="text-2xl font-bold">统计报表</h2><p className="text-muted-foreground mt-2">此页面正在开发中...</p></div>} />
          <Route path="settings" element={<Settings />} />
          <Route path="*" element={<NotFound />} />
        </Route>
      </Routes>
    </BrowserRouter>
  );
}

export default App;