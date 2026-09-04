'use client'

import { useState } from 'react'
import Link from 'next/link'
import { Search, Filter } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import DashboardLayout from '@/components/layout/dashboard-layout'
import { formatDate, getStatusColor, getGravityColor } from '@/lib/utils'

export default function SearchPage() {
  const [searchParams, setSearchParams] = useState({
    crimeNo: '',
    caseNo: '',
    name: '',
    section: '',
    fromDate: '',
    toDate: '',
    status: '',
  })
  const [results, setResults] = useState<any[]>([])
  const [searched, setSearched] = useState(false)

  const handleSearch = () => {
    setSearched(true)
    // Simulate search results
    setResults([
      {
        id: 1,
        CrimeNo: '100010151202600001',
        CaseNo: 202600001,
        Status: 'Under Investigation',
        Gravity: 'Non-Heinous',
        Date: '2026-02-08',
      },
      {
        id: 2,
        CrimeNo: '100010151202600002',
        CaseNo: 202600002,
        Status: 'Charge Sheeted',
        Gravity: 'Heinous',
        Date: '2026-02-09',
      },
    ])
  }

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
    const { name, value } = e.target
    setSearchParams(prev => ({ ...prev, [name]: value }))
  }

  return (
    <DashboardLayout>
      <div className="space-y-6">
        {/* Header */}
        <div>
          <h1 className="text-3xl font-bold text-foreground flex items-center gap-2">
            <Search className="w-8 h-8" />
            Advanced Search
          </h1>
          <p className="text-muted-foreground mt-1">Find FIR cases with detailed filters</p>
        </div>

        {/* Search Panel */}
        <Card className="border-border">
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Filter className="w-5 h-5" />
              Search Criteria
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
              <div>
                <label className="block text-sm font-medium text-foreground mb-2">Crime Number</label>
                <Input
                  name="crimeNo"
                  value={searchParams.crimeNo}
                  onChange={handleChange}
                  placeholder="Enter Crime No"
                  className="bg-background"
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-foreground mb-2">Case Number</label>
                <Input
                  name="caseNo"
                  value={searchParams.caseNo}
                  onChange={handleChange}
                  placeholder="Enter Case No"
                  className="bg-background"
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-foreground mb-2">Person Name</label>
                <Input
                  name="name"
                  value={searchParams.name}
                  onChange={handleChange}
                  placeholder="Complainant/Accused name"
                  className="bg-background"
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-foreground mb-2">Legal Section</label>
                <Input
                  name="section"
                  value={searchParams.section}
                  onChange={handleChange}
                  placeholder="e.g., IPC 302"
                  className="bg-background"
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-foreground mb-2">From Date</label>
                <Input
                  type="date"
                  name="fromDate"
                  value={searchParams.fromDate}
                  onChange={handleChange}
                  className="bg-background"
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-foreground mb-2">To Date</label>
                <Input
                  type="date"
                  name="toDate"
                  value={searchParams.toDate}
                  onChange={handleChange}
                  className="bg-background"
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-foreground mb-2">Case Status</label>
                <select
                  name="status"
                  value={searchParams.status}
                  onChange={handleChange}
                  className="w-full px-3 py-2 border border-border rounded-lg bg-background text-foreground"
                >
                  <option value="">All Status</option>
                  <option value="Under Investigation">Under Investigation</option>
                  <option value="Charge Sheeted">Charge Sheeted</option>
                  <option value="Closed">Closed</option>
                </select>
              </div>
            </div>

            <div className="flex gap-3 mt-6">
              <Button onClick={handleSearch} className="gap-2">
                <Search className="w-4 h-4" />
                Search
              </Button>
              <Button
                variant="outline"
                onClick={() => {
                  setSearchParams({
                    crimeNo: '',
                    caseNo: '',
                    name: '',
                    section: '',
                    fromDate: '',
                    toDate: '',
                    status: '',
                  })
                  setResults([])
                  setSearched(false)
                }}
              >
                Clear
              </Button>
            </div>
          </CardContent>
        </Card>

        {/* Results */}
        {searched && (
          <Card className="border-border">
            <CardHeader>
              <CardTitle>Search Results ({results.length})</CardTitle>
            </CardHeader>
            <CardContent>
              {results.length === 0 ? (
                <div className="text-center py-12">
                  <p className="text-muted-foreground">No results found. Try adjusting your search criteria.</p>
                </div>
              ) : (
                <div className="overflow-x-auto">
                  <table className="w-full text-sm">
                    <thead className="bg-secondary border-b border-border">
                      <tr>
                        <th className="px-4 py-3 text-left font-semibold">Crime No</th>
                        <th className="px-4 py-3 text-left font-semibold">Case No</th>
                        <th className="px-4 py-3 text-left font-semibold">Status</th>
                        <th className="px-4 py-3 text-left font-semibold">Gravity</th>
                        <th className="px-4 py-3 text-left font-semibold">Date</th>
                        <th className="px-4 py-3 text-center font-semibold">Action</th>
                      </tr>
                    </thead>
                    <tbody>
                      {results.map((result) => (
                        <tr key={result.id} className="border-b border-border hover:bg-secondary/50">
                          <td className="px-4 py-3 font-mono text-xs">{result.CrimeNo}</td>
                          <td className="px-4 py-3 font-medium">{result.CaseNo}</td>
                          <td className="px-4 py-3">
                            <span className={`px-2 py-1 rounded-full text-xs font-medium ${getStatusColor(result.Status)}`}>
                              {result.Status}
                            </span>
                          </td>
                          <td className="px-4 py-3">
                            <span className={`px-2 py-1 rounded-full text-xs font-medium ${getGravityColor(result.Gravity)}`}>
                              {result.Gravity}
                            </span>
                          </td>
                          <td className="px-4 py-3">{formatDate(result.Date)}</td>
                          <td className="px-4 py-3 text-center">
                            <Link href={`/firs/${result.id}`}>
                              <Button variant="outline" size="sm">
                                View
                              </Button>
                            </Link>
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              )}
            </CardContent>
          </Card>
        )}
      </div>
    </DashboardLayout>
  )
}
