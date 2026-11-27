import { baseURL, handleResponse } from '@services/CommonService'

const getShowingStoreProducts = async ({ category = '', title = '', slug = '' }) => {
  try {
    // console.log("slug::", slug);
    const isHomeQuery = !category && !title && !slug

    const response = await fetch(
      `${baseURL}/products/store?category=${category}&title=${title}&slug=${slug}`,
      isHomeQuery
        ? { cache: 'no-store' }
        : {
            next: {
              revalidate: 60,
              tags: ['store_products'],
            },
          },
    )

    const products = await handleResponse(response)

    return {
      error: null,
      reviews: products.reviews,
      products: products.products,
      relatedProducts: products.relatedProducts,
      popularProducts: products.popularProducts,
      discountedProducts: products.discountedProducts,
    }
  } catch (error) {
    return {
      products: [],
      relatedProducts: [],
      popularProducts: [],
      discountedProducts: [],
      error: error.message,
    }
  }
}

const getAllProducts = async ({ page = 1, limit = 100, category = '', title = '', price = '' }) => {
  try {
    const response = await fetch(
      `${baseURL}/products?page=${page}&limit=${limit}&category=${category}&title=${title}&price=${price}`,
      {
        next: {
          revalidate: 60,
          tags: ['all_products'],
        },
      },
    )

    return await handleResponse(response)
  } catch (error) {
    return {
      products: [],
      totalDoc: 0,
      error: error.message,
    }
  }
}

export { getShowingStoreProducts, getAllProducts }
