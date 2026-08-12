import { Trophy, Monitor, Settings, Lightbulb, BarChart2, Rocket, Brain, Globe } from "lucide-react";

const domains = [
  { icon: <Trophy className="w-6 h-6" />, label: "Leadership" },
  { icon: <Monitor className="w-6 h-6" />, label: "Transformation digitale" },
  { icon: <Settings className="w-6 h-6" />, label: "Management" },
  { icon: <Lightbulb className="w-6 h-6" />, label: "Innovation" },
  { icon: <BarChart2 className="w-6 h-6" />, label: "Finance" },
  { icon: <Rocket className="w-6 h-6" />, label: "Entrepreneuriat" },
  { icon: <Brain className="w-6 h-6" />, label: "Intelligence artificielle" },
  { icon: <Globe className="w-6 h-6" />, label: "Gouvernance" },
];

export default function Expertise() {
  return (
    <section className="py-20 bg-gray-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Heading */}
        <div className="text-center mb-14">
          <h2 className="text-3xl sm:text-4xl font-black text-gray-900">
            Nos domaines <span className="text-[#E30613]">d'expertise</span>
          </h2>
          <div className="mt-4 mx-auto w-14 h-1 bg-[#E30613] rounded-full" />
        </div>

        {/* Grid */}
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-5">
          {domains.map(({ icon, label }) => (
            <div
              key={label}
              className="group bg-white rounded-2xl p-6 flex flex-col items-center gap-4 text-center border border-gray-100 shadow-sm hover:shadow-md hover:border-red-200 hover:-translate-y-1 transition-all duration-300 cursor-pointer"
            >
              <div className="w-14 h-14 rounded-2xl bg-red-50 text-[#E30613] flex items-center justify-center group-hover:bg-[#E30613] group-hover:text-white transition-colors duration-300">
                {icon}
              </div>
              <p className="text-sm font-semibold text-gray-800 group-hover:text-[#E30613] transition-colors duration-200">
                {label}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
