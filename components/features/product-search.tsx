"use client"

import { useState, useEffect } from "react"
import { Input } from "@/components/ui/input"
import { Search } from "lucide-react"

interface ProductSearchProps {
  value?: string
  onChange: (value: string) => void
}

export default function ProductSearch({ value = "", onChange }: ProductSearchProps) {
  const [searchTerm, setSearchTerm] = useState(value)

  useEffect(() => {
    setSearchTerm(value)
  }, [value])

  useEffect(() => {
    const timer = setTimeout(() => {
      onChange(searchTerm)
    }, 300) // Debounce

    return () => clearTimeout(timer)
  }, [searchTerm, onChange])

  return (
    <div className="relative w-full md:w-80">
      <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-neutral-500" />
      <Input
        type="text"
        placeholder="Search products..."
        value={searchTerm}
        onChange={(e) => setSearchTerm(e.target.value)}
        className="pl-10"
      />
    </div>
  )
}
