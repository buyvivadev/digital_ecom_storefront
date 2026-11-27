'use client'

import Link from 'next/link'
import { shopNameFrom } from '@lib/shopName'
import AuthShell from '@components/auth/AuthShell'
import { FiCheckCircle, FiLock, FiMail, FiUser } from 'react-icons/fi'
import { useActionState, useEffect } from 'react'

//internal import
import Error from '@components/form/Error'
import { notifyError } from '@utils/toast'
import ShowToast from '@components/common/ShowToast'
import SubmitButton from '@components/form/SubmitButton'
import InputAreaTwo from '@components/form/InputAreaTwo'
import BottomNavigation from '@components/login/BottomNavigation'
import { verifyEmailAddress } from '@services/ServerActionServices'
import { useSetting } from '@context/SettingContext'

const SignUp = () => {
  const [state, formAction] = useActionState(verifyEmailAddress, undefined)
  const { lang, globalSetting } = useSetting()
  const shop = shopNameFrom(globalSetting)

  const text = {
    en: {
      title: `Welcome to ${shop} Store`,
      subtitle: "Get started - it's free.",
      nameHint: 'e.g. Somchai Jaidee',
      emailHint: 'name@example.com',
      passwordHint: 'At least 8 characters',
      confirmHint: 'Type your password again',
      name: 'Full Name',
      email: 'Email',
      password: 'Password',
      confirmPassword: 'Confirm Password',
      submit: 'Sign Up',
      checkTitle: 'Verify your email',
      checkDesc: "We've sent a verification link to",
      checkHint:
        "Click the link in that email to activate your account before logging in. Didn't get it? Check your spam folder.",
      goToLogin: 'Go to Login',
    },
    th: {
      title: `ยินดีต้อนรับสู่ร้านค้า ${shop}`,
      subtitle: 'เริ่มต้นใช้งานฟรี',
      nameHint: 'ชื่อ นามสกุล',
      emailHint: 'name@example.com',
      passwordHint: 'อย่างน้อย 8 ตัวอักษร',
      confirmHint: 'พิมพ์รหัสผ่านอีกครั้ง',
      name: 'ชื่อ-นามสกุล',
      email: 'อีเมล',
      password: 'รหัสผ่าน',
      confirmPassword: 'ยืนยันรหัสผ่าน',
      submit: 'สมัครสมาชิก',
      checkTitle: 'ยืนยันอีเมลของคุณ',
      checkDesc: 'เราส่งลิงก์ยืนยันไปที่',
      checkHint:
        'กดลิงก์ในอีเมลนั้นเพื่อเปิดใช้งานบัญชีก่อนเข้าสู่ระบบ ถ้าไม่เจอ ลองเช็คในโฟลเดอร์สแปม',
      goToLogin: 'ไปหน้าเข้าสู่ระบบ',
    },
  }[lang] || {
    title: `Welcome to ${shop} Store`,
    subtitle: "Get started - it's free.",
    nameHint: 'e.g. Somchai Jaidee',
    emailHint: 'name@example.com',
    passwordHint: 'At least 8 characters',
    confirmHint: 'Type your password again',
    name: 'Full Name',
    email: 'Email',
    password: 'Password',
    confirmPassword: 'Confirm Password',
    submit: 'Sign Up',
    checkTitle: 'Verify your email',
    checkDesc: "We've sent a verification link to",
    checkHint:
      "Click the link in that email to activate your account before logging in. Didn't get it? Check your spam folder.",
    goToLogin: 'Go to Login',
  }

  useEffect(() => {
    if (!state) return
    if (state?.error) notifyError(state?.error)
  }, [state?.error])

  return (
    <>
      <AuthShell>
              <div className="mx-auto overflow-hidden">
                {state?.success ? (
                  <div className="py-4">
                    <FiCheckCircle className="mb-4 text-[#8BBB92]" size={48} />
                    <h1 className="mb-2 text-2xl font-semibold tracking-tight text-white">{text.checkTitle}</h1>
                    <p className="text-sm text-gray-300">
                      {text.checkDesc}{' '}
                      <span className="font-medium text-white">{state.email}</span>
                    </p>
                    <p className="text-sm text-gray-500 mt-3 mb-8">{text.checkHint}</p>
                    <Link
                      href="/auth/login"
                      className="inline-block rounded-xl bg-[#2A835F] px-6 py-3 font-medium text-white transition-colors hover:bg-[#238058]"
                    >
                      {text.goToLogin}
                    </Link>
                  </div>
                ) : (
                  <>
                    <div>
                      <h1 className="text-3xl font-semibold tracking-tight text-white">{text.title}</h1>
                      <p className="mb-8 mt-2 text-sm leading-6 text-gray-400">{text.subtitle}</p>
                    </div>
                    <form action={formAction} className="flex flex-col justify-center">
                      <div className="grid grid-cols-1 gap-5">
                        <div className="form-group">
                          <InputAreaTwo
                            label={text.name}
                            name="name"
                            type="text"
                            placeholder={text.nameHint}
                            Icon={FiUser}
                            defaultValue={state?.values?.name || ''}
                          />
                          <Error errorName={state?.errors?.name?.join(' ')} />
                        </div>
                        <div className="form-group">
                          <InputAreaTwo
                            label={text.email}
                            name="email"
                            type="email"
                            placeholder={text.emailHint}
                            Icon={FiMail}
                            defaultValue={state?.values?.email || ''}
                          />
                          <Error errorName={state?.errors?.email?.join(' ')} />
                        </div>
                        <div className="form-group">
                          <InputAreaTwo
                            label={text.password}
                            name="password"
                            type="password"
                            placeholder={text.passwordHint}
                            Icon={FiLock}
                          />
                          {state?.errors?.password && (
                            <Error errorName={state.errors.password.join(' ')} />
                          )}
                        </div>
                        <div className="form-group">
                          <InputAreaTwo
                            label={text.confirmPassword}
                            name="confirmPassword"
                            type="password"
                            placeholder={text.confirmHint}
                            Icon={FiLock}
                          />
                          {state?.errors?.confirmPassword && (
                            <Error errorName={state.errors.confirmPassword.join(' ')} />
                          )}
                        </div>
                        <SubmitButton title={text.submit} />
                      </div>
                    </form>
                    <BottomNavigation
                      desc
                      route={'/auth/login'}
                      pageName={lang === 'th' ? 'เข้าสู่ระบบ' : 'Login'}
                      loginTitle={text.submit}
                    />
                  </>
                )}
              </div>
      </AuthShell>
    </>
  )
}

export default SignUp
