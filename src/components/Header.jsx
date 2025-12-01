import { Menu, X } from "lucide-react";
import { useState } from "react";

export default function Header() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  return (
    <header className="fixed top-0 w-full bg-white/95 backdrop-blur-md z-50 border-b border-slate-200 shadow-sm">
      <nav className="max-w-7xl mx-auto px-6 lg:px-8">
        <div className="flex items-center justify-between h-20">
          {/* Logo */}
          <div className="flex items-center gap-3">
            <div>
              <div className="font-heading text-2xl font-bold text-navy-950">
                ITSS Recruitment
              </div>
              <div className="text-xs text-navy-700">Staffing & Recruiting</div>
            </div>
          </div>

          {/* Desktop Navigation */}
          <div className="hidden md:flex items-center gap-8">
            <a
              href="#services"
              className="text-navy-700 hover:text-azure-600 font-medium transition-colors"
            >
              Services
            </a>
            <a
              href="#about"
              className="text-navy-700 hover:text-azure-600 font-medium transition-colors"
            >
              About Us
            </a>
            <a
              href="#jobs"
              className="text-navy-700 hover:text-azure-600 font-medium transition-colors"
            >
              Jobs
            </a>
            <a
              href="#contact"
              className="text-navy-700 hover:text-azure-600 font-medium transition-colors"
            >
              Contact
            </a>
            <button className="px-6 py-2.5 bg-navy-950 hover:bg-navy-900 text-white font-semibold rounded-lg transition-colors duration-300">
              Post a Job
            </button>
          </div>

          {/* Mobile menu button */}
          <button
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className="md:hidden p-2 text-navy-950"
          >
            {mobileMenuOpen ? (
              <X className="w-6 h-6" />
            ) : (
              <Menu className="w-6 h-6" />
            )}
          </button>
        </div>

        {/* Mobile Navigation */}
        {mobileMenuOpen && (
          <div className="md:hidden py-4 space-y-4 border-t border-slate-200">
            <a
              href="#services"
              className="block text-navy-700 hover:text-azure-600 font-medium transition-colors"
            >
              Services
            </a>
            <a
              href="#about"
              className="block text-navy-700 hover:text-azure-600 font-medium transition-colors"
            >
              About Us
            </a>
            <a
              href="#jobs"
              className="block text-navy-700 hover:text-azure-600 font-medium transition-colors"
            >
              Jobs
            </a>
            <a
              href="#contact"
              className="block text-navy-700 hover:text-azure-600 font-medium transition-colors"
            >
              Contact
            </a>
            <button className="w-full px-6 py-2.5 bg-navy-950 hover:bg-navy-900 text-white font-semibold rounded-lg transition-colors duration-300">
              Post a Job
            </button>
          </div>
        )}
      </nav>
    </header>
  );
}
