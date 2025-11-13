"use client";

import { useRouter } from "next/navigation";
import React, { useEffect } from "react";
import DashboardLayout from "./layouts/dashboard";
import Link from "next/link";
import { Button } from "antd";

export default function HomePage() {
  const router = useRouter();

  useEffect(() => {
    router.push("/auth/login");
  }, [router]);

  return (
    <>
      <DashboardLayout>
        <div className="w-full flex flex-row gap-4">
          <Link href="/company" className="p-2">
            <Button
              type="primary"
              size="large"
              ghost
              style={{
                borderColor: "#1B99D5",
                color: "#1B99D5",
              }}
            >
              Company
            </Button>
          </Link>
          <Link href="/employee">
            <Button
              type="primary"
              size="large"
              ghost
              style={{
                borderColor: "#1B99D5",
                color: "#1B99D5",
              }}
            >
              Employee
            </Button>
          </Link>
        </div>
      </DashboardLayout>
    </>
  );
}
