import React from 'react'
import { FiEye, FiEyeOff } from 'react-icons/fi'

// hold-to-reveal: the password is only visible while the pointer is pressed on the button
const PasswordEyeButton = ({ visible, setVisible }) => {
  const show = () => setVisible(true)
  const hide = () => setVisible(false)

  return (
    <button
      type="button"
      aria-label="Hold to show password"
      onPointerDown={show}
      onPointerUp={hide}
      onPointerLeave={hide}
      onPointerCancel={hide}
      onBlur={hide}
      onContextMenu={(e) => e.preventDefault()}
      onMouseDown={(e) => e.preventDefault()}
      className="absolute inset-y-0 right-0 pr-3 flex items-center text-gray-500 hover:text-gray-900 select-none touch-none"
    >
      {visible ? <FiEye /> : <FiEyeOff />}
    </button>
  )
}

export default PasswordEyeButton
