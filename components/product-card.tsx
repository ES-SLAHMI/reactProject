"use client"
import Image from "next/image"
import type React from "react"

import { Card, CardContent } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { Heart, ShoppingCart, Eye } from "lucide-react"
import { useState } from "react"
import { useLanguage } from "@/hooks/use-language"
import { useCart } from "@/hooks/use-cart"
import { useToast } from "@/hooks/use-toast"

interface ProductCardProps {
  id: string
  name: string
  price: number
  currency: string
  image: string
  category: string
  onAddToCart?: (productId: string) => void
}

export function ProductCard({ id, name, price, currency, image, category, onAddToCart }: ProductCardProps) {
  const [isWishlisted, setIsWishlisted] = useState(false)
  const [isAddingToCart, setIsAddingToCart] = useState(false)
  const [imageError, setImageError] = useState(false)
  const { t } = useLanguage()
  const { addItem } = useCart()
  const { toast } = useToast()

  const handleAddToCart = async (e: React.MouseEvent) => {
    e.preventDefault()
    e.stopPropagation()

    setIsAddingToCart(true)

    try {
      // Simulate loading for better UX
      await new Promise((resolve) => setTimeout(resolve, 800))

      addItem({
        id,
        name,
        price,
        image: image || `/placeholder.svg?height=400&width=300&query=elegant ${category} clothing product flat lay`,
        size: "M", // Default size, could be made dynamic
        stock: 10, // Default stock, should come from product data
      })

      onAddToCart?.(id)

      toast({
        title: "Produit ajouté!",
        description: `${name} a été ajouté à votre panier`,
      })
    } catch (error) {
      console.error("Failed to add to cart:", error)
      toast({
        title: "Erreur",
        description: "Impossible d'ajouter le produit au panier",
        variant: "destructive",
      })
    } finally {
      setIsAddingToCart(false)
    }
  }

  const handleWishlistToggle = (e: React.MouseEvent) => {
    e.preventDefault()
    e.stopPropagation()
    setIsWishlisted(!isWishlisted)

    toast({
      title: isWishlisted ? "Retiré des favoris" : "Ajouté aux favoris",
      description: `${name} ${isWishlisted ? "retiré de" : "ajouté à"} vos favoris`,
    })
  }

  const handleImageError = () => {
    setImageError(true)
  }

  const imageSrc =
    imageError || !image
      ? `/placeholder.svg?height=400&width=300&query=elegant ${category} clothing product flat lay`
      : image

  return (
    <div className="group relative">
      <Card className="overflow-hidden border-0 shadow-md hover:shadow-2xl transition-all duration-500 bg-card product-card">
        <div className="relative aspect-[3/4] overflow-hidden">
          <Image
            src={imageSrc || "/placeholder.svg"}
            alt={name}
            fill
            className="object-cover group-hover:scale-110 transition-transform duration-700"
            priority={false}
            sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
            onError={handleImageError}
          />

          <div className="absolute inset-0 bg-gradient-to-t from-black/20 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />

          <Badge className="absolute top-3 ltr:left-3 rtl:right-3 bg-accent text-accent-foreground font-medium px-3 py-1">
            {t("product.new")}
          </Badge>

          <div className="absolute top-3 ltr:right-3 rtl:left-3 flex flex-col gap-2 opacity-0 group-hover:opacity-100 transition-all duration-300 transform ltr:translate-x-2 rtl:-translate-x-2 group-hover:translate-x-0">
            <Button
              size="sm"
              variant="secondary"
              className="w-10 h-10 rounded-full p-0 bg-white/90 hover:bg-white shadow-lg"
              onClick={handleWishlistToggle}
            >
              <Heart className={`w-4 h-4 ${isWishlisted ? "fill-red-500 text-red-500" : "text-gray-600"}`} />
            </Button>

            <Button
              size="sm"
              variant="secondary"
              className="w-10 h-10 rounded-full p-0 bg-white/90 hover:bg-white shadow-lg"
              onClick={(e) => {
                e.preventDefault()
                e.stopPropagation()
                // Quick view functionality could be added here
              }}
            >
              <Eye className="w-4 h-4 text-gray-600" />
            </Button>
          </div>

          <div className="absolute bottom-3 left-3 right-3 opacity-0 group-hover:opacity-100 transition-all duration-300 transform translate-y-2 group-hover:translate-y-0">
            <Button
              className="w-full luxury-button bg-primary hover:bg-primary/90 text-white rounded-full shadow-lg disabled:opacity-70"
              onClick={handleAddToCart}
              disabled={isAddingToCart}
            >
              <ShoppingCart className={`w-4 h-4 mr-2 ${isAddingToCart ? "animate-spin" : ""}`} />
              {isAddingToCart ? t("product.adding") : t("product.addToCart")}
            </Button>
          </div>
        </div>

        <CardContent className="p-6">
          <div className="mb-2">
            <span className="text-xs font-medium text-muted-foreground uppercase tracking-wide">{category}</span>
          </div>

          <h3 className="font-serif font-semibold text-foreground mb-3 line-clamp-2 text-balance leading-tight">
            {name}
          </h3>

          <div className="flex items-center justify-between">
            <div className="flex flex-col">
              <span className="text-2xl font-bold text-primary">
                {price.toFixed(2)} {currency}
              </span>
              <span className="text-sm text-muted-foreground line-through">
                {(price * 1.2).toFixed(2)} {currency}
              </span>
            </div>

            <div className="flex items-center gap-1">
              {[...Array(5)].map((_, i) => (
                <div key={i} className={`w-3 h-3 rounded-full ${i < 4 ? "bg-accent" : "bg-gray-200"}`} />
              ))}
              <span className="text-xs text-muted-foreground ml-1">(24)</span>
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  )
}
