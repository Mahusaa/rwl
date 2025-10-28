"use client"

import { useState, useEffect } from "react"
import { Checkbox } from "@/components/ui/checkbox"
import { Label } from "@/components/ui/label"
import { Slider } from "@/components/ui/slider"
import { Button } from "@/components/ui/button"
import { Sheet, SheetContent, SheetHeader, SheetTitle, SheetTrigger } from "@/components/ui/sheet"
import { Filter, X } from "lucide-react"
import type { FilterOptions, ProductType, InnerType } from "@/types/product"

interface ProductFilterProps {
  filters: FilterOptions
  onFilterChange: (filters: FilterOptions) => void
  filterOptions: {
    brands: string[]
    colors: Array<{ name: string; hexCode: string }>
    priceRange: { min: number; max: number }
    types: readonly ProductType[]
    innerTypes: readonly InnerType[]
    sizes: string[]
  }
}

export default function ProductFilter({
  filters,
  onFilterChange,
  filterOptions,
}: ProductFilterProps) {
  const [localFilters, setLocalFilters] = useState<FilterOptions>(filters)
  const [priceRange, setPriceRange] = useState<[number, number]>([
    filters.minPrice || filterOptions.priceRange.min,
    filters.maxPrice || filterOptions.priceRange.max,
  ])

  useEffect(() => {
    setLocalFilters(filters)
    setPriceRange([
      filters.minPrice || filterOptions.priceRange.min,
      filters.maxPrice || filterOptions.priceRange.max,
    ])
  }, [filters, filterOptions])

  const handleBrandToggle = (brand: string) => {
    const brands = localFilters.brands || []
    const newBrands = brands.includes(brand)
      ? brands.filter((b) => b !== brand)
      : [...brands, brand]

    const newFilters = { ...localFilters, brands: newBrands }
    setLocalFilters(newFilters)
    onFilterChange(newFilters)
  }

  const handleSizeToggle = (size: string) => {
    const sizes = localFilters.sizes || []
    const newSizes = sizes.includes(size)
      ? sizes.filter((s) => s !== size)
      : [...sizes, size]

    const newFilters = { ...localFilters, sizes: newSizes }
    setLocalFilters(newFilters)
    onFilterChange(newFilters)
  }

  const handleColorToggle = (colorName: string) => {
    const colors = localFilters.colors || []
    const newColors = colors.includes(colorName)
      ? colors.filter((c) => c !== colorName)
      : [...colors, colorName]

    const newFilters = { ...localFilters, colors: newColors }
    setLocalFilters(newFilters)
    onFilterChange(newFilters)
  }

  const handleTypeToggle = (type: ProductType) => {
    const types = localFilters.types || []
    const newTypes = types.includes(type)
      ? types.filter((t) => t !== type)
      : [...types, type]

    const newFilters = { ...localFilters, types: newTypes }
    setLocalFilters(newFilters)
    onFilterChange(newFilters)
  }

  const handleInnerToggle = (inner: InnerType) => {
    const innerTypes = localFilters.inner || []
    const newInner = innerTypes.includes(inner)
      ? innerTypes.filter((i) => i !== inner)
      : [...innerTypes, inner]

    const newFilters = { ...localFilters, inner: newInner }
    setLocalFilters(newFilters)
    onFilterChange(newFilters)
  }

  const handlePriceChange = (values: number[]) => {
    setPriceRange([values[0], values[1]])
  }

  const handlePriceCommit = () => {
    const newFilters = {
      ...localFilters,
      minPrice: priceRange[0],
      maxPrice: priceRange[1],
    }
    setLocalFilters(newFilters)
    onFilterChange(newFilters)
  }

  const handleAvailabilityToggle = () => {
    const newFilters = {
      ...localFilters,
      showAvailableOnly: !localFilters.showAvailableOnly,
    }
    setLocalFilters(newFilters)
    onFilterChange(newFilters)
  }

  const clearFilters = () => {
    const emptyFilters: FilterOptions = {}
    setLocalFilters(emptyFilters)
    setPriceRange([filterOptions.priceRange.min, filterOptions.priceRange.max])
    onFilterChange(emptyFilters)
  }

  const hasActiveFilters =
    (localFilters.brands?.length || 0) > 0 ||
    (localFilters.sizes?.length || 0) > 0 ||
    (localFilters.colors?.length || 0) > 0 ||
    (localFilters.types?.length || 0) > 0 ||
    (localFilters.inner?.length || 0) > 0 ||
    localFilters.showAvailableOnly ||
    localFilters.minPrice !== undefined ||
    localFilters.maxPrice !== undefined

  const FilterContent = () => (
    <div className="space-y-6">
      {/* Clear Filters */}
      {hasActiveFilters && (
        <Button variant="outline" onClick={clearFilters} className="w-full">
          <X className="mr-2 h-4 w-4" />
          Clear All Filters
        </Button>
      )}

      {/* Availability */}
      <div>
        <h3 className="mb-3 font-semibold">Availability</h3>
        <div className="flex items-center space-x-2">
          <Checkbox
            id="available"
            checked={localFilters.showAvailableOnly || false}
            onCheckedChange={handleAvailabilityToggle}
          />
          <Label htmlFor="available" className="cursor-pointer">
            Show Available Only
          </Label>
        </div>
      </div>

      {/* Price Range */}
      <div>
        <h3 className="mb-3 font-semibold">Price Range</h3>
        <div className="space-y-4">
          <Slider
            min={filterOptions.priceRange.min}
            max={filterOptions.priceRange.max}
            step={10000}
            value={priceRange}
            onValueChange={handlePriceChange}
            onValueCommit={handlePriceCommit}
            className="w-full"
          />
          <div className="flex justify-between text-sm text-neutral-600">
            <span>Rp {priceRange[0].toLocaleString("id-ID")}</span>
            <span>Rp {priceRange[1].toLocaleString("id-ID")}</span>
          </div>
        </div>
      </div>

      {/* Brands */}
      <div>
        <h3 className="mb-3 font-semibold">Brand</h3>
        <div className="space-y-2">
          {filterOptions.brands.map((brand) => (
            <div key={brand} className="flex items-center space-x-2">
              <Checkbox
                id={`brand-${brand}`}
                checked={localFilters.brands?.includes(brand) || false}
                onCheckedChange={() => handleBrandToggle(brand)}
              />
              <Label htmlFor={`brand-${brand}`} className="cursor-pointer">
                {brand}
              </Label>
            </div>
          ))}
        </div>
      </div>

      {/* Sizes */}
      <div>
        <h3 className="mb-3 font-semibold">Size</h3>
        <div className="flex flex-wrap gap-2">
          {filterOptions.sizes.map((size) => (
            <button
              key={size}
              onClick={() => handleSizeToggle(size)}
              className={`rounded-md border px-3 py-1.5 text-sm transition-colors ${
                localFilters.sizes?.includes(size)
                  ? "border-neutral-900 bg-neutral-900 text-white"
                  : "border-neutral-300 bg-white text-neutral-900 hover:border-neutral-400"
              }`}
            >
              {size}
            </button>
          ))}
        </div>
      </div>

      {/* Colors */}
      <div>
        <h3 className="mb-3 font-semibold">Colors</h3>
        <div className="grid grid-cols-4 gap-3">
          {filterOptions.colors.map((color) => (
            <button
              key={color.name}
              onClick={() => handleColorToggle(color.name)}
              className="group flex flex-col items-center gap-1"
              title={color.name}
            >
              <div
                className={`h-10 w-10 rounded-full border-2 transition-all ${
                  localFilters.colors?.includes(color.name)
                    ? "scale-110 border-neutral-900 ring-2 ring-neutral-900 ring-offset-2"
                    : "border-neutral-300 group-hover:border-neutral-400"
                }`}
                style={{ backgroundColor: color.hexCode }}
              />
              <span className="text-xs text-neutral-600">{color.name}</span>
            </button>
          ))}
        </div>
      </div>

      {/* Inner Type */}
      <div>
        <h3 className="mb-3 font-semibold">Inner</h3>
        <div className="space-y-2">
          {filterOptions.innerTypes.map((inner) => (
            <div key={inner} className="flex items-center space-x-2">
              <Checkbox
                id={`inner-${inner}`}
                checked={localFilters.inner?.includes(inner) || false}
                onCheckedChange={() => handleInnerToggle(inner)}
              />
              <Label htmlFor={`inner-${inner}`} className="cursor-pointer">
                {inner}
              </Label>
            </div>
          ))}
        </div>
      </div>

      {/* Product Type */}
      <div>
        <h3 className="mb-3 font-semibold">Type</h3>
        <div className="space-y-2">
          {filterOptions.types.map((type) => (
            <div key={type} className="flex items-center space-x-2">
              <Checkbox
                id={`type-${type}`}
                checked={localFilters.types?.includes(type) || false}
                onCheckedChange={() => handleTypeToggle(type)}
              />
              <Label htmlFor={`type-${type}`} className="cursor-pointer">
                {type}
              </Label>
            </div>
          ))}
        </div>
      </div>
    </div>
  )

  return (
    <>
      {/* Desktop Sidebar */}
      <div className="hidden lg:block">
        <FilterContent />
      </div>

      {/* Mobile Sheet */}
      <Sheet>
        <SheetTrigger asChild className="lg:hidden">
          <Button variant="outline" size="sm">
            <Filter className="mr-2 h-4 w-4" />
            Filters
            {hasActiveFilters && (
              <span className="ml-2 rounded-full bg-neutral-900 px-2 py-0.5 text-xs text-white">
                {(localFilters.brands?.length || 0) +
                  (localFilters.sizes?.length || 0) +
                  (localFilters.colors?.length || 0) +
                  (localFilters.types?.length || 0) +
                  (localFilters.inner?.length || 0) +
                  (localFilters.showAvailableOnly ? 1 : 0)}
              </span>
            )}
          </Button>
        </SheetTrigger>
        <SheetContent side="left" className="w-80 overflow-y-auto">
          <SheetHeader>
            <SheetTitle>Filters</SheetTitle>
          </SheetHeader>
          <div className="mt-6">
            <FilterContent />
          </div>
        </SheetContent>
      </Sheet>
    </>
  )
}
