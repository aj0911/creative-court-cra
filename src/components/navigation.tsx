import { useState, useEffect } from "react"
import { Link, useLocation } from "react-router-dom"
import { Button } from "@/components/ui/button"
import { Scale, ArrowRight, Menu, X } from "lucide-react"

export function Navigation() {
  const [isMenuOpen, setIsMenuOpen] = useState(false)
  const [isScrolled, setIsScrolled] = useState(false)
  const location = useLocation()

  // Check if we're on the homepage (which has dark hero)
  const isHomePage = location.pathname === "/"
  
  // Determine if header should have light text (transparent on dark hero)
  const isTransparentOnDark = !isScrolled && isHomePage

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 10)
    }
    window.addEventListener("scroll", handleScroll)
    return () => window.removeEventListener("scroll", handleScroll)
  }, [])

  const navItems = [
    { href: "/", label: "Home" },
    { href: "/services", label: "Services" },
    { href: "/case-tracking", label: "Track Case" },
    { href: "/resources", label: "Resources" },
    { href: "/contact", label: "Contact" },
  ]

  const isActive = (href: string) => {
    if (href === "/") return location.pathname === "/"
    return location.pathname.startsWith(href)
  }

  return (
    <nav
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        isScrolled 
          ? "bg-white shadow-sm border-b border-slate-200" 
          : "bg-transparent"
      }`}
      aria-label="Main navigation"
    >
      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        <div className="flex items-center justify-between h-16 lg:h-20">
          {/* Logo */}
          <Link to="/" className="flex items-center gap-2.5 group">
            <div className={`flex items-center justify-center w-10 h-10 rounded-xl transition-colors ${
              isTransparentOnDark 
                ? "bg-white/20 group-hover:bg-white/30" 
                : "bg-indigo-600 group-hover:bg-indigo-700"
            }`}>
              <Scale className="h-5 w-5 text-white" aria-hidden="true" />
            </div>
            <div className="flex flex-col">
              <span className={`text-lg font-semibold tracking-tight transition-colors ${
                isTransparentOnDark ? "text-white" : "text-slate-900"
              }`}>
                Justice Portal
              </span>
              <span className={`text-[10px] font-medium tracking-wider uppercase hidden sm:block transition-colors ${
                isTransparentOnDark ? "text-white/70" : "text-slate-500"
              }`}>
                Digital Court Services
              </span>
            </div>
          </Link>

          {/* Desktop Navigation */}
          <div className="hidden lg:flex items-center gap-1">
            {navItems.map((item) => {
              const active = isActive(item.href)
              return (
                <Link
                  key={item.href}
                  to={item.href}
                  className={`px-4 py-2 rounded-lg text-sm font-medium transition-colors ${
                    isTransparentOnDark
                      ? active
                        ? "text-white bg-white/20"
                        : "text-white/80 hover:text-white hover:bg-white/10"
                      : active
                        ? "text-indigo-600 bg-indigo-50"
                        : "text-slate-600 hover:text-slate-900 hover:bg-slate-100"
                  }`}
                >
                  {item.label}
                </Link>
              )
            })}
          </div>

          {/* CTA Button */}
          <div className="hidden lg:flex items-center gap-4">
            <Button 
              className={`rounded-lg px-5 h-10 font-medium transition-all ${
                isTransparentOnDark
                  ? "bg-white text-indigo-600 hover:bg-white/90 shadow-lg"
                  : "bg-indigo-600 hover:bg-indigo-700 text-white shadow-sm hover:shadow"
              }`}
              asChild
            >
              <Link to="/file-case" className="flex items-center gap-2">
                File a Case
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </Link>
            </Button>
          </div>

          {/* Mobile Menu Button */}
          <button
            className={`lg:hidden p-2 rounded-lg transition-colors ${
              isTransparentOnDark 
                ? "hover:bg-white/10" 
                : "hover:bg-slate-100"
            }`}
            onClick={() => setIsMenuOpen(!isMenuOpen)}
            aria-expanded={isMenuOpen}
            aria-label="Toggle menu"
          >
            {isMenuOpen ? (
              <X className={`h-6 w-6 ${isTransparentOnDark ? "text-white" : "text-slate-600"}`} />
            ) : (
              <Menu className={`h-6 w-6 ${isTransparentOnDark ? "text-white" : "text-slate-600"}`} />
            )}
          </button>
        </div>

        {/* Mobile Navigation */}
        {isMenuOpen && (
          <div className={`lg:hidden py-4 border-t ${
            isTransparentOnDark 
              ? "border-white/20 bg-indigo-900/90 backdrop-blur-lg rounded-b-2xl -mx-4 px-4" 
              : "border-slate-200 bg-white"
          }`}>
            <div className="flex flex-col gap-1">
              {navItems.map((item) => {
                const active = isActive(item.href)
                return (
                  <Link
                    key={item.href}
                    to={item.href}
                    className={`px-4 py-3 rounded-lg text-sm font-medium transition-colors ${
                      isTransparentOnDark
                        ? active
                          ? "text-white bg-white/20"
                          : "text-white/80 hover:text-white hover:bg-white/10"
                        : active
                          ? "text-indigo-600 bg-indigo-50"
                          : "text-slate-600 hover:bg-slate-100"
                    }`}
                    onClick={() => setIsMenuOpen(false)}
                  >
                    {item.label}
                  </Link>
                )
              })}
              <div className={`pt-3 mt-2 border-t ${isTransparentOnDark ? "border-white/20" : "border-slate-200"}`}>
                <Button 
                  className={`w-full rounded-lg h-11 font-medium ${
                    isTransparentOnDark
                      ? "bg-white text-indigo-600 hover:bg-white/90"
                      : "bg-indigo-600 hover:bg-indigo-700 text-white"
                  }`}
                  asChild
                >
                  <Link to="/file-case" onClick={() => setIsMenuOpen(false)}>
                    File a Case
                    <ArrowRight className="h-4 w-4 ml-2" aria-hidden="true" />
                  </Link>
                </Button>
              </div>
            </div>
          </div>
        )}
      </div>
    </nav>
  )
}
