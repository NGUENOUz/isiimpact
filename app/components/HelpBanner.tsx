import Link from "next/link";
import { Headphones, ArrowRight } from "lucide-react";

export default function HelpBanner() {
  return (
    <section className="py-10 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="bg-red-50/60 border border-red-100 rounded-2xl p-6 sm:p-8 flex flex-col sm:flex-row items-center justify-between gap-6">
          <div className="flex items-center gap-5">
            <div className="w-14 h-14 rounded-full bg-[#E30613] text-white flex items-center justify-center shrink-0 shadow-md">
              <Headphones className="w-7 h-7" />
            </div>
            <div>
              <h3 className="font-bold text-lg text-gray-900">
                Besoin d'aide pour prendre rendez-vous ?
              </h3>
              <p className="text-xs text-gray-600 mt-1">
                Notre équipe est à votre disposition pour vous accompagner et répondre à vos questions.
              </p>
            </div>
          </div>

          <Link
            href="/contact"
            className="border-2 border-[#E30613] text-[#E30613] hover:bg-[#E30613] hover:text-white px-6 py-2.5 rounded-xl font-bold text-xs transition-all duration-200 shadow-sm flex items-center gap-2 shrink-0"
          >
            <span>Nous contacter</span>
            <ArrowRight className="w-4 h-4" />
          </Link>
        </div>
      </div>
    </section>
  );
}
