import React, { useEffect, useState } from 'react'
import axios from 'axios'
import { useDropzone } from 'react-dropzone'
import { FiUploadCloud } from 'react-icons/fi'
import { notifyError } from '@utils/toast'
import { useSetting } from '@context/SettingContext'

const Uploader = ({ setImageUrl, imageUrl, multiple }) => {
  const [files, setFiles] = useState([])
  const { lang } = useSetting()
  const uploadUrl = process.env.NEXT_PUBLIC_CLOUDINARY_URL
  const upload_Preset = process.env.NEXT_PUBLIC_CLOUDINARY_UPLOAD_PRESET

  const text = {
    en: {
      drag: 'Drag your image here',
      accept: '(Only *.jpeg and *.png images will be accepted)',
      maxImage: 'Maximum 4 Image Can be Upload!',
    },
    th: {
      drag: 'ลากรูปภาพมาวางที่นี่',
      accept: '(รับเฉพาะไฟล์ *.jpeg และ *.png เท่านั้น)',
      maxImage: 'อัปโหลดได้สูงสุด 4 รูป!',
    },
  }[lang] || {
    drag: 'Drag your image here',
    accept: '(Only *.jpeg and *.png images will be accepted)',
    maxImage: 'Maximum 4 Image Can be Upload!',
  }

  const { getRootProps, getInputProps } = useDropzone({
    accept: {
      'image/jpeg': ['.jpeg'],
      'image/png': ['.png'],
      'image/webp': ['.webp'],
    },
    multiple: multiple || false,
    maxSize: 1000000,
    onDrop: (acceptedFiles) => {
      setFiles(
        acceptedFiles.map((file) =>
          Object.assign(file, {
            preview: URL.createObjectURL(file),
          }),
        ),
      )
    },
  })

  const thumbs = files.map((file) => (
    <div key={file.name}>
      <img
        className="inline-flex border-2 border-gray-100 w-24 h-24 object-cover rounded-md"
        src={file.preview}
        alt={file.name}
      />
    </div>
  ))

  useEffect(() => {
    const uploadURL = uploadUrl
    const uploadPreset = upload_Preset
    if (files) {
      if (multiple && imageUrl?.length + files?.length > 4) {
        return notifyError(text.maxImage)
      }
      files.forEach((file) => {
        const formData = new FormData()
        formData.append('file', file)
        formData.append('upload_preset', uploadPreset)
        axios({
          url: uploadURL,
          method: 'POST',
          headers: { 'Content-Type': 'application/x-www-form-urlencoded' },
          data: formData,
        })
          .then((res) => {
            if (multiple) {
              setImageUrl((imgUrl) => [...imgUrl, res.data.secure_url])
            } else {
              setImageUrl(res.data.secure_url)
            }
          })
          .catch((err) => console.log(err))
      })
    }
  }, [files])

  useEffect(
    () => () => {
      files.forEach((file) => URL.revokeObjectURL(file.preview))
    },
    [files],
  )

  return (
    <div className="w-full text-center">
      <div
        className="px-6 pt-5 pb-6 border-2 border-gray-300 border-dashed rounded-md cursor-pointer hover:border-emerald-400 transition-colors"
        {...getRootProps()}
      >
        <input {...getInputProps()} />
        <span className="mx-auto flex justify-center">
          <FiUploadCloud className="text-3xl text-[#8BBB92]" />
        </span>
        <p className="text-sm mt-2">{text.drag}</p>
        <em className="text-xs text-gray-400">{text.accept}</em>
      </div>
      <aside className="flex flex-row flex-wrap gap-2 mt-4">
        {multiple && imageUrl ? (
          imageUrl?.map((img, index) => (
            <img
              key={index + 1}
              className="border rounded-md border-gray-100 w-24 h-24 object-cover p-1"
              src={img}
              alt="product"
            />
          ))
        ) : imageUrl ? (
          <img
            className="border rounded-md border-gray-100 w-24 h-24 object-cover p-1"
            src={imageUrl}
            alt="product"
          />
        ) : (
          thumbs
        )}
      </aside>
    </div>
  )
}

export default Uploader
