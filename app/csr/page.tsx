"use client";

import { faker } from "@faker-js/faker";
import { useState, useEffect } from "react";

export default function CSRPage() {
  const [user, setUser] = useState<{ name: string; email: string } | null>(
    null
  );

  useEffect(() => {
    const userData = {
      name: faker.person.fullName(),
      email: faker.internet.email(),
    };
    setTimeout(() => setUser(userData), 1500); // شبیه‌سازی تاخیر
  }, []);

  return (
    <div>
      <h1>صفحه CSR</h1>
      {user ? (
        <>
          <p>نام: {user.name}</p>
          <p>ایمیل: {user.email}</p>
        </>
      ) : (
        <p>در حال بارگذاری...</p>
      )}
    </div>
  );
}
