"use client"

import { useState } from "react"
import Image from "next/image"
import Link from "next/link"
import { Plus, Minus, X, ShoppingBag, ArrowLeft } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Separator } from "@/components/ui/separator"
import { useCart } from "@/hooks/use-cart"
import { useLanguage } from "@/hooks/use-language"
import { PaymentModal } from "@/components/payment-modal"

export function CartPage() {
  const { items, updateQuantity, removeItem, total, itemCount } = useCart()
  const { t } = useLanguage()
  const [isPaymentOpen, setIsPaymentOpen] = useState(false)

  const shippingCost = total > 500 ? 0 : 50
  const finalTotal = total + shippingCost

  if (items.length === 0) {
    return (
      <div className="max-w-4xl mx-auto">
        <div className="text-center py-16">
          <ShoppingBag className="h-24 w-24 mx-auto text-muted-foreground mb-6" />
          <h1 className="text-3xl font-bold text-foreground mb-4">{t("cart.empty")}</h1>
          <p className="text-muted-foreground mb-8">Découvrez notre collection et ajoutez vos articles préférés</p>
          <Link href="/">
            <Button className="gap-2">
              <ArrowLeft className="h-4 w-4" />
              Continuer les achats
            </Button>
          </Link>
        </div>
      </div>
    )
  }

  return (
    <div className="max-w-6xl mx-auto">
      <div className="mb-8">
        <h1 className="text-3xl font-bold text-foreground mb-2">
          Panier ({itemCount} {itemCount === 1 ? "article" : "articles"})
        </h1>
        <Link href="/" className="text-primary hover:underline flex items-center gap-1">
          <ArrowLeft className="h-4 w-4" />
          Continuer les achats
        </Link>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* Cart Items */}
        <div className="lg:col-span-2 space-y-4">
          {items.map((item) => (
            <Card key={`${item.id}-${item.size}`}>
              <CardContent className="p-6">
                <div className="flex items-start gap-4">
                  <div className="relative w-24 h-32 flex-shrink-0">
                    <Image
                      src={item.image || "/placeholder.svg"}
                      alt={item.name}
                      fill
                      className="object-cover rounded-lg"
                    />
                  </div>

                  <div className="flex-1 min-w-0">
                    <h3 className="font-semibold text-lg text-foreground mb-2 text-balance">{item.name}</h3>

                    <div className="flex items-center gap-4 mb-4">
                      <span className="text-sm text-muted-foreground">
                        Taille: <span className="font-medium">{item.size}</span>
                      </span>
                      <span className="text-lg font-bold text-primary">{item.price.toFixed(2)} DH</span>
                    </div>

                    <div className="flex items-center justify-between">
                      <div className="flex items-center gap-3">
                        <Button
                          size="icon"
                          variant="outline"
                          onClick={() => updateQuantity(item.id, item.size, item.quantity - 1)}
                          className="h-8 w-8"
                        >
                          <Minus className="h-3 w-3" />
                        </Button>
                        <span className="w-12 text-center font-medium">{item.quantity}</span>
                        <Button
                          size="icon"
                          variant="outline"
                          onClick={() => updateQuantity(item.id, item.size, item.quantity + 1)}
                          disabled={item.quantity >= item.stock}
                          className="h-8 w-8"
                        >
                          <Plus className="h-3 w-3" />
                        </Button>
                      </div>

                      <div className="flex items-center gap-2">
                        <span className="font-semibold">{(item.price * item.quantity).toFixed(2)} DH</span>
                        <Button
                          size="icon"
                          variant="ghost"
                          onClick={() => removeItem(item.id, item.size)}
                          className="h-8 w-8 text-destructive hover:text-destructive"
                        >
                          <X className="h-4 w-4" />
                        </Button>
                      </div>
                    </div>

                    {item.quantity >= item.stock && (
                      <p className="text-sm text-amber-600 mt-2">Stock limité: {item.stock} disponible(s)</p>
                    )}
                  </div>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>

        {/* Order Summary */}
        <div className="lg:col-span-1">
          <Card className="sticky top-4">
            <CardHeader>
              <CardTitle>Résumé de la commande</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="flex justify-between">
                <span>Sous-total ({itemCount} articles)</span>
                <span className="font-medium">{total.toFixed(2)} DH</span>
              </div>

              <div className="flex justify-between">
                <span>Livraison</span>
                <span className="font-medium">
                  {shippingCost === 0 ? (
                    <span className="text-green-600">Gratuite</span>
                  ) : (
                    `${shippingCost.toFixed(2)} DH`
                  )}
                </span>
              </div>

              {total < 500 && <p className="text-sm text-muted-foreground">Livraison gratuite à partir de 500 DH</p>}

              <Separator />

              <div className="flex justify-between text-lg font-bold">
                <span>Total</span>
                <span className="text-primary">{finalTotal.toFixed(2)} DH</span>
              </div>

              <Button className="w-full h-12 text-lg font-medium" onClick={() => setIsPaymentOpen(true)}>
                Passer la commande
              </Button>

              <div className="space-y-2 text-sm text-muted-foreground">
                <div className="flex items-center gap-2">
                  <div className="w-4 h-4 bg-green-500 rounded-full flex items-center justify-center">
                    <div className="w-2 h-2 bg-white rounded-full" />
                  </div>
                  <span>Paiement 100% sécurisé</span>
                </div>
                <div className="flex items-center gap-2">
                  <div className="w-4 h-4 bg-blue-500 rounded-full flex items-center justify-center">
                    <div className="w-2 h-2 bg-white rounded-full" />
                  </div>
                  <span>Livraison rapide 24-48h</span>
                </div>
                <div className="flex items-center gap-2">
                  <div className="w-4 h-4 bg-purple-500 rounded-full flex items-center justify-center">
                    <div className="w-2 h-2 bg-white rounded-full" />
                  </div>
                  <span>Retour gratuit sous 30 jours</span>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>

      <PaymentModal isOpen={isPaymentOpen} onClose={() => setIsPaymentOpen(false)} total={finalTotal} items={items} />
    </div>
  )
}
