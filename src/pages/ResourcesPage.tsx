import { Navigation } from "@/components/navigation"
import { Footer } from "@/components/footer"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { 
  BookOpen, 
  FileText, 
  Video, 
  HelpCircle,
  Download,
  Play,
  ChevronDown,
  ArrowRight
} from "lucide-react"
import { Helmet } from "react-helmet-async"
import { useState } from "react"
import { Link } from "react-router-dom"

export default function ResourcesPage() {
  const [expandedFaq, setExpandedFaq] = useState<number | null>(null)

  const resources = [
    {
      category: "Legal Guides",
      icon: BookOpen,
      color: "bg-blue-500",
      items: [
        { title: "Understanding Civil Procedure", type: "PDF", size: "2.5 MB" },
        { title: "Family Law Handbook", type: "PDF", size: "3.1 MB" },
        { title: "Consumer Rights Guide", type: "PDF", size: "1.8 MB" },
        { title: "Small Claims Court Guide", type: "PDF", size: "2.2 MB" },
      ],
    },
    {
      category: "Forms & Templates",
      icon: FileText,
      color: "bg-violet-500",
      items: [
        { title: "Civil Case Filing Form", type: "PDF", size: "450 KB" },
        { title: "Affidavit Template", type: "DOCX", size: "320 KB" },
        { title: "Power of Attorney Form", type: "PDF", size: "380 KB" },
        { title: "Witness Statement Template", type: "DOCX", size: "290 KB" },
      ],
    },
    {
      category: "Video Tutorials",
      icon: Video,
      color: "bg-rose-500",
      items: [
        { title: "How to File a Case Online", type: "Video", duration: "8:45" },
        { title: "Navigating the Court System", type: "Video", duration: "12:30" },
        { title: "Preparing for Your Hearing", type: "Video", duration: "15:20" },
        { title: "Understanding Legal Terms", type: "Video", duration: "10:15" },
      ],
    },
  ]

  const faqs = [
    {
      question: "How do I file a case online?",
      answer: "Register for an account, select the case type, complete the guided form, upload required documents, and pay the filing fee.",
    },
    {
      question: "What documents do I need to file a civil case?",
      answer: "You typically need a completed complaint form, supporting evidence, identification documents, and proof of service.",
    },
    {
      question: "How long does case processing take?",
      answer: "Processing times vary by case type. Civil cases typically take 2-4 weeks for initial review.",
    },
    {
      question: "Can I get legal aid if I cannot afford a lawyer?",
      answer: "Yes, we offer free legal aid services for eligible citizens. Visit our Legal Aid section to check eligibility.",
    },
    {
      question: "How do I track my case status?",
      answer: "Use our Case Tracking feature with your case number to view real-time status updates and hearing dates.",
    },
  ]

  return (
    <div className="min-h-screen flex flex-col bg-white dark:bg-slate-950">
      <Helmet>
        <title>Resources - Justice Portal</title>
        <meta name="description" content="Access legal guides, forms, videos, and FAQs." />
      </Helmet>
      
      <Navigation />

      <main id="main-content" className="flex-1">
        {/* Hero */}
        <section className="pt-32 pb-16 lg:pt-40 lg:pb-20 bg-slate-50 dark:bg-slate-900/50">
          <div className="max-w-7xl mx-auto px-6 lg:px-8">
            <div className="max-w-3xl">
              <h1 className="text-4xl lg:text-5xl font-bold text-slate-900 dark:text-white mb-4">
                Resources
              </h1>
              <p className="text-lg text-slate-600 dark:text-slate-400">
                Guides, forms, tutorials, and answers to help you navigate the legal system.
              </p>
            </div>
          </div>
        </section>

        {/* Resources */}
        <section className="py-16 lg:py-24">
          <div className="max-w-7xl mx-auto px-6 lg:px-8 space-y-16">
            {resources.map((category, idx) => {
              const Icon = category.icon
              return (
                <div key={idx}>
                  <div className="flex items-center gap-3 mb-6">
                    <div className={`w-10 h-10 rounded-lg ${category.color} flex items-center justify-center`}>
                      <Icon className="h-5 w-5 text-white" />
                    </div>
                    <h2 className="text-2xl font-bold text-slate-900 dark:text-white">
                      {category.category}
                    </h2>
                  </div>
                  
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    {category.items.map((item, itemIdx) => (
                      <Card key={itemIdx} className="border border-slate-200 dark:border-slate-800 hover:border-slate-300 dark:hover:border-slate-700 transition-colors">
                        <CardContent className="pt-4 pb-4">
                          <div className="flex items-center justify-between">
                            <div>
                              <p className="font-medium text-slate-900 dark:text-white mb-1">
                                {item.title}
                              </p>
                              <p className="text-sm text-slate-500">
                                {item.type} {'size' in item ? `• ${item.size}` : `• ${(item as any).duration}`}
                              </p>
                            </div>
                            <Button variant="ghost" size="sm" className="text-indigo-600 hover:text-indigo-700 hover:bg-indigo-50">
                              {'size' in item ? (
                                <>
                                  <Download className="h-4 w-4 mr-1" />
                                  Download
                                </>
                              ) : (
                                <>
                                  <Play className="h-4 w-4 mr-1" />
                                  Watch
                                </>
                              )}
                            </Button>
                          </div>
                        </CardContent>
                      </Card>
                    ))}
                  </div>
                </div>
              )
            })}
          </div>
        </section>

        {/* FAQs */}
        <section className="py-16 lg:py-24 bg-slate-50 dark:bg-slate-900/50">
          <div className="max-w-3xl mx-auto px-6 lg:px-8">
            <div className="flex items-center gap-3 mb-8">
              <div className="w-10 h-10 rounded-lg bg-amber-500 flex items-center justify-center">
                <HelpCircle className="h-5 w-5 text-white" />
              </div>
              <h2 className="text-2xl font-bold text-slate-900 dark:text-white">
                Frequently Asked Questions
              </h2>
            </div>

            <div className="space-y-3">
              {faqs.map((faq, idx) => (
                <Card key={idx} className="border border-slate-200 dark:border-slate-800">
                  <button
                    onClick={() => setExpandedFaq(expandedFaq === idx ? null : idx)}
                    className="w-full text-left"
                  >
                    <CardHeader className="py-4">
                      <CardTitle className="text-base font-medium text-slate-900 dark:text-white flex items-center justify-between">
                        {faq.question}
                        <ChevronDown className={`h-5 w-5 text-slate-400 transition-transform ${expandedFaq === idx ? 'rotate-180' : ''}`} />
                      </CardTitle>
                    </CardHeader>
                  </button>
                  {expandedFaq === idx && (
                    <CardContent className="pt-0 pb-4">
                      <p className="text-slate-600 dark:text-slate-400">{faq.answer}</p>
                    </CardContent>
                  )}
                </Card>
              ))}
            </div>

            <div className="mt-12 text-center">
              <p className="text-slate-600 dark:text-slate-400 mb-4">Still have questions?</p>
              <Button className="bg-indigo-600 hover:bg-indigo-700 text-white rounded-lg" asChild>
                <Link to="/contact">
                  Contact Support
                  <ArrowRight className="h-4 w-4 ml-2" />
                </Link>
              </Button>
            </div>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  )
}
