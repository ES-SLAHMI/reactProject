"use client"

import { useState } from "react"
import Link from "next/link"
import { Search, ShoppingBag, Menu, X, Heart, User } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { CartModal } from "@/components/cart-modal"
import { LanguageSwitcher } from "@/components/language-switcher"

export function Header() {
  const [isMenuOpen, setIsMenuOpen] = useState(false)
  const [isCartOpen, setIsCartOpen] = useState(false)

  return (
    <>
      <div className="h-1 bg-gradient-to-r from-primary via-accent to-primary" />

      <header className="bg-white/95 backdrop-blur-md shadow-lg border-b border-border/50 sticky top-0 z-50">
        <div className="container mx-auto px-4">
          <div className="flex items-center justify-between py-3 text-sm border-b border-border/30">
            <div className="hidden md:flex items-center gap-6 text-muted-foreground">
              <span className="flex items-center gap-1">
                <span className="w-2 h-2 bg-green-500 rounded-full"></span>
                Livraison gratuite dès 500 MAD
              </span>
            </div>
            <div className="flex items-center gap-4">
              <LanguageSwitcher />
            </div>
          </div>

          <div className="flex items-center justify-between py-6">
            {/* Mobile menu button */}
            <Button
              variant="ghost"
              size="icon"
              className="md:hidden hover:bg-primary/10"
              onClick={() => setIsMenuOpen(!isMenuOpen)}
            >
              {isMenuOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
            </Button>

            <Link href="/" className="flex items-center group">
              <div className="text-3xl font-serif font-bold bg-gradient-to-r from-primary to-accent bg-clip-text text-transparent">
                KOUNOUZ
              </div>
              <div className="ml-2 w-2 h-2 bg-accent rounded-full group-hover:scale-125 transition-transform duration-300"></div>
            </Link>

            <nav className="hidden md:flex items-center gap-8">
              <Link
                href="/"
                className="text-foreground hover:text-primary transition-all duration-300 font-medium relative group"
              >
                Home
                <span className="absolute -bottom-1 left-0 w-0 h-0.5 bg-primary group-hover:w-full transition-all duration-300"></span>
              </Link>
              <Link
                href="/women"
                className="text-foreground hover:text-primary transition-all duration-300 font-medium relative group"
              >
                Women
                <span className="absolute -bottom-1 left-0 w-0 h-0.5 bg-primary group-hover:w-full transition-all duration-300"></span>
              </Link>
              <Link
                href="/men"
                className="text-foreground hover:text-primary transition-all duration-300 font-medium relative group"
              >
                Men
                <span className="absolute -bottom-1 left-0 w-0 h-0.5 bg-primary group-hover:w-full transition-all duration-300"></span>
              </Link>
            </nav>

            <div className="flex items-center gap-3">
              <div className="hidden lg:flex items-center gap-2 bg-muted/50 rounded-full px-4 py-2">
                <Search className="h-4 w-4 text-muted-foreground" />
                <Input
                  placeholder="Search"
                  className="w-64 border-0 bg-transparent focus-visible:ring-0 focus-visible:ring-offset-0"
                />
              </div>

              <Button variant="ghost" size="icon" className="relative hover:bg-primary/10 rounded-full">
                <Heart className="h-5 w-5" />
                <span className="absolute -top-1 -right-1 bg-accent text-white text-xs rounded-full h-4 w-4 flex items-center justify-center text-[10px]">
                  2
                </span>
              </Button>

              <Button variant="ghost" size="icon" className="hover:bg-primary/10 rounded-full">
                <User className="h-5 w-5" />
              </Button>

              <Button
                variant="ghost"
                size="icon"
                className="relative hover:bg-primary/10 rounded-full"
                onClick={() => setIsCartOpen(true)}
              >
                <ShoppingBag className="h-5 w-5" />
                {0 > 0 && (
                  <span className="absolute -top-1 -right-1 bg-primary text-white text-xs rounded-full h-5 w-5 flex items-center justify-center font-medium">
                    {0}
                  </span>
                )}
              </Button>
            </div>
          </div>

          {isMenuOpen && (
            <nav className="md:hidden py-6 border-t border-border/30 bg-muted/20 rounded-lg mb-4">
              <div className="flex flex-col gap-4">
                <Link
                  href="/"
                  className="text-foreground hover:text-primary transition-colors font-medium px-4 py-2 rounded-lg hover:bg-primary/10"
                >
                  Home
                </Link>
                <Link
                  href="/women"
                  className="text-foreground hover:text-primary transition-colors font-medium px-4 py-2 rounded-lg hover:bg-primary/10"
                >
                  Women
                </Link>
                <Link
                  href="/men"
                  className="text-foreground hover:text-primary transition-colors font-medium px-4 py-2 rounded-lg hover:bg-primary/10"
                >
                  Men
                </Link>
                <div className="flex items-center gap-2 mt-4 px-4">
                  <div className="flex items-center gap-2 bg-background rounded-full px-4 py-2 flex-1">
                    <Search className="h-4 w-4 text-muted-foreground" />
                    <Input
                      placeholder="Search"
                      className="border-0 bg-transparent focus-visible:ring-0 focus-visible:ring-offset-0"
                    />
                  </div>
                </div>
              </div>
            </nav>
          )}
        </div>
      </header>

      <CartModal isOpen={isCartOpen} onClose={() => setIsCartOpen(false)} />
    </>
  )
}
