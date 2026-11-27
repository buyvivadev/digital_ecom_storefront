'use client'

import { FiLock, FiMail } from 'react-icons/fi'
import AuthShell from '@components/auth/AuthShell'
import Link from 'next/link'
import { useSearchParams } from 'next/navigation'
import { useActionState, useEffect } from 'react'

//internal  import
import Error from '@components/form/Error'
import { notifyError } from '@utils/toast'
import ErrorTwo from '@components/form/ErrorTwo'
import { getUserSession } from '@lib/auth-client'
import InputAreaTwo from '@components/form/InputAreaTwo'
import SubmitButton from '@components/form/SubmitButton'
import BottomNavigation from '@components/login/BottomNavigation'
import { handleLogin } from '@services/ServerActionServices'

const Login = () => {
  const userInfo = getUserSession()
  const redirectUrl = useSearchParams().get('redirectUrl')
  const [state, formAction] = useActionState(handleLogin.bind(null, userInfo), undefined)

  useEffect(() => {
    // console.log("state error 1st", state);
    if (state?.error) {
      // console.log("state error", state);
      notifyError(state?.error)
    }
  })

  return (
    <>
      <AuthShell>
              <div className="mx-auto overflow-hidden">
                <div>
                  <h1 className="text-3xl font-semibold tracking-tight text-white">Login</h1>
                  <p className="mb-8 mt-2 text-sm leading-6 text-gray-400 md:text-base">
                    Login with your email and password
                  </p>
                </div>
                <form action={formAction} className="flex flex-col justify-center">
                  <div className="grid grid-cols-1 gap-5">
                    <div className="form-group">
                      <InputAreaTwo
                        defaultValue="justin@gmail.com"
                        label="Email"
                        name="email"
                        type="email"
                        placeholder="Email"
                        Icon={FiMail}
                      />

                      <Error errorName={state?.errors?.email?.join(' ')} />
                    </div>
                    <div className="form-group">
                      <InputAreaTwo
                        defaultValue="12345678"
                        label="Password"
                        name="password"
                        type="password"
                        placeholder="Password"
                        Icon={FiLock}
                      />

                      {state?.errors?.password && <ErrorTwo errors={state?.errors?.password} />}
                    </div>

                    {/* passing the redirect url for redirect from page after login */}
                    <div className="form-group hidden">
                      <InputAreaTwo
                        defaultValue={redirectUrl || 'user/dashboard'}
                        label="redirectUrl"
                        name="redirectUrl"
                        type="text"
                        placeholder="redirectUrl"
                        // Icon={FiMail}
                        readOnly={true}
                      />
                    </div>

                    <div className="flex items-center justify-between">
                      <div className="flex ms-auto">
                        <Link
                          href={'/auth/forget-password'}
                          type="button"
                          className="text-end text-sm text-heading ps-3 underline hover:no-underline focus:outline-none"
                        >
                          Forgot password?
                        </Link>
                      </div>
                    </div>
                  </div>

                  <SubmitButton title={'Login'} />
                </form>
                <BottomNavigation
                  or={true}
                  route={'/auth/signup'}
                  pageName={'Sign Up'}
                  loginTitle="Login"
                />
              </div>
      </AuthShell>
    </>
  )
}

export default Login
