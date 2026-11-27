import React from 'react'

// Sign-in pages: just the form, one centred column, no card (the moon-and-rabbit artwork is switched off).
const AuthShell = ({ children }) => {
  return (
    <div className="mx-auto max-w-screen-2xl px-4 py-10 sm:px-10 lg:py-16">
      <div className="grid items-center">
        {/* artwork panel switched off (kept here in case it comes back):
                <div className="hidden lg:block">
          <svg
            viewBox="0 0 120 100"
            role="img"
            aria-label="Moon and rabbit"
            className="w-full overflow-hidden rounded-2xl border border-white/10"
          >
            <rect width="120" height="100" fill="#070b14" />
            <rect y="40" width="120" height="60" fill="#0a1a1c" opacity="0.7" />
            <circle cx="60" cy="42" r="28" fill="#e9e6d8" />
            <circle cx="52" cy="36" r="4" fill="#d6d2bf" opacity="0.7" />
            <circle cx="68" cy="50" r="5.5" fill="#d6d2bf" opacity="0.55" />
            <circle cx="64" cy="30" r="2.4" fill="#d6d2bf" opacity="0.6" />
            <circle cx="14" cy="14" r="0.9" fill="#fff" />
            <circle cx="30" cy="26" r="0.6" fill="#cbd2e0" />
            <circle cx="100" cy="18" r="1" fill="#fff" />
            <circle cx="108" cy="40" r="0.6" fill="#cbd2e0" />
            <circle cx="10" cy="48" r="0.7" fill="#cbd2e0" />
            <circle cx="92" cy="8" r="0.6" fill="#cbd2e0" />
            <path d="M0 84 Q28 74 58 80 T120 78 V100 H0Z" fill="#0e3b38" />
            <path d="M0 90 Q34 80 64 85 T120 84 V100 H0Z" fill="#12544F" />
            <g fill="#04080c">
              <ellipse cx="60" cy="76" rx="8" ry="6.4" />
              <circle cx="60" cy="67" r="4.6" />
              <ellipse cx="57.8" cy="57.5" rx="1.7" ry="5.6" transform="rotate(-9 57.8 57.5)" />
              <ellipse cx="62.4" cy="57.5" rx="1.7" ry="5.6" transform="rotate(9 62.4 57.5)" />
              <circle cx="68.4" cy="78" r="2" />
            </g>
          </svg>
        </div>

        */}

        {/* form side */}
        {/* same input boxes as the account pages: 48px tall, softer corners, subtle fill, green focus ring */}
        <div className="mx-auto w-full max-w-md lg:max-w-lg [&_input]:h-12 [&_input]:rounded-xl [&_input]:bg-white/[0.04]! [&_input]:text-base [&_input]:duration-200 sm:[&_input]:text-sm [&_input:focus-visible]:ring-2 [&_input:focus-visible]:border-[#8BBB92]">
          {children}
        </div>
      </div>
    </div>
  )
}

export default AuthShell
