'use server'

import {
  loginFormSchema,
  shippingAddressFormSchema,
  signupFormSchema,
  changePasswordFormSchema,
  updateProfileFormSchema,
} from '@lib/form-schema'
import { baseURL, handleResponse } from '@services/CommonService'
import { revalidatePath } from 'next/cache'
import { cookies } from 'next/headers'
import { redirect } from 'next/navigation'

const getHeaders = (userInfo) => {
  return {
    Accept: 'application/json',
    'Content-Type': 'application/json',
    authorization: userInfo ? `Bearer ${userInfo?.token}` : '',
  }
}

const customerSignupPath = process.env.NEXT_PUBLIC_CUSTOMER_SIGNUP_PATH || '/customer/signup'

const loginCustomer = async (currentState, formData) => {
  const validatedFields = loginFormSchema.safeParse({
    email: formData.get('registerEmail'),
    password: formData.get('password'),
  })

  if (!validatedFields.success) {
    return {
      errors: validatedFields.error.flatten().fieldErrors,
    }
  }

  const { email, password } = validatedFields.data

  try {
    const response = await fetch(`${baseURL}/customer/login`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({ email, password }),
    })

    const userInfo = await handleResponse(response)

    const expires = new Date(Date.now() + 24 * 60 * 60 * 1000)

    cookies().set('token', userInfo.token, {
      expires,
      httpOnly: true,
    })

    cookies().set('_userInfo', JSON.stringify(userInfo), {
      expires,
      httpOnly: true,
    })

    revalidatePath('/')

    return {
      success: 'Login Successfully!',
      user: userInfo,
    }
  } catch (error) {
    return { error: error.message }
  }
}

const handleLogin = async (currentState, formData) => {
  const result = await loginCustomer(currentState, formData)

  const redirectUrl = formData.get('redirectUrl')

  if (result.success) {
    redirect(`/${redirectUrl}`)
  }

  return result
}

const verifyEmailAddress = async (currentState, formData) => {
  const name = formData.get('name')
  const email = formData.get('email')
  const password = formData.get('password')
  const confirmPassword = formData.get('confirmPassword')

  const validatedFields = signupFormSchema.safeParse({
    name,
    email,
    password,
  })

  let errors = {}

  if (!validatedFields.success) {
    Object.assign(errors, validatedFields.error.flatten().fieldErrors)
  }

  if (!confirmPassword) {
    errors.confirmPassword = ['Confirm password is required']
  } else if (password !== confirmPassword) {
    errors.confirmPassword = ['Password does not match']
  }

  if (Object.keys(errors).length > 0) {
    return {
      errors,
      values: {
        name,
        email,
      },
    }
  }

  try {
    const response = await fetch(`${baseURL}${customerSignupPath}`, {
      method: 'POST',
      cache: 'no-cache',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({ name, email, password }),
    })

    await handleResponse(response)

    return {
      success: 'Sign up successful! Please verify your email to log in.',
      email,
    }
  } catch (error) {
    return {
      error: error.message || 'Something went wrong',
    }
  }
}

const changePassword = async (userInfo, currentState, formState) => {
  const validatedFields = changePasswordFormSchema.safeParse({
    email: formState.get('email'),
    currentPassword: formState.get('currentPassword'),
    newPassword: formState.get('newPassword'),
  })

  if (!validatedFields.success) {
    return {
      errors: validatedFields.error.flatten().fieldErrors,
    }
  }

  const { email, currentPassword, newPassword } = validatedFields.data

  try {
    const response = await fetch(`${baseURL}/customer/change-password`, {
      method: 'POST',
      cache: 'no-cache',
      headers: getHeaders(userInfo),
      body: JSON.stringify({ email, currentPassword, newPassword }),
    })

    const updatedResponse = await handleResponse(response)

    return {
      success: updatedResponse.message,
    }
  } catch (error) {
    return { error: error.message }
  }
}

const updateCustomer = async (userInfo, currentState, formState) => {
  try {
    const validatedFields = updateProfileFormSchema.safeParse({
      name: formState.get('name'),
      // address: formState.get('address'),
      phone: formState.get('phone'),
      email: formState.get('email'),
      image: formState.get('imageUrl'),
    })

    if (!validatedFields.success) {
      return {
        errors: validatedFields.error.flatten().fieldErrors,
      }
    }

    const response = await fetch(`${baseURL}/customer/${userInfo?.id}`, {
      method: 'PUT',
      cache: 'no-cache',
      headers: getHeaders(userInfo),
      body: JSON.stringify(validatedFields.data),
    })

    const user = await handleResponse(response)

    return {
      success: 'Profile updated successfully!',
      user,
    }
  } catch (error) {
    return { error: error.message }
  }
}

const addShippingAddress = async (userInfo, currentState, formState) => {
  try {
    const validatedFields = shippingAddressFormSchema.safeParse({
      name: formState.get('name'),
      address: formState.get('address'),
      contact: formState.get('contact'),
      country: formState.get('country'),
      city: formState.get('city'),
      area: formState.get('area'),
      zipCode: formState.get('zipCode'),
    })

    if (!validatedFields.success) {
      return {
        errors: validatedFields.error.flatten().fieldErrors,
      }
    }

    const userId = userInfo?._id || userInfo?.id

    if (!userId) {
      return { error: 'User not found' }
    }

    const response = await fetch(`${baseURL}/customer/shipping/address/${userId}`, {
      method: 'POST',
      cache: 'no-cache',
      headers: {
        ...getHeaders(userInfo),
        'Content-Type': 'application/json',
      },
      body: JSON.stringify(validatedFields.data),
    })

    await handleResponse(response)

    revalidatePath('/user/shipping-address')

    return {
      success: 'Shipping address added successfully!',
    }
  } catch (error) {
    return { error: error.message }
  }
}

const updateShippingAddress = async (userInfo, currentState, formState) => {
  try {
    const validatedFields = shippingAddressFormSchema.safeParse({
      name: formState.get('name'),
      address: formState.get('address'),
      contact: formState.get('contact'),
      country: formState.get('country'),
      city: formState.get('city'),
      area: formState.get('area'),
      zipCode: formState.get('zipCode'),
    })

    if (!validatedFields.success) {
      return {
        errors: validatedFields.error.flatten().fieldErrors,
      }
    }

    const userId = formState.get('userId')

    const response = await fetch(`${baseURL}/customer/shipping/address/${userId}`, {
      method: 'PUT',
      cache: 'no-cache',
      headers: {
        ...getHeaders(userInfo),
        'Content-Type': 'application/json',
      },
      body: JSON.stringify(validatedFields.data),
    })

    await handleResponse(response)

    revalidatePath('/user/my-account')
    revalidatePath('/user/shipping-address')

    return {
      success: 'Shipping address updated successfully!',
    }
  } catch (error) {
    return {
      error: error.message,
    }
  }
}

export {
  loginCustomer,
  handleLogin,
  verifyEmailAddress,
  changePassword,
  updateCustomer,
  addShippingAddress,
  updateShippingAddress,
}
