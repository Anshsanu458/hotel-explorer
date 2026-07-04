export const CITIES = [
  'Ahmedabad',
  'Bengaluru',
  'Chennai',
  'Delhi',
  'Goa',
  'Gurgaon',
  'Hyderabad',
  'Jaipur',
  'Kolkata',
  'Mumbai',
  'Noida',
  'Pune',
]

export function formatPrice(price) {
  const num = Number(price)
  if (Number.isNaN(num)) return price
  return num.toLocaleString('en-IN', {
    style: 'currency',
    currency: 'INR',
    maximumFractionDigits: 0,
  })
}

/**
 * The demo API generates descriptions from a fixed template:
 * "Located in X, this <adj> hotel is the perfect place to stay.
 *  It offers <highlight> and provides an ideal setting for those
 *  who want to <activity>. ..."
 * We pull the two most specific phrases out to use as highlight
 * tags on the card and detail view, instead of showing the same
 * boilerplate sentence everywhere.
 */
export function extractHighlights(description = '') {
  const highlights = []

  const offerMatch = description.match(/It offers ([^.]+?) and provides/i)
  if (offerMatch) highlights.push(capitalize(offerMatch[1].trim()))

  const activityMatch = description.match(/want to ([^.]+?)\./i)
  if (activityMatch) highlights.push(capitalize(activityMatch[1].trim()))

  return highlights
}

function capitalize(str) {
  if (!str) return str
  return str.charAt(0).toUpperCase() + str.slice(1)
}

export function debounce(fn, delay = 350) {
  let timer
  return (...args) => {
    clearTimeout(timer)
    timer = setTimeout(() => fn(...args), delay)
  }
}
