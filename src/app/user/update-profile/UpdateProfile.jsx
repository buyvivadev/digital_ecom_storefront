'use client'

import React, { useActionState, useEffect, useState } from 'react'
import { useSession } from 'next-auth/react'
import { useRouter } from 'next/navigation'

//internal import
import Error from '@components/form/Error'
import useCustomToast from '@hooks/useCustomToast'
import ErrorTwo from '@components/form/ErrorTwo'
import { getUserSession } from '@lib/auth-client'
import InputAreaTwo from '@components/form/InputAreaTwo'
import { useSetting } from '@context/SettingContext'
import { showingTranslateValue } from '@lib/translate'
import AvatarUploader from '@components/image-uploader/AvatarUploader'
import SubmitButton from '@components/user-dashboard/SubmitButton'
import {
  FieldGrid,
  FormActions,
  FormSection,
  FormSections,
  PageHeader,
} from '@components/user-dashboard/AccountUI'
import { updateCustomer } from '@services/ServerActionServices'

const UpdateProfile = ({ storeCustomizationSetting }) => {
  const [imageUrl, setImageUrl] = useState('')
  const { lang } = useSetting()
  const userInfo = getUserSession()
  const { data: session, update } = useSession()
  const router = useRouter()

  const [state, formAction] = useActionState(updateCustomer.bind(null, userInfo), undefined)
  const defaultImg = imageUrl ? imageUrl : userInfo?.image
  const { formRef } = useCustomToast(state)

  const t = (data) => showingTranslateValue(data, lang)

  const dashboard = storeCustomizationSetting?.dashboard

  useEffect(() => {
    if (state?.user) {
      update({
        ...session,
        user: {
          ...session.user,
          name: state.user.name,
          phone: state.user.phone,
          image: state.user.image,
        },
      })
      formRef?.current?.reset()
      setImageUrl('')
    }
  }, [state?.user])

  useEffect(() => {
    if (state?.success) {
      router.push('/user/my-account')
    }
  }, [state, router])

  const th = lang === 'th'
  const photoLabel = th ? 'รูปโปรไฟล์' : 'Photo'
  const infoLabel = th ? 'ข้อมูลส่วนตัว' : 'Profile'
  const cancelLabel = th ? 'ยกเลิก' : 'Cancel'

  return (
    <div className="max-w-screen-2xl">
      <PageHeader title={t(dashboard?.update_profile)} suppressHydrationWarning />

      <form ref={formRef} action={formAction}>
        <FormSections>
          <FormSection title={photoLabel}>
            <AvatarUploader imageUrl={defaultImg} setImageUrl={setImageUrl} name={userInfo?.name} />
            <ErrorTwo errors={state?.errors?.image} />
            <input type="hidden" name="imageUrl" value={imageUrl || userInfo?.image || ''} />
          </FormSection>

          <FormSection title={infoLabel}>
            <FieldGrid>
              <div>
                <InputAreaTwo
                  label={t(dashboard?.full_name)}
                  name="name"
                  type="text"
                  placeholder={t(dashboard?.full_name)}
                  defaultValue={userInfo?.name || ''}
                />
                <Error errorName={state?.errors?.name?.join(' ')} />
              </div>

              <div>
                <InputAreaTwo
                  label={t(dashboard?.user_phone)}
                  name="phone"
                  type="tel"
                  placeholder={t(dashboard?.user_phone)}
                  defaultValue={userInfo?.phone || ''}
                />
                <ErrorTwo errors={state?.errors?.phone} />
              </div>

              <div>
                <InputAreaTwo
                  readOnly={true}
                  name="email"
                  type="email"
                  defaultValue={userInfo?.email}
                  label={t(dashboard?.user_email)}
                  placeholder={t(dashboard?.user_email)}
                />
                <Error errorName={state?.errors?.email?.join(' ')} />
              </div>
            </FieldGrid>
          </FormSection>
        </FormSections>

        <FormActions backHref="/user/my-account" backLabel={cancelLabel}>
          <SubmitButton title={t(dashboard?.update_button)} />
        </FormActions>
      </form>
    </div>
  )
}

export default UpdateProfile
