"use client";

const partners = [
  { name: "Orange", logo: null, text: "orange" },
  { name: "FAO", logo: null, text: "FAO" },
  { name: "Deloitte", logo: null, text: "Deloitte." },
  { name: "The World Bank", logo: null, text: "THE WORLD BANK" },
  { name: "GIZ", logo: null, text: "giz" },
  { name: "Ministère des Finances", logo: null, text: "MIN. FINANCES" },
  { name: "EC-PME", logo: null, text: "EC-PME" },
];

export default function Partners() {
  return (
    <section className="py-14 bg-white border-t border-gray-100">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <p className="text-center text-xs font-bold uppercase tracking-widest text-gray-400 mb-10">
          Ils nous font confiance
        </p>
        <div className="flex flex-wrap items-center justify-center gap-10 sm:gap-14">
          {partners.map(({ name, text }) => (
            <div
              key={name}
              className="text-gray-400 hover:text-gray-700 transition-colors duration-200 font-bold text-lg sm:text-xl tracking-tight"
              title={name}
            >
              {text}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
