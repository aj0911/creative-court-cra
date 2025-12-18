import { Navigation } from "@/components/navigation"
import { Footer } from "@/components/footer"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { 
  FileText, 
  Search, 
  Users, 
  BookOpen, 
  Scale, 
  Phone, 
  ArrowRight, 
  CheckCircle
} from "lucide-react"
import { Link } from "react-router-dom"
import { Helmet } from "react-helmet-async"

export default function ServicesPage() {
  const mainServices = [
    {
      icon: FileText,
      title: "Case Filing",
      description: "Submit civil, criminal, or family law cases online with our step-by-step guided process.",
      features: ["Online form submission", "Document upload", "Fee calculation", "Instant acknowledgment"],
      link: "/file-case",
      color: "bg-blue-500",
    },
    {
      icon: Search,
      title: "Case Tracking",
      description: "Monitor your case status, hearing dates, and receive notifications for important updates.",
      features: ["Real-time updates", "Hearing schedules", "Document access", "SMS/Email alerts"],
      link: "/case-tracking",
      color: "bg-emerald-500",
    },
    {
      icon: Users,
      title: "Legal Aid Services",
      description: "Access free legal consultation, representation, and support for eligible citizens.",
      features: ["Free consultations", "Legal representation", "Document assistance", "Eligibility check"],
      link: "/legal-aid",
      color: "bg-violet-500",
    },
    {
      icon: BookOpen,
      title: "Legal Resources",
      description: "Browse comprehensive guides, forms, templates, and educational materials.",
      features: ["Legal guides", "Downloadable forms", "FAQs", "Video tutorials"],
      link: "/resources",
      color: "bg-amber-500",
    },
    {
      icon: Scale,
      title: "Mediation Services",
      description: "Resolve disputes through alternative dispute resolution and mediation programs.",
      features: ["Online mediation", "Neutral mediators", "Confidential process", "Faster resolution"],
      link: "/mediation",
      color: "bg-rose-500",
    },
    {
      icon: Phone,
      title: "Support Center",
      description: "24/7 helpline for technical assistance, case queries, and general information.",
      features: ["Phone support", "Live chat", "Email support", "Multilingual"],
      link: "/contact",
      color: "bg-cyan-500",
    },
  ]

  return (
    <div className="min-h-screen flex flex-col bg-white dark:bg-slate-950">
      <Helmet>
        <title>Services - Justice Portal</title>
        <meta name="description" content="Comprehensive court services including case filing, tracking, legal aid, and resources." />
      </Helmet>
      
      <Navigation />

      <main id="main-content" className="flex-1">
        {/* Hero Section */}
        <section className="pt-32 pb-16 lg:pt-40 lg:pb-20 bg-slate-50 dark:bg-slate-900/50">
          <div className="max-w-7xl mx-auto px-6 lg:px-8">
            <div className="max-w-3xl">
              <h1 className="text-4xl lg:text-5xl font-bold text-slate-900 dark:text-white mb-4">
                Our Services
              </h1>
              <p className="text-lg text-slate-600 dark:text-slate-400 leading-relaxed">
                Everything you need to navigate the legal system, all in one accessible platform.
              </p>
            </div>
          </div>
        </section>

        {/* Services Grid */}
        <section className="py-16 lg:py-24" aria-labelledby="services-list-heading">
          <div className="max-w-7xl mx-auto px-6 lg:px-8">
            <h2 id="services-list-heading" className="sr-only">List of Services</h2>
            
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
              {mainServices.map((service, index) => {
                const Icon = service.icon
                return (
                  <Card key={index} className="border border-slate-200 dark:border-slate-800 shadow-sm hover:shadow-md transition-shadow">
                    <CardHeader>
                      <div className="flex items-start gap-4">
                        <div className={`w-12 h-12 rounded-xl ${service.color} flex items-center justify-center flex-shrink-0`}>
                          <Icon className="h-6 w-6 text-white" />
                        </div>
                        <div>
                          <CardTitle className="text-xl text-slate-900 dark:text-white mb-1">
                            {service.title}
                          </CardTitle>
                          <CardDescription className="text-slate-600 dark:text-slate-400">
                            {service.description}
                          </CardDescription>
                        </div>
                      </div>
                    </CardHeader>
                    <CardContent>
                      <div className="mb-6">
                        <div className="grid grid-cols-2 gap-2">
                          {service.features.map((feature, idx) => (
                            <div key={idx} className="flex items-center gap-2 text-sm text-slate-600 dark:text-slate-400">
                              <CheckCircle className="h-4 w-4 text-emerald-500 flex-shrink-0" />
                              {feature}
                            </div>
                          ))}
                        </div>
                      </div>
                      <Button className="bg-indigo-600 hover:bg-indigo-700 text-white rounded-lg" asChild>
                        <Link to={service.link} className="flex items-center gap-2">
                          Access Service
                          <ArrowRight className="h-4 w-4" />
                        </Link>
                      </Button>
                    </CardContent>
                  </Card>
                )
              })}
            </div>
          </div>
        </section>

        {/* Contact CTA */}
        <section className="py-16 lg:py-24 bg-indigo-600">
          <div className="max-w-7xl mx-auto px-6 lg:px-8 text-center">
            <h2 className="text-2xl lg:text-3xl font-bold text-white mb-4">
              Need Help Getting Started?
            </h2>
            <p className="text-indigo-100 mb-8 max-w-2xl mx-auto">
              Our support team is available to assist you with any questions.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Button className="bg-white text-indigo-700 hover:bg-indigo-50 h-11 px-6 rounded-lg font-medium" asChild>
                <Link to="/contact">
                  Contact Support
                  <ArrowRight className="h-4 w-4 ml-2" />
                </Link>
              </Button>
              <Button variant="outline" className="bg-transparent text-white border-white/30 hover:bg-white/10 h-11 px-6 rounded-lg font-medium" asChild>
                <a href="tel:1-800-123-4567">Call 1-800-123-4567</a>
              </Button>
            </div>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  )
}
