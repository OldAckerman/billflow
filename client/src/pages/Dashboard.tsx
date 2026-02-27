import { ModeToggle } from '@/components/mode-toggle'

export default function Dashboard() {
  return (
    <div className="flex flex-col items-center justify-center min-h-screen p-4">
      <h1 className="text-4xl font-bold mb-8">Dashboard</h1>
      <p className="text-muted-foreground mb-8">
        欢迎使用 BillFlow - 智能账单管理系统
      </p>
      <div className="flex gap-4">
        <span>主题切换：</span>
        <ModeToggle />
      </div>
    </div>
  )
}
