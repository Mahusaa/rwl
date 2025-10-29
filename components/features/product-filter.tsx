"use client"

import { useState, useEffect } from "react"
import { Checkbox } from "@/components/ui/checkbox"
import { Label } from "@/components/ui/label"
import { Slider } from "@/components/ui/slider"
import { Button } from "@/components/ui/button"
import { Sheet, SheetContent, SheetHeader, SheetTitle, SheetTrigger } from "@/components/ui/sheet"
import { Collapsible, CollapsibleContent, CollapsibleTrigger } from "@/components/ui/collapsible"
import { Filter, X, ChevronDown } from "lucide-react"
import { cn } from "@/lib/utils"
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
  const [isDraggingPrice, setIsDraggingPrice] = useState(false)
  const [openSections, setOpenSections] = useState<string[]>(["type", "price"])

  // Sync local filters with props, but avoid unnecessary updates
  useEffect(() => {
    const filtersChanged = JSON.stringify(localFilters) !== JSON.stringify(filters)
    if (filtersChanged) {
      setLocalFilters(filters)
    }
  }, [filters]) // Removed localFilters from deps to prevent loops

  // Only update price range from props when not actively dragging
  useEffect(() => {
    if (!isDraggingPrice) {
      const newMin = filters.minPrice || filterOptions.priceRange.min
      const newMax = filters.maxPrice || filterOptions.priceRange.max

      // Only update if values actually changed
      if (priceRange[0] !== newMin || priceRange[1] !== newMax) {
        setPriceRange([newMin, newMax])
      }
    }
  }, [filters.minPrice, filters.maxPrice, filterOptions.priceRange.min, filterOptions.priceRange.max, isDraggingPrice]) // Removed priceRange from deps

  const toggleSection = (section: string) => {
    setOpenSections((prev) =>
      prev.includes(section)
        ? prev.filter((s) => s !== section)
        : [...prev, section]
    )
  }

  const handleBrandToggle = (brand: string) => {
    const brands = localFilters.brands || []
    const newBrands = brands.includes(brand)
      ? brands.filter((b) => b !== brand)
      : [...brands, brand]

    setLocalFilters({ ...localFilters, brands: newBrands })
  }

  const handleSizeToggle = (size: string) => {
    const sizes = localFilters.sizes || []
    const newSizes = sizes.includes(size)
      ? sizes.filter((s) => s !== size)
      : [...sizes, size]

    setLocalFilters({ ...localFilters, sizes: newSizes })
  }

  const handleColorToggle = (colorName: string) => {
    const colors = localFilters.colors || []
    const newColors = colors.includes(colorName)
      ? colors.filter((c) => c !== colorName)
      : [...colors, colorName]

    setLocalFilters({ ...localFilters, colors: newColors })
  }

  const handleTypeToggle = (type: ProductType) => {
    const types = localFilters.types || []
    const newTypes = types.includes(type)
      ? types.filter((t) => t !== type)
      : [...types, type]

    setLocalFilters({ ...localFilters, types: newTypes })
  }

  const handleInnerToggle = (inner: InnerType) => {
    const innerTypes = localFilters.inner || []
    const newInner = innerTypes.includes(inner)
      ? innerTypes.filter((i) => i !== inner)
      : [...innerTypes, inner]

    setLocalFilters({ ...localFilters, inner: newInner })
  }

  const handlePriceChange = (values: number[]) => {
    setIsDraggingPrice(true)
    setPriceRange([values[0], values[1]])
  }

  const handlePriceCommit = (values: number[]) => {
    setIsDraggingPrice(false)
    setLocalFilters({
      ...localFilters,
      minPrice: values[0],
      maxPrice: values[1],
    })
  }

  const handleAvailabilityToggle = () => {
    setLocalFilters({
      ...localFilters,
      showAvailableOnly: !localFilters.showAvailableOnly,
    })
  }

  const applyFilters = () => {
    onFilterChange(localFilters)
  }

  const clearFilters = () => {
    const emptyFilters: FilterOptions = {}
    setLocalFilters(emptyFilters)
    setIsDraggingPrice(false)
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

  // Check if there are unapplied changes
  const hasUnappliedChanges = JSON.stringify(localFilters) !== JSON.stringify(filters)

  const FilterContent = () => {
    return (
      <div className="space-y-4">
        {/* Clear Filters */}
        {hasActiveFilters && (
          <Button
            variant="outline"
            onClick={clearFilters}
            className="w-full"
            size="sm"
          >
            <X className="mr-2 h-4 w-4" />
            Clear All
          </Button>
        )}

        {/* Availability - Always visible */}
        <div className="flex items-center space-x-2 rounded-md border p-3">
          <Checkbox
            id="available"
            checked={localFilters.showAvailableOnly || false}
            onCheckedChange={handleAvailabilityToggle}
          />
          <Label htmlFor="available" className="cursor-pointer text-sm">
            Available Only
          </Label>
        </div>

        {/* Product Type */}
        <Collapsible
          open={openSections.includes("type")}
          onOpenChange={() => toggleSection("type")}
        >
          <CollapsibleTrigger className="flex w-full items-center justify-between rounded-md border p-3 hover:bg-neutral-50">
            <span className="font-semibold text-sm">Category</span>
            <ChevronDown className={cn(
              "h-4 w-4 transition-transform",
              openSections.includes("type") && "rotate-180"
            )} />
          </CollapsibleTrigger>
          <CollapsibleContent className="mt-2 space-y-2 px-1">
            {filterOptions.types.map((type) => (
              <div key={type} className="flex items-center space-x-2">
                <Checkbox
                  id={`type-${type}`}
                  checked={localFilters.types?.includes(type) || false}
                  onCheckedChange={() => handleTypeToggle(type)}
                />
                <Label htmlFor={`type-${type}`} className="cursor-pointer text-sm">
                  {type}
                </Label>
              </div>
            ))}
          </CollapsibleContent>
        </Collapsible>

        {/* Price Range */}
        <Collapsible
          open={openSections.includes("price")}
          onOpenChange={() => toggleSection("price")}
        >
          <CollapsibleTrigger className="flex w-full items-center justify-between rounded-md border p-3 hover:bg-neutral-50">
            <span className="font-semibold text-sm">Price Range</span>
            <ChevronDown className={cn(
              "h-4 w-4 transition-transform",
              openSections.includes("price") && "rotate-180"
            )} />
          </CollapsibleTrigger>
          <CollapsibleContent className="mt-2 space-y-3 px-3">
            <Slider
              min={filterOptions.priceRange.min}
              max={filterOptions.priceRange.max}
              step={10000}
              value={priceRange}
              onValueChange={handlePriceChange}
              onValueCommit={handlePriceCommit}
              className="w-full"
            />
            <div className="flex justify-between text-xs text-neutral-600">
              <span>Rp {priceRange[0].toLocaleString("id-ID")}</span>
              <span>Rp {priceRange[1].toLocaleString("id-ID")}</span>
            </div>
          </CollapsibleContent>
        </Collapsible>

        {/* Size */}
        <Collapsible
          open={openSections.includes("size")}
          onOpenChange={() => toggleSection("size")}
        >
          <CollapsibleTrigger className="flex w-full items-center justify-between rounded-md border p-3 hover:bg-neutral-50">
            <span className="font-semibold text-sm">Size</span>
            <ChevronDown className={cn(
              "h-4 w-4 transition-transform",
              openSections.includes("size") && "rotate-180"
            )} />
          </CollapsibleTrigger>
          <CollapsibleContent className="mt-2 px-1">
            <div className="flex flex-wrap gap-2">
              {filterOptions.sizes.map((size) => (
                <button
                  key={size}
                  onClick={() => handleSizeToggle(size)}
                  className={cn(
                    "rounded-md border px-3 py-1.5 text-xs font-medium transition-colors",
                    localFilters.sizes?.includes(size)
                      ? "border-neutral-900 bg-neutral-900 text-white"
                      : "border-neutral-300 bg-white text-neutral-900 hover:border-neutral-400"
                  )}
                >
                  {size}
                </button>
              ))}
            </div>
          </CollapsibleContent>
        </Collapsible>

        {/* Brand */}
        <Collapsible
          open={openSections.includes("brand")}
          onOpenChange={() => toggleSection("brand")}
        >
          <CollapsibleTrigger className="flex w-full items-center justify-between rounded-md border p-3 hover:bg-neutral-50">
            <span className="font-semibold text-sm">Brand</span>
            <ChevronDown className={cn(
              "h-4 w-4 transition-transform",
              openSections.includes("brand") && "rotate-180"
            )} />
          </CollapsibleTrigger>
          <CollapsibleContent className="mt-2 space-y-2 px-1">
            <div className="max-h-48 space-y-2 overflow-y-auto">
              {filterOptions.brands.map((brand) => (
                <div key={brand} className="flex items-center space-x-2">
                  <Checkbox
                    id={`brand-${brand}`}
                    checked={localFilters.brands?.includes(brand) || false}
                    onCheckedChange={() => handleBrandToggle(brand)}
                  />
                  <Label htmlFor={`brand-${brand}`} className="cursor-pointer text-sm">
                    {brand}
                  </Label>
                </div>
              ))}
            </div>
          </CollapsibleContent>
        </Collapsible>

        {/* Color */}
        <Collapsible
          open={openSections.includes("color")}
          onOpenChange={() => toggleSection("color")}
        >
          <CollapsibleTrigger className="flex w-full items-center justify-between rounded-md border p-3 hover:bg-neutral-50">
            <span className="font-semibold text-sm">Color</span>
            <ChevronDown className={cn(
              "h-4 w-4 transition-transform",
              openSections.includes("color") && "rotate-180"
            )} />
          </CollapsibleTrigger>
          <CollapsibleContent className="mt-2 px-1">
            <div className="grid grid-cols-3 gap-2">
              {filterOptions.colors.map((color) => (
                <button
                  key={color.name}
                  onClick={() => handleColorToggle(color.name)}
                  className="group flex flex-col items-center gap-1.5"
                  title={color.name}
                >
                  <div
                    className={cn(
                      "h-9 w-9 rounded-full border-2 transition-all",
                      localFilters.colors?.includes(color.name)
                        ? "scale-110 border-neutral-900 ring-2 ring-neutral-900 ring-offset-2"
                        : "border-neutral-300 group-hover:border-neutral-400"
                    )}
                    style={{ backgroundColor: color.hexCode }}
                  />
                  <span className="text-xs text-neutral-600 text-center leading-tight">{color.name}</span>
                </button>
              ))}
            </div>
          </CollapsibleContent>
        </Collapsible>

        {/* Inner Type */}
        <Collapsible
          open={openSections.includes("inner")}
          onOpenChange={() => toggleSection("inner")}
        >
          <CollapsibleTrigger className="flex w-full items-center justify-between rounded-md border p-3 hover:bg-neutral-50">
            <span className="font-semibold text-sm">Hijab Friendly</span>
            <ChevronDown className={cn(
              "h-4 w-4 transition-transform",
              openSections.includes("inner") && "rotate-180"
            )} />
          </CollapsibleTrigger>
          <CollapsibleContent className="mt-2 space-y-2 px-1">
            {filterOptions.innerTypes.map((inner) => (
              <div key={inner} className="flex items-center space-x-2">
                <Checkbox
                  id={`inner-${inner}`}
                  checked={localFilters.inner?.includes(inner) || false}
                  onCheckedChange={() => handleInnerToggle(inner)}
                />
                <Label htmlFor={`inner-${inner}`} className="cursor-pointer text-sm">
                  {inner}
                </Label>
              </div>
            ))}
          </CollapsibleContent>
        </Collapsible>

        {/* Apply Filters Button */}
        <Button
          onClick={applyFilters}
          className="w-full"
          disabled={!hasUnappliedChanges}
          style={{ backgroundColor: hasUnappliedChanges ? 'var(--brand-peachy)' : undefined, color: hasUnappliedChanges ? 'white' : undefined }}
        >
          {hasUnappliedChanges ? 'Apply Filters' : 'No Changes'}
        </Button>
      </div>
    )
  }

  return (
    <>
      {/* Desktop Sidebar */}
      <div className="hidden lg:block">
        <FilterContent />
      </div>

      {/* Mobile Sheet */}
      <Sheet>
        <SheetTrigger asChild className="lg:hidden">
          <Button variant="outline" size="sm" className="relative">
            <Filter className="mr-2 h-4 w-4" />
            Filter
            {hasActiveFilters && (
              <span className="ml-2 flex h-5 w-5 items-center justify-center rounded-full bg-neutral-900 text-xs text-white">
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
        <SheetContent side="right" className="w-[85vw] max-w-sm overflow-y-auto">
          <SheetHeader className="mb-6">
            <SheetTitle>Filter Products</SheetTitle>
          </SheetHeader>
          <FilterContent />
        </SheetContent>
      </Sheet>
    </>
  )
}
