import React, { useState } from 'react'
import Label from '@components/form/Label'
import { Input } from '@components/ui/input'
import PasswordEyeButton from '@components/form/PasswordEyeButton'

const InputAreaTwo = ({
  name,
  label,
  type,
  Icon,
  defaultValue,
  autocomplete,
  placeholder,
  readOnly,
  value,
  onChange,
}) => {
  const [showPassword, setShowPassword] = useState(false)
  const isPassword = type === 'password'

  return (
    <>
      <Label label={label} required={!readOnly} />
      <div className="relative">
        {Icon && (
          <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
            <span className="text-gray-800 focus-within:text-gray-900 sm:text-base">
              <Icon />
            </span>
          </div>
        )}
        <Input
          type={isPassword && showPassword ? 'text' : type}
          name={name}
          readOnly={readOnly}
          // disabled={readOnly} // Add disabled attribute if readOnly is true
          defaultValue={defaultValue}
          placeholder={placeholder}
          autoComplete={autocomplete}
          // value={value}
          onChange={onChange}
          className={`${
            Icon ? 'py-2 pl-10' : 'py-2 px-4 md:px-5'
          } ${isPassword ? 'pr-10' : ''} w-full placeholder:text-sm text-gray-700 ${
            readOnly ? 'bg-gray-100 cursor-not-allowed text-gray-500' : ''
          }`}
        />
        {isPassword && (
          <PasswordEyeButton visible={showPassword} setVisible={setShowPassword} />
        )}
      </div>
    </>
  )
}

export default InputAreaTwo
