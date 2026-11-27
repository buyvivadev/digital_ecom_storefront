'use client'

import { useActionState, useEffect } from 'react'
import { useRouter } from 'next/navigation'

// internal imports
import Error from '@components/form/Error'
import ErrorTwo from '@components/form/ErrorTwo'
import { getUserSession } from '@lib/auth-client'
import useCustomToast from '@hooks/useCustomToast'
import InputAreaTwo from '@components/form/InputAreaTwo'
import SubmitButton from '@components/user-dashboard/SubmitButton'
import {
  FieldGrid,
  FormActions,
  FormSection,
  FormSections,
  PageHeader,
} from '@components/user-dashboard/AccountUI'
import { updateShippingAddress } from '@services/ServerActionServices'
import { useSetting } from '@context/SettingContext'

const UpdateShippingAddress = ({ shippingAddress }) => {
  const userInfo = getUserSession()
  const router = useRouter()
  const { lang } = useSetting()

  const text = {
    en: {
      title: 'Update Shipping Address',
      fullName: 'Full Name',
      fullNamePlaceholder: 'Input your full name',
      address: 'Full Address',
      addressPlaceholder: 'Input your full address',
      contact: 'Contact',
      contactPlaceholder: 'Phone/Mobile',
      country: 'Province',
      city: 'District',
      area: 'Sub-district',
      zipCode: 'Zip Code',
      zipPlaceholder: 'Enter zip code',
      submit: 'Update Shipping Address',
      sectionTitle: 'Shipping address',
      cancel: 'Cancel',
    },
    th: {
      title: 'แก้ไขที่อยู่จัดส่ง',
      fullName: 'ชื่อ-นามสกุล',
      fullNamePlaceholder: 'กรอกชื่อ-นามสกุล',
      address: 'ที่อยู่จัดส่ง',
      addressPlaceholder: 'กรอกที่อยู่จัดส่ง',
      contact: 'เบอร์โทรศัพท์',
      contactPlaceholder: 'เบอร์โทรศัพท์',
      country: 'จังหวัด',
      city: 'อำเภอ/เขต',
      area: 'ตำบล/แขวง',
      zipCode: 'รหัสไปรษณีย์',
      zipPlaceholder: 'กรอกรหัสไปรษณีย์',
      submit: 'บันทึกที่อยู่จัดส่ง',
      sectionTitle: 'ที่อยู่จัดส่ง',
      cancel: 'ยกเลิก',
    },
  }[lang] || {
    title: 'Update Shipping Address',
    fullName: 'Full Name',
    fullNamePlaceholder: 'Input your full name',
    address: 'Full Address',
    addressPlaceholder: 'Input your full address',
    contact: 'Contact',
    contactPlaceholder: 'Phone/Mobile',
    country: 'Province',
    city: 'District',
    area: 'Sub-district',
    zipCode: 'Zip Code',
    zipPlaceholder: 'Enter zip code',
    submit: 'Update Shipping Address',
    sectionTitle: 'Shipping address',
    cancel: 'Cancel',
  }

  const [state, formAction] = useActionState(updateShippingAddress.bind(null, userInfo), undefined)
  const { formRef } = useCustomToast(state)

  useEffect(() => {
    if (state?.success) router.push('/user/my-account')
  }, [state, router])

  return (
    <div className="max-w-screen-2xl">
      <PageHeader title={text.title} />

      <form ref={formRef} action={formAction}>
        <FormSections>
          <FormSection title={text.sectionTitle}>
            <FieldGrid>
              <div>
                <InputAreaTwo
                  label={text.fullName}
                  name="name"
                  autocomplete="name"
                  type="text"
                  defaultValue={shippingAddress?.name}
                  placeholder={text.fullNamePlaceholder}
                />
                <Error errorName={state?.errors?.name?.join(' ')} />
              </div>
              <div>
                <InputAreaTwo
                  label={text.address}
                  name="address"
                  autocomplete="street-address"
                  type="text"
                  defaultValue={shippingAddress?.address}
                  placeholder={text.addressPlaceholder}
                />
                <Error errorName={state?.errors?.address?.join(' ')} />
              </div>
              <div>
                <InputAreaTwo
                  label={text.contact}
                  name="contact"
                  autocomplete="tel"
                  type="tel"
                  defaultValue={shippingAddress?.contact}
                  placeholder={text.contactPlaceholder}
                />
                <ErrorTwo errors={state?.errors?.contact} />
              </div>
              {/* Same free-text fields as the checkout page: area = ตำบล, city = อำเภอ, country = จังหวัด */}
              <div>
                <InputAreaTwo
                  name="area"
                  autocomplete="address-level3"
                  label={text.area}
                  type="text"
                  defaultValue={shippingAddress?.area}
                  placeholder={text.area}
                />
                <Error errorName={state?.errors?.area?.join(' ')} />
              </div>
              <div>
                <InputAreaTwo
                  name="city"
                  autocomplete="address-level2"
                  label={text.city}
                  type="text"
                  defaultValue={shippingAddress?.city}
                  placeholder={text.city}
                />
                <Error errorName={state?.errors?.city?.join(' ')} />
              </div>
              <div>
                <InputAreaTwo
                  name="country"
                  autocomplete="address-level1"
                  label={text.country}
                  type="text"
                  defaultValue={shippingAddress?.country}
                  placeholder={text.country}
                />
                <Error errorName={state?.errors?.country?.join(' ')} />
              </div>
              <div>
                <InputAreaTwo
                  name="zipCode"
                  autocomplete="postal-code"
                  label={text.zipCode}
                  type="text"
                  defaultValue={shippingAddress?.zipCode}
                  placeholder={text.zipPlaceholder}
                />
                <Error errorName={state?.errors?.zipCode?.join(' ')} />
              </div>
            </FieldGrid>
          </FormSection>
        </FormSections>

        <input type="hidden" name="userId" value={userInfo?.id || ''} />

        <FormActions backHref="/user/my-account" backLabel={text.cancel}>
          <SubmitButton title={text.submit} />
        </FormActions>
      </form>
    </div>
  )
}

export default UpdateShippingAddress
