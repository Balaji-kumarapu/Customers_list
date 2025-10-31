"use client"

import { useState, useEffect, useCallback, useRef } from "react"
import { generateCustomers, searchCustomers, sortCustomers } from "../utils/dataGenerator"
import VirtualList from "./VirtualList"
import SearchBar from "./SearchBar"
import FilterDropdown from "./FilterDropdown"
import logo from "../assets/Doubletick Logo.png"
import "../styles/CustomersList.css"

export default function CustomersList() {
  // State management
  const [allCustomers, setAllCustomers] = useState([])
  const [displayedCustomers, setDisplayedCustomers] = useState([])
  const [searchTerm, setSearchTerm] = useState("")
  const [sortConfig, setSortConfig] = useState({ key: "name", direction: "asc" })
  const [loading, setLoading] = useState(true)
  const searchTimeoutRef = useRef(null)

  // Initialize data on mount
  useEffect(() => {
    setLoading(true)
    // Generate 1M records
    const customers = generateCustomers(1000000)
    setAllCustomers(customers)
    setDisplayedCustomers(customers)
    setLoading(false)
  }, [])

  // Handle search with debouncing (250ms)
  const handleSearch = useCallback(
    (value) => {
      setSearchTerm(value)

      if (searchTimeoutRef.current) {
        clearTimeout(searchTimeoutRef.current)
      }

      searchTimeoutRef.current = setTimeout(() => {
        if (value.trim() === "") {
          setDisplayedCustomers(allCustomers)
        } else {
          const results = searchCustomers(allCustomers, value)
          setDisplayedCustomers(results)
        }
      }, 250)
    },
    [allCustomers],
  )

  // Handle sorting
  const handleSort = useCallback(
    (key) => {
      let direction = "asc"

      // Toggle direction if same column is clicked
      if (sortConfig.key === key && sortConfig.direction === "asc") {
        direction = "desc"
      }

      setSortConfig({ key, direction })

      // Apply sorting to currently displayed customers
      const sorted = sortCustomers([...displayedCustomers], key, direction)
      setDisplayedCustomers(sorted)
    },
    [displayedCustomers, sortConfig],
  )

  if (loading) {
    return <div className="loading">Generating 1 million records...</div>
  }

  return (
    <div className="customers-list-container">
      {/* Header */}
      <div className="customers-header">
        <div className="header-top">
          <h1 className="app-title">2025 - Frontend Assignment - Customers List</h1>
        </div>

        {/* Controls Bar */}
        <div className="controls-top">
          <div className="logo">
            <img src={logo || "/placeholder.svg"} alt="DoubleTick Logo" style={{ height: "24px" }} />
          </div>
          <div className="all-customers">
            <span className="label">All Customers</span>
            <span className="count">{displayedCustomers.length}</span>
          </div>
        </div>

        {/* Search and Filter Bar */}
        <div className="controls-bottom">
          <SearchBar value={searchTerm} onChange={handleSearch} />
          <FilterDropdown />
        </div>
      </div>

      {/* Table */}
      <div className="table-wrapper">
        <table className="customers-table">
          <thead className="table-head">
            <tr className="header-row">
              <th className="checkbox-col">
                <input type="checkbox" />
              </th>
              <th className="sortable-column name-header" onClick={() => handleSort("name")}>
                Customer Name
                {sortConfig.key === "name" && (
                  <span className="sort-indicator">{sortConfig.direction === "asc" ? "↑" : "↓"}</span>
                )}
              </th>
              <th className="sortable-column score-header" onClick={() => handleSort("score")}>
                Score
                {sortConfig.key === "score" && (
                  <span className="sort-indicator">{sortConfig.direction === "asc" ? "↑" : "↓"}</span>
                )}
              </th>
              <th className="sortable-column email-header" onClick={() => handleSort("email")}>
                Email
                {sortConfig.key === "email" && (
                  <span className="sort-indicator">{sortConfig.direction === "asc" ? "↑" : "↓"}</span>
                )}
              </th>
              <th className="sortable-column date-header" onClick={() => handleSort("lastMessageAt")}>
                Last message sent at
                {sortConfig.key === "lastMessageAt" && (
                  <span className="sort-indicator">{sortConfig.direction === "asc" ? "↑" : "↓"}</span>
                )}
              </th>
              <th className="sortable-column added-header" onClick={() => handleSort("addedBy")}>
                Added by
                {sortConfig.key === "addedBy" && (
                  <span className="sort-indicator">{sortConfig.direction === "asc" ? "↑" : "↓"}</span>
                )}
              </th>
            </tr>
          </thead>
        </table>

        {/* Virtual List for infinite scroll */}
        <VirtualList customers={displayedCustomers} rowHeight={50} visibleRows={30} />
      </div>
    </div>
  )
}
