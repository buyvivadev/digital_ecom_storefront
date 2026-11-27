'use client'
import Link from 'next/link'
import AuthShell from '@components/auth/AuthShell'
import React, { useState } from 'react'
import { FiMail } from 'react-icons/fi'

//internal import
import InputAreaTwo from 'src/components/form/InputAreaTwo'
import SubmitButton from '@components/form/SubmitButton'
import BottomNavigation from '@components/login/BottomNavigation'
import { notifyError, notifySuccess } from '@utils/toast'
import { useSetting } from '@context/SettingContext'

const ForgetPassword = () => {
  const [email, setEmail] = useState('')
  const [loading, setLoading] = useState(false)
  const { lang } = useSetting()

  const text = {
    en: {
      title: 'Forgot Password',
      subtitle: 'Reset Your Password',
      email: 'Email',
      placeholder: 'Your Register Email',
      submit: 'Update Password',
      sending: 'Sending...',
    },
    th: {
      title: 'ลืมรหัสผ่าน',
      subtitle: 'รีเซ็ตรหัสผ่านของคุณ',
      email: 'อีเมล',
      placeholder: 'อีเมลที่ลงทะเบียนไว้',
      submit: 'อัปเดตรหัสผ่าน',
      sending: 'กำลังส่ง...',
    },
  }[lang] || {
    title: 'Forgot Password',
    subtitle: 'Reset Your Password',
    email: 'Email',
    placeholder: 'Your Register Email',
    submit: 'Update Password',
    sending: 'Sending...',
  }

  const handleSubmit = async (e) => {
    e.preventDefault()
    try {
      setLoading(true)
      const res = await fetch(`${process.env.NEXT_PUBLIC_API_BASE_URL}/customer/forget-password`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ email }),
      })
      const data = await res.json()
      if (!res.ok) throw new Error(data.message)
      notifySuccess(data.message)
    } catch (err) {
      notifyError(err.message || 'Something went wrong')
    } finally {
      setLoading(false)
    }
  }

  return (
    <AuthShell>
            <div className="mx-auto overflow-hidden">
              <div>
                <h1 className="text-3xl font-semibold tracking-tight text-white">{text.title}</h1>
                <p className="mb-8 mt-2 text-sm leading-6 text-gray-400 md:text-base">{text.subtitle}</p>
              </div>
              <form onSubmit={handleSubmit} className="flex flex-col justify-center">
                <div className="grid grid-cols-1 gap-5">
                  <div className="form-group">
                    <InputAreaTwo
                      label={text.email}
                      name="verifyEmail"
                      type="email"
                      placeholder={text.placeholder}
                      Icon={FiMail}
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                    />
                  </div>
                  <SubmitButton title={text.submit} loading={loading} />
                </div>
              </form>
              <BottomNavigation
                desc={true}
                or={true}
                route={'/auth/login'}
                pageName={lang === 'th' ? 'เข้าสู่ระบบ' : 'Log in'}
                loginTitle={lang === 'th' ? 'เข้าสู่ระบบ' : 'Log in'}
              />
            </div>
    </AuthShell>
  )
}

export default ForgetPassword
