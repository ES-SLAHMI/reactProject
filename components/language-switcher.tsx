"use client"

import { useState, useEffect } from "react"
import { Button } from "@/components/ui/button"
import { Globe } from "lucide-react"

export function LanguageSwitcher() {
  const [currentLang, setCurrentLang] = useState("fr")
  const [mounted, setMounted] = useState(false)

  useEffect(() => {
    setMounted(true)
    const savedLang = localStorage.getItem("language") || "fr"
    setCurrentLang(savedLang)
    document.documentElement.dir = savedLang === "ar" ? "rtl" : "ltr"
    document.documentElement.lang = savedLang
  }, [])

  const languages = [
    { code: "ar", name: "العربية", flag: "🇲🇦" },
    { code: "fr", name: "Français", flag: "🇫🇷" },
    { code: "en", name: "English", flag: "🇺🇸" },
  ]

  const handleLanguageChange = () => {
    const currentIndex = languages.findIndex((lang) => lang.code === currentLang)
    const nextIndex = (currentIndex + 1) % languages.length
    const nextLang = languages[nextIndex].code

    setCurrentLang(nextLang)

    // Direct DOM manipulation without context
    document.documentElement.dir = nextLang === "ar" ? "rtl" : "ltr"
    document.documentElement.lang = nextLang
    localStorage.setItem("language", nextLang)

    // Force page reload to apply changes
    window.location.reload()
  }

  if (!mounted) {
    return (
      <Button variant="ghost" size="sm" className="gap-2 text-slate-600 hover:text-slate-800">
        <Globe className="h-4 w-4" />
        <span>🇫🇷 Français</span>
      </Button>
    )
  }

  const currentLangData = languages.find((lang) => lang.code === currentLang)

  return (
    <Button
      variant="ghost"
      size="sm"
      onClick={handleLanguageChange}
      className="gap-2 text-slate-600 hover:text-slate-800"
    >
      <Globe className="h-4 w-4" />
      <span>
        {currentLangData?.flag} {currentLangData?.name}
      </span>
    </Button>
  )
}
