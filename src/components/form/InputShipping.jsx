import { formatPrice } from '@lib/formatPrice'
import React from 'react'
import { FiTruck } from 'react-icons/fi'
import { useSetting } from '@context/SettingContext'

const InputShipping = ({ value, name, register, currency, description, handleShippingCost }) => {
  const { lang } = useSetting()
  return (
    <div>
      <div className="p-3 card border border-gray-200 bg-white rounded-md">
        <label className="cursor-pointer label">
          <div className="flex items-center justify-between">
            <div className="flex items-center">
              <span className="text-2xl mr-3 text-gray-400">
                <FiTruck />
              </span>
              <div>
                <h6 className="font-medium text-sm text-gray-600">{name}</h6>
                <p className="text-xs text-gray-500 font-medium">
                  {description}
                  <span className="font-medium text-gray-600">
                    {formatPrice(value, currency)}
                  </span>
                </p>
              </div>
            </div>
            <input
              onClick={() => handleShippingCost(value)}
              {...register(`shippingOption`, {
                required: lang === 'th' ? 'กรุณาเลือกวิธีจัดส่ง' : 'Shipping Option is required!',
              })}
              name="shippingOption"
              type="radio"
              value={name}
              className="form-radio outline-none focus:ring-0 text-[#8BBB92]"
            />
          </div>
        </label>
      </div>
    </div>
  )
}

export default InputShipping
