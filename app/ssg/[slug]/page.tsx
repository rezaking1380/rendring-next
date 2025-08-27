
const posts = [
  { 
    slug: 'nextjs-rendering', 
    title: 'انواع رندر در Next.js', 
    content: 'در این مقاله به بررسی انواع روش‌های رندر در Next.js می‌پردازیم...' 
  },
  { 
    slug: 'getting-started-with-typescript', 
    title: 'شروع کار با TypeScript', 
    content: 'TypeScript یک ابرمجموعه از جاوااسکریپت است که قابلیت‌های تایپ را اضافه می‌کند...' 
  },
];

type Props = { params: { slug: string } };

// این تابع به Next.js می‌گوید کدام صفحات را بر اساس داده‌های ثابت ما بسازد
export async function generateStaticParams(): Promise<{ slug: string }[]> {
  return posts.map((post) => ({
    slug: post.slug,
  }));
}

// تابعی برای پیدا کردن یک پست خاص از آرایه
function getPost(slug: string) {
  return posts.find(p => p.slug === slug);
}

export default function BlogPostPage({ params }: Props) {
  const post = getPost(params?.slug);
  
  if (!post) {
      // می‌توانید کاربر را به صفحه 404 هدایت کنید
      return <div>مقاله یافت نشد!</div>
  }

  return (
    <article>
      <h1>{post.title} (SSG با داده‌های ساده)</h1>
      <p>این محتوای ثابت در زمان build ساخته شده و کاملاً استاتیک است.</p>
      <div>{post.content}</div>
    </article>
  );
}