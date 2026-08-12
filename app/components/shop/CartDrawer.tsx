"use client";

import { useCart } from "@/app/context/CartContext";
import { X, Trash2, ShoppingBag, ExternalLink, ArrowRight } from "lucide-react";
import Link from "next/link";

export default function CartDrawer() {
  const {
    cart,
    isCartOpen,
    setIsCartOpen,
    removeFromCart,
    clearCart,
    totalItems,
    totalEUR,
    totalHTG,
    getWhatsAppCartUrl,
  } = useCart();

  if (!isCartOpen) return null;

  return (
    <div className="fixed inset-0 z-50 overflow-hidden">
      {/* Backdrop overlay */}
      <div
        className="absolute inset-0 bg-black/60 backdrop-blur-sm transition-opacity animate-in fade-in duration-300"
        onClick={() => setIsCartOpen(false)}
      />

      <div className="fixed inset-y-0 right-0 max-w-full flex pl-10">
        <div className="w-screen max-w-md bg-white shadow-2xl flex flex-col justify-between">
          
          {/* Header */}
          <div className="p-6 border-b border-gray-100 flex items-center justify-between bg-white">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-xl bg-red-50 text-[#E30613] flex items-center justify-center font-bold">
                <ShoppingBag className="w-5 h-5" />
              </div>
              <div>
                <h2 className="text-lg font-black text-gray-900">Votre Panier</h2>
                <p className="text-xs text-gray-500">{totalItems} e-book(s) dans le panier</p>
              </div>
            </div>

            <button
              onClick={() => setIsCartOpen(false)}
              className="p-2 rounded-xl text-gray-400 hover:text-gray-900 hover:bg-gray-100 transition-colors"
              aria-label="Fermer le panier"
            >
              <X className="w-6 h-6" />
            </button>
          </div>

          {/* Cart Items List */}
          <div className="flex-1 overflow-y-auto p-6 space-y-4">
            {cart.length > 0 ? (
              cart.map((item) => (
                <div
                  key={item.ebook.id}
                  className="flex items-center gap-4 p-4 rounded-2xl border border-gray-100 bg-gray-50/50 hover:border-gray-200 transition-all"
                >
                  {/* Thumbnail Badge */}
                  <div
                    className="w-14 h-18 rounded-lg shrink-0 shadow-sm flex flex-col justify-center items-center p-2 text-center text-white"
                    style={{
                      background:
                        item.ebook.theme === "dark"
                          ? "linear-gradient(135deg, #111827 0%, #1f2937 100%)"
                          : "linear-gradient(135deg, #E30613 0%, #9b0410 100%)",
                      aspectRatio: "2/3",
                    }}
                  >
                    <span className="text-[9px] font-black uppercase leading-tight line-clamp-2">
                      {item.ebook.title}
                    </span>
                  </div>

                  {/* Details */}
                  <div className="flex-1 min-w-0">
                    <h3 className="text-sm font-bold text-gray-900 truncate">
                      {item.ebook.title}
                    </h3>
                    <p className="text-xs text-[#E30613] font-semibold">{item.ebook.subtitle}</p>
                    <div className="flex items-baseline gap-2 mt-1">
                      <span className="text-sm font-black text-gray-900">
                        {item.ebook.price} €
                      </span>
                      <span className="text-[11px] text-gray-400">
                        ({item.ebook.priceHTG.toLocaleString()} HTG)
                      </span>
                    </div>
                  </div>

                  {/* Remove Button */}
                  <button
                    onClick={() => removeFromCart(item.ebook.id)}
                    className="p-2 text-gray-400 hover:text-[#E30613] hover:bg-red-50 rounded-lg transition-colors"
                    title="Supprimer du panier"
                  >
                    <Trash2 className="w-4 h-4" />
                  </button>
                </div>
              ))
            ) : (
              <div className="py-16 text-center space-y-4">
                <div className="w-16 h-16 bg-gray-100 text-gray-400 rounded-full flex items-center justify-center mx-auto">
                  <ShoppingBag className="w-8 h-8" />
                </div>
                <div>
                  <h3 className="text-base font-bold text-gray-900">Votre panier est vide</h3>
                  <p className="text-xs text-gray-500 mt-1 max-w-xs mx-auto">
                    Découvrez nos e-books exclusifs et ajoutez-les à votre panier.
                  </p>
                </div>
                <Link
                  href="/shop"
                  onClick={() => setIsCartOpen(false)}
                  className="inline-flex items-center gap-2 bg-[#E30613] text-white px-5 py-2.5 rounded-xl font-bold text-xs hover:bg-[#c0040f] transition-all"
                >
                  Voir la boutique <ArrowRight className="w-4 h-4" />
                </Link>
              </div>
            )}
          </div>

          {/* Footer & Checkout CTAs */}
          {cart.length > 0 && (
            <div className="p-6 border-t border-gray-100 bg-white space-y-4">
              {/* Total Summary */}
              <div className="space-y-2">
                <div className="flex items-center justify-between text-sm">
                  <span className="text-gray-500 font-medium">Sous-total :</span>
                  <div className="text-right">
                    <span className="text-xl font-black text-gray-900">{totalEUR} €</span>
                    <span className="text-xs text-gray-400 ml-2">
                      ({totalHTG.toLocaleString()} HTG)
                    </span>
                  </div>
                </div>
                <div className="flex items-center justify-between text-[11px] text-gray-400 border-t border-gray-100 pt-2">
                  <span>Livraison :</span>
                  <span className="text-green-600 font-bold">Immédiate par e-mail / PDF</span>
                </div>
              </div>

              {/* Both Checkout Buttons */}
              <div className="space-y-2.5 pt-2">
                {/* CTA 1: Chariow (First ebook or direct link) */}
                <a
                  href={cart[0]?.ebook.chariowLink || "#"}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-full flex items-center justify-center gap-2 py-3.5 px-4 rounded-xl font-bold text-xs bg-[#E30613] hover:bg-[#c0040f] text-white shadow-md transition-all text-center"
                >
                  <ExternalLink className="w-4 h-4 shrink-0" />
                  Payer en ligne par carte ({totalEUR} €)
                </a>

                {/* CTA 2: WhatsApp (Pre-filled cart) */}
                <a
                  href={getWhatsAppCartUrl()}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-full flex items-center justify-center gap-2 py-3 px-4 rounded-xl font-bold text-xs bg-green-50 border border-green-200 text-green-700 hover:bg-green-100 transition-all text-center"
                >
                  <svg className="w-4 h-4 fill-current shrink-0 text-[#25d366]" viewBox="0 0 24 24">
                    <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z"/>
                  </svg>
                  Commander via WhatsApp ({totalHTG.toLocaleString()} HTG)
                </a>
              </div>

              {/* Clear cart button */}
              <button
                onClick={clearCart}
                className="w-full text-center text-xs text-gray-400 hover:text-gray-600 transition-colors pt-1"
              >
                Vider le panier
              </button>
            </div>
          )}

        </div>
      </div>
    </div>
  );
}
