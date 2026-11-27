const baseURL = `${process.env.NEXT_PUBLIC_API_BASE_URL}`

// console.log("baseUrl", baseURL);

const handleResponse = async (response) => {
  if (!response.ok) {
    const error = await response.json()

    const customError = new Error(error.message || 'Failed to fetch data')

    customError.status = response.status

    throw customError
  }

  return response.json()
}

export { baseURL, handleResponse }
