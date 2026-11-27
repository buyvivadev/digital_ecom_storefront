'use client'

import React, { useEffect, useRef, useState } from 'react'
import axios from 'axios'

import { notifyError } from '@utils/toast'
import { useSetting } from '@context/SettingContext'

// Profile photo picker: round avatar + "change photo" button (replaces the big dashed drop box).
// Uploads to Cloudinary the same way as Uploader and hands the https url to setImageUrl.
const MAX_BYTES = 1000000

const AvatarUploader = ({ imageUrl, setImageUrl, name }) => {
  const { lang } = useSetting()
  const th = lang !== 'en'
  const inputRef = useRef(null)
  const [preview, setPreview] = useState('')
  const [uploading, setUploading] = useState(false)

  const t = th
    ? {
        change: 'เปลี่ยนรูป',
        uploading: 'กำลังอัปโหลด...',
        hint: 'ไฟล์ JPG, PNG หรือ WebP ขนาดไม่เกิน 1 MB',
        tooBig: 'ไฟล์ใหญ่เกิน 1 MB',
        badType: 'รับเฉพาะไฟล์ JPG, PNG หรือ WebP',
        failed: 'อัปโหลดรูปไม่สำเร็จ ลองใหม่อีกครั้ง',
      }
    : {
        change: 'Change photo',
        uploading: 'Uploading...',
        hint: 'JPG, PNG or WebP, up to 1 MB',
        tooBig: 'File is larger than 1 MB',
        badType: 'Only JPG, PNG or WebP files',
        failed: 'Upload failed, please try again',
      }

  useEffect(() => () => preview && URL.revokeObjectURL(preview), [preview])

  const onPick = async (e) => {
    const file = e.target.files?.[0]
    e.target.value = ''
    if (!file) return
    if (!['image/jpeg', 'image/png', 'image/webp'].includes(file.type)) return notifyError(t.badType)
    if (file.size > MAX_BYTES) return notifyError(t.tooBig)

    setPreview(URL.createObjectURL(file))
    setUploading(true)
    try {
      const formData = new FormData()
      formData.append('file', file)
      formData.append('upload_preset', process.env.NEXT_PUBLIC_CLOUDINARY_UPLOAD_PRESET)
      const res = await axios.post(process.env.NEXT_PUBLIC_CLOUDINARY_URL, formData)
      setImageUrl(res.data.secure_url)
    } catch (err) {
      setPreview('')
      notifyError(t.failed)
    } finally {
      setUploading(false)
    }
  }

  const shown = preview || imageUrl

  return (
    <div className="flex flex-wrap items-center gap-6">
      {shown ? (
        <img src={shown} alt="" className="h-24 w-24 shrink-0 rounded-full object-cover ring-1 ring-white/15" />
      ) : (
        <span className="flex h-24 w-24 shrink-0 items-center justify-center rounded-full bg-[#2A835F] text-3xl font-semibold text-white">
          {String(name || '?').charAt(0).toUpperCase()}
        </span>
      )}

      <div>
        <div className="flex flex-wrap items-center gap-3">
          <button
            type="button"
            disabled={uploading}
            onClick={() => inputRef.current?.click()}
            className="inline-flex h-11 items-center justify-center rounded-xl border border-white/15 px-5 text-sm font-medium text-gray-200 transition-[border-color,color,transform] duration-200 hover:border-[#8BBB92]/60 hover:text-white active:translate-y-px disabled:opacity-50"
          >
            {uploading ? t.uploading : t.change}
          </button>
        </div>
        <p className="mt-3 text-xs text-gray-400">{t.hint}</p>
        <input ref={inputRef} type="file" accept="image/jpeg,image/png,image/webp" className="hidden" onChange={onPick} />
      </div>
    </div>
  )
}

export default AvatarUploader
