"use client";

import { useEffect, useRef } from "react";
import { useParams, useRouter } from "next/navigation";

import { useSetting } from "@context/SettingContext";

// Opened from the link in the verification e-mail: checks the token, then goes to the success or failed page.
export default function VerifyEmailPage() {
  const { token } = useParams();
  const router = useRouter();
  const { lang } = useSetting();
  const started = useRef(false);

  useEffect(() => {
    if (!token || started.current) return;
    started.current = true;

    const verifyEmail = async () => {
      try {
        const res = await fetch(
          `${process.env.NEXT_PUBLIC_API_BASE_URL}/customer/register/${token}`,
        );
        router.replace(res.ok ? "/verify-success" : "/verify-failed");
      } catch (err) {
        router.replace("/verify-failed");
      }
    };

    verifyEmail();
  }, [token]);

  return (
    <div className="mx-auto max-w-screen-2xl px-4 py-24 sm:px-10 lg:py-36">
      <div role="status" aria-live="polite">
        <span className="relative flex h-14 w-14">
          <span className="absolute inset-0 rounded-full border-2 border-white/10" />
          <span className="absolute inset-0 animate-spin rounded-full border-2 border-transparent border-t-[#8BBB92]" />
        </span>
        <h1 className="mt-8 text-2xl font-semibold tracking-tight text-white">
          {lang === "en" ? "Verifying your email..." : "กำลังยืนยันอีเมลของคุณ..."}
        </h1>
        <p className="mt-3 text-sm text-gray-400">
          {lang === "en" ? "This only takes a moment." : "รอสักครู่ ใช้เวลาไม่นาน"}
        </p>
      </div>
    </div>
  );
}
