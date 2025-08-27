import { Task } from "@/types/types";

// این خط به Next.js می‌گوید که این صفحه همیشه باید به صورت داینامیک رندر شود (SSR)
export const dynamic = 'force-dynamic';

// داده‌های نمونه ثابت که مستقیماً در فایل تعریف شده‌اند
const sampleTasks: Task[] = [
  { id: '1', title: 'تکمیل گزارش پروژه', completed: true },
  { id: '2', title: 'پاسخ به ایمیل‌های مشتریان', completed: false },
  { id: '3', title: 'برنامه‌ریزی جلسه تیم', completed: false },
];

// یک تابع ساده برای دریافت داده‌ها
function getTasks(): Task[] {
  // ترتیب آرایه را در هر بار رندر به هم می‌ریزیم
  return [...sampleTasks].sort(() => Math.random() - 0.5);
}

export default function DashboardPage() {
  const tasks = getTasks();
console.log(tasks)
  return (
    <div>
      <h1>وظایف امروز (SSR با داده‌های ساده)</h1>
      <p>این لیست با هر بار رفرش صفحه ترتیب متفاوتی خواهد داشت.</p>
      <ul>
        {tasks.map((task) => (
          <li key={task.id} style={{ textDecoration: task.completed ? 'line-through' : 'none' }}>
            {task.title}
          </li>
        ))}
      </ul>
    </div>
  );
}