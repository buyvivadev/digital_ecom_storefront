'use client'

import { useActionState } from 'react'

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
import { addShippingAddress } from '@services/ServerActionServices'
import { useSetting } from '@context/SettingContext'

const AddShippingAddress = () => {
  const userInfo = getUserSession()

  const { lang } = useSetting()

  const [state, formAction] = useActionState(addShippingAddress.bind(null, userInfo), undefined)

  // Same free-text fields as the checkout page: area = ตำบล, city = อำเภอ, country = จังหวัด
  const addressText =
    lang === 'th'
      ? {
          title: 'เพิ่มที่อยู่จัดส่ง',
          fullName: 'ชื่อ-นามสกุล',
          fullNamePlaceholder: 'กรอกชื่อ-นามสกุล',
          address: 'ที่อยู่จัดส่ง',
          addressPlaceholder: 'บ้านเลขที่ ถนน ซอย',
          contact: 'เบอร์โทรศัพท์',
          contactPlaceholder: 'เบอร์โทรศัพท์',
          area: 'ตำบล/แขวง',
          city: 'อำเภอ/เขต',
          country: 'จังหวัด',
          zipCode: 'รหัสไปรษณีย์',
          zipPlaceholder: 'กรอกรหัสไปรษณีย์',
          submit: 'บันทึกที่อยู่จัดส่ง',
          sectionTitle: 'ที่อยู่จัดส่ง',
          cancel: 'ยกเลิก',
        }
      : {
          title: 'Add Shipping Address',
          fullName: 'Full Name',
          fullNamePlaceholder: 'Input your full name',
          address: 'Full Address',
          addressPlaceholder: 'Input your full address',
          contact: 'Contact',
          contactPlaceholder: 'Phone/Mobile',
          area: 'Sub-district',
          city: 'District',
          country: 'Province',
          zipCode: 'Zip Code',
          zipPlaceholder: 'Enter zip code',
          submit: 'Add Shipping Address',
          sectionTitle: 'Shipping address',
          cancel: 'Cancel',
        }

  const { formRef } = useCustomToast(state)

  return (
    <div className="max-w-screen-2xl">
      <PageHeader title={addressText.title} />

      <form ref={formRef} action={formAction}>
        <FormSections>
          <FormSection title={addressText.sectionTitle}>
            <FieldGrid>
                      <div>
                        <InputAreaTwo
                          label={addressText.fullName}
                          name="name"
                          autocomplete="name"
                          type="text"
                          placeholder={addressText.fullNamePlaceholder}
                        />
                        <Error errorName={state?.errors?.name?.join(' ')} />
                      </div>

                      <div>
                        <InputAreaTwo
                          label={addressText.address}
                          name="address"
                          autocomplete="street-address"
                          type="text"
                          placeholder={addressText.addressPlaceholder}
                        />
                        <Error errorName={state?.errors?.address?.join(' ')} />
                      </div>

                      <div>
                        <InputAreaTwo
                          label={addressText.contact}
                          name="contact"
                          autocomplete="tel"
                          type="tel"
                          placeholder={addressText.contactPlaceholder}
                        />
                        <ErrorTwo errors={state?.errors?.contact} />
                      </div>

                      {/* AREA (ตำบล) */}
                      <div>
                        <InputAreaTwo
                          label={addressText.area}
                          name="area"
                          autocomplete="address-level3"
                          type="text"
                          placeholder={addressText.area}
                        />
                        <Error errorName={state?.errors?.area?.join(' ')} />
                      </div>

                      {/* CITY (อำเภอ) */}
                      <div>
                        <InputAreaTwo
                          label={addressText.city}
                          name="city"
                          autocomplete="address-level2"
                          type="text"
                          placeholder={addressText.city}
                        />
                        <Error errorName={state?.errors?.city?.join(' ')} />
                      </div>

                      {/* COUNTRY (จังหวัด) */}
                      <div>
                        <InputAreaTwo
                          label={addressText.country}
                          name="country"
                          autocomplete="address-level1"
                          type="text"
                          placeholder={addressText.country}
                        />
                        <Error errorName={state?.errors?.country?.join(' ')} />
                      </div>

                      {/* zipcode */}
                      <div>
                        <InputAreaTwo
                          label={addressText.zipCode}
                          name="zipCode"
                          autocomplete="postal-code"
                          type="text"
                          placeholder={addressText.zipPlaceholder}
                        />
                        <Error errorName={state?.errors?.zipCode?.join(' ')} />
                      </div>
            </FieldGrid>
          </FormSection>
        </FormSections>

        {/* USER ID */}
        <div className="hidden">
          <input name="userId" value={userInfo?._id || ''} readOnly />
        </div>

        <FormActions backHref="/user/my-account" backLabel={addressText.cancel}>
          <SubmitButton title={addressText.submit} />
        </FormActions>
      </form>
    </div>
  )
}

export default AddShippingAddress
