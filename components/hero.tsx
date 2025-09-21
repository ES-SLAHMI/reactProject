"use client"

import { useLanguage } from "@/hooks/use-language"
import { Button } from "@/components/ui/button"
import { ArrowRight, Sparkles } from "lucide-react"

export function Hero() {
  const { t, language } = useLanguage()

  return (
    <section className="relative min-h-[80vh] flex items-center justify-center overflow-hidden">
      <div
        className="absolute inset-0 bg-cover bg-center bg-no-repeat"
        style={{
          backgroundImage: `url('/hero-traditional-moroccan-clothing.jpg')`,
        }}
      >
        <div className="absolute inset-0 bg-gradient-to-r from-black/60 via-black/40 to-transparent" />
      </div>

      <div className="relative z-10 container mx-auto px-4 text-center">
        <div className="max-w-4xl mx-auto animate-fade-in-up">
          <div className="flex items-center justify-center gap-2 mb-6">
            <Sparkles className="w-6 h-6 text-accent" />
            <span className="text-accent font-medium tracking-wide uppercase text-sm">{t("hero.subtitle")}</span>
            <Sparkles className="w-6 h-6 text-accent" />
          </div>

          <h1 className="text-5xl md:text-7xl font-serif font-bold text-white mb-6 text-balance leading-tight">
            <span className="gradient-text">{t("hero.title")}</span>
          </h1>

          <p className="text-xl md:text-2xl text-white/90 mb-8 text-pretty max-w-2xl mx-auto leading-relaxed">
            {t("hero.description")}
          </p>

          <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
            <Button
              size="lg"
              className="luxury-button bg-primary hover:bg-primary/90 text-white px-8 py-4 text-lg font-medium rounded-full shadow-lg hover:shadow-xl transition-all duration-300 transform hover:scale-105"
            >
              {t("hero.cta")}
              <ArrowRight className="ml-2 w-5 h-5" />
            </Button>

            <Button
              variant="outline"
              size="lg"
              className="luxury-button border-2 border-white text-white hover:bg-white hover:text-foreground px-8 py-4 text-lg font-medium rounded-full backdrop-blur-sm bg-white/10 transition-all duration-300 transform hover:scale-105"
            >
              {t("hero.secondary_cta")}
            </Button>
          </div>
        </div>
      </div>

      <div className="absolute bottom-0 left-0 right-0 h-32 bg-gradient-to-t from-background to-transparent" />
      <div
        className="absolute top-0 right-0 w-1/3 h-full opacity-10 bg-cover bg-center"
        style={{
          backgroundImage: `url('/moroccan-textile-pattern.jpg')`,
        }}
      />
    </section>
  )
}
