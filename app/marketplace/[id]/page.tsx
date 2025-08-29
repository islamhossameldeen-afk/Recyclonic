"use client"

import { useEffect, useState, use } from "react"
import Image from "next/image"
import Link from "next/link"
import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"
import { GetProductById } from "@/lib/Api"
import { useToast } from "@/components/ui/use-toast"
import {
  Breadcrumb,
  BreadcrumbItem,
  BreadcrumbLink,
  BreadcrumbList,
  BreadcrumbSeparator,
} from "@/components/ui/breadcrumb"
import { ChevronRight, ShoppingCart, Heart, Share2, ArrowLeft, ArrowRight } from "lucide-react"

interface ProductPageProps {
  params: Promise<{ id: string }>
}

interface CartItem {
  id: number
  name: string
  price: number
  quantity: number
  image: string
}

export default function ProductPage({ params }: ProductPageProps) {
  const resolvedParams = use(params)
  const id = parseInt(resolvedParams.id, 10)

  const [product, setProduct] = useState<any>(null)
  const [loading, setLoading] = useState(true)
  const { toast } = useToast()

  useEffect(() => {
    const fetchProduct = async () => {
      try {
        const data = await GetProductById(id)
        setProduct(data)
      } catch (error) {
        console.error("Error fetching product:", error)
        toast({
          variant: "destructive",
          title: "Error",
          description: "Failed to load product details.",
        })
      } finally { 
        setLoading(false)
      }
    }
    fetchProduct()
  }, [id, toast])

  const addToCart = () => {
    try {
      const existingCart = JSON.parse(localStorage.getItem("cart") || "[]") as CartItem[]
      const existingItemIndex = existingCart.findIndex(item => item.id === product.id)

      if (existingItemIndex !== -1) {
        existingCart[existingItemIndex].quantity += 1
      } else {
        existingCart.push({
          id: product.id,
          name: product.name,
          price: product.price,
          quantity: 1,
          image: product.image,
        })
      }

      localStorage.setItem("cart", JSON.stringify(existingCart))

      toast({
        title: "Added to Cart",
        description: `${product.name} has been added to your cart.`,
      })
    } catch (error) {
      console.error("Error adding to cart:", error)
      toast({
        variant: "destructive",
        title: "Error",
        description: "Failed to add item to cart.",
      })
    }
  }

  if (loading) return <div>Loading...</div>
  if (!product) return <p>Product not found.</p>

  const getImageSrc = (base64: string | undefined) =>
    base64 ? `data:image/jpeg;base64,${base64}` : "/placeholder.svg"

  return (
    <div className="container py-8 md:py-12">
      {/* Breadcrumb */}
      <Breadcrumb className="mb-6">
        <BreadcrumbList>
          <BreadcrumbItem>
            <BreadcrumbLink href="/">Home</BreadcrumbLink>
          </BreadcrumbItem>
          <BreadcrumbSeparator>
            <ChevronRight className="h-4 w-4" />
          </BreadcrumbSeparator>
          <BreadcrumbItem>
            <BreadcrumbLink href="/marketplace">Marketplace</BreadcrumbLink>
          </BreadcrumbItem>
          <BreadcrumbSeparator>
            <ChevronRight className="h-4 w-4" />
          </BreadcrumbSeparator>
          <BreadcrumbItem>
            <BreadcrumbLink>{product.name}</BreadcrumbLink>
          </BreadcrumbItem>
        </BreadcrumbList>
      </Breadcrumb>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-12">
        {/* Product Image */}
        <div className="space-y-4">
          <div className="relative aspect-square overflow-hidden rounded-lg border">
            <Image
              src={getImageSrc(product.image)}
              alt={product.name}
              fill
              className="object-cover"
              priority
            />
          </div>
        </div>

        {/* Product Info */}
        <div className="space-y-6">
          <h1 className="text-3xl font-bold">{product.name}</h1>

          {/* Circular badges */}
          <div className="flex flex-wrap items-center gap-2 mt-3">
            {product.category && (
              <span className="text-sm px-2 py-0.5 bg-green-100 text-green-800 dark:bg-green-900 dark:text-green-100 rounded-full">
                {product.category}
              </span>
            )}
            {product.condition && (
              <span className="text-sm px-2 py-0.5 bg-blue-100 text-blue-800 dark:bg-blue-900 dark:text-blue-100 rounded-full">
                {product.condition}
              </span>
            )}
            {product.shortDescription && (
              <span className="text-sm px-2 py-0.5 bg-purple-100 text-purple-800 dark:bg-purple-900 dark:text-purple-100 rounded-full">
                {product.shortDescription}
              </span>
            )}
          </div>

          {/* Price */}
          <div>
            <p className="text-3xl font-bold text-green-600 dark:text-green-400">
              {product.price?.toLocaleString() || "0"} EGP
            </p>
            <p className="text-sm text-muted-foreground">Including taxes and free shipping within Cairo</p>
          </div>

          {/* Action Buttons */}
          <div className="flex flex-col sm:flex-row gap-4">
            <Button className="flex-1 bg-green-600 hover:bg-green-700" onClick={addToCart}>
              <ShoppingCart className="mr-2 h-4 w-4" /> Add to Cart
            </Button>
            <Button variant="outline" size="icon">
              <Heart className="h-4 w-4" />
              <span className="sr-only">Add to wishlist</span>
            </Button>
            <Button variant="outline" size="icon">
              <Share2 className="h-4 w-4" />
              <span className="sr-only">Share</span>
            </Button>
          </div>

          {/* Full Description */}
          <div className="border-t pt-6">
            <h2 className="font-semibold text-lg mb-4">Description</h2>
            <p className="text-muted-foreground">{product.description}</p>
          </div>

          {/* Specifications */}
          <div className="border-t pt-6">
            <h2 className="font-semibold text-lg mb-4">Specifications</h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-y-2 gap-x-4">
              {[
                { name: "Processor", value: product.processor },
                { name: "RAM", value: product.ram },
                { name: "Storage", value: product.storage },
                { name: "Display", value: product.display },
                { name: "Graphics", value: product.graphics },
                { name: "Operating System", value: product.operatingSystem },
                { name: "Battery", value: product.battery },
                { name: "Ports", value: product.ports },
              ]
                .filter(spec => spec.value)
                .map((spec, index) => (
                  <div key={index} className="flex justify-between">
                    <span className="text-muted-foreground">{spec.name}:</span>
                    <span className="font-medium">{spec.value}</span>
                  </div>
                ))}

              {[
                product.processor,
                product.ram,
                product.storage,
                product.display,
                product.graphics,
                product.operatingSystem,
                product.battery,
                product.ports,
              ].every(v => !v) && <p className="text-muted-foreground">No specifications available.</p>}
            </div>
          </div>
        </div>
      </div>

      {/* Related Products */}
      <div className="border-t pt-12">
        <div className="flex justify-between items-center mb-6">
          <h2 className="text-2xl font-bold">Related Products</h2>
          <div className="flex gap-2">
            <Button variant="outline" size="icon">
              <ArrowLeft className="h-4 w-4" />
              <span className="sr-only">Previous</span>
            </Button>
            <Button variant="outline" size="icon">
              <ArrowRight className="h-4 w-4" />
              <span className="sr-only">Next</span>
            </Button>
          </div>
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {product.relatedProducts?.length ? (
            product.relatedProducts.map((relatedProduct: any) => (
              <Link key={relatedProduct.id} href={`/marketplace/${relatedProduct.id}`} className="group">
                <Card className="overflow-hidden h-full transition-all hover:shadow-md">
                  <div className="aspect-square relative">
                    <Image
                      src={getImageSrc(relatedProduct.image)}
                      alt={relatedProduct.name}
                      fill
                      className="object-cover transition-transform group-hover:scale-105"
                    />
                  </div>
                  <CardContent className="p-4">
                    <h3 className="font-semibold text-lg">{relatedProduct.name}</h3>
                    <p className="text-sm text-muted-foreground">
                      {relatedProduct.shortDescription || relatedProduct.description}
                    </p>
                    <p className="mt-2 font-bold text-green-600 dark:text-green-400">
                      {relatedProduct.price?.toLocaleString() || "0"} EGP
                    </p>
                  </CardContent>
                </Card>
              </Link>
            ))
          ) : (
            <p>No related products found.</p>
          )}
        </div>
      </div>
    </div>
  )
}
