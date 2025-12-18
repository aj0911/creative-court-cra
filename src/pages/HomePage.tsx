import { Navigation } from "@/components/navigation"
import { Footer } from "@/components/footer"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { 
  FileText, 
  Search, 
  Users, 
  Shield, 
  BookOpen, 
  ArrowRight, 
  CheckCircle, 
  Zap,
  Globe,
  ChevronRight,
  Sparkles
} from "lucide-react"
import { Link } from "react-router-dom"
import { Helmet } from "react-helmet-async"

export default function HomePage() {
  const services = [
    {
      icon: FileText,
      title: "File a Case",
      description: "Submit your case online with our guided filing system",
      color: "bg-blue-500",
      lightColor: "bg-blue-50",
      link: "/file-case"
    },
    {
      icon: Search,
      title: "Track Cases",
      description: "Monitor your case status and upcoming hearings",
      color: "bg-emerald-500",
      lightColor: "bg-emerald-50",
      link: "/case-tracking"
    },
    {
      icon: Users,
      title: "Legal Aid",
      description: "Access free legal consultation and support",
      color: "bg-violet-500",
      lightColor: "bg-violet-50",
      link: "/legal-aid"
    },
    {
      icon: BookOpen,
      title: "Resources",
      description: "Explore guides, forms, and legal materials",
      color: "bg-amber-500",
      lightColor: "bg-amber-50",
      link: "/resources"
    },
  ]

  const stats = [
    { value: "50K+", label: "Cases Filed" },
    { value: "98%", label: "Satisfaction Rate" },
    { value: "24/7", label: "Support Available" },
    { value: "15+", label: "Court Branches" },
  ]

  const features = [
    { icon: Shield, text: "Screen reader accessible" },
    { icon: Zap, text: "High contrast mode" },
    { icon: Globe, text: "Multilingual support" },
    { icon: CheckCircle, text: "End-to-end encrypted" },
  ]

  return (
    <div className="min-h-screen flex flex-col bg-white dark:bg-slate-950">
      <Helmet>
        <title>Justice Portal - Your Legal Rights, Our Priority</title>
        <meta name="description" content="Accessible court services and legal information for all citizens." />
      </Helmet>
      
      <Navigation />

      <main id="main-content" className="flex-1">
        {/* Hero Section - Clean & Modern */}
        <section className="relative pt-32 pb-20 lg:pt-40 lg:pb-32 overflow-hidden">
          {/* Clean gradient background */}
          <div className="absolute inset-0 bg-gradient-to-br from-indigo-600 via-indigo-700 to-purple-800" />
          
          {/* Subtle pattern */}
          <div className="absolute inset-0 opacity-10">
            <div className="absolute inset-0" style={{
              backgroundImage: `radial-gradient(circle at 1px 1px, white 1px, transparent 0)`,
              backgroundSize: '40px 40px'
            }} />
          </div>

          {/* Floating shapes */}
          <div className="absolute top-20 left-[10%] w-64 h-64 bg-white/5 rounded-full blur-3xl" />
          <div className="absolute bottom-20 right-[10%] w-96 h-96 bg-purple-500/20 rounded-full blur-3xl" />

          <div className="max-w-7xl mx-auto px-6 lg:px-8 relative z-10">
            <div className="max-w-3xl">
              {/* Badge */}
              <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-white/10 backdrop-blur-sm text-white/90 text-sm font-medium mb-8">
                <Sparkles className="h-4 w-4 text-amber-400" />
                <span>Trusted by 50,000+ citizens</span>
              </div>

              {/* Heading */}
              <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold text-white mb-6 leading-[1.1] tracking-tight">
                Access Justice,{" "}
                <span className="text-indigo-200">Simplified</span>
              </h1>
              
              {/* Description */}
              <p className="text-lg lg:text-xl text-indigo-100 mb-10 leading-relaxed max-w-2xl">
                Navigate the legal system with confidence. File cases, track proceedings, and access resources — all in one secure platform.
              </p>
              
              {/* CTA Buttons */}
              <div className="flex flex-col sm:flex-row gap-4 mb-16">
                <Button 
                  size="lg" 
                  className="bg-white text-indigo-700 hover:bg-indigo-50 h-12 px-6 rounded-lg font-semibold shadow-lg hover:shadow-xl transition-all"
                  asChild
                >
                  <Link to="/file-case" className="flex items-center gap-2">
                    File a Case
                    <ArrowRight className="h-4 w-4" />
                  </Link>
                </Button>
                <Button
                  size="lg"
                  variant="outline"
                  className="bg-white/10 hover:bg-white/20 text-white border-white/25 hover:border-white/40 h-12 px-6 rounded-lg font-semibold backdrop-blur-sm"
                  asChild
                >
                  <Link to="/services">
                    Explore Services
                  </Link>
                </Button>
              </div>

              {/* Trust badges - horizontal */}
              <div className="flex flex-wrap gap-6 text-indigo-200 text-sm">
                <div className="flex items-center gap-2">
                  <Shield className="h-4 w-4" />
                  <span>256-bit Encryption</span>
                </div>
                <div className="flex items-center gap-2">
                  <CheckCircle className="h-4 w-4" />
                  <span>WCAG 2.1 Compliant</span>
                </div>
                <div className="flex items-center gap-2">
                  <Globe className="h-4 w-4" />
                  <span>Government Certified</span>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Stats Section - Clean cards */}
        <section className="py-16 -mt-16 relative z-20" aria-labelledby="stats-heading">
          <h2 id="stats-heading" className="sr-only">Our Statistics</h2>
          <div className="max-w-7xl mx-auto px-6 lg:px-8">
            <div className="bg-white dark:bg-slate-900 rounded-2xl shadow-xl shadow-slate-200/50 dark:shadow-slate-900/50 border border-slate-100 dark:border-slate-800 p-8 lg:p-10">
              <div className="grid grid-cols-2 lg:grid-cols-4 gap-8 lg:gap-12">
                {stats.map((stat, index) => (
                  <div key={index} className="text-center">
                    <div className="text-3xl lg:text-4xl font-bold text-slate-900 dark:text-white mb-1">
                      {stat.value}
                    </div>
                    <div className="text-slate-500 dark:text-slate-400 font-medium">
                      {stat.label}
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* Services Section - Clean grid */}
        <section className="py-20 lg:py-28" aria-labelledby="services-heading">
          <div className="max-w-7xl mx-auto px-6 lg:px-8">
            <div className="text-center mb-16">
              <h2 id="services-heading" className="text-3xl lg:text-4xl font-bold text-slate-900 dark:text-white mb-4">
                Our Services
              </h2>
              <p className="text-lg text-slate-600 dark:text-slate-400 max-w-2xl mx-auto">
                Comprehensive legal services designed for everyone
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
              {services.map((service, index) => {
                const Icon = service.icon
                return (
                  <Link to={service.link} key={index} className="group">
                    <Card className="h-full border border-slate-200 dark:border-slate-800 shadow-sm hover:shadow-lg hover:border-slate-300 dark:hover:border-slate-700 transition-all duration-200">
                      <CardHeader className="pb-3">
                        <div className={`w-12 h-12 rounded-xl ${service.color} flex items-center justify-center mb-4 group-hover:scale-110 transition-transform`}>
                          <Icon className="h-6 w-6 text-white" />
                        </div>
                        <CardTitle className="text-lg text-slate-900 dark:text-white group-hover:text-indigo-600 dark:group-hover:text-indigo-400 transition-colors">
                          {service.title}
                        </CardTitle>
                      </CardHeader>
                      <CardContent>
                        <CardDescription className="text-slate-600 dark:text-slate-400">
                          {service.description}
                        </CardDescription>
                        <div className="mt-4 flex items-center text-indigo-600 dark:text-indigo-400 text-sm font-medium opacity-0 group-hover:opacity-100 transition-opacity">
                          Learn more
                          <ChevronRight className="h-4 w-4 ml-1" />
                        </div>
                      </CardContent>
                    </Card>
                  </Link>
                )
              })}
            </div>
          </div>
        </section>

        {/* Accessibility Features - Clean two-column */}
        <section className="py-20 lg:py-28 bg-slate-50 dark:bg-slate-900/50" aria-labelledby="accessibility-heading">
          <div className="max-w-7xl mx-auto px-6 lg:px-8">
            <div className="grid lg:grid-cols-2 gap-12 lg:gap-20 items-center">
              {/* Left */}
              <div>
                <h2 id="accessibility-heading" className="text-3xl lg:text-4xl font-bold text-slate-900 dark:text-white mb-6">
                  Built for Everyone
                </h2>
                <p className="text-lg text-slate-600 dark:text-slate-400 mb-8 leading-relaxed">
                  We believe everyone deserves equal access to justice. Our platform meets WCAG 2.1 AA standards, ensuring a seamless experience for all users.
                </p>
                <Button className="bg-indigo-600 hover:bg-indigo-700 text-white rounded-lg h-11 px-6" asChild>
                  <Link to="/resources">
                    Learn More
                    <ArrowRight className="h-4 w-4 ml-2" />
                  </Link>
                </Button>
              </div>

              {/* Right - Features grid */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                {features.map((feature, index) => {
                  const Icon = feature.icon
                  return (
                    <div 
                      key={index} 
                      className="flex items-center gap-4 p-4 bg-white dark:bg-slate-800 rounded-xl border border-slate-200 dark:border-slate-700"
                    >
                      <div className="w-10 h-10 rounded-lg bg-indigo-100 dark:bg-indigo-900/50 flex items-center justify-center flex-shrink-0">
                        <Icon className="h-5 w-5 text-indigo-600 dark:text-indigo-400" />
                      </div>
                      <span className="text-slate-700 dark:text-slate-300 font-medium">{feature.text}</span>
                    </div>
                  )
                })}
              </div>
            </div>
          </div>
        </section>

        {/* How It Works - Clean steps */}
        <section className="py-20 lg:py-28" aria-labelledby="how-it-works-heading">
          <div className="max-w-7xl mx-auto px-6 lg:px-8">
            <div className="text-center mb-16">
              <h2 id="how-it-works-heading" className="text-3xl lg:text-4xl font-bold text-slate-900 dark:text-white mb-4">
                How It Works
              </h2>
              <p className="text-lg text-slate-600 dark:text-slate-400">
                Three simple steps to get started
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-4xl mx-auto">
              {[
                { step: "1", title: "Register", description: "Create your free account in minutes" },
                { step: "2", title: "Submit", description: "File your case through guided forms" },
                { step: "3", title: "Track", description: "Monitor progress and get updates" },
              ].map((item, index) => (
                <div key={index} className="text-center">
                  <div className="w-14 h-14 rounded-full bg-indigo-600 text-white text-xl font-bold flex items-center justify-center mx-auto mb-5">
                    {item.step}
                  </div>
                  <h3 className="text-xl font-semibold text-slate-900 dark:text-white mb-2">{item.title}</h3>
                  <p className="text-slate-600 dark:text-slate-400">{item.description}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* CTA Section - Clean */}
        <section className="py-20 lg:py-28 bg-indigo-600" aria-labelledby="cta-heading">
          <div className="max-w-7xl mx-auto px-6 lg:px-8">
            <div className="max-w-2xl mx-auto text-center">
              <h2 id="cta-heading" className="text-3xl lg:text-4xl font-bold text-white mb-6">
                Ready to Get Started?
              </h2>
              <p className="text-lg text-indigo-100 mb-10">
                Join thousands of citizens who trust Justice Portal for their legal needs.
              </p>
              <div className="flex flex-col sm:flex-row gap-4 justify-center">
                <Button 
                  size="lg" 
                  className="bg-white text-indigo-700 hover:bg-indigo-50 h-12 px-8 rounded-lg font-semibold"
                  asChild
                >
                  <Link to="/file-case">
                    Start Your Case
                    <ArrowRight className="h-4 w-4 ml-2" />
                  </Link>
                </Button>
                <Button
                  size="lg"
                  variant="outline"
                  className="bg-transparent hover:bg-white/10 text-white border-white/30 hover:border-white/50 h-12 px-8 rounded-lg font-semibold"
                  asChild
                >
                  <Link to="/contact">Contact Us</Link>
                </Button>
              </div>
            </div>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  )
}
