"use client"

import { MessageCircle } from "lucide-react"
import { Button } from "@/components/ui/button"
import { useLanguage } from "@/hooks/use-language"

interface WhatsAppButtonProps {
  message?: string
  phoneNumber?: string
  className?: string
  variant?: "floating" | "inline"
  productName?: string
  productPrice?: number
}

export function WhatsAppButton({
  message,
  phoneNumber = "+212680118682",
  className = "",
  variant = "inline",
  productName,
  productPrice,
}: WhatsAppButtonProps) {
  const { language } = useLanguage()

  const getDefaultMessage = () => {
    if (productName && productPrice) {
      const messages = {
        ar: `مرحبا! أنا مهتم بهذا المنتج: ${productName} - ${productPrice} درهم`,
        fr: `Bonjour! Je suis intéressé(e) par ce produit: ${productName} - ${productPrice} DH`,
        en: `Hello! I'm interested in this product: ${productName} - ${productPrice} DH`,
      }
      return messages[language]
    }

    const messages = {
      ar: "مرحبا! أنا مهتم بمنتجاتكم",
      fr: "Bonjour! Je suis intéressé(e) par vos produits",
      en: "Hello! I'm interested in your products",
    }
    return messages[language]
  }

  const handleWhatsAppClick = () => {
    const finalMessage = message || getDefaultMessage()
    const encodedMessage = encodeURIComponent(finalMessage)
    const whatsappUrl = `https://wa.me/${phoneNumber}?text=${encodedMessage}`
    window.open(whatsappUrl, "_blank")
  }

  if (variant === "floating") {
    return (
      <Button
        onClick={handleWhatsAppClick}
        className={`fixed bottom-6 right-6 z-50 h-14 w-14 rounded-full bg-green-500 hover:bg-green-600 text-white shadow-lg hover:shadow-xl transition-all duration-300 animate-whatsapp-pulse ${className}`}
        size="icon"
        title="Contactez-nous sur WhatsApp"
      >
        <MessageCircle className="h-6 w-6" />
      </Button>
    )
  }

  const buttonText = {
    ar: "واتساب",
    fr: "WhatsApp",
    en: "WhatsApp",
  }

  return (
    <Button onClick={handleWhatsAppClick} className={`bg-green-500 hover:bg-green-600 text-white gap-2 ${className}`}>
      <MessageCircle className="h-4 w-4" />
      {buttonText[language]}
    </Button>
  )
}
