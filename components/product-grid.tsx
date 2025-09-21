"use client"

import { useState, useEffect } from "react"
import { ProductCard } from "@/components/product-card"
import { useLanguage } from "@/hooks/use-language"
import { Button } from "@/components/ui/button"
import { Filter, Grid, List, Sparkles } from "lucide-react"
import productsData from "@/data/products.json"
import { useCart } from "@/hooks/use-cart"

interface Product {
  id: string
  name: {
    ar: string
    fr: string
    en: string
  }
  price: number
  currency: string
  images: string[]
  description: {
    ar: string
    fr: string
    en: string
  }
  sizes: string[]
  stock: Record<string, number>
  category: string
  featured: boolean
}

export function ProductGrid() {
  const { t, language } = useLanguage()
  const [products, setProducts] = useState<Product[]>([])
  const [viewMode, setViewMode] = useState<"grid" | "list">("grid")
  const { addItem } = useCart()

  useEffect(() => {
    setProducts(productsData.products as Product[])
  }, [])

  const featuredProducts = products.filter((product) => product.featured)

  const handleAddToCart = (productId: string) => {
    const product = products.find((p) => p.id === productId)
    if (product) {
      addItem({
        id: product.id,
        name: product.name[language],
        price: product.price,
        image: product.images[0],
        size: "M", // Default size
        stock: Object.values(product.stock)[0] || 10,
      })
    }
  }

  return (
    <section className="py-16">
      <div className="text-center mb-16">
        <div className="inline-flex items-center gap-2 bg-accent/10 text-accent px-4 py-2 rounded-full text-sm font-medium mb-4">
          <Sparkles className="w-4 h-4" />
          {t("products.featured")}
        </div>

        <h2 className="text-4xl md:text-5xl font-serif font-bold text-foreground mb-6 text-balance">
          {t("products.title")}
        </h2>

        <p className="text-lg text-muted-foreground max-w-2xl mx-auto text-pretty leading-relaxed">
          {t("products.subtitle")}
        </p>

        <div className="w-24 h-1 bg-gradient-to-r from-primary to-accent rounded-full mx-auto mt-6" />
      </div>

      <div className="flex justify-between items-center mb-8">
        <div className="flex items-center gap-4">
          <Button variant="outline" size="sm" className="gap-2 bg-transparent">
            <Filter className="w-4 h-4" />
            {t("products.filter")}
          </Button>
        </div>

        <div className="flex items-center gap-2">
          <Button variant={viewMode === "grid" ? "default" : "outline"} size="sm" onClick={() => setViewMode("grid")}>
            <Grid className="w-4 h-4" />
          </Button>
          <Button variant={viewMode === "list" ? "default" : "outline"} size="sm" onClick={() => setViewMode("list")}>
            <List className="w-4 h-4" />
          </Button>
        </div>
      </div>

      <div
        className={`grid gap-8 ${
          viewMode === "grid" ? "grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4" : "grid-cols-1"
        }`}
      >
        {featuredProducts.map((product, index) => (
          <div
            key={product.id}
            className="animate-fade-in-up product-card"
            style={{ animationDelay: `${index * 0.1}s` }}
          >
            <ProductCard
              id={product.id}
              name={product.name[language]}
              price={product.price}
              currency={product.currency}
              image={product.images[0]}
              category={product.category}
              onAddToCart={handleAddToCart}
            />
          </div>
        ))}
      </div>

      <div className="text-center mt-16">
        <Button
          size="lg"
          className="luxury-button bg-gradient-to-r from-primary to-accent hover:from-primary/90 hover:to-accent/90 text-white px-8 py-4 text-lg font-medium rounded-full shadow-lg hover:shadow-xl transition-all duration-300"
        >
          {t("products.view_all")}
        </Button>
      </div>
    </section>
  )
}
