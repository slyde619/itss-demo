import { MapPin, Phone, Mail, Linkedin, Facebook } from "lucide-react";

export default function Contact() {
  return (
    <section id="contact" className="py-24 bg-white">
      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        <div className="grid lg:grid-cols-2 gap-16 items-start">
          {/* Left side - Contact info */}
          <div>
            <h2 className="font-heading text-5xl font-bold text-navy-950 mb-6">
              Let's Connect
            </h2>
            <p className="text-xl text-navy-700 mb-12 leading-relaxed">
              Whether you're seeking your next career move or looking to hire
              exceptional talent, we're here to help.
            </p>

            <div className="space-y-6 mb-12">
              <div className="flex items-start gap-4">
                <div className="w-12 h-12 bg-azure-50 rounded-xl flex items-center justify-center shrink-0">
                  <MapPin className="w-6 h-6 text-azure-600" />
                </div>
                <div>
                  <h4 className="font-semibold text-navy-950 mb-1">
                    Office Location
                  </h4>
                  <p className="text-navy-700">
                    1, Churchgates, The Wilderness
                  </p>
                  <p className="text-navy-700">Berkhamsted HP4 2UB</p>
                  <p className="text-navy-700">United Kingdom</p>
                </div>
              </div>

              <div className="flex items-start gap-4">
                <div className="w-12 h-12 bg-gold-50 rounded-xl flex items-center justify-center shrink-0">
                  <Phone className="w-6 h-6 text-gold-600" />
                </div>
                <div>
                  <h4 className="font-semibold text-navy-950 mb-1">Phone</h4>
                  <a
                    href="tel:+441923634547"
                    className="text-azure-600 hover:text-azure-700 transition-colors"
                  >
                    +44 1923 634547
                  </a>
                </div>
              </div>

              <div className="flex items-start gap-4">
                <div className="w-12 h-12 bg-azure-50 rounded-xl flex items-center justify-center shrink-0">
                  <Mail className="w-6 h-6 text-azure-600" />
                </div>
                <div>
                  <h4 className="font-semibold text-navy-950 mb-1">
                    Business Hours
                  </h4>
                  <p className="text-navy-700">
                    Monday - Friday: 9:00 AM - 5:30 PM
                  </p>
                  <p className="text-slate-500 text-sm mt-1">
                    Closed on weekends
                  </p>
                </div>
              </div>
            </div>

            {/* Social Links */}
            <div>
              <h4 className="font-semibold text-navy-950 mb-4">Follow Us</h4>
              <div className="flex gap-3">
                <a
                  href="https://www.linkedin.com/company/itss-recruitment"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-12 h-12 bg-navy-950 hover:bg-navy-900 rounded-xl flex items-center justify-center transition-colors duration-300"
                >
                  <Linkedin className="w-5 h-5 text-white" />
                </a>
                <a
                  href="#"
                  className="w-12 h-12 bg-navy-950 hover:bg-navy-900 rounded-xl flex items-center justify-center transition-colors duration-300"
                >
                  <Facebook className="w-5 h-5 text-white" />
                </a>
              </div>
            </div>
          </div>

          {/* Right side - Contact form */}
          <div className="bg-slate-50 rounded-2xl p-8 lg:p-10 border border-slate-200">
            <h3 className="font-heading text-3xl font-bold text-navy-950 mb-6">
              Send Us a Message
            </h3>
            <form className="space-y-6">
              <div>
                <label
                  htmlFor="name"
                  className="block text-sm font-semibold text-navy-950 mb-2"
                >
                  Full Name
                </label>
                <input
                  type="text"
                  id="name"
                  className="w-full px-4 py-3 rounded-lg border border-slate-300 focus:border-azure-500 focus:ring-2 focus:ring-azure-200 outline-none transition-all"
                  placeholder="John Livingstone"
                />
              </div>

              <div>
                <label
                  htmlFor="email"
                  className="block text-sm font-semibold text-navy-950 mb-2"
                >
                  Email Address
                </label>
                <input
                  type="email"
                  id="email"
                  className="w-full px-4 py-3 rounded-lg border border-slate-300 focus:border-azure-500 focus:ring-2 focus:ring-azure-200 outline-none transition-all"
                  placeholder="email@example.com"
                />
              </div>

              <div>
                <label
                  htmlFor="phone"
                  className="block text-sm font-semibold text-navy-950 mb-2"
                >
                  Phone Number
                </label>
                <input
                  type="tel"
                  id="phone"
                  className="w-full px-4 py-3 rounded-lg border border-slate-300 focus:border-azure-500 focus:ring-2 focus:ring-azure-200 outline-none transition-all"
                  placeholder="+44 7xxx xxxxxx"
                />
              </div>

              <div>
                <label
                  htmlFor="interest"
                  className="block text-sm font-semibold text-navy-950 mb-2"
                >
                  I'm interested in
                </label>
                <select
                  id="interest"
                  className="w-full px-4 py-3 rounded-lg border border-slate-300 focus:border-azure-500 focus:ring-2 focus:ring-azure-200 outline-none transition-all"
                >
                  <option>Finding a job</option>
                  <option>Hiring talent</option>
                  <option>Managed recruitment service</option>
                  <option>General inquiry</option>
                </select>
              </div>

              <div>
                <label
                  htmlFor="message"
                  className="block text-sm font-semibold text-navy-950 mb-2"
                >
                  Message
                </label>
                <textarea
                  id="message"
                  rows="4"
                  className="w-full px-4 py-3 rounded-lg border border-slate-300 focus:border-azure-500 focus:ring-2 focus:ring-azure-200 outline-none transition-all resize-none"
                  placeholder="Tell us about your requirements..."
                ></textarea>
              </div>

              <button
                type="submit"
                className="w-full py-4 bg-linear-to-r from-azure-500 to-azure-600 hover:from-azure-600 hover:to-azure-700 text-white font-semibold rounded-lg transition-all duration-300 shadow-lg shadow-azure-500/25"
              >
                Send Message
              </button>
            </form>
          </div>
        </div>
      </div>
    </section>
  );
}
