// Generate mock customer data
export function generateCustomers(count = 1000000) {
  const firstNames = ["John", "Jane", "Michael", "Sarah", "David", "Emma", "Robert", "Lisa", "James", "Mary"]
  const lastNames = [
    "Smith",
    "Johnson",
    "Williams",
    "Brown",
    "Jones",
    "Garcia",
    "Miller",
    "Davis",
    "Rodriguez",
    "Martinez",
  ]
  const domains = ["gmail.com", "yahoo.com", "outlook.com", "company.com", "business.com"]
  const addedByNames = ["Kanitey Maina", "Alex Kumar", "Sarah Johnson", "Mike Davis", "Emma Wilson"]

  const customers = []

  for (let i = 0; i < count; i++) {
    const firstName = firstNames[Math.floor(Math.random() * firstNames.length)]
    const lastName = lastNames[Math.floor(Math.random() * lastNames.length)]
    const name = `${firstName} ${lastName}`

    customers.push({
      id: i + 1,
      name,
      phone: `+1${Math.floor(Math.random() * 9000000000) + 1000000000}`,
      email: `${firstName.toLowerCase()}.${lastName.toLowerCase()}@${domains[Math.floor(Math.random() * domains.length)]}`,
      score: Math.floor(Math.random() * 100),
      lastMessageAt: new Date(Date.now() - Math.random() * 30 * 24 * 60 * 60 * 1000).getTime(),
      addedBy: addedByNames[Math.floor(Math.random() * addedByNames.length)],
      avatar: `https://api.dicebear.com/7.x/avataaars/svg?seed=${i}`,
    })
  }

  return customers
}

// Search customers by name, email, or phone
export function searchCustomers(customers, searchTerm) {
  const term = searchTerm.toLowerCase().trim()

  return customers.filter((customer) => {
    return (
      customer.name.toLowerCase().includes(term) ||
      customer.email.toLowerCase().includes(term) ||
      customer.phone.includes(term)
    )
  })
}

// Sort customers by specified key
export function sortCustomers(customers, key, direction = "asc") {
  return customers.sort((a, b) => {
    let aVal = a[key]
    let bVal = b[key]

    // Handle different data types
    if (typeof aVal === "string") {
      aVal = aVal.toLowerCase()
      bVal = bVal.toLowerCase()
      return direction === "asc" ? aVal.localeCompare(bVal) : bVal.localeCompare(aVal)
    }

    if (direction === "asc") {
      return aVal > bVal ? 1 : -1
    } else {
      return aVal < bVal ? 1 : -1
    }
  })
}
