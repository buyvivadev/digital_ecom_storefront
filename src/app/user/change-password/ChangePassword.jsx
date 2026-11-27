"use client";
import { useActionState } from "react";

//internal import

import Error from "@components/form/Error";
import { getUserSession } from "@lib/auth-client";
import ErrorTwo from "@components/form/ErrorTwo";
import useCustomToast from "@hooks/useCustomToast";
import useUtilsFunction from "@hooks/useUtilsFunction";
import InputAreaTwo from "@components/form/InputAreaTwo";
import SubmitButton from "@components/user-dashboard/SubmitButton";
import { changePassword } from "@services/ServerActionServices";
import { useSetting } from "@context/SettingContext";
import {
  FormActions,
  FormSection,
  FormSections,
  PageHeader,
} from "@components/user-dashboard/AccountUI";

const initialState = {
  error: null,
  success: null,
};

const ChangePassword = ({ storeCustomizationSetting }) => {
  const userInfo = getUserSession();
  const { lang } = useSetting();
  const { showingTranslateValue } = useUtilsFunction();
  const dashboard = storeCustomizationSetting?.dashboard;

  const [state, formAction] = useActionState(
    changePassword.bind(null, userInfo),
    initialState
  );

  const { formRef } = useCustomToast(state);

  const th = lang === "th";
  const sectionLabel = th ? "รหัสผ่าน" : "Password";
  const cancelLabel = th ? "ยกเลิก" : "Cancel";

  return (
    <div className="max-w-screen-2xl">
      <PageHeader title={showingTranslateValue(dashboard?.change_password)} />

      <form ref={formRef} action={formAction}>
        <FormSections>
          <FormSection title={sectionLabel}>
            <div className="max-w-xl space-y-6">
              <div>
                <InputAreaTwo
                  label={showingTranslateValue(dashboard?.user_email)}
                  defaultValue={userInfo?.email}
                  name="email"
                  type="email"
                  placeholder={showingTranslateValue(dashboard?.user_email)}
                  readOnly={true}
                />
                <Error errorName={state?.errors?.email?.join(" ")} />
              </div>
              <div>
                <InputAreaTwo
                  label={showingTranslateValue(dashboard?.current_password)}
                  name="currentPassword"
                  type="password"
                  autocomplete="new-password"
                  placeholder={showingTranslateValue(dashboard?.current_password)}
                />
                <Error errorName={state?.errors?.currentPassword?.join(" ")} />
              </div>
              <div>
                <InputAreaTwo
                  label={showingTranslateValue(dashboard?.new_password)}
                  name="newPassword"
                  type="password"
                  autocomplete="new-password"
                  placeholder={showingTranslateValue(dashboard?.new_password)}
                />
                <ErrorTwo errors={state?.errors?.newPassword} />
              </div>
            </div>
          </FormSection>
        </FormSections>

        <FormActions backHref="/user/my-account" backLabel={cancelLabel}>
          <SubmitButton title={showingTranslateValue(dashboard?.change_password)} />
        </FormActions>
      </form>
    </div>
  );
};

export default ChangePassword;
