"use client"

import Link from "next/link"
import { useEffect, useState } from "react"
import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Checkbox } from "@/components/ui/checkbox"
import { Label } from "@/components/ui/label"
import { Search, SlidersHorizontal, Plus } from "lucide-react"
import { Sheet, SheetContent, SheetTrigger } from "@/components/ui/sheet"
import { useLanguage } from "@/contexts/language-context"
import RTLProvider from "@/components/rtl-provider"
import { GetAllProducts } from "@/lib/Api"

type Product = {
  id: number
  name: string
  description: string
  price: number
  category: string
  condition: string
  image?: string
}

export default function MarketplacePage() {
  const { t } = useLanguage()

  const [products, setProducts] = useState<Product[]>([])
  const [filtered, setFiltered] = useState<Product[]>([])
  const [selectedCategories, setSelectedCategories] = useState<string[]>([])
  const [selectedConditions, setSelectedConditions] = useState<string[]>([])
  const [minPrice, setMinPrice] = useState<number | undefined>()
  const [maxPrice, setMaxPrice] = useState<number | undefined>()

  // ---------------- DEBUG FUNCTION ---------------- //  
  function debugImage(product: Product) {
    if (!product.image) {
      console.warn(`Product ${product.id} (${product.name}) has NO image!`)
      return
    }

    const snippet = product.image.slice(0, 20)
    console.log(`✅ Product ${product.id} (${product.name}) image successfully transferred. Base64 starts with: ${snippet}...`)

    // TEMP: display image for debug
    const img = new Image()
    img.src = product.image
    img.width = 50
    img.height = 50
    img.style.border = "1px solid red"
    document.body.appendChild(img)
  }

  // ---------------- FETCH PRODUCTS ----------------
  useEffect(() => {
    async function fetchProducts() {
      try {
        const res = await GetAllProducts()
        const mapped = res.map((p: any) => {
          const image = p.image ? `data:image/jpeg;base64,${p.image}` : undefined
          const productWithImage = { ...p, image }

          // DEBUG LOG
          debugImage(productWithImage)

          return productWithImage
        })
        setProducts(mapped)
        setFiltered(mapped)
      } catch (err) {
        console.error("Failed to fetch products", err)
      }
    }
    fetchProducts()
  }, [])

  // ---------------- FILTERS ----------------
  const applyFilters = () => {
    let result = [...products]

    if (selectedCategories.length > 0) {
      result = result.filter((p) => selectedCategories.includes(p.category))
    }

    if (selectedConditions.length > 0) {
      result = result.filter((p) => selectedConditions.includes(p.condition))
    }

    if (minPrice !== undefined) {
      result = result.filter((p) => p.price >= minPrice)
    }

    if (maxPrice !== undefined) {
      result = result.filter((p) => p.price <= maxPrice)
    }

    setFiltered(result)
  }

  const toggleCategory = (category: string) => {
    setSelectedCategories((prev) =>
      prev.includes(category) ? prev.filter((c) => c !== category) : [...prev, category]
    )
  }

  const toggleCondition = (condition: string) => {
    setSelectedConditions((prev) =>
      prev.includes(condition) ? prev.filter((c) => c !== condition) : [...prev, condition]
    )
  }

  return (
    <RTLProvider>
      <div className="container py-8 md:py-12">
        {/* --- Header --- */}
        <div className="flex flex-col md:flex-row justify-between items-start md:items-center mb-8 gap-4">
          <div>
            <h1 className="text-3xl font-bold mb-2">{t("marketplace.title")}</h1>
            <p className="text-muted-foreground">{t("marketplace.description")}</p>
          </div>
          <div className="flex items-center gap-2 w-full md:w-auto">
            <div className="relative flex-1 md:w-64">
              <Search className="absolute left-2.5 top-2.5 h-4 w-4 text-muted-foreground" />
              <Input type="search" placeholder={t("marketplace.search")} className="pl-8" />
            </div>

            {/* Filter drawer mobile */}
            <Sheet>
              <SheetTrigger asChild>
                <Button variant="outline" size="icon" className="md:hidden">
                  <SlidersHorizontal className="h-4 w-4" />
                  <span className="sr-only">{t("marketplace.filter")}</span>
                </Button>
              </SheetTrigger>
              <SheetContent side="left">
                <div className="space-y-6 py-4">
                  <div>
                    <h3 className="text-lg font-semibold mb-4">{t("marketplace.category")}</h3>
                    <div className="space-y-3">
                      {["Phone Parts", "Laptop Parts", "Laptops", "Accessories", "Monitors"].map((category) => (
                        <div key={category} className="flex items-center space-x-2">
                          <Checkbox
                            id={`category-${category}`}
                            checked={selectedCategories.includes(category)}
                            onCheckedChange={() => toggleCategory(category)}
                          />
                          <Label htmlFor={`category-${category}`}>{category}</Label>
                        </div>
                      ))}
                    </div>
                  </div>
                  <div>
                    <h3 className="text-lg font-semibold mb-4">{t("marketplace.condition")}</h3>
                    <div className="space-y-3">
                      {["New", "Refurbished", "Used"].map((condition) => (
                        <div key={condition} className="flex items-center space-x-2">
                          <Checkbox
                            id={`condition-${condition}`}
                            checked={selectedConditions.includes(condition)}
                            onCheckedChange={() => toggleCondition(condition)}
                          />
                          <Label htmlFor={`condition-${condition}`}>{condition}</Label>
                        </div>
                      ))}
                    </div>
                  </div>
                  <div>
                    <h3 className="text-lg font-semibold mb-4">{t("marketplace.price")}</h3>
                    <div className="grid grid-cols-2 gap-4">
                      <div>
                        <Label htmlFor="min-price">Min</Label>
                        <Input
                          id="min-price"
                          type="number"
                          placeholder="0"
                          onChange={(e) => setMinPrice(Number(e.target.value))}
                        />
                      </div>
                      <div>
                        <Label htmlFor="max-price">Max</Label>
                        <Input
                          id="max-price"
                          type="number"
                          placeholder="10000"
                          onChange={(e) => setMaxPrice(Number(e.target.value))}
                        />
                      </div>
                    </div>
                  </div>
                  <Button className="w-full" onClick={applyFilters}>
                    {t("marketplace.apply")}
                  </Button>
                </div>
              </SheetContent>
            </Sheet>

            <Select defaultValue="featured">
              <SelectTrigger className="w-[180px] hidden md:flex">
                <SelectValue placeholder={t("marketplace.sort")} />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="featured">Featured</SelectItem>
                <SelectItem value="price-low">Price: Low to High</SelectItem>
                <SelectItem value="price-high">Price: High to Low</SelectItem>
                <SelectItem value="newest">Newest</SelectItem>
              </SelectContent>
            </Select>
            <Button asChild className="bg-green-600 hover:bg-green-700">
              <Link href="/marketplace/add-product">
                <Plus className="mr-2 h-4 w-4" />
                <span className="hidden sm:inline">{t("marketplace.addProduct")}</span>
              </Link>
            </Button>
          </div>
        </div>

        {/* --- Filters & Products Grid --- */}
        <div className="flex flex-col md:flex-row gap-8">
          {/* Desktop filters */}
          <div className="hidden md:block w-64 space-y-6">
            <div>
              <h3 className="text-lg font-semibold mb-4">{t("marketplace.category")}</h3>
              <div className="space-y-3">
                {["Phone Parts", "Laptop Parts", "Laptops", "Accessories", "Monitors"].map((category) => (
                  <div key={category} className="flex items-center space-x-2">
                    <Checkbox
                      id={`desktop-category-${category}`}
                      checked={selectedCategories.includes(category)}
                      onCheckedChange={() => toggleCategory(category)}
                    />
                    <Label htmlFor={`desktop-category-${category}`}>{category}</Label>
                  </div>
                ))}
              </div>
            </div>
            <div>
              <h3 className="text-lg font-semibold mb-4">{t("marketplace.condition")}</h3>
              <div className="space-y-3">
                {["New", "Refurbished", "Used"].map((condition) => (
                  <div key={condition} className="flex items-center space-x-2">
                    <Checkbox
                      id={`desktop-condition-${condition}`}
                      checked={selectedConditions.includes(condition)}
                      onCheckedChange={() => toggleCondition(condition)}
                    />
                    <Label htmlFor={`desktop-condition-${condition}`}>{condition}</Label>
                  </div>
                ))}
              </div>
            </div>
            <div>
              <h3 className="text-lg font-semibold mb-4">{t("marketplace.price")}</h3>
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <Label htmlFor="desktop-min-price">Min</Label>
                  <Input
                    id="desktop-min-price"
                    type="number"
                    placeholder="0"
                    onChange={(e) => setMinPrice(Number(e.target.value))}
                  />
                </div>
                <div>
                  <Label htmlFor="desktop-max-price">Max</Label>
                  <Input
                    id="desktop-max-price"
                    type="number"
                    placeholder="10000"
                    onChange={(e) => setMaxPrice(Number(e.target.value))}
                  />
                </div>
              </div>
            </div>
            <Button className="w-full" onClick={applyFilters}>
              {t("marketplace.apply")}
            </Button>
          </div>

          {/* Products Grid */}
          <div className="flex-1">
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
              {filtered.map((product) => (
                <Link key={product.id} href={`/marketplace/${product.id}`} className="group">
                  <Card className="overflow-hidden h-full transition-all hover:shadow-md">
                    <div className="aspect-square relative">
                      {/* ✅ Base64 image */}
                      <img
                        src={product.image || "/placeholder.svg"}
                        alt={product.name}
                        className="w-full h-full object-cover transition-transform group-hover:scale-105"
                      />
                    </div>
                    <CardContent className="p-4">
                      <div className="flex justify-between items-start">
                        <div>
                          <h3 className="font-semibold text-lg">{product.name}</h3>
                          <p className="text-sm text-muted-foreground">{product.description}</p>
                          <div className="flex items-center gap-2 mt-1">
                            <span className="text-xs px-2 py-0.5 bg-green-100 text-green-800 dark:bg-green-900 dark:text-green-100 rounded-full">
                              {product.category}
                            </span>
                            <span className="text-xs px-2 py-0.5 bg-blue-100 text-blue-800 dark:bg-blue-900 dark:text-blue-100 rounded-full">
                              {product.condition}
                            </span>
                          </div>
                        </div>
                      </div>
                      <div className="mt-4 flex justify-between items-center">
                        <p className="font-bold text-green-600 dark:text-green-400">
                          {product.price.toLocaleString()} EGP
                        </p>
                        <Button size="sm" className="opacity-0 group-hover:opacity-100 transition-opacity">
                          View
                        </Button>
                      </div>
                    </CardContent>
                  </Card>
                </Link>
              ))}
            </div>
          </div>
        </div>
      </div>
    </RTLProvider>
  )
}
