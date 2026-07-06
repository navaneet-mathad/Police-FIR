'use client'

import { useState, useEffect } from 'react'
import Link from 'next/link'
import { Search, Plus, Eye } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import DashboardLayout from '@/components/layout/dashboard-layout'
import { formatDate, parseCrimeNo, getStatusColor, getGravityColor } from '@/lib/utils'

interface FIR {
  CaseMasterID: number
  CrimeNo: number | string
  CaseNo: number | string
  CrimeRegisteredDate: string
  CaseCategoryID: number
  GravityOffenceID: number
  BriefFacts: string
  PoliceStationID: number
  CaseStatusID: number
}

const mockCategories: Record<number, string> = { 1: 'FIR', 2: 'UDR', 3: 'PAR', 4: 'Zero FIR' }
const mockGravity: Record<number, string> = { 1: 'Heinous', 2: 'Non-Heinous' }
const mockStatus: Record<number, string> = { 1: 'Under Investigation', 2: 'Charge Sheeted', 3: 'Closed' }
const mockStations: Record<number, string> = { 151: 'City Police Station', 152: 'Traffic Police', 153: 'Crime Branch' }

export default function FIRsPage() {
  const [firs, setFirs] = useState<FIR[]>([])
  const [filteredFirs, setFilteredFirs] = useState<FIR[]>([])
  const [searchTerm, setSearchTerm] = useState('')
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    // Simulate loading FIR data
    const mockFirs: FIR[] = [
      {
        CaseMasterID: 1,
        CrimeNo: 100010151202600000,
        CaseNo: 202600001,
        CrimeRegisteredDate: '2026-02-08',
        CaseCategoryID: 1,
        GravityOffenceID: 2,
        BriefFacts: 'Theft case reported at commercial establishment',
        PoliceStationID: 151,
        CaseStatusID: 1,
      },
      {
        CaseMasterID: 2,
        CrimeNo: 100010151202600002,
        CaseNo: 202600002,
        CrimeRegisteredDate: '2026-02-09',
        CaseCategoryID: 1,
        GravityOffenceID: 1,
        BriefFacts: 'Assault case involving bodily injury',
        PoliceStationID: 152,
        CaseStatusID: 2,
      },
      {
        CaseMasterID: 3,
        CrimeNo: 100010151202600003,
        CaseNo: 202600003,
        CrimeRegisteredDate: '2026-02-10',
        CaseCategoryID: 1,
        GravityOffenceID: 2,
        BriefFacts: 'Burglary reported at residential area',
        PoliceStationID: 153,
        CaseStatusID: 1,
      },
    ]

    setFirs(mockFirs)
    setFilteredFirs(mockFirs)
    setLoading(false)
  }, [])

  useEffect(() => {
    const filtered = firs.filter((fir) =>
      String(fir.CrimeNo).includes(searchTerm) ||
      String(fir.CaseNo).includes(searchTerm) ||
      fir.BriefFacts.toLowerCase().includes(searchTerm.toLowerCase())
    )
    setFilteredFirs(filtered)
  }, [searchTerm, firs])

  return (
    <DashboardLayout>
      <div className="space-y-6">
        {/* Header */}
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-3xl font-bold text-foreground">FIR Cases</h1>
            <p className="text-muted-foreground mt-1">Manage and track all police FIR cases</p>
          </div>
          <Link href="/firs/new">
            <Button className="gap-2">
              <Plus className="w-4 h-4" />
              Register New FIR
            </Button>
          </Link>
        </div>

        {/* Search Bar */}
        <Card className="border-border">
          <CardContent className="pt-6">
            <div className="relative">
              <Search className="absolute left-3 top-3 w-5 h-5 text-muted-foreground" />
              <Input
                placeholder="Search by Crime No, Case No, or Facts..."
                className="pl-10"
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
              />
            </div>
          </CardContent>
        </Card>

        {/* FIR Table */}
        <Card className="border-border overflow-hidden">
          <CardHeader>
            <CardTitle>All FIR Cases ({filteredFirs.length})</CardTitle>
          </CardHeader>
          <CardContent>
            {loading ? (
              <div className="text-center py-12">
                <p className="text-muted-foreground">Loading cases...</p>
              </div>
            ) : filteredFirs.length === 0 ? (
              <div className="text-center py-12">
                <p className="text-muted-foreground">No FIR cases found</p>
              </div>
            ) : (
              <div className="overflow-x-auto">
                <table className="w-full text-sm">
                  <thead className="bg-secondary border-b border-border">
                    <tr>
                      <th className="px-4 py-3 text-left font-semibold">Crime No</th>
                      <th className="px-4 py-3 text-left font-semibold">Case No</th>
                      <th className="px-4 py-3 text-left font-semibold">Category</th>
                      <th className="px-4 py-3 text-left font-semibold">Status</th>
                      <th className="px-4 py-3 text-left font-semibold">Gravity</th>
                      <th className="px-4 py-3 text-left font-semibold">Registered</th>
                      <th className="px-4 py-3 text-center font-semibold">Action</th>
                    </tr>
                  </thead>
                  <tbody>
                    {filteredFirs.map((fir) => (
                      <tr key={fir.CaseMasterID} className="border-b border-border hover:bg-secondary/50 transition-colors">
                        <td className="px-4 py-3 font-mono text-xs">{fir.CrimeNo}</td>
                        <td className="px-4 py-3 font-medium">{fir.CaseNo}</td>
                        <td className="px-4 py-3">{mockCategories[fir.CaseCategoryID]}</td>
                        <td className="px-4 py-3">
                          <span className={`px-2 py-1 rounded-full text-xs font-medium ${getStatusColor(mockStatus[fir.CaseStatusID])}`}>
                            {mockStatus[fir.CaseStatusID]}
                          </span>
                        </td>
                        <td className="px-4 py-3">
                          <span className={`px-2 py-1 rounded-full text-xs font-medium ${getGravityColor(mockGravity[fir.GravityOffenceID])}`}>
                            {mockGravity[fir.GravityOffenceID]}
                          </span>
                        </td>
                        <td className="px-4 py-3">{formatDate(fir.CrimeRegisteredDate)}</td>
                        <td className="px-4 py-3 text-center">
                          <Link href={`/firs/${fir.CaseMasterID}`}>
                            <Button variant="outline" size="sm" className="gap-2">
                              <Eye className="w-4 h-4" />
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
      </div>
    </DashboardLayout>
  )
}
