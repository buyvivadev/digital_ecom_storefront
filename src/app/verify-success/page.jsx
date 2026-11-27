import Link from "next/link";
import { cookies } from "next/headers";
import { Check } from "lucide-react";

export const metadata = { title: "ยืนยันอีเมลสำเร็จ" };

export default async function VerifySuccess() {
  const cookieStore = await cookies();
  const th = (cookieStore.get("_lang")?.value ?? "th") !== "en";

  return (
    <div className="mx-auto max-w-screen-2xl px-4 py-24 sm:px-10 lg:py-36">
      <span className="flex h-14 w-14 items-center justify-center rounded-full border border-[#8BBB92]/50 bg-[#8BBB92]/15 text-[#8BBB92]">
        <Check className="h-7 w-7" aria-hidden="true" />
      </span>
      <h1 className="mt-8 text-3xl font-semibold tracking-tight text-white sm:text-4xl">
        {th ? "ยืนยันอีเมลเรียบร้อยแล้ว" : "Email verified"}
      </h1>
      <p className="mt-4 max-w-md text-base leading-7 text-gray-400">
        {th
          ? "บัญชีของคุณพร้อมใช้งานแล้ว เข้าสู่ระบบเพื่อเริ่มซื้อสินค้าได้เลย"
          : "Your account is ready. Log in to start shopping."}
      </p>

      <Link
        href="/auth/login"
        className="mt-10 inline-flex h-12 items-center rounded-xl bg-[#2A835F] px-7 text-sm font-semibold text-white transition-[background-color,transform] duration-200 hover:bg-[#238058] active:translate-y-px"
      >
        {th ? "เข้าสู่ระบบ" : "Go to Login"}
      </Link>
    </div>
  );
}
