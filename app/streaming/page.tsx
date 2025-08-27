import { faker } from "@faker-js/faker";
import { Suspense } from "react";

async function PartOne() {
  await new Promise((r) => setTimeout(r, 2000));
  return <p>کاربر: {faker.person.fullName()}</p>;
}

async function PartTwo() {
  await new Promise((r) => setTimeout(r, 4000));
  return <p>ایمیل: {faker.internet.email()}</p>;
}

export default function StreamingPage() {
  return (
    <div>
      <h1>صفحه Streaming</h1>
      <Suspense fallback={<p>در حال بارگذاری بخش اول...</p>}>
        <PartOne />
      </Suspense>
      <Suspense fallback={<p>در حال بارگذاری بخش دوم...</p>}>
        <PartTwo />
      </Suspense>
    </div>
  );
}
