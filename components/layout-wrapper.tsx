"use client"

import type React from "react"

import { useLanguage } from "@/hooks/use-language"
import { useEffect } from "react"

interface LayoutWrapperProps {
  children: React.ReactNode
}

export function LayoutWrapper({ children }: LayoutWrapperProps) {
  const { language } = useLanguage()

  useEffect(() => {
    document.documentElement.dir = language === "ar" ? "rtl" : "ltr"
    document.documentElement.lang = language
  }, [language])

  return <div className={`language-transition ${language === "ar" ? "font-arabic" : "font-sans"}`}>{children}</div>
}
