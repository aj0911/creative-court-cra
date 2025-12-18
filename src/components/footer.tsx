import { Link } from "react-router-dom"
import { Scale, Mail, Phone, MapPin } from "lucide-react"

export function Footer() {
  const currentYear = new Date().getFullYear()

  const footerLinks = {
    services: [
      { label: "File a Case", href: "/file-case" },
      { label: "Track Case", href: "/case-tracking" },
      { label: "Legal Aid", href: "/legal-aid" },
      { label: "Resources", href: "/resources" },
    ],
    company: [
      { label: "About Us", href: "/about" },
      { label: "Contact", href: "/contact" },
      { label: "Careers", href: "/careers" },
    ],
    legal: [
      { label: "Privacy Policy", href: "/privacy-policy" },
      { label: "Terms of Service", href: "/terms-of-service" },
      { label: "Accessibility", href: "/accessibility" },
    ],
  }

  return (
    <footer className="bg-slate-900 text-white" role="contentinfo">
      {/* Main Footer */}
      <div className="max-w-7xl mx-auto px-6 lg:px-8 py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-12 lg:gap-8">
          {/* Brand */}
          <div className="lg:col-span-2">
            <Link to="/" className="flex items-center gap-2.5 mb-6">
              <div className="w-10 h-10 rounded-xl bg-indigo-600 flex items-center justify-center">
                <Scale className="h-5 w-5 text-white" />
              </div>
              <span className="text-lg font-semibold">Justice Portal</span>
            </Link>
            <p className="text-slate-400 leading-relaxed mb-6 max-w-sm">
              Making justice accessible to everyone through technology. Our platform serves all citizens equally.
            </p>
            
            {/* Contact */}
            <div className="space-y-3 text-sm">
              <a href="tel:1-800-123-4567" className="flex items-center gap-3 text-slate-400 hover:text-white transition-colors">
                <Phone className="h-4 w-4 flex-shrink-0" />
                <span>1-800-123-4567</span>
              </a>
              <a href="mailto:support@justiceportal.gov" className="flex items-center gap-3 text-slate-400 hover:text-white transition-colors">
                <Mail className="h-4 w-4 flex-shrink-0" />
                <span className="break-all">support@justiceportal.gov</span>
              </a>
              <div className="flex items-center gap-3 text-slate-400">
                <MapPin className="h-4 w-4 flex-shrink-0" />
                <span>123 Justice Street, Legal District</span>
              </div>
            </div>
          </div>

          {/* Services */}
          <div>
            <h3 className="font-semibold text-white mb-4">Services</h3>
            <ul className="space-y-3">
              {footerLinks.services.map((item) => (
                <li key={item.label}>
                  <Link to={item.href} className="text-slate-400 hover:text-white text-sm transition-colors">
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Company */}
          <div>
            <h3 className="font-semibold text-white mb-4">Company</h3>
            <ul className="space-y-3">
              {footerLinks.company.map((item) => (
                <li key={item.label}>
                  <Link to={item.href} className="text-slate-400 hover:text-white text-sm transition-colors">
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Legal */}
          <div>
            <h3 className="font-semibold text-white mb-4">Legal</h3>
            <ul className="space-y-3">
              {footerLinks.legal.map((item) => (
                <li key={item.label}>
                  <Link to={item.href} className="text-slate-400 hover:text-white text-sm transition-colors">
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>

      {/* Bottom Bar */}
      <div className="border-t border-slate-800">
        <div className="max-w-7xl mx-auto px-6 lg:px-8 py-6">
          <div className="flex flex-col md:flex-row items-center justify-between gap-4">
            <p className="text-slate-500 text-sm">
              © {currentYear} Justice Portal. All rights reserved.
            </p>
            <p className="text-slate-500 text-sm">
              Built for equal access to justice
            </p>
          </div>
        </div>
      </div>
    </footer>
  )
}
