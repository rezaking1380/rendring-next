
export const revalidate = 10;

// داده‌های نمونه ثابت
const tips = [
  { id: '1', text: 'برای خوانایی بهتر کد، از نام‌های توصیفی برای متغیرها استفاده کنید.' },
  { id: '2', text: 'همیشه قبل از push کردن کد، آن را rebase کنید تا تاریخچه git تمیز بماند.' },
  { id: '3', text: 'یادگیری یک میان‌بر کیبورد جدید در روز می‌تواند سرعت شما را به شدت افزایش دهد.' },
];

// تابعی برای انتخاب یک نکته به صورت تصادفی
function getRandomTip() {
  const randomIndex = Math.floor(Math.random() * tips.length);
  return tips[randomIndex];
}

export default function TipOfTheDayPage() {
  const tip = getRandomTip();
console.log(tip)
  return (
    <div>
      <h1>نکته روز (ISR با داده‌های ساده)</h1>
      <p>این صفحه ابتدا استاتیک است و سپس هر ۶۰ ثانیه یک بار در پس‌زمینه به‌روز می‌شود.</p>
      
      <blockquote>
        <p>&quot;{tip.text}&quot;</p>
      </blockquote>
      
      <p>
        زمان آخرین رندر سرور: 
        <strong>{new Date().toLocaleTimeString('fa-IR')}</strong>
      </p>
    </div>
  );
}