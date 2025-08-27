// export const experimental_ppr = true;

import { Suspense } from "react";

// async function DynamicPart() {
//   const res = await fetch("https://api.quotable.io/random", {
//     cache: "no-store",
//   });
//   const data = await res.json();
//   return <p>{data.content}</p>;
// }

export default function PPRPage() {
  return (
    <div>
      <h1>صفحه PPR</h1>
      <Suspense fallback={<p>در حال بارگذاری...</p>}>
        {/* <DynamicPart /> */}
      </Suspense>
    </div>
  );
}
