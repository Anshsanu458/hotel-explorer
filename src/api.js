const BASE_URL = 'https://demohotelsapi.pythonanywhere.com/hotels/'

/**
 * Fetch hotels from the Demo Hotels API.
 * Supported params (all optional): location, search, price, min_price,
 * max_price, rating, min_rating, max_rating, limit, skip, order_by
 */
export async function fetchHotels(params = {}) {
  const url = new URL(BASE_URL)

  Object.entries(params).forEach(([key, value]) => {
    if (value !== undefined && value !== null && value !== '') {
      url.searchParams.set(key, value)
    }
  })

  const response = await fetch(url.toString())

  if (!response.ok) {
    throw new Error(`Hotel API request failed with status ${response.status}`)
  }

  const json = await response.json()
  return json.data ?? []
}

export async function fetchHotelById(id) {
  const response = await fetch(`${BASE_URL}${id}/`)

  if (!response.ok) {
    throw new Error(`Hotel API request failed with status ${response.status}`)
  }

  const json = await response.json()
  // Some DRF setups return the object directly, others nest it under "data"
  return json.data ?? json
}
