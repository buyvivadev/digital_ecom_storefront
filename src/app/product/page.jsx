'use client'

import React, { useState } from 'react'
import ProductCard from '@components/product/ProductCard'
import { getAllProducts } from '@services/ProductServices'

export default function ProductsPage() {
  const [products, setProducts] = useState([])
  const [visible, setVisible] = useState(16)
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState(null)
  const [totalDoc, setTotalDoc] = useState(0)

  React.useEffect(() => {
    const fetchData = async () => {
      try {
        const res = await getAllProducts({
          page: 1,
          limit: 200,
        })

        setProducts(res?.products || [])
        setTotalDoc(res?.totalDoc || 0)
      } catch (err) {
        setError(err.message)
      } finally {
        setLoading(false)
      }
    }

    fetchData()
  }, [])

  return (
    <div className="bg-gray-50 dark:bg-zinc-900 min-h-screen">
      <div className="max-w-screen-2xl mx-auto px-4 sm:px-10 py-10">
        {/* Header */}
        <div className="text-center mb-10">
          <h1 className="text-3xl lg:text-4xl font-bold mb-3">All Products</h1>

          <p className="text-gray-600 dark:text-gray-400 max-w-2xl mx-auto">
            Discover the latest gadgets, smart devices, and tech essentials
          </p>
        </div>

        {/* Count */}
        <div className="mb-6">
          <p className="text-gray-500">
            Showing {Math.min(visible, products.length)} / {totalDoc || products.length}
          </p>
        </div>

        {/* Error */}
        {error && <div className="text-center text-red-500">Failed to load products</div>}

        {/* Grid */}
        {!error && (
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4 lg:gap-6">
            {products.slice(0, visible).map((product) => (
              <ProductCard key={product._id} product={product} />
            ))}
          </div>
        )}

        {/* Empty */}
        {!error && products.length === 0 && (
          <div className="text-center py-20 text-gray-500">No products found</div>
        )}

        {/* Load More */}
        {!error && products.length > visible && (
          <div className="flex justify-center mt-10">
            <button
              onClick={() => setVisible((prev) => prev + 12)}
              className="px-6 py-3 bg-[#8BBB92] text-white rounded-xl hover:bg-emerald-700 transition"
            >
              Load More
            </button>
          </div>
        )}
      </div>
    </div>
  )
}
