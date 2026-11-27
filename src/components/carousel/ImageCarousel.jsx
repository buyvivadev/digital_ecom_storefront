import Image from 'next/image'
import SoldOutOverlay from '@components/common/SoldOutOverlay'

const ImageCarousel = ({ images, handleChangeImage, selectedImage, soldOut = false }) => {
  return (
    <div className="flex gap-2 overflow-x-auto pb-1 w-full">
      {images?.map((img, i) => (
        <button
          key={i}
          onClick={() => handleChangeImage(img)}
          className={`relative flex-shrink-0 w-[70px] h-[70px] overflow-hidden rounded-md border-2 transition-colors ${
            (selectedImage || images[0]) === img
              ? 'border-[#2A835F]'
              : 'border-gray-200 hover:border-gray-300'
          }`}
        >
          <Image
            className="w-[70px] h-[70px] object-cover"
            src={img}
            alt="product"
            width={70}
            height={70}
          />
          <SoldOutOverlay show={soldOut} size="sm" />
        </button>
      ))}
    </div>
  )
}

export default ImageCarousel
