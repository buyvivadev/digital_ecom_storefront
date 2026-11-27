import { useFormStatus } from "react-dom";

const SubmitButton = ({ title }) => {
  const { pending } = useFormStatus();

  return (
    <button
      disabled={pending}
      type="submit"
      className="inline-flex h-12 items-center justify-center rounded-xl bg-[#2A835F] px-7 text-sm font-semibold text-white transition-[background-color,transform] duration-200 ease-[cubic-bezier(0.22,1,0.36,1)] hover:bg-[#238058] active:translate-y-px focus:outline-none focus-visible:ring-2 focus-visible:ring-[#8BBB92] focus-visible:ring-offset-2 focus-visible:ring-offset-[#07070d] disabled:pointer-events-none disabled:opacity-60"
    >
      {pending ? "กำลังดำเนินการ..." : title}
    </button>
  );
};

export default SubmitButton;
