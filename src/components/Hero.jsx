import { ArrowRight, Award, Users, TrendingUp } from "lucide-react";

export default function Hero() {
  return (
    <section className="relative min-h-screen bg-linear-to-br from-navy-950 via-navy-900 to-navy-800 overflow-hidden">
      {/* Animated background elements */}
      <div className="absolute inset-0 opacity-10">
        <div className="absolute top-20 right-20 w-96 h-96 bg-azure-500 rounded-full blur-3xl"></div>
        <div className="absolute bottom-20 left-20 w-96 h-96 bg-gold-500 rounded-full blur-3xl"></div>
      </div>

      {/* Grid pattern overlay */}
      <div className="absolute inset-0 bg-[linear-gradient(rgba(255,255,255,0.03)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,0.03)_1px,transparent_1px)] bg-size-[64px_64px]"></div>

      <div className="relative max-w-7xl mx-auto px-6 lg:px-8 pt-32 pb-20">
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          {/* Left content */}
          <div className="opacity-0 animate-fade-in-up">
            <div className="inline-flex items-center gap-2 px-4 py-2 bg-navy-800/50 border border-azure-500/20 rounded-full text-azure-400 text-sm font-medium mb-6 backdrop-blur-sm">
              <Award className="w-4 h-4" />
              <span>Specialist Recruitment Excellence</span>
            </div>

            <h1 className="font-heading text-6xl lg:text-7xl font-bold text-white leading-tight mb-6">
              Your Gateway to
              <span className="block text-transparent bg-clip-text bg-linear-to-r from-azure-400 to-gold-400 mt-2">
                Executive Talent
              </span>
            </h1>

            <p className="text-xl text-slate-200 mb-8 leading-relaxed max-w-xl">
              Specialist recruitment across Executive Search, IT, Marketing, and
              Finance sectors. Connecting exceptional talent with outstanding
              opportunities throughout the UK.
            </p>

            <div className="flex flex-wrap gap-4 mb-12">
              <button className="group px-8 py-4 bg-linear-to-r from-azure-500 to-azure-600 hover:from-azure-600 hover:to-azure-700 text-white font-semibold rounded-lg transition-all duration-300 flex items-center gap-2 shadow-lg shadow-azure-500/25">
                View Open Roles
                <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
              </button>
              <button className="px-8 py-4 bg-white/5 hover:bg-white/10 backdrop-blur-sm text-white font-semibold rounded-lg transition-all duration-300 border border-white/10">
                Contact Us
              </button>
            </div>

            {/* Stats */}
            <div className="grid grid-cols-3 gap-8 opacity-0 animate-fade-in-up animation-delay-400">
              <div>
                <div className="text-3xl font-bold text-gold-400 mb-1">
                  4.6★
                </div>
                <div className="text-sm text-slate-300">Google Rating</div>
              </div>
              <div>
                <div className="text-3xl font-bold text-gold-400 mb-1">1K+</div>
                <div className="text-sm text-slate-300">Followers</div>
              </div>
              <div>
                <div className="text-3xl font-bold text-gold-400 mb-1">20+</div>
                <div className="text-sm text-slate-300">Team Members</div>
              </div>
            </div>
          </div>

          {/* Right content - Featured role card */}
          <div className="opacity-0 animate-fade-in-up animation-delay-600">
            <div className="bg-white rounded-2xl shadow-2xl p-8 backdrop-blur-sm border border-slate-200">
              <div className="flex items-start justify-between mb-6">
                <div>
                  <span className="inline-block px-3 py-1 bg-azure-50 text-azure-700 text-xs font-semibold rounded-full mb-3">
                    FEATURED ROLE
                  </span>
                  <h3 className="font-heading text-2xl font-bold text-navy-950 mb-2">
                    Front End Developer
                  </h3>
                  <p className="text-navy-700">Bradford (Hybrid)</p>
                </div>
                <div className="w-12 h-12 bg-linear-to-br from-azure-500 to-azure-600 rounded-xl flex items-center justify-center text-white font-bold shadow-lg">
                  IT
                </div>
              </div>

              <div className="space-y-4 mb-6">
                <div className="flex items-center gap-3 text-navy-700">
                  <TrendingUp className="w-5 h-5 text-gold-500" />
                  <span>Up to £35K + 25 days holiday</span>
                </div>
                <div className="flex items-center gap-3 text-navy-700">
                  <Users className="w-5 h-5 text-gold-500" />
                  <span>Private Healthcare & Pension</span>
                </div>
              </div>

              <div className="flex flex-wrap gap-2 mb-6">
                <span className="px-3 py-1 bg-slate-100 text-slate-700 text-sm rounded-full">
                  React
                </span>
                <span className="px-3 py-1 bg-slate-100 text-slate-700 text-sm rounded-full">
                  TypeScript
                </span>
                <span className="px-3 py-1 bg-slate-100 text-slate-700 text-sm rounded-full">
                  Tailwind CSS
                </span>
              </div>

              <button className="w-full py-3 bg-navy-950 hover:bg-navy-900 text-white font-semibold rounded-lg transition-colors duration-300">
                Apply Now
              </button>

              <div className="mt-6 pt-6 border-t border-slate-200">
                <p className="text-sm text-slate-600">
                  Posted 1 week ago • 2 applicants
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
