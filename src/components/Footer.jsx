import { Linkedin, Facebook, Mail, Phone } from "lucide-react";

export default function Footer() {
  return (
    <footer className="bg-navy-950 text-white">
      <div className="max-w-7xl mx-auto px-6 lg:px-8 py-16">
        <div className="grid md:grid-cols-4 gap-12 mb-12">
          {/* Company Info */}
          <div className="md:col-span-2">
            <div className="flex items-center gap-3 mb-4">
              <div className="w-12 h-12 bg-linear-to-br from-azure-500 to-azure-600 rounded-xl flex items-center justify-center">
                <span className="text-white font-bold text-xl">IT</span>
              </div>
              <div>
                <div className="font-heading text-xl font-bold">
                  ITSS Recruitment
                </div>
                <div className="text-xs text-slate-400">
                  Specialist Executive Search
                </div>
              </div>
            </div>
            <p className="text-slate-300 mb-6 max-w-md">
              A specialist boutique recruiter within Executive Search, IT,
              Marketing, and Finance sectors throughout the UK.
            </p>
            <div className="flex gap-3">
              <a
                href="https://www.linkedin.com/company/itss-recruitment"
                target="_blank"
                rel="noopener noreferrer"
                className="w-10 h-10 bg-navy-900 hover:bg-navy-800 rounded-lg flex items-center justify-center transition-colors"
              >
                <Linkedin className="w-5 h-5" />
              </a>
              <a
                href="#"
                className="w-10 h-10 bg-navy-900 hover:bg-navy-800 rounded-lg flex items-center justify-center transition-colors"
              >
                <Facebook className="w-5 h-5" />
              </a>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="font-semibold text-lg mb-4">Quick Links</h4>
            <ul className="space-y-3">
              <li>
                <a
                  href="#services"
                  className="text-slate-300 hover:text-white transition-colors"
                >
                  Our Services
                </a>
              </li>
              <li>
                <a
                  href="#jobs"
                  className="text-slate-300 hover:text-white transition-colors"
                >
                  Current Jobs
                </a>
              </li>
              <li>
                <a
                  href="#about"
                  className="text-slate-300 hover:text-white transition-colors"
                >
                  About Us
                </a>
              </li>
              <li>
                <a
                  href="#testimonials"
                  className="text-slate-300 hover:text-white transition-colors"
                >
                  Testimonials
                </a>
              </li>
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h4 className="font-semibold text-lg mb-4">Contact</h4>
            <ul className="space-y-3">
              <li className="flex items-start gap-2 text-slate-300">
                <Phone className="w-5 h-5 shrink-0 mt-0.5" />
                <a
                  href="tel:+441923634547"
                  className="hover:text-white transition-colors"
                >
                  +44 1923 634547
                </a>
              </li>
              <li className="flex items-start gap-2 text-slate-300">
                <Mail className="w-5 h-5 shrink-0 mt-0.5" />
                <span>Berkhamsted, Hertfordshire</span>
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="pt-8 border-t border-navy-800 flex flex-col md:flex-row justify-between items-center gap-4 text-sm text-slate-400">
          <p>
            &copy; {new Date().getFullYear()} ITSS Recruitment. All rights
            reserved.
          </p>
          <div className="flex gap-6">
            <a href="#" className="hover:text-white transition-colors">
              Privacy Policy
            </a>
            <a href="#" className="hover:text-white transition-colors">
              Terms of Service
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}
