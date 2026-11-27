import React, { useState } from 'react'
import ReviewModal from '@components/modal/ReviewModal'
import Rating from '@components/common/Rating'
import ImageWithFallback from '@components/common/ImageWithFallBack'
import Pagination from '@components/pagination/Pagination'
import { useRouter } from 'next/navigation'
import { useSetting } from '@context/SettingContext'

const Reviewed = ({ reviews, error }) => {
  const router = useRouter()
  const { lang } = useSetting()
  const [selectedProduct, setSelectedProduct] = useState(null)
  const [isOpen, setIsOpen] = useState(false)

  const text = {
    en: { noReviews: "You haven't reviewed any products yet.", editReview: 'Edit Review' },
    th: { noReviews: 'คุณยังไม่ได้รีวิวสินค้าใดเลย', editReview: 'แก้ไขรีวิว' },
  }[lang] || { noReviews: "You haven't reviewed any products yet.", editReview: 'Edit Review' }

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
      ) : reviews?.reviewed?.length === 0 ? (
        <p className="text-rose-500 text-center">{text.noReviews}</p>
      ) : (
        <div>
          <div className="grid grid-cols-1 sm:grid-cols-3 md:grid-cols-4 gap-3">
            {reviews?.reviewed?.map((item, index) => (
              <div
                key={index + 1}
                className="p-3 gap-1 bg-white shadow-xs rounded-lg flex flex-col items-center"
              >
                <ImageWithFallback width="80" height="80" alt="product" src={item?.image} />
                <h3 className="font-medium text-sm text-center text-gray-800 mb-0 line-clamp-1">
                  {item?.title}
                </h3>
                <div className="mb-0">
                  <Rating size="xs" showReviews={false} rating={item?.review?.rating || 0} />
                </div>
                <button
                  onClick={() => openModal(item)}
                  className="mt-auto px-4 py-1 text-sm font-medium text-[#8BBB92] rounded hover:text-[#8BBB92] w-full"
                >
                  {text.editReview}
                </button>
              </div>
            ))}
          </div>
          {reviews?.totalReviewed > 10 && (
            <Pagination
              resultsPerPage={10}
              onChange={handleChangePage}
              label="Product Page Navigation"
              totalResults={reviews?.totalReviewed}
            />
          )}
        </div>
      )}

      {selectedProduct && (
        <ReviewModal
          edit
          isOpen={isOpen}
          onClose={closeModal}
          product={selectedProduct}
          title={selectedProduct?.title}
        />
      )}
    </div>
  )
}

export default Reviewed
