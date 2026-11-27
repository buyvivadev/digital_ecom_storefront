import { z } from 'zod'

// "<" and ">" are never needed in names/addresses and are how <script>/HTML gets injected
const NO_HTML = /^[^<>]*$/
const noHtmlMessage = { message: 'ห้ามใช้เครื่องหมาย < หรือ > (< and > are not allowed)' }

const asciiEmailSchema = z
  .string()
  .trim()
  .toLowerCase()
  .email({ message: 'Please enter a valid email.' })
  .regex(/^[a-z0-9._%+-]+@[a-z0-9.-]+\.[a-z]{2,}$/i, {
    message: 'Email must use English letters and numbers only.',
  })

const signupFormSchema = z
  .object({
    name: z.string().min(2).trim(),
    email: asciiEmailSchema,
    password: z.string().trim(),
  })
  .superRefine((data, ctx) => {
    const password = data.password

    const hasLetter = /[a-zA-Z]/.test(password)
    const hasNumber = /[0-9]/.test(password)

    // const hasSymbol = /[^a-zA-Z0-9]/.test(password)

    if (password.length < 8) {
      ctx.addIssue({
        path: ['password'],
        code: 'custom',
        message: 'Password must be at least 8 characters long.',
      })
    }

    if (!hasLetter || !hasNumber) {
      ctx.addIssue({
        path: ['password'],
        code: 'custom',
        message: 'Password must include both letters and numbers.',
      })
    }
  })

const loginFormSchema = z.object({
  email: asciiEmailSchema,
  password: z.string().min(8).regex(/[0-9]/).trim(),
})

const updateProfileFormSchema = z.object({
  name: z.string().min(2).trim().regex(NO_HTML, noHtmlMessage),
  // address: z.string().min(6).trim(),
  phone: z.string().min(10).max(15).regex(/^\d+$/).trim(),
  email: asciiEmailSchema,
  // Photo is optional: an account without a profile picture sends '' and must still be able to save.
  image: z.union([
    z.literal(''),
    z
      .string()
      .url()
      .refine((url) => {
        return (
          /\.(jpeg|jpg|gif|png|webp|bmp)$/i.test(url) ||
          /lh3\.googleusercontent\.com/.test(url) ||
          /fbcdn\.net/.test(url) ||
          /avatars\.githubusercontent\.com/.test(url)
        )
      }),
  ]),
})

const changePasswordFormSchema = z.object({
  email: asciiEmailSchema,
  currentPassword: z.string().min(8).trim(),
  newPassword: z
    .string()
    .min(8)
    .regex(/[a-zA-Z]/)
    .regex(/[0-9]/)
    .regex(/[^a-zA-Z0-9]/)
    .trim(),
})

const shippingAddressFormSchema = z.object({
  name: z.string().min(3).trim().regex(NO_HTML, noHtmlMessage),
  // any length: short or long addresses are both fine (1000 chars is only a sanity cap)
  address: z.string().trim().min(1).max(1000).regex(NO_HTML, noHtmlMessage),
  contact: z.string().min(8).max(15).regex(/^\d+$/).trim(),
  country: z.string().min(2).trim().regex(NO_HTML, noHtmlMessage),
  city: z.string().min(2).trim().regex(NO_HTML, noHtmlMessage),
  area: z.string().min(2).trim().regex(NO_HTML, noHtmlMessage),
  zipCode: z.string().min(4).max(10).trim().regex(NO_HTML, noHtmlMessage),
})

const checkoutFormSchema = z.object({
  firstName: z.string().min(2).trim(),
  lastName: z.string().min(2).trim(),
  email: asciiEmailSchema,
  contact: z.string().min(10).max(15).regex(/^\d+$/).trim(),
  address: z.string().min(5).trim(),
  city: z.string().min(2).trim(),
  country: z.string().min(2).trim(),
  zipCode: z.string().min(5).max(10).regex(/^\d+$/).trim(),
  paymentMethod: z.enum(['Cash', 'Card']),
  shippingOption: z.enum(['Cash', 'Card']),
})

export {
  signupFormSchema,
  loginFormSchema,
  updateProfileFormSchema,
  changePasswordFormSchema,
  checkoutFormSchema,
  shippingAddressFormSchema,
}
