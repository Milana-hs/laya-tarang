'use client';
// components/Sponsors.jsx
import { useState } from 'react'
import { supabase } from '../lib/supabase'
import { Crown, Users, Star, Send, CheckCircle, XCircle } from 'lucide-react'

const packages = [
  {
    icon: Crown,
    title: 'Title Sponsor',
    price: '₹5-7 Lakhs',
    features: [
      'Brand name featured alongside event title',
      'Prime logo placement on all collaterals',
      'Exclusive stall space',
      'VIP access for representatives',
      'Mentions in announcements and highlight reels'
    ]
  },
  {
    icon: Users,
    title: 'Co-Sponsor',
    price: '₹3-4 Lakhs',
    features: [
      'Logo on posters and digital creatives',
      'Host interactive activities and contests',
      'Social media mentions',
      'Event hosting mentions'
    ]
  },
  {
    icon: Star,
    title: 'Associate Sponsor',
    price: '₹1-2 Lakhs',
    features: [
      'Logo on select banners and posters',
      'Branding on event merchandise',
      'Distribution of promotional materials',
      'Mentions in closing credits'
    ]
  }
]

export default function Sponsors() {
  const [sponsorForm, setSponsorForm] = useState({
    company_name: '',
    contact_person: '',
    email: '',
    phone: '',
    sponsorship_type: '',
    message: ''
  })
  const [isSubmitting, setIsSubmitting] = useState(false)
  const [submitStatus, setSubmitStatus] = useState(null)

  const handleChange = (e) => {
    setSponsorForm({
      ...sponsorForm,
      [e.target.name]: e.target.value
    })
  }

  const handleSubmit = async (e) => {
    e.preventDefault()
    setIsSubmitting(true)
    setSubmitStatus(null)

    try {
      const response = await fetch('/api/sponsor', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(sponsorForm)
      })

      const result = await response.json()

      if (result.success) {
        setSubmitStatus('success')
        setSponsorForm({
          company_name: '',
          contact_person: '',
          email: '',
          phone: '',
          sponsorship_type: '',
          message: ''
        })
      } else {
        throw new Error(result.error)
      }
    } catch (error) {
      console.error('Error submitting form:', error)
      setSubmitStatus('error')
    } finally {
      setIsSubmitting(false)
    }
  }

  return (
    <section id="sponsors" className="py-20 bg-black">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-4xl font-bold text-white mb-4">
            Sponsorship Opportunities
          </h2>
          <p className="text-xl text-gray-300 max-w-2xl mx-auto">
            Partner with us to reach 3,000+ students and create lasting brand impact
          </p>
        </div>

        {/* Sponsorship Packages */}
        <div className="grid md:grid-cols-3 gap-8 mb-16">
          {packages.map((pkg, index) => (
            <div
              key={index}
              className="bg-gradient-to-br from-gray-900 to-gray-800 rounded-2xl p-8 hover:shadow-2xl transition-all duration-300 border border-gray-700 hover:border-purple-500/50"
            >
              <div className="text-center mb-6">
                <div className="inline-flex items-center justify-center w-12 h-12 bg-purple-900/50 rounded-xl mb-4 border border-purple-500/30">
                  <pkg.icon className="h-6 w-6 text-purple-400" />
                </div>
                <h3 className="text-2xl font-bold text-white mb-2">
                  {pkg.title}
                </h3>
                <div className="text-3xl font-bold text-purple-400">
                  {pkg.price}
                </div>
              </div>

              <ul className="space-y-3">
                {pkg.features.map((feature, idx) => (
                  <li key={idx} className="flex items-start">
                    <CheckCircle className="h-5 w-5 text-green-400 mr-2 mt-0.5 flex-shrink-0" />
                    <span className="text-gray-300">{feature}</span>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        {/* Sponsor Form */}
        <div className="max-w-2xl mx-auto">
          <div className="bg-gradient-to-br from-gray-900 to-gray-800 rounded-2xl p-8 border border-gray-700">
            <h3 className="text-2xl font-bold text-white mb-6 text-center">
              Become a Sponsor
            </h3>

            {submitStatus === 'success' && (
              <div className="mb-6 p-4 bg-green-900/30 border border-green-500/30 rounded-lg flex items-center">
                <CheckCircle className="h-5 w-5 text-green-400 mr-2" />
                <span className="text-green-300">
                  Thank you! We'll contact you soon to discuss sponsorship opportunities.
                </span>
              </div>
            )}

            {submitStatus === 'error' && (
              <div className="mb-6 p-4 bg-red-900/30 border border-red-500/30 rounded-lg flex items-center">
                <XCircle className="h-5 w-5 text-red-400 mr-2" />
                <span className="text-red-300">
                  Submission failed. Please try again or contact us directly.
                </span>
              </div>
            )}

            <form onSubmit={handleSubmit} className="space-y-6">
              <div className="grid md:grid-cols-2 gap-6">
                <div>
                  <label className="block text-sm font-medium text-gray-300 mb-2">
                    Company Name *
                  </label>
                  <input
                    type="text"
                    name="company_name"
                    value={sponsorForm.company_name}
                    onChange={handleChange}
                    required
                    className="w-full px-4 py-3 bg-gray-800 border border-gray-600 rounded-lg focus:ring-2 focus:ring-purple-500 focus:border-transparent text-white placeholder-gray-400 transition-all duration-300"
                    placeholder="Enter company name"
                  />
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-300 mb-2">
                    Contact Person *
                  </label>
                  <input
                    type="text"
                    name="contact_person"
                    value={sponsorForm.contact_person}
                    onChange={handleChange}
                    required
                    className="w-full px-4 py-3 bg-gray-800 border border-gray-600 rounded-lg focus:ring-2 focus:ring-purple-500 focus:border-transparent text-white placeholder-gray-400 transition-all duration-300"
                    placeholder="Enter contact person"
                  />
                </div>
              </div>

              <div className="grid md:grid-cols-2 gap-6">
                <div>
                  <label className="block text-sm font-medium text-gray-300 mb-2">
                    Email *
                  </label>
                  <input
                    type="email"
                    name="email"
                    value={sponsorForm.email}
                    onChange={handleChange}
                    required
                    className="w-full px-4 py-3 bg-gray-800 border border-gray-600 rounded-lg focus:ring-2 focus:ring-purple-500 focus:border-transparent text-white placeholder-gray-400 transition-all duration-300"
                    placeholder="Enter email address"
                  />
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-300 mb-2">
                    Phone *
                  </label>
                  <input
                    type="tel"
                    name="phone"
                    value={sponsorForm.phone}
                    onChange={handleChange}
                    required
                    className="w-full px-4 py-3 bg-gray-800 border border-gray-600 rounded-lg focus:ring-2 focus:ring-purple-500 focus:border-transparent text-white placeholder-gray-400 transition-all duration-300"
                    placeholder="Enter phone number"
                  />
                </div>
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-300 mb-2">
                  Sponsorship Type *
                </label>
                <select
                  name="sponsorship_type"
                  value={sponsorForm.sponsorship_type}
                  onChange={handleChange}
                  required
                  className="w-full px-4 py-3 bg-gray-800 border border-gray-600 rounded-lg focus:ring-2 focus:ring-purple-500 focus:border-transparent text-white transition-all duration-300"
                >
                  <option value="" className="text-gray-400">Select Sponsorship Type</option>
                  <option value="Title Sponsor" className="text-gray-800">Title Sponsor</option>
                  <option value="Co-Sponsor" className="text-gray-800">Co-Sponsor</option>
                  <option value="Associate Sponsor" className="text-gray-800">Associate Sponsor</option>
                </select>
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-300 mb-2">
                  Message
                </label>
                <textarea
                  name="message"
                  value={sponsorForm.message}
                  onChange={handleChange}
                  rows="4"
                  className="w-full px-4 py-3 bg-gray-800 border border-gray-600 rounded-lg focus:ring-2 focus:ring-purple-500 focus:border-transparent text-white placeholder-gray-400 transition-all duration-300"
                  placeholder="Tell us about your sponsorship interests..."
                ></textarea>
              </div>

              <button
                type="submit"
                disabled={isSubmitting}
                className="w-full bg-gradient-to-r from-purple-600 to-blue-600 text-white font-semibold py-4 px-6 rounded-lg hover:shadow-xl transition-all duration-300 disabled:opacity-50 flex items-center justify-center hover:from-purple-700 hover:to-blue-700 transform hover:-translate-y-1"
              >
                {isSubmitting ? (
                  <div className="flex items-center">
                    <div className="w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin mr-2"></div>
                    Submitting...
                  </div>
                ) : (
                  <>
                    <Send className="h-5 w-5 mr-2" />
                    Submit Sponsorship Inquiry
                  </>
                )}
              </button>
            </form>
          </div>
        </div>
      </div>
    </section>
  )
}