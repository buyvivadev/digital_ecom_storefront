import React, { useState } from 'react'
import { useRouter } from 'next/navigation'

import ReviewModal from '@components/modal/ReviewModal'
import Pagination from '@components/pagination/Pagination'
import ImageWithFallback from '@components/common/ImageWithFallBack'
import { useSetting } from '@context/SettingContext'

const NeedToReview = ({ reviews, error }) => {
  const router = useRouter()
  const { lang } = useSetting()
  const [selectedProduct, setSelectedProduct] = useState(null)
  const [isOpen, setIsOpen] = useState(false)

  const text = {
    en: { noProducts: 'You have no products left to review.', writeReview: 'Write Review' },
    th: { noProducts: 'ไม่มีสินค้าที่ต้องรีวิวแล้ว', writeReview: 'เขียนรีวิว' },
  }[lang] || { noProducts: 'You have no products left to review.', writeReview: 'Write Review' }

  const openModal = (product) => {
    setSelectedProduct(product)
    setIsOpen(true)
  }

  const closeModal = () => {
    setIsOpen(false)
    setSelectedProduct(null)
  }

  const handleChangePage = (page) => {
    router.push(`?page=${page}`)
  }

  return (
    <div>
      {error ? (
        <h2 className="text-xl text-center my-10 mx-auto w-11/12 text-red-400">{error}</h2>
      ) : reviews?.notReviewed?.length === 0 ? (
        <p className="text-rose-500 flex justify-center items-center">{text.noProducts}</p>
      ) : (
        <div>
          <div className="grid grid-cols-1 sm:grid-cols-3 md:grid-cols-4 gap-3">
            {reviews?.notReviewed?.map((item, index) => (
              <div
                key={index + 1}
                className="flex items-center gap-2 bg-white shadow-xs rounded-lg"
              >
                <ImageWithFallback width="80" height="80" alt="product" src={item?.image} />
                <div className="block py-3 w-auto">
                  <h3 className="font-medium text-sm mb-2 line-clamp-1 text-gray-700">
                    {item?.title}
                  </h3>
                  <button
                    onClick={() => openModal(item)}
                    className="flex-1 min-w-min px-2 py-1 text-xs font-semibold bg-[#2A835F] text-white rounded-xl hover:bg-[#238058]"
                  >
                    {text.writeReview}
                  </button>
                </div>
              </div>
            ))}
          </div>
          {reviews?.totalNotReviewed > 16 && (
            <Pagination
              resultsPerPage={16}
              onChange={handleChangePage}
              label="Product Page Navigation"
              totalResults={reviews?.totalNotReviewed}
            />
          )}
        </div>
      )}

      {selectedProduct && (
        <ReviewModal
          isOpen={isOpen}
          onClose={closeModal}
          product={selectedProduct}
          title={selectedProduct?.title}
        />
      )}
    </div>
  )
}

export default NeedToReview
