"use client";

import React, { useState, useRef } from "react";
import AuthShell from '@components/auth/AuthShell'
import { useForm } from "react-hook-form";
import { useParams, useRouter } from "next/navigation";
import { FiLock } from "react-icons/fi";

// internal import
import InputArea from "@components/form/InputArea";
import SubmitButton from "@components/form/SubmitButton";
import { notifyError, notifySuccess } from "@utils/toast";
import { useSetting } from "@context/SettingContext";

const TEXT = {
  th: {
    title: "ตั้งรหัสผ่านใหม่",
    subtitle: "กรอกรหัสผ่านใหม่ของคุณ",
    newPassword: "รหัสผ่านใหม่",
    newPlaceholder: "อย่างน้อย 8 ตัวอักษร",
    confirm: "ยืนยันรหัสผ่านใหม่",
    confirmPlaceholder: "พิมพ์รหัสผ่านอีกครั้ง",
    submit: "ตั้งรหัสผ่านใหม่",
    processing: "กำลังดำเนินการ...",
    invalidToken: "ลิงก์ไม่ถูกต้องหรือหมดอายุ กรุณาขอลิงก์ใหม่",
    tooShort: "รหัสผ่านต้องมีอย่างน้อย 8 ตัวอักษร",
    mismatch: "รหัสผ่านทั้งสองช่องไม่ตรงกัน",
    success: "ตั้งรหัสผ่านใหม่เรียบร้อยแล้ว กำลังพาไปหน้าเข้าสู่ระบบ",
    failed: "เกิดข้อผิดพลาด กรุณาลองใหม่อีกครั้ง",
  },
  en: {
    title: "Reset Password",
    subtitle: "Enter your new password",
    newPassword: "New Password",
    newPlaceholder: "At least 8 characters",
    confirm: "Confirm Password",
    confirmPlaceholder: "Type your password again",
    submit: "Reset Password",
    processing: "Processing...",
    invalidToken: "Invalid token",
    tooShort: "Password must be at least 8 characters",
    mismatch: "Passwords do not match",
    success: "",
    failed: "Something went wrong",
  },
};

const ForgetPassword = () => {
  const { lang } = useSetting();
  const t = TEXT[lang] || TEXT.th;
  const [loading, setLoading] = useState(false);
  //const [showPassword, setShowPassword] = useState(false);
  //const [showConfirmPassword, setShowConfirmPassword] = useState(false);

  const password = useRef("");

  const params = useParams();
  const router = useRouter();

  const token = params.token;

  const { register, handleSubmit, watch } = useForm();

  password.current = watch("newPassword");

  const submitHandler = async ({ newPassword, confirm_password }) => {
    if (!token) {
      return notifyError(t.invalidToken);
    }

    if (newPassword.length < 8) {
      return notifyError(t.tooShort);
    }

    if (newPassword !== confirm_password) {
      return notifyError(t.mismatch);
    }

    try {
      setLoading(true);

      const res = await fetch(
        `${process.env.NEXT_PUBLIC_API_BASE_URL}/customer/reset-password`,
        {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
          },
          body: JSON.stringify({
            token,
            newPassword,
          }),
        },
      );

      const data = await res.json();

      if (!res.ok) {
        throw new Error(data.message);
      }

      notifySuccess(t.success || data.message);

      setTimeout(() => {
        router.push("/auth/login");
      }, 1500);
    } catch (err) {
      notifyError(lang === "en" ? err.message || t.failed : t.failed);
    } finally {
      setLoading(false);
    }
  };

  return (
    <AuthShell>
      <div className="w-full">
        <div className="mb-8">
          <h1 className="text-3xl font-semibold tracking-tight text-white">{t.title}</h1>

          <p className="mt-2 text-sm leading-6 text-gray-400 md:text-base">
            {t.subtitle}
          </p>
        </div>

        <form
          onSubmit={handleSubmit(submitHandler)}
          className="flex flex-col justify-center"
        >
          <div className="grid grid-cols-1 gap-5">
            {/* New Password */}
            <div className="form-group">
              <InputArea
                register={register}
                label={t.newPassword}
                name="newPassword"
                type="password"
                placeholder={t.newPlaceholder}
                Icon={FiLock}
              />
            </div>

            {/* Confirm Password */}
            <div className="form-group">
              <InputArea
                register={register}
                label={t.confirm}
                name="confirm_password"
                type="password"
                placeholder={t.confirmPlaceholder}
                Icon={FiLock}
              />
            </div>

            {/* Submit */}
            <SubmitButton title={t.submit} loading={loading} />
          </div>
        </form>
      </div>
    </AuthShell>
  );
};

export default ForgetPassword;
