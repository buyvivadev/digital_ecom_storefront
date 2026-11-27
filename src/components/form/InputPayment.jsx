import React from 'react'
import { useSetting } from '@context/SettingContext'

const InputPayment = ({ Icon, name, value, register, setShowCard }) => {
  const { lang } = useSetting()
  return (
    <div className="card rounded-2xl border border-white/10 bg-[#0e0e16] px-5 py-5 transition-colors duration-200 hover:border-white/25 has-[:checked]:border-[#8BBB92] has-[:checked]:bg-[#8BBB92]/10">
      <label className="cursor-pointer label">
        <div className="flex item-center justify-between">
          <div className="flex items-center">
            <span className="text-xl md:mr-3 mr-1 text-gray-400">
              <Icon />
            </span>
            <h6 className="text-base font-medium text-gray-100">{name}</h6>
          </div>
          <input
            onClick={() => setShowCard(value === 'Card' ? true : false)}
            {...register('paymentMethod', {
              required: lang === 'th' ? 'กรุณาเลือกวิธีชำระเงิน' : 'Payment Method is required!',
            })}
            type="radio"
            value={value}
            name="paymentMethod"
            className="form-radio h-5 w-5 outline-none focus:ring-0 text-[#2A835F]"
          />
        </div>
      </label>
    </div>
  )
}

export default InputPayment
