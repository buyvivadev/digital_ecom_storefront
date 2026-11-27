import Link from 'next/link'
import { useSetting } from '@context/SettingContext'

const BottomNavigation = ({ or, route, desc, pageName, loginTitle }) => {
  const { lang } = useSetting()

  const text = {
    en: {
      haveAccount: 'Already have an account?',
      noAccount: "Don't have an account?",
    },
    th: {
      haveAccount: 'มีบัญชีอยู่แล้ว?',
      noAccount: 'ยังไม่มีบัญชี?',
    },
  }[lang] || {
    haveAccount: 'Already have an account?',
    noAccount: "Don't have an account?",
  }

  return (
    <>
      <div className="mt-6 border-t border-white/10 pt-6 text-sm">
        <div className="text-gray-400">
          {desc ? text.haveAccount : text.noAccount}
          <Link href={route} className="ml-2 font-semibold text-[#8BBB92] underline-offset-4 hover:underline">
            <span className="capitalize">{pageName}</span>
          </Link>
        </div>
      </div>
    </>
  )
}

export default BottomNavigation
