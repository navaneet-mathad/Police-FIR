'use client'

import { useState } from 'react'
import Link from 'next/link'
import { ArrowLeft, MapPin, Users, FileText } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import DashboardLayout from '@/components/layout/dashboard-layout'
import { formatDate, formatDateTime, getStatusColor, getGravityColor } from '@/lib/utils'

export default function FIRDetailPage({ params }: { params: { id: string } }) {
  const [activeTab, setActiveTab] = useState('overview')

  // Mock data for demo
  const firData = {
    CaseMasterID: parseInt(params.id),
    CrimeNo: '100010151202600001',
    CaseNo: 202600001,
    CrimeRegisteredDate: '2026-02-08',
    IncidentFromDate: '2026-02-05 22:00:00',
    IncidentToDate: '2026-02-06 03:00:00',
    latitude: 12.8645,
    longitude: 77.602231,
    BriefFacts: 'Veniam hic aliquid reprehenderit atque nesciunt tenetur dolor assumenda in dolores mollitia animi natus veniam occaecati nesciunt aperiam.',
    Status: 'Under Investigation',
    Gravity: 'Non-Heinous',
    Category: 'FIR',
    Station: 'City Police Station',
    Court: 'District Court',
  }

  const tabs = [
    { id: 'overview', label: 'Overview' },
    { id: 'complainant', label: 'Complainant' },
    { id: 'victims', label: 'Victims' },
    { id: 'accused', label: 'Accused' },
    { id: 'arrest', label: 'Arrest/Surrender' },
    { id: 'chargesheet', label: 'Chargesheet' },
  ]

  return (
    <DashboardLayout>
      <div className="space-y-6">
        {/* Back Button */}
        <Link href="/firs">
          <Button variant="outline" className="gap-2">
            <ArrowLeft className="w-4 h-4" />
            Back to Cases
          </Button>
        </Link>

        {/* Header */}
        <Card className="border-border bg-card">
          <CardHeader>
            <div className="flex items-start justify-between">
              <div>
                <h1 className="text-3xl font-bold text-foreground">
                  FIR #{firData.CaseNo}
                </h1>
                <p className="text-muted-foreground font-mono mt-2">Crime No: {firData.CrimeNo}</p>
              </div>
              <div className="flex gap-2">
                <span className={`px-3 py-1 rounded-full text-sm font-medium ${getStatusColor(firData.Status)}`}>
                  {firData.Status}
                </span>
                <span className={`px-3 py-1 rounded-full text-sm font-medium ${getGravityColor(firData.Gravity)}`}>
                  {firData.Gravity}
                </span>
              </div>
            </div>
          </CardHeader>
        </Card>

        {/* Tabs */}
        <div className="border-b border-border bg-card rounded-t-lg overflow-x-auto">
          <div className="flex gap-1 p-4">
            {tabs.map((tab) => (
              <button
                key={tab.id}
                onClick={() => setActiveTab(tab.id)}
                className={`px-4 py-2 rounded-lg font-medium transition-colors whitespace-nowrap ${
                  activeTab === tab.id
                    ? 'bg-primary text-primary-foreground'
                    : 'text-foreground hover:bg-secondary'
                }`}
              >
                {tab.label}
              </button>
            ))}
          </div>
        </div>

        {/* Tab Content */}
        <div>
          {activeTab === 'overview' && (
            <Card className="border-border rounded-t-none">
              <CardContent className="pt-6">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  {/* Case Information */}
                  <div className="space-y-4">
                    <h3 className="font-bold text-foreground">Case Information</h3>
                    <div className="space-y-3">
                      <div className="flex justify-between items-start py-2 border-b border-border">
                        <span className="text-muted-foreground">Category:</span>
                        <span className="font-medium">{firData.Category}</span>
                      </div>
                      <div className="flex justify-between items-start py-2 border-b border-border">
                        <span className="text-muted-foreground">Police Station:</span>
                        <span className="font-medium">{firData.Station}</span>
                      </div>
                      <div className="flex justify-between items-start py-2 border-b border-border">
                        <span className="text-muted-foreground">Court:</span>
                        <span className="font-medium">{firData.Court}</span>
                      </div>
                      <div className="flex justify-between items-start py-2 border-b border-border">
                        <span className="text-muted-foreground">Registered Date:</span>
                        <span className="font-medium">{formatDate(firData.CrimeRegisteredDate)}</span>
                      </div>
                    </div>
                  </div>

                  {/* Incident Information */}
                  <div className="space-y-4">
                    <h3 className="font-bold text-foreground">Incident Details</h3>
                    <div className="space-y-3">
                      <div className="flex justify-between items-start py-2 border-b border-border">
                        <span className="text-muted-foreground">Incident From:</span>
                        <span className="font-medium">{formatDateTime(firData.IncidentFromDate)}</span>
                      </div>
                      <div className="flex justify-between items-start py-2 border-b border-border">
                        <span className="text-muted-foreground">Incident To:</span>
                        <span className="font-medium">{formatDateTime(firData.IncidentToDate)}</span>
                      </div>
                      <div className="flex justify-between items-start py-2 border-b border-border">
                        <span className="text-muted-foreground">Location:</span>
                        <div className="flex items-center gap-1 text-blue-600 font-medium">
                          <MapPin className="w-4 h-4" />
                          {firData.latitude}, {firData.longitude}
                        </div>
                      </div>
                    </div>
                  </div>
                </div>

                {/* Brief Facts */}
                <div className="mt-6 pt-6 border-t border-border space-y-3">
                  <h3 className="font-bold text-foreground">Brief Facts</h3>
                  <p className="text-foreground leading-relaxed">{firData.BriefFacts}</p>
                </div>
              </CardContent>
            </Card>
          )}

          {activeTab === 'complainant' && (
            <Card className="border-border rounded-t-none">
              <CardContent className="pt-6">
                <div className="space-y-4">
                  <div className="flex items-center gap-2 mb-4">
                    <Users className="w-5 h-5 text-primary" />
                    <h3 className="font-semibold">Complainant Details</h3>
                  </div>
                  <div className="bg-secondary p-4 rounded-lg space-y-3">
                    <div className="flex justify-between">
                      <span className="text-muted-foreground">Name:</span>
                      <span className="font-medium">Aryan Kumar Singh</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-muted-foreground">Age:</span>
                      <span className="font-medium">42 years</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-muted-foreground">Gender:</span>
                      <span className="font-medium">Male</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-muted-foreground">Occupation:</span>
                      <span className="font-medium">Businessman</span>
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>
          )}

          {activeTab === 'victims' && (
            <Card className="border-border rounded-t-none">
              <CardContent className="pt-6">
                <div className="text-center py-12 text-muted-foreground">
                  <p>Victim information not available</p>
                </div>
              </CardContent>
            </Card>
          )}

          {activeTab === 'accused' && (
            <Card className="border-border rounded-t-none">
              <CardContent className="pt-6">
                <div className="text-center py-12 text-muted-foreground">
                  <p>Accused information not available</p>
                </div>
              </CardContent>
            </Card>
          )}

          {activeTab === 'arrest' && (
            <Card className="border-border rounded-t-none">
              <CardContent className="pt-6">
                <div className="text-center py-12 text-muted-foreground">
                  <p>Arrest/Surrender information not available</p>
                </div>
              </CardContent>
            </Card>
          )}

          {activeTab === 'chargesheet' && (
            <Card className="border-border rounded-t-none">
              <CardContent className="pt-6">
                <div className="text-center py-12 text-muted-foreground">
                  <p>Chargesheet information not available</p>
                </div>
              </CardContent>
            </Card>
          )}
        </div>
      </div>
    </DashboardLayout>
  )
}
