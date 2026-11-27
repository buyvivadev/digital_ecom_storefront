"use client";

import CopyToClipboard from "@components/common/CopyToClipboard";
import React, { useEffect, useState } from "react";
import { useSession } from "next-auth/react";

import { useSetting } from "@context/SettingContext";

// The code itself is the copy button: click to copy.
// When the logged-in customer has already used this coupon up (e.g. a once-per-person coupon),
// the button shows "ใช้ไปแล้ว" and the code can no longer be copied.
const CouponCodeButton = ({ coupon }) => {
  const [copiedCode, setCopiedCode] = useState("");
  const [copied, setCopied] = useState(false);
  const [used, setUsed] = useState(false);
  const { data: session } = useSession();
  const { lang } = useSetting();
  const token = session?.user?.token;

  useEffect(() => {
    if (!token || !coupon?._id) return;
    let cancelled = false;
    fetch(`${process.env.NEXT_PUBLIC_API_BASE_URL}/coupon/used`, {
      headers: { Authorization: `Bearer ${token}` },
      cache: "no-store",
    })
      .then((res) => (res.ok ? res.json() : null))
      .then((data) => {
        if (!cancelled && data?.usedCouponIds?.includes(String(coupon._id))) setUsed(true);
      })
      .catch(() => {});
    return () => {
      cancelled = true;
    };
  }, [token, coupon?._id]);

  const handleCopied = (code) => {
    setCopiedCode(code);
    setCopied(true);
  };

  const isCopied = copied && coupon.couponCode === copiedCode;

  if (used) {
    return (
      <div
        aria-disabled="true"
        className="block w-full cursor-not-allowed rounded-xl border border-white/10 px-4 py-2.5 text-center text-sm font-semibold text-gray-500"
      >
        <span className="font-mono uppercase tracking-wider line-through">{coupon.couponCode}</span>
        <span className="ml-2">{lang === "en" ? "Already used" : "ใช้ไปแล้ว"}</span>
      </div>
    );
  }

  return (
    <CopyToClipboard
      text={coupon.couponCode}
      onCopy={() => handleCopied(coupon.couponCode)}
    >
      <button
        type="button"
        className={`block w-full rounded-xl border px-4 py-2.5 text-center font-mono text-sm font-semibold uppercase tracking-wider transition-colors duration-200 ${
          isCopied
            ? "border-[#8BBB92] bg-[#8BBB92]/15 text-[#8BBB92]"
            : "border-white/15 text-white hover:border-[#8BBB92]/60 hover:text-[#8BBB92]"
        }`}
      >
        {isCopied ? (lang === "en" ? "Copied" : "คัดลอกแล้ว") : coupon.couponCode}
      </button>
    </CopyToClipboard>
  );
};

export default CouponCodeButton;
