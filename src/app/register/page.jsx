'use client'

import Link from 'next/link'
import AuthShell from '@components/auth/AuthShell'
import { FiLock, FiMail, FiUser } from 'react-icons/fi'
import { useActionState, useEffect } from 'react'

//internal import
import Error from '@components/form/Error'
import { notifyError, notifySuccess } from '@utils/toast'
import ErrorTwo from '@components/form/ErrorTwo'
import ShowToast from '@components/common/ShowToast'
import SubmitButton from '@components/form/SubmitButton'
import InputAreaTwo from '@components/form/InputAreaTwo'
import BottomNavigation from '@components/login/BottomNavigation'
import { verifyEmailAddress } from '@services/ServerActionServices'

const Register = () => {
  const [state, formAction] = useActionState(verifyEmailAddress, undefined)

  useEffect(() => {
    // console.log("state error 1st", state);
    if (!state) return

    if (state?.error) {
      // console.log("state error", state);
      notifyError(state?.error)
    }

    if (state?.success) {
      // console.log("success:", state.success)
      notifySuccess(state.success)

      // redirect to Login Page
      setTimeout(() => {
        window.location.href = '/auth/login'
      }, 1500)
    }
  }, [state?.error, state?.success])

  return (
    <>
      <AuthShell>
              <div className="mx-auto overflow-hidden">
                <div>
                  <h1 className="text-3xl font-semibold tracking-tight text-white">Signing Up</h1>
                  <p className="mb-8 mt-2 text-sm leading-6 text-gray-400 md:text-base">
                    Create an account with email
                  </p>
                </div>
                <form action={formAction} className="flex flex-col justify-center">
                  <div className="grid grid-cols-1 gap-5">
                    <div className="form-group">
                      <InputAreaTwo
                        label="Name"
                        name="name"
                        type="text"
                        placeholder="Full Name"
                        Icon={FiUser}
                      />

                      <Error errorName={state?.errors?.name?.join(' ')} />
                    </div>

                    <div className="form-group">
                      <InputAreaTwo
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
                        label="Password"
                        name="password"
                        type="password"
                        placeholder="Password"
                        Icon={FiLock}
                      />
                      <InputAreaTwo
                        label="Confirm Password"
                        name="confirmPassword"
                        type="password"
                        placeholder="Confirm Password"
                        Icon={FiLock}
                      />

                      {state?.errors?.confirmPassword && (
                        <Error errorName={state?.errors?.confirmPassword.join(' ')} />
                      )}
                    </div>

                    <div className="flex items-center justify-between">
                      <div className="flex ms-auto">
                        <Link
                          type="button"
                          href={'/forget-password'}
                          className="text-end text-sm text-heading ps-3 underline hover:no-underline focus:outline-none"
                        >
                          Forgot password?
                        </Link>
                      </div>
                    </div>
                    <SubmitButton title={'Register'} />
                  </div>
                </form>
                <BottomNavigation desc route={'/auth/login'} pageName={'Login'} />
              </div>
      </AuthShell>
    </>
  )
}

export default Register
