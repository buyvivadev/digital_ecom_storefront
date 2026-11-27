'use client'

import { AUTH_BUTTON_CLASS } from '@components/form/SubmitButton'
import { FiLock, FiMail } from 'react-icons/fi'
import AuthShell from '@components/auth/AuthShell'
import { useRouter, useSearchParams } from 'next/navigation'
import Link from 'next/link'
import { useState } from 'react'
import { signIn } from 'next-auth/react'
import { useForm } from 'react-hook-form'
import { useSetting } from '@context/SettingContext'

//internal  import
import { notifyError } from '@utils/toast'
import Error from '@components/form/Error'
import InputArea from '@components/form/InputArea'
import BottomNavigation from '@components/login/BottomNavigation'
import { Button } from '@components/ui/button'

const Login = () => {
  const router = useRouter()
  const [loading, setLoading] = useState(false)
  const redirectUrl = useSearchParams().get('redirectUrl') || '/user/dashboard'
  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm()

  const submitHandler = async ({ email, password }) => {
    setLoading(true)
    const result = await signIn('credentials', {
      redirect: false,
      email,
      password,
      callbackUrl: redirectUrl || '/',
    })

    setLoading(false)
    // console.log("result", result);

    if (result?.error) {
      notifyError(result?.error)
      // console.error("Error during sign-in:", result.error);
      // Handle error display here
    } else if (result?.ok) {
      router.push(result.url)
      // window.location.href = result.url;
    }
  }

  const { lang } = useSetting()

  const text = {
    en: {
      title: 'Login',
      subtitle: 'Login with your email and password',
      email: 'Email',
      password: 'Password',
      forgot: 'Forgot password?',
      login: 'Login',
      loading: 'Loading',
      signup: 'Sign Up',
    },
    th: {
      title: 'เข้าสู่ระบบ',
      subtitle: 'เข้าสู่ระบบด้วยอีเมลและรหัสผ่าน',
      email: 'อีเมล',
      password: 'รหัสผ่าน',
      forgot: 'ลืมรหัสผ่าน?',
      login: 'เข้าสู่ระบบ',
      loading: 'กำลังโหลด',
      signup: 'สมัครสมาชิก',
    },
  }[lang] || {
    title: 'Login',
    subtitle: 'Login with your email and password',
    email: 'Email',
    password: 'Password',
    forgot: 'Forgot password?',
    login: 'Login',
    loading: 'Loading',
    signup: 'Sign Up',
  }

  return (
    <>
      <AuthShell>
              <div className="mx-auto overflow-hidden">
                <div>
                  <h1 className="text-3xl font-semibold tracking-tight text-white">{text.title}</h1>
                  <p className="mb-8 mt-2 text-sm leading-6 text-gray-400 md:text-base">{text.subtitle}</p>
                </div>
                <form
                  onSubmit={handleSubmit(submitHandler)}
                  className="flex flex-col justify-center"
                >
                  <div className="grid grid-cols-1 gap-5">
                    <div className="form-group">
                      <InputArea
                        register={register}
                        label={text.email}
                        name="email"
                        type="email"
                        placeholder={text.email}
                        Icon={FiMail}
                      />
                      <Error errorMessage={errors.email} />
                    </div>
                    <div className="form-group">
                      <InputArea
                        register={register}
                        label={text.password}
                        name="password"
                        type="password"
                        placeholder={text.password}
                        Icon={FiLock}
                      />

                      <Error errorMessage={errors.password} />
                    </div>

                    <div className="flex items-center justify-between">
                      <div className="flex ms-auto">
                        <Link
                          href={'/auth/forget-password'}
                          type="button"
                          className="text-end text-sm text-heading ps-3 hover:underline focus:outline-none"
                        >
                          {text.forgot}
                        </Link>
                      </div>
                    </div>
                    <Button
                      disabled={loading}
                      variant="create"
                      isLoading={loading}
                      type="submit"
                      // same size and green as the sign-up and update-password buttons
                      className={AUTH_BUTTON_CLASS}
                    >
                      {loading ? text.loading : text.login}
                    </Button>
                  </div>
                </form>
                <BottomNavigation
                  or={true}
                  route={'/auth/signup'}
                  pageName={text.signup}
                  loginTitle={text.login}
                />
              </div>
      </AuthShell>
    </>
  )
}

export default Login
