import { Briefcase, Code, TrendingUp, PieChart } from "lucide-react";

const services = [
  {
    icon: Briefcase,
    title: "Executive Search",
    description:
      "Strategic leadership recruitment for C-suite and senior management positions across all sectors.",
    color: "from-azure-500 to-azure-600",
  },
  {
    icon: Code,
    title: "IT Recruitment",
    description:
      "Permanent and contract placements for software developers, architects, and technical specialists.",
    color: "from-gold-500 to-gold-600",
  },
  {
    icon: TrendingUp,
    title: "Marketing Roles",
    description:
      "Digital marketing, brand management, and creative professionals for innovative companies.",
    color: "from-azure-400 to-azure-500",
  },
  {
    icon: PieChart,
    title: "Finance Positions",
    description:
      "Accountancy, financial analysis, and corporate finance experts for growing organizations.",
    color: "from-gold-400 to-gold-500",
  },
];

export default function Services() {
  return (
    <section id="services" className="py-24 bg-slate-50">
      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="font-heading text-5xl font-bold text-navy-950 mb-4">
            Specialist Recruitment
          </h2>
          <p className="text-xl text-navy-700 max-w-2xl mx-auto">
            Boutique recruitment services across four core sectors, delivering
            exceptional talent to exceptional companies.
          </p>
        </div>

        <div className="grid md:grid-cols-2 gap-8">
          {services.map((service, index) => {
            const Icon = service.icon;
            return (
              <div
                key={index}
                className="group bg-white rounded-2xl p-8 shadow-sm hover:shadow-xl transition-all duration-500 border border-slate-200 hover:border-azure-200 opacity-0 animate-fade-in-up"
                style={{ animationDelay: `${index * 0.15}s` }}
              >
                <div
                  className={`w-16 h-16 bg-linear-to-br ${service.color} rounded-xl flex items-center justify-center mb-6 group-hover:scale-110 transition-transform duration-300 shadow-lg`}
                >
                  <Icon className="w-8 h-8 text-white" />
                </div>
                <h3 className="font-heading text-2xl font-bold text-navy-950 mb-3">
                  {service.title}
                </h3>
                <p className="text-navy-700 leading-relaxed">
                  {service.description}
                </p>
              </div>
            );
          })}
        </div>

        {/* Managed Service CTA */}
        <div className="mt-16 bg-linear-to-r from-navy-950 to-navy-900 rounded-2xl p-12 text-center relative overflow-hidden">
          <div className="absolute inset-0 opacity-10">
            <div className="absolute top-0 right-0 w-64 h-64 bg-azure-500 rounded-full blur-3xl"></div>
            <div className="absolute bottom-0 left-0 w-64 h-64 bg-gold-500 rounded-full blur-3xl"></div>
          </div>
          <div className="relative">
            <h3 className="font-heading text-3xl font-bold text-white mb-4">
              Fully Managed Recruitment Service
            </h3>
            <p className="text-slate-300 text-lg mb-8 max-w-2xl mx-auto">
              Complete recruitment solutions with response handling. We partner
              with leading companies for all their talent acquisition needs.
            </p>
            <button className="px-8 py-4 bg-white text-navy-950 font-semibold rounded-lg hover:bg-slate-100 transition-colors duration-300">
              Learn More About Our Services
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
