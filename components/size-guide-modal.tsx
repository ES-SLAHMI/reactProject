"use client"

import { Dialog, DialogContent, DialogHeader, DialogTitle } from "@/components/ui/dialog"
import { useLanguage } from "@/hooks/use-language"

interface SizeGuideModalProps {
  isOpen: boolean
  onClose: () => void
}

export function SizeGuideModal({ isOpen, onClose }: SizeGuideModalProps) {
  const { t } = useLanguage()

  const sizeChart = [
    { size: "S", chest: "86-90", waist: "66-70", hips: "92-96" },
    { size: "M", chest: "90-94", waist: "70-74", hips: "96-100" },
    { size: "L", chest: "94-98", waist: "74-78", hips: "100-104" },
    { size: "XL", chest: "98-102", waist: "78-82", hips: "104-108" },
  ]

  return (
    <Dialog open={isOpen} onOpenChange={onClose}>
      <DialogContent className="max-w-2xl">
        <DialogHeader>
          <DialogTitle>Guide des Tailles</DialogTitle>
        </DialogHeader>

        <div className="space-y-6">
          <div>
            <h3 className="font-semibold mb-4">Tableau des Tailles (cm)</h3>
            <div className="overflow-x-auto">
              <table className="w-full border-collapse border border-slate-300">
                <thead>
                  <tr className="bg-slate-50">
                    <th className="border border-slate-300 p-3 text-left">Taille</th>
                    <th className="border border-slate-300 p-3 text-left">Poitrine</th>
                    <th className="border border-slate-300 p-3 text-left">Taille</th>
                    <th className="border border-slate-300 p-3 text-left">Hanches</th>
                  </tr>
                </thead>
                <tbody>
                  {sizeChart.map((row) => (
                    <tr key={row.size}>
                      <td className="border border-slate-300 p-3 font-medium">{row.size}</td>
                      <td className="border border-slate-300 p-3">{row.chest}</td>
                      <td className="border border-slate-300 p-3">{row.waist}</td>
                      <td className="border border-slate-300 p-3">{row.hips}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>

          <div className="space-y-4 text-sm text-muted-foreground">
            <div>
              <h4 className="font-medium text-foreground mb-2">Comment mesurer :</h4>
              <ul className="space-y-1">
                <li>
                  • <strong>Poitrine :</strong> Mesurez autour de la partie la plus large de votre poitrine
                </li>
                <li>
                  • <strong>Taille :</strong> Mesurez autour de votre taille naturelle
                </li>
                <li>
                  • <strong>Hanches :</strong> Mesurez autour de la partie la plus large de vos hanches
                </li>
              </ul>
            </div>

            <div>
              <h4 className="font-medium text-foreground mb-2">Conseils :</h4>
              <ul className="space-y-1">
                <li>• Prenez vos mesures sur des sous-vêtements</li>
                <li>• Utilisez un mètre ruban souple</li>
                <li>• En cas de doute entre deux tailles, choisissez la plus grande</li>
              </ul>
            </div>
          </div>
        </div>
      </DialogContent>
    </Dialog>
  )
}
