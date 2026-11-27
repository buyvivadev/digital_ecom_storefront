import { useFormStatus } from "react-dom";

import { Button } from "@components/ui/button";

// The submit button of every sign-in form (login, register, forgot / reset password).
// Same look and same loading state as the login button: green, 48px, spinning icon + "กำลังโหลด...".
export const AUTH_BUTTON_CLASS =
  "h-12 w-full px-7 text-sm font-semibold bg-[#2A835F] hover:bg-[#238058] dark:bg-[#2A835F] dark:hover:bg-[#238058]";

const SubmitButton = ({ title, loading = false }) => {
  const { pending } = useFormStatus();

  return (
    <Button
      type="submit"
      variant="create"
      isLoading={pending || loading}
      className={AUTH_BUTTON_CLASS}
    >
      {title}
    </Button>
  );
};

export default SubmitButton;
