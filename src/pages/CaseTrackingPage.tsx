import type React from "react"
import { useState } from "react"
import { Navigation } from "@/components/navigation"
import { Footer } from "@/components/footer"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { 
  Search, 
  Calendar, 
  Clock, 
  AlertCircle, 
  FileText,
  Download,
  Bell,
  MapPin,
  User
} from "lucide-react"
import { Helmet } from "react-helmet-async"

const dummyCases = [
  {
    caseNumber: "CIV/2024/001234",
    title: "Smith vs. Johnson",
    type: "Civil",
    filed: "2024-01-15",
    status: "Hearing Scheduled",
    nextHearing: "2024-03-20",
    lastUpdate: "2024-02-10",
    progress: 65,
    judge: "Hon. Sarah Williams",
    courtroom: "Courtroom 5A",
  },
  {
    caseNumber: "FAM/2024/005678",
    title: "Brown Family Matter",
    type: "Family Law",
    filed: "2023-11-05",
    status: "Under Review",
    nextHearing: "2024-04-15",
    lastUpdate: "2024-02-15",
    progress: 40,
    judge: "Hon. Michael Chen",
    courtroom: "Courtroom 3B",
  },
]

export default function CaseTrackingPage() {
  const [caseNumber, setCaseNumber] = useState("")
  const [searchResult, setSearchResult] = useState<(typeof dummyCases)[0] | null>(null)
  const [hasSearched, setHasSearched] = useState(false)
  const [isSearching, setIsSearching] = useState(false)

  const handleSearch = async (e: React.FormEvent) => {
    e.preventDefault()
    setIsSearching(true)
    await new Promise(resolve => setTimeout(resolve, 800))
    setHasSearched(true)
    const found = dummyCases.find((c) => c.caseNumber.toLowerCase() === caseNumber.toLowerCase())
    setSearchResult(found || null)
    setIsSearching(false)
  }

  return (
    <div className="min-h-screen flex flex-col bg-white dark:bg-slate-950">
      <Helmet>
        <title>Track Your Case - Justice Portal</title>
        <meta name="description" content="Track your case status in real-time." />
      </Helmet>
      
      <Navigation />

      <main id="main-content" className="flex-1">
        {/* Hero */}
        <section className="pt-32 pb-16 lg:pt-40 lg:pb-20 bg-slate-50 dark:bg-slate-900/50">
          <div className="max-w-7xl mx-auto px-6 lg:px-8">
            <div className="max-w-3xl">
              <h1 className="text-4xl lg:text-5xl font-bold text-slate-900 dark:text-white mb-4">
                Track Your Case
              </h1>
              <p className="text-lg text-slate-600 dark:text-slate-400">
                Enter your case number to view status updates and hearing dates.
              </p>
            </div>
          </div>
        </section>

        {/* Search */}
        <section className="py-12 -mt-8 relative z-10">
          <div className="max-w-2xl mx-auto px-6 lg:px-8">
            <Card className="border border-slate-200 dark:border-slate-800 shadow-lg">
              <CardHeader>
                <CardTitle className="text-xl text-slate-900 dark:text-white flex items-center gap-2">
                  <Search className="h-5 w-5 text-indigo-600" />
                  Search Case
                </CardTitle>
              </CardHeader>
              <CardContent>
                <form onSubmit={handleSearch} className="space-y-4">
                  <div>
                    <Label htmlFor="case-number">Case Number</Label>
                    <Input
                      id="case-number"
                      type="text"
                      placeholder="e.g., CIV/2024/001234"
                      value={caseNumber}
                      onChange={(e) => setCaseNumber(e.target.value)}
                      className="h-12 mt-2"
                      required
                    />
                    <p className="text-sm text-slate-500 mt-2">
                      Format: TYPE/YEAR/NUMBER
                    </p>
                  </div>
                  <Button 
                    type="submit" 
                    className="w-full bg-indigo-600 hover:bg-indigo-700 text-white h-11 rounded-lg"
                    disabled={isSearching}
                  >
                    {isSearching ? (
                      <div className="flex items-center gap-2">
                        <div className="w-4 h-4 border-2 border-white/30 border-t-white rounded-full animate-spin" />
                        Searching...
                      </div>
                    ) : (
                      <>
                        <Search className="h-4 w-4 mr-2" />
                        Search
                      </>
                    )}
                  </Button>
                </form>

                {/* Example cases */}
                <div className="mt-6 pt-6 border-t border-slate-200 dark:border-slate-700">
                  <p className="text-sm text-slate-500 mb-3">Try these examples:</p>
                  <div className="space-y-2">
                    {dummyCases.map((c) => (
                      <button
                        key={c.caseNumber}
                        onClick={() => {
                          setCaseNumber(c.caseNumber)
                          setSearchResult(c)
                          setHasSearched(true)
                        }}
                        className="w-full flex items-center justify-between px-3 py-2 rounded-lg text-left text-sm hover:bg-slate-100 dark:hover:bg-slate-800 transition-colors"
                      >
                        <span className="font-mono text-indigo-600">{c.caseNumber}</span>
                        <span className="text-slate-500">{c.title}</span>
                      </button>
                    ))}
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>
        </section>

        {/* Results */}
        {hasSearched && (
          <section className="py-12">
            <div className="max-w-4xl mx-auto px-6 lg:px-8">
              {searchResult ? (
                <Card className="border border-slate-200 dark:border-slate-800">
                  <CardHeader className="pb-4">
                    <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
                      <div>
                        <span className="inline-block px-3 py-1 rounded-full text-sm font-medium bg-amber-100 text-amber-700 mb-2">
                          {searchResult.status}
                        </span>
                        <CardTitle className="text-2xl text-slate-900 dark:text-white">
                          {searchResult.title}
                        </CardTitle>
                        <p className="text-slate-500 font-mono">{searchResult.caseNumber}</p>
                      </div>
                      <div className="text-center">
                        <div className="w-20 h-20 rounded-full border-4 border-indigo-600 flex items-center justify-center">
                          <span className="text-2xl font-bold text-indigo-600">{searchResult.progress}%</span>
                        </div>
                        <p className="text-sm text-slate-500 mt-1">Progress</p>
                      </div>
                    </div>
                  </CardHeader>
                  <CardContent className="space-y-6">
                    {/* Details Grid */}
                    <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                      <div className="p-4 rounded-lg bg-slate-50 dark:bg-slate-800">
                        <div className="flex items-center gap-2 text-slate-500 mb-1">
                          <FileText className="h-4 w-4" />
                          <span className="text-sm">Type</span>
                        </div>
                        <p className="font-medium text-slate-900 dark:text-white">{searchResult.type}</p>
                      </div>
                      <div className="p-4 rounded-lg bg-slate-50 dark:bg-slate-800">
                        <div className="flex items-center gap-2 text-slate-500 mb-1">
                          <Calendar className="h-4 w-4" />
                          <span className="text-sm">Filed</span>
                        </div>
                        <p className="font-medium text-slate-900 dark:text-white">
                          {new Date(searchResult.filed).toLocaleDateString()}
                        </p>
                      </div>
                      <div className="p-4 rounded-lg bg-slate-50 dark:bg-slate-800">
                        <div className="flex items-center gap-2 text-slate-500 mb-1">
                          <Clock className="h-4 w-4" />
                          <span className="text-sm">Next Hearing</span>
                        </div>
                        <p className="font-medium text-slate-900 dark:text-white">
                          {new Date(searchResult.nextHearing).toLocaleDateString()}
                        </p>
                      </div>
                      <div className="p-4 rounded-lg bg-slate-50 dark:bg-slate-800">
                        <div className="flex items-center gap-2 text-slate-500 mb-1">
                          <Calendar className="h-4 w-4" />
                          <span className="text-sm">Last Update</span>
                        </div>
                        <p className="font-medium text-slate-900 dark:text-white">
                          {new Date(searchResult.lastUpdate).toLocaleDateString()}
                        </p>
                      </div>
                    </div>

                    {/* Judge & Location */}
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                      <div className="flex items-center gap-4 p-4 rounded-lg border border-slate-200 dark:border-slate-700">
                        <div className="w-10 h-10 rounded-full bg-indigo-100 flex items-center justify-center">
                          <User className="h-5 w-5 text-indigo-600" />
                        </div>
                        <div>
                          <p className="text-sm text-slate-500">Presiding Judge</p>
                          <p className="font-medium text-slate-900 dark:text-white">{searchResult.judge}</p>
                        </div>
                      </div>
                      <div className="flex items-center gap-4 p-4 rounded-lg border border-slate-200 dark:border-slate-700">
                        <div className="w-10 h-10 rounded-full bg-emerald-100 flex items-center justify-center">
                          <MapPin className="h-5 w-5 text-emerald-600" />
                        </div>
                        <div>
                          <p className="text-sm text-slate-500">Location</p>
                          <p className="font-medium text-slate-900 dark:text-white">{searchResult.courtroom}</p>
                        </div>
                      </div>
                    </div>

                    {/* Actions */}
                    <div className="flex flex-col sm:flex-row gap-4 pt-4">
                      <Button className="bg-indigo-600 hover:bg-indigo-700 text-white rounded-lg flex-1">
                        <Download className="h-4 w-4 mr-2" />
                        Download Documents
                      </Button>
                      <Button variant="outline" className="rounded-lg flex-1">
                        <Bell className="h-4 w-4 mr-2" />
                        Set Reminder
                      </Button>
                    </div>
                  </CardContent>
                </Card>
              ) : (
                <Card className="border border-slate-200 dark:border-slate-800">
                  <CardContent className="py-16 text-center">
                    <div className="w-16 h-16 rounded-full bg-red-100 flex items-center justify-center mx-auto mb-4">
                      <AlertCircle className="h-8 w-8 text-red-500" />
                    </div>
                    <h2 className="text-xl font-semibold text-slate-900 dark:text-white mb-2">Case Not Found</h2>
                    <p className="text-slate-600 dark:text-slate-400 mb-6">
                      No case found with number <span className="font-mono">{caseNumber}</span>
                    </p>
                    <Button variant="outline" onClick={() => { setHasSearched(false); setCaseNumber(''); }}>
                      Try Another Search
                    </Button>
                  </CardContent>
                </Card>
              )}
            </div>
          </section>
        )}
      </main>

      <Footer />
    </div>
  )
}
