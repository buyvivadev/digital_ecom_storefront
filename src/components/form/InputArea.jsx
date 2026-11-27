import React, { useState } from "react";
import Label from "@components/form/Label";
import { Input } from "@components/ui/input";
import { useSetting } from "@context/SettingContext";
import PasswordEyeButton from "@components/form/PasswordEyeButton";

const InputArea = ({
  name,
  label,
  type,
  Icon,
  register,
  defaultValue,
  autocomplete,
  placeholder,
  validation,
}) => {
  const { lang } = useSetting();
  const [showPassword, setShowPassword] = useState(false);
  const isPassword = type === "password";
  const requiredMessage =
    lang === "th" ? `กรุณากรอก${label || "ข้อมูล"}` : `${label || "This field"} is required!`;

  return (
    <>
      <Label label={label} required />

      <div className="relative">
        {Icon && (
          <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
            <span className="text-gray-500 focus-within:text-gray-900 sm:text-base">
              <Icon />
            </span>
          </div>
        )}

        <Input
          {...register(name, {
            required: requiredMessage,
            ...validation,
          })}
          type={isPassword && showPassword ? "text" : type}
          name={name}
          defaultValue={defaultValue}
          placeholder={placeholder}
          autoComplete={autocomplete}
          className={`${
            Icon
              ? "h-12 w-full rounded-xl bg-white/[0.04] py-2 pl-11 placeholder-gray-500"
              : "h-12 rounded-xl bg-white/[0.04] px-5 py-2"
          }${isPassword ? " pr-10" : ""}`}
        />
        {isPassword && (
          <PasswordEyeButton visible={showPassword} setVisible={setShowPassword} />
        )}
      </div>
    </>
  );
};

export default InputArea;
