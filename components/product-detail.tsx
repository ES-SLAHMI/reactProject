"use client"

import { useState } from "react"
import Image from "next/image"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { useLanguage } from "@/hooks/use-language"
import { useCart } from "@/hooks/use-cart"
import { WhatsAppButton } from "@/components/whatsapp-button"
import { SizeGuideModal } from "@/components/size-guide-modal"
import { ProductGrid } from "@/components/product-grid"
import { Heart, Share2, Ruler, CheckCircle } from "lucide-react"
import { useToast } from "@/hooks/use-toast"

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

interface ProductDetailProps {
  product: Product
}

export function ProductDetail({ product }: ProductDetailProps) {
  const { t, language } = useLanguage()
  const { addItem } = useCart()
  const { toast } = useToast()
  const [selectedImage, setSelectedImage] = useState(0)
  const [selectedSize, setSelectedSize] = useState("")
  const [isSizeGuideOpen, setIsSizeGuideOpen] = useState(false)
  const [isAddingToCart, setIsAddingToCart] = useState(false)

  const handleAddToCart = async () => {
    if (!selectedSize) {
      toast({
        title: "Taille requise",
        description: "Veuillez sélectionner une taille avant d'ajouter au panier",
        variant: "destructive",
      })
      return
    }

    setIsAddingToCart(true)

    try {
      await new Promise((resolve) => setTimeout(resolve, 500))

      addItem({
        id: product.id,
        name: product.name[language],
        price: product.price,
        image: product.images[0],
        size: selectedSize,
        stock: product.stock[selectedSize],
      })

      toast({
        title: "Produit ajouté!",
        description: `${product.name[language]} (${selectedSize}) a été ajouté à votre panier`,
      })
    } catch (error) {
      toast({
        title: "Erreur",
        description: "Impossible d'ajouter le produit au panier",
        variant: "destructive",
      })
    } finally {
      setIsAddingToCart(false)
    }
  }

  const whatsappMessage = `Bonjour! Je suis intéressé(e) par ce produit: ${product.name[language]} - ${product.price} ${product.currency}`

  return (
    <div className="max-w-7xl mx-auto">
      {/* Breadcrumb */}
      <nav className="text-sm text-muted-foreground mb-6">
        <span>Accueil</span> / <span>Femme</span> / <span className="text-foreground">{product.name[language]}</span>
      </nav>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 mb-12">
        {/* Product Images */}
        <div className="space-y-4">
          <div className="aspect-[3/4] relative overflow-hidden rounded-lg bg-slate-100">
            <Image
              src={product.images[selectedImage] || "/placeholder.svg"}
              alt={product.name[language]}
              fill
              className="object-cover"
            />
          </div>

          {/* Thumbnail Images */}
          <div className="flex gap-2 overflow-x-auto">
            {product.images.map((image, index) => (
              <button
                key={index}
                onClick={() => setSelectedImage(index)}
                className={`relative w-20 h-24 flex-shrink-0 rounded-lg overflow-hidden border-2 ${
                  selectedImage === index ? "border-primary" : "border-transparent"
                }`}
              >
                <Image
                  src={image || "/placeholder.svg"}
                  alt={`${product.name[language]} ${index + 1}`}
                  fill
                  className="object-cover"
                />
              </button>
            ))}
          </div>
        </div>

        {/* Product Info */}
        <div className="space-y-6">
          <div>
            <h1 className="text-3xl font-bold text-foreground mb-2 text-balance">{product.name[language]}</h1>
            <div className="flex items-center gap-4 mb-4">
              <span className="text-2xl font-bold text-primary">
                {product.price.toFixed(2)} {product.currency}
              </span>
              <Badge variant="secondary">Nouveau</Badge>
            </div>
          </div>

          {/* Actions */}
          <div className="flex items-center gap-4">
            <Button variant="outline" size="icon">
              <Heart className="h-4 w-4" />
            </Button>
            <Button variant="outline" size="icon">
              <Share2 className="h-4 w-4" />
            </Button>
            <span className="text-sm text-muted-foreground">Partager</span>
          </div>

          {/* Size Selection */}
          <div className="space-y-3">
            <div className="flex items-center justify-between">
              <label className="text-sm font-medium">Choisir la taille pour ajouter au panier</label>
              <Button
                variant="link"
                size="sm"
                onClick={() => setIsSizeGuideOpen(true)}
                className="text-primary p-0 h-auto"
              >
                <Ruler className="h-4 w-4 mr-1" />
                Guide des tailles
              </Button>
            </div>

            <div className="grid grid-cols-4 gap-2">
              {product.sizes.map((size) => {
                const stock = product.stock[size]
                const isOutOfStock = stock === 0
                const isSelected = selectedSize === size

                return (
                  <Button
                    key={size}
                    variant={isSelected ? "default" : "outline"}
                    className={`h-12 ${isOutOfStock ? "opacity-50 cursor-not-allowed" : ""}`}
                    onClick={() => !isOutOfStock && setSelectedSize(size)}
                    disabled={isOutOfStock}
                  >
                    {size}
                  </Button>
                )
              })}
            </div>

            {selectedSize && (
              <div className="flex items-center gap-2 text-sm text-green-600">
                <CheckCircle className="h-4 w-4" />
                Taille {selectedSize} sélectionnée
              </div>
            )}
          </div>

          {/* Add to Cart */}
          <div className="space-y-3">
            <Button
              onClick={handleAddToCart}
              className="w-full h-12 text-lg font-medium"
              disabled={!selectedSize || isAddingToCart}
            >
              {isAddingToCart ? "AJOUT EN COURS..." : "AJOUTER AU PANIER"}
            </Button>

            <div className="text-center text-sm text-muted-foreground">Livraison gratuite et retour sous 30 jours</div>
          </div>

          {/* Delivery Options */}
          <div className="space-y-4 p-4 bg-slate-50 rounded-lg">
            <div className="flex items-center gap-3">
              <div className="w-8 h-8 bg-slate-200 rounded-full flex items-center justify-center">
                <div className="w-4 h-4 bg-slate-400 rounded-full" />
              </div>
              <div>
                <div className="font-medium text-sm">Livraison politique</div>
                <div className="text-xs text-muted-foreground">Livraison et retour de la commande</div>
              </div>
            </div>

            <div className="flex items-center gap-3">
              <div className="w-8 h-8 bg-slate-200 rounded-full flex items-center justify-center">
                <div className="w-4 h-4 bg-slate-400 rounded-full" />
              </div>
              <div>
                <div className="font-medium text-sm">Politique de retour</div>
                <div className="text-xs text-muted-foreground">Retour, échange et remboursements</div>
              </div>
            </div>
          </div>

          {/* WhatsApp Button */}
          <WhatsAppButton productName={product.name[language]} productPrice={product.price} className="w-full" />
        </div>
      </div>

      {/* Product Details Tabs */}
      <Tabs defaultValue="description" className="mb-12">
        <TabsList className="grid w-full grid-cols-2">
          <TabsTrigger value="description">Description</TabsTrigger>
          <TabsTrigger value="details">Détails du produit</TabsTrigger>
        </TabsList>

        <TabsContent value="description" className="mt-6">
          <div className="prose max-w-none">
            <p className="text-muted-foreground leading-relaxed">{product.description[language]}</p>
            <ul className="mt-4 space-y-2 text-sm text-muted-foreground">
              <li>• Matières nobles et finitions soignées</li>
              <li>• Coupe large et confortable</li>
              <li>• Broderie traditionnelle authentique</li>
              <li>• Entretien facile et durable</li>
            </ul>
          </div>
        </TabsContent>

        <TabsContent value="details" className="mt-6">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 text-sm">
            <div>
              <h4 className="font-medium mb-2">Composition</h4>
              <p className="text-muted-foreground">100% Lin naturel</p>
            </div>
            <div>
              <h4 className="font-medium mb-2">Entretien</h4>
              <p className="text-muted-foreground">Lavage à la main recommandé</p>
            </div>
            <div>
              <h4 className="font-medium mb-2">Origine</h4>
              <p className="text-muted-foreground">Fabriqué au Maroc</p>
            </div>
            <div>
              <h4 className="font-medium mb-2">Tailles disponibles</h4>
              <p className="text-muted-foreground">{product.sizes.join(", ")}</p>
            </div>
          </div>
        </TabsContent>
      </Tabs>

      {/* Related Products */}
      <section>
        <h2 className="text-2xl font-bold text-foreground mb-6">Produits Associés</h2>
        <ProductGrid />
      </section>

      <SizeGuideModal isOpen={isSizeGuideOpen} onClose={() => setIsSizeGuideOpen(false)} />
    </div>
  )
}
