import "../styles/CustomerRow.css"

export default function CustomerRow({ customer }) {
  const formatDate = (timestamp) => {
    if (!timestamp) return "N/A"
    const date = new Date(timestamp)
    return date.toLocaleString("en-US", {
      year: "numeric",
      month: "short",
      day: "numeric",
      hour: "2-digit",
      minute: "2-digit",
      hour12: true,
    })
  }

  return (
    <tr className="customer-row">
      <td className="checkbox-col">
        <input type="checkbox" />
      </td>
      <td className="name-col">
        <div className="name-with-avatar">
          <img src={customer.avatar || "/placeholder.svg"} alt={customer.name} className="avatar" />
          <div className="name-info">
            <div className="customer-name">{customer.name}</div>
            <div className="customer-phone">{customer.phone}</div>
          </div>
        </div>
      </td>
      <td className="score-col">{customer.score}</td>
      <td className="email-col">{customer.email}</td>
      <td className="date-col">{formatDate(customer.lastMessageAt)}</td>
      <td className="added-by-col">{customer.addedBy}</td>
    </tr>
  )
}
