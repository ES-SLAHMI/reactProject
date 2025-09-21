"use client"

import { useState } from "react"
import { Dialog, DialogContent, DialogHeader, DialogTitle } from "@/components/ui/dialog"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Separator } from "@/components/ui/separator"
import { CreditCard, Smartphone, Building2, Check, AlertCircle, X } from "lucide-react"
import { useCart, type CartItem } from "@/hooks/use-cart"
import { useLanguage } from "@/hooks/use-language"

interface PaymentModalProps {
  isOpen: boolean
  onClose: () => void
  total: number
  items: CartItem[]
}

export function PaymentModal({ isOpen, onClose, total, items }: PaymentModalProps) {
  const [paymentMethod, setPaymentMethod] = useState("mobile")
  const [isProcessing, setIsProcessing] = useState(false)
  const [isSuccess, setIsSuccess] = useState(false)
  const [formData, setFormData] = useState({
    cardNumber: "",
    expiry: "",
    cvv: "",
    cardName: "",
    phoneNumber: "+212 6XX XXX XXX",
    email: "",
    address: "",
  })
  const [errors, setErrors] = useState<Record<string, string>>({})
  const { clearCart } = useCart()
  const { t, language, isRTL } = useLanguage()

  const validateForm = () => {
    const newErrors: Record<string, string> = {}

    if (paymentMethod === "card") {
      if (!formData.cardNumber || formData.cardNumber.replace(/\s/g, "").length < 16) {
        newErrors.cardNumber = "Numéro de carte invalide"
      }
      if (!formData.expiry || !/^\d{2}\/\d{2}$/.test(formData.expiry)) {
        newErrors.expiry = "Date d'expiration invalide"
      }
      if (!formData.cvv || formData.cvv.length < 3) {
        newErrors.cvv = "CVV invalide"
      }
      if (!formData.cardName.trim()) {
        newErrors.cardName = "Nom requis"
      }
    } else if (paymentMethod === "mobile") {
      const cleanPhone = formData.phoneNumber.replace(/\s/g, "")
      if (!cleanPhone || !/^\+212[5-7][0-9]{8}$/.test(cleanPhone)) {
        newErrors.phoneNumber = "Numéro de téléphone invalide"
      }
    }

    if (!formData.email || !/\S+@\S+\.\S+/.test(formData.email)) {
      newErrors.email = "Adresse e-mail invalide"
    }

    setErrors(newErrors)
    return Object.keys(newErrors).length === 0
  }

  const handlePayment = async () => {
    if (!validateForm()) {
      return
    }

    setIsProcessing(true)

    try {
      // Simulate API call to payment processor
      await new Promise((resolve, reject) => {
        setTimeout(() => {
          // Simulate 90% success rate
          if (Math.random() > 0.1) {
            resolve(true)
          } else {
            reject(new Error("Payment failed"))
          }
        }, 3000)
      })

      setIsProcessing(false)
      setIsSuccess(true)

      // Clear cart after successful payment
      setTimeout(() => {
        clearCart()
        setIsSuccess(false)
        setFormData({
          cardNumber: "",
          expiry: "",
          cvv: "",
          cardName: "",
          phoneNumber: "+212 6XX XXX XXX",
          email: "",
          address: "",
        })
        onClose()
      }, 4000)
    } catch (error) {
      setIsProcessing(false)
      setErrors({ general: "Paiement échoué. Veuillez réessayer." })
    }
  }

  const handleInputChange = (field: string, value: string) => {
    let formattedValue = value

    if (field === "phoneNumber") {
      const digits = value.replace(/\D/g, "")
      if (digits.startsWith("212")) {
        const phoneDigits = digits.slice(3)
        if (phoneDigits.length <= 9) {
          formattedValue = `+212 ${phoneDigits.slice(0, 1)}${phoneDigits.slice(1, 3)} ${phoneDigits.slice(3, 6)} ${phoneDigits.slice(6, 9)}`
        }
      } else if (digits.length <= 9) {
        formattedValue = `+212 ${digits.slice(0, 1)}${digits.slice(1, 3)} ${digits.slice(3, 6)} ${digits.slice(6, 9)}`
      }
    } else if (field === "cardNumber") {
      const digits = value.replace(/\s/g, "")
      formattedValue = digits.replace(/(.{4})/g, "$1 ").trim()
    } else if (field === "expiry") {
      const digits = value.replace(/\D/g, "")
      if (digits.length >= 2) {
        formattedValue = `${digits.slice(0, 2)}/${digits.slice(2, 4)}`
      } else {
        formattedValue = digits
      }
    }

    setFormData((prev) => ({ ...prev, [field]: formattedValue }))
    if (errors[field]) {
      setErrors((prev) => ({ ...prev, [field]: "" }))
    }
  }

  if (isSuccess) {
    return (
      <Dialog open={isOpen} onOpenChange={onClose}>
        <DialogContent className="max-w-md">
          <div className="text-center py-8">
            <div className="w-16 h-16 bg-green-500 rounded-full flex items-center justify-center mx-auto mb-4">
              <Check className="h-8 w-8 text-white" />
            </div>
            <h2 className="text-2xl font-bold text-foreground mb-2">Commande confirmée !</h2>
            <p className="text-muted-foreground mb-4">Votre commande a été traitée avec succès</p>
            <p className="text-sm text-muted-foreground">Vous recevrez un e-mail de confirmation sous peu</p>
          </div>
        </DialogContent>
      </Dialog>
    )
  }

  return (
    <Dialog open={isOpen} onOpenChange={onClose}>
      <DialogContent className="max-w-6xl max-h-[90vh] overflow-y-auto p-0" dir={isRTL ? "rtl" : "ltr"}>
        <DialogHeader className="px-6 py-4 border-b bg-slate-50">
          <div className="flex items-center justify-between">
            <DialogTitle className="text-lg font-semibold">Finaliser votre commande</DialogTitle>
            <Button variant="ghost" size="icon" onClick={onClose} className="h-8 w-8">
              <X className="h-4 w-4" />
            </Button>
          </div>
        </DialogHeader>

        {errors.general && (
          <div className="mx-6 mt-4 flex items-center gap-2 p-3 bg-red-50 border border-red-200 rounded-lg text-red-700">
            <AlertCircle className="h-4 w-4" />
            <span className="text-sm">{errors.general}</span>
          </div>
        )}

        <div className="grid grid-cols-1 lg:grid-cols-5 gap-0">
          <div className="lg:col-span-3 p-6 border-r">
            <div className="space-y-6">
              <div>
                <h3 className="text-base font-semibold mb-4 text-slate-700">Mode de paiement</h3>

                <Tabs value={paymentMethod} onValueChange={setPaymentMethod}>
                  <TabsList className="grid w-full grid-cols-3 mb-6">
                    <TabsTrigger value="card" className="gap-2 text-xs">
                      <CreditCard className="h-3 w-3" />
                      Carte
                    </TabsTrigger>
                    <TabsTrigger value="mobile" className="gap-2 text-xs">
                      <Smartphone className="h-3 w-3" />
                      Mobile
                    </TabsTrigger>
                    <TabsTrigger value="transfer" className="gap-2 text-xs">
                      <Building2 className="h-3 w-3" />
                      Virement
                    </TabsTrigger>
                  </TabsList>

                  <TabsContent value="mobile" className="mt-0">
                    <Card className="border-2 border-teal-200 bg-teal-50">
                      <CardHeader className="pb-3">
                        <CardTitle className="text-base text-teal-800">Paiement mobile</CardTitle>
                      </CardHeader>
                      <CardContent className="space-y-4">
                        <div>
                          <Label htmlFor="phoneNumber" className="text-xs font-medium text-slate-700">
                            Numéro de téléphone
                          </Label>
                          <Input
                            id="phoneNumber"
                            placeholder="+212 6XX XXX XXX"
                            className="mt-2 h-10 text-sm"
                            value={formData.phoneNumber}
                            onChange={(e) => handleInputChange("phoneNumber", e.target.value)}
                          />
                          {errors.phoneNumber && <p className="text-xs text-red-500 mt-1">{errors.phoneNumber}</p>}
                        </div>

                        <div className="bg-white p-3 rounded-lg border">
                          <p className="text-xs font-medium text-slate-700 mb-2">Services supportés:</p>
                          <div className="grid grid-cols-1 gap-1">
                            <div className="flex items-center gap-2 p-2 bg-orange-50 rounded-lg">
                              <div className="w-6 h-6 bg-orange-500 rounded-full flex items-center justify-center">
                                <span className="text-white text-xs font-bold">O</span>
                              </div>
                              <span className="text-xs font-medium">Orange Money</span>
                            </div>
                            <div className="flex items-center gap-2 p-2 bg-blue-50 rounded-lg">
                              <div className="w-6 h-6 bg-blue-500 rounded-full flex items-center justify-center">
                                <span className="text-white text-xs font-bold">I</span>
                              </div>
                              <span className="text-xs font-medium">Inwi Money</span>
                            </div>
                            <div className="flex items-center gap-2 p-2 bg-red-50 rounded-lg">
                              <div className="w-6 h-6 bg-red-500 rounded-full flex items-center justify-center">
                                <span className="text-white text-xs font-bold">M</span>
                              </div>
                              <span className="text-xs font-medium">Maroc Telecom Cash</span>
                            </div>
                          </div>
                        </div>
                      </CardContent>
                    </Card>
                  </TabsContent>

                  <TabsContent value="card" className="mt-0">
                    <Card>
                      <CardHeader className="pb-3">
                        <CardTitle className="text-base">Paiement par carte</CardTitle>
                      </CardHeader>
                      <CardContent className="space-y-4">
                        <div>
                          <Label htmlFor="cardNumber" className="text-xs font-medium">
                            Numéro de carte
                          </Label>
                          <Input
                            id="cardNumber"
                            placeholder="1234 5678 9012 3456"
                            className="mt-2 h-10 text-sm"
                            value={formData.cardNumber}
                            onChange={(e) => handleInputChange("cardNumber", e.target.value)}
                            maxLength={19}
                          />
                          {errors.cardNumber && <p className="text-xs text-red-500 mt-1">{errors.cardNumber}</p>}
                        </div>
                        <div className="grid grid-cols-2 gap-4">
                          <div>
                            <Label htmlFor="expiry" className="text-xs font-medium">
                              Date d'expiration
                            </Label>
                            <Input
                              id="expiry"
                              placeholder="MM/YY"
                              className="mt-2 h-10 text-sm"
                              value={formData.expiry}
                              onChange={(e) => handleInputChange("expiry", e.target.value)}
                              maxLength={5}
                            />
                            {errors.expiry && <p className="text-xs text-red-500 mt-1">{errors.expiry}</p>}
                          </div>
                          <div>
                            <Label htmlFor="cvv" className="text-xs font-medium">
                              CVV
                            </Label>
                            <Input
                              id="cvv"
                              placeholder="123"
                              className="mt-2 h-10 text-sm"
                              value={formData.cvv}
                              onChange={(e) => handleInputChange("cvv", e.target.value)}
                              maxLength={4}
                            />
                            {errors.cvv && <p className="text-xs text-red-500 mt-1">{errors.cvv}</p>}
                          </div>
                        </div>
                        <div>
                          <Label htmlFor="cardName" className="text-xs font-medium">
                            Nom sur la carte
                          </Label>
                          <Input
                            id="cardName"
                            placeholder="Nom complet"
                            className="mt-2 h-10 text-sm"
                            value={formData.cardName}
                            onChange={(e) => handleInputChange("cardName", e.target.value)}
                          />
                          {errors.cardName && <p className="text-xs text-red-500 mt-1">{errors.cardName}</p>}
                        </div>
                      </CardContent>
                    </Card>
                  </TabsContent>

                  <TabsContent value="transfer" className="mt-0">
                    <Card>
                      <CardHeader className="pb-3">
                        <CardTitle className="text-base">Virement bancaire</CardTitle>
                      </CardHeader>
                      <CardContent className="space-y-3">
                        <div className="bg-slate-50 p-3 rounded-lg space-y-1">
                          <p className="text-sm">
                            <strong>Banque:</strong> Banque Populaire
                          </p>
                          <p className="text-sm">
                            <strong>RIB:</strong> 011 780 0000123456789 12
                          </p>
                          <p className="text-sm">
                            <strong>Bénéficiaire:</strong> KOUNOUZ SARL
                          </p>
                        </div>
                        <p className="text-xs text-muted-foreground">
                          Veuillez mentionner votre numéro de commande dans la référence du virement.
                        </p>
                      </CardContent>
                    </Card>
                  </TabsContent>
                </Tabs>
              </div>

              <div>
                <h3 className="text-base font-semibold mb-4 text-slate-700">Informations client</h3>
                <Card>
                  <CardContent className="p-4 space-y-4">
                    <div>
                      <Label htmlFor="email" className="text-xs font-medium">
                        Adresse e-mail
                      </Label>
                      <Input
                        id="email"
                        type="email"
                        placeholder="exemple@email.com"
                        className="mt-2 h-10 text-sm"
                        value={formData.email}
                        onChange={(e) => handleInputChange("email", e.target.value)}
                      />
                      {errors.email && <p className="text-xs text-red-500 mt-1">{errors.email}</p>}
                    </div>
                    <div>
                      <Label htmlFor="address" className="text-xs font-medium">
                        Adresse de livraison
                      </Label>
                      <Input
                        id="address"
                        placeholder="Adresse complète de livraison"
                        className="mt-2 h-10 text-sm"
                        value={formData.address}
                        onChange={(e) => handleInputChange("address", e.target.value)}
                      />
                    </div>
                  </CardContent>
                </Card>
              </div>
            </div>
          </div>

          <div className="lg:col-span-2 bg-slate-50 p-6">
            <div className="sticky top-0">
              <h3 className="text-base font-semibold mb-4 text-slate-700">Récapitulatif</h3>

              <Card className="mb-6">
                <CardContent className="p-4">
                  <div className="space-y-3">
                    {items.map((item) => (
                      <div key={`${item.id}-${item.size}`} className="flex justify-between items-start">
                        <div className="flex-1 pr-3">
                          <p className="font-medium text-xs leading-tight">{item.name}</p>
                          <p className="text-xs text-muted-foreground mt-1">
                            Taille {item.size} × {item.quantity}
                          </p>
                        </div>
                        <span className="font-semibold text-xs">{(item.price * item.quantity).toFixed(2)} DH</span>
                      </div>
                    ))}
                  </div>

                  <Separator className="my-4" />

                  <div className="flex justify-between items-center">
                    <span className="text-lg font-bold">Total</span>
                    <span className="text-xl font-bold text-teal-600">{total.toFixed(2)} DH</span>
                  </div>
                </CardContent>
              </Card>

              <Button
                onClick={handlePayment}
                disabled={isProcessing}
                className="w-full h-12 text-base font-semibold bg-teal-600 hover:bg-teal-700 text-white"
              >
                {isProcessing ? "Traitement..." : "Confirmer le paiement"}
              </Button>

              <p className="text-xs text-muted-foreground text-center mt-4 leading-relaxed">
                En confirmant votre commande, vous acceptez nos conditions générales de vente
              </p>
            </div>
          </div>
        </div>
      </DialogContent>
    </Dialog>
  )
}
