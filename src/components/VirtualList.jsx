"use client"

import { useState, useRef, useCallback } from "react"
import CustomerRow from "./CustomerRow"
import "../styles/VirtualList.css"

export default function VirtualList({ customers, rowHeight, visibleRows }) {
  const [scrollTop, setScrollTop] = useState(0)
  const containerRef = useRef(null)

  // Calculate which rows to render
  const startIndex = Math.floor(scrollTop / rowHeight)
  const endIndex = Math.min(startIndex + visibleRows + 5, customers.length)
  const offset = startIndex * rowHeight

  // Handle scroll
  const handleScroll = useCallback((e) => {
    setScrollTop(e.target.scrollTop)
  }, [])

  const visibleCustomers = customers.slice(startIndex, endIndex)

  return (
    <div
      className="virtual-list-container"
      ref={containerRef}
      onScroll={handleScroll}
      style={{
        flex: 1,
        overflow: "auto",
        position: "relative",
      }}
    >
      <table className="virtual-table" style={{ width: "100%" }}>
        <tbody>
          {/* Top spacer */}
          <tr style={{ height: offset, pointerEvents: "none" }}>
            <td colSpan="6"></td>
          </tr>

          {/* Rendered rows */}
          {visibleCustomers.map((customer, idx) => (
            <CustomerRow key={`${customer.id}-${startIndex + idx}`} customer={customer} />
          ))}

          {/* Bottom spacer */}
          <tr style={{ height: Math.max(0, (customers.length - endIndex) * rowHeight), pointerEvents: "none" }}>
            <td colSpan="6"></td>
          </tr>
        </tbody>
      </table>
    </div>
  )
}
