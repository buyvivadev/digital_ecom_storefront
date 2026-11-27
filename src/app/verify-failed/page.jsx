import Link from "next/link";
import { cookies } from "next/headers";
import { AlertCircle } from "lucide-react";

export const metadata = { title: "ยืนยันอีเมลไม่สำเร็จ" };

export default async function VerifyFailed() {
  const cookieStore = await cookies();
  const th = (cookieStore.get("_lang")?.value ?? "th") !== "en";

  return (
    <div className="mx-auto max-w-screen-2xl px-4 py-24 sm:px-10 lg:py-36">
      <span className="flex h-14 w-14 items-center justify-center rounded-full border border-amber-400/50 bg-amber-400/10 text-amber-300">
        <AlertCircle className="h-7 w-7" aria-hidden="true" />
      </span>
      <h1 className="mt-8 text-3xl font-semibold tracking-tight text-white sm:text-4xl">
        {th ? "ลิงก์หมดอายุหรือไม่ถูกต้อง" : "This link has expired or is not valid"}
      </h1>
      <p className="mt-4 max-w-md text-base leading-7 text-gray-400">
        {th
          ? "ลิงก์ยืนยันอีเมลใช้ได้ 15 นาทีและใช้ได้ครั้งเดียว ถ้าลิงก์หมดอายุแล้ว ให้สมัครสมาชิกใหม่อีกครั้งเพื่อรับอีเมลฉบับใหม่ ถ้าเคยยืนยันแล้ว เข้าสู่ระบบได้เลย"
          : "The verification link works for 15 minutes and only once. If it has expired, sign up again to get a new email. If you already verified, just log in."}
      </p>

      <div className="mt-10 flex flex-wrap gap-3">
        <Link
          href="/auth/signup"
          className="inline-flex h-12 items-center rounded-xl bg-[#2A835F] px-7 text-sm font-semibold text-white transition-[background-color,transform] duration-200 hover:bg-[#238058] active:translate-y-px"
        >
          {th ? "สมัครสมาชิกอีกครั้ง" : "Sign up again"}
        </Link>
        <Link
          href="/auth/login"
          className="inline-flex h-12 items-center rounded-xl border border-white/15 px-7 text-sm font-medium text-gray-200 transition-[border-color,color,transform] duration-200 hover:border-[#8BBB92]/60 hover:text-white active:translate-y-px"
        >
          {th ? "เข้าสู่ระบบ" : "Log in"}
        </Link>
      </div>
    </div>
  );
}
