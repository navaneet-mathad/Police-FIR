'use client'

import Link from 'next/link'
import { ArrowLeft, Plus, X } from 'lucide-react'
import { useState } from 'react'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import DashboardLayout from '@/components/layout/dashboard-layout'

export default function NewFIRPage() {
  const [step, setStep] = useState(1)
  const [formData, setFormData] = useState({
    crimeNo: '',
    category: '',
    station: '',
    incidentDate: '',
    incidentTime: '',
    location: '',
    gravity: '',
    briefFacts: '',
    complainantName: '',
    complainantAge: '',
    complainantOccupation: '',
  })

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target
    setFormData(prev => ({ ...prev, [name]: value }))
  }

  const handleSubmit = () => {
    console.log('Form submitted:', formData)
    // In a real app, this would send data to the backend
    alert('FIR registered successfully!')
  }

  return (
    <DashboardLayout>
      <div className="space-y-6 max-w-4xl mx-auto">
        {/* Back Button */}
        <Link href="/firs">
          <Button variant="outline" className="gap-2">
            <ArrowLeft className="w-4 h-4" />
            Back to Cases
          </Button>
        </Link>

        {/* Header */}
        <div>
          <h1 className="text-3xl font-bold text-foreground">Register New FIR</h1>
          <p className="text-muted-foreground mt-1">Fill in the details to register a new First Information Report</p>
        </div>

        {/* Progress Steps */}
        <div className="flex gap-4 mb-8">
          {[1, 2, 3].map((stepNum) => (
            <button
              key={stepNum}
              onClick={() => setStep(stepNum)}
              className={`flex-1 py-2 px-4 rounded-lg font-medium transition-colors ${
                step >= stepNum
                  ? 'bg-primary text-primary-foreground'
                  : 'bg-secondary text-muted-foreground'
              }`}
            >
              Step {stepNum}
            </button>
          ))}
        </div>

        {/* Form */}
        <Card className="border-border">
          <CardHeader>
            <CardTitle>
              {step === 1 && 'Case Information'}
              {step === 2 && 'Incident Details'}
              {step === 3 && 'Complainant Information'}
            </CardTitle>
          </CardHeader>
          <CardContent>
            {step === 1 && (
              <div className="space-y-6">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-sm font-medium text-foreground mb-2">Category</label>
                    <select
                      name="category"
                      value={formData.category}
                      onChange={handleChange}
                      className="w-full px-3 py-2 border border-border rounded-lg bg-background text-foreground"
                    >
                      <option value="">Select Category</option>
                      <option value="FIR">FIR</option>
                      <option value="UDR">UDR</option>
                      <option value="PAR">PAR</option>
                    </select>
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-foreground mb-2">Police Station</label>
                    <select
                      name="station"
                      value={formData.station}
                      onChange={handleChange}
                      className="w-full px-3 py-2 border border-border rounded-lg bg-background text-foreground"
                    >
                      <option value="">Select Station</option>
                      <option value="151">City Police Station</option>
                      <option value="152">Traffic Police</option>
                      <option value="153">Crime Branch</option>
                    </select>
                  </div>
                </div>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-sm font-medium text-foreground mb-2">Gravity</label>
                    <select
                      name="gravity"
                      value={formData.gravity}
                      onChange={handleChange}
                      className="w-full px-3 py-2 border border-border rounded-lg bg-background text-foreground"
                    >
                      <option value="">Select Gravity</option>
                      <option value="Heinous">Heinous</option>
                      <option value="Non-Heinous">Non-Heinous</option>
                    </select>
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-foreground mb-2">Crime Number</label>
                    <Input
                      name="crimeNo"
                      value={formData.crimeNo}
                      onChange={handleChange}
                      placeholder="Auto-generated"
                      disabled
                      className="bg-secondary"
                    />
                  </div>
                </div>
              </div>
            )}

            {step === 2 && (
              <div className="space-y-6">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-sm font-medium text-foreground mb-2">Incident Date</label>
                    <Input
                      type="date"
                      name="incidentDate"
                      value={formData.incidentDate}
                      onChange={handleChange}
                      className="bg-background"
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-foreground mb-2">Incident Time</label>
                    <Input
                      type="time"
                      name="incidentTime"
                      value={formData.incidentTime}
                      onChange={handleChange}
                      className="bg-background"
                    />
                  </div>
                </div>
                <div>
                  <label className="block text-sm font-medium text-foreground mb-2">Location / Address</label>
                  <Input
                    name="location"
                    value={formData.location}
                    onChange={handleChange}
                    placeholder="Enter incident location"
                    className="bg-background"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-foreground mb-2">Brief Facts</label>
                  <textarea
                    name="briefFacts"
                    value={formData.briefFacts}
                    onChange={handleChange}
                    placeholder="Provide brief facts of the case..."
                    rows={4}
                    className="w-full px-3 py-2 border border-border rounded-lg bg-background text-foreground"
                  />
                </div>
              </div>
            )}

            {step === 3 && (
              <div className="space-y-6">
                <div>
                  <label className="block text-sm font-medium text-foreground mb-2">Complainant Name</label>
                  <Input
                    name="complainantName"
                    value={formData.complainantName}
                    onChange={handleChange}
                    placeholder="Full name"
                    className="bg-background"
                  />
                </div>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-sm font-medium text-foreground mb-2">Age</label>
                    <Input
                      type="number"
                      name="complainantAge"
                      value={formData.complainantAge}
                      onChange={handleChange}
                      placeholder="Age"
                      className="bg-background"
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-foreground mb-2">Occupation</label>
                    <Input
                      name="complainantOccupation"
                      value={formData.complainantOccupation}
                      onChange={handleChange}
                      placeholder="Occupation"
                      className="bg-background"
                    />
                  </div>
                </div>
              </div>
            )}

            {/* Buttons */}
            <div className="flex gap-4 mt-8">
              {step > 1 && (
                <Button
                  variant="outline"
                  onClick={() => setStep(step - 1)}
                  className="flex-1"
                >
                  Previous
                </Button>
              )}
              {step < 3 ? (
                <Button
                  onClick={() => setStep(step + 1)}
                  className="flex-1"
                >
                  Next
                </Button>
              ) : (
                <Button
                  onClick={handleSubmit}
                  className="flex-1"
                >
                  Register FIR
                </Button>
              )}
            </div>
          </CardContent>
        </Card>
      </div>
    </DashboardLayout>
  )
}
