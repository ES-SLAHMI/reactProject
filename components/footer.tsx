"use client"

import Link from "next/link"
import { useLanguage } from "@/hooks/use-language"
import { Input } from "@/components/ui/input"
import { Button } from "@/components/ui/button"
import { Mail, Phone, MapPin, Facebook, Instagram, Twitter, Youtube } from "lucide-react"

export function Footer() {
  const { t } = useLanguage()

  return (
    <footer className="bg-gradient-to-br from-slate-900 via-slate-800 to-slate-900 text-white relative overflow-hidden">
      <div className="absolute inset-0 opacity-5">
        <div className="absolute top-0 left-0 w-96 h-96 bg-primary rounded-full blur-3xl"></div>
        <div className="absolute bottom-0 right-0 w-96 h-96 bg-accent rounded-full blur-3xl"></div>
      </div>

      <div className="container mx-auto px-4 py-16 relative z-10">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12">
          <div className="lg:col-span-1">
            <div className="flex items-center mb-6">
              <h3 className="text-3xl font-serif font-bold bg-gradient-to-r from-white to-slate-300 bg-clip-text text-transparent">
                KOUNOUZ
              </h3>
              <div className="ml-2 w-2 h-2 bg-accent rounded-full"></div>
            </div>
            <p className="text-slate-300 text-sm leading-relaxed mb-6">
              Votre destination pour la mode traditionnelle marocaine de qualité. Découvrez l'élégance authentique avec
              nos créations uniques.
            </p>

            <div className="space-y-3">
              <div className="flex items-center gap-3 text-sm text-slate-300">
                <Phone className="w-4 h-4 text-accent" />
                <span>+212 680-118682</span>
              </div>
              <div className="flex items-center gap-3 text-sm text-slate-300">
                <Mail className="w-4 h-4 text-accent" />
                <span>contact@kounouz.ma</span>
              </div>
              <div className="flex items-center gap-3 text-sm text-slate-300">
                <MapPin className="w-4 h-4 text-accent" />
                <span>Casablanca, Maroc</span>
              </div>
            </div>
          </div>

          <div>
            <h4 className="font-serif font-semibold text-lg mb-6 text-white">Nos Magasins</h4>
            <ul className="space-y-3">
              {[
                { city: "Casablanca", address: "Boulevard Mohammed V" },
                { city: "Rabat", address: "Avenue Allal Ben Abdellah" },
                { city: "Marrakech", address: "Place Jemaa el-Fna" },
                { city: "Fès", address: "Médina, Rue Talaa Kebira" },
              ].map((store, index) => (
                <li key={index}>
                  <Link href="#" className="group block">
                    <div className="text-white font-medium group-hover:text-accent transition-colors">{store.city}</div>
                    <div className="text-slate-400 text-sm group-hover:text-slate-300 transition-colors">
                      {store.address}
                    </div>
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h4 className="font-serif font-semibold text-lg mb-6 text-white">Service Client</h4>
            <ul className="space-y-3">
              {[
                { label: "FAQ", href: "#" },
                { label: "Guide des tailles", href: "#" },
                { label: "Livraison & Retours", href: "#" },
                { label: "Politique de confidentialité", href: "#" },
                { label: "Conditions générales", href: "#" },
                { label: "Contact", href: "#" },
              ].map((link, index) => (
                <li key={index}>
                  <Link
                    href={link.href}
                    className="text-slate-300 hover:text-white transition-colors text-sm hover:translate-x-1 transform duration-200 inline-block"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h4 className="font-serif font-semibold text-lg mb-6 text-white">Newsletter</h4>
            <p className="text-slate-300 text-sm mb-6 leading-relaxed">
              Inscrivez-vous pour recevoir nos dernières collections et offres exclusives.
            </p>
            <div className="space-y-4">
              <div className="flex gap-2">
                <Input
                  placeholder="Votre email"
                  className="bg-slate-800/50 border-slate-600 text-white placeholder:text-slate-400 focus:border-accent"
                />
                <Button className="bg-accent hover:bg-accent/90 text-white px-6">OK</Button>
              </div>

              <div className="pt-4">
                <p className="text-slate-400 text-sm mb-3">Suivez-nous</p>
                <div className="flex gap-3">
                  {[
                    { icon: Facebook, href: "#" },
                    { icon: Instagram, href: "#" },
                    { icon: Twitter, href: "#" },
                    { icon: Youtube, href: "#" },
                  ].map((social, index) => (
                    <Link
                      key={index}
                      href={social.href}
                      className="w-10 h-10 bg-slate-800/50 rounded-full flex items-center justify-center hover:bg-accent hover:scale-110 transition-all duration-300"
                    >
                      <social.icon className="w-4 h-4" />
                    </Link>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>

        <div className="border-t border-slate-700 mt-12 pt-8">
          <div className="flex flex-col lg:flex-row justify-between items-center gap-6">
            <div className="flex flex-col sm:flex-row items-center gap-4 text-slate-400 text-sm">
              <p>© 2024 Kounouz. Tous droits réservés.</p>
              <div className="flex items-center gap-4">
                <Link href="#" className="hover:text-white transition-colors">
                  Mentions légales
                </Link>
                <Link href="#" className="hover:text-white transition-colors">
                  Cookies
                </Link>
              </div>
            </div>

            <div className="flex items-center gap-6">
              <span className="text-slate-400 text-sm">Paiement 100% sécurisé</span>
              <div className="flex gap-2">
                <div className="w-10 h-6 bg-gradient-to-r from-blue-600 to-blue-800 rounded flex items-center justify-center text-white text-xs font-bold">
                  VISA
                </div>
                <div className="w-10 h-6 bg-gradient-to-r from-red-600 to-orange-600 rounded flex items-center justify-center text-white text-xs font-bold">
                  MC
                </div>
                <div className="w-10 h-6 bg-gradient-to-r from-blue-800 to-blue-900 rounded flex items-center justify-center text-white text-xs font-bold">
                  PP
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </footer>
  )
}
